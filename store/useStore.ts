import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type {
  User,
  WorkerProfile,
  LobbyEvent,
  Application,
  Notification,
  Wallet,
  Toast,
} from '@/lib/types'
import { generateId } from '@/lib/utils'
import { getSeedData } from './seed-data'
import { findMatchingWorkers } from './notification-engine'

interface AppStore {
  currentUser: User | null
  selectedRole: 'worker' | 'employer' | null
  users: User[]
  workerProfiles: WorkerProfile[]
  events: LobbyEvent[]
  applications: Application[]
  notifications: Notification[]
  wallets: Wallet[]
  toasts: Toast[]

  // Actions
  setRole: (role: 'worker' | 'employer') => void
  register: (name: string) => void
  switchRole: () => void
  createEvent: (event: Omit<LobbyEvent, 'id' | 'createdAt' | 'status'>) => void
  applyToEvent: (eventId: string) => void
  updateApplication: (applicationId: string, status: 'accepted' | 'rejected') => void
  toggleAvailability: (date: string, hours?: { from: string; to: string }) => void
  markNotificationRead: (notificationId: string) => void
  addToast: (toast: Omit<Toast, 'id'>) => void
  dismissToast: (toastId: string) => void
  reset: () => void
}

function buildInitialState() {
  const seed = getSeedData()
  return {
    currentUser: null as User | null,
    selectedRole: null as 'worker' | 'employer' | null,
    users: seed.users,
    workerProfiles: seed.workerProfiles,
    events: seed.events,
    applications: seed.applications,
    notifications: seed.notifications,
    wallets: seed.wallets,
    toasts: [] as Toast[],
  }
}

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...buildInitialState(),

      setRole(role) {
        set({ selectedRole: role })
      },

      register(name) {
        const { selectedRole } = get()
        if (!selectedRole) return

        const id = generateId()
        const newUser: User = {
          id,
          name,
          role: selectedRole,
          avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
          createdAt: new Date().toISOString(),
        }

        set((state) => {
          const updates: Partial<AppStore> = {
            users: [...state.users, newUser],
            currentUser: newUser,
          }

          if (selectedRole === 'worker') {
            const newProfile: WorkerProfile = {
              userId: id,
              availability: [],
              preferredZone: 'תל אביב',
              location: { lat: 32.0853, lng: 34.7818 },
              rating: 0,
              completedShifts: 0,
            }
            updates.workerProfiles = [...state.workerProfiles, newProfile]
          }

          return updates
        })
      },

      switchRole() {
        const { currentUser, users } = get()
        if (!currentUser) return

        if (currentUser.role === 'worker') {
          // Switch to seeded employer
          const employer = users.find((u) => u.id === 'employer-1')
          if (employer) set({ currentUser: employer })
        } else {
          // Switch to first seeded worker
          const firstWorker = users.find((u) => u.role === 'worker')
          if (firstWorker) set({ currentUser: firstWorker })
        }
      },

      createEvent(eventData) {
        const { workerProfiles } = get()
        const id = generateId()
        const newEvent: LobbyEvent = {
          ...eventData,
          id,
          status: 'open',
          createdAt: new Date().toISOString(),
        }

        // Find matching workers and generate notifications
        const matchingWorkerIds = findMatchingWorkers(newEvent, workerProfiles)
        const newNotifications: Notification[] = matchingWorkerIds.map((workerId) => ({
          id: generateId(),
          userId: workerId,
          type: 'new_event',
          title: 'משרה חדשה התפרסמה',
          message: `${newEvent.title} — ${newEvent.location.city}`,
          eventId: id,
          read: false,
          createdAt: new Date().toISOString(),
        }))

        set((state) => ({
          events: [...state.events, newEvent],
          notifications: [...state.notifications, ...newNotifications],
        }))

        if (matchingWorkerIds.length > 0) {
          get().addToast({
            title: 'אירוע נוצר',
            message: `הודעה נשלחה ל-${matchingWorkerIds.length} עובדים מתאימים`,
            type: 'success',
            createdAt: Date.now(),
          })
        } else {
          get().addToast({
            title: 'אירוע נוצר',
            message: 'האירוע נוצר בהצלחה',
            type: 'info',
            createdAt: Date.now(),
          })
        }
      },

      applyToEvent(eventId) {
        const { currentUser, events } = get()
        if (!currentUser || currentUser.role !== 'worker') return

        const event = events.find((e) => e.id === eventId)
        if (!event) return

        const applicationId = generateId()
        const newApplication: Application = {
          id: applicationId,
          eventId,
          workerId: currentUser.id,
          status: 'pending',
          appliedAt: new Date().toISOString(),
        }

        const employerNotification: Notification = {
          id: generateId(),
          userId: event.employerId,
          type: 'application_received',
          title: 'בקשה חדשה התקבלה',
          message: `${currentUser.name} הגיש/ה בקשה לאירוע "${event.title}"`,
          eventId,
          read: false,
          createdAt: new Date().toISOString(),
        }

        set((state) => ({
          applications: [...state.applications, newApplication],
          notifications: [...state.notifications, employerNotification],
        }))

        get().addToast({
          title: 'בקשה נשלחה',
          message: `בקשתך לאירוע "${event.title}" נשלחה בהצלחה`,
          type: 'success',
          createdAt: Date.now(),
        })
      },

      updateApplication(applicationId, status) {
        const { applications, events } = get()
        const app = applications.find((a) => a.id === applicationId)
        if (!app) return

        const event = events.find((e) => e.id === app.eventId)

        const workerNotification: Notification = {
          id: generateId(),
          userId: app.workerId,
          type: status === 'accepted' ? 'application_accepted' : 'application_rejected',
          title: status === 'accepted' ? 'בקשתך התקבלה!' : 'בקשתך נדחתה',
          message: event
            ? status === 'accepted'
              ? `ברכות! התקבלת לאירוע "${event.title}"`
              : `בקשתך לאירוע "${event.title}" לא התקבלה`
            : '',
          eventId: app.eventId,
          read: false,
          createdAt: new Date().toISOString(),
        }

        set((state) => ({
          applications: state.applications.map((a) =>
            a.id === applicationId ? { ...a, status } : a
          ),
          notifications: [...state.notifications, workerNotification],
        }))

        get().addToast({
          title: status === 'accepted' ? 'בקשה אושרה' : 'בקשה נדחתה',
          message: status === 'accepted' ? 'העובד קיבל הודעה על הקבלה' : 'העובד קיבל הודעה על הדחייה',
          type: status === 'accepted' ? 'success' : 'warning',
          createdAt: Date.now(),
        })
      },

      toggleAvailability(date, hours) {
        const { currentUser, workerProfiles } = get()
        if (!currentUser || currentUser.role !== 'worker') return

        set((state) => ({
          workerProfiles: state.workerProfiles.map((wp) => {
            if (wp.userId !== currentUser.id) return wp
            const existing = wp.availability.find((a) => a.date === date)
            if (existing) {
              // Remove if toggling off
              return {
                ...wp,
                availability: wp.availability.filter((a) => a.date !== date),
              }
            }
            // Add with provided hours or defaults
            return {
              ...wp,
              availability: [
                ...wp.availability,
                { date, hours: hours ?? { from: '09:00', to: '22:00' } },
              ],
            }
          }),
        }))
      },

      markNotificationRead(notificationId) {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === notificationId ? { ...n, read: true } : n
          ),
        }))
      },

      addToast(toast) {
        const id = generateId()
        set((state) => ({
          toasts: [...state.toasts, { ...toast, id }],
        }))
        // Auto-dismiss after 4 seconds
        setTimeout(() => {
          get().dismissToast(id)
        }, 4000)
      },

      dismissToast(toastId) {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== toastId),
        }))
      },

      reset() {
        set({ ...buildInitialState() })
      },
    }),
    {
      name: 'lobby-store',
      storage: createJSONStorage(() => {
        // Safe localStorage access (SSR-friendly)
        if (typeof window !== 'undefined') return localStorage
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        }
      }),
    }
  )
)

// Auto-seed on first load if store is empty after hydration
useStore.persist.onFinishHydration((state) => {
  if (state.users.length === 0) {
    useStore.getState().reset()
  }
})

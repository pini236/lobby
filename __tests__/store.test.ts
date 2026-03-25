import { describe, it, expect, beforeEach } from 'vitest'
import { useStore } from '@/store/useStore'

beforeEach(() => {
  useStore.getState().reset()
})

describe('store initialization', () => {
  it('seeds users on reset', () => {
    const { users } = useStore.getState()
    expect(users.length).toBeGreaterThanOrEqual(6) // 5 workers + 1 employer
  })

  it('seeds worker profiles', () => {
    const { workerProfiles } = useStore.getState()
    expect(workerProfiles.length).toBe(5)
  })

  it('seeds events', () => {
    const { events } = useStore.getState()
    expect(events.length).toBe(3)
  })

  it('seeds wallets for all workers', () => {
    const { wallets } = useStore.getState()
    expect(wallets.length).toBe(5)
  })
})

describe('register', () => {
  it('creates a new user with selected role', () => {
    useStore.getState().setRole('worker')
    useStore.getState().register('Test User')
    const { currentUser } = useStore.getState()
    expect(currentUser).not.toBeNull()
    expect(currentUser?.name).toBe('Test User')
    expect(currentUser?.role).toBe('worker')
  })

  it('creates a worker profile when registering as worker', () => {
    useStore.getState().setRole('worker')
    useStore.getState().register('New Worker')
    const { currentUser, workerProfiles } = useStore.getState()
    const profile = workerProfiles.find((p) => p.userId === currentUser?.id)
    expect(profile).toBeDefined()
  })
})

describe('createEvent', () => {
  it('adds event to store', () => {
    // Switch to employer
    useStore.getState().switchRole()
    const { events: before } = useStore.getState()
    const countBefore = before.length

    useStore.getState().createEvent({
      employerId: 'employer-1',
      title: 'New Test Event',
      type: 'corporate',
      date: '2026-03-28',
      startTime: '18:00',
      endTime: '23:00',
      location: { city: 'תל אביב', address: 'Test Venue', lat: 32.08, lng: 34.78 },
      workersNeeded: 4,
      hourlyRate: 60,
      dressCode: 'smart casual',
    })

    const { events: after } = useStore.getState()
    expect(after.length).toBe(countBefore + 1)
    expect(after[after.length - 1].title).toBe('New Test Event')
  })

  it('generates notifications for matching workers', () => {
    useStore.getState().switchRole() // switch to employer

    // Worker-1 is in תל אביב; add an event matching their availability
    const { workerProfiles } = useStore.getState()
    const worker1Profile = workerProfiles.find((p) => p.userId === 'worker-1')
    expect(worker1Profile).toBeDefined()

    // Use a date + zone the worker matches
    const matchDate = worker1Profile!.availability[0].date

    const { notifications: before } = useStore.getState()
    const countBefore = before.filter((n) => n.userId === 'worker-1' && n.type === 'new_event').length

    useStore.getState().createEvent({
      employerId: 'employer-1',
      title: 'Notification Test Event',
      type: 'wedding',
      date: matchDate,
      startTime: '17:00',
      endTime: '22:00',
      location: { city: 'תל אביב', address: 'Hilton', lat: 32.08, lng: 34.78 },
      workersNeeded: 2,
      hourlyRate: 55,
      dressCode: 'formal',
    })

    const { notifications: after } = useStore.getState()
    const worker1Notifs = after.filter((n) => n.userId === 'worker-1' && n.type === 'new_event')
    expect(worker1Notifs.length).toBeGreaterThan(countBefore)
  })
})

describe('applyToEvent', () => {
  it('creates application and employer notification', () => {
    // Set current user to a worker
    const { users, events } = useStore.getState()
    const workerUser = users.find((u) => u.role === 'worker')!
    useStore.setState({ currentUser: workerUser })

    // Use an event the worker has NOT already applied to in seed data
    // worker-1 is seeded with applications to events[0] (wedding) and events[2] (gala via worker-4)
    // events[1] is the conference, only worker-3 applied there — safe to use
    const targetEvent = events[1]
    const { applications: before } = useStore.getState()

    useStore.getState().applyToEvent(targetEvent.id)

    const { applications: after, notifications: notifsAfter } = useStore.getState()
    // Find the newly created application (status must be pending, and it must be after `before`)
    const newApp = after.find(
      (a) =>
        a.eventId === targetEvent.id &&
        a.workerId === workerUser.id &&
        a.status === 'pending' &&
        !before.some((b) => b.id === a.id)
    )
    expect(newApp).toBeDefined()
    expect(newApp?.status).toBe('pending')

    // Employer notification
    const employerNotif = notifsAfter.find(
      (n) => n.userId === targetEvent.employerId && n.type === 'application_received'
    )
    expect(employerNotif).toBeDefined()
  })
})

describe('updateApplication', () => {
  it('updates application status and notifies worker', () => {
    const { applications, notifications: before } = useStore.getState()
    const app = applications[0]

    useStore.getState().updateApplication(app.id, 'accepted')

    const { applications: after, notifications: notifsAfter } = useStore.getState()
    const updated = after.find((a) => a.id === app.id)
    expect(updated?.status).toBe('accepted')

    const workerNotif = notifsAfter.find(
      (n) => n.userId === app.workerId && n.type === 'application_accepted'
    )
    expect(workerNotif).toBeDefined()
  })

  it('creates rejection notification when rejected', () => {
    const { applications } = useStore.getState()
    const app = applications[0]

    useStore.getState().updateApplication(app.id, 'rejected')

    const { notifications } = useStore.getState()
    const workerNotif = notifications.find(
      (n) => n.userId === app.workerId && n.type === 'application_rejected'
    )
    expect(workerNotif).toBeDefined()
  })
})

describe('switchRole', () => {
  it('switches from worker to employer (employer-1)', () => {
    const { users } = useStore.getState()
    const workerUser = users.find((u) => u.role === 'worker')!
    useStore.setState({ currentUser: workerUser })

    useStore.getState().switchRole()

    const { currentUser } = useStore.getState()
    expect(currentUser?.id).toBe('employer-1')
    expect(currentUser?.role).toBe('employer')
  })

  it('switches from employer to first seeded worker', () => {
    const { users } = useStore.getState()
    const employerUser = users.find((u) => u.role === 'employer')!
    useStore.setState({ currentUser: employerUser })

    useStore.getState().switchRole()

    const { currentUser } = useStore.getState()
    expect(currentUser?.role).toBe('worker')
  })
})

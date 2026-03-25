'use client'

import { useRouter } from 'next/navigation'
import { useStore } from '@/store/useStore'
import { Bell, Check, X } from 'lucide-react'
import { EmptyNotificationsIllustration } from '@/components/illustrations/EmptyNotificationsIllustration'

function getRelativeTime(dateStr: string): string {
  const now = Date.now()
  const then = new Date(dateStr).getTime()
  const diff = Math.floor((now - then) / 1000)
  if (diff < 60) return 'לפני רגע'
  if (diff < 3600) return `לפני ${Math.floor(diff / 60)} דקות`
  if (diff < 86400) return `לפני ${Math.floor(diff / 3600)} שעות`
  return `לפני ${Math.floor(diff / 86400)} ימים`
}

const TYPE_ICONS = {
  new_event: Bell,
  application_received: Bell,
  application_accepted: Check,
  application_rejected: X,
}

export default function EmployerNotificationsPage() {
  const router = useRouter()
  const currentUser = useStore((s) => s.currentUser)
  const notifications = useStore((s) => s.notifications)
  const markNotificationRead = useStore((s) => s.markNotificationRead)

  if (!currentUser) return null

  const myNotifications = notifications
    .filter((n) => n.userId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  function handleClick(notificationId: string, eventId: string) {
    markNotificationRead(notificationId)
    router.push(`/employer/event/${eventId}`)
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold text-lobby-text-primary mb-6">התראות</h1>

      {myNotifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 mt-16 text-lobby-text-secondary">
          <EmptyNotificationsIllustration className="w-32 h-32 mx-auto opacity-60" />
          <p className="text-sm">אין התראות</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {myNotifications.map((n) => {
            const Icon = TYPE_ICONS[n.type] ?? Bell
            return (
              <div
                key={n.id}
                onClick={() => handleClick(n.id, n.eventId)}
                className={`bg-lobby-surface border border-lobby-border rounded-xl p-3 flex items-start gap-3 cursor-pointer transition-colors ${
                  !n.read ? 'border-r-2 border-r-lobby-accent' : ''
                }`}
              >
                <div className="mt-0.5 text-lobby-accent shrink-0">
                  <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-lobby-text-primary">{n.title}</p>
                  <p className="text-xs text-lobby-text-secondary mt-0.5 leading-relaxed">
                    {n.message}
                  </p>
                  <p className="text-xs text-lobby-text-secondary mt-1 opacity-60">
                    {getRelativeTime(n.createdAt)}
                  </p>
                </div>
                {!n.read && (
                  <div className="w-2 h-2 rounded-full bg-lobby-accent shrink-0 mt-1" />
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

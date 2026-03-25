'use client'

import { useStore } from '@/store/useStore'
import { WalletCard } from '@/components/worker/WalletCard'
import { motion } from 'framer-motion'

function getRelativeTime(dateStr: string): string {
  const now = Date.now()
  const then = new Date(dateStr).getTime()
  const diff = Math.floor((now - then) / 1000)
  if (diff < 60) return 'לפני רגע'
  if (diff < 3600) return `לפני ${Math.floor(diff / 60)} דקות`
  if (diff < 86400) return `לפני ${Math.floor(diff / 3600)} שעות`
  return `לפני ${Math.floor(diff / 86400)} ימים`
}

export default function WorkerDashboard() {
  const currentUser = useStore((s) => s.currentUser)
  const wallets = useStore((s) => s.wallets)
  const events = useStore((s) => s.events)
  const applications = useStore((s) => s.applications)
  const notifications = useStore((s) => s.notifications)

  if (!currentUser) return null

  const wallet = wallets.find((w) => w.userId === currentUser.id)
  const balance = wallet?.balance ?? 0

  const today = new Date().toISOString().split('T')[0]

  const myApplications = applications.filter(
    (a) => a.workerId === currentUser.id && a.status === 'accepted'
  )

  const upcomingCount = myApplications.filter((a) => {
    const event = events.find((e) => e.id === a.eventId)
    return event && event.date >= today && event.status !== 'completed'
  }).length

  const completedCount = myApplications.filter((a) => {
    const event = events.find((e) => e.id === a.eventId)
    return event && (event.date < today || event.status === 'completed')
  }).length

  const myNotifications = notifications
    .filter((n) => n.userId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-4"
    >
      <h1 className="text-2xl font-bold text-lobby-text-primary mb-6">
        היי, {currentUser.name}!
      </h1>

      <WalletCard balance={balance} />

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="bg-lobby-surface border border-lobby-border rounded-xl p-4">
          <p className="text-2xl font-bold text-lobby-accent">{upcomingCount}</p>
          <p className="text-sm text-lobby-text-secondary mt-1">משמרות קרובות</p>
        </div>
        <div className="bg-lobby-surface border border-lobby-border rounded-xl p-4">
          <p className="text-2xl font-bold text-lobby-accent">{completedCount}</p>
          <p className="text-sm text-lobby-text-secondary mt-1">משמרות שהושלמו</p>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold text-lobby-text-primary mb-3">התראות אחרונות</h2>
        {myNotifications.length === 0 ? (
          <p className="text-lobby-text-secondary text-sm">אין התראות חדשות</p>
        ) : (
          <div className="flex flex-col gap-2">
            {myNotifications.map((n) => (
              <div
                key={n.id}
                className="bg-lobby-surface border border-lobby-border rounded-xl p-3"
              >
                <p className="text-sm font-medium text-lobby-text-primary">{n.title}</p>
                <p className="text-xs text-lobby-text-secondary mt-0.5">
                  {getRelativeTime(n.createdAt)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

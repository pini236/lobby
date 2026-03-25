'use client'

import { useStore } from '@/store/useStore'
import { EventStatusCard } from '@/components/employer/EventStatusCard'
import { motion } from 'framer-motion'

export default function EmployerDashboard() {
  const currentUser = useStore((s) => s.currentUser)
  const events = useStore((s) => s.events)
  const applications = useStore((s) => s.applications)

  if (!currentUser) return null

  const myEvents = events.filter((e) => e.employerId === currentUser.id)

  const today = new Date().toISOString().split('T')[0]

  const activeEvents = myEvents.filter((e) => e.status === 'open').length

  const totalAccepted = applications.filter(
    (a) =>
      a.status === 'accepted' &&
      myEvents.some((e) => e.id === a.eventId)
  ).length

  const upcomingEvents = myEvents.filter(
    (e) => e.date >= today && e.status !== 'completed'
  ).length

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

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-lobby-surface border border-lobby-border rounded-xl p-3 flex flex-col gap-1">
          <p className="text-2xl font-bold text-lobby-accent">{activeEvents}</p>
          <p className="text-xs text-lobby-text-secondary leading-tight">אירועים פעילים</p>
        </div>
        <div className="bg-lobby-surface border border-lobby-border rounded-xl p-3 flex flex-col gap-1">
          <p className="text-2xl font-bold text-lobby-accent">{totalAccepted}</p>
          <p className="text-xs text-lobby-text-secondary leading-tight">עובדים שגויסו</p>
        </div>
        <div className="bg-lobby-surface border border-lobby-border rounded-xl p-3 flex flex-col gap-1">
          <p className="text-2xl font-bold text-lobby-accent">{upcomingEvents}</p>
          <p className="text-xs text-lobby-text-secondary leading-tight">אירועים קרובים</p>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-lobby-text-primary mb-3">האירועים שלי</h2>

      {myEvents.length === 0 ? (
        <p className="text-lobby-text-secondary text-sm">אין אירועים עדיין</p>
      ) : (
        <div className="flex flex-col gap-3">
          {myEvents.map((event) => (
            <EventStatusCard key={event.id} event={event} applications={applications} />
          ))}
        </div>
      )}
    </motion.div>
  )
}

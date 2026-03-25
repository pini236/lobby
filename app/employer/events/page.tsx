'use client'

import { useStore } from '@/store/useStore'
import { EventStatusCard } from '@/components/employer/EventStatusCard'
import { motion } from 'framer-motion'
import { EmptyEventsIllustration } from '@/components/illustrations/EmptyEventsIllustration'

export default function EventsPage() {
  const currentUser = useStore((s) => s.currentUser)
  const events = useStore((s) => s.events)
  const applications = useStore((s) => s.applications)

  if (!currentUser) return null

  const myEvents = events.filter((e) => e.employerId === currentUser.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-4"
    >
      <h1 className="text-xl font-bold text-lobby-text-primary mb-6">האירועים שלי</h1>

      {myEvents.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 mt-16 text-lobby-text-secondary">
          <EmptyEventsIllustration className="w-32 h-32 mx-auto opacity-60" />
          <p className="text-sm">אין אירועים עדיין</p>
        </div>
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

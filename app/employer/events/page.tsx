'use client'

import { useStore } from '@/store/useStore'
import { EventStatusCard } from '@/components/employer/EventStatusCard'
import { List } from 'lucide-react'

export default function EventsPage() {
  const currentUser = useStore((s) => s.currentUser)
  const events = useStore((s) => s.events)
  const applications = useStore((s) => s.applications)

  if (!currentUser) return null

  const myEvents = events.filter((e) => e.employerId === currentUser.id)

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold text-lobby-text-primary mb-6">האירועים שלי</h1>

      {myEvents.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 mt-16 text-lobby-text-secondary">
          <List size={40} className="opacity-50" />
          <p className="text-sm">אין אירועים עדיין</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {myEvents.map((event) => (
            <EventStatusCard key={event.id} event={event} applications={applications} />
          ))}
        </div>
      )}
    </div>
  )
}

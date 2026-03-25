'use client'

import { useStore } from '@/store/useStore'
import { ShiftCard } from '@/components/worker/ShiftCard'
import { Separator } from '@/components/ui/separator'
import { CalendarOff } from 'lucide-react'

export default function ShiftsPage() {
  const currentUser = useStore((s) => s.currentUser)
  const events = useStore((s) => s.events)
  const applications = useStore((s) => s.applications)

  if (!currentUser) return null

  const today = new Date().toISOString().split('T')[0]

  const myApplications = applications.filter((a) => a.workerId === currentUser.id)

  const upcoming = myApplications.filter((a) => {
    const event = events.find((e) => e.id === a.eventId)
    return (
      event &&
      event.date >= today &&
      event.status !== 'completed' &&
      (a.status === 'accepted' || a.status === 'pending')
    )
  })

  const history = myApplications.filter((a) => {
    const event = events.find((e) => e.id === a.eventId)
    return event && (event.date < today || event.status === 'completed')
  })

  const hasAny = upcoming.length > 0 || history.length > 0

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold text-lobby-text-primary mb-6">המשמרות שלי</h1>

      {!hasAny ? (
        <div className="flex flex-col items-center justify-center gap-3 mt-16 text-lobby-text-secondary">
          <CalendarOff size={40} className="opacity-50" />
          <p className="text-sm">אין משמרות עדיין</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {upcoming.length > 0 && (
            <section>
              <h2 className="text-sm font-semibold text-lobby-text-secondary uppercase tracking-wide mb-3">
                קרובות
              </h2>
              <div className="flex flex-col gap-3">
                {upcoming.map((app) => {
                  const event = events.find((e) => e.id === app.eventId)
                  if (!event) return null
                  return <ShiftCard key={app.id} event={event} application={app} />
                })}
              </div>
            </section>
          )}

          {upcoming.length > 0 && history.length > 0 && (
            <Separator className="bg-lobby-border" />
          )}

          {history.length > 0 && (
            <section>
              <h2 className="text-sm font-semibold text-lobby-text-secondary uppercase tracking-wide mb-3">
                היסטוריה
              </h2>
              <div className="flex flex-col gap-3">
                {history.map((app) => {
                  const event = events.find((e) => e.id === app.eventId)
                  if (!event) return null
                  return <ShiftCard key={app.id} event={event} application={app} />
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}

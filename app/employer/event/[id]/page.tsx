'use client'

import { useParams, useRouter } from 'next/navigation'
import { useStore } from '@/store/useStore'
import { Badge } from '@/components/ui/badge'
import { ApplicantCard } from '@/components/employer/ApplicantCard'
import { ArrowRight, Users } from 'lucide-react'
import { formatDate, formatCurrency } from '@/lib/utils'
import type { LobbyEvent } from '@/lib/types'

const EVENT_TYPE_LABELS: Record<LobbyEvent['type'], string> = {
  wedding: 'חתונה',
  corporate: 'כנס',
  private: 'אירוע פרטי',
  conference: 'כנס מקצועי',
}

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const events = useStore((s) => s.events)
  const applications = useStore((s) => s.applications)

  const event = events.find((e) => e.id === id)

  if (!event) {
    return (
      <div className="p-4">
        <p className="text-lobby-text-secondary">האירוע לא נמצא</p>
      </div>
    )
  }

  const eventApplications = applications.filter((a) => a.eventId === event.id)
  const acceptedCount = eventApplications.filter((a) => a.status === 'accepted').length
  const progressPercent = Math.min(100, (acceptedCount / event.workersNeeded) * 100)

  return (
    <div className="p-4">
      <button
        onClick={() => router.push('/employer/events')}
        className="flex items-center gap-1 text-lobby-text-secondary text-sm mb-4 hover:text-lobby-text-primary transition-colors"
      >
        <ArrowRight size={16} />
        חזרה לאירועים
      </button>

      {/* Event info card */}
      <div className="bg-lobby-surface border border-lobby-border rounded-xl p-4 mb-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h1 className="text-lg font-bold text-lobby-text-primary leading-snug flex-1">
            {event.title}
          </h1>
          <Badge variant="secondary" className="shrink-0">
            {EVENT_TYPE_LABELS[event.type]}
          </Badge>
        </div>

        <div className="flex flex-col gap-2 text-sm text-lobby-text-secondary">
          <p>{formatDate(event.date)} | {event.startTime} — {event.endTime}</p>
          <p>{event.location.city}, {event.location.address}</p>
          <p>שכר: {formatCurrency(event.hourlyRate)} לשעה</p>
          <p>קוד לבוש: {event.dressCode}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-lobby-surface border border-lobby-border rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-sm font-medium text-lobby-text-primary">
            <Users size={16} className="text-lobby-accent" />
            גיוס עובדים
          </div>
          <span className="text-sm text-lobby-text-secondary">
            {acceptedCount} / {event.workersNeeded}
          </span>
        </div>
        <div className="h-2 bg-lobby-border rounded-full overflow-hidden">
          <div
            className="h-full bg-lobby-accent rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Applicants */}
      <h2 className="text-lg font-semibold text-lobby-text-primary mb-3">מועמדים</h2>

      {eventApplications.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 mt-8 text-lobby-text-secondary">
          <Users size={36} className="opacity-50" />
          <p className="text-sm">עדיין אין מועמדים</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {eventApplications.map((app) => (
            <ApplicantCard key={app.id} application={app} event={event} />
          ))}
        </div>
      )}
    </div>
  )
}

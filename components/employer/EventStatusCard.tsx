'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import type { LobbyEvent, Application } from '@/lib/types'

const EVENT_TYPE_LABELS: Record<LobbyEvent['type'], string> = {
  wedding: 'חתונה',
  corporate: 'כנס',
  private: 'אירוע פרטי',
  conference: 'כנס מקצועי',
}

const STATUS_LABELS: Record<LobbyEvent['status'], string> = {
  open: 'פתוח',
  filled: 'מלא',
  completed: 'הסתיים',
}

interface EventStatusCardProps {
  event: LobbyEvent
  applications: Application[]
}

export function EventStatusCard({ event, applications }: EventStatusCardProps) {
  const router = useRouter()

  const eventApplications = applications.filter((a) => a.eventId === event.id)
  const acceptedCount = eventApplications.filter((a) => a.status === 'accepted').length

  function getStatusClass(status: LobbyEvent['status']) {
    if (status === 'open') return 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
    if (status === 'filled') return 'bg-green-500/20 text-green-400 border-green-500/30'
    return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      onClick={() => router.push(`/employer/event/${event.id}`)}
      className="bg-lobby-surface border border-lobby-border rounded-xl p-4 cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-lobby-text-primary leading-snug flex-1">
          {event.title}
        </h3>
        <span
          className={`text-xs px-2 py-0.5 rounded-full border font-medium shrink-0 ${getStatusClass(event.status)}`}
        >
          {STATUS_LABELS[event.status]}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Badge variant="secondary" className="text-xs">
          {EVENT_TYPE_LABELS[event.type]}
        </Badge>
      </div>

      <div className="flex flex-col gap-1 mb-3">
        <p className="text-xs text-lobby-text-secondary">{formatDate(event.date)}</p>
        <p className="text-xs text-lobby-text-secondary">{event.location.city} — {event.location.address}</p>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-lobby-border rounded-full overflow-hidden">
          <div
            className="h-full bg-lobby-accent rounded-full transition-all"
            style={{ width: `${Math.min(100, (acceptedCount / event.workersNeeded) * 100)}%` }}
          />
        </div>
        <span className="text-xs text-lobby-text-secondary shrink-0">
          {acceptedCount}/{event.workersNeeded} מלצרים אושרו
        </span>
      </div>
    </motion.div>
  )
}

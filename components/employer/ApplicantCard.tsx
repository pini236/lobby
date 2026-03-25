'use client'

import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star } from 'lucide-react'
import { calculateDistance } from '@/lib/utils'
import type { Application, LobbyEvent } from '@/lib/types'

interface ApplicantCardProps {
  application: Application
  event: LobbyEvent
}

export function ApplicantCard({ application, event }: ApplicantCardProps) {
  const users = useStore((s) => s.users)
  const workerProfiles = useStore((s) => s.workerProfiles)
  const updateApplication = useStore((s) => s.updateApplication)

  const worker = users.find((u) => u.id === application.workerId)
  const profile = workerProfiles.find((wp) => wp.userId === application.workerId)

  if (!worker) return null

  const initials = worker.name.charAt(0).toUpperCase()
  const rating = profile?.rating ?? 0
  const completedShifts = profile?.completedShifts ?? 0

  const distance =
    profile?.location
      ? calculateDistance(profile.location, { lat: event.location.lat, lng: event.location.lng })
      : null

  return (
    <div className="bg-lobby-surface border border-lobby-border rounded-xl p-4 flex items-start gap-3">
      <div className="w-12 h-12 rounded-full bg-lobby-accent flex items-center justify-center shrink-0">
        <span className="text-lg font-bold text-white">{initials}</span>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-lobby-text-primary">{worker.name}</p>

        <div className="flex items-center gap-0.5 mt-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              className={
                i < Math.round(rating)
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-lobby-border fill-transparent'
              }
            />
          ))}
          <span className="text-xs text-lobby-text-secondary mr-1">({rating.toFixed(1)})</span>
        </div>

        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs text-lobby-text-secondary">{completedShifts} משמרות</span>
          {distance !== null && (
            <span className="text-xs text-lobby-text-secondary">{distance.toFixed(1)} ק&quot;מ</span>
          )}
        </div>

        {application.status === 'pending' ? (
          <div className="flex gap-2 mt-3">
            <Button
              size="sm"
              className="bg-green-600 hover:bg-green-700 text-white border-0"
              onClick={() => updateApplication(application.id, 'accepted')}
            >
              אשר
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => updateApplication(application.id, 'rejected')}
            >
              דחה
            </Button>
          </div>
        ) : (
          <div className="mt-3">
            <Badge variant={application.status === 'accepted' ? 'default' : 'destructive'}>
              {application.status === 'accepted' ? 'אושר' : 'נדחה'}
            </Badge>
          </div>
        )}
      </div>
    </div>
  )
}

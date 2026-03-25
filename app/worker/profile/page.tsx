'use client'

import { useRouter } from 'next/navigation'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Star } from 'lucide-react'

export default function ProfilePage() {
  const router = useRouter()
  const currentUser = useStore((s) => s.currentUser)
  const workerProfiles = useStore((s) => s.workerProfiles)
  const applications = useStore((s) => s.applications)
  const events = useStore((s) => s.events)

  if (!currentUser) return null

  const profile = workerProfiles.find((wp) => wp.userId === currentUser.id)
  const rating = profile?.rating ?? 0
  const preferredZone = profile?.preferredZone ?? ''

  const today = new Date().toISOString().split('T')[0]
  const completedShifts = applications.filter((a) => {
    if (a.workerId !== currentUser.id || a.status !== 'accepted') return false
    const event = events.find((e) => e.id === a.eventId)
    return event && (event.date < today || event.status === 'completed')
  }).length

  const initials = currentUser.name.charAt(0).toUpperCase()

  function handleSwitchRole() {
    useStore.getState().switchRole()
    router.push('/employer/dashboard')
  }

  function handleLogout() {
    useStore.getState().reset()
    router.push('/')
  }

  return (
    <div className="p-4 flex flex-col gap-6">
      {/* Avatar + Name */}
      <div className="flex flex-col items-center gap-3 pt-4">
        <div className="w-20 h-20 rounded-full bg-lobby-accent flex items-center justify-center">
          <span className="text-3xl font-bold text-white">{initials}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <h1 className="text-xl font-bold text-lobby-text-primary">{currentUser.name}</h1>
          <span className="text-xs px-3 py-1 rounded-full bg-lobby-accent/20 text-lobby-accent">
            מלצר/ית
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="bg-lobby-surface border border-lobby-border rounded-xl p-4 flex flex-col gap-3">
        {preferredZone ? (
          <div className="flex justify-between items-center">
            <span className="text-sm text-lobby-text-secondary">אזור מועדף</span>
            <span className="text-sm text-lobby-text-primary">{preferredZone}</span>
          </div>
        ) : null}

        <div className="flex justify-between items-center">
          <span className="text-sm text-lobby-text-secondary">דירוג</span>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-lobby-border fill-transparent'}
              />
            ))}
            <span className="text-xs text-lobby-text-secondary mr-1">({rating.toFixed(1)})</span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-lobby-text-secondary">משמרות שהושלמו</span>
          <span className="text-sm font-semibold text-lobby-accent">{completedShifts}</span>
        </div>
      </div>

      <Separator className="bg-lobby-border" />

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <Button
          variant="outline"
          className="w-full border-lobby-border text-lobby-text-primary hover:bg-lobby-surface"
          onClick={handleSwitchRole}
        >
          החלף תפקיד
        </Button>
        <Button
          variant="destructive"
          className="w-full"
          onClick={handleLogout}
        >
          התנתק
        </Button>
      </div>
    </div>
  )
}

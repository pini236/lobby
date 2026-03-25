'use client'

import { useRouter } from 'next/navigation'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function EmployerProfilePage() {
  const router = useRouter()
  const currentUser = useStore((s) => s.currentUser)
  const events = useStore((s) => s.events)
  const applications = useStore((s) => s.applications)

  if (!currentUser) return null

  const myEvents = events.filter((e) => e.employerId === currentUser.id)

  const totalEventsCreated = myEvents.length

  const totalWorkersHired = applications.filter(
    (a) => a.status === 'accepted' && myEvents.some((e) => e.id === a.eventId)
  ).length

  const initials = currentUser.name.charAt(0).toUpperCase()

  function handleSwitchRole() {
    useStore.getState().switchRole()
    router.push('/worker/dashboard')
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
            בעל/ת עסק
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-lobby-surface border border-lobby-border rounded-xl p-4 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-lobby-text-secondary">אירועים שנוצרו</span>
          <span className="text-sm font-semibold text-lobby-accent">{totalEventsCreated}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-lobby-text-secondary">עובדים שגויסו</span>
          <span className="text-sm font-semibold text-lobby-accent">{totalWorkersHired}</span>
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

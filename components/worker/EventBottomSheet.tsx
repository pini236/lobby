'use client'

import { useStore } from '@/store/useStore'
import { calculateDistance, formatCurrency, formatDate } from '@/lib/utils'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface EventBottomSheetProps {
  eventId: string | null
  open: boolean
  onClose: () => void
}

const TYPE_LABELS: Record<string, string> = {
  wedding: 'חתונה',
  corporate: 'ארגוני',
  private: 'פרטי',
  conference: 'כנס',
}

export function EventBottomSheet({ eventId, open, onClose }: EventBottomSheetProps) {
  const currentUser = useStore((s) => s.currentUser)
  const events = useStore((s) => s.events)
  const applications = useStore((s) => s.applications)
  const workerProfiles = useStore((s) => s.workerProfiles)

  const event = events.find((e) => e.id === eventId)
  const profile = workerProfiles.find((wp) => wp.userId === currentUser?.id)

  const myApplication = event && currentUser
    ? applications.find((a) => a.eventId === event.id && a.workerId === currentUser.id)
    : null

  const distance =
    event && profile
      ? calculateDistance(profile.location, { lat: event.location.lat, lng: event.location.lng })
      : null

  const STATUS_LABELS: Record<string, string> = {
    pending: 'ממתין',
    accepted: 'מאושר',
    rejected: 'נדחה',
  }

  function handleApply() {
    if (!eventId) return
    useStore.getState().applyToEvent(eventId)
    onClose()
  }

  return (
    <Sheet open={open} onOpenChange={(o) => { if (!o) onClose() }}>
      <SheetContent side="bottom" className="bg-lobby-surface border-lobby-border text-lobby-text-primary max-h-[80vh] overflow-y-auto">
        {event ? (
          <>
            <SheetHeader>
              <div className="flex items-center gap-2 flex-wrap">
                <SheetTitle className="text-lobby-text-primary text-lg">{event.title}</SheetTitle>
                <Badge variant="secondary" className="bg-lobby-accent/20 text-lobby-accent border-0">
                  {TYPE_LABELS[event.type] ?? event.type}
                </Badge>
              </div>
            </SheetHeader>

            <div className="flex flex-col gap-3 px-4 py-2">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-lobby-text-secondary">תאריך ושעה</span>
                <span className="text-sm text-lobby-text-primary">
                  {formatDate(event.date)} · {event.startTime}–{event.endTime}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs text-lobby-text-secondary">מיקום</span>
                <span className="text-sm text-lobby-text-primary">
                  {event.location.city} · {event.location.address}
                </span>
                {distance !== null && (
                  <span className="text-xs text-lobby-text-secondary">
                    {distance.toFixed(1)} ק״מ ממך
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs text-lobby-text-secondary">שכר לשעה</span>
                <span className="text-sm font-semibold text-lobby-accent">
                  {formatCurrency(event.hourlyRate)}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs text-lobby-text-secondary">קוד לבוש</span>
                <span className="text-sm text-lobby-text-primary">{event.dressCode}</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs text-lobby-text-secondary">עובדים נדרשים</span>
                <span className="text-sm text-lobby-text-primary">{event.workersNeeded}</span>
              </div>
            </div>

            <SheetFooter className="px-4 pb-4">
              {myApplication ? (
                <div className="flex flex-col items-center gap-2 w-full">
                  <Badge variant="outline" className="border-lobby-border text-lobby-text-secondary">
                    כבר הגשת מועמדות
                  </Badge>
                  <span className="text-xs text-lobby-text-secondary">
                    סטטוס: {STATUS_LABELS[myApplication.status] ?? myApplication.status}
                  </span>
                </div>
              ) : (
                <Button
                  className="w-full bg-lobby-accent text-white hover:bg-lobby-accent/90"
                  onClick={handleApply}
                >
                  הגש מועמדות
                </Button>
              )}
            </SheetFooter>
          </>
        ) : (
          <div className="p-4 text-lobby-text-secondary text-sm">טוען...</div>
        )}
      </SheetContent>
    </Sheet>
  )
}

'use client'

import { useStore } from '@/store/useStore'
import { AvailabilityCalendar } from '@/components/worker/AvailabilityCalendar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const CITIES = [
  'תל אביב',
  'הרצליה',
  'רמת גן',
  'פתח תקווה',
  'ראשון לציון',
  'חולון',
  'בת ים',
  'גבעתיים',
  'רעננה',
  'כפר סבא',
]

export default function AvailabilityPage() {
  const currentUser = useStore((s) => s.currentUser)
  const workerProfiles = useStore((s) => s.workerProfiles)

  if (!currentUser) return null

  const profile = workerProfiles.find((wp) => wp.userId === currentUser.id)
  const preferredZone = profile?.preferredZone ?? 'תל אביב'

  function handleZoneChange(zone: string | null) {
    if (!zone) return
    useStore.setState((state) => ({
      workerProfiles: state.workerProfiles.map((wp) =>
        wp.userId === currentUser!.id ? { ...wp, preferredZone: zone } : wp
      ),
    }))
  }

  return (
    <div>
      <h1 className="text-xl font-bold text-lobby-text-primary p-4">הזמינות שלי</h1>

      <div className="px-4 mb-4">
        <label className="text-sm text-lobby-text-secondary mb-2 block">אזור מועדף</label>
        <Select value={preferredZone} onValueChange={handleZoneChange}>
          <SelectTrigger className="w-full bg-lobby-surface border-lobby-border text-lobby-text-primary">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CITIES.map((city) => (
              <SelectItem key={city} value={city}>
                {city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <AvailabilityCalendar />
    </div>
  )
}

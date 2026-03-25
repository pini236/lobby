'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { EventBottomSheet } from '@/components/worker/EventBottomSheet'

const EventMapView = dynamic(
  () => import('@/components/worker/EventMapView').then((m) => m.EventMapView),
  { ssr: false, loading: () => <div className="h-full w-full bg-lobby-bg" /> }
)

export default function MapPage() {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)

  return (
    <div style={{ height: 'calc(100vh - 56px - 64px)' }} className="relative">
      <EventMapView onEventSelect={(id) => setSelectedEventId(id)} />
      <EventBottomSheet
        eventId={selectedEventId}
        open={selectedEventId !== null}
        onClose={() => setSelectedEventId(null)}
      />
    </div>
  )
}

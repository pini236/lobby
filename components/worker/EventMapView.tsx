'use client'

import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useStore } from '@/store/useStore'

// Fix Leaflet default icon issue with Next.js/webpack
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const accentIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

interface EventMapViewProps {
  onEventSelect: (eventId: string) => void
}

export function EventMapView({ onEventSelect }: EventMapViewProps) {
  const currentUser = useStore((s) => s.currentUser)
  const workerProfiles = useStore((s) => s.workerProfiles)
  const events = useStore((s) => s.events)

  const profile = workerProfiles.find((wp) => wp.userId === currentUser?.id)
  const center: [number, number] = profile
    ? [profile.location.lat, profile.location.lng]
    : [32.0853, 34.7818]

  const openEvents = events.filter((e) => e.status === 'open')

  return (
    <MapContainer
      center={center}
      zoom={12}
      style={{ height: '100%', width: '100%' }}
      className="z-0"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      {openEvents.map((event) => (
        <Marker
          key={event.id}
          position={[event.location.lat, event.location.lng]}
          icon={accentIcon}
          eventHandlers={{
            click: () => onEventSelect(event.id),
          }}
        >
          <Popup>{event.title}</Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}

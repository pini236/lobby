'use client'

import { useRouter } from 'next/navigation'
import { EventForm } from '@/components/employer/EventForm'

export default function CreateEventPage() {
  const router = useRouter()

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold text-lobby-text-primary mb-6">אירוע חדש</h1>
      <EventForm onSuccess={() => router.push('/employer/events')} />
    </div>
  )
}

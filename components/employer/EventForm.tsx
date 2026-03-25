'use client'

import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { LobbyEvent } from '@/lib/types'

const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  'תל אביב':       { lat: 32.0853, lng: 34.7818 },
  'הרצליה':        { lat: 32.1629, lng: 34.7918 },
  'רמת גן':        { lat: 32.0880, lng: 34.8100 },
  'פתח תקווה':     { lat: 32.0873, lng: 34.8878 },
  'ראשון לציון':   { lat: 31.9642, lng: 34.8047 },
  'חיפה':          { lat: 32.7940, lng: 34.9896 },
  'ירושלים':       { lat: 31.7683, lng: 35.2137 },
}

const CITIES = Object.keys(CITY_COORDS)

const EVENT_TYPES: { value: LobbyEvent['type']; label: string }[] = [
  { value: 'wedding',     label: 'חתונה' },
  { value: 'corporate',   label: 'כנס' },
  { value: 'private',     label: 'אירוע פרטי' },
  { value: 'conference',  label: 'כנס מקצועי' },
]

function generateTimeOptions(): string[] {
  const times: string[] = []
  for (let h = 6; h < 24; h++) {
    times.push(`${String(h).padStart(2, '0')}:00`)
    times.push(`${String(h).padStart(2, '0')}:30`)
  }
  times.push('00:00')
  return times
}

const TIME_OPTIONS = generateTimeOptions()

interface EventFormProps {
  onSuccess: () => void
}

export function EventForm({ onSuccess }: EventFormProps) {
  const currentUser = useStore((s) => s.currentUser)
  const createEvent = useStore((s) => s.createEvent)

  const [title, setTitle]               = useState('')
  const [type, setType]                 = useState<LobbyEvent['type'] | ''>('')
  const [date, setDate]                 = useState('')
  const [startTime, setStartTime]       = useState('')
  const [endTime, setEndTime]           = useState('')
  const [city, setCity]                 = useState('')
  const [address, setAddress]           = useState('')
  const [workersNeeded, setWorkersNeeded] = useState('')
  const [hourlyRate, setHourlyRate]     = useState('')
  const [dressCode, setDressCode]       = useState('')
  const [error, setError]               = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!currentUser) return
    if (!title || !type || !date || !startTime || !endTime || !city || !address || !workersNeeded || !hourlyRate || !dressCode) {
      setError('יש למלא את כל השדות')
      return
    }

    const coords = CITY_COORDS[city] ?? { lat: 32.0853, lng: 34.7818 }

    createEvent({
      employerId: currentUser.id,
      title,
      type: type as LobbyEvent['type'],
      date,
      startTime,
      endTime,
      location: { city, address, lat: coords.lat, lng: coords.lng },
      workersNeeded: parseInt(workersNeeded, 10),
      hourlyRate: parseInt(hourlyRate, 10),
      dressCode,
    })

    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-sm text-lobby-text-secondary">שם האירוע</label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="שם האירוע"
          className="bg-lobby-surface border-lobby-border text-lobby-text-primary"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm text-lobby-text-secondary">סוג אירוע</label>
        <Select value={type || undefined} onValueChange={(v: string | null) => { if (v) setType(v as LobbyEvent['type']) }}>
          <SelectTrigger className="w-full bg-lobby-surface border-lobby-border text-lobby-text-primary">
            <SelectValue placeholder="בחר סוג אירוע" />
          </SelectTrigger>
          <SelectContent>
            {EVENT_TYPES.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm text-lobby-text-secondary">תאריך</label>
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-lobby-surface border-lobby-border text-lobby-text-primary"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-lobby-text-secondary">שעת התחלה</label>
          <Select value={startTime || undefined} onValueChange={(v: string | null) => { if (v) setStartTime(v) }}>
            <SelectTrigger className="w-full bg-lobby-surface border-lobby-border text-lobby-text-primary">
              <SelectValue placeholder="בחר שעה" />
            </SelectTrigger>
            <SelectContent>
              {TIME_OPTIONS.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-lobby-text-secondary">שעת סיום</label>
          <Select value={endTime || undefined} onValueChange={(v: string | null) => { if (v) setEndTime(v) }}>
            <SelectTrigger className="w-full bg-lobby-surface border-lobby-border text-lobby-text-primary">
              <SelectValue placeholder="בחר שעה" />
            </SelectTrigger>
            <SelectContent>
              {TIME_OPTIONS.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm text-lobby-text-secondary">עיר</label>
        <Select value={city || undefined} onValueChange={(v: string | null) => { if (v) setCity(v) }}>
          <SelectTrigger className="w-full bg-lobby-surface border-lobby-border text-lobby-text-primary">
            <SelectValue placeholder="בחר עיר" />
          </SelectTrigger>
          <SelectContent>
            {CITIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm text-lobby-text-secondary">כתובת</label>
        <Input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="כתובת מלאה"
          className="bg-lobby-surface border-lobby-border text-lobby-text-primary"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-lobby-text-secondary">מספר עובדים</label>
          <Input
            type="number"
            min="1"
            value={workersNeeded}
            onChange={(e) => setWorkersNeeded(e.target.value)}
            placeholder="5"
            className="bg-lobby-surface border-lobby-border text-lobby-text-primary"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-lobby-text-secondary">שכר לשעה (₪)</label>
          <Input
            type="number"
            min="1"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(e.target.value)}
            placeholder="55"
            className="bg-lobby-surface border-lobby-border text-lobby-text-primary"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm text-lobby-text-secondary">קוד לבוש</label>
        <Input
          value={dressCode}
          onChange={(e) => setDressCode(e.target.value)}
          placeholder="לדוגמה: formal, smart casual"
          className="bg-lobby-surface border-lobby-border text-lobby-text-primary"
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}

      <Button type="submit" className="w-full bg-lobby-accent text-white hover:bg-lobby-accent/90 h-10 mt-2">
        צור אירוע
      </Button>
    </form>
  )
}

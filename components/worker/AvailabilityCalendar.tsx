'use client'

import { useState } from 'react'
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  addMonths,
  subMonths,
  isSameDay,
  isToday,
  startOfWeek,
  getDay,
} from 'date-fns'
import { he } from 'date-fns/locale/he'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import { useStore } from '@/store/useStore'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const DAY_LABELS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש']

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

export function AvailabilityCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const currentUser = useStore((s) => s.currentUser)
  const workerProfiles = useStore((s) => s.workerProfiles)

  const profile = workerProfiles.find((wp) => wp.userId === currentUser?.id)
  const availability = profile?.availability ?? []

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Leading blank cells: Sunday=0, but Hebrew week starts on Sunday
  // getDay returns 0=Sun, 1=Mon, ..., 6=Sat
  // Hebrew order: Sun(0), Mon(1), Tue(2), Wed(3), Thu(4), Fri(5), Sat(6)
  const leadingBlanks = getDay(monthStart)

  function handleDayClick(date: Date) {
    const dateStr = format(date, 'yyyy-MM-dd')
    setSelectedDate((prev) => (prev === dateStr ? null : dateStr))
    useStore.getState().toggleAvailability(dateStr)
  }

  function handleHourChange(field: 'from' | 'to', value: string | null) {
    if (!value) return
    if (!selectedDate) return
    const existing = availability.find((a) => a.date === selectedDate)
    const current = existing?.hours ?? { from: '09:00', to: '22:00' }
    const updated = { ...current, [field]: value }
    // Remove existing then add with new hours
    useStore.getState().toggleAvailability(selectedDate) // remove
    useStore.getState().toggleAvailability(selectedDate, updated) // add with hours
  }

  const selectedAvailability = selectedDate
    ? availability.find((a) => a.date === selectedDate)
    : null

  const monthLabel = format(currentMonth, 'MMMM yyyy', { locale: he })

  return (
    <div className="px-4">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
          className="p-2 text-lobby-text-secondary hover:text-lobby-text-primary transition-colors"
          aria-label="חודש הבא"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="text-lobby-text-primary font-semibold capitalize">{monthLabel}</span>
        <button
          onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
          className="p-2 text-lobby-text-secondary hover:text-lobby-text-primary transition-colors"
          aria-label="חודש קודם"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map((label) => (
          <div
            key={label}
            className="text-center text-xs text-lobby-text-secondary py-1 font-medium"
          >
            {label}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: leadingBlanks }).map((_, i) => (
          <div key={`blank-${i}`} />
        ))}
        {days.map((date) => {
          const dateStr = format(date, 'yyyy-MM-dd')
          const isAvailable = availability.some((a) => a.date === dateStr)
          const isSelected = selectedDate === dateStr
          const todayDate = isToday(date)
          const isCurrentMonth = date.getMonth() === currentMonth.getMonth()

          return (
            <button
              key={dateStr}
              onClick={() => handleDayClick(date)}
              className={[
                'rounded-lg p-2 text-center text-sm cursor-pointer transition-all',
                isAvailable
                  ? 'ring-2 ring-lobby-accent bg-lobby-accent/10 text-lobby-accent font-medium'
                  : 'bg-lobby-surface/50 text-lobby-text-primary hover:bg-lobby-surface',
                todayDate && !isAvailable ? 'border border-lobby-accent/50' : '',
                !isCurrentMonth ? 'opacity-30' : '',
                isSelected ? 'scale-95' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {format(date, 'd')}
            </button>
          )
        })}
      </div>

      {/* Hours picker for selected available day */}
      {selectedDate && selectedAvailability && (
        <div className="mt-4 bg-lobby-surface border border-lobby-border rounded-xl p-4">
          <p className="text-sm font-medium text-lobby-text-primary mb-3">שעות זמינות</p>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="text-xs text-lobby-text-secondary mb-1 block">משעה</label>
              <Select
                value={selectedAvailability.hours.from}
                onValueChange={(v: string | null) => handleHourChange('from', v)}
              >
                <SelectTrigger className="w-full bg-lobby-bg border-lobby-border text-lobby-text-primary">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TIME_OPTIONS.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <label className="text-xs text-lobby-text-secondary mb-1 block">עד שעה</label>
              <Select
                value={selectedAvailability.hours.to}
                onValueChange={(v: string | null) => handleHourChange('to', v)}
              >
                <SelectTrigger className="w-full bg-lobby-bg border-lobby-border text-lobby-text-primary">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TIME_OPTIONS.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

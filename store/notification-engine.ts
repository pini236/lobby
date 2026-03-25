import type { LobbyEvent, WorkerProfile } from '@/lib/types'

function toMinutes(t: string): number {
  const [h, m] = t.split(':').map(Number)
  const minutes = h * 60 + m
  // Treat 00:00 as end-of-day (midnight = 1440) when used as an end time sentinel
  return minutes === 0 ? 1440 : minutes
}

function timeOverlap(startA: string, endA: string, startB: string, endB: string): boolean {
  return toMinutes(startA) < toMinutes(endB) && toMinutes(startB) < toMinutes(endA)
}

export function findMatchingWorkers(event: LobbyEvent, workerProfiles: WorkerProfile[]): string[] {
  return workerProfiles
    .filter((wp) => {
      const dayAvail = wp.availability.find((a) => a.date === event.date)
      if (!dayAvail) return false
      if (wp.preferredZone !== event.location.city) return false
      if (!timeOverlap(dayAvail.hours.from, dayAvail.hours.to, event.startTime, event.endTime)) return false
      return true
    })
    .map((wp) => wp.userId)
}

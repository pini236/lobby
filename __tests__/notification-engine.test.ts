import { describe, it, expect } from 'vitest'
import { findMatchingWorkers } from '@/store/notification-engine'
import type { LobbyEvent, WorkerProfile } from '@/lib/types'

describe('findMatchingWorkers', () => {
  const baseEvent: LobbyEvent = {
    id: 'e1', employerId: 'emp1', title: 'Test Event', type: 'wedding',
    date: '2026-03-28', startTime: '18:00', endTime: '23:00',
    location: { city: 'תל אביב', address: 'Test', lat: 32.08, lng: 34.78 },
    workersNeeded: 3, hourlyRate: 55, dressCode: 'formal', status: 'open',
    createdAt: new Date().toISOString(),
  }

  const workerWithMatch: WorkerProfile = {
    userId: 'w1',
    availability: [{ date: '2026-03-28', hours: { from: '16:00', to: '00:00' } }],
    preferredZone: 'תל אביב',
    location: { lat: 32.08, lng: 34.78 }, rating: 4.5, completedShifts: 20,
  }

  const workerWrongDate: WorkerProfile = {
    userId: 'w2',
    availability: [{ date: '2026-03-29', hours: { from: '16:00', to: '00:00' } }],
    preferredZone: 'תל אביב',
    location: { lat: 32.08, lng: 34.78 }, rating: 4.0, completedShifts: 10,
  }

  const workerWrongZone: WorkerProfile = {
    userId: 'w3',
    availability: [{ date: '2026-03-28', hours: { from: '16:00', to: '00:00' } }],
    preferredZone: 'חיפה',
    location: { lat: 32.80, lng: 34.98 }, rating: 4.0, completedShifts: 15,
  }

  const workerWrongHours: WorkerProfile = {
    userId: 'w4',
    availability: [{ date: '2026-03-28', hours: { from: '08:00', to: '14:00' } }],
    preferredZone: 'תל אביב',
    location: { lat: 32.08, lng: 34.78 }, rating: 3.5, completedShifts: 5,
  }

  it('returns workers matching date, zone, and hours', () => {
    const result = findMatchingWorkers(baseEvent, [workerWithMatch, workerWrongDate, workerWrongZone, workerWrongHours])
    expect(result).toEqual(['w1'])
  })

  it('returns empty array when no workers match', () => {
    expect(findMatchingWorkers(baseEvent, [workerWrongDate, workerWrongZone])).toEqual([])
  })

  it('returns multiple matching workers', () => {
    const worker2 = { ...workerWithMatch, userId: 'w5' }
    expect(findMatchingWorkers(baseEvent, [workerWithMatch, worker2, workerWrongDate])).toEqual(['w1', 'w5'])
  })
})

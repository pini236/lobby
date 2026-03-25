import { describe, it, expect } from 'vitest'
import { calculateDistance, generateId, formatCurrency, isTimeOverlap } from '@/lib/utils'

describe('calculateDistance', () => {
  it('returns distance in km between two coordinates', () => {
    const dist = calculateDistance(
      { lat: 32.0853, lng: 34.7818 },
      { lat: 32.1629, lng: 34.7913 }
    )
    expect(dist).toBeGreaterThan(8)
    expect(dist).toBeLessThan(15)
  })

  it('returns 0 for same location', () => {
    const point = { lat: 32.0853, lng: 34.7818 }
    expect(calculateDistance(point, point)).toBe(0)
  })
})

describe('isTimeOverlap', () => {
  it('returns true for overlapping ranges', () => {
    expect(isTimeOverlap('08:00', '16:00', '14:00', '22:00')).toBe(true)
  })
  it('returns false for non-overlapping ranges', () => {
    expect(isTimeOverlap('08:00', '12:00', '14:00', '22:00')).toBe(false)
  })
  it('returns true when one contains the other', () => {
    expect(isTimeOverlap('08:00', '22:00', '10:00', '14:00')).toBe(true)
  })
})

describe('generateId', () => {
  it('returns unique strings', () => {
    const ids = new Set(Array.from({ length: 100 }, () => generateId()))
    expect(ids.size).toBe(100)
  })
})

describe('formatCurrency', () => {
  it('formats number as ILS', () => {
    const result = formatCurrency(1500)
    expect(result).toContain('1,500')
    expect(result).toContain('₪')
  })
})

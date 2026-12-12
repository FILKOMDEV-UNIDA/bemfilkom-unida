import { describe, expect, test } from 'bun:test'
import { getMonthGrid, toISODate } from './calendar'

describe('getMonthGrid', () => {
  test('March 2026 starts on Monday Feb 23', () => {
    const grid = getMonthGrid(2026, 3)
    expect(grid[0].date).toBe('2026-02-23')
    expect(grid[0].inMonth).toBe(false)
    expect(grid.filter((d) => d.inMonth)).toHaveLength(31)
    expect(grid.find((d) => d.date === '2026-03-07')?.inMonth).toBe(true)
    expect(grid.length % 7).toBe(0)
  })

  test('February 2026 starts on Monday Jan 26 with 28 days', () => {
    const grid = getMonthGrid(2026, 2)
    expect(grid[0].date).toBe('2026-01-26')
    expect(grid.filter((d) => d.inMonth)).toHaveLength(28)
  })

  test('December rolls over into January of the next year', () => {
    const grid = getMonthGrid(2026, 12)
    const trailing = grid.filter((d) => !d.inMonth)
    expect(trailing.some((d) => d.date.startsWith('2027-01'))).toBe(true)
    expect(grid.filter((d) => d.inMonth)).toHaveLength(31)
  })
})

describe('toISODate', () => {
  test('zero-pads month and day', () => {
    expect(toISODate(new Date(2026, 0, 5))).toBe('2026-01-05')
    expect(toISODate(new Date(2026, 11, 25))).toBe('2026-12-25')
  })
})

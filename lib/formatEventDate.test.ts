import { describe, expect, test } from 'bun:test'
import { formatEventDate } from './formatEventDate'

describe('formatEventDate', () => {
  test('formats ISO dates with Indonesian month abbreviations', () => {
    expect(formatEventDate('2027-01-17')).toEqual({
      day: '17',
      month: 'Jan',
      year: '2027',
      full: '17 Jan 2027',
    })
  })

  test('drops leading zeroes from the day', () => {
    expect(formatEventDate('2026-12-05').full).toBe('5 Des 2026')
  })

  test('falls back to the raw value for invalid input', () => {
    expect(formatEventDate('not-a-date')).toEqual({
      day: '--',
      month: '---',
      year: '',
      full: 'not-a-date',
    })
  })
})

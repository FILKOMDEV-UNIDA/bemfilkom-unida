import { describe, expect, test } from 'bun:test'
import { formatEventCardDate, formatEventDate } from './formatEventDate'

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

describe('formatEventCardDate', () => {
  test('keeps a two-digit day and stacks the month into three lines', () => {
    expect(formatEventCardDate('2026-12-10')).toEqual({
      day: '10',
      monthLines: ['des', 'em', 'ber'],
    })
    expect(formatEventCardDate('2027-03-08')).toEqual({
      day: '08',
      monthLines: ['ma', 'ret'],
    })
  })

  test('uses a single line for short month names', () => {
    expect(formatEventCardDate('2027-05-21')).toEqual({
      day: '21',
      monthLines: ['mei'],
    })
  })

  test('falls back for invalid input', () => {
    expect(formatEventCardDate('not-a-date')).toEqual({
      day: '--',
      monthLines: ['---'],
    })
  })
})

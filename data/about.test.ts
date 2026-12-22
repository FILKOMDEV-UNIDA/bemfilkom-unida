import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { BPH, DIVISIONS } from './about'

const sections = [BPH, ...DIVISIONS]
const members = sections.flatMap((section) => section.members)

describe('about data', () => {
  test('section order matches the raw data', () => {
    expect(sections.map((section) => section.id)).toEqual([
      'bph',
      'human-resource',
      'media-information',
      'public-relations',
      'student-society',
    ])
  })

  test('member counts per section', () => {
    expect(sections.map((section) => section.members.length)).toEqual([5, 6, 7, 6, 14])
    expect(members).toHaveLength(38)
    expect(new Set(members.map((member) => member.name)).size).toBe(38)
  })

  test('every section has programs with target, time, and status', () => {
    for (const section of sections) {
      expect(section.programs.length).toBeGreaterThan(0)
      for (const program of section.programs) {
        expect(program.target?.trim().length).toBeGreaterThan(0)
        expect(program.time?.trim().length).toBeGreaterThan(0)
        expect(['Belum Dimulai', 'Sedang Berjalan', 'Selesai']).toContain(program.status ?? '')
      }
    }
  })

  test('ids are url safe slugs for /about/$slug', () => {
    for (const section of sections) {
      expect(section.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    }
    expect(new Set(sections.map((section) => section.id)).size).toBe(sections.length)
  })

  test('human-resource programs match the proker page design', () => {
    const hr = DIVISIONS.find((division) => division.id === 'human-resource')
    expect(hr?.programs.map((program) => program.title)).toEqual([
      'Open Karir',
      'Anti Limit',
      'Hello World',
      'Akademika',
    ])
    expect(hr?.programs[0].background?.trim().length).toBeGreaterThan(0)
    expect(hr?.programs[0].goals).toHaveLength(3)
  })

  test('every member photo exists in public/', () => {
    for (const member of members) {
      expect(existsSync(join(import.meta.dir, '..', 'public', member.image))).toBe(true)
    }
  })
})

import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { BPH, DIVISIONS } from './about'

const sections = [BPH, ...DIVISIONS]
const members = sections.flatMap((section) => section.members)

describe('about data', () => {
  test('section order matches the design', () => {
    expect(sections.map((section) => section.id)).toEqual([
      'bph',
      'human-resource',
      'student-association',
      'media-information',
      'public-relations',
      'koordinasi',
    ])
  })

  test('member counts: BPH 2, each division 4', () => {
    expect(BPH.members).toHaveLength(2)
    for (const division of DIVISIONS) expect(division.members).toHaveLength(4)
    expect(members).toHaveLength(22)
    expect(new Set(members.map((member) => member.name)).size).toBe(22)
  })

  test('every member photo exists in public/', () => {
    for (const member of members) {
      expect(existsSync(join(import.meta.dir, '..', 'public', member.image))).toBe(true)
    }
  })
})

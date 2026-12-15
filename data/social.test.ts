import { describe, expect, test } from 'bun:test'
import { socialLinks } from './social'

describe('social links', () => {
  test('targets are unique', () => {
    expect(new Set(socialLinks.map((link) => link.href)).size).toBe(socialLinks.length)
  })

  test('targets are absolute https urls', () => {
    for (const link of socialLinks) {
      expect(link.href.startsWith('https://')).toBe(true)
    }
  })

  test('labels and icons are filled in', () => {
    for (const link of socialLinks) {
      expect(link.label.trim()).not.toBe('')
      expect(link.icon.trim()).not.toBe('')
    }
  })
})

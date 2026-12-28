import { describe, expect, test } from 'bun:test'
import { getEventByCode } from './events'
import {
  articles,
  getArticleBySlug,
  getArticleSlugForEvent,
  getReportSlug,
  getReports,
} from './articles'

describe('articles', () => {
  test('reports cover every titled home program with unique slugs', () => {
    const reports = getReports()
    expect(reports.length).toBe(6)
    expect(new Set(reports.map((item) => item.slug)).size).toBe(reports.length)
    for (const report of reports) {
      expect(report.type).toBe('report')
      expect(report.image).toMatch(/^\/images\/home\//)
      expect(getArticleBySlug(report.slug)?.title).toBe(report.title)
    }
    expect(getReportSlug('Open Career')).toBe('open-career')
  })

  test('slugs are unique across the whole collection', () => {
    expect(new Set(articles.map((item) => item.slug)).size).toBe(articles.length)
  })

  test('event-to-article links point at real articles', () => {
    for (const code of ['PRG-HR-01', 'PRG-BPH-02', 'PRG-BPH-03', 'PRG-BPH-04']) {
      const slug = getArticleSlugForEvent(code)
      expect(slug).toBeDefined()
      expect(getArticleBySlug(slug!)?.title).toBe(getEventByCode(code)?.title.replace('Open Karir', 'Open Career'))
    }
    expect(getArticleSlugForEvent('PRG-UNKNOWN')).toBeUndefined()
  })
})

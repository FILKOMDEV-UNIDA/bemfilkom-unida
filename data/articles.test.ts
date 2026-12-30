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

  test('PKKMB FILKOM 2026 article carries the full report body', () => {
    const article = getArticleBySlug('pkkmb-filkom-2026')
    expect(article?.title).toBe('PKKMB FILKOM 2026')
    expect(article?.summary).toBe(
      'Langkah awal mengenal lingkungan kampus, membangun kebersamaan, dan memulai perjalanan baru sebagai bagian dari keluarga besar Fakultas Ilmu Komputer Universitas Djuanda.',
    )
    expect(article?.body[0]).toBe('## Awal Perjalanan sebagai Mahasiswa FILKOM')
    expect(article?.body).toContain('## Mengenal Lingkungan, Membangun Kebersamaan')
    expect(article?.body).toContain('## Membuka Ruang untuk Berkembang dan Berkontribusi')
    expect(article?.body).toContain('## Langkah Pertama Menuju Perjalanan yang Lebih Besar')
    expect(article?.body.join(' ')).not.toContain('**')
    expect(article?.body.join(' ')).not.toContain('Pengenalan kehidupan kampus bagi mahasiswa baru FILKOM untuk membangun kebersamaan, solidaritas, dan adaptasi')
    expect(article?.meta).toEqual([
      { label: 'Waktu', value: 'September 2026' },
      { label: 'Sasaran', value: 'Mahasiswa Baru FILKOM Angkatan 2026' },
      { label: 'Kode', value: 'PRG-BPH-05' },
    ])
  })

  test('Milad FILKOM Ke-5 article carries the full report body', () => {
    const article = getArticleBySlug('milad-filkom-ke-5')
    expect(article?.title).toBe('Milad FILKOM Ke-5')
    expect(article?.summary).toBe(
      'Perayaan ulang tahun Fakultas Ilmu Komputer ke-5 sebagai wadah kebersamaan dan apresiasi bagi seluruh warga FILKOM.',
    )
    expect(article?.body[0]).toBe('## Lima Tahun Perjalanan dan Pertumbuhan FILKOM')
    expect(article?.body).toContain('## Merayakan Kebersamaan dalam Satu Keluarga')
    expect(article?.body).toContain('## Mengapresiasi Perjalanan dan Kontribusi')
    expect(article?.body).toContain('## Melangkah Bersama Menuju Masa Depan')
    expect(article?.body.join(' ')).not.toContain('**')
    expect(article?.body.at(-1)).toContain('tempat untuk tumbuh, berkarya, dan menciptakan cerita bersama.')
    expect(article?.meta).toEqual([
      { label: 'Waktu', value: '23 September 2026' },
      { label: 'Sasaran', value: 'Seluruh warga FILKOM' },
      { label: 'Kode', value: 'PRG-BPH-06' },
    ])
  })

  test('Open Career article carries the full report body', () => {
    const article = getArticleBySlug('open-career')
    expect(article?.title).toBe('Open Career: LinkedIn Career Starter')
    expect(article?.summary).toBe(
      'Mengembangkan personal branding dan membangun identitas profesional melalui pemanfaatan LinkedIn sebagai langkah awal mempersiapkan diri menghadapi dunia kerja.',
    )
    expect(article?.body[0]).toBe('## Membangun Identitas Profesional Sejak di Bangku Kuliah')
    expect(article?.body).toContain('## Mengenal LinkedIn sebagai Ruang Pengembangan Karier')
    expect(article?.body).toContain('## Mempersiapkan Citra Profesional')
    expect(article?.body).toContain('## Langkah Awal Menuju Dunia Kerja')
    expect(article?.body.join(' ')).not.toContain('**')
    expect(article?.body.join(' ')).not.toContain('## Latar Belakang')
    expect(article?.body.at(-1)).toContain('semakin percaya diri dalam memperkenalkan potensi diri')
  })

  test('Akademika article carries the full report body', () => {
    const article = getArticleBySlug('akademika')
    expect(article?.title).toBe('Akademika')
    expect(article?.summary).toBe(
      'Ruang belajar dan berbagi pengetahuan melalui diskusi, edukasi, serta penyebaran informasi akademik untuk mendorong mahasiswa FILKOM terus berkembang.',
    )
    expect(article?.body[0]).toBe('## Membangun Budaya Belajar di Lingkungan Kampus')
    expect(article?.body).toContain('## Berbagi Pengetahuan dan Memperluas Wawasan')
    expect(article?.body).toContain('## Menghadirkan Informasi yang Bermanfaat')
    expect(article?.body).toContain('## Mendorong Mahasiswa untuk Terus Berkembang')
    expect(article?.body.join(' ')).not.toContain('**')
    expect(article?.body.at(-1)).toContain('meningkatkan budaya literasi')
  })

  test('Visiting Lecturer article carries the full report body as a general report', () => {
    const article = getArticleBySlug('visiting-lecturer')
    expect(article?.title).toBe('Visiting Lecturer: Ready for Work in the AI Era')
    expect(article?.summary).toBe(
      'Memperluas wawasan akademik dan mempersiapkan mahasiswa menghadapi dunia kerja di era kecerdasan buatan melalui pengalaman dan perspektif dosen tamu internasional.',
    )
    expect(article?.body[0]).toBe('## Membuka Wawasan tentang Dunia Kerja di Era AI')
    expect(article?.body).toContain('## Menghadirkan Perspektif Akademisi Internasional')
    expect(article?.body).toContain('## Dari Lingkungan Kampus Menuju Dunia Industri')
    expect(article?.body).toContain('## Ruang Diskusi dan Pertukaran Pengetahuan')
    expect(article?.body).toContain('## Mempersiapkan Generasi yang Adaptif dan Kompetitif')
    expect(article?.body.join(' ')).toContain('Prof. Dr. Ravinder Rena')
    expect(article?.body.join(' ')).not.toContain('**')
    expect(article?.meta).toEqual([])
  })

  test('UMKM Go Visual article carries the full report body as a Media Information program', () => {
    const article = getArticleBySlug('umkm-go-visual')
    expect(article?.title).toBe('UMKM Go Visual')
    expect(article?.summary).toBe(
      'Kolaborasi kreatif dalam pengembangan identitas visual dan media promosi untuk membantu pelaku UMKM memperkuat citra usaha serta memperluas jangkauan pemasaran.',
    )
    expect(article?.body[0]).toBe('## Kreativitas Mahasiswa untuk Mendukung Usaha Lokal')
    expect(article?.body).toContain('## Mengembangkan Identitas Visual yang Lebih Menarik')
    expect(article?.body).toContain('## Memperkuat Promosi melalui Media Visual')
    expect(article?.body).toContain('## Kolaborasi yang Memberikan Dampak')
    expect(article?.body).toContain('## Kreativitas untuk Pertumbuhan Usaha Lokal')
    expect(article?.body.join(' ')).not.toContain('**')
    expect(article?.category).toBe('Media Information')
    expect(article?.meta).toEqual([
      { label: 'Waktu', value: '7–14 Desember 2026' },
      { label: 'Sasaran', value: 'Mahasiswa FILKOM dan pelaku UMKM' },
      { label: 'Kode', value: 'PRG-MED-05' },
    ])
  })

  test('slugs are unique across the whole collection', () => {
    expect(new Set(articles.map((item) => item.slug)).size).toBe(articles.length)
  })

  test('event-to-article links point at real articles', () => {
    for (const code of ['PRG-HR-01', 'PRG-BPH-02', 'PRG-BPH-03', 'PRG-BPH-04', 'PRG-BPH-05', 'PRG-BPH-06', 'PRG-MED-05']) {
      const slug = getArticleSlugForEvent(code)
      expect(slug).toBeDefined()
      expect(getArticleBySlug(slug!)?.title).toBe(getEventByCode(code)?.title.replace('Open Karir', 'Open Career: LinkedIn Career Starter'))
    }
    expect(getArticleSlugForEvent('PRG-UNKNOWN')).toBeUndefined()
  })
})

import { BPH, DIVISIONS, type Program } from './about'
import { events } from './events'
import { programs } from './home'
import { formatEventDate } from '../lib/formatEventDate'

export type ArticleType = 'report' | 'news'

export type Article = {
  slug: string
  type: ArticleType
  title: string
  summary: string
  body: string[]
  image?: string
  date: string
  category: string
  meta: { label: string; value: string }[]
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const divisionPrograms: Program[] = [BPH, ...DIVISIONS].flatMap((division) => division.programs)
const reportAliases: Record<string, string> = { 'Open Career': 'Open Karir' }

const openCareerBody = [
  '## Latar Belakang',
  'Banyak mahasiswa FILKOM belum memanfaatkan LinkedIn dan personal branding sejak awal kuliah, padahal pengalaman organisasi, proyek, dan sertifikasi dapat mulai didokumentasikan sedari dini. Profil yang terawat sejak dini memudahkan mahasiswa menunjukkan rekam jejak saat mencari magang, mengikuti kompetisi, atau melamar pekerjaan setelah lulus.',
  'Kesenjangan ini bukan soal kemampuan, melainkan soal kebiasaan dan pengetahuan. Masih banyak yang belum tahu bagaimana menyusun profil yang rapi, memilih narasi yang tepat untuk setiap pengalaman, maupun menyiapkan foto profil yang layak dipakai untuk keperluan profesional. Open Career hadir untuk menjembatani hal itu sejak mahasiswa masih di bangku kuliah.',
  '## Pelaksanaan',
  'Program kerja di bawah Divisi Human Resources ini berfokus pada dua hal: edukasi LinkedIn dan pembuatan foto profil profesional. Peserta dibimbing memahami fungsi LinkedIn bukan sekadar sebagai tempat mengunggah curriculum vitae, melainkan sebagai ruang untuk menceritakan perjalanan belajar, kontribusi di organisasi, dan proyek yang pernah dikerjakan.',
  'Pada bagian edukasi, peserta diperkenalkan pada cara menyusun profil yang jelas, mulai dari headline, ringkasan, hingga dokumentasi pengalaman organisasi dan sertifikasi. Pendampingan ini menekankan bahwa setiap kegiatan kampus, termasuk peran di BEM FILKOM, memiliki nilai yang layak ditampilkan selama dapat dijelaskan secara konkret.',
  'Sesi foto profil profesional melengkapi rangkaian kegiatan. Peserta mendapatkan foto yang dapat langsung dipakai untuk LinkedIn maupun kebutuhan lamaran, sehingga tidak lagi harus mengandalkan foto kasual atau gambar yang kurang sesuai untuk konteks profesional.',
  '## Sasaran dan Waktu',
  'Kegiatan ini ditujukan bagi mahasiswa FILKOM dan dilaksanakan pada 1-2 minggu setelah Musyawarah Kerja. Penempatan waktu tersebut memberi ruang bagi peserta untuk segera mempraktikkan apa yang dipelajari, menyusun profil, dan mulai membangun dokumentasi kegiatannya sejak awal periode kepengurusan.',
  'Dengan menggabungkan pemahaman personal branding dan fasilitas foto profil, Open Career berupaya membekali mahasiswa dengan dua hal yang saling melengkapi: tahu apa yang perlu ditampilkan dan punya materi yang layak untuk menampilkannya.',
]

const articleSlugByEventCode: Record<string, string> = {}

const reports: Article[] = programs.items
  .filter((item): item is { title: string; description: string; image: string } =>
    Boolean(item.title && item.description),
  )
  .map((item) => {
    const sourceTitle = reportAliases[item.title] ?? item.title
    const event = events.find((entry) => entry.title === sourceTitle)
    const program = divisionPrograms.find((entry) => entry.title === sourceTitle)
    const meta = [
      program?.time && { label: 'Waktu', value: program.time },
      program?.target && { label: 'Sasaran', value: program.target },
      event?.code && { label: 'Kode', value: event.code },
    ].filter((entry): entry is { label: string; value: string } => Boolean(entry))

    const slug = slugify(item.title)
    if (event) articleSlugByEventCode[event.code] = slug

    return {
      slug,
      type: 'report',
      title: item.title,
      summary: item.description,
      body: item.title === 'Open Career' ? openCareerBody : [item.description, program?.background].filter(
        (paragraph): paragraph is string => Boolean(paragraph),
      ),
      image: item.image,
      date: event ? formatEventDate(event.date).full : '',
      category: event?.category ?? 'Program BEM FILKOM',
      meta,
    }
  })

const newsTitles = ['LDKM', 'IT Talent Competition', 'Studi Banding']

const news: Article[] = newsTitles
  .map((title) => events.find((event) => event.title === title))
  .filter((event): event is NonNullable<typeof event> => Boolean(event))
  .map((event) => {
    const slug = `berita-${slugify(event.title)}`
    articleSlugByEventCode[event.code] = slug
    return {
      slug,
      type: 'news',
      title: event.title,
      summary: event.brief,
      body: [event.summary],
      image: event.image,
      date: formatEventDate(event.date).full,
      category: event.category,
      meta: [
        { label: 'Waktu', value: event.time },
        { label: 'Sasaran', value: event.target },
      ],
    }
  })

export const articles: Article[] = [...reports, ...news]

export function getArticleSlugForEvent(code: string) {
  return articleSlugByEventCode[code]
}

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug)
}

export function getReportSlug(title: string) {
  return slugify(title)
}

export function getReports() {
  return reports
}

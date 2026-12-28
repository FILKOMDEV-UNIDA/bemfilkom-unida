import { BPH, DIVISIONS } from './about'

export type EventStatus = 'upcoming' | 'planned' | 'completed'

export type Event = {
  title: string
  category: string
  status: EventStatus
  date: string
  time: string
  target: string
  brief: string
  summary: string
  code: string
  image: string
}

export const eventStatusLabels: Record<EventStatus, string> = {
  upcoming: 'Sedang Berjalan',
  planned: 'Belum Dimulai',
  completed: 'Selesai',
}

export const eventStatuses: EventStatus[] = ['upcoming', 'planned', 'completed']

const statusByProgramStatus: Record<string, EventStatus> = {
  'Belum Dimulai': 'planned',
  'Sedang Berjalan': 'upcoming',
  Selesai: 'completed',
}

const eventMeta: Record<string, { date: string; code: string; image: string }> = {
  'Pembuatan PDH FILKOM': {
    date: '2026-10-15',
    code: 'PRG-BPH-01',
    image: '/events/bazar-kreator-lokal.webp',
  },
  LDKM: {
    date: '2027-02-02',
    code: 'PRG-BPH-02',
    image: '/events/jelajah-jalur-bukit.webp',
  },
  'IT Talent Competition': {
    date: '2027-04-10',
    code: 'PRG-BPH-03',
    image: '/events/lukis-cat-air.webp',
  },
  'Studi Banding': {
    date: '2027-02-15',
    code: 'PRG-BPH-04',
    image: '/events/fotografi-lanskap-pagi.webp',
  },
  'Open Karir': {
    date: '2026-09-15',
    code: 'PRG-HR-01',
    image: '/events/seduh-kopi-lokal.webp',
  },
  'Anti Limit': {
    date: '2026-10-01',
    code: 'PRG-HR-02',
    image: '/events/tukar-buku.webp',
  },
  'Hello World': {
    date: '2027-02-08',
    code: 'PRG-HR-03',
    image: '/events/nonton-film-bintang.webp',
  },
  Akademika: {
    date: '2026-09-01',
    code: 'PRG-HR-04',
    image: '/images/home/opening-akademika.webp',
  },
  'Dokumentasi Kegiatan BEM': {
    date: '2026-09-05',
    code: 'PRG-MED-01',
    image: '/events/fotografi-lanskap-pagi.webp',
  },
  'Konten Grafis Media Sosial': {
    date: '2026-09-12',
    code: 'PRG-MED-02',
    image: '/events/lukis-cat-air.webp',
  },
  'Konten Video Media Sosial': {
    date: '2026-09-19',
    code: 'PRG-MED-03',
    image: '/events/nonton-film-bintang.webp',
  },
  'Konten Grafis Mading': {
    date: '2026-09-26',
    code: 'PRG-MED-04',
    image: '/events/keramik-tanah-liat.webp',
  },
  Relation: {
    date: '2026-09-10',
    code: 'PRG-PR-01',
    image: '/events/musik-akustik-sunset.webp',
  },
  'Information Center': {
    date: '2026-09-17',
    code: 'PRG-PR-02',
    image: '/events/tukar-buku.webp',
  },
  Partnership: {
    date: '2026-09-24',
    code: 'PRG-PR-03',
    image: '/events/bazar-kreator-lokal.webp',
  },
  'Sharing Session': {
    date: '2027-03-20',
    code: 'PRG-PR-04',
    image: '/events/seduh-kopi-lokal.webp',
  },
  'FILKOM Berbagi': {
    date: '2027-03-21',
    code: 'PRG-PR-05',
    image: '/events/piknik-bekal-bersama.webp',
  },
  Kaderisasi: {
    date: '2027-01-08',
    code: 'PRG-SS-01',
    image: '/events/jelajah-jalur-bukit.webp',
  },
  'Turnamen FILKOM': {
    date: '2027-02-15',
    code: 'PRG-SS-02',
    image: '/events/yoga-pagi.webp',
  },
  'FILKOM Gathering': {
    date: '2027-06-15',
    code: 'PRG-SS-03',
    image: '/events/piknik-bekal-bersama.webp',
  },
  'Buka Bersama Ramadhan': {
    date: '2027-03-10',
    code: 'PRG-SS-04',
    image: '/events/seduh-kopi-lokal.webp',
  },
}

const briefByProgram: Record<string, string> = {
  'Pembuatan PDH FILKOM': 'Pengadaan pakaian dinas harian mahasiswa FILKOM.',
  LDKM: 'Pelatihan dasar kepemimpinan mahasiswa FILKOM Angkatan 2026.',
  'IT Talent Competition': 'Kompetisi teknologi dan ilmu komputer untuk mahasiswa dan siswa.',
  'Studi Banding': 'Bertukar pengalaman dengan organisasi mahasiswa lain.',
  'Open Karir': 'Edukasi LinkedIn dan foto profil profesional.',
  'Anti Limit': 'Kolaborasi pengembangan website dan produk digital open source.',
  'Hello World': 'Kolaborasi website antar-BEM Fakultas Universitas Djuanda.',
  Akademika: 'Ruang belajar dan diskusi informasi akademik mahasiswa.',
  'Dokumentasi Kegiatan BEM': 'Dokumentasi foto dan video setiap kegiatan BEM.',
  'Konten Grafis Media Sosial': 'Desain grafis untuk informasi dan konten media sosial.',
  'Konten Video Media Sosial': 'Konten video informatif dan kreatif untuk media sosial.',
  'Konten Grafis Mading': 'Pengelolaan konten grafis mading FILKOM.',
  Relation: 'Menjaga komunikasi dengan organisasi dan pihak terkait.',
  'Information Center': 'Pusat informasi untuk anggota BEM dan mahasiswa FILKOM.',
  Partnership: 'Membangun kerja sama dan sponsorship dengan pihak eksternal.',
  'Sharing Session': 'Berbagi pengalaman bersama demisioner atau alumni.',
  'FILKOM Berbagi': 'Kegiatan sosial berbagi kepada masyarakat.',
  Kaderisasi: 'Pengembangan karakter dan kepemimpinan mahasiswa FILKOM.',
  'Turnamen FILKOM': 'Kompetisi olahraga antarmahasiswa FILKOM.',
  'FILKOM Gathering': 'Family gathering dan malam keakraban mahasiswa FILKOM.',
  'Buka Bersama Ramadhan': 'Buka bersama untuk mempererat kebersamaan di FILKOM.',
}

const sections = [BPH, ...DIVISIONS]

export const events: Event[] = sections.flatMap((division) => {
  const category =
    division.id === 'bph' ? 'BPH' : division.titleLines.join(' ').replace(/\.$/, '')
  return division.programs.map((program) => {
    const meta = eventMeta[program.title]
    return {
      title: program.title,
      category,
      status: statusByProgramStatus[program.status ?? ''] ?? 'planned',
      date: meta.date,
      time: program.time ?? '',
      target: program.target ?? '',
      brief: briefByProgram[program.title] ?? '',
      summary: program.description ?? '',
      code: meta.code,
      image: meta.image,
    }
  })
})

export function getEventByCode(code: string) {
  return events.find((event) => event.code === code)
}

export function getEventsByStatus(status: EventStatus, list: Event[] = events) {
  return list
    .filter((event) => event.status === status)
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function getUpcomingEvents(list: Event[] = events) {
  return getEventsByStatus('upcoming', list)
}

export function getPlannedEvents(list: Event[] = events) {
  return getEventsByStatus('planned', list)
}

export function getCompletedEvents(list: Event[] = events) {
  return getEventsByStatus('completed', list).reverse()
}

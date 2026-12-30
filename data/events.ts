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
  image?: string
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

const eventMeta: Record<string, { date: string; code: string }> = {
  'Pembuatan PDH FILKOM': { date: '2026-10-15', code: 'PRG-BPH-01' },
  LDKM: { date: '2027-02-02', code: 'PRG-BPH-02' },
  'IT Talent Competition': { date: '2027-04-10', code: 'PRG-BPH-03' },
  'Studi Banding': { date: '2027-02-15', code: 'PRG-BPH-04' },
  'PKKMB FILKOM 2026': { date: '2026-09-01', code: 'PRG-BPH-05' },
  'Milad FILKOM Ke-5': { date: '2026-09-23', code: 'PRG-BPH-06' },
  'Open Karir': { date: '2026-09-15', code: 'PRG-HR-01' },
  'Anti Limit': { date: '2026-10-01', code: 'PRG-HR-02' },
  'Hello World': { date: '2027-02-08', code: 'PRG-HR-03' },
  Akademika: { date: '2026-09-01', code: 'PRG-HR-04' },
  'Dokumentasi Kegiatan BEM': { date: '2026-09-05', code: 'PRG-MED-01' },
  'Konten Grafis Media Sosial': { date: '2026-09-12', code: 'PRG-MED-02' },
  'Konten Video Media Sosial': { date: '2026-09-19', code: 'PRG-MED-03' },
  'Konten Grafis Mading': { date: '2026-09-26', code: 'PRG-MED-04' },
  'UMKM Go Visual': { date: '2026-12-07', code: 'PRG-MED-05' },
  Relation: { date: '2026-09-10', code: 'PRG-PR-01' },
  'Information Center': { date: '2026-09-17', code: 'PRG-PR-02' },
  Partnership: { date: '2026-09-24', code: 'PRG-PR-03' },
  'Sharing Session': { date: '2027-03-20', code: 'PRG-PR-04' },
  'FILKOM Berbagi': { date: '2027-03-21', code: 'PRG-PR-05' },
  Kaderisasi: { date: '2027-01-08', code: 'PRG-SS-01' },
  'Turnamen FILKOM': { date: '2027-02-15', code: 'PRG-SS-02' },
  'FILKOM Gathering': { date: '2027-06-15', code: 'PRG-SS-03' },
  'Buka Bersama Ramadhan': { date: '2027-03-10', code: 'PRG-SS-04' },
}

const briefByProgram: Record<string, string> = {
  'Pembuatan PDH FILKOM': 'Pengadaan pakaian dinas harian mahasiswa FILKOM.',
  LDKM: 'Pelatihan dasar kepemimpinan mahasiswa FILKOM Angkatan 2026.',
  'IT Talent Competition': 'Kompetisi teknologi dan ilmu komputer untuk mahasiswa dan siswa.',
  'Studi Banding': 'Bertukar pengalaman dengan organisasi mahasiswa lain.',
  'PKKMB FILKOM 2026': 'Pengenalan kehidupan kampus bagi mahasiswa baru FILKOM.',
  'Milad FILKOM Ke-5': 'Perayaan ulang tahun Fakultas Ilmu Komputer ke-5.',
  'Open Karir': 'Edukasi LinkedIn dan foto profil profesional.',
  'Anti Limit': 'Kolaborasi pengembangan website dan produk digital open source.',
  'Hello World': 'Kolaborasi website antar-BEM Fakultas Universitas Djuanda.',
  Akademika: 'Ruang belajar dan diskusi informasi akademik mahasiswa.',
  'Dokumentasi Kegiatan BEM': 'Dokumentasi foto dan video setiap kegiatan BEM.',
  'Konten Grafis Media Sosial': 'Desain grafis untuk informasi dan konten media sosial.',
  'Konten Video Media Sosial': 'Konten video informatif dan kreatif untuk media sosial.',
  'Konten Grafis Mading': 'Pengelolaan konten grafis mading FILKOM.',
  'UMKM Go Visual': 'Pengembangan identitas visual dan media promosi untuk pelaku UMKM.',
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

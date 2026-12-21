export type EventStatus = 'upcoming' | 'planned' | 'completed'

export type Event = {
  slug: string
  title: string
  category: string
  status: EventStatus
  date: string
  location: string
  summary: string
  code: string
  image: string
  video?: string
}

export const eventStatusLabels: Record<EventStatus, string> = {
  upcoming: 'Mendatang',
  planned: 'Direncanakan',
  completed: 'Selesai',
}

export const eventStatuses: EventStatus[] = ['upcoming', 'planned', 'completed']

export const events: Event[] = [
  {
    slug: 'webinar-teknologi',
    title: 'Webinar Teknologi: AI untuk Mahasiswa',
    category: 'Webinar',
    status: 'upcoming',
    date: '2026-12-27',
    location: 'Zoom Meeting',
    summary:
      'Sesi daring tentang pemanfaatan kecerdasan buatan untuk perkuliahan, riset, dan portofolio mahasiswa.',
    code: 'EVT-26-012',
    image: '/events/webinar-teknologi.jpg',
  },
  {
    slug: 'workshop-linkedin-karier',
    title: 'Workshop LinkedIn & Karier',
    category: 'Workshop',
    status: 'upcoming',
    date: '2027-01-17',
    location: 'Gedung FILKOM, Unida',
    summary:
      'Pelatihan menyusun profil LinkedIn, CV, dan strategi melamar magang bersama praktisi industri.',
    code: 'EVT-27-001',
    image: '/events/workshop-linkedin-karier.jpg',
  },
  {
    slug: 'akademika',
    title: 'Akademika: Pekan Pengembangan Diri',
    category: 'Akademik',
    status: 'planned',
    date: '2027-02-21',
    location: 'Aula Unida, Bogor',
    summary:
      'Rangkaian kelas dan mentoring untuk membantu mahasiswa menyiapkan semester, tugas akhir, dan organisasi.',
    code: 'EVT-27-002',
    image: '/events/akademika.jpg',
  },
  {
    slug: 'open-karir',
    title: 'Open Karir: Campus Hiring Day',
    category: 'Karier',
    status: 'planned',
    date: '2027-03-14',
    location: 'Gedung FILKOM, Unida',
    summary:
      'Pertemuan langsung mahasiswa dengan perusahaan teknologi, alumni, dan mitra rekrutmen.',
    code: 'EVT-27-003',
    image: '/events/open-karir.jpg',
  },
  {
    slug: 'filkom-fest',
    title: 'FILKOM Fest 2026',
    category: 'Festival',
    status: 'completed',
    date: '2026-11-15',
    location: 'Lapangan Unida',
    summary:
      'Perayaan tahunan fakultas berisi kompetisi, pameran karya mahasiswa, dan panggung seni.',
    code: 'EVT-26-011',
    image: '/events/filkom-fest.jpg',
  },
]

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

export function getEventBySlug(slug: string, list: Event[] = events) {
  return list.find((event) => event.slug === slug)
}

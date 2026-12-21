export type EventStatus = 'upcoming' | 'planned' | 'completed'

export type Event = {
  title: string
  category: string
  status: EventStatus
  date: string
  location: string
  summary: string
  code: string
  image: string
}

export const eventStatusLabels: Record<EventStatus, string> = {
  upcoming: 'Mendatang',
  planned: 'Direncanakan',
  completed: 'Selesai',
}

export const eventStatuses: EventStatus[] = ['upcoming', 'planned', 'completed']

export const events: Event[] = [
  {
    title: 'Musik Akustik Sunset',
    category: 'Musik',
    status: 'upcoming',
    date: '2026-12-10',
    location: 'Taman Unida, Bogor',
    summary: 'Nikmati musik akustik sambil menyaksikan matahari terbenam.',
    code: 'EVT-26-010',
    image: '/events/musik-akustik-sunset.webp',
  },
  {
    title: 'Fotografi Lanskap Pagi',
    category: 'Fotografi',
    status: 'upcoming',
    date: '2027-01-17',
    location: 'Bukit Cikeruh, Bogor',
    summary: 'Belajar memotret lanskap saat cahaya pagi mulai muncul.',
    code: 'EVT-27-001',
    image: '/events/fotografi-lanskap-pagi.webp',
  },
  {
    title: 'Jelajah Jalur Bukit',
    category: 'Alam',
    status: 'upcoming',
    date: '2027-02-24',
    location: 'Jalur Bukit Cikeruh, Bogor',
    summary: 'Jelajahi jalur bukit sambil mengenali tanaman di sekitarnya.',
    code: 'EVT-27-002',
    image: '/events/jelajah-jalur-bukit.webp',
  },
  {
    title: 'Nonton Film di Bawah Bintang',
    category: 'Film',
    status: 'upcoming',
    date: '2027-03-08',
    location: 'Lapangan Unida, Bogor',
    summary: 'Tonton film pendek dan diskusikan ceritanya di bawah bintang.',
    code: 'EVT-27-003',
    image: '/events/nonton-film-bintang.webp',
  },
  {
    title: 'Lukis Cat Air di Alam Terbuka',
    category: 'Seni',
    status: 'planned',
    date: '2027-04-12',
    location: 'Taman FILKOM, Unida',
    summary: 'Lukis pemandangan dengan cat air di ruang terbuka.',
    code: 'EVT-27-004',
    image: '/events/lukis-cat-air.webp',
  },
  {
    title: 'Seduh Kopi Lokal',
    category: 'Kuliner',
    status: 'planned',
    date: '2027-05-21',
    location: 'Kedai Kopi Lokal, Bogor',
    summary: 'Cicipi kopi lokal dan pelajari cara menyeduhnya.',
    code: 'EVT-27-005',
    image: '/events/seduh-kopi-lokal.webp',
  },
  {
    title: 'Piknik Bekal Bersama',
    category: 'Sosial',
    status: 'planned',
    date: '2027-06-06',
    location: 'Padang Rumput Unida, Bogor',
    summary: 'Bawa bekal favorit dan makan siang bersama di padang rumput.',
    code: 'EVT-27-006',
    image: '/events/piknik-bekal-bersama.webp',
  },
  {
    title: 'Keramik Tanah Liat',
    category: 'Kerajinan',
    status: 'planned',
    date: '2027-07-19',
    location: 'Studio Keramik FILKOM, Unida',
    summary: 'Coba membentuk mangkuk kecil dari tanah liat.',
    code: 'EVT-27-007',
    image: '/events/keramik-tanah-liat.webp',
  },
  {
    title: 'Yoga Pagi',
    category: 'Kesehatan',
    status: 'planned',
    date: '2027-08-27',
    location: 'Lapangan Unida, Bogor',
    summary: 'Mulai pagi dengan yoga dan latihan napas di alam terbuka.',
    code: 'EVT-27-008',
    image: '/events/yoga-pagi.webp',
  },
  {
    title: 'Tukar Buku',
    category: 'Literasi',
    status: 'planned',
    date: '2027-09-14',
    location: 'Perpustakaan Unida, Bogor',
    summary: 'Tukar buku bacaan dan ceritakan bagian yang paling berkesan.',
    code: 'EVT-27-009',
    image: '/events/tukar-buku.webp',
  },
  {
    title: 'Bazar Kreator Lokal',
    category: 'Bazar',
    status: 'planned',
    date: '2027-10-23',
    location: 'Selasar FILKOM, Unida',
    summary: 'Temukan kerajinan dan camilan buatan kreator lokal.',
    code: 'EVT-27-010',
    image: '/events/bazar-kreator-lokal.webp',
  },
  {
    title: 'Pengamatan Bintang',
    category: 'Astronomi',
    status: 'planned',
    date: '2027-11-30',
    location: 'Observatorium Unida, Bogor',
    summary: 'Amati langit malam dan belajar mengenali rasi bintang.',
    code: 'EVT-27-011',
    image: '/events/pengamatan-bintang.webp',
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

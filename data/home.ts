import { eventStatusLabels, events as eventItems } from './events'

export type HomeStat = {
  value: string
  label: string
  icon: string
  iconClass: string
}

export type HomeMission = {
  number: string
  title: string
  description: string
}

export type HomeProgram = {
  image: string
  title?: string
  description?: string
}

export type HomeNews = {
  title: string
  description: string
  image: string
}

export const hero = {
  badge: 'Kabinet Ekakarsa · Satu Karsa, Berjuta Asa',
  headlineStart: 'Satu rumah untuk',
  headlineConjunction: 'dan',
  headlineEnd: 'mahasiswa FILKOM.',
  chips: [
    { label: 'Event', icon: 'calendar', bg: '#2fc5e0', fg: '#04121f' },
    { label: 'Akademika', icon: 'book', bg: '#22c55e', fg: '#ffffff' },
    { label: 'unida.dev', icon: 'code', bg: '#5865f2', fg: '#ffffff' },
    { label: 'Karier', icon: 'briefcase', bg: '#f97316', fg: '#ffffff' },
  ] as const,
  subtitle:
    'Program kolaboratif agar mahasiswa FILKOM bisa berinovasi, berkarya, dan memberi dampak nyata.',
  ctaLabel: 'Lihat program kami',
  ctaHref: '#programs',
  secondaryCtaLabel: 'Kenali kabinet',
  secondaryCtaHref: '/about',
}

export const focusAreas: Array<{ label: string; icon?: string }> = [
  { label: 'LDKM FILKOM', icon: '/images/home/icon-study.svg' },
  { label: 'Milad FILKOM', icon: '/images/home/icon-community.svg' },
  { label: 'KPU FILKOM', icon: '/images/home/icon-curhat.svg' },
  { label: 'Absendulu', icon: '/images/home/icon-achievers.svg' },
  { label: 'Akademika', icon: '/images/home/icon-study.svg' },
  { label: 'MenfessFilkom', icon: '/images/home/icon-community.svg' },
]

export const about = {
  intro:
    'A space where innovation meets collaboration, empowering students to create ideas, drive change, and make a meaningful impact.',
  photo: '/images/home/hero-photo.webp',
  caption: 'Kabinet Ekakarsa',
}

export const stats: HomeStat[] = [
  {
    value: '21+',
    label: 'Program Kerja',
    icon: '/images/home/icon-arrow-up.svg',
    iconClass: 'size-5',
  },
  {
    value: '38+',
    label: 'Anggota',
    icon: '/images/home/icon-arrow-up.svg',
    iconClass: 'size-5',
  },
  {
    value: '500+',
    label: 'Followers',
    icon: '/images/home/icon-followers.svg',
    iconClass: 'size-[35px]',
  },
  {
    value: '2026',
    label: 'Periode Aktif',
    icon: '/images/home/icon-calendar.svg',
    iconClass: 'size-8',
  },
]

export const visionMission = {
  intro:
    'Driven by collaboration, innovation, and shared aspirations, BEM FILKOM empowers students to grow and create meaningful impact.',
  vision:
    'To become an innovative, collaborative, and inclusive student organization that empowers FILKOM students to grow, contribute, and create meaningful impact through technology and collective action.',
  missions: [
    {
      number: '01',
      title: 'Foster Collaboration',
      description: 'Strengthen relationships among FILKOM students.',
    },
    {
      number: '02',
      title: 'Encourage Innovation',
      description: 'Promote creativity and technological development.',
    },
    {
      number: '03',
      title: 'Represent Aspirations',
      description: 'Provide a platform where every student voice matters.',
    },
    {
      number: '04',
      title: 'Empower Potential',
      description: 'Develop academic, professional, and leadership skills.',
    },
    {
      number: '05',
      title: 'Create Impact',
      description: 'Build partnerships and contribute to society.',
    },
  ] satisfies HomeMission[],
}

export const programs = {
  intro:
    'Our platforms and programs aim to holistically develop the potential of every FILKOM student through technology, innovation, and collaboration.',
  items: [
    {
      image: '/images/home/program-1.webp',
      title: 'LDKM FILKOM',
      description:
        'Pelatihan dasar kepemimpinan untuk mengembangkan kemampuan komunikasi, kerja sama, tanggung jawab, dan pengambilan keputusan mahasiswa.',
    },
    {
      image: '/images/home/program-2.webp',
      title: 'IT Talent Competition',
      description:
        'Kompetisi di bidang teknologi dan ilmu komputer sebagai wadah untuk mengembangkan kemampuan dan kreativitas peserta.',
    },
    {
      image: '/images/home/program-3.webp',
      title: 'Open Karir',
      description:
        'Kegiatan pengembangan personal branding melalui edukasi LinkedIn dan pembuatan foto profil profesional.',
    },
    {
      image: '/images/home/news-1.webp',
      title: 'Hello World',
      description:
        'Kolaborasi pengembangan website antar-BEM Fakultas di lingkungan Universitas Djuanda.',
    },
    {
      image: '/images/home/news-3.webp',
      title: 'Akademika',
      description:
        'Wadah belajar, berbagi pengetahuan, diskusi, dan penyebaran informasi akademik untuk mendukung pengembangan mahasiswa FILKOM.',
    },
  ] satisfies HomeProgram[],
}

export type HomeEvent = {
  date: string
  badge: string
  title: string
  department: string
  teamLabel: string
  team: string[]
  extraMembers: string
  meta: Array<{ icon: string; text: string }>
  linkLabel: string
}

export const events: HomeEvent[] = eventItems.map((event) => ({
  date: event.date,
  badge: eventStatusLabels[event.status],
  title: event.title,
  department: event.category,
  teamLabel: 'Penyelenggara',
  team: [],
  extraMembers: '',
  meta: [
    { icon: '/images/home/tl-date.svg', text: event.time },
    { icon: '/images/home/tl-place.svg', text: `Sasaran: ${event.target}` },
    { icon: '/images/home/tl-desc.svg', text: event.summary },
  ],
  linkLabel: 'lihat selengkapnya',
}))

export const news: HomeNews[] = [
  {
    title: 'LDKM FILKOM',
    description:
      'Pelatihan dasar kepemimpinan untuk mahasiswa FILKOM Angkatan 2026 pada Desember 2026.',
    image: '/images/home/news-1.webp',
  },
  {
    title: 'IT Talent Competition',
    description:
      'Kompetisi teknologi dan ilmu komputer untuk mahasiswa dan siswa SMA/SMK sederajat pada April 2027.',
    image: '/images/home/news-2.webp',
  },
  {
    title: 'Open Karir',
    description:
      'Pengembangan personal branding melalui edukasi LinkedIn dan pembuatan foto profil profesional.',
    image: '/images/home/news-3.webp',
  },
]

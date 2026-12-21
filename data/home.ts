import { formatEventDate } from '../lib/formatEventDate'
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
    value: '24+',
    label: 'Program Kerja',
    icon: '/images/home/icon-arrow-up.svg',
    iconClass: 'size-5',
  },
  {
    value: '30+',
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
    { image: '/images/home/program-1.webp' },
    {
      image: '/images/home/program-2.webp',
      title: 'Academica',
      description: 'Program pengembangan akademik dan keprofesian mahasiswa FILKOM.',
    },
    { image: '/images/home/program-3.webp' },
    {
      image: '/images/home/news-1.webp',
      title: 'Beasiswa',
      description: 'Dukungan biaya untuk wujudkan impian pendidikanmu.',
    },
    {
      image: '/images/home/news-3.webp',
      title: 'Mentoring Karier',
      description: 'Temukan arah karier bersama mentor berpengalaman.',
    },
  ] satisfies HomeProgram[],
}

export type HomeEvent = {
  date: string
  image?: string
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
  image: event.image,
  badge: eventStatusLabels[event.status],
  title: event.title,
  department: event.category,
  teamLabel: 'Penyelenggara',
  team: [],
  extraMembers: '',
  meta: [
    { icon: '/images/home/tl-date.svg', text: formatEventDate(event.date).full },
    { icon: '/images/home/tl-place.svg', text: event.location },
    { icon: '/images/home/tl-desc.svg', text: event.summary },
  ],
  linkLabel: 'lihat selengkapnya',
}))

export const news: HomeNews[] = [
  {
    title: 'beasiswa.',
    description: 'Dukungan biaya untuk wujudkan impian pendidikanmu',
    image: '/images/home/news-1.webp',
  },
  {
    title: 'pelatihan intensif.',
    description: 'Tingkatkan keterampilan Anda dengan program pembelajaran mendalam.',
    image: '/images/home/news-2.webp',
  },
  {
    title: 'mentoring karier',
    description: 'Temukan arah karier bersama mentor berpengalaman.',
    image: '/images/home/news-3.webp',
  },
]

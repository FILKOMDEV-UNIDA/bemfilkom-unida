import type { CoverflowSlide } from '../components/ui/coverflow-carousel'

export const projectPageCopy = {
  meta: {
    title: 'Project — BEM FILKOM UNIDA',
    description:
      'Kumpulan project dan karya mahasiswa FILKOM Universitas Djuanda.',
  },
  hero: {
    badge: 'FILKOM Dev',
    title: 'Showcase Project FILKOM Dev',
  },
  submit: {
    eyebrow: 'Open Submission',
    title: 'Built something worth showing?',
    description:
      'Put your work in front of the FILKOM community. Submit your project and let it be part of the FILKOM Dev showcase.',
    qrLabel: 'Scan to submit your project',
    qrPlaceholder: 'QR Code',
  },
}

export const projectSlides: CoverflowSlide[] = [
  {
    src: '/images/home/hero-photo.webp',
    alt: 'Tampilan website unida.dev',
    title: 'unida.dev',
    subtitle: 'Web Platform',
  },
  {
    src: '/project/absendulu-project.png',
    fit: 'contain',
    alt: 'Tampilan aplikasi Absendulu',
    title: 'Absendulu',
    subtitle: 'Digital Attendance for FILKOM UNIDA · Internal Organization Web App',
    github: 'https://github.com/FILKOMDEV-UNIDA/absendulu.git',
    web: 'https://absendulu-filkom.vercel.app/',
  },
  {
    src: '/images/home/kpu.webp',
    alt: 'Tampilan sistem KPU FILKOM',
    title: 'KPU FILKOM',
    subtitle: 'Web App',
  },
  {
    src: '/images/home/menfess&songfess.png',
    alt: 'Tampilan layanan Menfess FILKOM',
    title: 'Menfess FILKOM',
    subtitle: 'Bot & Layanan',
  },
  {
    src: '/images/home/akademika.png',
    alt: 'Tampilan platform Akademika',
    title: 'Akademika',
    subtitle: 'Learning Platform',
  },
  {
    src: '/images/home/open-career.webp',
    alt: 'Suasana IT Talent Competition',
    title: 'IT Talent Competition',
    subtitle: 'Event & Kompetisi',
  },
]

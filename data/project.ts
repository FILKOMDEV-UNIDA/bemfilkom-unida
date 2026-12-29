import type { CoverflowSlide } from '../components/ui/coverflow-carousel'

export const projectPageCopy = {
  meta: {
    title: 'BEM FILKOM UNIDA',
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
    src: '/project/wemovies-ai.png',
    fit: 'contain',
    alt: 'AI for Smart Recommendation System - WeMovies AI is a movie discovery app powered by a hybrid recommender system, TMDB metadata, runtime-loaded ML artifacts, and a production-ready contact flow.',
    title: 'WeMovies AI',
    subtitle: 'Web Platform',
    github: 'https://github.com/aliimndev/capstone-project.git',
    web: 'https://wemoviesai.vercel.app/',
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
    src: '/project/ldkm-26.png',
    fit: 'contain',
    alt: 'Tampilan website LDKM FILKOM 2026',
    title: 'LDKM FILKOM 2026',
    subtitle: 'Leadership Development for FILKOM UNIDA · Internal Organization Web App',
    github: 'https://github.com/FILKOMDEV-UNIDA/ldkm-filkom-26.git',
    web: 'https://ldkm-filkom-26.vercel.app/',
  },
]

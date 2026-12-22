export type Division = {
  slug: string
  name: string
  description: string
}

export const divisions: Division[] = [
  {
    slug: 'human-resources',
    name: 'Human Resources',
    description:
      'Mengembangkan potensi mahasiswa melalui kegiatan pengembangan diri, keterampilan, dan kolaborasi di bidang teknologi maupun nonteknologi.',
  },
  {
    slug: 'media-information',
    name: 'Media Information',
    description:
      'Mengelola dokumentasi, konten, dan penyebaran informasi BEM FILKOM melalui berbagai media agar informasi tersampaikan secara kreatif dan efektif.',
  },
  {
    slug: 'public-relations',
    name: 'Public Relations',
    description:
      'Membangun dan menjaga hubungan serta komunikasi BEM FILKOM dengan berbagai pihak melalui koordinasi, kerja sama, dan kegiatan sosial.',
  },
  {
    slug: 'student-society',
    name: 'Student Society',
    description:
      'Mewadahi kegiatan mahasiswa FILKOM dalam membangun kebersamaan, kekompakan, dan pengembangan karakter melalui berbagai kegiatan kemahasiswaan.',
  },
]

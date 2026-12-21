export const eventsPageCopy = {
  meta: {
    title: 'Event — BEM FILKOM UNIDA',
    description:
      'Jadwal kegiatan, workshop, dan program kerja terbaru BEM FILKOM Universitas Djuanda.',
  },
  hero: {
    title: 'Events',
    description: 'Cek jadwal kegiatan, workshop, sampai proker terbaru BEM FILKOM di sini.',
  },
  filters: {
    all: 'Semua',
    groupLabel: 'Navigasi acara',
  },
  upcoming: {
    title: 'Event Mendatang',
    description: 'Pilih kategori acara yang mau kamu cek.',
    countSuffix: 'acara',
  },
  planned: {
    titleLead: 'Event yang',
    titleAccent: 'kami rencanakan.',
    description: 'Lagi disiapin pengurus. Pantau terus info tanggal dan pendaftarannya.',
  },
  hint: 'Scroll, geser kartu, atau pakai tombol panah buat lihat acara lain.',
  controls: {
    previous: 'Acara sebelumnya',
    next: 'Acara berikutnya',
  },
  carousel: {
    label: 'Kartu acara BEM FILKOM',
    backLabel: 'Acara',
    announce: (index: number, total: number, title: string, status: string) =>
      `Kartu ${index + 1} dari ${total}: ${title}, status ${status}`,
    openDetail: (title: string) => `Lihat detail ${title}`,
  },
  detail: {
    heading: 'Detail Acara',
    close: 'Tutup detail acara',
    date: 'Tanggal',
    location: 'Lokasi',
    category: 'Kategori',
    code: 'Kode',
  },
  empty: {
    title: 'Belum ada acara',
    description: 'Acara BEM FILKOM akan muncul di sini begitu jadwalnya dirilis.',
  },
}

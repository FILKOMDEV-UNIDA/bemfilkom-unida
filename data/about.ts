export type Member = {
  name: string
  role: string
  image: string
}

export type Division = {
  id: string
  titleLines: string[]
  description: string
  members: Member[]
}

const img = (file: string) => `/images/about/${file}.jpg`
const member = (name: string, role: string, file: string): Member => ({ name, role, image: img(file) })

export const BPH: Division = {
  id: 'bph',
  titleLines: ['Badan', 'Pengurus', 'Harian.'],
  description:
    'Badan Pengurus Harian mengarahkan jalannya organisasi, mengawal program kerja, dan memastikan setiap divisi bergerak menuju tujuan bersama.',
  members: [
    member('Arinda', 'BPH', 'arinda'),
    member('Rizky Akbar', 'BPH', 'rizky-akbar'),
  ],
}

export const DIVISIONS: Division[] = [
  {
    id: 'human-resource',
    titleLines: ['Human', 'Resource.'],
    description:
      'Human Resource mendukung pengembangan anggota dengan membantu mereka mengenali potensi, mengasah keterampilan, dan membangun kerja sama tim.',
    members: [
      member('Alle Imanudin', 'Human Resource', 'alle-imanudin'),
      member('Yasin', 'Human Resource', 'yasin'),
      member('M. Fikri', 'Human Resource', 'm-fikri'),
      member('Bagus', 'Human Resource', 'bagus'),
    ],
  },
  {
    id: 'student-association',
    titleLines: ['Student', 'Association.'],
    description:
      'Student Association mewadahi aspirasi mahasiswa dan mendorong keterlibatan mereka melalui kegiatan yang mempererat hubungan antarmahasiswa.',
    members: [
      member('Rian', 'Student Association', 'rian'),
      member('Safira', 'Student Association', 'safira'),
      member('Aji', 'Student Association', 'aji'),
      member('Dimas', 'Student Association', 'dimas'),
    ],
  },
  {
    id: 'media-information',
    titleLines: ['Media', 'Information.'],
    description:
      'Media Information mengelola kanal informasi organisasi, mendokumentasikan kegiatan, dan mengemas kabar terbaru dalam konten yang mudah dipahami.',
    members: [
      member('Suci', 'Media Information', 'suci'),
      member('Nadia Putri', 'Media Information', 'nadia-putri'),
      member('Alzahra', 'Media Information', 'alzahra'),
      member('Raka Wijaya', 'Media Information', 'raka-wijaya'),
    ],
  },
  {
    id: 'public-relations',
    titleLines: ['Public', 'Relations.'],
    description:
      'Public Relations menjalin komunikasi dengan pihak luar, menjaga hubungan dengan mitra, dan membuka peluang kolaborasi bagi organisasi.',
    members: [
      member('Farhan', 'Public Relations', 'farhan'),
      member('Aditya Satria', 'Public Relations', 'aditya-satria'),
      member('Kevin Tan', 'Public Relations', 'kevin-tan'),
      member('Fajar Utama', 'Public Relations', 'fajar-utama'),
    ],
  },
  {
    id: 'koordinasi',
    titleLines: ['Koordinasi'],
    description:
      'Tim Koordinasi menyelaraskan jadwal dan kebutuhan antardivisi agar setiap tim tahu apa yang perlu disiapkan dan kegiatan berjalan lancar.',
    members: [
      member('Arif Nugraha', 'Koordinasi', 'arif-nugraha'),
      member('Galang Aji', 'Koordinasi', 'galang-aji'),
      member('Reza Putra', 'Koordinasi', 'reza-putra'),
      member('Naufal', 'Koordinasi', 'naufal'),
    ],
  },
]

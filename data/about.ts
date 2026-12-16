export type Member = {
  name: string
  role: string
  image: string
}

export type Program = {
  title: string
  description?: string
  background?: string
  goals?: string[]
}

export type Division = {
  id: string
  titleLines: string[]
  description: string
  members: Member[]
  programs: Program[]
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
  programs: [],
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
      member('Sigit', 'Human Resource', 'aditya-satria'),
    ],
    programs: [
      {
        title: 'Open Karir',
        description:
          'Program pengenalan dan praktik langsung mengenai personal branding serta LinkedIn, ditutup dengan sesi foto profil profesional bagi mahasiswa FILKOM.',
        background:
          'Banyak mahasiswa FILKOM belum memanfaatkan LinkedIn dan personal branding sejak awal kuliah, padahal pengalaman organisasi, proyek, dan sertifikasi dapat mulai didokumentasikan sedari dini.',
        goals: [
          'Meningkatkan kesadaran mahasiswa akan pentingnya personal branding dan portofolio.',
          'Membekali cara membuat dan mengoptimalkan profil LinkedIn.',
          'Menyediakan foto profil profesional untuk kebutuhan LinkedIn/CV.',
        ],
      },
      {
        title: 'Anti Limit',
        description:
          'Digitalisasi internal fakultas: website untuk BEM, DPM, dan pusat informasi kegiatan seluruh organisasi mahasiswa.',
        background:
          'Informasi kegiatan organisasi mahasiswa masih tersebar di banyak tempat, sehingga perlu satu pusat informasi yang terintegrasi.',
        goals: [
          'Membangun website internal untuk BEM dan DPM.',
          'Menyediakan pusat informasi kegiatan seluruh organisasi mahasiswa.',
          'Mendorong digitalisasi organisasi di lingkungan fakultas.',
        ],
      },
      {
        title: 'Hello World',
        description:
          'Kolaborasi pengembangan website BEM di seluruh fakultas Universitas Djuanda sebagai sarana informasi dan digitalisasi organisasi.',
        background:
          'Tiap fakultas punya kebutuhan informasi sendiri, dan belum semua BEM memiliki website sebagai sarana informasi resmi.',
        goals: [
          'Berkolaborasi mengembangkan website BEM antarfakultas.',
          'Menyediakan sarana informasi yang mudah diakses mahasiswa.',
          'Mendorong digitalisasi organisasi mahasiswa se-UNIDA.',
        ],
      },
      {
        title: 'Akademika',
        description:
          'Ruang belajar bersama lintas angkatan untuk berbagi ilmu, berdiskusi, dan mendapatkan informasi seputar kegiatan serta event IT.',
        background:
          'Mahasiswa dari berbagai angkatan belum punya wadah bersama untuk berbagi pemahaman dan saling membantu dalam belajar.',
        goals: [
          'Membangun komunitas belajar lintas angkatan.',
          'Memfasilitasi berbagi ilmu dan diskusi.',
          'Menyebarkan informasi kegiatan dan event IT.',
        ],
      },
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
    programs: [],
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
    programs: [],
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
    programs: [],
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
    programs: [],
  },
]
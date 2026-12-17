export type Member = {
  name: string
  role: string
  image: string
  imageScale?: number
  imagePosition?: string
  linkedin?: string
  github?: string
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
const member = (
  name: string,
  role: string,
  file: string,
  options?: {
    imageScale?: number
    imagePosition?: string
    linkedin?: string
    github?: string
  },
): Member => ({ name, role, image: img(file), ...options })

export const BPH: Division = {
  id: 'bph',
  titleLines: ['Badan', 'Pengurus', 'Harian.'],
  description:
    'Badan Pengurus Harian mengarahkan jalannya organisasi, mengawal program kerja, dan memastikan setiap divisi bergerak menuju tujuan bersama.',
  members: [
    member('Arinda', 'BPH', 'arinda', {
      linkedin: 'https://www.linkedin.com/in/arinda-setyo-rini/',
      github: 'https://github.com/arindasr',
    }),
    member('Irman Prasetya', 'BPH', 'irman-prasetya', {
      linkedin: 'https://id.linkedin.com/in/irman-prasetiya-maulidina-6593263a6',
    }),
    member('Amanda Neisya', 'BPH', 'amanda-neisya', {
      linkedin: 'https://www.linkedin.com/in/amanda-neisya-yulyana/',
      github: 'https://github.com/AmandaNeisya',
    }),
    member('Dziqri Restu', 'BPH', 'dziqri-restu'),
    member('Abilpa Siti Kholifah', 'Bendahara BPH', 'abilpa-siti-kholifah', {
      linkedin: 'https://www.linkedin.com/in/abilfa-siti-kholifah-84145b188/',
      github: 'https://github.com/abilpa',
    }),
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
      member('Alee', 'Human Resource', 'alee', {
        linkedin: 'https://www.linkedin.com/in/ali-imannudin/',
        github: 'https://github.com/aliimndev',
      }),
      member('Yasin', 'Human Resource', 'yasin'),
      member('M. Fikri', 'Human Resource', 'm-fikri', {
        linkedin: 'https://www.linkedin.com/in/muhammad-fikri-b3766a2b1/',
        github: 'https://github.com/fiksdevploper',
      }),
      member('Bagus', 'Human Resource', 'bagus', {
        linkedin: 'https://www.linkedin.com/in/bagus-raihan-094166340/',
        github: 'https://github.com/Raigusss',
      }),
      member('Raddin', 'Human Resource', 'raddin-pratama', {
        linkedin: 'https://www.linkedin.com/in/raddin-pr/',
      }),
      member('Sigit', 'Human Resource', 'sigit-aditya-saputra', {
        github: 'https://github.com/Joyy01-zero',
      }),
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
        title: 'Academica',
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
      member('Rian', 'Student Association', 'rian', {
        github: 'https://github.com/ryankaliky07',
      }),
      member('Safira', 'Student Association', 'safira'),
      member('Aji', 'Student Association', 'aji'),
      
      member('Alfida Khaira', 'Student Association', 'alfida-khaira', {
        linkedin: 'https://www.linkedin.com/in/alfida-khaira-annasa-9098b0445/',
      }),
      member('M. Faiz Nasai', 'Student Association', 'm-faiz-nasai', {
        linkedin: 'https://www.linkedin.com/in/muhamad-faiz-nasai-94ab42455/',
      }),
      member('Alfrina Tiara', 'Student Association', 'alfrina-tiara', {
        github: 'https://github.com/Alfrinatiaraandini1',
      }),
      member('Nasywa Nayla', 'Student Association', 'nasywa-nayla', {
        github: 'https://github.com/nasywanayla119-glitch',
      }),
      member('Aldia Riski Fauzi', 'Student Association', 'aldia-riski-fauzi', {
        github: 'https://github.com/AldiaRiski14',
      }),
    ],
    programs: [],
  },
  {
    id: 'media-information',
    titleLines: ['Media', 'Information.'],
    description:
      'Media Information mengelola kanal informasi organisasi, mendokumentasikan kegiatan, dan mengemas kabar terbaru dalam konten yang mudah dipahami.',
    members: [
      member('Suci', 'Media Information', 'suci', {
        linkedin: 'https://www.linkedin.com/in/suci-avrillia/',
        github: 'https://github.com/suciavrillia',
      }),
      member('Alzahra', 'Media Information', 'alzahra', {
        github: 'https://github.com/alzahraaja',
      }),
      member('Ibnu Ahmar', 'Media Information', 'ibnu-ahmar-ihsanudin', {
        linkedin: 'https://www.linkedin.com/in/ibnu-ahmar-112769309?trk=contact-info',
        github: 'https://github.com/Ahhmmr',
      }),
      member('Annisa Citra', 'Media Information', 'annisa-citra', {
        github: 'https://github.com/annisacitraindramahardika',
      }),
      member('Frazelia', 'Media Information', 'frazelia-arsyanda'),
      member('Raden M. Rogib', 'Media Information', 'raden-m-rogib', {
        github: 'https://github.com/RADENROGIB',
      }),
      member('Farhan 25', 'Media Information', 'farhan-25', {
        imageScale: 1.25,
        imagePosition: '50% 20%',
      }),
    ],
    programs: [],
  },
  {
    id: 'public-relations',
    titleLines: ['Public', 'Relations.'],
    description:
      'Public Relations menjalin komunikasi dengan pihak luar, menjaga hubungan dengan mitra, dan membuka peluang kolaborasi bagi organisasi.',
    members: [
       member('Pratama Rizky', 'Public Relations', 'pratama-rizky', {
        github: 'https://github.com/pratama28226-glitch',
      }),
      member('Sulis Sri Utami', 'Public Relations', 'sulis-sri-utami', {
        linkedin: 'https://www.linkedin.com/in/sulis-sri-utami-126b68332/',
        github: 'https://github.com/ujaaa',
      }),
      member('Arjuna', 'Public Relations', 'arjuna-aulia-gifari', {
        linkedin:
          'https://www.linkedin.com/in/arjuna-aulia-74b47a397?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        github: 'https://github.com/ArjunaAG18',
      }),
      member('Nindia', 'Public Relations', 'nindia-nur-artika', {
        linkedin: 'https://www.linkedin.com/in/nrxtka/',
        github: 'https://github.com/nrxtka',
      }),
      member('Farhan', 'Public Relations', 'farhan', {
        github: 'https://github.com/farhanalghifari13',
      }),
      member('Lia', 'Public Relations', 'lia', {
        imageScale: 1.35,
        imagePosition: '50% 50%',
      }),
    ],
    programs: [],
  },
]
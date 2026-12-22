export type Member = {
  name: string
  role: string
  image: string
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

const img = (file: string) => `/images/about/${file}.webp`
const member = (
  name: string,
  role: string,
  file: string,
  links?: { linkedin?: string; github?: string },
): Member => ({ name, role, image: img(file), ...links })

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
    member('Abilpa Siti Kholifah', 'BPH', 'abilpa-siti-kholifah', {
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
      member('Alee', 'Human Resource', 'ale', {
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
      { title: 'Anti Limit' },
      { title: 'Hello World' },
      { title: 'Academica' },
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
      member('Elsa Aulia', 'Student Association', 'elsa-aulia'),
      member('Alfida Khaira', 'Student Association', 'alfida-khaira', {
        linkedin: 'https://www.linkedin.com/in/alfida-khaira-annasa-9098b0445/',
      }),
      member('M. Faiz Nasai', 'Student Association', 'm-faiz-nasai', {
        linkedin: 'https://www.linkedin.com/in/muhamad-faiz-nasai-94ab42455/',
      }),
      member('Alfrina Tiara', 'Student Association', 'alfrina-tiara', {
        github: 'https://github.com/Alfrinatiaraandini1',
      }),
      member('Aldia Riski Fauzi', 'Student Association', 'aldia-riski-fauzi', {
        github: 'https://github.com/AldiaRiski14',
      }),
      member('Nasywa Nayla', 'Student Association', 'nasywa-nayla', {
        github: 'https://github.com/nasywanayla119-glitch',
      }),
      member('Tubagus M. Ihsan', 'Student Association', 'tubagus-m-ihsan'),
      member('Nurjihan Djakwan', 'Student Association', 'nurjihan-djakwan'),
      member('Indria Nur Putri', 'Student Association', 'indria-nur-putri'),
      member('Aji', 'Student Association', 'aji'),
      member('Ken Farrel Wahab', 'Student Association', 'ken-farrel-wahab'),
      member('M. Ikhsan Ramadhani', 'Student Association', 'm-ikhsan-ramadhani'),
      member('Muhammad Raeyhan', 'Student Association', 'muhammad-raeyhan'),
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
      member('Muhammad Abdullah Farhan', 'Media Information', 'muhammad-abdullah-farhan'),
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
     
      member('Ghifari Hendrawansyah', 'Public Relations', 'ghifari-hendrawansyah'),
      member('Farhan', 'Public Relations', 'farhan', {
        github: 'https://github.com/farhanalghifari13',
      }),
      member('Lia Nur Awalia', 'Public Relations', 'lia-nur-awalia', {
        github: 'https://github.com/haiyaya3',
      }),
    ],
    programs: [],
  },
]

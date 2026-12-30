export type Member = {
  name: string
  role: string
  year?: string
  image: string
  linkedin?: string
  github?: string
}

export type Program = {
  title: string
  description?: string
  target?: string
  time?: string
  status?: string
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
  year: string,
  file: string,
  links?: { linkedin?: string; github?: string },
): Member => ({ name, role, year, image: img(file), ...links })

export const BPH: Division = {
  id: 'bph',
  titleLines: ['Badan', 'Pengurus', 'Harian.'],
  description:
    'Mengatur koordinasi, administrasi, dan pelaksanaan program kerja BEM FILKOM agar berjalan terarah dan sesuai dengan tujuan organisasi.',
  members: [
    member('Arinda', 'Ketua', '2024', 'arinda', {
      linkedin: 'https://www.linkedin.com/in/arinda-setyo-rini/',
      github: 'https://github.com/arindasr',
    }),
    member('Irman Prasetya', 'Wakil Ketua', '2024', 'irman-prasetya', {
      linkedin: 'https://id.linkedin.com/in/irman-prasetiya-maulidina-6593263a6',
    }),
    member('Amanda Neisya', 'Sekretaris I', '2024', 'amanda-neisya', {
      linkedin: 'https://www.linkedin.com/in/amanda-neisya-yulyana/',
      github: 'https://github.com/AmandaNeisya',
    }),
    member('Dziqri Restu', 'Sekretaris II', '2024', 'dziqri-restu'),
    member('Abilpa Siti Kholifah', 'Bendahara', '2024', 'abilpa-siti-kholifah', {
      linkedin: 'https://www.linkedin.com/in/abilfa-siti-kholifah-84145b188/',
      github: 'https://github.com/abilpa',
    }),
  ],
  programs: [
    {
      title: 'Pembuatan PDH FILKOM',
      description:
        'Pengadaan Pakaian Dinas Harian (PDH) sebagai identitas dan atribut mahasiswa Fakultas Ilmu Komputer.',
      target: 'Mahasiswa FILKOM',
      time: 'Oktober–November 2026',
      status: 'Belum Dimulai',
    },
    {
      title: 'LDKM',
      description:
        'Pelatihan dasar kepemimpinan untuk mengembangkan kemampuan komunikasi, kerja sama, tanggung jawab, dan pengambilan keputusan mahasiswa.',
      target: 'Mahasiswa FILKOM Angkatan 2026',
      time: 'Awal Februari 2027',
      status: 'Belum Dimulai',
    },
    {
      title: 'IT Talent Competition',
      description:
        'Kompetisi di bidang teknologi dan ilmu komputer sebagai wadah untuk mengembangkan kemampuan dan kreativitas peserta.',
      target: 'Mahasiswa perguruan tinggi dan siswa SMA/SMK sederajat',
      time: 'April 2027',
      status: 'Belum Dimulai',
    },
    {
      title: 'Studi Banding',
      description:
        'Kegiatan bertukar pengalaman dan mempelajari pengelolaan organisasi, program kerja, serta sistem kerja dari organisasi mahasiswa lain sebagai bahan evaluasi dan pengembangan BEM FILKOM.',
      target: 'BEM/organisasi mahasiswa dari perguruan tinggi lain',
      time: 'Semester Genap 2026/2027',
      status: 'Belum Dimulai',
    },
    {
      title: 'PKKMB FILKOM 2026',
      description:
        'Pengenalan kehidupan kampus bagi mahasiswa baru FILKOM untuk membangun kebersamaan, solidaritas, dan adaptasi di lingkungan universitas.',
      target: 'Mahasiswa Baru FILKOM Angkatan 2026',
      time: 'September 2026',
      status: 'Selesai',
    },
    {
      title: 'Milad FILKOM Ke-5',
      description:
        'Perayaan ulang tahun Fakultas Ilmu Komputer ke-5 sebagai wadah kebersamaan dan apresiasi bagi seluruh warga FILKOM.',
      target: 'Seluruh warga FILKOM',
      time: '23 September 2026',
      status: 'Selesai',
    },
  ],
}

export const DIVISIONS: Division[] = [
  {
    id: 'human-resource',
    titleLines: ['Human', 'Resources.'],
    description:
      'Mengembangkan potensi mahasiswa melalui kegiatan pengembangan diri, keterampilan, dan kolaborasi di bidang teknologi maupun nonteknologi.',
    members: [
      member('Alee', 'Koordinator', '2024', 'ale', {
        linkedin: 'https://www.linkedin.com/in/ali-imannudin/',
        github: 'https://github.com/aliimndev',
      }),
      member('Sigit', 'Anggota', '2024', 'sigit-aditya-saputra', {
        github: 'https://github.com/Joyy01-zero',
      }),
      member('Yasin', 'Anggota', '2024', 'yasin'),
      member('Bagus', 'Anggota', '2024', 'bagus', {
        linkedin: 'https://www.linkedin.com/in/bagus-raihan-094166340/',
        github: 'https://github.com/Raigusss',
      }),
      member('Raddin', 'Anggota', '2025', 'raddin-pratama', {
        linkedin: 'https://www.linkedin.com/in/raddin-pr/',
      }),
      member('M. Fikri', 'Anggota', '2025', 'm-fikri', {
        linkedin: 'https://www.linkedin.com/in/muhammad-fikri-b3766a2b1/',
        github: 'https://github.com/fiksdevploper',
      }),
    ],
    programs: [
      {
        title: 'Open Karir',
        description:
          'Kegiatan pengembangan personal branding melalui edukasi LinkedIn dan pembuatan foto profil profesional.',
        target: 'Mahasiswa FILKOM',
        time: '1-2 minggu setelah Musyawarah Kerja',
        status: 'Selesai',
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
          'Pengembangan ekosistem digital open source FILKOM melalui kolaborasi dalam pembuatan website dan produk digital.',
        target: 'Mahasiswa FILKOM yang berminat di bidang teknologi dan kontributor umum',
        time: 'Setelah Musyawarah Kerja-akhir Semester Ganjil',
        status: 'Belum Dimulai',
      },
      {
        title: 'Hello World',
        description:
          'Kolaborasi pengembangan website antar-BEM Fakultas di lingkungan Universitas Djuanda.',
        target: 'BEM Fakultas di lingkungan Universitas Djuanda yang berpartisipasi dalam kolaborasi',
        time: 'Awal Semester Genap 2026/2027',
        status: 'Belum Dimulai',
      },
      {
        title: 'Akademika',
        description:
          'Wadah belajar, berbagi pengetahuan, diskusi, dan penyebaran informasi akademik untuk mendukung pengembangan mahasiswa FILKOM.',
        target: 'Mahasiswa FILKOM',
        time: 'Berjalan secara berkala dan menyesuaikan kalender akademik',
        status: 'Sedang Berjalan',
      },
    ],
  },
  {
    id: 'media-information',
    titleLines: ['Media', 'Information.'],
    description:
      'Mengelola dokumentasi, konten, dan penyebaran informasi BEM FILKOM melalui berbagai media agar informasi tersampaikan secara kreatif dan efektif.',
    members: [
      member('Suci', 'Koordinator', '2024', 'suci', {
        linkedin: 'https://www.linkedin.com/in/suci-avrillia/',
        github: 'https://github.com/suciavrillia',
      }),
      member('Annisa Citra', 'Anggota', '2024', 'annisa-citra', {
        github: 'https://github.com/annisacitraindramahardika',
      }),
      member('Frazelia', 'Anggota', '2024', 'frazelia-arsyanda'),
      member('Raden M. Rogib', 'Anggota', '2024', 'raden-m-rogib', {
        github: 'https://github.com/RADENROGIB',
      }),
      member('Ibnu Ahmar', 'Anggota', '2025', 'ibnu-ahmar-ihsanudin', {
        linkedin: 'https://www.linkedin.com/in/ibnu-ahmar-112769309?trk=contact-info',
        github: 'https://github.com/Ahhmmr',
      }),
      member('Farhan', 'Anggota', '2025', 'muhammad-abdullah-farhan', {
        github: 'https://github.com/farhanalghifari13',
      }),
      member('Alzahra', 'Anggota', '2025', 'alzahra', {
        github: 'https://github.com/alzahraaja',
      }),
    ],
    programs: [
      {
        title: 'Dokumentasi Kegiatan BEM',
        description:
          'Melakukan dokumentasi foto dan video pada setiap kegiatan BEM FILKOM sebagai arsip dan bahan publikasi.',
        target: 'Pihak yang terlibat dalam kegiatan',
        time: 'Setiap pelaksanaan kegiatan BEM FILKOM',
        status: 'Belum Dimulai',
      },
      {
        title: 'Konten Grafis Media Sosial',
        description:
          'Membuat desain grafis untuk menyampaikan informasi kegiatan, pengumuman, edukasi, dan konten lainnya',
        target: 'Mahasiswa FILKOM dan umum',
        time: 'Menyesuaikan kebutuhan konten',
        status: 'Belum Dimulai',
      },
      {
        title: 'Konten Video Media Sosial',
        description: 'Membuat konten video informatif, edukatif, dan kreatif',
        target: 'Mahasiswa FILKOM dan umum',
        time: 'Minimal 2 kali dalam sebulan',
        status: 'Belum Dimulai',
      },
      {
        title: 'Konten Grafis Mading',
        description:
          'Membuat dan mengelola konten mading yang berisi informasi dan pengetahuan yang relevan bagi mahasiswa FILKOM',
        target: 'Mahasiswa FILKOM',
        time: 'Menyesuaikan kebutuhan dan ketersediaan konten',
        status: 'Belum Dimulai',
      },
      {
        title: 'UMKM Go Visual',
        description:
          'Kolaborasi pengembangan identitas visual dan promosi bersama pelaku UMKM untuk mendukung pertumbuhan usaha lokal.',
        target: 'Mahasiswa FILKOM dan pelaku UMKM',
        time: '7–14 Desember 2026',
        status: 'Selesai',
      },
    ],
  },
  {
    id: 'public-relations',
    titleLines: ['Public', 'Relations.'],
    description:
      'Membangun dan menjaga hubungan serta komunikasi BEM FILKOM dengan berbagai pihak melalui koordinasi, kerja sama, dan kegiatan sosial.',
    members: [
      member('Pratama Rizky', 'Koordinator', '2024', 'pratama-rizky', {
        github: 'https://github.com/pratama28226-glitch',
      }),
      member('Ghifari', 'Anggota', '2024', 'ghifari-hendrawansyah'),
      member('Arjuna', 'Anggota', '2024', 'arjuna-aulia-gifari', {
        linkedin:
          'https://www.linkedin.com/in/arjuna-aulia-74b47a397?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        github: 'https://github.com/ArjunaAG18',
      }),
      member('Sulis Sri Utami', 'Anggota', '2024', 'sulis-sri-utami', {
        linkedin: 'https://www.linkedin.com/in/sulis-sri-utami-126b68332/',
        github: 'https://github.com/ujaaa',
      }),
      member('Lia Nur Awalia', 'Anggota', '2025', 'lia-nur-awalia', {
        github: 'https://github.com/haiyaya3',
      }),
      member('Nindia', 'Anggota', '2025', 'nindia-nur-artika', {
        linkedin: 'https://www.linkedin.com/in/nrxtka/',
        github: 'https://github.com/nrxtka',
      }),
    ],
    programs: [
      {
        title: 'Relation',
        description:
          'Menjalin dan menjaga hubungan serta komunikasi BEM FILKOM dengan berbagai pihak melalui koordinasi, silaturahmi, kunjungan, dan kehadiran dalam berbagai kegiatan.',
        target: 'Organisasi mahasiswa dan pihak terkait di dalam maupun di luar FILKOM',
        time: 'Menyesuaikan undangan dan agenda kegiatan',
        status: 'Belum Dimulai',
      },
      {
        title: 'Information Center',
        description:
          'Menghimpun, mengelola, dan menyampaikan berbagai informasi yang relevan kepada anggota BEM FILKOM dan mahasiswa FILKOM.',
        target: 'Internal BEM FILKOM dan mahasiswa FILKOM',
        time: 'Berjalan secara berkala/berkelanjutan',
        status: 'Belum Dimulai',
      },
      {
        title: 'Partnership',
        description:
          'Membangun kerja sama yang saling menguntungkan dengan pihak eksternal dalam mendukung pelaksanaan kegiatan, termasuk melalui sponsorship, media partner, dan bentuk kerja sama lainnya.',
        target: 'Pihak eksternal, komunitas, dan mitra potensial',
        time: '1 Minggu setelah muker',
        status: 'Belum Dimulai',
      },
      {
        title: 'Sharing Session',
        description:
          'Sesi berbagi pengalaman dan wawasan bersama demisioner atau alumni dalam rangkaian kegiatan Bukber BEM FILKOM.',
        target: 'Pengurus dan anggota BEM FILKOM',
        time: 'Menyesuaikan pelaksanaan Bukber BEM',
        status: 'Belum Dimulai',
      },
      {
        title: 'FILKOM Berbagi',
        description:
          'Kegiatan berbagi kepada masyarakat atau pihak yang membutuhkan sebagai bentuk kepedulian sosial, yang dapat dilakukan melalui kunjungan sosial, berbagi di jalan, atau bentuk kegiatan berbagi lainnya.',
        target: 'Masyarakat dan pihak yang membutuhkan',
        time: 'Menyesuaikan pelaksanaan Bukber FILKOM',
        status: 'Belum Dimulai',
      },
    ],
  },
  {
    id: 'student-society',
    titleLines: ['Student', 'Society.'],
    description:
      'Mewadahi kegiatan mahasiswa FILKOM dalam membangun kebersamaan, kekompakan, dan pengembangan karakter melalui berbagai kegiatan kemahasiswaan.',
    members: [
      member('Rian', 'Koordinator', '2025', 'rian', {
        github: 'https://github.com/ryankaliky07',
      }),
      member('Aji', 'Anggota', '2025', 'aji'),
      member('Ken Farrel', 'Anggota', '2025', 'ken-farrel-wahab'),
      member('M. Faiz Nasai', 'Anggota', '2025', 'm-faiz-nasai', {
        linkedin: 'https://www.linkedin.com/in/muhamad-faiz-nasai-94ab42455/',
      }),
      member('Tubagus', 'Anggota', '2025', 'tubagus-m-ihsan'),
      member('Raeyhan', 'Anggota', '2025', 'muhammad-raeyhan'),
      member('Aldia Riski Fauzi', 'Anggota', '2025', 'aldia-riski-fauzi', {
        github: 'https://github.com/AldiaRiski14',
      }),
      member('M. Ikhsan', 'Anggota', '2025', 'm-ikhsan-ramadhani'),
      member('Nurjihan', 'Anggota', '2025', 'nurjihan-djakwan'),
      member('Alfida Khaira', 'Anggota', '2025', 'alfida-khaira', {
        linkedin: 'https://www.linkedin.com/in/alfida-khaira-annasa-9098b0445/',
      }),
      member('Alfrina Tiara', 'Anggota', '2025', 'alfrina-tiara', {
        github: 'https://github.com/Alfrinatiaraandini1',
      }),
      member('Nasywa Nayla', 'Anggota', '2025', 'nasywa-nayla', {
        github: 'https://github.com/nasywanayla119-glitch',
      }),
      member('Indria Nur Putri', 'Anggota', '2025', 'indria-nur-putri'),
      member('Elsa Aulia', 'Anggota', '2025', 'elsa-aulia'),
    ],
    programs: [
      {
        title: 'Kaderisasi',
        description:
          'Pengembangan karakter, kepemimpinan, komunikasi, kerja sama, dan tanggung jawab mahasiswa',
        target: 'Mahasiswa FILKOM Angkatan 2026',
        time: 'Sebelum Kegiatan LDKM',
        status: 'Belum Dimulai',
      },
      {
        title: 'Turnamen FILKOM',
        description:
          'Kegiatan kompetisi olahraga antarmahasiswa di lingkungan FILKOM yang bertujuan untuk meningkatkan sportivitas, mempererat solidaritas, serta membangun semangat kompetitif yang positif antar mahasiswa.',
        target: 'Mahasiswa FILKOM',
        time: 'Awal Semester Genap',
        status: 'Belum Dimulai',
      },
      {
        title: 'FILKOM Gathering',
        description:
          'Kegiatan kebersamaan mahasiswa FILKOM yang dikemas dalam bentuk family gathering, meliputi fun games, aktivitas interaktif, dan malam keakraban (makrab) untuk mempererat hubungan, meningkatkan komunikasi, serta membangun rasa kekeluargaan antar mahasiswa.',
        target: 'Mahasiswa FILKOM',
        time: 'Libur UAS',
        status: 'Belum Dimulai',
      },
      {
        title: 'Buka Bersama Ramadhan',
        description:
          'Kegiatan buka bersama untuk mempererat kebersamaan dan silaturahmi di lingkungan FILKOM',
        target: 'Mahasiswa FILKOM dan pengurus BEM FILKOM',
        time: 'Bulan Ramadan',
        status: 'Belum Dimulai',
      },
    ],
  },
]

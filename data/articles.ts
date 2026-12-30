import { BPH, DIVISIONS, type Program } from './about'
import { events } from './events'
import { programs } from './home'
import { formatEventDate } from '../lib/formatEventDate'

export type ArticleType = 'report' | 'news'

export type Article = {
  slug: string
  type: ArticleType
  title: string
  summary: string
  body: string[]
  image?: string
  date: string
  category: string
  meta: { label: string; value: string }[]
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const divisionPrograms: Program[] = [BPH, ...DIVISIONS].flatMap((division) => division.programs)
const reportAliases: Record<string, string> = { 'Open Career': 'Open Karir' }

const openCareerSummary =
  'Mengembangkan personal branding dan membangun identitas profesional melalui pemanfaatan LinkedIn sebagai langkah awal mempersiapkan diri menghadapi dunia kerja.'

const openCareerBody = [
  '## Membangun Identitas Profesional Sejak di Bangku Kuliah',
  'Persaingan di dunia kerja saat ini tidak hanya menuntut seseorang untuk memiliki kemampuan akademik dan keterampilan yang baik, tetapi juga kemampuan dalam memperkenalkan potensi diri secara profesional. Mahasiswa sebagai generasi yang akan memasuki dunia kerja perlu mulai mempersiapkan diri dengan membangun identitas profesional sejak masa perkuliahan.',
  'Melihat pentingnya hal tersebut, BEM Fakultas Ilmu Komputer Universitas Djuanda menghadirkan program kerja Open Career dengan tema LinkedIn Career Starter: Build Your Professional Identity. Kegiatan ini dirancang untuk memberikan pemahaman kepada mahasiswa mengenai pentingnya personal branding serta pemanfaatan platform LinkedIn sebagai media untuk membangun dan memperluas identitas profesional.',
  '## Mengenal LinkedIn sebagai Ruang Pengembangan Karier',
  'Dalam kegiatan ini, peserta mendapatkan wawasan mengenai pemanfaatan LinkedIn sebagai platform profesional yang dapat digunakan untuk memperkenalkan latar belakang pendidikan, pengalaman, keterampilan, hingga pencapaian yang dimiliki. Mahasiswa diajak untuk memahami bagaimana menyusun profil LinkedIn yang informatif, menarik, dan mampu merepresentasikan potensi diri secara tepat.',
  'Tidak hanya sebagai media untuk mencari informasi pekerjaan, LinkedIn juga dapat menjadi sarana untuk membangun koneksi profesional, mengikuti perkembangan industri, serta menemukan berbagai peluang pengembangan karier.',
  'Personal branding bukan sekadar tentang bagaimana seseorang terlihat di mata orang lain, tetapi juga tentang bagaimana potensi, kemampuan, dan pengalaman dapat ditampilkan secara tepat.',
  '## Mempersiapkan Citra Profesional',
  'Selain pembekalan materi mengenai LinkedIn, kegiatan Open Career juga menghadirkan sesi pembuatan foto profil profesional. Sesi ini menjadi salah satu bentuk dukungan bagi peserta dalam membangun tampilan profil yang lebih representatif dan sesuai dengan kebutuhan dunia profesional.',
  'Foto profil menjadi salah satu elemen penting dalam membangun kesan pertama pada platform profesional. Melalui sesi ini, peserta mendapatkan kesempatan untuk memiliki foto profil yang dapat digunakan pada akun LinkedIn maupun kebutuhan profesional lainnya.',
  '## Langkah Awal Menuju Dunia Kerja',
  'Melalui Open Career, mahasiswa diharapkan dapat mulai menyadari pentingnya mempersiapkan identitas profesional sejak dini. Pengetahuan mengenai personal branding dan pemanfaatan LinkedIn menjadi bekal yang dapat diterapkan, baik selama masa perkuliahan maupun ketika memasuki dunia kerja.',
  'Kegiatan ini juga menjadi bentuk komitmen BEM Fakultas Ilmu Komputer Universitas Djuanda dalam menghadirkan program pengembangan mahasiswa yang relevan dengan kebutuhan dan tantangan dunia profesional.',
  'Karena mempersiapkan masa depan karier tidak harus menunggu hingga lulus. Langkah kecil yang dimulai sejak sekarang dapat membuka lebih banyak kesempatan di kemudian hari.',
  'Dengan adanya Open Career, diharapkan mahasiswa FILKOM semakin percaya diri dalam memperkenalkan potensi diri, membangun koneksi, dan memanfaatkan berbagai peluang untuk mengembangkan karier di masa mendatang.',
]

const pkkmbSummary =
  'Langkah awal mengenal lingkungan kampus, membangun kebersamaan, dan memulai perjalanan baru sebagai bagian dari keluarga besar Fakultas Ilmu Komputer Universitas Djuanda.'

const pkkmbBody = [
  '## Awal Perjalanan sebagai Mahasiswa FILKOM',
  'Memasuki dunia perkuliahan merupakan pengalaman baru bagi setiap mahasiswa. Lingkungan yang berbeda, suasana akademik yang lebih luas, serta berbagai kesempatan untuk berkembang menjadi bagian dari perjalanan baru yang akan dijalani. Dalam menyambut hal tersebut, Fakultas Ilmu Komputer Universitas Djuanda menyelenggarakan Pengenalan Kehidupan Kampus bagi Mahasiswa Baru (PKKMB) FILKOM 2026 sebagai langkah awal bagi mahasiswa baru untuk mengenal lebih dekat lingkungan fakultas.',
  'PKKMB bukan sekadar kegiatan penyambutan mahasiswa baru, melainkan juga menjadi ruang pengenalan terhadap kehidupan akademik dan kemahasiswaan. Melalui kegiatan ini, mahasiswa mendapatkan gambaran mengenai lingkungan perkuliahan, budaya akademik, fasilitas fakultas, hingga berbagai aktivitas yang dapat diikuti selama menjadi mahasiswa.',
  '## Mengenal Lingkungan, Membangun Kebersamaan',
  'Selain memberikan pengenalan mengenai kehidupan akademik, PKKMB FILKOM 2026 juga menghadirkan berbagai kegiatan interaktif yang mendorong mahasiswa untuk saling mengenal dan membangun hubungan antarsesama. Berbagai aktivitas kelompok menjadi kesempatan bagi mahasiswa baru untuk belajar berkomunikasi, bekerja sama, serta memahami pentingnya solidaritas dalam sebuah lingkungan yang beragam.',
  'Karena menjadi mahasiswa bukan hanya tentang belajar di dalam kelas, tetapi juga tentang bagaimana membangun relasi, menghargai perbedaan, dan tumbuh bersama.',
  'Melalui interaksi tersebut, diharapkan terbentuk rasa kebersamaan dan kekeluargaan di antara mahasiswa baru. Hal ini menjadi salah satu fondasi penting dalam menciptakan lingkungan fakultas yang nyaman, suportif, dan mendorong setiap mahasiswa untuk berkembang.',
  '## Membuka Ruang untuk Berkembang dan Berkontribusi',
  'Kehidupan kampus juga memberikan banyak kesempatan bagi mahasiswa untuk mengembangkan potensi di luar kegiatan akademik. Oleh karena itu, pengenalan organisasi dan aktivitas kemahasiswaan menjadi bagian penting dalam memperluas wawasan mahasiswa baru mengenai ruang kontribusi yang tersedia di lingkungan Fakultas Ilmu Komputer.',
  'Melalui pengenalan tersebut, mahasiswa diharapkan dapat lebih mengenal peran organisasi kemahasiswaan serta berbagai kegiatan yang dapat menjadi wadah untuk mengasah kemampuan kepemimpinan, kreativitas, komunikasi, dan tanggung jawab.',
  '## Langkah Pertama Menuju Perjalanan yang Lebih Besar',
  'Pelaksanaan PKKMB FILKOM 2026 menjadi awal dari perjalanan panjang mahasiswa dalam menempuh pendidikan tinggi. Setiap pengalaman, pertemuan, dan pembelajaran yang diperoleh diharapkan dapat menjadi bekal untuk menghadapi berbagai tantangan selama masa perkuliahan.',
  'Selamat datang di keluarga besar FILKOM UNIDA. Mari tumbuh, belajar, dan berproses bersama untuk menciptakan pengalaman perkuliahan yang bermakna.',
  'Melalui kegiatan ini, BEM Fakultas Ilmu Komputer Universitas Djuanda berharap mahasiswa baru dapat menjadi bagian dari lingkungan kampus yang aktif, kolaboratif, dan mampu memberikan kontribusi positif bagi fakultas maupun masyarakat.',
]

const miladBody = [
  '## Lima Tahun Perjalanan dan Pertumbuhan FILKOM',
  'Lima tahun merupakan perjalanan yang penuh dengan proses, pengalaman, dan pencapaian bagi Fakultas Ilmu Komputer Universitas Djuanda. Dalam setiap langkahnya, FILKOM terus berkembang menjadi lingkungan akademik yang tidak hanya berfokus pada pendidikan dan pengembangan ilmu pengetahuan, tetapi juga membangun kebersamaan serta menciptakan ruang bagi seluruh warganya untuk bertumbuh. Sebagai bentuk rasa syukur atas perjalanan tersebut, Milad FILKOM Ke-5 diselenggarakan sebagai momentum untuk memperingati hari jadi fakultas sekaligus merefleksikan berbagai perjalanan yang telah dilalui.',
  'Peringatan Milad FILKOM menjadi kesempatan bagi seluruh keluarga besar Fakultas Ilmu Komputer, mulai dari mahasiswa, dosen, tenaga kependidikan, hingga alumni untuk turut merayakan perjalanan fakultas. Momentum ini juga menjadi ruang untuk mempererat hubungan antarsivitas akademika serta menumbuhkan rasa memiliki terhadap lingkungan fakultas.',
  '## Merayakan Kebersamaan dalam Satu Keluarga',
  'Lebih dari sekadar perayaan hari jadi, Milad FILKOM Ke-5 menjadi wadah untuk mempertemukan berbagai elemen dalam lingkungan fakultas melalui suasana yang penuh keakraban. Kebersamaan menjadi salah satu nilai utama yang ingin dibangun dalam perayaan ini, mengingat perkembangan sebuah fakultas tidak terlepas dari peran dan kontribusi setiap individu di dalamnya.',
  'Melalui berbagai rangkaian kegiatan perayaan, seluruh warga FILKOM diberikan kesempatan untuk berpartisipasi, berinteraksi, dan menikmati momen kebersamaan di luar aktivitas akademik. Kegiatan ini juga menjadi ruang untuk membangun komunikasi yang lebih erat serta menciptakan kenangan bersama sebagai bagian dari keluarga besar FILKOM.',
  'Setiap perjalanan memiliki cerita, dan setiap pencapaian lahir dari kebersamaan orang-orang yang turut mengambil bagian di dalamnya.',
  '## Mengapresiasi Perjalanan dan Kontribusi',
  'Peringatan Milad FILKOM Ke-5 juga menjadi bentuk apresiasi terhadap seluruh pihak yang telah berkontribusi dalam perjalanan dan perkembangan fakultas. Berbagai pencapaian yang telah diraih merupakan hasil dari proses panjang, kerja sama, serta dukungan dari seluruh elemen yang berada di lingkungan Fakultas Ilmu Komputer.',
  'Melalui momentum ini, penting untuk melihat kembali berbagai pengalaman yang telah menjadi bagian dari perjalanan FILKOM. Setiap tantangan, perubahan, dan pencapaian menjadi pembelajaran berharga untuk terus meningkatkan kualitas serta menciptakan lingkungan akademik yang lebih baik.',
  '## Melangkah Bersama Menuju Masa Depan',
  'Memasuki usia yang kelima, Milad FILKOM menjadi pengingat bahwa perjalanan sebuah institusi tidak berhenti pada apa yang telah dicapai, tetapi juga tentang bagaimana terus berkembang dan menghadapi tantangan di masa mendatang. Semangat kebersamaan yang terbangun diharapkan dapat menjadi landasan untuk menciptakan lingkungan fakultas yang semakin solid, aktif, dan kolaboratif.',
  'Lima tahun bukan sekadar angka, melainkan bagian dari perjalanan yang dibangun melalui dedikasi, kebersamaan, dan kontribusi banyak pihak.',
  'Melalui perayaan Milad FILKOM Ke-5, diharapkan seluruh keluarga besar Fakultas Ilmu Komputer dapat terus menjaga rasa kebersamaan, memperkuat hubungan, dan mengambil bagian dalam perjalanan fakultas menuju masa depan yang lebih baik. Sebab, FILKOM bukan hanya tempat untuk menimba ilmu, tetapi juga tempat untuk tumbuh, berkarya, dan menciptakan cerita bersama.',
]

const akademikaSummary =
  'Ruang belajar dan berbagi pengetahuan melalui diskusi, edukasi, serta penyebaran informasi akademik untuk mendorong mahasiswa FILKOM terus berkembang.'

const akademikaBody = [
  '## Membangun Budaya Belajar di Lingkungan Kampus',
  'Pendidikan di perguruan tinggi tidak hanya berlangsung melalui kegiatan pembelajaran di dalam kelas. Mahasiswa juga perlu memiliki ruang untuk memperluas wawasan, bertukar pemikiran, serta memperoleh informasi yang dapat mendukung proses akademik dan pengembangan diri. Berangkat dari kebutuhan tersebut, Akademika hadir sebagai salah satu program kerja BEM Fakultas Ilmu Komputer Universitas Djuanda yang berfokus pada pengembangan wawasan dan penyebaran informasi akademik bagi mahasiswa.',
  'Program ini menjadi wadah untuk menghadirkan berbagai informasi dan pengetahuan yang relevan dengan kehidupan perkuliahan. Melalui Akademika, mahasiswa didorong untuk lebih aktif dalam mencari informasi, memahami berbagai hal baru, serta meningkatkan kepedulian terhadap perkembangan dunia pendidikan dan akademik.',
  '## Berbagi Pengetahuan dan Memperluas Wawasan',
  'Salah satu fokus utama Akademika adalah menciptakan ruang berbagi pengetahuan yang dapat memberikan manfaat bagi mahasiswa. Proses belajar tidak selalu harus dilakukan secara formal, tetapi juga dapat tumbuh melalui diskusi, pertukaran pengalaman, dan interaksi antarmahasiswa.',
  'Melalui berbagai bentuk penyampaian informasi dan pembahasan topik akademik, mahasiswa memiliki kesempatan untuk memperoleh sudut pandang baru serta memperdalam pemahaman terhadap berbagai hal yang berkaitan dengan bidang keilmuan maupun kehidupan perkuliahan.',
  'Setiap pengetahuan yang dibagikan dapat menjadi awal dari pemahaman baru, dan setiap diskusi membuka kesempatan untuk melihat sesuatu dari sudut pandang yang berbeda.',
  '## Menghadirkan Informasi yang Bermanfaat',
  'Di tengah perkembangan informasi yang semakin cepat, akses terhadap informasi yang relevan dan mudah dipahami menjadi hal yang penting bagi mahasiswa. Akademika turut berperan dalam menyampaikan berbagai informasi akademik yang dapat membantu mahasiswa memperoleh wawasan serta mengetahui hal-hal yang mendukung aktivitas perkuliahan.',
  'Penyebaran informasi ini menjadi salah satu upaya untuk membangun lingkungan mahasiswa yang lebih informatif dan responsif terhadap berbagai perkembangan. Dengan adanya akses informasi yang baik, mahasiswa diharapkan dapat lebih mudah menemukan referensi, memahami peluang, serta memanfaatkan berbagai sumber pengetahuan yang tersedia.',
  '## Mendorong Mahasiswa untuk Terus Berkembang',
  'Akademika tidak hanya berorientasi pada penyampaian informasi, tetapi juga mendorong terbentuknya budaya belajar yang aktif dan berkelanjutan. Mahasiswa diharapkan tidak hanya menjadi penerima informasi, tetapi juga mampu berpartisipasi dalam berbagi pengetahuan, menyampaikan gagasan, dan membangun diskusi yang bermanfaat.',
  'Melalui program ini, BEM Fakultas Ilmu Komputer Universitas Djuanda berupaya menghadirkan ruang yang mendukung mahasiswa untuk terus belajar dan mengembangkan potensi akademiknya.',
  'Karena proses belajar tidak berhenti ketika perkuliahan selesai. Selalu ada pengetahuan baru untuk ditemukan, gagasan untuk dibagikan, dan kesempatan untuk berkembang.',
  'Dengan hadirnya Akademika, diharapkan mahasiswa FILKOM dapat semakin aktif dalam memperluas wawasan, meningkatkan budaya literasi, serta membangun lingkungan akademik yang terbuka terhadap pengetahuan dan kolaborasi.',
]

const visitingLecturerSummary =
  'Memperluas wawasan akademik dan mempersiapkan mahasiswa menghadapi dunia kerja di era kecerdasan buatan melalui pengalaman dan perspektif dosen tamu internasional.'

const visitingLecturerBody = [
  '## Membuka Wawasan tentang Dunia Kerja di Era AI',
  'Perkembangan teknologi yang semakin pesat telah membawa perubahan besar dalam berbagai aspek kehidupan, termasuk dunia pendidikan dan industri. Kehadiran kecerdasan buatan atau Artificial Intelligence (AI) turut mengubah cara manusia bekerja, berkolaborasi, serta menyelesaikan berbagai permasalahan. Kondisi ini menuntut mahasiswa untuk tidak hanya memiliki pemahaman akademik, tetapi juga kesiapan dalam menghadapi perubahan dan kebutuhan dunia profesional.',
  'Sebagai bentuk upaya memperluas wawasan mahasiswa, BEM Fakultas Ilmu Komputer Universitas Djuanda menyelenggarakan program kerja Visiting Lecturer dengan tema Ready for Work in the AI Era: From Campus to Industry. Kegiatan ini menjadi ruang pembelajaran yang menghadirkan perspektif akademisi internasional mengenai perkembangan dunia kerja serta kompetensi yang perlu dipersiapkan oleh mahasiswa di tengah transformasi teknologi.',
  '## Menghadirkan Perspektif Akademisi Internasional',
  'Kegiatan Visiting Lecturer menghadirkan Prof. Dr. Ravinder Rena, seorang akademisi dengan pengalaman di bidang ekonomi dan pendidikan tinggi internasional. Beliau merupakan Full Professor of Economics di Woxsen University serta memiliki berbagai pengalaman akademik dan keterlibatan di sejumlah institusi pendidikan tinggi internasional.',
  'Kehadiran dosen tamu ini memberikan kesempatan bagi mahasiswa untuk memperoleh sudut pandang yang lebih luas mengenai hubungan antara perkembangan teknologi, pendidikan, dan kebutuhan industri. Melalui pengalaman serta wawasan yang dibagikan, mahasiswa diajak untuk memahami bagaimana perubahan dalam dunia profesional dapat memengaruhi kompetensi dan kesiapan lulusan perguruan tinggi.',
  '## Dari Lingkungan Kampus Menuju Dunia Industri',
  'Mengangkat tema Ready for Work in the AI Era: From Campus to Industry, pembahasan dalam kegiatan ini berfokus pada pentingnya mempersiapkan diri menghadapi dunia kerja yang terus berkembang. Mahasiswa perlu memahami bahwa kemampuan beradaptasi, berpikir kritis, berkomunikasi, serta memanfaatkan teknologi merupakan bagian penting dalam menghadapi tantangan profesional di masa mendatang.',
  'Teknologi dapat mengubah cara kita bekerja, tetapi kesiapan untuk terus belajar dan beradaptasi menjadi bekal penting dalam menghadapi setiap perubahan.',
  'Kegiatan ini juga menjadi kesempatan bagi mahasiswa untuk melihat keterkaitan antara ilmu yang diperoleh selama perkuliahan dengan penerapannya di lingkungan industri. Dengan demikian, mahasiswa diharapkan dapat memiliki gambaran yang lebih jelas mengenai kompetensi yang perlu dikembangkan sebelum memasuki dunia kerja.',
  '## Ruang Diskusi dan Pertukaran Pengetahuan',
  'Selain menjadi sarana penyampaian materi, Visiting Lecturer juga membuka ruang interaksi antara narasumber dan peserta melalui sesi diskusi serta tanya jawab. Mahasiswa mendapatkan kesempatan untuk menyampaikan pertanyaan, menggali informasi lebih lanjut, dan memperoleh perspektif langsung dari akademisi yang memiliki pengalaman di lingkungan pendidikan internasional.',
  'Interaksi tersebut menjadi bagian penting dalam menciptakan pengalaman pembelajaran yang lebih terbuka dan memperkaya pemahaman mahasiswa. Pertukaran gagasan juga mendorong mahasiswa untuk lebih aktif dalam melihat berbagai peluang dan tantangan yang berkaitan dengan perkembangan teknologi serta dunia profesional.',
  '## Mempersiapkan Generasi yang Adaptif dan Kompetitif',
  'Melalui penyelenggaraan Visiting Lecturer, BEM Fakultas Ilmu Komputer Universitas Djuanda berupaya menghadirkan pengalaman pembelajaran yang dapat memperluas wawasan mahasiswa di luar kegiatan perkuliahan. Kegiatan ini menjadi salah satu bentuk kontribusi organisasi mahasiswa dalam mendukung pengembangan pengetahuan serta kesiapan mahasiswa menghadapi perkembangan dunia kerja.',
  'Menjadi bagian dari generasi masa depan berarti siap menghadapi perubahan, terus mengembangkan kemampuan, dan mampu memanfaatkan teknologi sebagai peluang untuk berkembang.',
  'Dengan adanya kegiatan ini, diharapkan mahasiswa FILKOM semakin terbuka terhadap perkembangan global, memiliki wawasan yang lebih luas mengenai dunia industri, serta mampu mempersiapkan diri untuk menjadi lulusan yang adaptif dan kompetitif di era kecerdasan buatan.',
]

const umkmSummary =
  'Kolaborasi kreatif dalam pengembangan identitas visual dan media promosi untuk membantu pelaku UMKM memperkuat citra usaha serta memperluas jangkauan pemasaran.'

const umkmBody = [
  '## Kreativitas Mahasiswa untuk Mendukung Usaha Lokal',
  'Usaha Mikro, Kecil, dan Menengah (UMKM) memiliki peran penting dalam mendorong pertumbuhan perekonomian masyarakat. Di tengah perkembangan dunia bisnis yang semakin kompetitif, pelaku UMKM tidak hanya dituntut untuk menjaga kualitas produk, tetapi juga perlu memperhatikan bagaimana produk dan usaha mereka diperkenalkan kepada masyarakat. Identitas visual dan media promosi menjadi salah satu aspek yang dapat membantu sebuah usaha membangun citra serta menarik perhatian calon konsumen.',
  'Melihat pentingnya hal tersebut, UMKM Go Visual hadir sebagai salah satu program kerja BEM Fakultas Ilmu Komputer Universitas Djuanda yang berfokus pada pengembangan identitas visual dan promosi bagi pelaku UMKM. Program ini menjadi bentuk kolaborasi antara mahasiswa dan pelaku usaha lokal dalam memanfaatkan kreativitas serta kemampuan di bidang visual untuk mendukung kebutuhan promosi usaha.',
  '## Mengembangkan Identitas Visual yang Lebih Menarik',
  'Identitas visual merupakan salah satu elemen penting dalam membangun karakter sebuah usaha. Melalui tampilan visual yang konsisten dan mudah dikenali, sebuah produk dapat memiliki ciri khas tersendiri sehingga lebih mudah diingat oleh konsumen.',
  'Dalam program UMKM Go Visual, pengembangan identitas visual menjadi salah satu bentuk dukungan yang diberikan kepada pelaku usaha. Proses ini dapat mencakup pengembangan elemen visual yang merepresentasikan karakter dan identitas usaha, sehingga produk memiliki tampilan yang lebih menarik dan sesuai dengan target pasarnya.',
  'Setiap usaha memiliki cerita dan karakter tersendiri. Identitas visual menjadi salah satu cara untuk memperkenalkan cerita tersebut kepada lebih banyak orang.',
  '## Memperkuat Promosi melalui Media Visual',
  'Selain identitas visual, media promosi juga memiliki peran penting dalam memperkenalkan produk kepada masyarakat. Perkembangan platform digital memberikan peluang bagi pelaku UMKM untuk menjangkau konsumen yang lebih luas melalui konten visual yang menarik dan informatif.',
  'Melalui UMKM Go Visual, kreativitas mahasiswa diarahkan untuk membantu pelaku usaha dalam menghadirkan materi promosi yang dapat mendukung kegiatan pemasaran. Pemanfaatan desain grafis dan media digital diharapkan mampu membuat informasi mengenai produk lebih mudah diterima serta meningkatkan daya tarik usaha di tengah persaingan pasar.',
  '## Kolaborasi yang Memberikan Dampak',
  'UMKM Go Visual tidak hanya menjadi ruang bagi mahasiswa untuk menerapkan kemampuan kreatif, tetapi juga menjadi kesempatan untuk membangun hubungan dan berkolaborasi secara langsung dengan pelaku usaha lokal. Melalui proses kolaborasi tersebut, mahasiswa dapat memahami kebutuhan nyata di lingkungan masyarakat sekaligus memperoleh pengalaman dalam menerapkan ilmu yang dimiliki.',
  'Di sisi lain, pelaku UMKM mendapatkan kesempatan untuk mengembangkan tampilan dan strategi promosi usahanya melalui dukungan kreativitas mahasiswa. Hubungan kolaboratif ini diharapkan dapat menciptakan manfaat bagi kedua belah pihak, baik dalam aspek pengembangan kemampuan mahasiswa maupun penguatan identitas usaha lokal.',
  '## Kreativitas untuk Pertumbuhan Usaha Lokal',
  'Melalui program UMKM Go Visual, BEM Fakultas Ilmu Komputer Universitas Djuanda berupaya menghadirkan kontribusi mahasiswa yang tidak hanya berorientasi pada lingkungan kampus, tetapi juga dapat dirasakan oleh masyarakat sekitar. Program ini menjadi salah satu bentuk pemanfaatan ilmu dan kreativitas mahasiswa untuk menjawab kebutuhan di lingkungan usaha lokal.',
  'Ketika kreativitas bertemu dengan kebutuhan, lahirlah kolaborasi yang tidak hanya menghasilkan karya, tetapi juga membuka peluang untuk berkembang bersama.',
  'Dengan adanya UMKM Go Visual, diharapkan pelaku UMKM dapat semakin mengenali pentingnya identitas visual dan media promosi dalam mengembangkan usaha. Sementara itu, mahasiswa FILKOM diharapkan dapat terus mengasah kemampuan, memperluas pengalaman, dan menghadirkan karya yang memiliki nilai serta manfaat bagi masyarakat.',
]

const reportBodies: Record<string, string[]> = {
  'Open Career': openCareerBody,
  'PKKMB FILKOM 2026': pkkmbBody,
  'Milad FILKOM Ke-5': miladBody,
  Akademika: akademikaBody,
  'Visiting Lecturer': visitingLecturerBody,
  'UMKM Go Visual': umkmBody,
}

const reportSummaries: Record<string, string> = {
  'Open Career': openCareerSummary,
  'PKKMB FILKOM 2026': pkkmbSummary,
  Akademika: akademikaSummary,
  'Visiting Lecturer': visitingLecturerSummary,
  'UMKM Go Visual': umkmSummary,
}

const reportTitles: Record<string, string> = {
  'Open Career': 'Open Career: LinkedIn Career Starter',
  'Visiting Lecturer': 'Visiting Lecturer: Ready for Work in the AI Era',
}

const articleSlugByEventCode: Record<string, string> = {}

const reports: Article[] = programs.items
  .filter((item): item is { title: string; description: string; image: string } =>
    Boolean(item.title && item.description),
  )
  .map((item) => {
    const sourceTitle = reportAliases[item.title] ?? item.title
    const event = events.find((entry) => entry.title === sourceTitle)
    const program = divisionPrograms.find((entry) => entry.title === sourceTitle)
    const meta = [
      program?.time && { label: 'Waktu', value: program.time },
      program?.target && { label: 'Sasaran', value: program.target },
      event?.code && { label: 'Kode', value: event.code },
    ].filter((entry): entry is { label: string; value: string } => Boolean(entry))

    const slug = slugify(item.title)
    if (event) articleSlugByEventCode[event.code] = slug

    return {
      slug,
      type: 'report',
      title: reportTitles[item.title] ?? item.title,
      summary: reportSummaries[item.title] ?? item.description,
      body:
        reportBodies[item.title] ??
        [item.description, program?.background].filter(
          (paragraph): paragraph is string => Boolean(paragraph),
        ),
      image: item.image,
      date: event ? formatEventDate(event.date).full : '',
      category: event?.category ?? 'Program BEM FILKOM',
      meta,
    }
  })

const newsTitles = ['LDKM', 'IT Talent Competition', 'Studi Banding']

const news: Article[] = newsTitles
  .map((title) => events.find((event) => event.title === title))
  .filter((event): event is NonNullable<typeof event> => Boolean(event))
  .map((event) => {
    const slug = `berita-${slugify(event.title)}`
    articleSlugByEventCode[event.code] = slug
    return {
      slug,
      type: 'news',
      title: event.title,
      summary: event.brief,
      body: [event.summary],
      image: event.image,
      date: formatEventDate(event.date).full,
      category: event.category,
      meta: [
        { label: 'Waktu', value: event.time },
        { label: 'Sasaran', value: event.target },
      ],
    }
  })

export const articles: Article[] = [...reports, ...news]

export function getArticleSlugForEvent(code: string) {
  return articleSlugByEventCode[code]
}

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug)
}

export function getReportSlug(title: string) {
  return slugify(title)
}

export function getReports() {
  return reports
}

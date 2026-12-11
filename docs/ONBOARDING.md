# Panduan Jira & Alur Kerja Tim — BEM FILKOM UNIDA

Dokumen ini dipakai oleh semua orang yang terlibat dalam pengerjaan website BEM FILKOM UNIDA. Isinya menjelaskan apa itu Jira, apa itu project `HD`, istilah-istilah yang dipakai, alur kerja sehari-hari, pembagian tugas, dan aturan yang harus dipatuhi.

Baca dari awal jika kamu baru pertama kali memakai Jira. Kalau ada yang tidak dimengerti, tanyakan ke lead di grup — jangan mengarang sendiri.

Fikri tidak perlu mengikuti panduan ini untuk urusan desain. Fikri fokus pada desain UI/UX dan menggunakan design brief terpisah yang sudah diberikan lead.

---

## 1. Kenapa kita pakai Jira

Jira adalah tempat kita menyimpan **siapa mengerjakan apa, sampai mana pekerjaannya, dan kapan selesai**. Kalau hanya mengandalkan chat, tugas bisa terlewat, dua orang bisa mengerjakan hal yang sama, dan tidak ada yang tahu apakah sebuah pekerjaan benar-benar selesai atau baru sebatas "sudah dikirim".

Di Jira setiap tugas memiliki:

- **Kode unik**, misalnya `HD-17`. Ini cara kita menyebut sebuah tugas tanpa salah paham.
- **Deskripsi**, berisi apa yang harus dibuat dan syarat supaya tugas dianggap selesai.
- **Assignee**, satu orang yang bertanggung jawab mengerjakannya.
- **Status**, apakah tugas belum mulai, sedang dikerjakan, atau sudah selesai.
- **Riwayat perubahan**, siapa mengubah apa dan kapan.

Dengan begini, kalau lead bilang "cek HD-17", semua orang membuka tugas yang sama. Tidak ada lagi pertanyaan "tugas yang tadi maksudnya yang mana?".

---

## 2. Project `HD`

`HD` adalah kode project Jira kita. Nama lengkapnya **HR DEV**, tetapi dalam percakapan sehari-hari cukup disebut "HD". Semua tugas desain dan frontend website BEM FILKOM UNIDA berada di dalam project ini.

Angka di belakang `HD-` adalah nomor urut tugas, bukan angka acak. `HD-1` dibuat lebih awal, `HD-34` dibuat belakangan. Semakin besar angkanya, semakin baru tugasnya.

Di dalam project `HD` tersedia:

- **Satu board** bernama `HD board`, yaitu tampilan papan tugas.
- **Dua sprint**: `HD Sprint 1` dan `HD Sprint 2`.
- **Jenis tugas**: Epic, Story, Task, dan Subtask.
- **Tiga status**: To Do, In Progress, Done.

---

## 3. Kamus istilah

Bayangkan project seperti sebuah gedung:

| Istilah | Penjelasan | Contoh di kita |
| --- | --- | --- |
| **Project** | Gedungnya, tempat semua aktivitas berada. | `HD` (HR DEV) |
| **Epic** | Program besar yang berisi banyak tugas, seperti satu lantai. | `HD-3` Frontend Development Phase 1 |
| **Story** | Satu bagian besar yang bisa dikirim dan di-review, seperti satu ruangan. Biasanya satu halaman. | `HD-5` Home page sections |
| **Subtask** | Potongan kecil di dalam Story, biasanya satu file atau satu section. | `HD-17` Home: Hero section |
| **Task** | Tugas biasa yang tidak perlu dipecah menjadi Story. | `HD-1` Desain UI/UX |
| **Issue** | Kata umum untuk Epic, Story, Task, dan Subtask. Semuanya disebut issue. | Semua kode `HD-x` |
| **Assignee** | Orang yang **mengerjakan** issue. Muncul di menu "Assigned to me". | `HD-5` → Raddin |
| **Watcher** | Orang yang **mendapat notifikasi** saat issue berubah, tetapi tidak mengerjakannya. Tidak muncul di "Assigned to me". | Akun BEM FILKOM memantau `HD-1` |
| **Reporter** | Orang yang membuat issue, biasanya admin/BEM FILKOM. | `HD-1` dibuat oleh BEM FILKOM |
| **Sprint** | Jendela kerja dua minggu. Tugas di dalam sprint adalah yang sedang difokuskan. | Sprint 1: desain dan fondasi. Sprint 2: halaman |
| **Backlog** | Daftar tugas yang belum masuk sprint, masih menunggu dijadwalkan. | — |
| **Board** | Tampilan tugas dalam kolom-kolom status. | `HD board` |
| **Priority** | Tingkat kepentingan: High, Medium, atau Low. | `HD-4` High, `HD-5` Medium |
| **Due date** | Batas waktu penyelesaian. | `HD-1` due 30 November 2026 |
| **Acceptance criteria** | Syarat yang harus dipenuhi agar tugas boleh disebut Done. Ada di dalam deskripsi. | "CI harus lolos", "tampilan disetujui" |
| **Link / dependency** | Hubungan antar tugas. `HD-1 blocks HD-5` berarti `HD-5` belum boleh dimulai sebelum `HD-1` selesai dan disetujui. | Lima Story halaman diblokir oleh `HD-1` |

Perbedaan **Assignee** dan **Watcher** sering membuat bingung. Jika kamu hanya menjadi watcher, kamu mendapat notifikasi, tetapi tugasnya **tidak muncul di "Assigned to me"**. Inilah sebabnya dashboard bisa terlihat kosong: akun yang dipakai login bukan assignee tugasnya.

---

## 4. Tampilan Jira dan cara menemukan tugas

Saat login dan membuka project `HD`, ada beberapa tempat yang perlu kamu tahu:

**Menu "Assigned to me"** adalah yang paling penting. Di menu ini hanya muncul tugas yang assignee-nya kamu. Jika kosong, ada dua kemungkinan: kamu login dengan akun yang salah, atau assignee tugasnya bukan kamu. Laporkan ke lead, jangan mengubahnya sendiri.

**Board** menampilkan tugas sebagai kartu di kolom **To Do**, **In Progress**, dan **Done**. Kamu bisa menggeser kartu antar kolom atau mengubah status lewat halaman detail issue.

**Backlog** berisi tugas yang belum masuk sprint. Lead biasanya memakai tempat ini untuk menyiapkan pekerjaan sebelum dimulai.

**Halaman detail issue** terbuka ketika kamu mengklik satu kartu. Di sini ada kode, judul, deskripsi, assignee, priority, sprint, daftar subtask, lampiran, dan link ke tugas lain.

Ketika membuka sebuah tugas, **bacalah deskripsi sampai habis**. Di dalamnya ada bagian Purpose (kenapa tugas ini ada), Scope (apa saja yang dibuat), dan Acceptance criteria (syarat selesai). Jangan langsung menulis kode hanya berdasarkan judulnya.

---

## 5. Alur kerja sehari-hari

Ini yang sebenarnya kamu lakukan setiap hari:

1. **Login dengan akun Jira pribadi.** Bukan akun bersama BEM FILKOM. Ini penting supaya "Assigned to me" menunjukkan tugasmu dengan tepat.
2. **Buka "Assigned to me".** Periksa apakah ada tugas baru atau tugas yang statusnya perlu diubah.
3. **Buka tugasmu dan baca deskripsinya.** Perhatikan acceptance criteria — itu daftar syarat agar tugas dianggap selesai.
4. **Cek dependensi.** Lihat bagian link pada issue. Jika tertulis "is blocked by HD-1", tugas itu **belum boleh dimulai** sebelum desain disetujui. Sambil menunggu, kamu bisa membaca deskripsi atau menyiapkan struktur data, tetapi belum membuka file halaman.
5. **Ubah status menjadi In Progress.** Ini sinyal bagi semua orang bahwa kamu sedang mengerjakannya. Aturannya: **maksimal satu tugas In Progress per orang**. Membuka banyak tugas sekaligus tidak membuat pekerjaan lebih cepat selesai.
6. **Ambil satu subtask lebih dulu.** Jangan langsung mengerjakan seluruh Story. Subtask adalah potongan kecil yang bisa diselesaikan dan di-review dalam waktu singkat.
7. **Buat branch sendiri dari `develop`**, misalnya `feat/home-hero`. Jangan bekerja langsung di `develop`, apalagi `main`.
8. **Buat Pull Request (PR) ke `develop`** setelah subtask selesai. Satu PR untuk satu section. Tulis di PR apa yang kamu buat, lalu minta orang lain me-review.
9. **Review maksimal 24 jam.** Jika ada komentar, perbaiki. Review bertujuan menjaga konsistensi kode semua orang, bukan mencari kesalahan individu.
10. **Jalankan `bunx tsc --noEmit && bun test && bun run build` sebelum push.** Ini pengecekan otomatis: tipe TypeScript, tes, dan build produksi. Jika ada yang merah, perbaiki dulu. Jangan memaksa merge.
11. **Tandai subtask Done**, lalu lanjut ke subtask berikutnya. Setelah semua subtask selesai, baru Story ditandai Done.
12. **Lapor ke lead jika ada blocker.** Contoh: data dari orang lain belum tersedia, desain belum disetujui, atau ada error yang tidak bisa diselesaikan. Jangan diam.

---

## 6. Peran dan tanggung jawab

**Fikri — desain UI/UX.** Fikri mengerjakan `HD-1`: wireframe setiap halaman, mockup high-fidelity desktop dan mobile, design system (warna, tipografi, komponen), dan prototype klik antarhalaman. Semua hasil ditaruh di Figma, dan link Figma-nya diisi di deskripsi `HD-1` (saat ini masih placeholder). Acuannya adalah lampiran `home-bem.png`, `abut-bem.png`, `slug-divisi.png`, `event-page.png`, brief docx, serta situs bemfebui.com dan referensi gaya SaaS. `HD-1` selesai jika keempat halaman tersedia di Figma untuk desktop, struktur sesuai acuan, palet warna sesuai, dan disetujui Alee atau Raddin melalui `HD-2`. Fikri memakai design brief terpisah yang sudah diberikan lead, bukan panduan ini.

**Lead (akun BEM FILKOM) — fondasi dan integrasi.** Lead mengerjakan `HD-4` dan tujuh subtask-nya. Fondasi ini yang membuka jalan bagi semua orang, sehingga tidak boleh menunggu mockup final.

**Raddin — review desain dan halaman Home.** Raddin memegang `HD-2` untuk menyetujui mockup Fikri, lalu `HD-5` untuk halaman Home.

**bagusraihan48 — halaman About.** `HD-6`, termasuk data struktur pengurus.

**Yasin A — halaman detail divisi.** `HD-7`, termasuk model data divisi dan tampilan ketika slug tidak ditemukan.

**therendang99 — halaman Event.** `HD-8`, termasuk data event dan helper tanggal yang dipakai bersama Home.

**devaliimn — halaman Contact.** `HD-9`, termasuk formulir dengan validasi dan stub server function.

---

## 7. Pembagian tugas secara lengkap

Semua tugas berada di bawah Epic `HD-3 — Frontend Development Phase 1`.

| Kode | Tugas | Assignee | Sprint |
| --- | --- | --- | --- |
| `HD-1` | Desain UI/UX Website BEM FILKOM UNIDA | Fikri | Sprint 1 |
| `HD-2` | Review & approve UI/UX mockup | Raddin | Sprint 1 |
| `HD-3` | Epic — Frontend Development Phase 1 | Lead | — |
| `HD-4` | Foundation: tokens, global layout & shared UI | Lead (BEM FILKOM) | Sprint 1 |
| `HD-5` | Home page sections | Raddin | Sprint 2 |
| `HD-6` | About page sections and board data | bagusraihan48 | Sprint 2 |
| `HD-7` | Division detail page and division data | Yasin A | Sprint 2 |
| `HD-8` | Event page, event data and date helper | therendang99 | Sprint 2 |
| `HD-9` | Contact page and form with stub submit | devaliimn | Sprint 2 |

Rincian subtask `HD-4`:

| Kode | Subtask |
| --- | --- |
| `HD-11` | Cocokkan daftar section di `docs/UI-UX-BRIEF.md` dengan empat screenshot acuan dan kunci sebagai sumber kebenaran |
| `HD-10` | Finalisasi token warna hasil logo di `styles.css` |
| `HD-12` | Tambahkan skip link dan baseline aksesibilitas di `routes/__root.tsx` |
| `HD-13` | Bangun NavbarHeader dan Footer dari `data/nav.ts` |
| `HD-14` | Bangun komponen bersama di `components/ui/` |
| `HD-15` | Bekukan tipe data dan props komponen bersama |
| `HD-16` | Integrasi akhir dan pengecekan konsistensi lintas halaman |

Rincian subtask halaman:

| Story | Subtask |
| --- | --- |
| `HD-5` Home | `HD-17` Hero, `HD-19` Focus, `HD-20` EventsPreview, `HD-18` JoinCta |
| `HD-6` About | `HD-21` Intro, `HD-22` Vision, `HD-23` Structure + `data/board.ts`, `HD-24` DivisionCards |
| `HD-7` Division | `HD-25` perluas `data/divisions.ts`, `HD-26` komponen Detail, `HD-27` tampilan slug tidak ditemukan |
| `HD-8` Event | `HD-28` `data/events.ts` + `lib/formatDate.ts`, `HD-29` Upcoming, `HD-30` Past, `HD-31` Empty |
| `HD-9` Contact | `HD-32` Intro + Details, `HD-33` Form + validasi, `HD-34` stub `createServerFn` |

---

## 8. Detail pekerjaan per halaman

### Home — `HD-5`

Home adalah halaman pertama yang dilihat pengunjung. `HD-17` Hero berisi judul, satu kalimat penjelas, tombol utama ke `/contact`, dan tombol kedua ke `/about`. `HD-19` Focus berisi tiga poin singkat: advokasi, kegiatan, dan layanan mahasiswa. `HD-20` EventsPreview menampilkan dua event terdekat dari `data/events.ts` milik therendang99. `HD-18` JoinCta berisi satu paragraf dan tautan ke `/contact`.

### About — `HD-6`

`HD-21` Intro berisi judul dan penjelasan singkat organisasi. `HD-22` Vision menyajikan visi dan misi sebagai daftar definisi, bukan kartu. `HD-23` Structure menampilkan struktur pengurus dari `data/board.ts` yang kamu buat sendiri. `HD-24` DivisionCards menautkan ke halaman divisi milik Yasin A. Kamu **tidak boleh mengubah** `data/divisions.ts` — itu milik Yasin. Bagian divisi juga perlu `id="divisions"` agar tautan `/about#divisions` dari halaman detail divisi berfungsi.

### Division detail — `HD-7`

Berbeda dari halaman lain, ini satu route dinamis: `/division/$slug`. Satu file dipakai untuk semua divisi, dan kontennya diambil dari `data/divisions.ts` berdasarkan slug. `HD-25` memperluas tipe `Division` dengan `tagline`, `responsibilities`, `programs`, dan `contact`. `HD-26` menyusun komponen Detail: header dengan tautan kembali ke `/about#divisions`, deskripsi dan tanggung jawab, daftar program, serta kontak dengan fallback ke `data/contact.ts`. `HD-27` menata tampilan "divisi tidak ditemukan" agar tidak crash saat slug salah.

### Event — `HD-8`

`HD-28` membuat `data/events.ts` dan `lib/formatDate.ts`. Kerjakan ini lebih dulu karena `data/events.ts` juga dipakai Home. `HD-29` Upcoming menampilkan event mendatang secara ascending, `HD-30` Past menampilkan event lama secara descending dengan judul dan tahun saja, dan `HD-31` Empty menampilkan pesan ketika tidak ada event mendatang. Helper tanggal harus menghasilkan output yang sama di server dan browser.

### Contact — `HD-9`

`HD-32` berisi judul, ekspektasi waktu respons, jam kantor, serta detail kontak dari `data/contact.ts` milik lead. `HD-33` formulir dengan nama, email, pesan, label yang terlihat, validasi sisi klien, error inline yang terhubung dengan `aria-describedby`, fokus berpindah ke field pertama yang invalid, status pending yang mencegah double submit, status sukses dan error, serta honeypot. `HD-34` menghubungkan submit ke stub `createServerFn` yang mengembalikan respons sukses/gagal. Backend belum dibuat, jadi batasnya harus jelas agar nanti bisa diganti tanpa mengubah tampilan.

---

## 9. Aturan main dan alasannya

| Aturan | Alasan |
| --- | --- |
| Login pakai akun pribadi | Supaya "Assigned to me" tepat. Akun bersama membuat tugas terlihat kosong atau tercampur. |
| Satu file data = satu owner | `events.ts` milik Event, `divisions.ts` milik Division, `contact.ts` milik lead. Dua orang mengedit file yang sama bisa menyebabkan konflik dan data hilang. |
| Branch dari `develop`, PR ke `develop` | `develop` tempat semua tugas digabung. `main` adalah situs produksi yang sedang live dan hanya di-merge lewat keputusan sengaja. |
| Satu PR per section | PR kecil mudah dibaca. Jika ada bug, mudah diketahui berasal dari section mana. |
| CI hijau sebelum merge | `tsc` mengecek tipe, `bun test` mengecek logika, `bun run build` memastikan situs bisa diproduksi. Jika merah dan dipaksa merge, situs bisa rusak. |
| Tunggu `HD-1` disetujui sebelum Story halaman mulai | Desain belum final, baru acuan gambar. Jika langsung coding dan mockup berubah, pekerjaan harus diulang. |
| Maksimal satu tugas In Progress | Fokus menyelesaikan satu tugas lebih cepat daripada membuka banyak tugas yang tidak ada yang selesai. |
| Form Contact memakai stub | Frontend bisa jalan tanpa menunggu backend. Saat backend masuk, stub diganti dan tampilan tidak berubah. |

---

## 10. Urutan dan ketergantungan antar tugas

- `HD-1` **memblokir** `HD-5`, `HD-6`, `HD-7`, `HD-8`, dan `HD-9`. Kelima halaman baru boleh dimulai setelah mockup disetujui melalui `HD-2`.
- `HD-4` **tidak diblokir** dan boleh dikerjakan sekarang, karena token, layout, dan kontrak data tidak bergantung pada mockup final.
- `HD-3` adalah Epic induk dari `HD-4` sampai `HD-9`.
- `HD-2` adalah subtask dari `HD-1` yang dipegang Raddin.

Urutan besarnya: **Fikri menyelesaikan desain → Raddin menyetujui → lima halaman dikerjakan paralel → lead melakukan integrasi di akhir.**

---

## 11. Masalah umum dan solusinya

**"Assigned to me" kosong.** Cek akun yang dipakai login. Jika masih akun BEM FILKOM, itu akun bersama dan assignee-nya bukan kamu. Jika sudah akun pribadi tetapi tetap kosong, berarti assignee tugasnya belum tepat — lapor ke lead.

**Email saya tidak bisa dijadikan assignee.** Gmail pribadi bukan akun Jira. Yang dipakai adalah akun Jira dengan display name, misalnya "Muhammad Fikri", bukan alamat Gmail.

**Tugas saya tertutup "blocked".** Lihat bagian link pada issue. Jika tertulis "is blocked by HD-1", tunggu persetujuan desain. Sambil menunggu, kamu bisa membaca deskripsi atau menyiapkan struktur data, tetapi belum membuka file halaman.

**CI merah atau build gagal.** Baca pesan error dengan teliti dan perbaiki, lalu jalankan ulang. Jangan minta merge saat masih merah. Jika error berasal dari file orang lain, lapor ke lead dan jangan mengubah file itu diam-diam.

**Terjadi konflik saat PR.** Kemungkinan besar kamu mengedit file milik orang lain. Hentikan pekerjaan dan tanyakan ke owner file tersebut. Jangan menyelesaikan konflik dengan mengambil alih seluruh file.

**Bingung mulai dari mana.** Mulai dari subtask pertama, bukan dari Story besarnya. Buka subtask, baca deskripsi, kerjakan satu file, selesai, buat PR, lalu ulangi.

---

## 12. Syarat selesai

Sebuah tugas disebut Done hanya jika:

- Teks sudah nyata, dalam bahasa Inggris, tidak ada placeholder.
- Section berada di `components/sections/<page>/`, komponen bersama di `components/ui/`, konten di `data/`.
- Token dipakai dari `styles.css`, tidak ada file CSS baru dan tidak ada warna hex inline.
- Navigasi memakai `Link` dari `@tanstack/react-router`, bukan `<a href>`.
- Tidak ada comment, tidak ada semicolon di akhir baris, indentasi dua spasi, kutip tunggal.
- Sudah dicek pada lebar 360 px, dengan keyboard saja, dan dengan reduced motion aktif.
- `bunx tsc --noEmit && bun test && bun run build` lolos.
- Untuk tugas halaman, tampilan sudah disetujui oleh Alee atau Raddin.

---

## 13. Sumber kebenaran

Jika ada perbedaan pendapat, urutannya sebagai berikut:

1. **Deskripsi issue di Jira** — untuk siapa mengerjakan apa dan syarat selesai.
2. **`docs/UI-UX-BRIEF.md`** — untuk struktur halaman, section, desain, aksesibilitas, dan aturan tim pada bagian 13 dan 14.
3. **`docs/ARCHITECTURE.md`** — untuk folder, routing, dan aturan teknis, misalnya tidak ada folder `src/` dan navigasi harus memakai `Link`.

Jika ketiganya bertentangan atau ada hal yang belum tertulis, tanyakan ke lead. Jangan mengambil keputusan sendiri.

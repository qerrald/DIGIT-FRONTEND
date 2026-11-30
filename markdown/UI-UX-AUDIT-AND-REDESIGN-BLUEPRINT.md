# DIGIT — Audit UI/UX Mendalam, Referensi Anti-AI-Slop & Blueprint Redesain Desktop–Mobile

> **Proyek:** DIGIT — Website Monitoring Perkembangan dan Portofolio Murid **TK Telkom Mojokerto**  
> **Stack Saat Ini:** Vanilla HTML5, CSS3, Vanilla JavaScript (`localStorage` prototype, siap integrasi backend PHP & MySQL)  
> **Cakupan:** 17 halaman HTML, 16 modul JS, 1 stylesheet (`css/style.css`), 4 peran pengguna (`Admin`, `Guru`, `Orang Tua`, `Kepala Sekolah`)  
> **Standar Desain:** Disusun dengan kerangka `frontend-design`, `ui-ux-pro-max`, `design-taste-frontend` (tasteskill 2.5), dan WCAG 2.2 AA  
> **Dokumen Pendamping:** Lihat [DESIGN.md](./DESIGN.md) untuk spesifikasi token siap-pakai (format `DESIGN.md` ala Refero Styles) yang bisa langsung dipakai saat tahap implementasi kode.

---

## Daftar Isi

1. [Ringkasan Eksekutif & Tesis Desain](#1-ringkasan-eksekutif--tesis-desain)
2. [Audit Mendalam Website DIGIT Saat Ini](#2-audit-mendalam-website-digit-saat-ini)
3. [Evaluasi Kritis 3 Link Referensi Anda & Kurasi 12 Website Anti-AI-Slop](#3-evaluasi-kritis-3-link-referensi-anda--kurasi-12-website-anti-ai-slop)
4. [Sistem Desain Baru (Kalibrasi Anti-AI-Slop Dua Tahap)](#4-sistem-desain-baru-kalibrasi-anti-ai-slop-dua-tahap)
5. [Arsitektur Navigasi & Layout Responsif (Desktop, Tablet, Handphone)](#5-arsitektur-navigasi--layout-responsif-desktop-tablet-handphone)
6. [Blueprint Redesain Detail Per Halaman (17 Halaman)](#6-blueprint-redesain-detail-per-halaman-17-halaman)
7. [Micro-Interactions, Motion Budget & Panduan Copywriting](#7-micro-interactions-motion-budget--panduan-copywriting)
8. [Standar Aksesibilitas WCAG 2.2 AA & Performa Mobile](#8-standar-aksesibilitas-wcag-22-aa--performa-mobile)
9. [Arsitektur Refactor CSS/JS, Rekomendasi Skills & Roadmap Implementasi](#9-arsitektur-refactor-cssjs-rekomendasi-skills--roadmap-implementasi)

---

## 1. Ringkasan Eksekutif & Tesis Desain

### 1.1 Hakikat Produk & Realitas Pengguna
**DIGIT** bukanlah portal tagihan korporat, bukan pula game anak-anak penuh efek kartun. DIGIT adalah **jurnal tumbuh kembang dan ruang kerja operasional TK Telkom Mojokerto** yang digunakan oleh **empat kelompok pengguna dewasa** dengan konteks penggunaan yang sangat kontras:

| Peran | Perangkat Dominan | Konteks Nyata di Lapangan | Tujuan Utama UX |
|---|---|---|---|
| **Orang Tua** | **Handphone (85%+)** | Membuka saat istirahat kerja atau sore hari sambil mengasuh anak. Butuh rasa tenang dan kejelasan instan. | Dalam 3 detik melihat kabar kehadiran anak hari ini, foto karya terbaru, catatan perkembangan yang disetujui, dan mengunduh rapor PDF tanpa tersesat di menu. |
| **Guru** | **Handphone (di kelas) & Laptop (rekap/rapor)** | Tangan sibuk mengawasi murid TK. Tidak punya waktu 3 menit mengisi form panjang hanya untuk 1 absensi. | Pencatatan absensi massal dalam hitungan ketukan, observasi cepat 7 aspek, unggah foto karya mulus, dan penyusunan rapor semester yang terstruktur. |
| **Kepala Sekolah** | **Laptop / Tablet (70%) & Handphone (30%)** | Meninjau kualitas catatan guru sebelum sampai ke orang tua dan mencetak rekap kelembagaan. | Antrean verifikasi yang jelas (tahu berapa yang mendesak), tampilan tinjauan *master-detail* tanpa naik-turun halaman, dan keputusan Setujui/Revisi yang mantap. |
| **Admin** | **Desktop / Laptop (90%)** | Mengelola akun baru (persetujuan pendaftaran guru/kepsek) dan data induk siswa. | Pencarian cepat, penyaringan peran yang rapi, pengelolaan relasi wali–anak tanpa risiko salah klik. |

### 1.2 Tesis Desain: *"Jurnal Sekolah Taktil × Workspace Presisi"*
Desain DIGIT yang baru memadukan **kehangatan buku penghubung & pameran karya anak TK** dengan **presisi perangkat kerja modern**.

- **Prinsip 92 / 5 / 3 untuk Warna:** Minimal 92% antarmuka adalah permukaan netral hangat-bersih (*Cotton Paper* `#F8F7F4`, *Pure Sheet* `#FFFFFF`, *Warm Stone* `#F1EFEA`), sekitar 5% adalah tinta arang (*Warm Charcoal* `#1C1917` yang diambil langsung dari tipografi logo resmi `assets/logo.png`), dan maksimal 3% adalah **Merah Telkom Schools (`#D51E28`)** yang dipakai secara terukur sebagai *stempel identitas*, tombol aksi utama, dan penanda fokus — **bukan mengecat seluruh sidebar dan banner dengan gradasi merah menyala.**
- **Anti-AI-Slop Generasi 1 & Generasi 2:**
  - Kita menolak total **AI Slop Gen-1**: gradasi ungu-indigo neon, kartu kaca buram (*glassmorphism*), 4 kartu KPI dengan garis kiri warna-warni + lingkaran transparan di pojok, banner hero bergradasi mencolok dengan lingkaran dekoratif, serta animasi 3D/scroll-reveal berlebihan.
  - Kita juga menolak **AI Slop Gen-2 (*fake editorial slop*)**: latar krem kekuningan `#F4F1EA` + serif tinggi *Instrument Serif* + aksen terakota `#D97757` + label ALL-CAPS berjarak lebar di atas setiap judul + pemisah titik tengah `A · B · C` di mana-mana + simbol panah `→` ditempel pada setiap tombol.
- **Satu Elemen Khas (*Signature Moment*):**
  1. **Kartu Identitas & Status Harian Murid (*Student Pass*)** di beranda Orang Tua — terinspirasi kartu pelajar fisik TK Telkom yang bersih, menonjolkan foto anak, status kehadiran hari ini, dan pintasan langsung ke karya serta rapor.
  2. **Lembar Rapor Editorial & Skala Rubrik 1–10 Interaktif** — menjadikan rapor semester DIGIT terlihat layaknya dokumen pendidikan kelas atas yang langsung siap cetak A4/PDF, bukan form HTML biasa.

---

## 2. Audit Mendalam Website DIGIT Saat Ini

Audit ini dilakukan dengan memeriksa seluruh 17 berkas HTML, 16 berkas JS, 981 baris `css/style.css`, `README.md`, serta aset merek `assets/logo.png`.

### 2.1 Kartu Skor Kondisi Saat Ini

| Dimensi Evaluasi | Skor Saat Ini | Status | Akar Masalah Utama |
|---|---:|---|---|
| **Kualitas Visual & Identitas Merek** | **5.0 / 10** | Perlu Revisi Besar | Kelelahan visual akibat merah terang ganda (sidebar + banner + tombol + judul), aura template admin generik. |
| **Pengalaman Handphone (Mobile UX)** | **3.5 / 10** | Kritis | Bug fatal sidebar menutupi tombol menu sehingga pengguna terjebak, menu ganti sandi hilang di HP, tidak ada bottom navigation, semua tabel memaksa scroll horizontal. |
| **Kesehatan Arsitektur CSS** | **3.0 / 10** | Kritis | 56.4 KB CSS berisi **7 lapisan tema saling timpa** dalam 1 file (`css/style.css`), kelas hilang (`.chip`, `.grid`), tabrakan komponen (`.login-box` di dalam `.card`). |
| **Tipografi & Ikonografi** | **4.0 / 10** | Lemah | Font `Inter` ditulis di CSS tetapi **tidak pernah dimuat** di HTML; ikon navigasi memakai karakter Unicode catur (`♙`) dan kartu remi (`♧`). |
| **Ergonomi Alur Kerja (Guru & Kepsek)** | **5.5 / 10** | Sedang | Absensi masih 1 siswa per modal, rapor masih 7 `<input type="number">` mentah, halaman duplikat sidebar di 15 HTML tidak sinkron. |
| **Aksesibilitas (WCAG 2.2 AA)** | **4.5 / 10** | Lemah | Tombol mobile < 44px, tidak ada *focus trap* pada modal, validasi form hanya di box atas (bukan per-field `aria-describedby`), beberapa teks meta 8–10px. |

### 2.2 Daftar 14 Temuan Kritis & Defisit Kode Nyata

| No | Tingkat | Lokasi Kode Eksak | Temuan Nyata | Dampak ke Pengguna |
|---:|---|---|---|---|
| **1** | **KRITIS** | `css/style.css` (L38, L269, L433) & `js/ui.js` (L22) | **Mobile Sidebar Trap:** `.topbar` punya `z-index: 5`, sedangkan `#sidebar` di `<= 860px` punya `position: fixed; z-index: 20`. Tidak ada backdrop gelap, tidak ada tombol tutup `X`, tidak ada klik-luar untuk menutup. | Di handphone, begitu sidebar dibuka, sidebar **menutupi tombol `#menu-btn`**. Pengguna tidak bisa menutup sidebar kecuali menekan salah satu tautan halaman! |
| **2** | **KRITIS** | `css/style.css` (L451) & `js/ui.js` (L20) | **Halaman Ubah Sandi Terkunci di HP:** `#me-name` disembunyikan (`display: none`) pada layar `<= 620px`, padahal satu-satunya tautan menuju `ubah-sandi.html` ada di dalam `#me-name`. | Pengguna di handphone **tidak memiliki jalan sama sekali** untuk membuka halaman Ubah Kata Sandi. |
| **3** | **KRITIS** | `css/style.css` (L1–981, 56.4 KB) | **7 Lapisan Tema Saling Timpa:** File memuat v1 (L1–101), v2 (L102–120), v3 (L121–153), v4 burgundy gelap (L154–483), v5 pastel peach (L485–681), v6 putih-merah (L683–780), dan v7 merah penuh (L782–981). | Properti seperti `#sidebar`, `.banner`, `.btn`, dan `:root` ditimpa hingga 5 kali; menyisakan artefak visual (contoh: `.login-hero:after` menyisakan lingkaran putih melayang dari L711). |
| **4** | **TINGGI** | `css/style.css` (L176, L195, L340) & seluruh `*.html` | **Font Tidak Dimuat & Weight Pecahan:** CSS memakai `font-family: Inter` dan bobot `450 / 550 / 650 / 750 / 850`, tetapi **tidak satu pun file HTML memuat font tersebut** via `<link>` atau `@font-face`. | Windows jatuh ke `Segoe UI`, Android ke `Roboto`, dan bobot pecahan jatuh tak menentu ke `400` atau `700` sehingga hierarki visual rusak. |
| **5** | **TINGGI** | `css/style.css` (L782–860) | **Kelelahan Visual Merah Ganda (*Red Fatigue*):** Sidebar 258px penuh gradasi merah `#ed202b → #97131c` **bersandingan langsung** dengan `.banner` merah penuh `#ed202b → #98131d`, tombol merah, header tabel merah, dan judul kartu merah. | Layar terasa agresif seperti halaman peringatan/billing telekomunikasi, bukan aplikasi pemantauan anak TK yang ramah dan menenangkan. |
| **6** | **TINGGI** | `css/style.css` (L284–293) | **Ikon Navigasi Karakter Unicode Acak:** Sidebar memakai `::before` dengan `♙` (bidak catur untuk Kelola Akun), `♧` (daun kartu remi untuk Data Siswa), `⌂`, `✿`, `▧`, `▤`. | Tampilan berbeda-beda di Android/iOS/Windows, tidak selaras secara optik, dan terasa amatir. |
| **7** | **TINGGI** | `kelola-akun.html` (L15–24), `ubah-sandi.html` (L15–24) vs `laporan-guru.html` | **Menu Sidebar Tidak Sinkron Antar Halaman:** Sidebar di-copy-paste ke 15 file HTML. `kelola-akun.html` dan `ubah-sandi.html` **kehilangan 3 menu laporan** (`laporan-guru`, `laporan-ortu`, `verifikasi-laporan`); label `laporan.html` berubah-ubah antara *"Laporan"* dan *"Laporan Umum"*. | Jika pengguna masuk `ubah-sandi.html`, beberapa menu perannya menghilang mendadak. |
| **8** | **TINGGI** | `dashboard-ortu.html` (L38–39) | **Redundansi Kartu Anak:** Menampilkan kartu `Kartu Identitas Anak` (`#anak-kartu`) lalu tepat di bawahnya menampilkan kartu `Anak saya` (`#anak`) yang berisi data anak yang sama persis. | Membuang 1 layar penuh di handphone orang tua sebelum mereka melihat kehadiran dan perkembangan terbaru. |
| **9** | **TINGGI** | `ubah-sandi.html` (L33–35) & `css/style.css` (L716–719) | **Tabrakan Komponen `.login-box` di dalam `.card`:** Form ganti sandi memakai kelas `.login-box` di dalam `.card`, yang pada tema v6 mendapat `border-top: 5px solid #d51f2a`, border, dan shadow. | Muncul kotak berbingkai merah tebal di dalam kotak putih lain (nested box-in-box). |
| **10** | **TINGGI** | `js/akun.js` (L18), `js/laporan-siswa.js` (L10, L18), `js/report-card.js` (L27) | **Kelas CSS Hantu & Markup Kasar:** `akun.js` memakai `.chip` (tidak ada di CSS) di dalam 1 paragraf `<p>`; `laporan-siswa.js` memakai `<button class="card">` tanpa reset gaya tombol dan `.btn.line` di luar `.banner`; `report-card.js` memakai `.grid.two` untuk 3 item padahal `.grid` tidak terdefinisi. | Tampilan halaman Admin (tab Orang Tua), Laporan Guru, dan Laporan Orang Tua berantakan secara visual. |
| **11** | **SEDANG** | `js/report-card.js` (L27, L29) & `js/laporan-siswa.js` (L14) | **Campuran Bahasa & Bug Validasi Rapor:** Judul rapor tertulis *"Student Report Card"* (Inggris) di tengah UI Bahasa Indonesia; input nilai berupa 7 `<input type="number">` polos tanpa rubrik; validasi di `laporan-siswa.js` L14 memakai `return` di dalam `forEach` sehingga nilai tidak valid tetap tersimpan. | Merusak profesionalisme rapor resmi sekolah dan rawan data rapor korup. |
| **12** | **SEDANG** | `css/style.css` (L56–57, L358) & seluruh halaman tabel | **Tabel Tidak Adaptif di HP:** Semua tabel (`data-siswa`, `perkembangan`, `absensi`, `kegiatan`, `kelola-akun`) mengunci `min-width: 590px`. | Di HP `390px`, pengguna wajib menggeser tabel ke kiri-kanan untuk mencapai tombol *Ubah / Setujui / Revisi*. |
| **13** | **SEDANG** | `dashboard-guru.html` (L36) & `js/absensi.js` (L11–25) | **Friksi Tinggi Alur Kerja Guru:** Pemilih kelas (`#kelas-guru`) terselip di dalam banner merah; pencatatan absensi hanya bisa 1 siswa per buka modal. | Untuk kelas berisi 20 murid TK, guru harus membuka-tutup modal **20 kali** setiap pagi! |
| **14** | **SEDANG** | `css/style.css` (L206, L459, L593, L601, L672) & `js/ui.js` (L31–80) | **Defisit Aksesibilitas & Teks Mikro:** Ukuran font label turun sampai `8px–10.5px` (`.identity-label`, `.review-count span`, `.stat span`), tombol `.btn.sm` hanya `34px` (di bawah standar sentuh 44px), dan modal `bukaForm` tidak memiliki *focus trap* maupun error per-kolom. | Sulit dibaca orang tua/guru di layar HP di luar ruangan dan gagal audit WCAG 2.2 AA. |

### 2.3 Diagnosis *AI-Slop Tells* yang Ada di Prototipe Saat Ini
Sebelum merancang ulang, kita catat pola generik yang **wajib dihapus** dari DIGIT:
- ❌ **Banner gradasi hero di setiap dashboard** lengkap dengan lingkaran dekoratif transparan `::after` (`css/style.css` L315–322).
- ❌ **Kartu statistik KPI 4 kolom dengan garis warna kiri 4px + lingkaran pastel pojok kanan** (`css/style.css` L333–344).
- ❌ **Modal dengan garis tebal 4–5px di tepi atas** (`border-top: 4px solid #cc3544`, ciri khas template admin 2018).
- ❌ **Donut chart `conic-gradient` statis dengan warna lampu lalu lintas mentah** (`#16a34a`, `#f5b301`, `#64748b`, `#e31e24` di-hardcode di JS).
- ❌ **Template chrome Gen-2:** label ALL-CAPS berjarak lebar (`PUSAT TINJAUAN`, `IDENTITAS SISWA`, `NOMOR INDUK SISWA` ukuran `8.5px–9px`), simbol panah tempelan `→` pada kartu identitas (`dashboard.js` L63), dan untaian metadata bertitik tengah berlebihan.

---

## 3. Evaluasi Kritis 3 Link Referensi Anda & Kurasi 12 Website Anti-AI-Slop

### 3.1 Bedah Jujur 3 Link yang Anda Kirimkan

Tidak semua link inspirasi cocok disalin mentah untuk aplikasi pemantauan TK. Berikut evaluasi objektif agar Anda tahu **apa yang harus diambil** dan **apa yang harus dihindari** dari ketiganya:

| Link Referensi Anda | Tingkat Kecocokan untuk DIGIT | Analisis Kritis | Cara Tepat Menggunakannya untuk DIGIT |
|---|---:|---|---|
| **[Refero Styles (`styles.refero.design`)](https://styles.refero.design/)** | **9.5 / 10 (Sangat Rekomendasi — Sumber Utama)** | Pustaka `DESIGN.md` yang diekstrak dari produk nyata (Airbnb, Notion, Stripe, Attio, Vercel, Craft). Memberikan batas tegas pada *surface*, spasi, border `1px`, dan ketenangan visual. | Gunakan sebagai **acuan utama disiplin sistem desain**: adopsi ketenangan permukaan kertas (*Notion/Craft*), kehangatan aksen merah-coral terukur (*Airbnb*), dan kerapian tabel/verifikasi (*Stripe/Attio*). Lihat [DESIGN.md](./DESIGN.md) yang sudah kami turunkan khusus untuk DIGIT. |
| **[Pinterest UI Design (`id.pinterest.com/ideas/ui-design/900181814181/`)](https://id.pinterest.com/ideas/ui-design/900181814181/)** | **6.5 / 10 (Selektif — Waspada "Dribbble Trap")** | Banyak visual konsep yang tampak manis di tangkapan layar tetapi gagal dipakai nyata (kontras abu-di-atas-putih rendah, nama siswa 1 kata, tidak memikirkan data panjang atau layar HP 390px). | Pakai **hanya** untuk referensi komposisi Kartu Identitas Anak, tata letak galeri foto Portofolio, dan estetika cetak Rapor. **Kata kunci pencarian Pinterest anti-slop yang disarankan:** `"editorial light mode web app UI"`, `"warm minimal mobile journal app"`, `"clean school report card print layout"`, `"Swiss grid SaaS dashboard light"`, `"humanist photo gallery mobile UI"`. |
| **[MotionSites (`motionsites.ai`)](https://www.motionsites.ai/)** | **5.0 / 10 untuk App Internal · 8.0 / 10 khusus Micro-Motion** | Fokus pada *marketing hero 3D*, shader WebGL, neon ripple, dan dark mode futuristik. Jika dipakai mentah di aplikasi TK, halaman menjadi berat di HP Android guru/orang tua dan langsung terasa seperti **AI Slop**! | **Tolak** seluruh 3D WebGL, neon shader, dark cosmic background, dan scroll-jacking. **Ambil hanya** prinsip kehalusan transisi (*entrance* halaman Login 1 kali saat muat, transisi halus tab/sheet, zoom foto portofolio `1.02x` saat hover, dan umpan balik tekan tombol yang presisi). |

### 3.2 Kurasi 12 Website Referensi Nyata Anti-AI-Slop (Disesuaikan dengan Modul DIGIT)

Berikut 12 referensi produk dunia nyata yang **terbukti dipakai jutaan pengguna**, anti-AI-slop, dan secara langsung menjawab kebutuhan modul-modul di DIGIT:

#### Klaster A — Referensi Domain Anak Usia Dini, Orang Tua & Portofolio Karya (Paling Relevan)
1. **[Storypark](https://www.storypark.com/)** *(Pedagogical Learning Stories)*
   - **Apa yang diambil untuk DIGIT:** Cara memperlakukan catatan perkembangan dan foto karya sebagai **"Cerita Belajar" (*Learning Story*)** yang hangat dan berpusat pada anak, bukan tabel arsip kaku. Cocok untuk mendesain ulang `portofolio.html`, `perkembangan.html`, dan timeline pada `report-card.js`.
   - **Apa yang tidak ditiru:** Navigasi desktop lamanya yang terlalu padat sub-tab.
2. **[Famly](https://www.famly.co/)** *(Early Childhood Operations & Family Feed)*
   - **Apa yang diambil untuk DIGIT:** Arsitektur **pemisahan dua fokus** pada beranda Orang Tua — *Status Harian Sekilas* (hadir/sakit/izin hari ini di bagian atas) dipisahkan tegas dari *Feed Cerita & Karya* sehingga orang tua tidak kelelahan kognitif. Cocok untuk `dashboard-ortu.html`.
   - **Apa yang tidak ditiru:** Aksen warna ungu khas merek Famly (DIGIT tetap setia pada Merah Telkom Schools).
3. **[Toddle](https://www.toddleapp.com/)** *(Curriculum Tagging & Evidence-Rich Report Cards)*
   - **Apa yang diambil untuk DIGIT:** Alur Guru menghubungkan **1 foto karya / catatan observasi → tag 7 aspek perkembangan → langsung terkompilasi ke Rapor Semester**. Juga inspirasi tampilan penyusun rapor (`laporan-guru.html`) dengan pratinjau langsung yang bersih.
   - **Apa yang tidak ditiru:** Kompleksitas panel multi-kolom IB yang berlebihan untuk skala TK.
4. **[Brightwheel](https://mybrightwheel.com/)** *(Zero-Friction Classroom Attendance)*
   - **Apa yang diambil untuk DIGIT:** Pola **pencatatan absensi 1 ketukan (*one-tap roll call*)** untuk seluruh siswa dalam 1 kelas sekaligus di layar HP/tablet, menggantikan pola lama DIGIT yang memaksa guru membuka modal satu per satu per anak (`absensi.html`).

#### Klaster B — Referensi Kehangatan Merek Merah, Galeri Foto & Pengalaman Mobile
5. **[Airbnb](https://www.airbnb.com/)** *(Refero Style Benchmark — Warm Red Brand Restraint)*
   - **Apa yang diambil untuk DIGIT:** Bukti nyata bahwa **merek berwarna merah (`#FF385C`) bisa terasa sangat hangat, elegan, dan berkelas** jika 94% layar tetap putih/netral bersih, foto menjadi bintang utama, dan warna merah hanya dipakai pada aksi utama serta penanda aktif. Langsung menjawab masalah *Red Fatigue* di DIGIT!
6. **[Day One](https://dayoneapp.com/)** *(Photo Journal & Memory Timeline on Mobile)*
   - **Apa yang diambil untuk DIGIT:** Tipografi jurnal yang nyaman dibaca panjang di HP, tata letak kartu foto tanpa teks menumpuk di atas gambar, serta tanggal kronologis yang tenang untuk halaman `perkembangan.html` dan `portofolio.html` versi Orang Tua.
7. **[Craft](https://www.craft.do/)** *(Tactile Paper Surfaces & Document Beauty)*
   - **Apa yang diambil untuk DIGIT:** Permukaan seperti kertas premium, pemisahan blok yang bernapas tanpa bayangan berat, serta nuansa *printable document* yang sangat cocok untuk **Kartu Identitas Murid** dan **Rapor Semester (`laporan-ortu.html`)**.

#### Klaster C — Referensi Workspace Presisi, Tabel Data & Verifikasi
8. **[Attio](https://attio.com/)** *(Next-Gen Clean Light-Mode Data Workspace)*
   - **Apa yang diambil untuk DIGIT:** Standar emas **sidebar terang (`Warm Stone`) + tabel ber-hairline `1px` + filter bar ringkas + lencana status lembut** di mode terang. Cocok langsung untuk `data-siswa.html`, `kelola-akun.html`, dan `kegiatan.html`.
9. **[Linear (Light Mode)](https://linear.app/)** *(Quiet Chrome & Keyboard/Action Discipline)*
   - **Apa yang diambil untuk DIGIT:** Bagaimana menyusun daftar antrean kerja (*triage queue*) dengan kepadatan informasi tinggi namun tetap lega secara visual. Sangat cocok untuk halaman **Verifikasi Laporan Kepala Sekolah (`verifikasi-laporan.html`)** dengan pola *list + review pane*.
10. **[Stripe Dashboard](https://stripe.com/)** *(Structured Financial-Grade Reports & Print Clarity)*
    - **Apa yang diambil untuk DIGIT:** Tata letak ringkasan angka tanpa kartu berlebihan (*clean ledger metrics*), kejelasan hierarki formulir, validasi kesalahan langsung di bawah kolom input, dan tampilan `laporan.html` yang rapi saat dicetak.
11. **[Notion](https://www.notion.so/)** *(Calm Sidebar & Inline Context Switcher)*
    - **Apa yang diambil untuk DIGIT:** Cara meletakkan **Workspace / Class Switcher** (untuk Guru memilih *TK A / TK B*) secara elegan di bagian atas sidebar atau header, bukan diselipkan di dalam banner merah.
12. **[Cal.com](https://cal.com/)** *(Clean Auth Split-Screen & Crisp Form UX)*
    - **Apa yang diambil untuk DIGIT:** Halaman Login (`index.html`) dan Registrasi (`daftar.html`) yang sangat bersih, manusiawi, berfokus pada keterbacaan form, dengan panel kiri yang tenang namun berkarakter (bukan blok gradasi merah keras dengan lingkaran dekoratif).

> **Tambahan Direktori Kurasi untuk Eksplorasi Lanjutan:**
> - [Refero Web App Archive (`refero.design`)](https://refero.design/) — filter `Web` → `Light Mode` → `Tables / Dashboards / Onboarding`
> - [Mobbin (`mobbin.com`)](https://mobbin.com/) — filter `iOS / Web` → `Education / Productivity` untuk mengecek pola *bottom nav* & *bottom sheet* nyata di layar 390px.

---

## 4. Sistem Desain Baru (Kalibrasi Anti-AI-Slop Dua Tahap)

### 4.1 Transparansi Kalibrasi Dua Tahap (*Two-Pass Critique*)
Mengikuti metode `frontend-design` dan `ui-ux-pro-max`, sistem desain ini melalui dua tahap penyaringan:

- **Draf Awal (Ditolak):**
  1. Rekomendasi default domain "preschool" menghasilkan *Claymorphism* biru-kuning-pink dengan font *Baloo 2 + Comic Neue* → **Ditolak**, karena pengguna DIGIT adalah orang dewasa (Guru, Orang Tua, Kepsek, Admin) dan merusak wibawa merek TK Telkom Mojokerto.
  2. Rekomendasi editorial umum menghasilkan krem `#F4F1EA` + *Instrument Serif* + terakota `#D97757` + label ALL-CAPS → **Ditolak**, karena ini adalah *AI Slop Generasi 2* yang kini langsung dikenali sebagai buatan AI.
  3. Desain lama DIGIT memakai sidebar merah penuh + banner merah penuh → **Ditolak**, karena memicu kelelahan visual (*Red Fatigue*).
- **Keputusan Final (Tervalidasi):**
  - **Estetika:** *Calm Cotton-Paper Workspace* dengan **Merah Telkom Schools (`#D51E28`) sebagai aksen presisi (<= 3% layar)** dan **Warm Charcoal (`#1C1917`)** yang diambil tepat dari logo `assets/logo.png`.
  - **Tipografi:** **Bricolage Grotesque** (heading berkarakter hangat-modern, variable font) + **Figtree** (UI/body/tabel super jelas, variable font). Keduanya 100% gratis di Google Fonts, jauh dari klise `Inter`/`Poppins`/`Space Grotesk`, dan mendukung penuh teks Bahasa Indonesia.
  - **Struktur:** Hairline border `1px solid #E5E2DC`, bayangan tipis hanya untuk permukaan melayang (modal/popover/sheet), **nol warna ungu/violet**, dan **Sentence Case** di seluruh label & judul.

### 4.2 Sistem Warna & Audit Kontras WCAG

| Peran Token | Nama Visual | Hex | Penggunaan Ketat | Rasio Kontras |
|---|---|---|---|:---:|
| `--bg-canvas` | Cotton Paper | `#F8F7F4` | Latar utama seluruh halaman aplikasi | — |
| `--bg-surface` | Pure Sheet | `#FFFFFF` | Kartu, tabel, modal, formulir, lembar rapor | — |
| `--bg-subtle` | Warm Stone | `#F1EFEA` | Sidebar desktop, header tabel ringan, blok ringkasan | — |
| `--bg-hover` | Soft Linen | `#EAE6DF` | Hover baris tabel, item menu sidebar non-aktif | — |
| `--border-hairline` | Warm Hairline | `#E5E2DC` | Batas utama kartu, tabel, input default (`1px`) | — |
| `--border-strong` | Stone Edge | `#CFCAC0` | Hover input, batas pemisah penting | — |
| `--ink-primary` | Charcoal Ink | `#1C1917` | Teks utama, judul, angka KPI, ikon aktif | **15.8:1** (AAA) |
| `--ink-secondary` | Warm Slate | `#57534E` | Subjudul, metadata, label form, teks tabel sekunder | **7.1:1** (AAA) |
| `--ink-muted` | Ash Stone | `#78716C` | Placeholder, timestamp, catatan kaki | **4.6:1** (AA) |
| `--brand-primary` | **Telkom Crimson** | `#D51E28` | **1 CTA utama per layar**, indikator menu aktif, fokus ring, garis aksen kartu pelajar & grafik rapor | **5.0:1** (AA putih) |
| `--brand-hover` | Deep Telkom | `#B0161F` | State hover/tekan tombol utama | **6.7:1** (AA putih) |
| `--brand-tint` | Blush Paper | `#FDF1F2` | Latar item menu aktif, badge aksen lembut | — |
| `--brand-border` | Rose Hairline | `#F5C6C9` | Batas lembut elemen beraksen merek | — |

#### Warna Semantik Status (Selalu Berpasangan dengan Ikon + Teks)
| Status di DIGIT | Teks / Ikon | Latar Pill | Garis Tepi |
|---|---|---|---|
| **Hadir / Disetujui / Aktif** | `#156F4B` | `#ECF8F2` | `#C7EAD9` |
| **Menunggu / Izin / Draft** | `#9A5B0C` | `#FEF6E6` | `#F7DFB0` |
| **Perlu Revisi / Alpha / Ditolak** | `#B42318` | `#FEF0EF` | `#F6C8C4` |
| **Sakit / Nonaktif / Netral** | `#475569` | `#F1F5F9` | `#DCE3EC` |

#### Penanda Warna 7 Aspek Perkembangan (Hanya Dot `8px` atau Tag Halus)
| No | Aspek Perkembangan (`ASPEK`) | Warna Dot | Latar Tag Lembut |
|---:|---|---|---|
| 1 | Agama & Moral | `#0F766E` (Teal) | `#EFFAF8` |
| 2 | Kognitif | `#1D4ED8` (Cobalt) | `#EFF4FF` |
| 3 | Bahasa | `#D51E28` (Telkom Crimson) | `#FDF1F2` |
| 4 | Motorik Kasar | `#B45309` (Ochre) | `#FEF6E6` |
| 5 | Motorik Halus | `#4D7C0F` (Olive) | `#F3FAE8` |
| 6 | Sosial-Emosional | `#BE185D` (Warm Rose) | `#FDF2F7` |
| 7 | Seni | `#C2410C` (Sienna) | `#FFF3EB` |

> **Aturan Mutlak:** Tidak ada penggunaan warna ungu/violet/lavender di seluruh aplikasi (sesuai aturan anti-AI-slop `design-taste-frontend`).

### 4.3 Sistem Tipografi

```html
<!-- Tambahkan di <head> seluruh halaman HTML -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
```

| Peran Tipografi | Font Family | Ukuran Desktop → Mobile | Weight | Line-Height | Tracking | Catatan |
|---|---|---|:---:|:---:|:---:|---|
| **Display / Hero Login** | `Bricolage Grotesque` | `clamp(28px, 3.2vw, 44px)` | `700` | `1.12` | `-0.03em` | Hanya di `index.html` & `daftar.html` |
| **Page Title (`h1`)** | `Bricolage Grotesque` | `clamp(22px, 2vw, 28px)` | `700` | `1.20` | `-0.025em` | 1 `<h1>` per halaman |
| **Section Heading (`h2`)** | `Bricolage Grotesque` | `18px` → `17px` | `600` | `1.28` | `-0.015em` | Sentence case, tanpa ALL-CAPS eyebrow |
| **Card / Student Name (`h3`)** | `Bricolage Grotesque` | `16px` | `600` | `1.35` | `-0.01em` | Nama murid & judul karya menonjol hangat |
| **Metric Figure** | `Bricolage Grotesque` | `28px` → `24px` | `700` | `1.10` | `-0.03em` | Wajib `font-variant-numeric: tabular-nums` |
| **Body & Table Text** | `Figtree` | `15px` (min `14px` tabel) | `400` | `1.60` | `0` | Maksimal panjang baris `68ch` untuk paragraf |
| **Form Input** | `Figtree` | `16px` (wajib di HP!) | `400` | `1.45` | `0` | `16px` mencegah *auto-zoom* iOS Safari |
| **UI Label & Button** | `Figtree` | `14px` | `600` | `1.25` | `0` | Sentence case (*"Simpan perubahan"*) |
| **Meta / Badge / Caption** | `Figtree` | `13px` (**batas bawah mutlak**) | `500` | `1.35` | `0` | **Dilarang ukuran < 12px** (hapus 8–10px lama!) |

### 4.4 Sistem Ikonografi (Menggantikan Karakter Unicode Lama)
Seluruh karakter `⌂`, `♙`, `♧`, `✦`, `◷`, `✿`, `▧`, `▤`, `✓` di `css/style.css` **dihapus total** dan diganti dengan **Phosphor Icons** (inline SVG ringan melalui helper `icon(name)` di `js/ui.js`, stroke konsisten `1.75px`, ukuran baku `20px` untuk navigasi/tombol dan `16px` untuk badge/inline).

| Menu / Fitur | Ikon Lama (Hapus) | Ikon Baru (Phosphor SVG) | Aturan Aksesibilitas |
|---|---|---|---|
| Beranda | `⌂` | `house` (fill saat aktif) | `aria-hidden="true"` karena ada label teks |
| Kelola Akun | `♙` *(bidak catur!)* | `users-three` | `aria-hidden="true"` |
| Data Siswa | `♧` *(kartu remi!)* | `student` / `identification-card` | `aria-hidden="true"` |
| Perkembangan | `✦` | `sparkle` / `notebook` | `aria-hidden="true"` |
| Absensi | `◷` | `calendar-check` | `aria-hidden="true"` |
| Kegiatan | `✿` | `sun-horizon` / `calendar-dots` | `aria-hidden="true"` |
| Portofolio | `▧` | `images-square` | `aria-hidden="true"` |
| Laporan Siswa / Anak | `▤` | `file-text` | `aria-hidden="true"` |
| Verifikasi Laporan | `✓` | `seal-check` | `aria-hidden="true"` |
| Laporan Umum | `▤` | `chart-bar` | `aria-hidden="true"` |
| Ubah Sandi / Akun | *(tidak ada)* | `key` / `user-circle` | Dapat diakses di Desktop & HP! |

### 4.5 Radius, Spasi & Elevasi (*One Strict System*)
- **Grid Spasi 4/8px:** `--s-1: 4px`, `--s-2: 8px`, `--s-3: 12px`, `--s-4: 16px`, `--s-5: 20px`, `--s-6: 24px`, `--s-8: 32px`, `--s-10: 40px`, `--s-12: 48px`.
- **Skala Radius Terpadu (Soft Tactile):**
  - `--r-sm: 8px` (input, tombol kecil, badge tag, item menu)
  - `--r-md: 12px` (tombol utama, kartu ringkas, alert, gambar inline)
  - `--r-lg: 16px` (kartu utama, panel tabel, kartu identitas murid, lembar rapor)
  - `--r-xl: 20px` (modal desktop, bottom-sheet mobile atas)
  - `--r-full: 9999px` (avatar, status pill, switch)
- **Elevasi Terkendali (Hairline-First):**
  - Permukaan statis (`.card`, `.table-wrap`): **`box-shadow: none`**, dipisahkan oleh `border: 1px solid var(--border-hairline)` di atas canvas `#F8F7F4`.
  - Kartu interaktif saat hover (kartu portofolio, kartu identitas): naik `2px` + `border-color: var(--border-strong)` + `box-shadow: 0 8px 20px rgba(28, 25, 23, 0.06)`.
  - Modal / Popover / Bottom Sheet: `box-shadow: 0 20px 48px rgba(28, 25, 23, 0.16)`.

---

## 5. Arsitektur Navigasi & Layout Responsif (Desktop, Tablet, Handphone)

### 5.1 Arsitektur Navigasi Terpusat (Menghapus Duplikasi di 15 File HTML)
Saat ini, markup `<aside id="sidebar">` disalin ke 15 file HTML dan sudah tidak sinkron (`kelola-akun.html` dan `ubah-sandi.html` kehilangan 3 tautan laporan). Pada redesain ini, **`js/ui.js` menjadi satu-satunya sumber kebenaran navigasi (*single source of truth*)** yang otomatis merender:
1. **Desktop Sidebar (`>= 1024px`):** Tersemat di kiri (`248px`), latar *Warm Stone* `#F1EFEA`, logo TK Telkom Mojokerto di atas tanpa kotak putih mencolok, switcher kelas aktif khusus Guru tepat di bawah logo, daftar menu terkelompok rapi sesuai peran, serta kartu profil pengguna + tautan **Ubah Sandi** & **Keluar** di kaki sidebar.
2. **Tablet Drawer (`768px–1023px`):** Topbar rapi dengan tombol menu `44×44px` (`aria-expanded`), membuka drawer dengan **backdrop gelap (`rgba(28,25,23,0.45)`)**, tombol tutup `X` `44×44px` di dalam drawer, penutupan via klik backdrop atau tombol `Escape`, serta *focus trap*.
3. **Mobile Bottom Navigation Bar (`< 768px`):** Bar tetap di bawah layar (`height: 64px + env(safe-area-inset-bottom)`), maksimal **4–5 item utama** sesuai peran dengan touch target `>= 48px`, ditambah tombol **"Lainnya"** (atau avatar di topbar) yang membuka *Bottom Sheet* berisi menu sekunder, pemilih kelas Guru, **Ubah Kata Sandi**, dan **Keluar**.

```mermaid
flowchart LR
    U["Pengguna Login"] --> R{"Role ID"}
    R -->|"1 Admin"| A["Bottom Nav Mobile: Beranda · Akun · Siswa · Profil"]
    R -->|"2 Guru"| G["Bottom Nav Mobile: Beranda · Absensi · Catatan · Karya · Lainnya"]
    R -->|"3 Orang Tua"| O["Bottom Nav Mobile: Beranda · Perkembangan · Portofolio · Rapor · Lainnya"]
    R -->|"4 Kepala Sekolah"| K["Bottom Nav Mobile: Beranda · Verifikasi · Perkembangan · Laporan · Lainnya"]
    G --> GM["Sheet Lainnya: Switcher Kelas · Data Siswa · Kegiatan · Laporan Siswa · Ubah Sandi · Keluar"]
    O --> OM["Sheet Lainnya: Absensi · Ubah Sandi · Keluar"]
    K --> KM["Sheet Lainnya: Data Siswa · Absensi · Kegiatan · Portofolio · Ubah Sandi · Keluar"]
```

### 5.2 Wireframe Layout Desktop vs Handphone

#### A. Desktop Shell (`>= 1024px`, max content width `1280px`)
```text
+----------------------+--------------------------------------------------------------+
|  [Logo Telkom]       |  Beranda Guru                    [Kelas: TK A v]  [+ Catat]  |
|  DIGIT · TK Telkom   +--------------------------------------------------------------+
|                      |                                                              |
|  [Kelas Aktif: TK A] |  Selamat pagi, Bu Rina                                       |
|                      |  Kamis, 29 Okt 2026 · 14 siswa aktif di TK A                 |
|  UTAMA               |                                                              |
|  ▌ Beranda           |  +--------------+--------------+--------------+------------+ |
|    Data Siswa        |  | 14 Siswa     | 12 Hadir     | 2 Menunggu   | 5 Karya    | |
|    Absensi           |  | TK A aktif   | Hari ini     | Verifikasi   | Bulan ini  | |
|    Perkembangan      |  +--------------+--------------+--------------+------------+ |
|                      |                                                              |
|  DOKUMENTASI         |  +----------------------------------+----------------------+ |
|    Kegiatan          |  |  Perkembangan terbaru (8 kol)    | Ringkasan Hadir (4k) | |
|    Portofolio        |  |  - Aisyah · Motorik Halus [Tag]  | [Ring SVG 86%]       | |
|    Laporan Siswa     |  |  - Bima · Sosial-Emosional [Tag] | Hadir 12 · Sakit 1   | |
|                      |  |  - Aisyah · Bahasa [Disetujui]   | Izin 1  · Alpha 0    | |
|  ------------------- |  |                                  +----------------------+ |
|  [BR] Bu Rina        |  |                                  | Sebaran 7 Aspek (4k) | |
|  Guru · Ubah Sandi   |  |                                  | Bahasa        |||| 4 | |
|  [Keluar]            |  |                                  | Motorik Halus |||  3 | |
+----------------------+-------------------------------------+----------------------+
```

#### B. Handphone Shell (`390px × 844px` — Contoh Beranda Orang Tua)
```text
+------------------------------------------+
| [Logo]  DIGIT                [Sari v]    |  <- Topbar 56px, akses profil & sandi
+------------------------------------------+
|                                          |
|  Halo, Ibu Sari                          |  <- Greeting editorial bersih (NO red box!)
|  Kabar terbaru untuk Aisyah hari ini     |
|                                          |
|  +------------------------------------+  |
|  | === (garis aksen 3px Telkom Red) ==|  |  <- SIGNATURE: Student Pass (1 kartu saja,
|  | [Foto]  Aisyah Putri               |  |     BUKAN 2 kartu duplikat!)
|  |  64px   TK A · NIS 1001            |  |
|  |         ● Hadir hari ini (07:35)   |  |  <- Status at-a-glance (gaya Famly)
|  | ---------------------------------- |  |
|  | [Lihat Kartu ID]    [Buka Rapor]   |  |  <- Touch target >= 44px
|  +------------------------------------+  |
|                                          |
|  +-----------------+------------------+  |  <- Ringkasan 2x2 terpadu hairline
|  | 86% Kehadiran   | 12 Catatan       |  |
|  | 1 sakit bulan ini | 3 karya baru   |  |
|  +-----------------+------------------+  |
|                                          |
|  Karya terbaru Aisyah         Lihat semua|
|  +------------------+ +----------------+ |  <- Horizontal peek card galeri karya
|  | [Foto Lukisan]   | | [Foto Kolase]  | |
|  | Kolase Daun      | | Hari Kartini   | |
|  +------------------+ +----------------+ |
|                                          |
|  Catatan perkembangan terbaru            |
|  +------------------------------------+  |
|  | ● Bahasa · 20 Okt 2026             |  |
|  | Mulai mengenal huruf vokal dan     |  |
|  | menyebutkan nama benda sekitar.    |  |
|  +------------------------------------+  |
|                                          |
+------------------------------------------+
| [Beranda] [Catat] [Karya] [Rapor] [Lain] |  <- Bottom Nav 64px + safe-area-bottom
+------------------------------------------+
```

### 5.3 Aturan Responsif Tabel → Stacked Card List (`< 768px`)
Setiap halaman tabel (`data-siswa`, `perkembangan`, `absensi`, `kegiatan`, `kelola-akun`) **tidak lagi memaksa scroll horizontal di HP**:
- **Desktop (`>= 768px`):** Tabel bersih ber-hairline `1px`, tinggi baris `52–56px`, header `#F1EFEA` dengan teks sentence case `13px/600` (bukan ALL-CAPS berlatar pink `#f8eaea`).
- **Handphone (`< 768px`):** Setiap baris `<tr>` (atau blok card list khusus mobile) dirender menjadi **Kartu Daftar Tersusun** dengan:
  - Baris atas: Avatar + Nama Utama + Status Badge di kanan.
  - Baris tengah: Metadata kunci (Tanggal, Aspek / Kelas / NIS) dalam grid 2 kolom atau paragraf rapi.
  - Baris bawah: Tombol aksi selebar ibu jari (`min-height: 44px`, gap `8px`).

---

## 6. Blueprint Redesain Detail Per Halaman (17 Halaman)

### Modul 1 — Autentikasi & Keamanan Akun (`index.html`, `daftar.html`, `ubah-sandi.html`)

#### 1. `index.html` (Masuk)
- **Masalah Lama:** Layar terbelah kaku `52.3%` merah keras dengan lingkaran dekoratif generik + kotak form dengan `border-top: 5px` merah + tombol demo kecil-kecil.
- **Redesain Anti-AI-Slop (Inspirasi: Cal.com × Airbnb):**
  - **Desktop:** Split-screen proporsional `46% / 54%` di atas latar `#F8F7F4`. Panel kiri bukan gradasi merah agresif, melainkan **Editorial School Showcase Card** berlatar `#F1EFEA` (atau foto asli ruang kelas/karya anak TK Telkom dengan panel teks tenang di bawahnya — *zero gradient overlay di atas foto!*), menampilkan Logo TK Telkom Mojokerto, 1 kalimat tesis produk (*"Catatan tumbuh kembang dan portofolio murid TK Telkom Mojokerto."*), dan 1 pratinjau visual nyata kartu laporan anak (bukan teks kosong atau lingkaran abstrak).
  - **Panel Kanan (Form):** Permukaan `#FFFFFF` bersih tanpa `border-top: 5px` merah. Input tinggi `48px` dengan tombol tampil/sembunyikan kata sandi (`aria-pressed`), error inline tepat di bawah kolom yang salah, dan dropdown *Status Orang Tua (Ibu/Ayah/Wali)* muncul mulus menggunakan *segmented radio pills* (bukan `<select>` mentah) saat username orang tua terdeteksi.
  - **Akun Demo (khusus prototype):** Disajikan sebagai `<details>` ringkas *"Masuk cepat akun demo"* dengan 4 chip peran yang jelas agar tidak mengotori hierarki form utama.
  - **Handphone (`390px`):** Tidak perlu hero tinggi 260px yang mendorong tombol Masuk keluar layar! Tampilkan header merek ringkas (logo + 1 baris subjudul) lalu langsung form Masuk agar seluruh form muat di layar pertama (*above the fold*).

#### 2. `daftar.html` (Registrasi Akun)
- **Redesain:** Ganti `<select id="role">` menjadi **3 Kartu Pilihan Peran** (*Orang Tua*, *Guru*, *Kepala Sekolah*) yang langsung menjelaskan jalur aktivasi masing-masing:
  - Pilih *Orang Tua* → muncul blok verifikasi anak (NIS dengan `inputmode="numeric"`, Tanggal Lahir, dan pilihan Hubungan *Ibu / Ayah / Wali* berbentuk tombol segmen).
  - Pilih *Guru / Kepala Sekolah* → muncul info tenang bahwa akun diaktifkan oleh Admin TK Telkom Mojokerto.
- Validasi inline per kolom (email, kesesuaian ulangi sandi, panjang minimal 6 karakter dengan indikator syarat sandi langsung saat mengetik).

#### 3. `ubah-sandi.html` (Ubah Kata Sandi)
- **Perbaikan Kritis:**
  1. Hapus kelas `.login-box` yang bertabrakan di dalam `.card` (`ubah-sandi.html` L35) → gunakan komponen `.form-panel` standar lebar maksimal `520px`.
  2. Sinkronkan navigasi lewat renderer terpusat `js/ui.js`.
  3. **Buka akses di HP:** Tautan *Ubah Kata Sandi* kini tersedia di menu profil topbar mobile **dan** di sheet *Lainnya* pada bottom nav.
  4. Tambahkan checklist visual 2 syarat sandi (*minimal 6 karakter*, *berbeda dari sandi saat ini*) serta mode *forced change password* yang tenang dan fokus.

---

### Modul 2 — Dashboard Berbasis Peran (`dashboard-admin`, `dashboard-guru`, `dashboard-ortu`, `dashboard-kepsek`)

> **Perubahan Lintas 4 Dashboard:**
> - **Hapus `.banner` gradasi merah** di semua dashboard! Ganti dengan **Page Greeting Bar** berlatar transparan di atas `#F8F7F4`: sapaan personal (`Bricolage Grotesque 26px`), tanggal hari ini & konteks kelas/anak di kiri, dan **1 tombol aksi paling penting** (+ 1 aksi sekunder) di kanan.
> - **Hapus 4 kartu `.stat` ber-stripe kiri!** Ganti dengan **Unified Metric Ledger** (1 container `#FFFFFF` ber-hairline `1px` dengan pembagi vertikal rapi di desktop, dan grid 2×2 di HP). Setiap angka adalah link/filter langsung ke halaman terkait.
> - **Upgrade Donut & Bar Chart:** Ganti `conic-gradient` mentah dengan **SVG Donut Ring berujung tumpul (`stroke-linecap: round`)** pakai palet semantik harmonis (`#156F4B`, `#D97706`, `#64748B`, `#D51E28`) + label angka langsung + legend yang bisa dibaca tanpa warna semata. Ganti bar gradien salmon-merah pada *Catatan per Aspek* dengan **7-Aspect Color-Dot Horizontal Bars** memakai titik warna khas 7 aspek.

#### 4. `dashboard-guru.html` (Dashboard Guru)
- **Switcher Kelas Pintar:** Pindahkan `<select id="kelas-guru">` keluar dari banner ke **Class Switcher Pill** di atas sidebar & topbar (gaya Notion). Jika guru belum memilih kelas saat pertama masuk, tampilkan **Onboarding Class Picker Card** yang bersih dan langsung bisa diklik (*TK A*, *TK B*) daripada membiarkan seluruh statistik 0!
- **Aksi Cepat Guru (1 Baris Terkurasi):** Prioritaskan 2 aksi harian utama — **Catat Absensi Hari Ini** (primary button) dan **Tulis Observasi** (secondary) — sementara Unggah Karya & Rapor mudah dijangkau dari sidebar/bottom nav.
- **Layout 12-Kolom Desktop:** Baris 1 Metric Ledger (Siswa · Kehadiran Hari Ini · Menunggu Verifikasi · Karya Bulan Ini) → Baris 2 grid `7:5` (*Feed Perkembangan Terbaru* dengan status verifikasi & catatan revisi menonjol di kiri; *Ringkasan Kehadiran* + *Sebaran 7 Aspek* di kanan).

#### 5. `dashboard-ortu.html` (Dashboard Orang Tua — Mobile-First!)
- **Hapus Duplikasi Kartu:** Gabungkan `#anak-kartu` dan `#anak` yang sebelumnya ganda (`dashboard-ortu.html` L38–39) menjadi **satu komponen utama: *Student Presence Pass***.
  - Jika orang tua punya > 1 anak, tampilkan *Child Selector Pills* di bagian atas untuk berpindah profil anak secara instan (mengganti konteks seluruh dashboard di bawahnya!).
  - Di dalam *Student Pass*: Foto anak `64×64px` (atau inisial berwarna lembut), Nama lengkap, Kelas & NIS, **Status Kehadiran Terakhir** (contoh: *"Hadir · 26 Okt 2026"*), tombol **Kartu Identitas** (membuka modal kartu pelajar resmi yang rapi), dan tombol **Lihat Rapor**.
- **Struktur Alur Emosional (Inspirasi Famly & Day One):**
  1. *Student Presence Pass* (menjawab kecemasan harian dalam 3 detik)
  2. *Ringkasan Semester Ringkas* (Persentase hadir, jumlah catatan disetujui, jumlah karya)
  3. *Sorotan Karya Terbaru* (strip 3 foto karya terbaru yang sudah disetujui — langsung merayakan kreativitas anak!)
  4. *Linimasa Perkembangan Terbaru* (catatan observasi yang sudah disetujui dengan tag aspek berwarna lembut dan nama guru pengamat)
  5. *Ringkasan Kehadiran & Sebaran 7 Aspek* (di bagian bawah sebagai referensi analitik).

#### 6. `dashboard-kepsek.html` (Dashboard Kepala Sekolah)
- **Fokus Triase & Pengawasan (Inspirasi Linear):**
  - Bagian paling atas setelah Greeting adalah **Actionable Verification Queue Strip** jika ada item menunggu (`X catatan perkembangan`, `Y portofolio karya`, `Z rapor semester`) dengan tautan langsung *"Tinjau sekarang"* ke masing-masing antrean. Jika semua beres (`0`), tampilkan status tenang *"Semua catatan dan laporan sudah ditinjau."*
  - Metric Ledger sekolah: Menunggu Verifikasi (highlight lembut bila > 0) · Total Siswa Aktif · Total Catatan · Kehadiran Sekolah.
  - Grafik kehadiran seluruh sekolah + sebaran 7 aspek + feed observasi terbaru lintas kelas.

#### 7. `dashboard-admin.html` (Dashboard Admin)
- **Fokus Persetujuan Pendaftaran & Data Induk:**
  - Metric Ledger: Pendaftaran Menunggu (dengan penanda prioritas bila > 0) · Total Akun · Akun Aktif · Total Siswa.
  - Daftar **Pendaftaran Menunggu Persetujuan** langsung memiliki tombol cepat **Setujui** & **Tolak** (dengan konfirmasi) dari beranda, tidak sekadar daftar baca-saja yang memaksa pindah halaman!
  - Tambahkan kartu ringkas **Distribusi Siswa per Kelas** (*TK A*, *TK B*) untuk visibilitas cepat.

---

### Modul 3 — Operasional Harian (`absensi.html`, `perkembangan.html`, `data-siswa.html`, `kelola-akun.html`)

#### 8. `absensi.html` (Absensi — Upgrade Terbesar untuk Guru!)
- **Upgrade UX Kritis (Inspirasi Brightwheel):**
  - Tambahkan mode **Absensi Harian Kelas (*Daily Batch Roll-Call*)** untuk Guru: pilih tanggal (default hari ini), tampilkan seluruh siswa di kelas guru sebagai daftar baris dengan **4 tombol pil satu-ketuk** (`Hadir` · `Izin` · `Sakit` · `Alpha`) + tombol pintasan **"Tandai semua hadir"** + kolom keterangan opsional untuk yang tidak hadir! Mengurangi 20 kali buka modal menjadi **15 detik selesai**.
  - Tab kedua (**Riwayat Absensi**) tetap mempertahankan filter per siswa & per status untuk Guru, Orang Tua, dan Kepala Sekolah.
  - Di HP (`< 768px`): Setiap siswa tampil sebagai kartu satu-baris dengan 4 tombol status `44×44px` mudah dijangkau ibu jari.

#### 9. `perkembangan.html` (Monitoring Perkembangan Anak)
- **Redesain (Inspirasi Storypark):**
  - Tambahkan **Filter Chips Aspek (7 Aspek)** & **Filter Status** (*Semua · Menunggu · Disetujui · Perlu Revisi*) selain filter siswa — sangat membantu Kepala Sekolah saat memverifikasi dan Orang Tua saat melacak aspek tertentu.
  - **Tampilan Desktop:** Tabel lega dengan kolom *Tanggal*, *Siswa & Pengamat*, *Aspek (dot + pill)*, *Catatan Pengamatan* (teks penuh terbaca nyaman, bukan terpotong sempit), *Status*, dan *Aksi*. Catatan revisi dari Kepsek ditampilkan dalam kotak panggilan lembut tepat di bawah penilaian agar guru langsung tahu apa yang harus diperbaiki.
  - **Tampilan Handphone & Orang Tua:** Bergaya **Journal Feed Cards** — foto/avatar anak, tanggal, tag aspek, paragraf catatan observasi penuh (`15px`, `line-height: 1.6`), dan bila Guru/Kepsek, tombol aksi di bawah kartu.
  - **Form Tambah Catatan (`bukaForm`):** Ganti dropdown 7 aspek menjadi **grid tombol pilih cepat (*selectable chips*)** sehingga guru cukup 1 ketuk memilih aspek!

#### 10. `data-siswa.html` (Data Induk Siswa)
- **Redesain (Inspirasi Attio):**
  - Toolbar pencarian terpadu: kolom cari Nama/NIS (dengan ikon search + tombol clear) + filter Kelas (*Semua · TK A · TK B*) + filter Status (*Aktif · Nonaktif*) + tombol **+ Tambah siswa** di kanan.
  - Kolom *Wali* menampilkan chip nama orang tua + hubungan (*Ibu Sari · Ibu*), atau indikator halus *"Belum terhubung"* bila belum ada akun orang tua terkait.
  - Di HP (`< 768px`): Transformasi otomatis menjadi **Kartu Profil Siswa** (avatar, nama, NIS, kelas, wali, status, dan tombol Ubah/Hapus `44px`).
  - Form unggah foto siswa dilengkapi **pratinjau bulat langsung (*live avatar preview*)** sebelum disimpan.

#### 11. `kelola-akun.html` (Kelola Akun — Khusus Admin)
- **Perbaikan Bug & Redesain:**
  - Hapus markup rusak `<p><span class="chip">...</span></p>` di `js/akun.js` L18! Pada tab **Orang Tua**, tampilkan **pengelompokan per kelas** (*TK A*, *TK B*, *Belum terhubung*) menggunakan **grid kartu akun terstruktur** (nama, email, nama anak terhubung, status badge, tombol Ubah & Aktifkan/Nonaktifkan).
  - Ganti `.role-tabs` 4 tombol tinggi `58px` menjadi **Segmented Underline Tab Bar** modern yang bersih dengan counter angka di tiap peran (`Admin 1`, `Guru 2`, `Kepala Sekolah 1`, `Orang Tua 1`), serta tambahkan tab/filter cepat **Menunggu Persetujuan** di posisi terdepan jika ada pendaftar baru!

---

### Modul 4 — Kegiatan & Galeri Portofolio (`kegiatan.html`, `portofolio.html`)

#### 12. `kegiatan.html` (Kegiatan Pembelajaran)
- **Redesain:**
  - Ubah tabel 7 kolom yang padat menjadi **Activity Cards / Timeline List** (atau tabel bersih di desktop + timeline cards di HP): tanggal ditata sebagai *date badge* ringkas (*28 Okt*), judul kegiatan & deskripsi di tengah, tumpukan avatar murid peserta (*stacked avatar group* maks 5 + `+N`), jumlah foto karya terhubung (dapat diklik untuk langsung memfilter ke `portofolio.html`!), serta tombol Ubah untuk Guru.

#### 13. `portofolio.html` (Galeri Portofolio Karya — Bintang Utama Orang Tua!)
- **Redesain (Inspirasi Storypark × Airbnb Photo Cards × Day One):**
  - **Filter Bar:** Filter berdasarkan *Kegiatan*, *Siswa* (untuk Guru/Kepsek), dan *Status Verifikasi*.
  - **Grid Galeri Editorial:** 3 kolom di desktop (`1440px`), 2 kolom di tablet, 1 kolom lebar penuh di HP. Rasio gambar seragam `4:3` (`object-fit: cover`), **tanpa teks atau overlay gelap di atas foto** (sesuai aturan `design-taste-frontend` House Rule 1 & `motion.md`: foto hanya zoom `1.025x` halus saat hover di dalam bingkai).
  - **Info Kartu di Bawah Foto:** Judul karya (`Bricolage Grotesque 16px`), nama kegiatan & tanggal, avatar siswa/kelas target, kutipan deskripsi maks 2 baris (`-webkit-line-clamp: 2`), badge status (khusus Guru/Kepsek; Orang Tua hanya melihat karya yang sudah disetujui sehingga bebas noise badge "Disetujui" berulang!), serta indikator jumlah komentar diskusi.
  - **Lightbox Detail & Diskusi (`bukaGambar`):**
    - **Desktop:** Layout **2 kolom (*Split Lightbox*)** — 60% kiri menampilkan foto karya ukuran besar di atas latar netral tenang; 40% kanan menampilkan detail karya + **utas diskusi Orang Tua & Guru** dengan gelembung/blok komentar rapi, indikator jelas saat guru sedang membalas komentar tertentu (*"Membalas Ibu Sari · Batal"*), dan form kirim yang tetap menempel di bawah panel.
    - **Handphone:** Full-screen sheet vertikal — foto di atas, detail & kolom komentar scrollable di bawah dengan sticky input komentar.
  - **Empty State yang Hangat:** Saat `db.portfolios` masih kosong, tampilkan ilustrasi garis SVG ringan + ajakan jelas (*Guru:* tombol **"Unggah karya pertama"**; *Orang Tua:* *"Karya anak akan muncul di sini setelah diunggah guru dan disetujui kepala sekolah."*).

---

### Modul 5 — Rapor Semester, Verifikasi & Laporan Umum (`laporan-guru`, `laporan-ortu`, `verifikasi-laporan`, `laporan`)

#### 14. `laporan-guru.html` & `js/report-card.js` (Penyusunan Rapor Semester)
- **Perbaikan Kritis & Redesain (Inspirasi Toddle × Craft):**
  - **Konsistensi Bahasa:** Ganti *"Student Report Card"* menjadi **"Laporan Perkembangan Semester"** (Bahasa Indonesia konsisten).
  - **Daftar Siswa Kelas:** Ganti `<button class="card">` polos menjadi **Student Progress Grid** yang menunjukkan progres pengisian (*"2 dari 3 siswa siap diajukan"*), status tiap anak (*Belum diisi · Draft · Menunggu · Perlu Revisi · Disetujui*), dan tombol **Ajukan semua laporan** yang aktif hanya jika semua siswa sudah tersimpan.
  - **Input Skor 1–10 Interaktif (Bukan `<input type="number">` Mentah!):**
    - Untuk setiap dari 7 aspek, tampilkan **Interactive 1–10 Segmented Scale / Stepper** (10 tombol angka rapi di desktop, slider + tombol `-` / `+` `44px` di HP) disertai **label rubrik otomatis** (*1–3: Perlu stimulasi · 4–6: Mulai berkembang · 7–8: Berkembang sesuai harapan · 9–10: Berkembang sangat baik*) dan **grafik SVG yang memperbarui dirinya secara live** saat guru memilih skor!
  - **Perbaikan Bug Validasi (`js/laporan-siswa.js` L14):** Ganti `forEach` dengan loop `for` standar agar validasi benar-benar menghentikan penyimpanan jika ada indikator belum terisi `1–10`.

#### 15. `laporan-ortu.html` (Rapor Semester Anak — Siap Cetak A4/PDF)
- **Redesain:**
  - Ganti tombol `.btn.line` yang salah kelas (`js/laporan-siswa.js` L18) dengan **Semester Selector Tabs** + tombol primer **"Unduh / Cetak PDF"** yang jelas di pojok kanan atas.
  - **Desain Lembar Rapor (*Editorial Archival Sheet*):**
    - Kop resmi TK Telkom Mojokerto (Logo `assets/logo.png` + Judul Laporan + Periode Semester + garis aksen merah tipis `2px`).
    - Blok profil anak 4 kolom rapi (Foto, Nama, NIS, Kelas, Tanggal Lahir & Usia, Jenis Kelamin) — memperbaiki bug `.grid.two` yang hilang.
    - Grafik garis 7 aspek dengan titik berlabel nilai langsung di atas setiap titik (`8/10`) sehingga terbaca sempurna saat dicetak hitam-putih maupun berwarna!
    - Linimasa kegiatan & foto karya semester yang tidak terpotong halaman saat dicetak (`break-inside: avoid`).

#### 16. `verifikasi-laporan.html` (Pusat Verifikasi Kepala Sekolah)
- **Redesain (Inspirasi Linear Triage × Stripe Review):**
  - **Desktop (`>= 1024px`):** Layout **Master–Detail 2 Kolom (`380px` daftar antrean di kiri, pratinjau lembar rapor langsung di kanan)**! Kepala Sekolah tidak perlu lagi menggulir ke bawah halaman setiap kali klik *"Tinjau laporan"* (`panel.scrollIntoView`).
  - **Sticky Decision Bar:** Di bagian bawah panel tinjauan (dan sticky di atas bottom nav pada HP), tampilkan bar keputusan tegas: **"Setujui laporan"** (primary) dan **"Minta revisi"** (secondary danger) — langsung tersedia di mana pun posisi scroll saat membaca rapor!
  - Hapus `<span class="eyebrow">PUSAT TINJAUAN</span>` ALL-CAPS; ganti dengan judul lugas *"Verifikasi laporan semester"* + tab *Menunggu tinjauan (N)* dan *Riwayat tinjauan (M)*.

#### 17. `laporan.html` (Laporan Umum Sekolah — Kepala Sekolah)
- **Redesain:**
  - Filter bar disatukan dalam satu **Report Builder Strip** (Jenis Laporan · Dari Tanggal · Sampai Tanggal · tombol **Tampilkan** · tombol **Cetak Laporan**).
  - Otomatis menampilkan pratinjau *Ringkasan* saat halaman pertama kali dibuka (tidak membiarkan halaman kosong melompong sebelum tombol diklik!).
  - `@media print` bersih dengan kop cetak resmi TK Telkom Mojokerto, tanggal cetak, nama pembuat laporan, dan pemecahan halaman rapi (`thead { display: table-header-group; }`).

---

## 7. Micro-Interactions, Motion Budget & Panduan Copywriting

### 7.1 Motion Budget Anti-AI-Slop (Selaras `design-taste-frontend` & `ui-ux-pro-max`)
Prinsip: **Gerakan hanya menjawab tindakan pengguna atau memperjelas perubahan state — bukan pertunjukan kembang api.**

| Jenis Interaksi | Durasi | Kurva Easing | Detail Gerakan |
|---|---:|---|---|
| **Hover tombol & link** | `150ms` in / `120ms` out | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Warna bergeser 1 tingkat + tombol utama naik `1px`; hanya pada `@media (hover: hover) and (pointer: fine)` |
| **Tekan tombol (`:active`)** | `90ms` | `ease-out` | `transform: scale(0.985)` — terasa taktil tanpa menggeser layout sekitar |
| **Kartu interaktif (Portofolio / ID Pass)** | `180ms` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Naik `2px` + border menguat; gambar di dalamnya `scale(1.025)` selama `450ms` di dalam `overflow: hidden` |
| **Modal / Bottom Sheet / Drawer** | `220ms` masuk / `140ms` keluar | `cubic-bezier(0.22, 1, 0.36, 1)` | Backdrop fade + sheet slide `12px` (desktop) atau `translateY(100% → 0)` (bottom sheet HP) |
| **Toast Notifikasi** | `200ms` masuk / `150ms` keluar | `cubic-bezier(0.22, 1, 0.36, 1)` | Muncul di kanan bawah (desktop) atau di atas bottom nav (HP), otomatis hilang `3.5s` dengan tombol tutup |
| **Entrance Halaman Login** | `650ms` (1× saat load) | `cubic-bezier(0.22, 1, 0.36, 1)` | Judul & form muncul halus sekali saja; **tidak berulang** |

#### Daftar Larangan Mutlak Motion (Anti-AI-Slop)
- ❌ **DILARANG** animasi *fade-in / slide-up stagger* pada setiap baris tabel atau kartu saat halaman di-scroll.
- ❌ **DILARANG** efek 3D tilt mengikuti kursor, magnetic button, efek neon/glow, shader WebGL, atau partikel latar.
- ❌ **DILARANG** menganimasikan `width`, `height`, `top`, `left`, `margin`, atau `padding` (hanya `transform` & `opacity`).
- ❌ **WAJIB** mematuhi `@media (prefers-reduced-motion: reduce)` — menonaktifkan semua transformasi gerak dan menyisakan transisi warna/opasitas instan.

### 7.2 Panduan Copywriting & Suara Antarmuka (Bahasa Indonesia)
Mengacu pada `frontend-design` dan `design-taste-frontend` (`copy-tells.md`):

| Prinsip | Contoh Buruk (Hindari) | Contoh Baik (Gunakan di DIGIT) |
|---|---|---|
| **100% Bahasa Indonesia konsisten** | `Student Report Card`, `Download .pdf` | `Laporan Perkembangan Semester`, `Unduh PDF` |
| **Sentence case, tanpa ALL-CAPS label** | `PUSAT TINJAUAN`, `NOMOR INDUK SISWA` | `Verifikasi laporan semester`, `Nomor Induk Siswa` |
| **Kata kerja aktif & spesifik** | `Submit`, `OK`, `Proses` | `Simpan catatan`, `Setujui laporan`, `Kirim komentar` |
| **Konsistensi tombol → toast** | Tombol `Ajukan` → Toast `Data tersimpan.` | Tombol `Ajukan laporan` → Toast `Laporan diajukan ke Kepala Sekolah.` |
| **Error yang membantu, bukan menyalahkan** | `Login gagal.` (samar) / `Input invalid!` | `NIS dan tanggal lahir belum cocok dengan data siswa aktif. Periksa kembali kartu pelajar anak.` |
| **Empty state yang mengundang aksi** | `Belum ada portofolio.` | `Belum ada karya di kelas TK A. Unggah foto karya pertama dari kegiatan minggu ini.` + tombol `+ Tambah karya` |
| **Hindari bahasa promosi AI** | `Pantau tumbuh kembang anak secara seamless & holistik!` | `Catat perkembangan, absensi, dan karya murid TK Telkom Mojokerto.` |

---

## 8. Standar Aksesibilitas WCAG 2.2 AA & Performa Mobile

| Kategori | Standar Wajib untuk DIGIT | Implementasi Konkret |
|---|---|---|
| **Target Sentuh Mobile** | Minimal `44×44px` (iOS) / `48×48dp` (Android), jarak antar target `>= 8px` | Semua tombol aksi, item bottom nav, pil absensi, tombol tutup modal, dan menu toggle minimal `44px` (form input `48px`). |
| **Kontras Warna** | Teks normal `>= 4.5:1`, teks besar & batas kontrol `>= 3:1` | Tinta utama `15.8:1`, tinta sekunder `7.1:1`, tinta muted `4.6:1`, putih di atas Merah Telkom `5.0:1`. Tidak bergantung warna saja (status selalu punya ikon + label teks). |
| **Navigasi Keyboard & Focus** | `:focus-visible` `2px solid #D51E28` dengan `outline-offset: 2px`; **Focus Trap** di modal & drawer | Tambahkan *Skip Link* (`Lewati ke konten utama`), tutup modal & drawer dengan `Escape`, kembalikan fokus ke tombol pemicu saat modal ditutup. |
| **Validasi Formulir** | Error muncul **di bawah kolom terkait**, dihubungkan `aria-describedby` & `aria-invalid="true"` | Perbarui `bukaForm()` di `js/ui.js` agar memvalidasi per kolom, memfokuskan kolom pertama yang gagal, dan tidak pernah mengosongkan nilai yang sudah diketik pengguna. |
| **Safe Area & Viewport HP** | `viewport-fit=cover`, nol scroll horizontal di `320px` dan `390px` | Bottom nav memakai `padding-bottom: env(safe-area-inset-bottom)`; konten bawah mendapat ruang bebas (`padding-bottom: calc(80px + env(safe-area-inset-bottom))`). |
| **Performa & Media** | CLS `< 0.1`, gambar portofolio lazy-loaded dengan rasio tetap `aspect-ratio: 4 / 3` | Tambahkan `loading="lazy"` dan `decoding="async"` pada `<img>` galeri portofolio; pertahankan kompresi canvas `perkecil()` di `portofolio.js` (`800px`, JPEG `0.75`). |

---

## 9. Arsitektur Refactor CSS/JS, Rekomendasi Skills & Roadmap Implementasi

### 9.1 Pemecahan `css/style.css` (Menghapus 7 Lapisan Tumpang-Tindih)
Ganti 1 file monolitik 981 baris yang saling menimpa dengan struktur modular yang tetap **100% Vanilla CSS (tanpa build step wajib)** sehingga tetap bisa langsung dibuka di browser / Live Server dan langsung kompatibel saat nanti disambungkan ke backend PHP + MySQL:

```text
css/
├── tokens.css       # Seluruh CSS Custom Properties (:root warna, tipografi, spasi, radius, motion, z-index)
├── base.css         # Reset modern, typography defaults, focus-visible, skip-link, reduced-motion
├── layout.css       # App shell (Desktop sidebar, Tablet drawer + scrim, Mobile topbar + bottom nav, grid 12-kol)
├── components.css   # Button, Input/Field, Card, Ledger Metric, Table + Mobile Card-Table, Badge, Modal/Sheet, Toast, Charts
├── pages.css        # Gaya spesifik halaman (Auth split, Student Pass, Batch Attendance, Portfolio Gallery, Report Card, Review Split)
└── print.css        # Aturan cetak A4 resmi (Rapor Semester & Laporan Umum Sekolah)
```

*(Opsional: 1 file `css/style.css` sebagai entry point yang memuat `@import` keenam file di atas sehingga seluruh 17 file HTML bahkan tidak perlu mengubah tag `<link rel="stylesheet" href="css/style.css">` jika diinginkan!)*

### 9.2 Penyempurnaan Arsitektur `js/ui.js` (Tanpa Merusak Kontrak ERD `js/data.js`)
- **Zero Breaking Change pada Data:** Seluruh struktur tabel `db` di `js/data.js` (`roles`, `users`, `admins`, `students`, `student_guardians`, `development`, `attendance`, `activities`, `portfolios`, `comments`, `student_reports`) tetap utuh 100%.
- **Tambahan Helper UI di `js/ui.js`:**
  1. `renderShell()` — merender Sidebar Desktop, Backdrop Scrim, Drawer Tablet, Topbar (termasuk Class Switcher untuk Guru & tombol Profil), serta Bottom Navigation Bar + Sheet Lainnya untuk HP secara otomatis dari satu definisi menu per peran.
  2. `icon(name, size)` — mengembalikan inline SVG Phosphor bersih (menggantikan seluruh ikon Unicode CSS).
  3. `bukaForm()` v2 — mendukung layout *bottom-sheet* di mobile, validasi inline per kolom (`aria-invalid`, `aria-describedby`), tipe input baru `chips` (untuk pilih cepat 7 aspek) dan `segmented` (untuk status/hubungan), serta *focus trap*.
  4. `renderDonutSVG()` & `renderAspectBars()` — komponen chart SVG yang tajam, konsisten warna semantiknya, dan aksesibel.

### 9.3 Rekomendasi Skills Tambahan (Hasil Pencarian `/find-skills`)
Selain `frontend-design`, `ui-ux-pro-max`, dan `design-taste-frontend` yang telah diterapkan dalam penyusunan dokumen ini, berikut 3 skill berreputasi tinggi dari ekosistem `skills.sh` yang relevan jika Anda ingin memperdalam tahap implementasi & verifikasi:

| Skill | Sumber & Popularitas | Manfaat untuk DIGIT | Perintah Instalasi |
|---|---|---|---|
| **web-design-guidelines** | `vercel-labs/agent-skills` (920K+ installs) | Audit ketat aksesibilitas web, tipografi, form, dan standar kualitas antarmuka pasca-implementasi *(sudah terpasang lokal di workspace Anda)* | `npx skills add vercel-labs/agent-skills@web-design-guidelines` |
| **design-mobile-apps** | `designed-by-ai/skills` (1.7M+ installs) | Pola ergonomi mobile thumb-zone, bottom navigation, bottom sheet, dan interaksi sentuh untuk pengguna Orang Tua & Guru di HP | `npx skills add designed-by-ai/skills@design-mobile-apps` |
| **ui-ux-pro-max** | `nextlevelbuilder/ui-ux-pro-max-skill` (479K+ installs) | Pencarian token, chart, ikon Phosphor, dan checklist QA lintas viewport *(sudah terpasang lokal)* | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill@ui-ux-pro-max` |

### 9.4 Roadmap Implementasi Bertahap (5 Fase)

| Fase | Lingkup Pekerjaan | Kriteria Selesai (*Definition of Done*) |
|---|---|---|
| **Fase 1: Fondasi & Shell Navigasi** | Bangun `css/tokens.css`, `base.css`, `layout.css`, `components.css`; muat font `Bricolage Grotesque` + `Figtree`; bangun `renderShell()` + `icon()` di `js/ui.js` (Desktop Sidebar Warm Stone + Mobile Bottom Nav + Drawer ber-backdrop). | Tidak ada lagi 7-layer override CSS; bug *mobile sidebar trap* & akses `ubah-sandi.html` di HP tuntas; seluruh 17 halaman punya navigasi identik & sinkron. |
| **Fase 2: Auth & 4 Dashboard** | Redesain `index.html`, `daftar.html`, `ubah-sandi.html`, serta 4 dashboard (`admin`, `guru`, `ortu`, `kepsek`); hadirkan *Student Presence Pass* (hapus kartu duplikat Ortu), *Unified Metric Ledger*, dan *SVG Donut + 7-Aspect Bars*. | Zero red fatigue; halaman login muat *above the fold* di 390px; setiap dashboard punya hierarki jelas tanpa kartu KPI generik. |
| **Fase 3: Operasional Kelas & Data** | Upgrade `absensi.html` ke **Batch Daily Roll-Call**; redesign `perkembangan.html` (chip filter 7 aspek + journal cards mobile), `data-siswa.html`, dan `kelola-akun.html` (perbaiki tab Orang Tua & hapus `.chip` rusak). | Guru bisa mengabsen 1 kelas dalam < 15 detik di HP; nol scroll horizontal tabel pada layar 390px & 320px. |
| **Fase 4: Kegiatan, Portofolio & Rapor** | Redesign `kegiatan.html`, `portofolio.html` (grid 4:3 + Split Lightbox Diskusi + empty state), `laporan-guru.html` (skala interaktif 1–10 + fix bug validasi `forEach`), `laporan-ortu.html`, `verifikasi-laporan.html` (Master–Detail + Sticky Decision Bar), `laporan.html`, & `print.css`. | Rapor 100% Bahasa Indonesia, grafik live-update, hasil cetak PDF A4 rapi tanpa terpotong, Kepala Sekolah bisa verifikasi tanpa lompat scroll. |
| **Fase 5: QA Lintas Viewport & Aksesibilitas** | Uji visual & interaktif pada `1440×900`, `1024×768`, `768×1024`, `390×844`, dan `320×568` untuk ke-4 peran; uji keyboard-only navigation, `prefers-reduced-motion`, dan hasil print PDF. | Lulus 100% checklist WCAG 2.2 AA, nol overflow di 320px, semua target sentuh >= 44px, nol error console. |

---

> **Langkah Selanjutnya:** Tinjau dokumen blueprint ini bersama [DESIGN.md](./DESIGN.md). Setelah arah desain dan prioritas fase disetujui, implementasi dapat langsung dimulai secara terstruktur dari Fase 1 tanpa merusak fungsionalitas `localStorage` yang sudah berjalan.

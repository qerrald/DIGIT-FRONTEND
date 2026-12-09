# 02 — Revisi DFD Level 0, Level 1, dan Level 2 (DIGIT — Gaya Referensi `CONTOH`)

> **Cara Impor ke draw.io:** **Arrange → Insert → Advanced → Mermaid...** → tempel satu blok kode `mermaid` per tab/halaman di draw.io.
>
> **Penyesuaian Gaya & Aturan dari `CONTOH` (`PSPEC_UMKM_Assistant_Revisi.docx` — Gambar 1 s.d. 9):**
> - **Tema warna monokrom akademik:** latar putih `#FFFFFF`, kotak entitas putih `#FFFFFF` border `#000000`, lingkaran proses putih `#FFFFFF` border `#000000`, data store putih `#FFFFFF` border `#000000`, panah & teks hitam `#000000`.
> - **Arah & penempatan elemen (`LR`):** Entitas Eksternal berada di sisi kiri/kanan luar, Proses lingkaran di antara Entitas dan Data Store, Data Store berada di tengah (atau sisi jalur data).
> - **Aturan ketat DFD sesuai `CONTOH`:**
>   1. **Panah satu arah terpisah** untuk aliran input dan aliran output (tidak memakai panah dua arah `<-->`).
>   2. **Antar proses tidak terhubung langsung** — pertukaran data antar proses selalu melewati Data Store (`D1–D7` / `FileStorage`) atau kembali ke Entitas.
>   3. **Kotak `Catatan` / `Catatan revisi`** disertakan di bagian bawah tiap diagram.

---

## 1. DFD Level 0 — Diagram Konteks DIGIT

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart LR
    classDef entity fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef proc fill:#FFFFFF,stroke:#000000,stroke-width:2px,color:#000000

    Admin["Admin Sekolah"]:::entity
    Guru["Guru Kelas"]:::entity
    Ortu["Orang Tua / Wali"]:::entity
    Kepsek["Kepala Sekolah"]:::entity

    Sys(("0<br/>Sistem DIGIT<br/>TK Telkom Mojokerto")):::proc

    Admin -->|"Data Login, Data Akun & Peran,<br/>Persetujuan/Unlock Akun, Data Siswa"| Sys
    Sys -->|"Status Login & Hak Akses, Daftar Akun,<br/>Status Pendaftar, Informasi Data Siswa"| Admin

    Guru -->|"Data Login/Registrasi, Kelas Aktif, Data Siswa Kelas,<br/>Data Perkembangan, Data Absensi (Satuan/Batch),<br/>Data Kegiatan, Karya Portofolio, Pesan Diskusi, Draft Rapor"| Sys
    Sys -->|"Status Login & Hak Akses, Data Siswa Kelas,<br/>Status Verifikasi & Catatan Revisi, Utas Diskusi,<br/>Konfirmasi Pengajuan Rapor"| Guru

    Ortu -->|"Data Registrasi (NIS, Tgl Lahir & Hubungan),<br/>Data Login (Username/Email & Sandi),<br/>Pesan Diskusi Portofolio"| Sys
    Sys -->|"Status Login & Hak Akses, Riwayat & Rekap Absensi,<br/>Perkembangan Disetujui, Portofolio Disetujui & Diskusi,<br/>Rapor Semester Disetujui (PDF)"| Ortu

    Kepsek -->|"Data Login/Registrasi, Keputusan Verifikasi<br/>(Setujui/Revisi + Catatan), Permintaan & Filter<br/>Periode Laporan Umum"| Sys
    Sys -->|"Status Login & Hak Akses, Antrean Verifikasi<br/>(Perkembangan, Portofolio, Rapor), Data Sekolah,<br/>Pratinjau & Cetak Laporan Umum"| Kepsek
```

---

## 2. DFD Level 1 — 7 Proses Utama & 7 Data Store (`D1–D7`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart LR
    classDef entity fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef proc fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef store fill:#FFFFFF,stroke:#000000,stroke-width:1.6px,color:#000000
    classDef note fill:#FFFFFF,stroke:#000000,stroke-width:1.4px,color:#000000,text-align:left

    Admin["Admin Sekolah"]:::entity
    Guru["Guru Kelas"]:::entity
    Kepsek["Kepala Sekolah"]:::entity
    Ortu["Orang Tua / Wali"]:::entity

    P1(("1.0<br/>Pengelolaan Akun<br/>& Hak Akses")):::proc
    P2(("2.0<br/>Pengelolaan<br/>Data Siswa")):::proc
    P3(("3.0<br/>Pengelolaan<br/>Perkembangan Anak")):::proc
    P4(("4.0<br/>Pengelolaan<br/>Absensi")):::proc
    P5(("5.0<br/>Pengelolaan Kegiatan,<br/>Portofolio & Diskusi")):::proc
    P6(("6.0<br/>Pelaporan Umum<br/>Sekolah")):::proc
    P7(("7.0<br/>Pengelolaan & Verifikasi<br/>Rapor Semester")):::proc

    D1[("D1. Data Pengguna & Hak Akses")]:::store
    D2[("D2. Data Siswa & Wali")]:::store
    D3[("D3. Data Perkembangan")]:::store
    D4[("D4. Data Absensi")]:::store
    D5[("D5. Data Kegiatan")]:::store
    D6[("D6. Data Portofolio & Diskusi")]:::store
    D7[("D7. Data Rapor Semester")]:::store

    %% Proses 1.0
    Admin -->|"Data Login, Akun & Persetujuan/Unlock"| P1
    P1 -->|"Status Login & Daftar Akun"| Admin
    Guru -->|"Data Login, Daftar, Sandi & Kelas Aktif"| P1
    P1 -->|"Status Login & Hak Akses"| Guru
    Ortu -->|"Data Registrasi (NIS/Tgl Lahir) & Login"| P1
    P1 -->|"Status Pendaftaran & Hak Akses"| Ortu
    Kepsek -->|"Data Login, Daftar & Ubah Sandi"| P1
    P1 -->|"Status Login & Hak Akses"| Kepsek
    P1 -->|"Simpan/Update User, Status & Lockout"| D1
    D1 -->|"Data Akun, Peran & Status"| P1
    P1 -->|"Simpan Relasi Wali"| D2
    D2 -->|"Validasi NIS & Tgl Lahir Aktif"| P1

    %% Proses 2.0
    Admin -->|"Tambah/Ubah/Hapus Semua Siswa"| P2
    P2 -->|"Informasi Siswa & Wali"| Admin
    Guru -->|"Kelola Siswa Kelas Aktif"| P2
    P2 -->|"Daftar Siswa Kelas"| Guru
    P2 -->|"Profil Anak"| Ortu
    P2 -->|"Data Siswa"| Kepsek
    P2 -->|"Simpan/Ubah/Hapus Siswa"| D2
    D2 -->|"Data Siswa & Wali"| P2
    D3 -->|"Cek Relasi Perkembangan"| P2
    D4 -->|"Cek Relasi Absensi"| P2
    D6 -->|"Cek Relasi Portofolio"| P2
    D7 -->|"Cek Relasi Rapor"| P2

    %% Proses 3.0
    Guru -->|"Input & Ubah Perkembangan"| P3
    P3 -->|"Status Verifikasi & Revisi"| Guru
    Kepsek -->|"Keputusan Verifikasi Perkembangan"| P3
    P3 -->|"Antrean Perkembangan PENDING"| Kepsek
    P3 -->|"Perkembangan Disetujui (APPROVED)"| Ortu
    P3 -->|"Simpan/Update Status Perkembangan"| D3
    D3 -->|"Data Perkembangan"| P3
    D2 -->|"Validasi Siswa & Wali"| P3

    %% Proses 4.0
    Guru -->|"Absensi Satuan, Batch & Ubah"| P4
    P4 -->|"Konfirmasi & Rekap Kelas"| Guru
    P4 -->|"Riwayat & Rekap Absensi Anak"| Ortu
    P4 -->|"Rekap Absensi Sekolah"| Kepsek
    P4 -->|"Simpan/Upsert Absensi"| D4
    D4 -->|"Data Absensi"| P4
    D2 -->|"Siswa Aktif & Wali"| P4

    %% Proses 5.0
    Guru -->|"Data Kegiatan, Karya, Hapus & Diskusi"| P5
    P5 -->|"Status Verifikasi & Diskusi Ortu"| Guru
    Kepsek -->|"Keputusan Verifikasi Portofolio"| P5
    P5 -->|"Daftar Kegiatan & Antrean Karya"| Kepsek
    Ortu -->|"Pesan & Balasan Diskusi"| P5
    P5 -->|"Karya Disetujui (APPROVED) & Diskusi"| Ortu
    P5 -->|"Simpan/Update Kegiatan"| D5
    D5 -->|"Data Kegiatan"| P5
    P5 -->|"Simpan/Update/Hapus Karya & Komentar"| D6
    D6 -->|"Data Portofolio & Komentar"| P5
    D2 -->|"Target Siswa/Kelas & Wali"| P5

    %% Proses 6.0
    Kepsek -->|"Jenis Laporan (6 Opsi) & Periode"| P6
    P6 -->|"Pratinjau & Cetak Laporan Umum (PDF)"| Kepsek
    D2 -->|"Data Siswa"| P6
    D3 -->|"Data Perkembangan"| P6
    D4 -->|"Data Absensi"| P6
    D5 -->|"Data Kegiatan"| P6
    D6 -->|"Data Portofolio"| P6

    %% Proses 7.0
    Guru -->|"Skor 7 Aspek (1-10) & Ajukan Kelas"| P7
    P7 -->|"Status Draft & Catatan Revisi Rapor"| Guru
    Kepsek -->|"Keputusan Verifikasi Rapor"| P7
    P7 -->|"Antrean Rapor PENDING"| Kepsek
    P7 -->|"Rapor Semester APPROVED & Cetak PDF"| Ortu
    P7 -->|"Simpan Draft, Snapshot & Status Rapor"| D7
    D7 -->|"Data Rapor Semester"| P7
    D2 -->|"Snapshot Siswa & Wali"| P7
    D3 -->|"Snapshot Perkembangan Approved"| P7
    D4 -->|"Snapshot Absensi"| P7
    D5 -->|"Snapshot Kegiatan"| P7
    D6 -->|"Snapshot Portofolio Approved"| P7

    Note1["<b>Catatan revisi</b><br/>1. Data store ada 7 (D1-D7) yang dipetakan ke 11 tabel fisik MySQL (digit_tk).<br/>2. Antar proses tidak terhubung langsung; pertukaran data selalu melewati Data Store atau Entitas.<br/>3. Proses 7.0 menyusun snapshot semester dari D2-D6 dan menyimpan rapor resmi di D7.<br/>4. Verifikasi Kepala Sekolah pada 3.0, 5.0, dan 7.0 ketat hanya dari status PENDING."]:::note
```

---

## 3. DFD Level 2 — Dekomposisi Per Proses (`1.0` s.d. `7.0`)

### 3.1 DFD Level 2 — Proses `1.0` Pengelolaan Akun & Hak Akses

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart LR
    classDef entity fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef proc fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef store fill:#FFFFFF,stroke:#000000,stroke-width:1.6px,color:#000000
    classDef note fill:#FFFFFF,stroke:#000000,stroke-width:1.4px,color:#000000,text-align:left

    User["Pengguna<br/>(Admin / Guru / Ortu / Kepsek)"]:::entity
    Admin["Admin Sekolah"]:::entity
    Guru["Guru Kelas"]:::entity

    P11(("1.1<br/>Login &<br/>Lockout 15 Menit")):::proc
    P12(("1.2<br/>Validasi<br/>Hak Akses")):::proc
    P14(("1.4<br/>Registrasi<br/>Mandiri")):::proc
    P15(("1.5<br/>Ubah Kata<br/>Sandi")):::proc

    D1[("D1. Data Pengguna & Hak Akses")]:::store
    D2[("D2. Data Siswa & Wali")]:::store

    P13(("1.3<br/>Kelola Akun,<br/>Approve & Unlock")):::proc
    P16(("1.6<br/>Atur Kelas<br/>Aktif Guru")):::proc

    User -->|"Username/Email & Sandi"| P11
    P11 -->|"Status Login / Terkunci / Redirect"| User
    D1 -->|"Data Akun, Hash & Lockout"| P11
    P11 -->|"Update failed_attempts & locked_until"| D1

    User -->|"Permintaan Akses Halaman/API"| P12
    P12 -->|"Izin Akses / Redirect Wajib"| User
    D1 -->|"Data Role, Status, Sandi & Kelas"| P12

    User -->|"Form Daftar (Role 2/3/4, NIS, Tgl Lahir)"| P14
    P14 -->|"Konfirmasi Status PENDING"| User
    D1 -->|"Cek Duplikat Username/Email"| P14
    P14 -->|"Simpan User Status PENDING"| D1
    D2 -->|"Validasi NIS & Tgl Lahir Aktif"| P14
    P14 -->|"Simpan Relasi student_guardians"| D2

    User -->|"Sandi Lama, Sandi Baru & Konfirmasi"| P15
    P15 -->|"Konfirmasi Sandi Diperbarui"| User
    D1 -->|"Hash Sandi Saat Ini"| P15
    P15 -->|"Simpan Hash Baru & Reset Flag"| D1

    D1 -->|"Data Daftar Akun & Admin Aktif"| P13
    P13 -->|"Simpan/Update/Status/Unlock Akun"| D1
    P13 -->|"Sinkron Relasi Wali"| D2
    Admin -->|"Data Akun, Approve/Reject/Unlock"| P13
    P13 -->|"Daftar Akun & Konfirmasi"| Admin

    D2 -->|"Daftar Kelas Tersedia"| P16
    P16 -->|"Update teacher_class"| D1
    Guru -->|"Pilihan Kelas Aktif"| P16
    P16 -->|"Konfirmasi Kelas Aktif"| Guru

    Note1["<b>Catatan</b><br/>1. Subproses 1.1 s.d. 1.6 tidak saling terhubung langsung; pertukaran status melalui D1.<br/>2. Gagal login 3x menulis locked_until (+15 menit) di D1; Admin dapat membuka via 1.3.<br/>3. Registrasi mandiri (1.4) hanya untuk role 2/3/4 dan semua pendaftar masuk status PENDING."]:::note
```

### 3.2 DFD Level 2 — Proses `2.0` Pengelolaan Data Siswa

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart LR
    classDef entity fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef proc fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef store fill:#FFFFFF,stroke:#000000,stroke-width:1.6px,color:#000000
    classDef note fill:#FFFFFF,stroke:#000000,stroke-width:1.4px,color:#000000,text-align:left

    Staf["Admin / Guru Kelas"]:::entity
    Viewer["Admin / Guru / Kepsek / Ortu"]:::entity

    P21(("2.1<br/>Tambah Data<br/>Siswa")):::proc
    P22(("2.2<br/>Ubah Data<br/>Siswa")):::proc
    P23(("2.3<br/>Hapus Data<br/>Siswa")):::proc
    P24(("2.4<br/>Lihat & Cari<br/>Data Siswa")):::proc

    D2[("D2. Data Siswa & Wali")]:::store
    FS[("FileStorage<br/>storage/students")]:::store
    D3[("D3. Perkembangan")]:::store
    D4[("D4. Absensi")]:::store
    D6[("D6. Portofolio")]:::store
    D7[("D7. Rapor Semester")]:::store

    Staf -->|"Biodata Baru & Foto <= 500 KB"| P21
    P21 -->|"Konfirmasi Siswa Ditambahkan"| Staf
    D2 -->|"Cek NIS Unik"| P21
    P21 -->|"Insert Data Siswa"| D2
    P21 -->|"Simpan Foto UUID"| FS

    Staf -->|"Perubahan Biodata / Status / Foto"| P22
    P22 -->|"Konfirmasi Siswa Diperbarui"| Staf
    D2 -->|"Data Siswa & Cek NIS Unik"| P22
    P22 -->|"Update Data Siswa"| D2
    P22 -->|"Ganti / Hapus Foto Lama"| FS

    Staf -->|"Permintaan Hapus Siswa"| P23
    P23 -->|"Konfirmasi Hapus / Penolakan Relasi"| Staf
    D2 -->|"Data Siswa & Foto"| P23
    D3 -->|"Cek Relasi Perkembangan"| P23
    D4 -->|"Cek Relasi Absensi"| P23
    D6 -->|"Cek Relasi Portofolio"| P23
    D7 -->|"Cek Relasi Rapor Semester"| P23
    P23 -->|"Hapus Siswa & Relasi Wali"| D2
    P23 -->|"Hapus File Foto Fisik"| FS

    Viewer -->|"Filter Kelas, Status & Kata Kunci"| P24
    D2 -->|"Data Siswa & Wali Sesuai Scope"| P24
    P24 -->|"Daftar & Profil Siswa"| Viewer

    Note2["<b>Catatan</b><br/>1. Guru pada 2.1-2.3 otomatis dibatasi pada teacher_class miliknya.<br/>2. Proses 2.3 wajib memeriksa 4 Data Store (D3, D4, D6, D7) sebelum menghapus siswa."]:::note
```

### 3.3 DFD Level 2 — Proses `3.0` Pengelolaan Perkembangan Anak

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart LR
    classDef entity fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef proc fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef store fill:#FFFFFF,stroke:#000000,stroke-width:1.6px,color:#000000
    classDef note fill:#FFFFFF,stroke:#000000,stroke-width:1.4px,color:#000000,text-align:left

    Guru["Guru Kelas"]:::entity
    Kepsek["Kepala Sekolah"]:::entity
    Ortu["Orang Tua / Wali"]:::entity

    P31(("3.1<br/>Input Catatan<br/>Perkembangan")):::proc
    P32(("3.2<br/>Ubah Catatan<br/>Perkembangan")):::proc
    P33(("3.3<br/>Lihat Data<br/>Perkembangan")):::proc
    P34(("3.4<br/>Monitoring<br/>7 Aspek")):::proc
    P35(("3.5<br/>Verifikasi<br/>Perkembangan")):::proc

    D2[("D2. Data Siswa & Wali")]:::store
    D3[("D3. Data Perkembangan")]:::store

    Guru -->|"Siswa Kelas, Tanggal, Aspek & Penilaian"| P31
    P31 -->|"Konfirmasi Status PENDING"| Guru
    D2 -->|"Validasi Siswa Kelas Aktif"| P31
    P31 -->|"Insert Catatan PENDING"| D3

    Guru -->|"Perubahan Catatan / Perbaikan Revisi"| P32
    P32 -->|"Konfirmasi Reset PENDING"| Guru
    D2 -->|"Validasi Kepemilikan Kelas"| P32
    D3 -->|"Data Catatan Lama"| P32
    P32 -->|"Update Isi & Reset PENDING"| D3

    D2 -->|"Scope Anak / Kelas"| P33
    D3 -->|"Data Perkembangan Tersaring"| P33
    P33 -->|"Catatan Perkembangan Kelas"| Guru
    P33 -->|"Catatan Disetujui (APPROVED)"| Ortu
    P33 -->|"Seluruh Catatan Sekolah"| Kepsek

    D3 -->|"Agregasi 7 Aspek & 5 Terbaru"| P34
    P34 -->|"Ringkasan Monitoring"| Guru
    P34 -->|"Ringkasan Capaian Anak"| Ortu

    Kepsek -->|"Keputusan Approved / Revision + Catatan"| P35
    D3 -->|"Daftar Catatan PENDING"| P35
    P35 -->|"Update Status, verified_by & revision_note"| D3
    P35 -->|"Konfirmasi Hasil Verifikasi"| Kepsek

    Note3["<b>Catatan</b><br/>1. Setiap input (3.1) maupun edit (3.2) selalu menetapkan verification_status = PENDING.<br/>2. Verifikasi (3.5) oleh Kepala Sekolah ketat hanya berlaku pada data berstatus PENDING.<br/>3. Orang Tua pada 3.3 dan 3.4 hanya menerima data anak sendiri berstatus APPROVED."]:::note
```

### 3.4 DFD Level 2 — Proses `4.0` Pengelolaan Absensi

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart LR
    classDef entity fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef proc fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef store fill:#FFFFFF,stroke:#000000,stroke-width:1.6px,color:#000000
    classDef note fill:#FFFFFF,stroke:#000000,stroke-width:1.4px,color:#000000,text-align:left

    Guru["Guru Kelas"]:::entity
    Ortu["Orang Tua / Wali"]:::entity
    Kepsek["Kepala Sekolah"]:::entity

    P41(("4.1<br/>Input Absensi<br/>Satuan")):::proc
    P42(("4.2<br/>Batch Daily<br/>Roll-Call")):::proc
    P43(("4.3<br/>Ubah Catatan<br/>Absensi")):::proc
    P44(("4.4<br/>Lihat Riwayat<br/>& Rekap")):::proc

    D2[("D2. Data Siswa & Wali")]:::store
    D4[("D4. Data Absensi")]:::store

    Guru -->|"Siswa, Tanggal, Status & Catatan"| P41
    P41 -->|"Konfirmasi / Error Duplikat"| Guru
    D2 -->|"Validasi Siswa Kelas"| P41
    D4 -->|"Cek Duplikat (student_id, date)"| P41
    P41 -->|"Insert Absensi Baru"| D4

    Guru -->|"Tanggal & Daftar Status Siswa Aktif"| P42
    P42 -->|"Konfirmasi Batch Tersimpan"| Guru
    D2 -->|"Daftar Siswa Aktif Kelas"| P42
    P42 -->|"Upsert Massal dalam Transaksi"| D4

    Guru -->|"ID Absensi & Perubahan Status"| P43
    P43 -->|"Konfirmasi Update / Error Duplikat"| Guru
    D2 -->|"Validasi Kepemilikan Kelas"| P43
    D4 -->|"Cek Data & Duplikat Tanggal"| P43
    P43 -->|"Update Baris Absensi"| D4

    D2 -->|"Scope Kelas / Wali Anak"| P44
    D4 -->|"Riwayat Kehadiran"| P44
    P44 -->|"Rekap Absensi Kelas"| Guru
    P44 -->|"Riwayat & Grafik Kehadiran Anak"| Ortu
    P44 -->|"Rekap Absensi Sekolah"| Kepsek

    Note4["<b>Catatan</b><br/>1. Mode 4.1 menolak duplikat (student_id, attendance_date); mode 4.2 memakai Upsert massal.<br/>2. Tanggal absensi divalidasi tidak boleh melebihi tanggal hari ini."]:::note
```

### 3.5 DFD Level 2 — Proses `5.0` Pengelolaan Kegiatan, Portofolio & Diskusi

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart LR
    classDef entity fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef proc fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef store fill:#FFFFFF,stroke:#000000,stroke-width:1.6px,color:#000000
    classDef note fill:#FFFFFF,stroke:#000000,stroke-width:1.4px,color:#000000,text-align:left

    Guru["Guru Kelas"]:::entity
    Kepsek["Kepala Sekolah"]:::entity
    Ortu["Orang Tua / Wali"]:::entity

    P51(("5.1<br/>Kelola Kegiatan<br/>Pembelajaran")):::proc
    P52(("5.2<br/>Upload & Validasi<br/>Media Gambar")):::proc
    P53(("5.3<br/>Kelola Portofolio<br/>(CRUD)")):::proc
    P54(("5.4<br/>Lihat Galeri<br/>Portofolio")):::proc
    P55(("5.5<br/>Verifikasi<br/>Portofolio")):::proc
    P56(("5.6<br/>Diskusi 2 Arah<br/>Portofolio")):::proc

    D2[("D2. Siswa & Wali")]:::store
    D5[("D5. Kegiatan")]:::store
    D6[("D6. Portofolio & Komentar")]:::store
    FS[("FileStorage<br/>storage/portfolios")]:::store

    Guru -->|"Data Kegiatan Baru / Edit"| P51
    P51 -->|"Konfirmasi Kegiatan"| Guru
    P51 -->|"Simpan / Update Kegiatan"| D5
    D5 -->|"Daftar Kegiatan"| P51
    P51 -->|"Daftar Kegiatan Sekolah"| Kepsek

    Guru -->|"File Gambar JPG/PNG/WebP <= 5 MB"| P52
    P52 -->|"Simpan File UUID & Hapus Lama"| FS
    P52 -->|"Status Validasi Media"| Guru

    Guru -->|"Judul, Deskripsi, Target XOR, Hapus"| P53
    P53 -->|"Konfirmasi Status PENDING / Hapus"| Guru
    D2 -->|"Validasi Target Siswa/Kelas"| P53
    D5 -->|"Validasi activity_id"| P53
    FS -->|"Path & Metadata File"| P53
    P53 -->|"Simpan / Update / Hapus Cascade"| D6
    P53 -->|"Hapus File Fisik Saat Hapus"| FS

    D2 -->|"Scope Anak / Kelas"| P54
    D5 -->|"Info Kegiatan"| P54
    D6 -->|"Data Karya & Komentar"| P54
    P54 -->|"Galeri Karya Kelas"| Guru
    P54 -->|"Karya APPROVED Anak/Kelas"| Ortu
    P54 -->|"Semua Karya Sekolah"| Kepsek

    Kepsek -->|"Keputusan Approved / Revision + Catatan"| P55
    D6 -->|"Daftar Karya PENDING"| P55
    P55 -->|"Update Status Verifikasi"| D6
    P55 -->|"Konfirmasi Verifikasi"| Kepsek

    Guru -->|"Kirim / Balas Pesan Diskusi"| P56
    Ortu -->|"Kirim / Balas Pesan (Karya APPROVED)"| P56
    D2 -->|"Validasi Kelas / Wali"| P56
    D6 -->|"Data Karya & Root Comment"| P56
    P56 -->|"Insert Pesan Komentar"| D6
    P56 -->|"Utas Diskusi Terbaru"| Guru
    P56 -->|"Utas Diskusi Terbaru"| Ortu

    Note5["<b>Catatan</b><br/>1. 5.2 dan 5.3 tidak dihubungkan langsung; file tersimpan di FileStorage (UUID) lalu direferensikan ke D6.<br/>2. Target portofolio wajib XOR (tepat satu: 1 siswa ATAU 1 kelas).<br/>3. Hapus portofolio menghapus file fisik di FileStorage sekaligus cascade menghapus komentar di D6."]:::note
```

### 3.6 DFD Level 2 — Proses `6.0` Pelaporan Umum Sekolah

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart LR
    classDef entity fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef proc fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef store fill:#FFFFFF,stroke:#000000,stroke-width:1.6px,color:#000000
    classDef note fill:#FFFFFF,stroke:#000000,stroke-width:1.4px,color:#000000,text-align:left

    Kepsek["Kepala Sekolah"]:::entity

    P61(("6.1<br/>Pilih Jenis &<br/>Validasi Periode")):::proc
    P62(("6.2<br/>Ambil & Saring<br/>Data Sekolah")):::proc
    P63(("6.3<br/>Susun & Cetak<br/>Laporan A4")):::proc

    D2[("D2. Data Siswa")]:::store
    D3[("D3. Data Perkembangan")]:::store
    D4[("D4. Data Absensi")]:::store
    D5[("D5. Data Kegiatan")]:::store
    D6[("D6. Data Portofolio")]:::store

    Kepsek -->|"Jenis (6 Pilihan) & Periode (Dari-Sampai)"| P61
    P61 -->|"Konfirmasi Kriteria / Error Tanggal"| Kepsek

    Kepsek -->|"Permintaan Ambil Dataset"| P62
    D2 -->|"Data Siswa"| P62
    D3 -->|"Data Perkembangan"| P62
    D4 -->|"Data Absensi"| P62
    D5 -->|"Data Kegiatan"| P62
    D6 -->|"Data Portofolio"| P62
    P62 -->|"Dataset Tersaring Periode"| Kepsek

    Kepsek -->|"Permintaan Render & Cetak PDF"| P63
    D2 -->|"Ringkasan Metrik & Tabel"| P63
    D3 -->|"Tabel Perkembangan"| P63
    D4 -->|"Tabel Rekap Absensi"| P63
    D5 -->|"Tabel Kegiatan"| P63
    D6 -->|"Tabel Portofolio"| P63
    P63 -->|"Pratinjau Kop Resmi & Cetak PDF A4"| Kepsek

    Note6["<b>Catatan</b><br/>1. Modul 6.0 bersifat Read-Only khusus Kepala Sekolah (role_id = 4).<br/>2. Jenis 'summary' menampilkan 4 kartu metrik dan 5 tabel lengkap (Siswa, Perkembangan, Absensi, Kegiatan, Portofolio)."]:::note
```

### 3.7 DFD Level 2 — Proses `7.0` Pengelolaan & Verifikasi Rapor Semester

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart LR
    classDef entity fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef proc fill:#FFFFFF,stroke:#000000,stroke-width:1.8px,color:#000000
    classDef store fill:#FFFFFF,stroke:#000000,stroke-width:1.6px,color:#000000
    classDef note fill:#FFFFFF,stroke:#000000,stroke-width:1.4px,color:#000000,text-align:left

    Guru["Guru Kelas"]:::entity
    Kepsek["Kepala Sekolah"]:::entity
    Ortu["Orang Tua / Wali"]:::entity

    P71(("7.1<br/>Simpan Draft &<br/>Snapshot Rapor")):::proc
    P72(("7.2<br/>Ajukan Rapor<br/>Satu Kelas")):::proc
    P73(("7.3<br/>Verifikasi Rapor<br/>Semester")):::proc
    P74(("7.4<br/>Lihat & Cetak<br/>PDF Rapor Anak")):::proc

    D2[("D2. Siswa & Wali")]:::store
    D3[("D3. Perkembangan")]:::store
    D4[("D4. Absensi")]:::store
    D5[("D5. Kegiatan")]:::store
    D6[("D6. Portofolio")]:::store
    D7[("D7. Data Rapor Semester")]:::store

    Guru -->|"Siswa Aktif, Semester & 7 Skor (1-10)"| P71
    P71 -->|"Konfirmasi Draft Tersimpan"| Guru
    D2 -->|"Profil Siswa Aktif"| P71
    D3 -->|"Perkembangan Approved Semester"| P71
    D4 -->|"Absensi Semester"| P71
    D5 -->|"Kegiatan Semester"| P71
    D6 -->|"Portofolio Approved Semester"| P71
    D7 -->|"Cek Rapor Belum Terkunci"| P71
    P71 -->|"Upsert Draft, Scores & Snapshot"| D7

    Guru -->|"Perintah Ajukan Rapor Kelas"| P72
    P72 -->|"Konfirmasi / Daftar Siswa Belum Lengkap"| Guru
    D2 -->|"Daftar Semua Siswa Aktif Kelas"| P72
    D7 -->|"Cek Kelengkapan Draft Kelas"| P72
    P72 -->|"Update Status PENDING & Refresh Snapshot"| D7

    Kepsek -->|"Keputusan Approved / Revision + Catatan"| P73
    D7 -->|"Daftar Rapor PENDING"| P73
    P73 -->|"Update Status, verified_by & verified_at"| D7
    P73 -->|"Konfirmasi Hasil Verifikasi"| Kepsek

    Ortu -->|"Permintaan Rapor & Cetak PDF"| P74
    D2 -->|"Validasi Relasi Wali"| P74
    D7 -->|"Data Rapor Status APPROVED"| P74
    P74 -->|"Lembar Rapor Grafik 1-10 & PDF A4"| Ortu

    Note7["<b>Catatan</b><br/>1. Rentang tanggal snapshot dihitung eksplisit per semester (Ganjil Jul-Des, Genap Jan-Jun).<br/>2. Pengajuan kelas (7.2) menolak jika masih ada siswa aktif kelas yang belum memiliki draft di D7.<br/>3. Orang Tua (7.4) hanya menerima rapor anak sendiri dengan status APPROVED."]:::note
```

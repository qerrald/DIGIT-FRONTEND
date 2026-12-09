# 04 — Revisi Activity Diagram (`AD-1` s.d. `AD-7` & Gabungan) (DIGIT — Gaya Referensi `CONTOH`)

> **Cara Impor ke draw.io:** **Arrange → Insert → Advanced → Mermaid...** → tempel satu blok kode `mermaid` per diagram.
>
> **Penyesuaian Gaya dari `CONTOH` (`LAPORAN PEMODELAN UML UMKM ASSISTANT.docx` — Gambar 3 s.d. 5):**
> - **Tema warna monokrom akademik:** swimlane berbingkai hitam `#000000` dengan latar putih `#FFFFFF` dan header abu terang `#E5E5E5`, kotak aktivitas rounded putih `#FFFFFF` border `#333333`, diamond keputusan putih `#FFFFFF` border `#333333`, titik mulai bulat hitam `#000000`, titik selesai bullseye ganda `#000000`, dan Fork/Join bar hitam pekat `#000000`.
> - **Struktur swimlane standar `CONTOH`:** 3 kolom berjejer kiri → tengah → kanan (`: Aktor`, `: Sistem DIGIT (Proses X.0)`, `: Data Store (D...)` / aktor terkait).
> - **Indikator proses & guard:** setiap aksi sistem memuat nomor & nama fungsi P-SPEC (mis. `1.1 Login()`), dan setiap cabang percabangan memakai guard kurung siku (`[Valid]`, `[Tidak Valid]`).

---

## 1. `AD-1` — Registrasi Mandiri, Persetujuan Admin, dan Login (Proses `1.1`–`1.6`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'clusterBkg': '#FFFFFF', 'clusterBorder': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart TD
    classDef startNode fill:#000000,stroke:#000000,stroke-width:2px,color:#000000
    classDef endNode fill:#000000,stroke:#000000,stroke-width:3px,color:#000000
    classDef act fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000
    classDef dec fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000

    subgraph L1[": Pengguna (Ortu / Guru / Kepsek)"]
        A0((" ")):::startNode
        A1("Isi Form Registrasi Mandiri<br/>(nama, username, email, sandi,<br/>role 2/3/4, + NIS/tgl lahir jika Ortu)"):::act
        A2("Terima Notifikasi:<br/>Akun Menunggu Persetujuan Admin"):::act
        A3("Buka /login & Input<br/>Username/Email + Kata Sandi"):::act
        A4("Tampilkan Pesan Error /<br/>Akun Terkunci 15 Menit"):::act
        A5("Ubah Kata Sandi Wajib<br/>(/ubah-sandi)"):::act
        A6("Pilih Kelas Aktif Guru<br/>(/dashboard-guru)"):::act
        A7("Tampilkan Dashboard<br/>Sesuai Peran"):::act
        A8(((" "))):::endNode
    end

    subgraph L2[": Sistem DIGIT (Proses 1.0)"]
        S1("1.4 RegisterAccount()<br/>Validasi Input, Unik & NIS/Tgl Lahir"):::act
        D1{"Valid?"}:::dec
        S2("1.1 Login()<br/>Cek Lockout 15 Menit &<br/>Hash::check(password)"):::act
        D2{"Terkunci /<br/>Sandi Salah?"}:::dec
        D3{"Status =<br/>ACTIVE?"}:::dec
        S3("1.2 ValidateAccessRights()<br/>Buat Sesi & Cek Flag Wajib"):::act
        D4{"must_change_password<br/>= true?"}:::dec
        D5{"Guru & teacher_class<br/>kosong?"}:::dec
    end

    subgraph L3[": Admin Sekolah & Data Store (D1, D2)"]
        AD1("Simpan User status = PENDING (D1)<br/>+ Relasi student_guardians (D2)"):::act
        AD2("1.3 ManageAccountData()<br/>Admin Tinjau Akun PENDING"):::act
        D6{"Setujui<br/>Akun?"}:::dec
        AD3("Update status = REJECTED (D1)"):::act
        AD4("Update status = ACTIVE &<br/>Reset Lockout (D1)"):::act
        AD5("Update failed_attempts (+1)<br/>atau locked_until +15 Menit (D1)"):::act
        AD6("Reset failed_attempts = 0 (D1)"):::act
    end

    A0 --> A1 --> S1 --> D1
    D1 -->|"[Tidak Valid / Duplikat]"| A1
    D1 -->|"[Valid]"| AD1 --> A2 --> AD2 --> D6
    D6 -->|"[Tolak]"| AD3 --> A8
    D6 -->|"[Setujui]"| AD4 --> A3

    A3 --> S2 --> D2
    D2 -->|"[Gagal / Terkunci]"| AD5 --> A4 --> A3
    D2 -->|"[Kredensial Cocok]"| D3
    D3 -->|"[PENDING / INACTIVE / REJECTED]"| A4
    D3 -->|"[ACTIVE]"| AD6 --> S3 --> D4
    D4 -->|"[Ya]"| A5 --> D5
    D4 -->|"[Tidak]"| D5
    D5 -->|"[Ya]"| A6 --> A7 --> A8
    D5 -->|"[Tidak]"| A7
```

---

## 2. `AD-2` — Input Absensi Satuan & Batch Roll-Call (Guru) serta Riwayat (Orang Tua) (Proses `4.1`–`4.4`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'clusterBkg': '#FFFFFF', 'clusterBorder': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart TD
    classDef startNode fill:#000000,stroke:#000000,stroke-width:2px,color:#000000
    classDef endNode fill:#000000,stroke:#000000,stroke-width:3px,color:#000000
    classDef act fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000
    classDef dec fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000

    subgraph L1[": Guru Kelas & Orang Tua"]
        G0((" ")):::startNode
        G1("Buka /absensi & Pilih Mode<br/>(Satuan atau Batch Roll-Call)"):::act
        G2("Input Siswa/Kelas, Tanggal,<br/>Status Kehadiran & Catatan"):::act
        G3("Tampilkan Error Validasi /<br/>Duplikat Tanggal"):::act
        G4("Terima Konfirmasi Absensi Tersimpan"):::act
        O1("Orang Tua Buka /absensi &<br/>Pilih Filter Anak / Status"):::act
        O2("Tampilkan Riwayat & Grafik<br/>Kehadiran Anak"):::act
        O3(((" "))):::endNode
    end

    subgraph L2[": Sistem DIGIT (Proses 4.0)"]
        S1("Validasi Guru Aktif, Siswa Kelas,<br/>Tanggal <= Hari Ini & Status Valid"):::act
        D1{"Valid?"}:::dec
        D2{"Mode<br/>Input?"}:::dec
        S2("4.1 RecordAttendance()<br/>Cek Duplikat (student_id, date)"):::act
        D3{"Sudah<br/>Tercatat?"}:::dec
        S3("4.2 BatchSaveAttendance()<br/>Validasi Semua Siswa Aktif Kelas"):::act
        S4("4.4 ViewAttendanceHistory()<br/>Filter childIds via DigitScope"):::act
    end

    subgraph L3[": Data Store (D2 & D4)"]
        DS1("Baca Siswa Aktif Kelas (D2)<br/>& Cek Unik Tanggal (D4)"):::act
        DS2("INSERT Baris Baru ke D4 attendance"):::act
        DS3("DB::transaction updateOrCreate<br/>Massal ke D4 attendance"):::act
        DS4("Baca student_guardians (D2) &<br/>Ambil Riwayat D4 Urut Terbaru"):::act
    end

    G0 --> G1 --> G2 --> S1 --> DS1 --> D1
    D1 -->|"[Tidak Valid]"| G3 --> G2
    D1 -->|"[Valid]"| D2
    D2 -->|"[Mode Satuan]"| S2 --> D3
    D3 -->|"[Duplikat]"| G3
    D3 -->|"[Belum Ada]"| DS2 --> G4
    D2 -->|"[Mode Batch Roll-Call]"| S3 --> DS3 --> G4

    G4 --> O1 --> S4 --> DS4 --> O2 --> O3
```

---

## 3. `AD-3` — Input dan Edit Catatan Perkembangan Anak (Proses `3.1`–`3.4`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'clusterBkg': '#FFFFFF', 'clusterBorder': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart TD
    classDef startNode fill:#000000,stroke:#000000,stroke-width:2px,color:#000000
    classDef endNode fill:#000000,stroke:#000000,stroke-width:3px,color:#000000
    classDef act fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000
    classDef dec fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000

    subgraph L1[": Guru Kelas"]
        G0((" ")):::startNode
        G1("Buka /perkembangan & Pilih Siswa,<br/>Tanggal, 1 dari 7 Aspek & Penilaian"):::act
        G2("Tampilkan Pesan Error Validasi"):::act
        G3("Lihat Status: Menunggu Verifikasi"):::act
        D_Edit{"Ada Revisi /<br/>Perlu Edit?"}:::dec
        G4("Ubah Catatan Perkembangan"):::act
        G5(((" "))):::endNode
    end

    subgraph L2[": Sistem DIGIT (Proses 3.0)"]
        S1("3.1 InputDevelopment()<br/>Validasi Siswa Kelas, Tgl <= Hari Ini,<br/>7 Aspek & Penilaian Terisi"):::act
        D1{"Valid?"}:::dec
        S2("3.2 UpdateDevelopment()<br/>Validasi Kepemilikan Kelas &<br/>Reset verification_status = PENDING"):::act
    end

    subgraph L3[": Data Store (D2 & D3)"]
        DS1("Cek Siswa di teacher_class (D2)"):::act
        DS2("INSERT ke D3 development<br/>status = PENDING, verified_by = null"):::act
        DS3("UPDATE D3 development<br/>status = PENDING, revision_note = ''"):::act
    end

    G0 --> G1 --> S1 --> DS1 --> D1
    D1 -->|"[Tidak Valid]"| G2 --> G1
    D1 -->|"[Valid]"| DS2 --> G3 --> D_Edit
    D_Edit -->|"[Tidak]"| G5
    D_Edit -->|"[Ya]"| G4 --> S2 --> DS3 --> G3
```

---

## 4. `AD-4` — Kelola Kegiatan, Portofolio Karya & Diskusi 2 Arah (Proses `5.1`–`5.6`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'clusterBkg': '#FFFFFF', 'clusterBorder': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart TD
    classDef startNode fill:#000000,stroke:#000000,stroke-width:2px,color:#000000
    classDef endNode fill:#000000,stroke:#000000,stroke-width:3px,color:#000000
    classDef act fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000
    classDef dec fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000
    classDef bar fill:#000000,stroke:#000000,stroke-width:4px,color:#000000

    subgraph L1[": Guru Kelas & Orang Tua"]
        G0((" ")):::startNode
        G1("5.1 Buat / Pilih Kegiatan (/kegiatan)"):::act
        G2("Buka /portofolio: Pilih Target<br/>(1 Siswa XOR 1 Kelas), Judul,<br/>Deskripsi & Foto Karya"):::act
        G3("Tampilkan Error Target /<br/>Format File Tidak Valid"):::act
        G4("Karya Tersimpan (Status PENDING)"):::act
        D_Aksi{"Aksi<br/>Lanjutan?"}:::dec
        G5("Edit Karya / Ganti Foto (Opsional)"):::act
        G6("Hapus Karya Portofolio"):::act
        O1("Guru / Orang Tua Kirim & Balas<br/>Pesan Diskusi 2 Arah"):::act
        G7(((" "))):::endNode
    end

    subgraph L2[": Sistem DIGIT (Proses 5.0)"]
        S1("5.3 ManagePortfolio()<br/>Validasi Kegiatan & Target XOR"):::act
        D1{"Target XOR<br/>Valid?"}:::dec
        S2("5.2 ValidateMediaFile()<br/>Cek JPG/PNG/WebP & Ukuran <= 5 MB"):::act
        D2{"File<br/>Valid?"}:::dec
        Fork1[" "]:::bar
        Join1[" "]:::bar
        S3("5.6 PostPortfolioComment()<br/>Cek Hak Akses (APPROVED utk Ortu)<br/>& Resolve Root parent_id"):::act
    end

    subgraph L3[": Data Store (D5, D6 & FileStorage)"]
        DS0("Simpan / Baca Kegiatan (D5)"):::act
        DS1("Simpan File UUID di<br/>storage/app/public/portfolios/"):::act
        DS2("INSERT ke D6 portfolios<br/>verification_status = PENDING"):::act
        DS3("Update D6 + Hapus File Lama<br/>& Reset Status PENDING"):::act
        DS4("Hapus File Fisik Storage &<br/>DELETE D6 (Cascade Comments)"):::act
        DS5("INSERT Pesan ke D6 comments"):::act
    end

    G0 --> G1 --> DS0 --> G2 --> S1 --> D1
    D1 -->|"[Tidak Valid]"| G3 --> G2
    D1 -->|"[Valid]"| S2 --> D2
    D2 -->|"[Tidak Valid]"| G3
    D2 -->|"[Valid]"| Fork1
    Fork1 --> DS1 --> Join1
    Fork1 --> DS2 --> Join1
    Join1 --> G4 --> D_Aksi
    D_Aksi -->|"[Edit]"| G5 --> DS3 --> G4
    D_Aksi -->|"[Hapus]"| G6 --> DS4 --> G7
    D_Aksi -->|"[Diskusi]"| O1 --> S3 --> DS5 --> G7
    D_Aksi -->|"[Selesai]"| G7
```

---

## 5. `AD-5` — Verifikasi Kepala Sekolah & Tampilan Orang Tua (Proses `3.5`, `5.5`, `7.3`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'clusterBkg': '#FFFFFF', 'clusterBorder': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart TD
    classDef startNode fill:#000000,stroke:#000000,stroke-width:2px,color:#000000
    classDef endNode fill:#000000,stroke:#000000,stroke-width:3px,color:#000000
    classDef act fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000
    classDef dec fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000

    subgraph L1[": Kepala Sekolah"]
        K0((" ")):::startNode
        K1("Buka Antrean Verifikasi<br/>(Perkembangan / Portofolio / Rapor)"):::act
        K2("Tinjau Item PENDING &<br/>Pilih Keputusan"):::act
        D_Kep{"Keputusan?"}:::dec
        K3("Isi Catatan Revisi Wajib"):::act
        K4("Tampilkan Pesan:<br/>Antrean Bersih / Error Validasi"):::act
    end

    subgraph L2[": Sistem DIGIT (Verification Controller)"]
        S1("Muat Item Berstatus PENDING<br/>dari D3, D6 & D7"):::act
        D1{"Ada Item<br/>PENDING?"}:::dec
        S2("3.5 / 5.5 / 7.3 Verify()<br/>Validasi Status Masih PENDING"):::act
        D2{"Catatan Revisi<br/>Terisi?"}:::dec
        S3("DigitScope::bootstrap()<br/>Filter Server-Side: childIds &<br/>status = APPROVED"):::act
    end

    subgraph L3[": Data Store (D3, D6, D7) & Guru / Ortu"]
        DS1("UPDATE status = APPROVED,<br/>verified_by = Kepsek, revision_note = ''"):::act
        DS2("UPDATE status = REVISION,<br/>verified_by = Kepsek, revision_note = note"):::act
        G1("Guru Melihat Catatan Revisi &<br/>Memperbaiki Data (-> PENDING)"):::act
        O1("Orang Tua Melihat Perkembangan,<br/>Portofolio & Rapor APPROVED Anak"):::act
        End1(((" "))):::endNode
    end

    K0 --> K1 --> S1 --> D1
    D1 -->|"[Kosong]"| K4 --> End1
    D1 -->|"[Ada]"| K2 --> D_Kep
    D_Kep -->|"[Setujui]"| S2 --> DS1 --> S3 --> O1 --> End1
    D_Kep -->|"[Minta Revisi]"| K3 --> D2
    D2 -->|"[Kosong]"| K4 --> K3
    D2 -->|"[Terisi]"| DS2 --> G1 --> End1
```

---

## 6. `AD-6` — Membuat, Menampilkan & Mencetak Laporan Umum Sekolah (Proses `6.1`–`6.3`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'clusterBkg': '#FFFFFF', 'clusterBorder': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart TD
    classDef startNode fill:#000000,stroke:#000000,stroke-width:2px,color:#000000
    classDef endNode fill:#000000,stroke:#000000,stroke-width:3px,color:#000000
    classDef act fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000
    classDef dec fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000

    subgraph L1[": Kepala Sekolah"]
        K0((" ")):::startNode
        K1("Buka /laporan & Pilih Jenis<br/>(6 Opsi) + Rentang Tanggal"):::act
        K2("Tampilkan Pesan Error:<br/>Tanggal Awal > Tanggal Akhir"):::act
        K3("Lihat Pratinjau Kop Resmi<br/>TK Telkom Mojokerto"):::act
        D_Cetak{"Cetak / Simpan<br/>PDF A4?"}:::dec
        K4("Jalankan window.print()"):::act
        K5(((" "))):::endNode
    end

    subgraph L2[": Sistem DIGIT (Proses 6.0)"]
        S1("6.1 ValidateReportCriteria()<br/>Cek Kepsek Aktif & dari <= sampai"):::act
        D1{"Periode<br/>Valid?"}:::dec
        D2{"Jenis =<br/>summary?"}:::dec
        S2("6.3 RenderSummaryReport()<br/>4 Kartu Metrik + 5 Tabel Lengkap"):::act
        S3("6.3 RenderSingleReport()<br/>Tabel Kategori Terpilih"):::act
    end

    subgraph L3[": Data Store (D2 - D6)"]
        DS1("6.2 RetrieveData()<br/>Ambil & Saring D2 Siswa, D3 Dev,<br/>D4 Absensi, D5 Kegiatan, D6 Porto"):::act
    end

    K0 --> K1 --> S1 --> D1
    D1 -->|"[Tidak Valid]"| K2 --> K1
    D1 -->|"[Valid]"| DS1 --> D2
    D2 -->|"[Ya]"| S2 --> K3
    D2 -->|"[Tidak]"| S3 --> K3
    K3 --> D_Cetak
    D_Cetak -->|"[Ya]"| K4 --> K5
    D_Cetak -->|"[Tidak]"| K5
```

---

## 7. `AD-7` — Penyusunan, Pengajuan Kelas & Cetak PDF Rapor Semester (Proses `7.1`–`7.4`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'clusterBkg': '#FFFFFF', 'clusterBorder': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart TD
    classDef startNode fill:#000000,stroke:#000000,stroke-width:2px,color:#000000
    classDef endNode fill:#000000,stroke:#000000,stroke-width:3px,color:#000000
    classDef act fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000
    classDef dec fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000

    subgraph L1[": Guru Kelas & Orang Tua"]
        G0((" ")):::startNode
        G1("Buka /laporan-kelas, Pilih Siswa<br/>Aktif & Isi Skor 1-10 (7 Aspek)"):::act
        G2("Tampilkan Error Validasi /<br/>Daftar Siswa Belum Lengkap"):::act
        G3("Klik Ajukan Semua Rapor Kelas"):::act
        O1("Orang Tua Buka /laporan-anak &<br/>Cetak PDF Rapor Semester A4"):::act
        O2(((" "))):::endNode
    end

    subgraph L2[": Sistem DIGIT (Proses 7.0)"]
        S1("7.1 SaveSemesterReportDraft()<br/>Cek Belum Terkunci & 7 Skor 1-10"):::act
        D1{"Draft<br/>Valid?"}:::dec
        S2("7.2 SubmitClassReports()<br/>Cek Semua Siswa Aktif Punya Draft"):::act
        D2{"Seluruh Kelas<br/>Lengkap?"}:::dec
        S3("7.3 VerifyReport()<br/>Verifikasi Kepala Sekolah"):::act
        D3{"Keputusan<br/>Kepsek?"}:::dec
    end

    subgraph L3[": Data Store (D2 - D7)"]
        DS1("buildSnapshot() dari D2-D6 &<br/>Upsert status = DRAFT ke D7"):::act
        DS2("DB::transaction Refresh Snapshot &<br/>Update status = PENDING di D7"):::act
        DS3("Update status = REVISION di D7"):::act
        DS4("Update status = APPROVED di D7 &<br/>7.4 Ambil Rapor Approved Ortu"):::act
    end

    G0 --> G1 --> S1 --> D1
    D1 -->|"[Tidak Valid / Terkunci]"| G2 --> G1
    D1 -->|"[Valid]"| DS1 --> G3 --> S2 --> D2
    D2 -->|"[Belum Lengkap]"| G2
    D2 -->|"[Lengkap]"| DS2 --> S3 --> D3
    D3 -->|"[Minta Revisi]"| DS3 --> G1
    D3 -->|"[Setujui]"| DS4 --> O1 --> O2
```

---

## 8. Activity Diagram Gabungan End-to-End (`AD-1` s.d. `AD-7`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'clusterBkg': '#FFFFFF', 'clusterBorder': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart TD
    classDef startNode fill:#000000,stroke:#000000,stroke-width:2px,color:#000000
    classDef endNode fill:#000000,stroke:#000000,stroke-width:3px,color:#000000
    classDef act fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000
    classDef dec fill:#FFFFFF,stroke:#333333,stroke-width:1.5px,color:#000000

    Start((" ")):::startNode --> Auth("1.0 Registrasi Mandiri (PENDING) /<br/>Login (Lockout 15 Menit & Wajib Ganti Sandi)"):::act
    Auth --> Role{"Peran Pengguna<br/>Aktif?"}:::dec

    subgraph LA[": Admin Sekolah"]
        AM1("1.3 Kelola Akun:<br/>Approve / Reject / Nonaktif / Unlock"):::act
        AM2("2.0 Kelola Siswa Semua Kelas<br/>(Hapus Wajib Cek D3, D4, D6, D7)"):::act
    end

    subgraph LG[": Guru Kelas (Kelas Aktif Terpilih)"]
        GU1("2.0 Kelola Siswa Kelas Aktif"):::act
        GU2("4.0 Input Absensi<br/>(Satuan & Batch Roll-Call)"):::act
        GU3("3.0 Input & Edit Perkembangan<br/>7 Aspek (PENDING)"):::act
        GU4("5.0 Kelola Kegiatan, Portofolio<br/>(PENDING) & Diskusi 2 Arah"):::act
        GU5("7.1-7.2 Susun Draft Skor 1-10 &<br/>Ajukan Rapor Kelas (PENDING)"):::act
    end

    subgraph LK[": Kepala Sekolah"]
        KS1("3.5, 5.5, 7.3 Verifikasi Antrean PENDING<br/>(APPROVED / REVISION + Catatan)"):::act
        KS2("6.0 Buat & Cetak Laporan Umum<br/>6 Jenis (Summary = 5 Tabel)"):::act
    end

    subgraph LO[": Orang Tua / Wali"]
        OT1("4.4 Lihat Riwayat & Rekap Absensi"):::act
        OT2("3.3, 5.4, 5.6 Lihat Perkembangan &<br/>Portofolio APPROVED + Diskusi"):::act
        OT3("7.4 Lihat & Cetak PDF<br/>Rapor Semester APPROVED"):::act
    end

    Role -->|"[Admin]"| AM1 --> AM2 --> Finish(((" "))):::endNode
    AM1 -.->|"[ACTIVE]"| Auth

    Role -->|"[Guru]"| GU1 --> GU2
    GU2 --> GU3 --> GU4 --> GU5
    GU2 -.->|"[Tampil Langsung]"| OT1
    GU3 -->|"[PENDING]"| KS1
    GU4 -->|"[PENDING]"| KS1
    GU5 -->|"[PENDING]"| KS1

    Role -->|"[Kepala Sekolah]"| KS1 --> KS2 --> Finish
    KS1 -.->|"[REVISION]"| GU3
    KS1 -.->|"[REVISION]"| GU4
    KS1 -.->|"[REVISION]"| GU5
    KS1 -.->|"[APPROVED]"| OT2
    KS1 -.->|"[APPROVED]"| OT3

    Role -->|"[Orang Tua]"| OT1 --> OT2 --> OT3 --> Finish
    OT2 -.->|"[Balas Diskusi]"| GU4
```

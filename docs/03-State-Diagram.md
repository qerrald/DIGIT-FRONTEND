# 03 — Revisi Statechart Diagram (`ST-1` s.d. `ST-5`) (DIGIT — Gaya Referensi `CONTOH`)

> **Cara Impor ke draw.io:** **Arrange → Insert → Advanced → Mermaid...** → tempel satu blok kode `mermaid` per diagram.
>
> **Penyesuaian Gaya dari `CONTOH` (`LAPORAN PEMODELAN UML UMKM ASSISTANT.docx` — Gambar 9 s.d. 11):**
> - **Tema warna monokrom akademik:** kotak state putih `#FFFFFF`, border abu gelap `#333333`, teks hitam `#000000`, titik awal & bullseye hitam `#000000`.
> - **Arah horizontal (`direction LR`):** menyamai alur kiri-ke-kanan yang rapi pada Gambar 9–11 `CONTOH`.
> - **Indikator UML standar:** tiap state menampilkan aksi `entry / Method()` atau kondisi invarian di bawah judul state; tiap transisi memakai notasi `event [guard] / action`.

---

## 1. `ST-1` — Statechart Kelas `User`: Autentikasi & Sesi Login (Proses `1.1`, `1.2`, `1.5`, `1.6`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'secondaryColor': '#FFFFFF', 'tertiaryColor': '#FFFFFF', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
stateDiagram-v2
    direction LR

    [*] --> BelumLogin

    state "Belum Login" as BelumLogin
    BelumLogin : menunggu input kredensial (failed_attempts < 3)

    state "Verifikasi Kredensial" as VerifKred
    VerifKred : entry / AuthController.login()

    state "Login Gagal" as LoginGagal
    LoginGagal : failed_attempts += 1 (HTTP 422 / 403)

    state "Akun Terkunci" as Terkunci
    Terkunci : locked_until = NOW + 15 menit (HTTP 423)

    state "Wajib Ganti Sandi" as WajibSandi
    WajibSandi : entry / redirect /ubah-sandi

    state "Pilih Kelas Guru" as PilihKelas
    PilihKelas : entry / redirect /dashboard-guru

    state "Sesi Aktif" as SesiAktif
    SesiAktif : hak_akses sesuai role_id (DigitAuthMiddleware)

    BelumLogin --> VerifKred : submit login (identifier, password)
    VerifKred --> LoginGagal : [user null / sandi salah & gagal < 3 / status != active]
    LoginGagal --> BelumLogin : / tampilkan pesan error
    VerifKred --> Terkunci : [sandi salah & failed_attempts >= 3] / set locked_until (+15 mnt)
    Terkunci --> Terkunci : login [NOW < locked_until] / tolak 423
    Terkunci --> BelumLogin : [NOW >= locked_until] ATAU Admin.unlock() / reset counter

    VerifKred --> WajibSandi : [active & Hash cocok & must_change_password = true] / reset counter
    VerifKred --> PilihKelas : [active & Guru & teacher_class kosong] / reset counter
    VerifKred --> SesiAktif : [active & Hash cocok & siap] / reset counter & buat sesi

    WajibSandi --> PilihKelas : changePassword() [Guru & teacher_class kosong]
    WajibSandi --> SesiAktif : changePassword() [must_change_password = false]
    PilihKelas --> SesiAktif : setTeacherClass() [kelas valid]

    SesiAktif --> BelumLogin : logout() / invalidate session
    WajibSandi --> BelumLogin : logout() / invalidate session
    PilihKelas --> BelumLogin : logout() / invalidate session
```

---

## 2. `ST-2` — Statechart Kelas `User`: Siklus Status Akun Pengguna (Proses `1.3`, `1.4`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'secondaryColor': '#FFFFFF', 'tertiaryColor': '#FFFFFF', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
stateDiagram-v2
    direction LR

    [*] --> PENDING : / register() mandiri [role 2, 3, 4]
    [*] --> ACTIVE : / AccountController.store() [Admin, must_change_password = true]

    state "PENDING" as PENDING
    PENDING : menunggu persetujuan Admin (login ditolak 403)

    state "ACTIVE" as ACTIVE
    ACTIVE : akun aktif penuh & dapat mengakses menu sesuai peran

    state "INACTIVE" as INACTIVE
    INACTIVE : dinonaktifkan Admin (login ditolak 403)

    state "REJECTED" as REJECTED
    REJECTED : pendaftaran ditolak Admin (login ditolak 403)

    PENDING --> ACTIVE : setStatus(active) [Admin] / reset lockout
    PENDING --> REJECTED : setStatus(rejected) [Admin & status = PENDING]

    ACTIVE --> INACTIVE : setStatus(inactive) [Admin & bukan admin aktif terakhir]
    ACTIVE --> ACTIVE : updateAccount() / resetPassword() / unlock()

    INACTIVE --> ACTIVE : setStatus(active) [Admin] / reset lockout
    REJECTED --> ACTIVE : setStatus(active) [Admin dipulihkan] / reset lockout
```

---

## 3. `ST-3` — Statechart Kelas `Development` & `Portfolio`: Status Verifikasi (Proses `3.1–3.5`, `5.3–5.5`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'secondaryColor': '#FFFFFF', 'tertiaryColor': '#FFFFFF', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
stateDiagram-v2
    direction LR

    [*] --> PENDING : / store() oleh Guru [kelas aktif]

    state "PENDING" as PENDING
    PENDING : entry / tunggu verifikasi Kepsek (tersembunyi di Ortu)

    state "APPROVED" as APPROVED
    APPROVED : entry / tampil di portal Orang Tua (verified_by terisi)

    state "REVISION" as REVISION
    REVISION : entry / dikembalikan ke Guru beserta revision_note wajib

    PENDING --> APPROVED : verify(approved) [Kepsek aktif] / revision_note = ''
    PENDING --> REVISION : verify(revision, note) [Kepsek aktif & note terisi]

    REVISION --> PENDING : update() [Guru perbaiki data] / verified_by = null
    APPROVED --> PENDING : update() [Guru edit ulang] / verified_by = null

    PENDING --> [*] : destroy() [khusus Portfolio + hapus file & cascade comments]
    REVISION --> [*] : destroy() [khusus Portfolio + hapus file & cascade comments]
    APPROVED --> [*] : destroy() [khusus Portfolio + hapus file & cascade comments]
```

---

## 4. `ST-4` — Statechart Kelas `Student`: Status Siswa (Proses `2.1–2.3`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'secondaryColor': '#FFFFFF', 'tertiaryColor': '#FFFFFF', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
stateDiagram-v2
    direction LR

    [*] --> ACTIVE : / StudentController.store() [NIS unik, tgl lahir <= hari ini]

    state "ACTIVE" as ACTIVE
    ACTIVE : terdaftar aktif pada absensi, perkembangan, portofolio & rapor

    state "INACTIVE" as INACTIVE
    INACTIVE : nonaktif (seluruh riwayat akademik tetap tersimpan aman)

    ACTIVE --> ACTIVE : update() [biodata / foto <= 500 KB, NIS unik]
    ACTIVE --> INACTIVE : update(status = inactive) [Admin / Guru kelas]
    INACTIVE --> ACTIVE : update(status = active) [Admin / Guru kelas]

    ACTIVE --> [*] : destroy() [bebas relasi di D3, D4, D6 & D7]
    INACTIVE --> [*] : destroy() [bebas relasi di D3, D4, D6 & D7]
```

---

## 5. `ST-5` — Statechart Kelas `StudentReport`: Siklus Rapor Semester (Proses `7.1–7.4`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#333333', 'lineColor': '#000000', 'secondaryColor': '#FFFFFF', 'tertiaryColor': '#FFFFFF', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
stateDiagram-v2
    direction LR

    [*] --> DRAFT : / saveDraft() [Guru, 7 skor 1-10 + buildSnapshot]

    state "DRAFT" as DRAFT
    DRAFT : tersimpan di kelas, masih dapat diubah Guru

    state "PENDING" as PENDING
    PENDING : entry / submitted_at = NOW (terkunci dari edit Guru)

    state "APPROVED" as APPROVED
    APPROVED : entry / verified_at = NOW (terkunci & tampil cetak PDF di Ortu)

    state "REVISION" as REVISION
    REVISION : entry / revision_note wajib terisi (terbuka untuk perbaikan Guru)

    DRAFT --> DRAFT : saveDraft() [perbarui skor & snapshot]
    DRAFT --> PENDING : submitClass() [semua siswa aktif kelas lengkap draft]

    PENDING --> APPROVED : verify(approved) [Kepsek aktif] / revision_note = ''
    PENDING --> REVISION : verify(revision, note) [Kepsek aktif & note terisi]

    REVISION --> DRAFT : saveDraft() [Guru perbaiki skor & snapshot]
    REVISION --> PENDING : submitClass() [Guru ajukan ulang kelas]
```

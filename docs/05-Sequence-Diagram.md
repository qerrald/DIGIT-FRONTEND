# 05 — Revisi Sequence Diagram (`SD-1` s.d. `SD-8`) (DIGIT — Gaya Referensi `CONTOH`)

> **Cara Impor ke draw.io:** **Arrange → Insert → Advanced → Mermaid...** → tempel satu blok kode `mermaid` per diagram.
>
> **Penyesuaian Gaya dari `CONTOH` (`LAPORAN PEMODELAN UML UMKM ASSISTANT.docx` — Gambar 6 s.d. 8):**
> - **Tema warna monokrom akademik:** kotak lifeline putih `#FFFFFF` border hitam `#000000`, teks hitam `#000000`, panah hitam `#000000`, activation box putih border hitam.
> - **Penamaan lifeline standar UML perkuliahan (`CONTOH`):**
>   - Aktor: `: Pengguna`, `: Admin`, `: Guru`, `: Orang Tua`, `: Kepala Sekolah`
>   - Boundary UI: `<<Boundary>>` + `: NamaUI`
>   - Controller / Service: `<<Controller - X.0>>` + `: NamaController` / `<<Service>>` + `: DigitScope`
>   - Entity / Data Store: `<<Entity - DX>>` + `: NamaEntitas`
> - **Indikator pesan & frame proses:** memakai **`autonumber`** (`1, 2, 3, ...`) untuk penomoran urut setiap pesan + bingkai **`rect`** berlabel **`sd Proses X.Y: ...`** persis seperti Gambar 6–8 pada `CONTOH`.

---

## 1. `SD-1` — Login & Lockout 15 Menit (Proses `1.1`, `1.2`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'actorBkg': '#FFFFFF', 'actorBorder': '#000000', 'actorTextColor': '#000000', 'actorLineColor': '#333333', 'signalColor': '#000000', 'signalTextColor': '#000000', 'activationBkgColor': '#FFFFFF', 'activationBorderColor': '#000000', 'labelBoxBkgColor': '#FFFFFF', 'labelBoxBorderColor': '#000000', 'labelTextColor': '#000000', 'noteBkgColor': '#FFFFFF', 'noteBorderColor': '#000000', 'noteTextColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
sequenceDiagram
    autonumber
    actor User as : Pengguna
    participant UI as <<Boundary>><br/>: LoginUI
    participant Auth as <<Controller - 1.0>><br/>: AuthController
    participant Scope as <<Service - 1.2>><br/>: DigitScope
    participant DB as <<Entity - D1>><br/>: Users

    rect rgb(248, 248, 248)
        Note right of Auth: sd Proses 1.1: Verifikasi Kredensial & Lockout 15 Menit (Login)
        User->>UI: Input username/email & password
        UI->>Auth: POST /api/auth/login(identifier, password)
        Auth->>DB: FIND user WHERE LOWER(username) OR LOWER(email)
        DB-->>Auth: user_record atau null

        alt User tidak ditemukan
            Auth-->>UI: HTTP 422 Username, email, atau kata sandi belum cocok
            UI-->>User: Tampilkan pesan error login
        else User ditemukan & NOW() < locked_until
            Auth-->>UI: HTTP 423 Akun sementara terkunci (sisa menit)
            UI-->>User: Tampilkan peringatan lockout 15 menit
        else User tidak terkunci
            opt locked_until sudah lewat
                Auth->>DB: UPDATE failed_attempts = 0, locked_until = null
            end
            Auth->>Auth: Hash::check(password, user.password_hash)
            alt Password salah
                Auth->>DB: UPDATE failed_attempts += 1 (jika >= 3 set locked_until +15 mnt)
                DB-->>Auth: updated_user
                Auth-->>UI: HTTP 422 / 423 Pesan gagal atau terkunci 15 menit
                UI-->>User: Tampilkan pesan gagal / sisa percobaan
            else Password benar & status != active
                Auth-->>UI: HTTP 403 Akun menunggu persetujuan / nonaktif / ditolak
                UI-->>User: Tampilkan status akun belum aktif
            else Password benar & status = active
                Auth->>DB: UPDATE failed_attempts = 0, locked_until = null
                DB-->>Auth: ok
                Auth->>Auth: Auth::login(user) & session()->regenerate()
                rect rgb(242, 242, 242)
                    Note right of Auth: sd Proses 1.2: Penentuan Rute & Hak Akses
                    alt must_change_password = true
                        Auth-->>UI: HTTP 200 redirect /ubah-sandi
                    else must_change_password = false
                        Auth->>Scope: homeFor(user.role_id)
                        Scope-->>Auth: home_route
                        Auth-->>UI: HTTP 200 redirect home_route
                    end
                end
                UI-->>User: Arahkan ke halaman tujuan sesuai peran
            end
        end
    end
```

---

## 2. `SD-2` — Registrasi Mandiri & Persetujuan / Unlock oleh Admin (Proses `1.3`, `1.4`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'actorBkg': '#FFFFFF', 'actorBorder': '#000000', 'actorTextColor': '#000000', 'actorLineColor': '#333333', 'signalColor': '#000000', 'signalTextColor': '#000000', 'activationBkgColor': '#FFFFFF', 'activationBorderColor': '#000000', 'labelBoxBkgColor': '#FFFFFF', 'labelBoxBorderColor': '#000000', 'labelTextColor': '#000000', 'noteBkgColor': '#FFFFFF', 'noteBorderColor': '#000000', 'noteTextColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
sequenceDiagram
    autonumber
    actor Pendaftar as : Pendaftar
    participant RegUI as <<Boundary>><br/>: RegisterUI
    participant Auth as <<Controller - 1.4>><br/>: AuthController
    participant DB_U as <<Entity - D1>><br/>: Users
    participant DB_S as <<Entity - D2>><br/>: Students & Guardians
    actor Admin as : Admin
    participant Acc as <<Controller - 1.3>><br/>: AccountController

    rect rgb(248, 248, 248)
        Note right of Auth: sd Proses 1.4: Registrasi Mandiri (Ortu / Guru / Kepsek -> PENDING)
        Pendaftar->>RegUI: Isi form registrasi (role 2/3/4, + NIS/tgl lahir jika Ortu)
        RegUI->>Auth: POST /api/auth/register(reg_data)
        Auth->>Auth: Validasi role 2/3/4, email, sandi >= 6 & konfirmasi
        Auth->>DB_U: Cek duplikat LOWER(username) OR LOWER(email)
        DB_U-->>Auth: boolean exists

        alt Duplikat ditemukan
            Auth-->>RegUI: HTTP 422 Username atau email sudah terdaftar
            RegUI-->>Pendaftar: Tampilkan pesan duplikat
        else Unik
            opt role_id = 3 (Orang Tua)
                Auth->>DB_S: FIND students WHERE student_number = nis AND birth_date = dob AND status = active
                DB_S-->>Auth: student atau null
            end
            alt role_id = 3 dan student = null
                Auth-->>RegUI: HTTP 422 NIS dan tanggal lahir belum cocok
                RegUI-->>Pendaftar: Tampilkan pesan validasi siswa
            else Valid untuk disimpan
                Auth->>DB_U: DB::transaction -> INSERT users (status = pending)
                DB_U-->>Auth: user_id baru
                opt role_id = 3
                    Auth->>DB_S: INSERT student_guardians (student_id, user_id, relationship)
                    DB_S-->>Auth: ok
                end
                Auth-->>RegUI: HTTP 201 Akun terdaftar (menunggu persetujuan Admin)
                RegUI-->>Pendaftar: Tampilkan konfirmasi status PENDING
            end
        end
    end

    rect rgb(248, 248, 248)
        Note right of Acc: sd Proses 1.3: Persetujuan & Buka Kunci oleh Admin
        Admin->>Acc: POST /api/accounts/{id}/status(status = active / rejected)
        Acc->>DB_U: FIND target user & cek guardLastAdmin
        DB_U-->>Acc: target_user
        alt Validasi aturan lolos
            Acc->>DB_U: UPDATE status (jika active: reset failed_attempts = 0, locked_until = null)
            DB_U-->>Acc: ok
            Acc-->>Admin: HTTP 200 Status akun diperbarui
        else Melanggar guard / bukan PENDING
            Acc-->>Admin: HTTP 422 Penolakan aturan bisnis
        end

        opt Admin membuka lockout 15 menit
            Admin->>Acc: POST /api/accounts/{id}/unlock
            Acc->>DB_U: UPDATE failed_attempts = 0, locked_until = null
            DB_U-->>Acc: ok
            Acc-->>Admin: HTTP 200 Kunci login dibuka
        end
    end
```

---

## 3. `SD-3` — Input Absensi (Satuan & Batch) dan Riwayat Orang Tua (Proses `4.1`–`4.4`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'actorBkg': '#FFFFFF', 'actorBorder': '#000000', 'actorTextColor': '#000000', 'actorLineColor': '#333333', 'signalColor': '#000000', 'signalTextColor': '#000000', 'activationBkgColor': '#FFFFFF', 'activationBorderColor': '#000000', 'labelBoxBkgColor': '#FFFFFF', 'labelBoxBorderColor': '#000000', 'labelTextColor': '#000000', 'noteBkgColor': '#FFFFFF', 'noteBorderColor': '#000000', 'noteTextColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
sequenceDiagram
    autonumber
    actor Guru as : Guru
    participant UI as <<Boundary>><br/>: AbsensiUI
    participant Att as <<Controller - 4.0>><br/>: AttendanceController
    participant DB_S as <<Entity - D2>><br/>: Students & Guardians
    participant DB_A as <<Entity - D4>><br/>: Attendance
    actor Ortu as : Orang Tua
    participant Scope as <<Service - 4.4>><br/>: DigitScope

    rect rgb(248, 248, 248)
        Note right of Att: sd Proses 4.1: Input Absensi Satuan (Anti-Duplikat)
        Guru->>UI: Pilih 1 siswa, tanggal, status & catatan
        UI->>Att: POST /api/attendance(student_id, date, status, notes)
        Att->>DB_S: Validasi siswa milik teacher_class
        DB_S-->>Att: student atau null
        Att->>DB_A: Cek unik (student_id, attendance_date)
        DB_A-->>Att: boolean exists
        alt Duplikat ditemukan atau tanggal > hari ini
            Att-->>UI: HTTP 422 Absensi sudah tercatat / tanggal tidak valid
            UI-->>Guru: Tampilkan pesan error
        else Valid
            Att->>DB_A: INSERT attendance
            DB_A-->>Att: attendance_id
            Att-->>UI: HTTP 201 Absensi berhasil disimpan + bootstrap
            UI-->>Guru: Perbarui tabel absensi
        end
    end

    rect rgb(248, 248, 248)
        Note right of Att: sd Proses 4.2: Batch Daily Roll-Call (Upsert Massal Kelas)
        Guru->>UI: Pilih tanggal & status seluruh siswa aktif kelas
        UI->>Att: POST /api/attendance/batch(attendance_date, items[])
        Att->>DB_S: Ambil validStudentIds kelas aktif (status = active)
        DB_S-->>Att: validStudentIds[]
        Att->>DB_A: DB::transaction -> updateOrCreate setiap siswa
        DB_A-->>Att: count tersimpan
        Att-->>UI: HTTP 200 Absensi seluruh siswa tersimpan + bootstrap
        UI-->>Guru: Tampilkan konfirmasi batch
    end

    rect rgb(248, 248, 248)
        Note right of Scope: sd Proses 4.4: Orang Tua Melihat Riwayat & Rekap Absensi Anak
        Ortu->>UI: Buka halaman /absensi
        UI->>Scope: GET /api/bootstrap (sesi Orang Tua)
        Scope->>DB_S: Ambil childIds WHERE user_id = ortu
        DB_S-->>Scope: childIds[]
        Scope->>DB_A: GET attendance WHERE student_id IN childIds ORDER BY date DESC
        DB_A-->>Scope: attendance_list
        Scope-->>UI: Payload bootstrap tersaring
        UI-->>Ortu: Tampilkan riwayat & grafik kehadiran anak
    end
```

---

## 4. `SD-4` — Upload, Edit & Hapus Portofolio Karya (Proses `5.2`, `5.3`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'actorBkg': '#FFFFFF', 'actorBorder': '#000000', 'actorTextColor': '#000000', 'actorLineColor': '#333333', 'signalColor': '#000000', 'signalTextColor': '#000000', 'activationBkgColor': '#FFFFFF', 'activationBorderColor': '#000000', 'labelBoxBkgColor': '#FFFFFF', 'labelBoxBorderColor': '#000000', 'labelTextColor': '#000000', 'noteBkgColor': '#FFFFFF', 'noteBorderColor': '#000000', 'noteTextColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
sequenceDiagram
    autonumber
    actor Guru as : Guru
    participant UI as <<Boundary>><br/>: PortofolioUI
    participant Por as <<Controller - 5.3>><br/>: PortfolioController
    participant DB_Ref as <<Entity - D2 & D5>><br/>: Students & Activities
    participant Disk as <<Storage - 5.2>><br/>: FileStorage
    participant DB_Por as <<Entity - D6>><br/>: Portfolios & Comments

    rect rgb(248, 248, 248)
        Note right of Por: sd Proses 5.2 & 5.3: Upload Karya Baru (Target XOR & Gambar <= 5 MB)
        Guru->>UI: Pilih kegiatan, target (siswa XOR kelas), judul & foto
        UI->>Por: POST /api/portfolios(formData + file)
        Por->>DB_Ref: Validasi activity_id (D5) & target XOR di teacher_class (D2)
        DB_Ref-->>Por: hasil validasi
        alt Target tidak valid atau bukan XOR
            Por-->>UI: HTTP 422 Pilih tepat satu target valid pada kelas Anda
            UI-->>Guru: Tampilkan pesan error target
        else Target valid
            Por->>Por: Validasi file mimes jpg/jpeg/png/webp & max 5120 KB (5 MB)
            alt File kosong / format atau ukuran ditolak
                Por-->>UI: HTTP 422 File gambar tidak valid
                UI-->>Guru: Tampilkan pesan error file
            else File valid
                Por->>Disk: storeAs(portfolios/UUID.ext)
                Disk-->>Por: /storage/portfolios/UUID.ext
                Por->>DB_Por: INSERT portfolios (verification_status = pending)
                DB_Por-->>Por: portfolio_id
                Por-->>UI: HTTP 201 Karya disimpan & menunggu verifikasi Kepsek
                UI-->>Guru: Tampilkan kartu karya baru (PENDING)
            end
        end
    end

    rect rgb(248, 248, 248)
        Note right of Por: sd Proses 5.3: Edit (File Opsional) & Hapus Karya Cascade
        Guru->>UI: Edit judul/deskripsi (opsional ganti foto)
        UI->>Por: POST /api/portfolios/{id}(formData)
        opt File pengganti diberikan
            Por->>Disk: Simpan file UUID baru & hapus file lama
            Disk-->>Por: new_file_path
        end
        Por->>DB_Por: UPDATE portfolios (reset verification_status = pending, verified_by = null)
        DB_Por-->>Por: ok
        Por-->>UI: HTTP 200 Perubahan disimpan & menunggu verifikasi ulang

        opt Guru menghapus karya
            Guru->>UI: Klik Hapus Karya
            UI->>Por: DELETE /api/portfolios/{id}
            Por->>Disk: deletePublicUrl(file_path)
            Por->>DB_Por: DELETE portfolio (ON DELETE CASCADE hapus comments)
            DB_Por-->>Por: ok
            Por-->>UI: HTTP 200 Karya dihapus + bootstrap
        end
    end
```

---

## 5. `SD-5` — Verifikasi oleh Kepala Sekolah (Proses `3.5`, `5.5`, `7.3`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'actorBkg': '#FFFFFF', 'actorBorder': '#000000', 'actorTextColor': '#000000', 'actorLineColor': '#333333', 'signalColor': '#000000', 'signalTextColor': '#000000', 'activationBkgColor': '#FFFFFF', 'activationBorderColor': '#000000', 'labelBoxBkgColor': '#FFFFFF', 'labelBoxBorderColor': '#000000', 'labelTextColor': '#000000', 'noteBkgColor': '#FFFFFF', 'noteBorderColor': '#000000', 'noteTextColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
sequenceDiagram
    autonumber
    actor Kepsek as : Kepala Sekolah
    participant UI as <<Boundary>><br/>: VerifikasiUI
    participant Ctrl as <<Controller - 3.5/5.5/7.3>><br/>: VerifyController
    participant DB as <<Entity - D3/D6/D7>><br/>: VerifiableRecord
    participant Scope as <<Service>><br/>: DigitScope

    rect rgb(248, 248, 248)
        Note right of Ctrl: sd Proses 3.5 / 5.5 / 7.3: Keputusan Verifikasi Kepala Sekolah (Ketat dari PENDING)
        Kepsek->>UI: Tinjau item PENDING & pilih Setujui / Minta Revisi
        UI->>Ctrl: POST /api/{resource}/{id}/verify(decision, revision_note)
        Ctrl->>DB: FIND item by ID
        DB-->>Ctrl: record atau null

        alt Item tidak ditemukan atau status != pending
            Ctrl-->>UI: HTTP 422 Data tidak ditemukan atau sudah diverifikasi
            UI-->>Kepsek: Tampilkan peringatan
        else Status = pending
            alt decision = approved
                Ctrl->>DB: UPDATE status = approved, verified_by = Kepsek, revision_note = ''
                DB-->>Ctrl: ok
                Ctrl->>Scope: bootstrap(Kepsek)
                Scope-->>Ctrl: updated_db
                Ctrl-->>UI: HTTP 200 Disetujui dan kini tampil untuk Orang Tua
                UI-->>Kepsek: Perbarui daftar antrean
            else decision = revision
                alt revision_note kosong
                    Ctrl-->>UI: HTTP 422 Catatan revisi untuk guru wajib diisi
                    UI-->>Kepsek: Tampilkan validasi catatan wajib
                else revision_note terisi
                    Ctrl->>DB: UPDATE status = revision, verified_by = Kepsek, revision_note = note
                    DB-->>Ctrl: ok
                    Ctrl->>Scope: bootstrap(Kepsek)
                    Scope-->>Ctrl: updated_db
                    Ctrl-->>UI: HTTP 200 Permintaan revisi dikirim ke Guru
                    UI-->>Kepsek: Perbarui daftar antrean
                end
            end
        end
    end
```

---

## 6. `SD-6` — Orang Tua Melihat Perkembangan & Diskusi 2 Arah Portofolio (Proses `3.3`, `5.4`, `5.6`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'actorBkg': '#FFFFFF', 'actorBorder': '#000000', 'actorTextColor': '#000000', 'actorLineColor': '#333333', 'signalColor': '#000000', 'signalTextColor': '#000000', 'activationBkgColor': '#FFFFFF', 'activationBorderColor': '#000000', 'labelBoxBkgColor': '#FFFFFF', 'labelBoxBorderColor': '#000000', 'labelTextColor': '#000000', 'noteBkgColor': '#FFFFFF', 'noteBorderColor': '#000000', 'noteTextColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
sequenceDiagram
    autonumber
    actor Ortu as : Orang Tua
    participant UI as <<Boundary>><br/>: PortalOrtuUI
    participant Scope as <<Service - 3.3 & 5.4>><br/>: DigitScope
    participant DB_Ac as <<Entity - D3 & D6>><br/>: Development & Portfolios
    participant Cmt as <<Controller - 5.6>><br/>: CommentController
    participant DB_C as <<Entity - D6>><br/>: Comments

    rect rgb(248, 248, 248)
        Note right of Scope: sd Proses 3.3 & 5.4: Ambil Data Anak Terverifikasi (Server-Side Filter)
        Ortu->>UI: Buka /perkembangan atau /portofolio
        UI->>Scope: GET /api/bootstrap (sesi Orang Tua aktif)
        Scope->>DB_Ac: GET development WHERE student_id IN childIds AND status = approved
        DB_Ac-->>Scope: approved_development[]
        Scope->>DB_Ac: GET portfolios WHERE status = approved AND (student_id IN childIds OR class_name IN childClasses)
        DB_Ac-->>Scope: approved_portfolios[]
        Scope->>DB_C: GET comments WHERE portfolio_id IN portfolioIds ORDER BY created_at
        DB_C-->>Scope: comment_threads[]
        Scope-->>UI: Payload aman khusus anak sendiri
        UI-->>Ortu: Tampilkan perkembangan, karya APPROVED & utas diskusi
    end

    rect rgb(248, 248, 248)
        Note right of Cmt: sd Proses 5.6: Kirim / Balas Pesan Diskusi 2 Arah
        Ortu->>UI: Tulis pesan / klik Balas pada karya APPROVED
        UI->>Cmt: POST /api/portfolios/{id}/comments(body, parent_id, reply_to_name)
        Cmt->>DB_Ac: Validasi karya berstatus APPROVED & milik anak/kelas
        DB_Ac-->>Cmt: portfolio
        alt Akses ditolak atau body kosong
            Cmt-->>UI: HTTP 403 / 422 Pesan penolakan
            UI-->>Ortu: Tampilkan error
        else Valid
            opt parent_id terisi
                Cmt->>DB_C: Telusuri rantai parent_id hingga root_parent_id
                DB_C-->>Cmt: root_parent_id
            end
            Cmt->>DB_C: INSERT comments(portfolio_id, user_id, root_parent_id, reply_to_name, body)
            DB_C-->>Cmt: comment_id
            Cmt-->>UI: HTTP 201 Pesan diskusi terkirim + bootstrap
            UI-->>Ortu: Tampilkan pesan baru di utas
        end
    end
```

---

## 7. `SD-7` — Membuat, Menampilkan & Mencetak Laporan Umum Sekolah (Proses `6.1`–`6.3`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'actorBkg': '#FFFFFF', 'actorBorder': '#000000', 'actorTextColor': '#000000', 'actorLineColor': '#333333', 'signalColor': '#000000', 'signalTextColor': '#000000', 'activationBkgColor': '#FFFFFF', 'activationBorderColor': '#000000', 'labelBoxBkgColor': '#FFFFFF', 'labelBoxBorderColor': '#000000', 'labelTextColor': '#000000', 'noteBkgColor': '#FFFFFF', 'noteBorderColor': '#000000', 'noteTextColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
sequenceDiagram
    autonumber
    actor Kepsek as : Kepala Sekolah
    participant UI as <<Boundary - 6.0>><br/>: LaporanUmumUI
    participant Scope as <<Service - 6.2>><br/>: DigitScope
    participant DB as <<Entity - D2..D6>><br/>: DataAkademik

    rect rgb(248, 248, 248)
        Note right of UI: sd Proses 6.1 & 6.2: Muat Dataset Sekolah & Validasi Kriteria
        Kepsek->>UI: Buka /laporan
        UI->>Scope: GET /api/bootstrap (middleware role_id = 4)
        Scope->>DB: GET students, development, attendance, activities, portfolios
        DB-->>Scope: dataset_sekolah
        Scope-->>UI: Payload bootstrap lengkap
        Kepsek->>UI: Pilih jenis laporan (6 opsi) & periode (dari, sampai)
    end

    rect rgb(248, 248, 248)
        Note right of UI: sd Proses 6.3: Susun Pratinjau & Cetak PDF A4
        alt dari > sampai
            UI-->>Kepsek: Tampilkan error: tanggal awal melebihi tanggal akhir
        else Periode valid
            UI->>UI: Saring data sesuai rentang tanggal (dari - sampai)
            alt jenis = summary
                UI->>UI: Render 4 kartu metrik + 5 tabel (Siswa, Perkembangan, Absensi, Kegiatan, Portofolio)
            else jenis tunggal
                UI->>UI: Render tabel kategori terpilih
            end
            UI-->>Kepsek: Tampilkan pratinjau kop resmi TK Telkom Mojokerto
            opt Klik Cetak / Simpan PDF
                Kepsek->>UI: window.print() -> Cetak PDF A4
            end
        end
    end
```

---

## 8. `SD-8` — Penyusunan Draft, Pengajuan Kelas & Cetak PDF Rapor Semester (Proses `7.1`–`7.4`)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'actorBkg': '#FFFFFF', 'actorBorder': '#000000', 'actorTextColor': '#000000', 'actorLineColor': '#333333', 'signalColor': '#000000', 'signalTextColor': '#000000', 'activationBkgColor': '#FFFFFF', 'activationBorderColor': '#000000', 'labelBoxBkgColor': '#FFFFFF', 'labelBoxBorderColor': '#000000', 'labelTextColor': '#000000', 'noteBkgColor': '#FFFFFF', 'noteBorderColor': '#000000', 'noteTextColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
sequenceDiagram
    autonumber
    actor Guru as : Guru
    participant UI as <<Boundary>><br/>: RaporUI
    participant Rep as <<Controller - 7.0>><br/>: StudentReportController
    participant DB_Ac as <<Entity - D2..D6>><br/>: DataAkademik
    participant DB_R as <<Entity - D7>><br/>: StudentReports
    actor Ortu as : Orang Tua
    participant Scope as <<Service - 7.4>><br/>: DigitScope

    rect rgb(248, 248, 248)
        Note right of Rep: sd Proses 7.1: Simpan Draft & Bangun Snapshot Semester
        Guru->>UI: Pilih siswa aktif & isi skor 1-10 untuk 7 aspek
        UI->>Rep: POST /api/reports/draft(student_id, semester, scores[7])
        Rep->>DB_R: Cek existing report (student_id, semester)
        DB_R-->>Rep: existing_report atau null
        alt Status = pending atau approved
            Rep-->>UI: HTTP 422 Laporan sedang ditinjau atau sudah disetujui dan terkunci
            UI-->>Guru: Tampilkan pesan rapor terkunci
        else Boleh disimpan
            Rep->>Rep: Validasi 7 skor bulat 1-10 & hitung semesterDateRange()
            Rep->>DB_Ac: buildSnapshot() dari D2, D3 approved, D4, D5, D6 approved
            DB_Ac-->>Rep: snapshot_json
            Rep->>DB_R: updateOrCreate(status = draft, scores, snapshot)
            DB_R-->>Rep: report_id
            Rep-->>UI: HTTP 200 Draft laporan tersimpan + bootstrap
            UI-->>Guru: Tampilkan status DRAFT siswa
        end
    end

    rect rgb(248, 248, 248)
        Note right of Rep: sd Proses 7.2: Ajukan Seluruh Rapor Kelas ke Kepala Sekolah
        Guru->>UI: Klik Ajukan Semua Rapor Kelas
        UI->>Rep: POST /api/reports/submit-class(semester)
        Rep->>DB_Ac: Ambil semua siswa aktif di teacher_class
        DB_Ac-->>Rep: active_students[]
        Rep->>DB_R: Cek kelengkapan draft semua siswa aktif
        DB_R-->>Rep: existing_map
        alt Ada siswa aktif belum punya draft
            Rep-->>UI: HTTP 422 Tampilkan daftar nama siswa yang belum disimpan
            UI-->>Guru: Tampilkan nama siswa belum lengkap
        else Seluruh kelas lengkap
            Rep->>DB_R: DB::transaction -> refresh snapshot & ubah draft/revision -> pending
            DB_R-->>Rep: submitted_count
            Rep-->>UI: HTTP 200 Seluruh laporan diajukan ke Kepala Sekolah
            UI-->>Guru: Perbarui status kelas menjadi PENDING
        end
    end

    rect rgb(248, 248, 248)
        Note right of Scope: sd Proses 7.4: Orang Tua Melihat & Cetak PDF Rapor APPROVED
        Ortu->>UI: Buka /laporan-anak
        UI->>Scope: GET /api/bootstrap (sesi Orang Tua)
        Scope->>DB_R: GET student_reports WHERE student_id IN childIds AND status = approved
        DB_R-->>Scope: approved_reports[]
        Scope-->>UI: Payload rapor anak APPROVED
        UI-->>Ortu: Tampilkan grafik 7 aspek (1-10), snapshot & tombol Cetak PDF A4
    end
```

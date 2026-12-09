# Daftar Akun Pengujian — DIGIT TK Telkom Mojokerto

> File ini khusus untuk catatan internal pengembangan/pengujian dan **tidak** diekspos ke folder `public/` ataupun halaman login.

## 1. Daftar 5 Akun Awal (Seeded di MySQL `digit_tk`)

Semua akun di bawah dapat login menggunakan **Username** maupun **Email** pada halaman `/login`.

| No | Peran | Nama Lengkap | Username | Email | Kata Sandi | Status Awal | Catatan |
|---:|---|---|---|---|---|---|---|
| 1 | **Admin** | Budi Santoso | `budi.santoso` | `budi.santoso@tk-telkom.local` | `admin123` | `active` | NIP `198504122010011001` — Kelola akun, unlock lockout, & data siswa |
| 2 | **Guru** | Bu Rina Wulandari | `rina.wulandari` | `rina.wulandari@tk-telkom.local` | `guru123` | `active` | Login pertama memilih kelas aktif (`TK A` / `TK B`) |
| 3 | **Orang Tua** | Ibu Sari Dewi | `sari.dewi` | `sari.dewi@tk-telkom.local` | `ortu123` | `active` | Terhubung sebagai **Ibu** dari **Aisyah Putri** (`TK A`, NIS `1001`) |
| 4 | **Kepala Sekolah** | Ibu Hj. Maria Kusuma | `maria.kusuma` | `maria.kusuma@tk-telkom.local` | `kepsek123` | `active` | Verifikasi perkembangan, portofolio, rapor, & laporan umum |
| 5 | **Guru (Antrean)** | Pak Dani Setiawan | `dani.setiawan` | `dani.setiawan@tk-telkom.local` | `guru2123` | `pending` | Menunggu persetujuan Admin sebelum dapat login |

---

## 2. Data Siswa Awal (Untuk Uji Registrasi Mandiri Orang Tua)

Jika ingin menguji pendaftaran akun **Orang Tua** baru melalui `/daftar`, gunakan salah satu pasangan **NIS + Tanggal Lahir** siswa aktif berikut (akun baru akan masuk status `pending` untuk disetujui Admin):

| NIS | Nama Siswa | Kelas | Tanggal Lahir | Status |
|---|---|---|---|---|
| `1001` | Aisyah Putri | `TK A` | `2020-03-14` | `active` (sudah terhubung ke Ibu Sari Dewi) |
| `1002` | Bima Pratama | `TK A` | `2020-07-02` | `active` (belum ada akun orang tua) |
| `1003` | Citra Lestari | `TK B` | `2019-11-21` | `active` (belum ada akun orang tua) |

---

## 3. Reset Database ke Kondisi Awal

```bash
cd /Users/halogerrald/Herd/digit
php artisan migrate:fresh --seed
```

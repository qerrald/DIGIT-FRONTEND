<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="description" content="Pendaftaran akun baru Orang Tua, Guru, atau Kepala Sekolah TK Telkom Mojokerto.">
  <meta name="theme-color" content="#F8F7F4">
  <title>Daftar Akun | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <!-- Selaras DFD/P-SPEC proses 1.4 Registrasi Akun; tabel ERD: users, student_guardians, students -->
  <main class="auth-shell">
    <section class="auth-showcase is-fullbleed" id="auth-slider" role="region" aria-roledescription="carousel" aria-label="Sorotan kegiatan TK Telkom Mojokerto" tabindex="0">
      <div class="auth-bg-viewport" id="auth-slider-viewport">
        <div class="auth-slider-track" id="auth-slider-track">
          <figure class="auth-slide is-active" data-slide-idx="0" aria-hidden="false">
            <picture>
              <source srcset="/assets/login-slide-1.webp" type="image/webp">
              <img src="/assets/login-slide-1.jpg" alt="Guru TK Telkom Mojokerto membimbing dua murid belajar dengan balok kayu dan buku bergambar di kelas" width="900" height="1200">
            </picture>
          </figure>
          <figure class="auth-slide" data-slide-idx="1" aria-hidden="true">
            <picture>
              <source srcset="/assets/login-slide-2.webp" type="image/webp">
              <img src="/assets/login-slide-2.jpg" alt="Murid TK menunjukkan karya gambar di papan kelas sementara guru mendokumentasikan portofolio dengan tablet" width="900" height="1200" loading="lazy">
            </picture>
          </figure>
          <figure class="auth-slide" data-slide-idx="2" aria-hidden="true">
            <picture>
              <source srcset="/assets/login-slide-3.webp" type="image/webp">
              <img src="/assets/login-slide-3.jpg" alt="Ibu, ayah, dan anak bersama melihat laporan perkembangan belajar anak melalui ponsel di rumah" width="900" height="1200" loading="lazy">
            </picture>
          </figure>
        </div>
      </div>
      <div class="auth-bg-scrim" aria-hidden="true"></div>

      <div class="auth-brand auth-layer" style="justify-content:space-between">
        <a class="auth-brand-pill" href="/" aria-label="Kembali ke halaman utama TK Telkom Mojokerto">
          <img src="/assets/logo.png" alt="Logo TK Telkom Mojokerto">
        </a>
        <a class="btn ghost sm" href="/">Beranda</a>
      </div>

      <div class="auth-showcase-foot auth-layer">
        <div class="auth-copy auth-slide-copy" id="auth-slide-copy" aria-live="polite">
          <h1 id="auth-slide-title">Bergabung bersama portal TK Telkom Mojokerto.</h1>
        </div>

        <div class="auth-slider-controls">
          <div class="auth-slider-dots" role="tablist" aria-label="Indikator slide otomatis">
            <button type="button" class="auth-dot is-active" role="tab" aria-selected="true" aria-label="Slide 1: Pembelajaran di kelas" data-slide-to="0"><span class="auth-dot-fill"></span></button>
            <button type="button" class="auth-dot" role="tab" aria-selected="false" aria-label="Slide 2: Portofolio karya belajar" data-slide-to="1"><span class="auth-dot-fill"></span></button>
            <button type="button" class="auth-dot" role="tab" aria-selected="false" aria-label="Slide 3: Pantauan orang tua di rumah" data-slide-to="2"><span class="auth-dot-fill"></span></button>
          </div>
        </div>
      </div>
    </section>

    <section class="auth-pane is-editorial">
      <div class="auth-pane-top">
        <div class="auth-mobile-logo">
          <a href="/" aria-label="Kembali ke halaman utama TK Telkom Mojokerto">
            <img src="/assets/logo.png" alt="Logo TK Telkom Mojokerto">
          </a>
          <a class="btn ghost sm" href="/">Beranda</a>
        </div>
        <p class="auth-top-switch">Sudah punya akun? <a href="/login">Masuk di sini</a></p>
      </div>

      <form id="register-form" class="auth-editorial-form is-wide" autocomplete="off" novalidate>
        <div class="auth-editorial-head">
          <span class="auth-eyebrow">Pendaftaran Akun</span>
          <h2>Buat akun baru.</h2>
        </div>

        <div id="reg-error" class="alert" role="alert" hidden></div>

        <div class="field">
          <span class="field-label">Daftar sebagai</span>
          <input type="hidden" id="role" name="role" value="3">
          <div class="role-cards is-editorial" id="role-picker" role="group" aria-label="Pilih peran">
            <button type="button" class="role-card-btn" data-role="3" aria-pressed="true">
              <span class="demo-role-ic" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>
              </span>
              <span class="role-card-copy">
                <b>Orang Tua</b>
                <span>Verifikasi NIS &amp; admin</span>
              </span>
            </button>
            <button type="button" class="role-card-btn" data-role="2" aria-pressed="false">
              <span class="demo-role-ic" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5Z"/></svg>
              </span>
              <span class="role-card-copy">
                <b>Guru</b>
                <span>Persetujuan admin</span>
              </span>
            </button>
            <button type="button" class="role-card-btn" data-role="4" aria-pressed="false">
              <span class="demo-role-ic" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.2 1.7 2.8-.2 1.1 2.6 2.5 1.3-.4 2.8 1.5 2.4-1.8 2.1.2 2.8-2.7.9-1.4 2.4L12 20.6l-2.6 1.2-1.4-2.4-2.7-.9.2-2.8-1.8-2.1 1.5-2.4-.4-2.8 2.5-1.3 1.1-2.6 2.8.2Z"/><path d="m9 12.2 2 2 4-4.2"/></svg>
              </span>
              <span class="role-card-copy">
                <b>Kepala Sekolah</b>
                <span>Persetujuan admin</span>
              </span>
            </button>
          </div>
        </div>

        <div class="auth-fields">
          <div class="field">
            <label for="reg-name">Nama lengkap <span class="req" aria-hidden="true">*</span></label>
            <div class="auth-input-box">
              <span class="auth-input-ic" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
              </span>
              <input id="reg-name" name="full_name" type="text" autocomplete="name" placeholder="Nama lengkap sesuai data sekolah">
            </div>
            <span class="field-error" id="err-full_name" hidden></span>
          </div>

          <div class="row2">
            <div class="field">
              <label for="reg-user">Username <span class="req" aria-hidden="true">*</span></label>
              <div class="auth-input-box no-icon">
                <input id="reg-user" name="username" type="text" autocomplete="username" placeholder="Contoh: ibu.aisyah">
              </div>
              <span class="field-error" id="err-username" hidden></span>
            </div>
            <div class="field">
              <label for="reg-email">Email <span class="req" aria-hidden="true">*</span></label>
              <div class="auth-input-box no-icon">
                <input id="reg-email" name="email" type="email" autocomplete="email" placeholder="nama@email.com">
              </div>
              <span class="field-error" id="err-email" hidden></span>
            </div>
          </div>

          <div class="row2">
            <div class="field">
              <label for="reg-pw">Kata sandi <span class="req" aria-hidden="true">*</span></label>
              <div class="auth-input-box no-icon">
                <input id="reg-pw" name="password" type="password" autocomplete="new-password" placeholder="Minimal 6 karakter">
              </div>
              <span class="field-error" id="err-password" hidden></span>
            </div>
            <div class="field">
              <label for="reg-pw2">Ulangi kata sandi <span class="req" aria-hidden="true">*</span></label>
              <div class="auth-input-box no-icon">
                <input id="reg-pw2" name="password2" type="password" autocomplete="new-password" placeholder="Ketik ulang sandi">
              </div>
              <span class="field-error" id="err-password2" hidden></span>
            </div>
          </div>

          <div class="row2" data-child>
            <div class="field">
              <label for="reg-nis">NIS anak <span class="req" aria-hidden="true">*</span></label>
              <div class="auth-input-box no-icon">
                <input id="reg-nis" name="nis" type="text" inputmode="numeric" placeholder="Contoh: 1001">
              </div>
              <span class="field-error" id="err-nis" hidden></span>
            </div>
            <div class="field">
              <label for="reg-dob">Tanggal lahir anak <span class="req" aria-hidden="true">*</span></label>
              <div class="auth-input-box no-icon">
                <input id="reg-dob" name="dob" type="date">
              </div>
              <span class="field-error" id="err-dob" hidden></span>
            </div>
          </div>

          <div class="field" data-child>
            <span class="field-label">Hubungan dengan anak</span>
            <input type="hidden" name="relationship" id="reg-rel" value="mother">
            <div class="seg-group" id="reg-rel-seg" role="group" aria-label="Hubungan dengan anak">
              <button type="button" class="seg-btn active" data-rel="mother" aria-pressed="true">Ibu</button>
              <button type="button" class="seg-btn" data-rel="father" aria-pressed="false">Ayah</button>
              <button type="button" class="seg-btn" data-rel="guardian" aria-pressed="false">Wali</button>
            </div>
          </div>

          <div id="staff-note" class="info-note" hidden>
            Pendaftaran guru dan kepala sekolah akan ditinjau dan diaktifkan oleh Admin TK Telkom Mojokerto.
          </div>
        </div>

        <button class="btn auth-submit-btn" type="submit">
          <span>Buat Akun</span>
          <svg class="auth-submit-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>

        <p class="auth-mobile-switch">Sudah punya akun? <a href="/login">Masuk di sini</a></p>
      </form>

      <div class="auth-pane-foot">
        <span>TK Telkom Mojokerto</span>
        <span>Tahun Ajaran 2026/2027</span>
      </div>
    </section>
  </main>

  <script src="/js/data.js"></script>
  <script src="/js/register.js"></script>
</body>
</html>

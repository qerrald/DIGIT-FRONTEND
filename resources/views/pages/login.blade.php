<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="description" content="Masuk ke Portal Monitoring Perkembangan dan Portofolio Murid TK Telkom Mojokerto.">
  <meta name="theme-color" content="#F8F7F4">
  <title>Masuk | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <!-- Selaras DFD/P-SPEC proses 1.1 Login & 1.2 Validasi Hak Akses; tabel ERD: users, roles -->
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
          <h1 id="auth-slide-title">Catatan tumbuh kembang dan portofolio murid TK Telkom Mojokerto.</h1>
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
        <p class="auth-top-switch">Belum punya akun? <a href="/daftar">Daftar akun baru</a></p>
      </div>

      <form id="login-form" class="auth-editorial-form" autocomplete="off" novalidate>
        <div class="auth-editorial-head">
          <span class="auth-eyebrow">Portal Sekolah</span>
          <h2>Masuk ke akun Anda.</h2>
        </div>

        <div id="login-ok" class="ok-note" role="status" hidden></div>
        <div id="login-error" class="alert" role="alert" hidden></div>

        <div class="auth-fields">
          <div class="field">
            <label for="username">Username atau email</label>
            <div class="auth-input-box">
              <span class="auth-input-ic" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
              </span>
              <input id="username" name="username" type="text" autocomplete="username" placeholder="Contoh: rina.wulandari atau nama@email.com" required>
            </div>
            <span class="field-error" id="err-username" hidden></span>
          </div>

          <div class="field">
            <label for="password">Kata sandi</label>
            <div class="auth-input-box has-action">
              <span class="auth-input-ic" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="11" width="15" height="9.5" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
              </span>
              <input id="password" name="password" type="password" autocomplete="current-password" placeholder="Masukkan kata sandi" required>
              <button type="button" class="input-action" id="toggle-pw" aria-label="Tampilkan kata sandi" aria-pressed="false"></button>
            </div>
            <span class="field-error" id="err-password" hidden></span>
          </div>
        </div>

        <button class="btn auth-submit-btn" type="submit">
          <span>Masuk ke Portal</span>
          <svg class="auth-submit-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>

        <p class="auth-mobile-switch">Belum punya akun? <a href="/daftar">Daftar akun baru</a></p>
      </form>

      <div class="auth-pane-foot">
        <span>TK Telkom Mojokerto</span>
        <span>Tahun Ajaran 2026/2027</span>
      </div>
    </section>
  </main>

  <script src="/js/data.js"></script>
  <script src="/js/login.js"></script>
</body>
</html>

<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="description" content="TK Telkom Mojokerto (Telkom Schools, Akreditasi A) — Portal Resmi Monitoring Perkembangan Tujuh Aspek, Absensi Harian, Portofolio Karya, dan Rapor Semester Murid bersama DIGIT.">
  <meta name="theme-color" content="#92121A">
  <title>TK Telkom Mojokerto — Portal Sekolah & Monitoring Perkembangan Murid</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
  <link rel="stylesheet" href="/css/landing.css?v=11">
</head>
<body class="lp-body">
  <a class="skip-link" href="#utama">Lewati ke konten utama</a>

  <!-- Transparent-over-Hero -> Solid-White-on-Scroll Navigation -->
  <header class="lp-nav" id="lp-nav">
    <div class="lp-wrap lp-nav-inner">
      <a class="lp-brand" href="#utama" aria-label="TK Telkom Mojokerto">
        <span class="lp-brand-logo-wrap">
          <img src="/assets/logo.png" alt="Logo Telkom Schools">
        </span>
        <span class="lp-brand-name">TK Telkom Mojokerto</span>
      </a>

      <nav class="lp-links" aria-label="Navigasi halaman">
        <a href="#utama" class="is-active">Beranda</a>
        <a href="#tentang">Tentang</a>
        <a href="#pratinjau">Pratinjau</a>
        <a href="#kontak">Kontak</a>
      </nav>

      <div class="lp-nav-actions">
        <a class="lp-nav-textlink" href="/daftar">Daftar</a>
        <a class="btn lp-nav-cta" href="/login" data-primary-auth>Masuk</a>
        <button type="button" class="icon-btn lp-menu-toggle" id="lp-menu-btn" aria-label="Buka menu navigasi" aria-controls="lp-mobile-sheet" aria-expanded="false">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
    <div class="lp-scroll-progress" id="lp-scroll-progress" aria-hidden="true"></div>
  </header>

  <!-- Mobile Menu Sheet -->
  <div class="lp-mobile-sheet" id="lp-mobile-sheet" hidden>
    <nav class="lp-mobile-links" aria-label="Navigasi seluler">
      <a href="#utama">Beranda</a>
      <a href="#tentang">Tentang TK Telkom</a>
      <a href="#pratinjau">Pratinjau Portal</a>
      <a href="#kontak">Kontak &amp; Lokasi</a>
    </nav>
    <div class="lp-mobile-cta">
      <a class="btn" href="/login" data-primary-auth>Masuk Sekarang</a>
      <a class="btn ghost" href="/daftar">Daftar akun baru</a>
    </div>
  </div>

  <main id="utama">
    <!-- Section 1: Beranda — Full-Bleed Telkom Crimson Illustrated Hero -->
    <section class="lp-hero" aria-labelledby="hero-heading">
      <div class="lp-hero-bg" aria-hidden="true">
        <div class="lp-hero-wave"></div>
        <svg class="lp-hero-doodles" viewBox="0 0 1440 820" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" preserveAspectRatio="xMidYMid slice">
          <g transform="translate(88 125) rotate(-14)"><g class="doodle-bob a">
            <path d="M0 10c14-7 28-7 40 0v38c-12-7-26-7-40 0Z"/><path d="M40 10c14-7 28-7 40 0v38c-12-7-26-7-40 0Z"/>
          </g></g>
          <g transform="translate(640 130) rotate(12)"><g class="doodle-bob b">
            <path d="M18 0 23 13 37 14 26 23 29 37 18 29 7 37 10 23 0 14 14 13Z"/>
          </g></g>
          <g transform="translate(560 560) rotate(-10)"><g class="doodle-bob a">
            <path d="M0 10c14-7 28-7 40 0v36c-12-7-26-7-40 0Z"/><path d="M40 10c14-7 28-7 40 0v36c-12-7-26-7-40 0Z"/>
          </g></g>
          <g transform="translate(765 110) rotate(-25)"><g class="doodle-bob b">
            <rect x="0" y="0" width="12" height="58" rx="3"/><path d="M0 46h12M2 58l4 10 4-10"/>
          </g></g>
          <g transform="translate(1240 140) rotate(18)"><g class="doodle-bob a">
            <circle cx="24" cy="24" r="14"/><path d="M24 2v5M24 41v5M2 24h5M41 24h5M8 8l4 4M36 36l4 4M40 8l-4 4M12 36l-4 4"/>
          </g></g>
          <g transform="translate(490 320) rotate(8)"><g class="doodle-bob b">
            <circle cx="14" cy="14" r="10"/><circle cx="48" cy="26" r="8"/><circle cx="26" cy="52" r="7"/><path d="M23 18l17 6M19 23l5 22"/>
          </g></g>
          <g transform="translate(1310 380) rotate(-18)"><g class="doodle-bob a">
            <rect x="0" y="0" width="12" height="56" rx="3"/><path d="M0 44h12M2 56l4 10 4-10"/>
          </g></g>
          <g transform="translate(115 620) rotate(10)"><g class="doodle-bob b">
            <rect x="0" y="0" width="38" height="38" rx="7"/><path d="M12 27 19 10l7 17M14 22h10"/>
          </g></g>
        </svg>
        <svg class="lp-hero-leaf-left" viewBox="0 0 200 180" fill="currentColor">
          <path d="M-10 180C20 110 70 72 155 48C138 118 85 162 10 180Z"/>
          <path d="M40 180C68 134 115 112 185 110C156 156 112 178 40 180Z" opacity="0.65"/>
        </svg>
        <svg class="lp-hero-leaf-right" viewBox="0 0 200 180" fill="currentColor">
          <path d="M-10 180C20 110 70 72 155 48C138 118 85 162 10 180Z"/>
          <path d="M40 180C68 134 115 112 185 110C156 156 112 178 40 180Z" opacity="0.65"/>
        </svg>
      </div>

      <div class="lp-wrap lp-hero-grid">
        <div class="lp-hero-copy">
          <span class="lp-hero-pill">
            <span class="lp-hero-pill-dot" aria-hidden="true"></span>
            Telkom Schools · Akreditasi A · Kota Mojokerto
          </span>

          <h1 id="hero-heading">
            Pantau
            <span class="hero-type-line"><span id="hero-typed">Tumbuh Kembang</span><span class="hero-cursor" aria-hidden="true">|</span></span>
            Lebih Dekat.
          </h1>

          <p class="lp-hero-lead">
            Portal resmi TK Telkom Mojokerto di bawah Yayasan Pendidikan Telkom. Memadukan pendidikan anak usia dini berkarakter unggul dengan transparansi perkembangan harian dan portofolio karya murid.
          </p>

          <div class="lp-hero-actions">
            <a class="btn btn-hero-white" href="/login" data-primary-auth>
              <span>Masuk Sekarang</span>
              <span class="ic hero-arrow" style="width:18px;height:18px" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </span>
            </a>
            <a class="btn btn-hero-outline" href="#tentang">
              <span class="ic" style="width:18px;height:18px" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>
              </span>
              <span>Tentang Sekolah</span>
            </a>
          </div>
        </div>

        <div class="lp-hero-art">
          <picture>
            <source srcset="/assets/hero-tk.webp" type="image/webp">
            <img src="/assets/hero-tk.png" alt="Ilustrasi guru TK Telkom Mojokerto membawa tablet bersama orang tua dan murid yang menunjukkan karya gambar" width="960" height="827" fetchpriority="high">
          </picture>
        </div>
      </div>
    </section>

    <!-- Section 2: Tentang — Minimalist Editorial + Motion Primitives (Tilt, Animated Tabs, Transition Panel) + Magic UI (Border Beam, BlurFade) + Aceternity (Spotlight) -->
    <section class="lp-section" id="tentang" aria-labelledby="tentang-heading">
      <div class="lp-wrap">
        <div class="about-craft">
          <!-- Kolom Kiri: Interactive 3D Tilt Photo Card + Magic UI Border-Beam Badge -->
          <div class="about-media-col">
            <div class="tilt-card" id="about-tilt-card">
              <figure class="about-photo-frame">
                <img src="/assets/tk-telkom-gate.jpg" alt="Gerbang utama KB - TK Telkom Mojokerto di Jl. Halmahera No. 1, Kota Mojokerto" width="896" height="1200" loading="lazy">
                <div class="tilt-glare" aria-hidden="true"></div>
                <figcaption class="about-beam-badge" aria-label="Akreditasi A dan NPSN 69772759">
                  <span class="beam-ring" aria-hidden="true"></span>
                  <span class="about-beam-inner">
                    <span class="about-float-ic" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6Z"/><path d="m9.5 12.2 1.8 1.8 3.6-3.8"/></svg>
                    </span>
                    <span class="about-float-text">
                      <strong>Akreditasi A · Unggul</strong>
                      <span class="tnum">NPSN 69772759 · YPT</span>
                    </span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          <!-- Kolom Kanan: Clean Editorial Header + Animated Sliding Tabs + Blur-Fade Transition Panel -->
          <div class="about-content-col">
            <div class="about-header">
              <span class="lp-eyebrow">Tentang Kami · Telkom Schools</span>
              <h2 id="tentang-heading" class="blur-text-reveal">Pendidikan masa emas berkarakter unggul &amp; siap era digital.</h2>
              <p class="about-lead">
                Di bawah naungan <strong>Yayasan Pendidikan Telkom</strong>, TK Telkom Mojokerto mendampingi ananda bertumbuh seimbang melalui lingkungan bermain yang hangat dan pemantauan belajar transparan.
              </p>
            </div>

            <!-- Motion Primitives / Animate UI: Animated Sliding Tabs -->
            <div class="motion-tabs" id="about-motion-tabs" role="tablist" aria-label="Informasi TK Telkom Mojokerto">
              <span class="motion-tab-pill" id="about-tab-pill" aria-hidden="true"></span>
              <button type="button" class="motion-tab-btn" role="tab" aria-selected="true" data-about-tab="profil">Profil Sekolah</button>
              <button type="button" class="motion-tab-btn" role="tab" aria-selected="false" data-about-tab="visimisi">Visi &amp; Misi</button>
              <button type="button" class="motion-tab-btn" role="tab" aria-selected="false" data-about-tab="pilar">3 Pilar Belajar</button>
            </div>

            <!-- Motion Primitives: Blur-Fade Transition Panel -->
            <div class="transition-panel" id="about-transition-panel" aria-live="polite">
              <!-- Panel 1: Profil Sekolah (Default — Clean, Lega, 3 Spotlight Bento Cards) -->
              <div class="tp-pane is-active" data-about-pane="profil" role="tabpanel">
                <div class="spotlight-grid cols-3">
                  <article class="spotlight-card" data-spotlight>
                    <span class="sp-label">Kurikulum</span>
                    <strong>PAUD Merdeka</strong>
                    <p>Belajar lewat bermain bermakna, proyek karya, dan pembiasaan karakter.</p>
                  </article>
                  <article class="spotlight-card" data-spotlight>
                    <span class="sp-label">Jenjang Usia</span>
                    <strong>KB · TK A · TK B</strong>
                    <p>Kelompok belajar terarah untuk rentang usia 3 hingga 6 tahun.</p>
                  </article>
                  <article class="spotlight-card" data-spotlight>
                    <span class="sp-label">Lokasi</span>
                    <strong>Kota Mojokerto</strong>
                    <p>Jl. Halmahera No. 1, Kel. Kranggan, Kec. Kranggan, Jawa Timur.</p>
                  </article>
                </div>
                <div class="about-quick-meta">
                  <span>Naungan <strong>Yayasan Pendidikan Telkom (YPT)</strong></span>
                  <span class="dot-sep" aria-hidden="true">·</span>
                  <span>Terintegrasi dengan portal orang tua <strong>DIGIT</strong></span>
                </div>
              </div>

              <!-- Panel 2: Visi & Misi -->
              <div class="tp-pane" data-about-pane="visimisi" role="tabpanel" hidden>
                <div class="about-vision-clean">
                  <div class="vision-block">
                    <span class="vision-tag">Visi Yayasan Pendidikan Telkom</span>
                    <p class="vision-quote">“Menjadi yayasan pendidikan yang bermutu dengan standar internasional, untuk membentuk insan berkarakter unggul dalam membangun peradaban bangsa.”</p>
                  </div>
                  <div class="vision-divider" aria-hidden="true"></div>
                  <ul class="mission-list">
                    <li>
                      <span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
                      <span>Pembelajaran anak usia dini bermutu dengan pendekatan bermain yang menyenangkan.</span>
                    </li>
                    <li>
                      <span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
                      <span>Penanaman nilai religius, akhlak mulia, kemandirian, dan kepedulian sosial sejak dini.</span>
                    </li>
                    <li>
                      <span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
                      <span>Sinergi guru dan orang tua melalui dokumentasi belajar digital yang terverifikasi.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Panel 3: 3 Pilar Pembinaan (Aceternity Card Spotlight) -->
              <div class="tp-pane" data-about-pane="pilar" role="tabpanel" hidden>
                <div class="spotlight-grid cols-3">
                  <article class="spotlight-card is-pillar" data-spotlight>
                    <span class="sp-num">01</span>
                    <strong>Kind Soul</strong>
                    <p>Pembiasaan adab sehari-hari, doa bersama, dan rasa empati terhadap teman sekelas.</p>
                  </article>
                  <article class="spotlight-card is-pillar" data-spotlight>
                    <span class="sp-num">02</span>
                    <strong>Smart Kids</strong>
                    <p>Stimulasi 7 aspek perkembangan PAUD melalui proyek seni, bahasa, kognitif, dan motorik.</p>
                  </article>
                  <article class="spotlight-card is-pillar" data-spotlight>
                    <span class="sp-num">03</span>
                    <strong>Digital Ready</strong>
                    <p>Pemantauan kehadiran, portofolio karya, dan rapor semester yang transparan via DIGIT.</p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Pratinjau — Fitur Utama untuk Orang Tua / Wali Murid -->
    <section class="lp-section is-stone" id="pratinjau" aria-labelledby="pratinjau-heading">
      <div class="lp-wrap">
        <div class="lp-section-head">
          <span class="lp-eyebrow">Pratinjau Portal Orang Tua</span>
          <h2 id="pratinjau-heading">Semua perkembangan anak mudah dipantau dari satu tempat.</h2>
          <p>Pilih salah satu dari empat menu utama di bawah bingkai untuk melihat pratinjau tampilan yang diakses oleh orang tua dan wali murid TK Telkom Mojokerto.</p>
        </div>

        <div class="app-stage">
          <div class="app-frame" aria-label="Pratinjau tampilan portal orang tua TK Telkom Mojokerto">
            <div class="app-frame-bar">
              <div class="app-frame-title">
                <span class="app-frame-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span id="preview-frame-caption">Portal Orang Tua · Absensi Harian</span>
              </div>
              <span class="app-frame-pill">Tampilan Orang Tua</span>
            </div>
            <div class="app-frame-stage is-static-preview" id="hero-frame-stage" aria-live="polite"></div>
          </div>
        </div>

        <!-- 4 Tombol Interaktif Fitur Utama Orang Tua (dipindah ke bawah frame agar jelas terlihat dapat diklik) -->
        <div class="preview-tab-dock" id="hero-frame-tabs" role="tablist" aria-label="Pilih pratinjau fitur utama orang tua">
          <button type="button" class="preview-tab-card" role="tab" aria-selected="true" data-hero-tab="absensi" data-spotlight>
            <span class="preview-tab-top">
              <span class="preview-tab-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3.5v3M16 3.5v3M3.5 9.5h17M9 14.5l2 2 4-4"/></svg>
              </span>
              <span class="preview-tab-tag">Lihat pratinjau</span>
            </span>
            <b>Absensi</b>
            <span class="preview-tab-desc">Pantau status kehadiran harian anak (Hadir, Izin, Sakit, Alpha) beserta riwayatnya.</span>
          </button>

          <button type="button" class="preview-tab-card" role="tab" aria-selected="false" data-hero-tab="perkembangan" data-spotlight>
            <span class="preview-tab-top">
              <span class="preview-tab-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 5.4L20 10l-4.5 3.6L17 19.5 12 16.3 7 19.5l1.5-5.9L4 10l5.8-1.6Z"/></svg>
              </span>
              <span class="preview-tab-tag">Lihat pratinjau</span>
            </span>
            <b>Perkembangan</b>
            <span class="preview-tab-desc">Baca catatan observasi 7 aspek tumbuh kembang anak yang telah disetujui sekolah.</span>
          </button>

          <button type="button" class="preview-tab-card" role="tab" aria-selected="false" data-hero-tab="portofolio" data-spotlight>
            <span class="preview-tab-top">
              <span class="preview-tab-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4.5 17 4.8-4.5 3.4 3.2 2.6-2.5 4.2 3.8"/></svg>
              </span>
              <span class="preview-tab-tag">Lihat pratinjau</span>
            </span>
            <b>Portofolio</b>
            <span class="preview-tab-desc">Lihat galeri foto karya belajar anak dari kegiatan kelas dan diskusi bersama guru.</span>
          </button>

          <button type="button" class="preview-tab-card" role="tab" aria-selected="false" data-hero-tab="laporan" data-spotlight>
            <span class="preview-tab-top">
              <span class="preview-tab-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5Z"/><path d="M14 3.5v5h5M8.5 13h7M8.5 16.5h4.5"/></svg>
              </span>
              <span class="preview-tab-tag">Lihat pratinjau</span>
            </span>
            <b>Laporan Anak</b>
            <span class="preview-tab-desc">Akses grafik capaian 7 aspek skala 1–10 dan rapor semester siap cetak PDF A4.</span>
          </button>
        </div>
      </div>
    </section>
  </main>

  <!-- Mobbin-Style Sticky Background-Layer Reveal Footer -->
  <footer class="lp-closing is-mobbin" id="kontak">
    <div class="lp-closing-glow" aria-hidden="true"></div>

    <div class="lp-wrap">
      <div class="lp-mobbin-grid">
        <div class="lp-footer-brand">
          <div class="lp-collab-logos" aria-label="Kolaborasi TK Telkom Mojokerto dan DIGIT">
            <span class="lp-footer-logo">
              <img src="/assets/logo.png" alt="Logo Telkom Schools">
            </span>
            <span class="lp-footer-logo is-digit">
              <img src="/assets/logo-digit.png" alt="Logo DIGIT">
            </span>
          </div>
          <div class="lp-footer-copy">
            <p class="lp-footer-sub">Pantau kehadiran, catatan perkembangan, portofolio karya, hingga rapor semester ananda dengan mudah dan transparan bersama TK Telkom Mojokerto.</p>
          </div>
        </div>

        <div class="lp-mobbin-cols" aria-label="Kontak dan lokasi resmi sekolah">
          <div class="lp-mobbin-col">
            <h3>Kontak</h3>
            <a class="lp-mobbin-link" href="https://wa.me/6285231113110" target="_blank" rel="noopener noreferrer">
              <span class="lp-mlink-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>
              </span>
              <span>WhatsApp · 0852-3111-3110</span>
              <span class="lp-mlink-arr" aria-hidden="true">↗</span>
            </a>
            <a class="lp-mobbin-link" href="https://www.instagram.com/tktelkom.mojokerto/" target="_blank" rel="noopener noreferrer">
              <span class="lp-mlink-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </span>
              <span>Instagram · @tktelkom.mojokerto</span>
              <span class="lp-mlink-arr" aria-hidden="true">↗</span>
            </a>
            <a class="lp-mobbin-link" href="tel:0321323297">
              <span class="lp-mlink-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
              </span>
              <span>Telepon · (0321) 323297</span>
            </a>
          </div>

          <div class="lp-mobbin-col">
            <h3>Lokasi Sekolah</h3>
            <p class="lp-mobbin-addr">Jl. Halmahera No. 1, Kel. Kranggan,<br>Kec. Kranggan, Kota Mojokerto,<br>Jawa Timur 61421</p>
            <a class="lp-mobbin-link is-emphasis" href="https://www.google.com/maps/search/?api=1&amp;query=TK+Telkom+Mojokerto+Jl.+Halmahera+No.+1+Kranggan+Kota+Mojokerto" target="_blank" rel="noopener noreferrer">
              <span class="lp-mlink-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.8-6.5-11.2a6.5 6.5 0 1 1 13 0C18.5 15.2 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.3"/></svg>
              </span>
              <span>Buka di Google Maps</span>
              <span class="lp-mlink-arr" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div class="lp-mobbin-meta">
        <span>© 2026 TK Telkom Mojokerto · DIGIT</span>
        <span>Yayasan Pendidikan Telkom · Akreditasi A · NPSN 69772759</span>
      </div>
    </div>
  </footer>

  <script>window.__DIGIT_AUTH_DEST__ = @json($authDest);</script>
  <script src="/js/data.js"></script>
  <script src="/js/landing.js?v=8"></script>
</body>
</html>

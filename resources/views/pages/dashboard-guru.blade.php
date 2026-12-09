<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Beranda Guru | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="dashboard" data-roles="2">
  <!-- Selaras DFD/P-SPEC proses 3.4 Monitoring Perkembangan; tabel ERD: development, attendance -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Beranda Guru</h2></header>
      <main id="content">
        <div class="page-header is-hero role-guru">
          <div class="page-header-copy">
            <span class="role-kicker"><span class="dot" aria-hidden="true"></span>Ruang Kerja Guru · TK Telkom Mojokerto</span>
            <h1>Selamat datang, <span id="nama"></span></h1>
            <p id="sub-greeting"></p>
          </div>
          <div class="page-header-actions" id="guru-actions">
            <a class="btn" href="/absensi">Catat absensi</a>
            <a class="btn ghost" href="/perkembangan">Tulis catatan</a>
          </div>
        </div>

        <div id="guru-onboarding" hidden></div>

        <div id="guru-body" class="stack" style="gap:var(--s-6)">
          <section class="metric-ledger" aria-label="Ringkasan kelas aktif">
            <a class="metric-cell" href="/data-siswa">
              <span class="metric-label">Siswa kelas</span>
              <b class="metric-value" id="n-siswa">0</b>
              <span class="metric-sub" id="kelas-info">Kelas aktif</span>
            </a>
            <a class="metric-cell" href="/perkembangan">
              <span class="metric-label">Catatan perkembangan</span>
              <b class="metric-value" id="n-dev">0</b>
              <span class="metric-sub">Observasi tujuh aspek</span>
            </a>
            <a class="metric-cell" href="/absensi">
              <span class="metric-label">Catatan absensi</span>
              <b class="metric-value" id="n-att">0</b>
              <span class="metric-sub">Kehadiran tercatat</span>
            </a>
            <a class="metric-cell" id="cell-menunggu" href="/perkembangan">
              <span class="metric-label">Menunggu verifikasi</span>
              <b class="metric-value" id="n-menunggu">0</b>
              <span class="metric-sub">Catatan, karya & rapor</span>
            </a>
          </section>

          <div class="split-7-5">
            <section class="card">
              <div class="card-head">
                <h2>Perkembangan terbaru</h2>
                <a class="card-link" href="/perkembangan">Lihat semua</a>
              </div>
              <div class="feed" id="terbaru"></div>
            </section>

            <div class="stack">
              <section class="card">
                <div class="card-head">
                  <h2>Ringkasan kehadiran</h2>
                  <a class="card-link" href="/absensi">Detail</a>
                </div>
                <div id="donut-host"></div>
              </section>

              <section class="card">
                <div class="card-head">
                  <h2>Sebaran tujuh aspek</h2>
                </div>
                <div id="bars"></div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="toast"></div>
  <script>window.__DIGIT_BOOTSTRAP__ = @json($bootstrapJson);</script>
  <script src="/js/data.js"></script>
  <script src="/js/ui.js"></script>
  <script src="/js/dashboard.js"></script>
</body>
</html>

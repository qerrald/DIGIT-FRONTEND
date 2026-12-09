<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Beranda Orang Tua | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="dashboard" data-roles="3">
  <!-- Selaras DFD/P-SPEC proses 3.3, 4.3, 5.4 (lihat data anak); tabel ERD: student_guardians -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Beranda Orang Tua</h2></header>
      <main id="content">
        <div class="page-header is-hero role-ortu">
          <div class="page-header-copy">
            <span class="role-kicker"><span class="dot" aria-hidden="true"></span>Portal Orang Tua · TK Telkom Mojokerto</span>
            <h1>Halo, <span id="nama"></span></h1>
            <p id="sub-greeting"></p>
          </div>
        </div>

        <div id="child-switcher" class="child-pills" hidden></div>

        <div id="student-pass"></div>

        <section class="metric-ledger cols-3" aria-label="Ringkasan perkembangan anak">
          <a class="metric-cell" href="/absensi">
            <span class="metric-label">Kehadiran</span>
            <b class="metric-value" id="n-hadir-pct">0%</b>
            <span class="metric-sub" id="n-att-sub">0 catatan kehadiran</span>
          </a>
          <a class="metric-cell" href="/perkembangan">
            <span class="metric-label">Catatan perkembangan</span>
            <b class="metric-value" id="n-dev">0</b>
            <span class="metric-sub">Disetujui kepala sekolah</span>
          </a>
          <a class="metric-cell" href="/portofolio">
            <span class="metric-label">Karya portofolio</span>
            <b class="metric-value" id="n-karya">0</b>
            <span class="metric-sub">Dokumentasi belajar</span>
          </a>
        </section>

        <section class="card" id="karya-section">
          <div class="card-head">
            <h2>Karya terbaru anak</h2>
            <a class="card-link" href="/portofolio">Lihat semua karya</a>
          </div>
          <div id="karya-sorotan"></div>
        </section>

        <div class="split-7-5">
          <section class="card">
            <div class="card-head">
              <h2>Catatan perkembangan terbaru</h2>
              <a class="card-link" href="/perkembangan">Lihat semua</a>
            </div>
            <div class="feed" id="terbaru"></div>
          </section>

          <div class="stack">
            <section class="card">
              <div class="card-head">
                <h2>Rekap kehadiran</h2>
                <a class="card-link" href="/absensi">Riwayat</a>
              </div>
              <div id="donut-host"></div>
            </section>

            <section class="card">
              <div class="card-head">
                <h2>Catatan per aspek</h2>
              </div>
              <div id="bars"></div>
            </section>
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

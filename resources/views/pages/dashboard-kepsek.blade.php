<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Beranda Kepala Sekolah | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="dashboard" data-roles="4">
  <!-- Selaras DFD/P-SPEC proses 3.5 dan 5.5 Verifikasi, 6.1 - 6.3 Laporan -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Beranda Kepala Sekolah</h2></header>
      <main id="content">
        <div class="page-header is-hero role-kepsek">
          <div class="page-header-copy">
            <span class="role-kicker"><span class="dot" aria-hidden="true"></span>Kepala Sekolah · TK Telkom Mojokerto</span>
            <h1>Halo, <span id="nama"></span></h1>
            <p id="sub-greeting"></p>
          </div>
          <div class="page-header-actions">
            <a class="btn" href="/verifikasi-laporan">Tinjau laporan semester</a>
            <a class="btn ghost" href="/laporan">Buat laporan umum</a>
          </div>
        </div>

        <div id="kepsek-queue"></div>

        <section class="metric-ledger" aria-label="Ringkasan sekolah">
          <a class="metric-cell" id="cell-menunggu" href="/verifikasi-laporan">
            <span class="metric-label">Menunggu verifikasi</span>
            <b class="metric-value" id="n-menunggu">0</b>
            <span class="metric-sub">Total antrean tinjauan</span>
          </a>
          <a class="metric-cell" href="/data-siswa">
            <span class="metric-label">Total siswa</span>
            <b class="metric-value" id="n-siswa">0</b>
            <span class="metric-sub">Seluruh kelas aktif</span>
          </a>
          <a class="metric-cell" href="/perkembangan">
            <span class="metric-label">Catatan perkembangan</span>
            <b class="metric-value" id="n-dev">0</b>
            <span class="metric-sub">Observasi guru tercatat</span>
          </a>
          <a class="metric-cell" href="/absensi">
            <span class="metric-label">Catatan absensi</span>
            <b class="metric-value" id="n-att">0</b>
            <span class="metric-sub">Kehadiran terekam</span>
          </a>
        </section>

        <div class="split-7-5">
          <section class="card">
            <div class="card-head">
              <h2>Perkembangan terbaru</h2>
              <a class="card-link" href="/perkembangan">Kelola verifikasi</a>
            </div>
            <div class="feed" id="terbaru"></div>
          </section>

          <div class="stack">
            <section class="card">
              <div class="card-head">
                <h2>Kehadiran sekolah</h2>
                <a class="card-link" href="/absensi">Detail</a>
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

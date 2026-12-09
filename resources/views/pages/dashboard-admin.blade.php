<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Beranda Admin | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="dashboard" data-roles="1">
  <!-- Selaras DFD/P-SPEC proses 1.3 Kelola Data Akun; tabel ERD: users, admins, students -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Beranda Admin</h2></header>
      <main id="content">
        <div class="page-header is-hero role-admin">
          <div class="page-header-copy">
            <span class="role-kicker"><span class="dot" aria-hidden="true"></span>Panel Administrasi · TK Telkom Mojokerto</span>
            <h1>Halo, <span id="nama"></span></h1>
            <p id="sub-greeting"></p>
          </div>
          <div class="page-header-actions">
            <a class="btn" href="/kelola-akun">Kelola akun</a>
            <a class="btn ghost" href="/data-siswa">Data siswa</a>
          </div>
        </div>

        <section class="metric-ledger" aria-label="Ringkasan akun dan siswa">
          <a class="metric-cell" id="cell-akun-menunggu" href="/kelola-akun">
            <span class="metric-label">Pendaftaran menunggu</span>
            <b class="metric-value" id="n-akun-menunggu">0</b>
            <span class="metric-sub">Perlu persetujuan admin</span>
          </a>
          <a class="metric-cell" href="/kelola-akun">
            <span class="metric-label">Total akun</span>
            <b class="metric-value" id="n-akun">0</b>
            <span class="metric-sub">Seluruh peran terdaftar</span>
          </a>
          <a class="metric-cell" href="/kelola-akun">
            <span class="metric-label">Akun aktif</span>
            <b class="metric-value" id="n-akun-aktif">0</b>
            <span class="metric-sub">Dapat masuk ke sistem</span>
          </a>
          <a class="metric-cell" href="/data-siswa">
            <span class="metric-label">Data siswa</span>
            <b class="metric-value" id="n-siswa">0</b>
            <span class="metric-sub">Peserta didik terdaftar</span>
          </a>
        </section>

        <div class="split-7-5">
          <section class="card">
            <div class="card-head">
              <h2>Pendaftaran menunggu persetujuan</h2>
              <a class="card-link" href="/kelola-akun">Buka Kelola Akun</a>
            </div>
            <div id="akun-menunggu"></div>
          </section>

          <section class="card">
            <div class="card-head">
              <h2>Distribusi siswa per kelas</h2>
              <a class="card-link" href="/data-siswa">Lihat siswa</a>
            </div>
            <div id="distribusi-kelas"></div>
          </section>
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

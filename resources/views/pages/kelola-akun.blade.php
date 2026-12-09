<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Kelola Akun | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="akun" data-roles="1">
  <!-- Selaras DFD/P-SPEC proses 1.3 Kelola Data Akun; tabel ERD: users, admins, student_guardians -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Kelola Akun</h2></header>
      <main id="content">
        <div class="page-header">
          <div class="page-header-copy">
            <h1>Kelola akun pengguna</h1>
            <p>Setujui pendaftaran baru, atur status akun, dan hubungkan akun orang tua dengan anak.</p>
          </div>
          <div class="page-header-actions">
            <button type="button" id="btn-tambah" class="btn">+ Tambah akun</button>
          </div>
        </div>

        <div class="toolbar">
          <div class="filters">
            <label for="cari">Cari nama, username, atau email
              <span class="search-field">
                <span class="ic" aria-hidden="true" id="cari-ic"></span>
                <input id="cari" type="search" placeholder="Ketik untuk menyaring akun...">
              </span>
            </label>
          </div>
        </div>

        <div class="tabs" id="role-tabs" role="tablist" aria-label="Filter peran akun">
          <button type="button" class="tab-btn active" role="tab" aria-selected="true" data-role="pending">Menunggu <span class="tab-count" id="count-role-pending">0</span></button>
          <button type="button" class="tab-btn" role="tab" aria-selected="false" data-role="1">Admin <span class="tab-count" id="count-role-1">0</span></button>
          <button type="button" class="tab-btn" role="tab" aria-selected="false" data-role="2">Guru <span class="tab-count" id="count-role-2">0</span></button>
          <button type="button" class="tab-btn" role="tab" aria-selected="false" data-role="4">Kepala Sekolah <span class="tab-count" id="count-role-4">0</span></button>
          <button type="button" class="tab-btn" role="tab" aria-selected="false" data-role="3">Orang Tua <span class="tab-count" id="count-role-3">0</span></button>
        </div>

        <div id="grouped-accounts" class="stack"></div>

        <div class="table-wrap has-cards" id="account-table-wrap">
          <table class="r-table" id="account-table">
            <thead>
              <tr>
                <th>Pengguna</th>
                <th>Username</th>
                <th>Peran</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody id="rows"></tbody>
          </table>
        </div>
      </main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="toast"></div>
  <script>window.__DIGIT_BOOTSTRAP__ = @json($bootstrapJson);</script>
  <script src="/js/data.js"></script>
  <script src="/js/ui.js"></script>
  <script src="/js/akun.js"></script>
</body>
</html>

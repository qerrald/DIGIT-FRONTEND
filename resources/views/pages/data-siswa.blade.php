<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Data Siswa | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="siswa" data-roles="1,2,4">
  <!-- Selaras DFD/P-SPEC proses 2.1 - 2.4 Data Siswa; tabel ERD: students, student_guardians -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Data Siswa</h2></header>
      <main id="content">
        <div class="page-header">
          <div class="page-header-copy">
            <h1>Data induk siswa</h1>
            <p>Daftar peserta didik, kelas, informasi lahir, dan tautan akun orang tua.</p>
          </div>
          <div class="page-header-actions kelola-only">
            <button type="button" id="btn-tambah" class="btn">+ Tambah siswa</button>
          </div>
        </div>

        <div class="toolbar">
          <div class="filters">
            <label for="cari">Cari nama atau NIS
              <span class="search-field">
                <span class="ic" aria-hidden="true" id="cari-ic"></span>
                <input id="cari" type="search" placeholder="Ketik nama siswa atau NIS...">
              </span>
            </label>
            <label for="filter-kelas" id="wrap-filter-kelas">Kelas
              <select id="filter-kelas"></select>
            </label>
            <label for="filter-status">Status
              <select id="filter-status">
                <option value="">Semua status</option>
                <option value="active">Aktif</option>
                <option value="inactive">Nonaktif</option>
              </select>
            </label>
          </div>
        </div>

        <div class="table-wrap has-cards">
          <table class="r-table">
            <thead>
              <tr>
                <th>Siswa</th>
                <th>NIS</th>
                <th>Kelas</th>
                <th>Jenis kelamin</th>
                <th>Tanggal lahir</th>
                <th>Orang tua / wali</th>
                <th>Status</th>
                <th class="kelola-only">Aksi</th>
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
  <script src="/js/siswa.js"></script>
</body>
</html>

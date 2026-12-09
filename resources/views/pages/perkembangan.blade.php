<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Perkembangan Anak | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="perkembangan" data-roles="2,3,4">
  <!-- Selaras DFD/P-SPEC proses 3.1 - 3.4 Perkembangan dan 3.5 Verifikasi; tabel ERD: development -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Perkembangan Anak</h2></header>
      <main id="content">
        <div class="page-header">
          <div class="page-header-copy">
            <h1>Catatan perkembangan anak</h1>
            <p>Observasi tumbuh kembang pada tujuh aspek pembelajaran anak usia dini.</p>
          </div>
          <div class="page-header-actions guru-only">
            <button type="button" id="btn-tambah" class="btn">+ Catatan baru</button>
          </div>
        </div>

        <div class="toolbar">
          <div class="filters">
            <label for="filter-siswa">Siswa
              <select id="filter-siswa"></select>
            </label>
            <label for="filter-status" class="staff-only">Status verifikasi
              <select id="filter-status">
                <option value="">Semua status</option>
                <option value="pending">Menunggu verifikasi</option>
                <option value="approved">Disetujui</option>
                <option value="revision">Perlu revisi</option>
              </select>
            </label>
          </div>
        </div>

        <div class="chip-grid" id="aspek-chips" role="group" aria-label="Filter berdasarkan aspek perkembangan"></div>

        <div class="table-wrap has-cards">
          <table class="r-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Siswa & pengamat</th>
                <th>Aspek</th>
                <th>Catatan pengamatan</th>
                <th class="staff-only">Status</th>
                <th class="aksi-col">Aksi</th>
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
  <script src="/js/perkembangan.js"></script>
</body>
</html>

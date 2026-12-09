<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Portofolio Karya | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="portofolio" data-roles="2,3,4">
  <!-- Selaras DFD/P-SPEC proses 5.2 - 5.5 Portofolio dan Verifikasi; tabel ERD: portfolios, activities -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Portofolio Karya</h2></header>
      <main id="content">
        <div class="page-header">
          <div class="page-header-copy">
            <h1>Portofolio karya murid</h1>
            <p>Dokumentasi hasil karya kegiatan belajar. Klik foto untuk memperbesar dan berdiskusi.</p>
          </div>
          <div class="page-header-actions guru-only">
            <button type="button" id="btn-tambah" class="btn">+ Tambah karya</button>
          </div>
        </div>

        <div class="toolbar">
          <div class="filters">
            <label for="filter-kegiatan">Kegiatan
              <select id="filter-kegiatan"></select>
            </label>
            <label for="filter-siswa" class="staff-only">Siswa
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

        <div class="gallery-grid" id="grid"></div>
      </main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="toast"></div>
  <script>window.__DIGIT_BOOTSTRAP__ = @json($bootstrapJson);</script>
  <script src="/js/data.js"></script>
  <script src="/js/ui.js"></script>
  <script src="/js/portofolio.js"></script>
</body>
</html>

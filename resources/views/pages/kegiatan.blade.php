<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Kegiatan | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="kegiatan" data-roles="2,4">
  <!-- Selaras DFD/P-SPEC proses 5.1 Input Kegiatan; tabel ERD: activities -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Kegiatan</h2></header>
      <main id="content">
        <div class="page-header">
          <div class="page-header-copy">
            <h1>Kegiatan pembelajaran</h1>
            <p>Agenda kelas dan sekolah sebagai wadah dokumentasi serta portofolio karya murid.</p>
          </div>
          <div class="page-header-actions guru-only">
            <button type="button" id="btn-tambah" class="btn">+ Kegiatan baru</button>
          </div>
        </div>

        <div class="activity-list" id="rows"></div>
      </main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="toast"></div>
  <script>window.__DIGIT_BOOTSTRAP__ = @json($bootstrapJson);</script>
  <script src="/js/data.js"></script>
  <script src="/js/ui.js"></script>
  <script src="/js/kegiatan.js"></script>
</body>
</html>

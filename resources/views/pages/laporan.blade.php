<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Laporan Umum | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="laporan" data-roles="4">
  <!-- Selaras DFD/P-SPEC proses 6.1 - 6.3 Laporan Umum Sekolah -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Laporan Umum</h2></header>
      <main id="content">
        <div class="page-header no-print">
          <div class="page-header-copy">
            <h1>Laporan umum sekolah</h1>
            <p>Susun rekap data siswa, kehadiran, perkembangan, kegiatan, dan portofolio berdasarkan periode.</p>
          </div>
          <div class="page-header-actions">
            <button type="button" id="btn-cetak" class="btn ghost" hidden>Cetak / Simpan PDF</button>
          </div>
        </div>

        <form id="form-laporan" class="card no-print" novalidate>
          <div class="toolbar">
            <div class="filters">
              <label for="jenis">Jenis laporan
                <select id="jenis"></select>
              </label>
              <label for="dari">Dari tanggal
                <input id="dari" type="date">
              </label>
              <label for="sampai">Sampai tanggal
                <input id="sampai" type="date">
              </label>
            </div>
            <button type="submit" class="btn">Tampilkan laporan</button>
          </div>
          <div id="lap-error" class="alert" role="alert" hidden></div>
        </form>

        <div id="hasil"></div>
      </main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="toast"></div>
  <script>window.__DIGIT_BOOTSTRAP__ = @json($bootstrapJson);</script>
  <script src="/js/data.js"></script>
  <script src="/js/ui.js"></script>
  <script src="/js/laporan.js"></script>
</body>
</html>

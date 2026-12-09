<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Absensi | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="absensi" data-roles="2,3,4">
  <!-- Selaras DFD/P-SPEC proses 4.1 - 4.3 Absensi; tabel ERD: attendance -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Absensi</h2></header>
      <main id="content">
        <div class="page-header">
          <div class="page-header-copy">
            <h1>Absensi harian</h1>
            <p id="att-subtitle">Pencatatan dan riwayat kehadiran murid TK Telkom Mojokerto.</p>
          </div>
          <div class="page-header-actions guru-only">
            <button type="button" id="btn-tambah" class="btn ghost">+ Catat satu siswa</button>
          </div>
        </div>

        <div class="tabs guru-only" id="att-tabs" role="tablist">
          <button type="button" class="tab-btn active" role="tab" aria-selected="true" data-tab="rollcall">Absensi harian kelas</button>
          <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab="history">Riwayat absensi</button>
        </div>

        <section id="panel-rollcall" class="stack guru-only">
          <div class="rollcall-bar">
            <div class="filters">
              <label for="rc-date">Tanggal absensi
                <input id="rc-date" type="date">
              </label>
            </div>
            <div class="actions">
              <button type="button" id="rc-all-present" class="btn ghost">Tandai semua hadir</button>
              <button type="button" id="rc-save" class="btn">Simpan absensi kelas</button>
            </div>
          </div>
          <div class="rollcall-list" id="rollcall-rows"></div>
        </section>

        <section id="panel-history" class="stack">
          <div class="toolbar">
            <div class="filters">
              <label for="filter-siswa">Siswa
                <select id="filter-siswa"></select>
              </label>
              <label for="filter-status">Status kehadiran
                <select id="filter-status">
                  <option value="">Semua status</option>
                  <option value="present">Hadir</option>
                  <option value="excused">Izin</option>
                  <option value="sick">Sakit</option>
                  <option value="absent">Alpha</option>
                </select>
              </label>
            </div>
          </div>
          <div class="table-wrap has-cards">
            <table class="r-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Siswa</th>
                  <th>Kelas</th>
                  <th>Status</th>
                  <th>Keterangan</th>
                  <th class="guru-only">Aksi</th>
                </tr>
              </thead>
              <tbody id="rows"></tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="toast"></div>
  <script>window.__DIGIT_BOOTSTRAP__ = @json($bootstrapJson);</script>
  <script src="/js/data.js"></script>
  <script src="/js/ui.js"></script>
  <script src="/js/absensi.js"></script>
</body>
</html>

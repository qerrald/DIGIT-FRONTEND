<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#F8F7F4">
  <title>Ubah Kata Sandi | TK Telkom Mojokerto</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="sandi" data-roles="1,2,3,4">
  <!-- Selaras DFD/P-SPEC proses 1.5 Ubah Kata Sandi; tabel ERD: users -->
  <div id="app">
    <aside id="sidebar"></aside>
    <div class="main">
      <header class="topbar"><h2>Ubah Kata Sandi</h2></header>
      <main id="content">
        <div class="page-header">
          <div class="page-header-copy">
            <h1>Ubah kata sandi</h1>
            <p>Ganti kata sandi secara berkala untuk menjaga keamanan akun sekolah Anda.</p>
          </div>
        </div>

        <section class="card form-panel">
          <div id="forced-note" class="alert" role="alert" hidden>
            Demi keamanan, Anda wajib mengganti kata sandi sementara sebelum melanjutkan ke beranda.
          </div>

          <form id="sandi-form" class="stack" novalidate>
            <div id="sandi-error" class="alert" role="alert" hidden></div>

            <div class="field">
              <label for="pw-current">Kata sandi saat ini <span class="req" aria-hidden="true">*</span></label>
              <input id="pw-current" name="current" type="password" autocomplete="current-password" placeholder="Masukkan kata sandi saat ini">
            </div>

            <div class="field">
              <label for="pw-new">Kata sandi baru <span class="req" aria-hidden="true">*</span></label>
              <input id="pw-new" name="baru" type="password" autocomplete="new-password" placeholder="Minimal 6 karakter">
            </div>

            <div class="pw-rules" aria-live="polite">
              <div class="pw-rule" id="rule-len">• Minimal 6 karakter</div>
              <div class="pw-rule" id="rule-diff">• Berbeda dari kata sandi saat ini</div>
              <div class="pw-rule" id="rule-match">• Sama dengan konfirmasi kata sandi baru</div>
            </div>

            <div class="field">
              <label for="pw-confirm">Ulangi kata sandi baru <span class="req" aria-hidden="true">*</span></label>
              <input id="pw-confirm" name="konfirmasi" type="password" autocomplete="new-password" placeholder="Ketik ulang kata sandi baru">
            </div>

            <div class="actions" style="padding-top:4px">
              <button type="submit" class="btn">Simpan kata sandi</button>
              <a id="batal" class="btn ghost" href="javascript:history.back()">Batal</a>
            </div>
          </form>
        </section>
      </main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="toast"></div>
  <script>window.__DIGIT_BOOTSTRAP__ = @json($bootstrapJson);</script>
  <script src="/js/data.js"></script>
  <script src="/js/ui.js"></script>
  <script src="/js/sandi.js"></script>
</body>
</html>

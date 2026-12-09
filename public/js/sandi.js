/* ubah-sandi.blade.php : Ubah kata sandi (P-SPEC 1.5), termasuk wajib ganti sandi awal */
'use strict';
(function () {
  if (!U) return;
  var form = $('#sandi-form');
  if (U.must_change_password) {
    $('#forced-note').hidden = false;
    $('#batal').hidden = true;
  }

  var updateRules = function () {
    var cur = form.elements.current.value;
    var nw = form.elements.baru.value;
    var cf = form.elements.konfirmasi.value;
    var rLen = $('#rule-len'), rDiff = $('#rule-diff'), rMatch = $('#rule-match');
    var okLen = nw.length >= 6;
    var okDiff = nw.length > 0 && nw !== cur;
    var okMatch = nw.length > 0 && nw === cf;
    if (rLen) { rLen.classList.toggle('pass', okLen); rLen.textContent = (okLen ? '✓ ' : '• ') + 'Minimal 6 karakter'; }
    if (rDiff) { rDiff.classList.toggle('pass', okDiff); rDiff.textContent = (okDiff ? '✓ ' : '• ') + 'Berbeda dari kata sandi saat ini'; }
    if (rMatch) { rMatch.classList.toggle('pass', okMatch); rMatch.textContent = (okMatch ? '✓ ' : '• ') + 'Sama dengan konfirmasi kata sandi baru'; }
  };

  form.addEventListener('input', updateRules);
  updateRules();

  var err = function (m) {
    var b = $('#sandi-error');
    b.textContent = m;
    b.hidden = false;
  };

  form.onsubmit = function (e) {
    e.preventDefault();
    $('#sandi-error').hidden = true;
    var cur = form.elements.current.value;
    var nw = form.elements.baru.value;
    var cf = form.elements.konfirmasi.value;

    if (nw.length < 6) return err('Kata sandi baru minimal 6 karakter.');
    if (nw === cur) return err('Kata sandi baru harus berbeda dari kata sandi saat ini.');
    if (nw !== cf) return err('Konfirmasi kata sandi baru belum sama.');

    var btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;

    api('POST', '/api/auth/change-password', { current: cur, baru: nw, konfirmasi: cf })
      .then(function (res) {
        sessionStorage.setItem('flash', res.message || 'Kata sandi berhasil diperbarui.');
        location.href = res.redirect || HOME[U.role_id];
      })
      .catch(function (ex) {
        if (btn) btn.disabled = false;
        err(ex.message || 'Gagal memperbarui kata sandi.');
      });
  };
})();

/* login.html : Login (P-SPEC 1.1) */
'use strict';
(function () {
  var u = user();
  if (u && u.status === 'active') {
    location.replace(u.must_change_password ? 'ubah-sandi.html' : HOME[u.role_id]);
    return;
  }

  var eyeOpen = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/></svg>';
  var eyeClosed = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 6.2A9.8 9.8 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16.8 16.8 0 0 1-3.3 4.1M6.6 6.7A16.5 16.5 0 0 0 2.5 12s3.5 6.5 9.5 6.5a9.6 9.6 0 0 0 3.7-.7"/></svg>';

  var togglePw = $('#toggle-pw');
  var pwInput = $('#password');
  if (togglePw && pwInput) {
    togglePw.innerHTML = eyeOpen;
    togglePw.onclick = function () {
      var show = pwInput.type === 'password';
      pwInput.type = show ? 'text' : 'password';
      togglePw.setAttribute('aria-pressed', show ? 'true' : 'false');
      togglePw.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
      togglePw.innerHTML = show ? eyeClosed : eyeOpen;
    };
  }

  /* === Smooth Automatic 3-Slide Illustrated Showcase (Continuous 3.5s Auto-Slide) === */
  var slider = $('#auth-slider');
  var track = $('#auth-slider-track');
  if (slider && track) {
    var slides = $$('.auth-slide', track);
    var dots = $$('.auth-dot', slider);
    var titleEl = $('#auth-slide-title');
    var copyEl = $('#auth-slide-copy');
    var viewport = $('#auth-slider-viewport');

    var TITLES = [
      'Catatan tumbuh kembang dan portofolio murid TK Telkom Mojokerto.',
      'Dokumentasi karya belajar anak tersimpan rapi setiap semester.',
      'Orang tua memantau perkembangan anak lebih tenang dari rumah.'
    ];

    var currentIdx = 0;
    var total = slides.length;
    var SLIDE_MS = 3500;
    var autoTimer = null;

    var startAuto = function () {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(function () {
        if (!document.hidden) goToSlide(currentIdx + 1, true, false);
      }, SLIDE_MS);
    };

    var goToSlide = function (idx, animateCopy, resetInterval) {
      currentIdx = ((idx % total) + total) % total;
      track.style.transform = 'translate3d(-' + (currentIdx * 100) + '%, 0, 0)';

      slides.forEach(function (s, i) {
        var on = i === currentIdx;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', on ? 'false' : 'true');
      });

      dots.forEach(function (d, i) {
        var on = i === currentIdx;
        d.classList.remove('is-active');
        d.setAttribute('aria-selected', on ? 'true' : 'false');
        if (on) {
          void d.offsetWidth;
          d.classList.add('is-active');
        }
      });

      if (titleEl && TITLES[currentIdx]) {
        titleEl.textContent = TITLES[currentIdx];
        if (animateCopy && copyEl) {
          copyEl.classList.remove('is-swapping');
          void copyEl.offsetWidth;
          copyEl.classList.add('is-swapping');
        }
      }

      if (resetInterval) startAuto();
    };

    /* Klik indikator dot bila ingin melompat ke slide tertentu, lalu tetap lanjut otomatis */
    dots.forEach(function (d) {
      d.addEventListener('click', function () {
        var target = parseInt(d.dataset.slideTo, 10);
        if (!isNaN(target)) goToSlide(target, true, true);
      });
    });

    slider.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goToSlide(currentIdx + 1, true, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goToSlide(currentIdx - 1, true, true); }
    });

    /* Geser (swipe) opsional tetap didukung, lalu otomatis berlanjut */
    if (viewport) {
      var startX = null;
      viewport.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        startX = e.clientX;
      });
      viewport.addEventListener('pointerup', function (e) {
        if (startX === null) return;
        var dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) {
          goToSlide(dx < 0 ? currentIdx + 1 : currentIdx - 1, true, true);
        }
      });
      viewport.addEventListener('pointercancel', function () { startX = null; });
    }

    goToSlide(0, false, true);
  }

  var setRel = function (val) {
    $('#parent-relationship').value = val;
    $$('#parent-rel-seg button[data-rel]').forEach(function (b) {
      var on = b.dataset.rel === val;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var errRel = $('#err-rel');
    if (errRel) errRel.hidden = true;
  };

  var relSeg = $('#parent-rel-seg');
  if (relSeg) {
    relSeg.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-rel]');
      if (btn) setRel(btn.dataset.rel);
    });
  }

  var statusOrtu = function () {
    var id = $('#username').value.trim().toLowerCase();
    var found = db.users.find(function (x) { return x.username.toLowerCase() === id || x.email.toLowerCase() === id; });
    $('#parent-role-wrap').hidden = !(found && found.role_id === 3);
  };
  $('#username').addEventListener('input', statusOrtu);
  statusOrtu();

  var flash = sessionStorage.getItem('flash');
  if (flash) {
    var n = $('#login-ok');
    n.textContent = flash;
    n.hidden = false;
    sessionStorage.removeItem('flash');
  }

  $('#login-form').onsubmit = function (e) {
    e.preventDefault();
    var er = $('#login-error');
    er.hidden = true;
    ['username', 'password', 'rel'].forEach(function (k) {
      var el = $('#err-' + k);
      if (el) el.hidden = true;
    });
    $('#username').removeAttribute('aria-invalid');
    $('#password').removeAttribute('aria-invalid');

    var id = $('#username').value.trim().toLowerCase();
    var pw = $('#password').value;

    if (!id) {
      $('#err-username').textContent = 'Masukkan username atau email Anda.';
      $('#err-username').hidden = false;
      $('#username').setAttribute('aria-invalid', 'true');
      $('#username').focus();
      return;
    }
    if (!pw) {
      $('#err-password').textContent = 'Masukkan kata sandi Anda.';
      $('#err-password').hidden = false;
      $('#password').setAttribute('aria-invalid', 'true');
      $('#password').focus();
      return;
    }

    var found = db.users.find(function (x) { return x.username.toLowerCase() === id || x.email.toLowerCase() === id; });
    if (!found || found.password_hash !== hash(pw)) {
      er.textContent = 'Username, email, atau kata sandi belum cocok.';
      er.hidden = false;
      return;
    }
    if (found.status === 'pending') {
      er.textContent = 'Akun Anda masih menunggu persetujuan admin sekolah.';
      er.hidden = false;
      return;
    }
    if (found.status !== 'active') {
      er.textContent = 'Akun Anda sedang nonaktif atau ditolak oleh admin sekolah.';
      er.hidden = false;
      return;
    }
    if (found.role_id === 3) {
      var rel = $('#parent-relationship').value;
      if (!rel) {
        $('#err-rel').textContent = 'Pilih status Anda sebagai Ibu, Ayah, atau Wali.';
        $('#err-rel').hidden = false;
        return;
      }
      sessionStorage.setItem('tk_telkom_login_rel', rel);
    } else {
      sessionStorage.removeItem('tk_telkom_login_rel');
    }

    sessionStorage.setItem(SESSION, found.user_id);
    location.href = found.must_change_password ? 'ubah-sandi.html' : HOME[found.role_id];
  };

  var demoBtns = $$('[data-fill]');
  demoBtns.forEach(function (b) {
    b.onclick = function () {
      $('#username').value = b.dataset.fill;
      $('#password').value = b.dataset.fill + '123';
      demoBtns.forEach(function (x) { x.classList.toggle('is-selected', x === b); });
      statusOrtu();
      if (b.dataset.fill === 'ortu') setRel('mother');
      else setRel('');
      $('#login-error').hidden = true;
    };
  });
  $('#username').addEventListener('input', function () {
    var v = $('#username').value.trim().toLowerCase();
    demoBtns.forEach(function (x) { x.classList.toggle('is-selected', x.dataset.fill === v); });
  });
})();

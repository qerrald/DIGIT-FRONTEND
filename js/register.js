/* daftar.html : Registrasi akun (P-SPEC 1.4) */
'use strict';
(function () {
  /* === Smooth Automatic 3-Slide Illustrated Showcase (Selaras login.html) === */
  var slider = $('#auth-slider');
  var track = $('#auth-slider-track');
  if (slider && track) {
    var slides = $$('.auth-slide', track);
    var dots = $$('.auth-dot', slider);
    var titleEl = $('#auth-slide-title');
    var copyEl = $('#auth-slide-copy');
    var viewport = $('#auth-slider-viewport');

    var TITLES = [
      'Bergabung bersama portal TK Telkom Mojokerto.',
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

  var form = $('#register-form'), role = $('#role');

  var sync = function () {
    $$('[data-child]').forEach(function (el) { el.hidden = role.value !== '3'; });
    $('#staff-note').hidden = role.value === '3';
  };

  var picker = $('#role-picker');
  if (picker) {
    picker.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-role]');
      if (!btn) return;
      role.value = btn.dataset.role;
      $$('button[data-role]', picker).forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      sync();
    });
  }

  var relSeg = $('#reg-rel-seg');
  if (relSeg) {
    relSeg.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-rel]');
      if (!btn) return;
      $('#reg-rel').value = btn.dataset.rel;
      $$('button[data-rel]', relSeg).forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
  }

  sync();

  var clearErrors = function () {
    $('#reg-error').hidden = true;
    $$('.field-error', form).forEach(function (el) { el.hidden = true; el.textContent = ''; });
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
  };

  var fieldErr = function (name, msg) {
    var box = $('#err-' + name);
    if (box) { box.textContent = msg; box.hidden = false; }
    var ctrl = form.elements[name];
    if (ctrl) { ctrl.setAttribute('aria-invalid', 'true'); ctrl.focus(); }
  };

  var topErr = function (msg) {
    var b = $('#reg-error');
    b.textContent = msg;
    b.hidden = false;
    b.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  form.onsubmit = function (e) {
    e.preventDefault();
    clearErrors();

    var v = {};
    ['full_name', 'username', 'email', 'password', 'password2', 'nis', 'dob', 'relationship'].forEach(function (k) {
      v[k] = form.elements[k].value.trim();
    });
    v.password = form.elements.password.value;
    v.password2 = form.elements.password2.value;
    v.role_id = +role.value;

    if (!v.full_name) return fieldErr('full_name', 'Nama lengkap wajib diisi.');
    if (!v.username) return fieldErr('username', 'Username wajib diisi.');
    if (!v.email) return fieldErr('email', 'Email wajib diisi.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) return fieldErr('email', 'Tulis alamat email yang valid, misalnya nama@email.com.');
    if (!v.password || v.password.length < 6) return fieldErr('password', 'Kata sandi minimal 6 karakter.');
    if (v.password !== v.password2) return fieldErr('password2', 'Konfirmasi kata sandi belum sama.');
    if (db.users.some(function (u) { return u.username.toLowerCase() === v.username.toLowerCase() || u.email.toLowerCase() === v.email.toLowerCase(); })) {
      return topErr('Username atau email tersebut sudah terdaftar. Gunakan data lain atau masuk ke akun Anda.');
    }

    var status = 'pending', anak = null;
    if (v.role_id === 3) {
      if (!v.nis) return fieldErr('nis', 'NIS anak wajib diisi.');
      if (!v.dob) return fieldErr('dob', 'Tanggal lahir anak wajib diisi.');
      anak = db.students.find(function (s) { return s.student_number === v.nis && s.birth_date === v.dob && s.status === 'active'; });
      if (!anak) return topErr('NIS dan tanggal lahir belum cocok dengan data siswa aktif. Periksa kembali kartu pelajar anak.');
      status = 'active';
    }

    var u = {
      user_id: newId(),
      role_id: v.role_id,
      full_name: v.full_name,
      username: v.username,
      email: v.email,
      password_hash: hash(v.password),
      status: status,
      must_change_password: false
    };
    db.users.push(u);
    if (anak) db.student_guardians.push({ student_id: anak.student_id, user_id: u.user_id, relationship: v.relationship });
    save();
    sessionStorage.setItem('flash', status === 'active'
      ? 'Akun orang tua berhasil dibuat dan aktif. Silakan masuk.'
      : 'Pendaftaran berhasil. Akun Anda akan aktif setelah disetujui admin sekolah.');
    location.href = 'login.html';
  };
})();

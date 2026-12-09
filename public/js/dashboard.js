/* dashboard-*.html : Mengisi ringkasan, Student Presence Pass, antrean verifikasi, dan grafik SVG per peran */
'use strict';

var _selectedChildId = null;

function bukaKartuIdentitas(s) {
  if (!s) return;
  _lastFocus = document.activeElement;
  $('#modal-root').innerHTML =
    '<div class="modal-bg" role="dialog" aria-modal="true" aria-labelledby="id-pass-title">' +
      '<div class="modal" style="max-width:540px">' +
        '<div class="modal-head">' +
          '<div><h3 id="id-pass-title">Kartu identitas peserta didik</h3><p class="meta">TK Telkom Mojokerto</p></div>' +
          '<button type="button" class="icon-btn" data-tutup-modal aria-label="Tutup">' + icon('x', 20) + '</button>' +
        '</div>' +
        '<div class="modal-body">' +
          '<div class="id-pass-card">' +
            '<div class="id-pass-top">' +
              '<img src="/assets/logo.png" alt="Logo TK Telkom Mojokerto">' +
              '<span class="badge b-approved">' + esc(L.student_status[s.status] || 'Aktif') + '</span>' +
            '</div>' +
            '<div class="student-cell" style="gap:16px">' +
              fotoSiswa(s.student_id, 'xl') +
              '<div class="student-cell-text">' +
                '<h2 style="font-size:1.35rem">' + esc(s.full_name) + '</h2>' +
                '<span class="muted">Kelas ' + esc(s.class_name) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="id-pass-grid">' +
              '<div><span>Nomor Induk Siswa</span><b class="tnum">' + esc(s.student_number) + '</b></div>' +
              '<div><span>Jenis kelamin</span><b>' + esc(L.gender[s.gender]) + '</b></div>' +
              '<div><span>Tanggal lahir</span><b>' + esc(tgl(s.birth_date)) + '</b></div>' +
              '<div><span>Usia saat ini</span><b>' + esc(umur(s.birth_date)) + '</b></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn" data-tutup-modal>Tutup</button></div>' +
      '</div>' +
    '</div>';
  wireModalBase();
}

function render() {
  if (!U) return;

  var set = function (id, v) { var el = $('#' + id); if (el) el.textContent = v; };
  set('nama', sapaan(U));

  var sub = $('#sub-greeting');
  if (sub) {
    if (U.role_id === 1) sub.textContent = hariTanggalSekarang() + ' · Pengelolaan akun pengguna dan data induk siswa.';
    else if (U.role_id === 2) sub.textContent = hariTanggalSekarang() + (kelasGuru() ? ' · Kelas aktif ' + kelasGuru() : ' · Pilih kelas terlebih dahulu untuk mulai mencatat.');
    else if (U.role_id === 3) sub.textContent = hariTanggalSekarang() + ' · Pantau kehadiran, catatan perkembangan, dan karya anak.';
    else sub.textContent = hariTanggalSekarang() + ' · Ringkasan verifikasi catatan, portofolio, dan laporan sekolah.';
  }

  /* === 1. ADMIN === */
  if (U.role_id === 1) {
    var pendingUsers = db.users.filter(function (u) { return u.status === 'pending'; });
    set('n-akun-menunggu', pendingUsers.length);
    set('n-akun', db.users.length);
    set('n-akun-aktif', db.users.filter(function (u) { return u.status === 'active'; }).length);
    set('n-siswa', db.students.length);

    var cellPending = $('#cell-akun-menunggu');
    if (cellPending) cellPending.classList.toggle('is-alert', pendingUsers.length > 0);

    var pendHost = $('#akun-menunggu');
    if (pendHost) {
      pendHost.innerHTML = pendingUsers.length
        ? pendingUsers.map(function (u) {
            return '<div class="pending-row">' +
              '<div class="student-cell">' +
                '<span class="student-avatar" aria-hidden="true">' + esc(u.full_name.charAt(0).toUpperCase()) + '</span>' +
                '<div class="student-cell-text"><b>' + esc(u.full_name) + '</b><span class="meta">' + esc(ROLE[u.role_id]) + ' · ' + esc(u.email) + '</span></div>' +
              '</div>' +
              '<div class="actions">' +
                '<button type="button" class="btn sm" data-adm-act="active" data-uid="' + u.user_id + '">Setujui</button>' +
                '<button type="button" class="btn danger sm" data-adm-act="rejected" data-uid="' + u.user_id + '">Tolak</button>' +
              '</div>' +
            '</div>';
          }).join('')
        : emptyState('check', 'Tidak ada pendaftaran menunggu', 'Seluruh akun staf dan orang tua yang mendaftar sudah diproses.');
    }

    var distHost = $('#distribusi-kelas');
    if (distHost) {
      var kelasList = daftarKelas();
      var maxK = Math.max.apply(null, kelasList.map(function (k) {
        return db.students.filter(function (s) { return s.class_name === k; }).length;
      }).concat(1));
      distHost.innerHTML = kelasList.length
        ? '<div class="bars">' + kelasList.map(function (k) {
            var totalK = db.students.filter(function (s) { return s.class_name === k; }).length;
            var aktifK = db.students.filter(function (s) { return s.class_name === k && s.status === 'active'; }).length;
            return '<div class="bar-row">' +
              '<div class="bar-head"><span class="bar-name">' + esc(k) + '</span><span class="bar-count">' + aktifK + ' aktif / ' + totalK + ' total</span></div>' +
              '<div class="bar-track"><div class="bar-fill" style="width:' + Math.round(totalK / maxK * 100) + '%;--asp-color:var(--brand-primary)"></div></div>' +
            '</div>';
          }).join('') + '</div>'
        : emptyState('student', 'Belum ada kelas terdaftar', 'Tambahkan data siswa untuk membentuk daftar kelas.');
    }
    return;
  }

  /* === 2. GURU ONBOARDING CHECK === */
  if (U.role_id === 2) {
    var kGuru = kelasGuru();
    var onb = $('#guru-onboarding'), body = $('#guru-body'), acts = $('#guru-actions');
    if (!kGuru) {
      if (onb) {
        onb.hidden = false;
        onb.innerHTML = '<section class="class-picker-card">' +
          '<div class="stack" style="gap:6px">' +
            '<h2>Pilih kelas yang Anda ajar</h2>' +
            '<p class="muted">Data siswa, absensi, catatan perkembangan, dan rapor akan disesuaikan dengan kelas yang dipilih. Anda dapat menggantinya kapan saja dari menu samping.</p>' +
          '</div>' +
          '<div class="class-picker-grid">' +
            daftarKelas().map(function (k) {
              var n = (db.class_counts && typeof db.class_counts[k] === 'number')
                ? db.class_counts[k]
                : db.students.filter(function (s) { return s.class_name === k && s.status === 'active'; }).length;
              return '<button type="button" class="class-option-btn" data-pick-class="' + esc(k) + '"><b>' + esc(k) + '</b><span>' + n + ' siswa aktif</span></button>';
            }).join('') +
          '</div>' +
        '</section>';
      }
      if (body) body.hidden = true;
      if (acts) acts.hidden = true;
      return;
    } else {
      if (onb) onb.hidden = true;
      if (body) body.hidden = false;
      if (acts) acts.hidden = false;
      set('kelas-info', 'Aktif di ' + kGuru);
    }
  }

  /* === 3. ORANG TUA (Signature Student Presence Pass + Child Switcher) === */
  var anakList = siswaBoleh();
  var scopedIds = idBoleh();
  if (U.role_id === 3) {
    if (!_selectedChildId || !anakList.some(function (s) { return s.student_id === _selectedChildId; })) {
      _selectedChildId = anakList.length ? anakList[0].student_id : null;
    }
    var switcher = $('#child-switcher');
    if (switcher) {
      if (anakList.length > 1) {
        switcher.hidden = false;
        switcher.innerHTML = anakList.map(function (s) {
          var on = s.student_id === _selectedChildId;
          return '<button type="button" class="choice-chip' + (on ? ' active' : '') + '" data-child-id="' + s.student_id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
            esc(s.full_name) + ' · ' + esc(s.class_name) +
          '</button>';
        }).join('');
      } else {
        switcher.hidden = true;
      }
    }
    if (_selectedChildId) scopedIds = [_selectedChildId];

    var passHost = $('#student-pass');
    var activeChild = anakList.find(function (s) { return s.student_id === _selectedChildId; });
    if (passHost) {
      if (activeChild) {
        var childAtts = db.attendance.filter(function (a) { return a.student_id === activeChild.student_id; })
          .sort(function (a, b) { return b.attendance_date.localeCompare(a.attendance_date); });
        var latestAtt = childAtts[0];
        var attPill = latestAtt
          ? badge('attendance_status', latestAtt.attendance_status) + '<span class="meta">Terakhir dicatat ' + tgl(latestAtt.attendance_date) + (latestAtt.notes ? ' (' + esc(latestAtt.notes) + ')' : '') + '</span>'
          : '<span class="meta">Belum ada catatan kehadiran minggu ini</span>';
        var guardian = db.student_guardians.find(function (x) { return x.student_id === activeChild.student_id && x.user_id === U.user_id; });

        passHost.innerHTML = '<section class="student-pass" aria-label="Ringkasan identitas anak">' +
          '<div class="student-pass-main">' +
            '<div class="student-pass-person">' +
              fotoSiswa(activeChild.student_id, 'lg') +
              '<div class="student-pass-info">' +
                '<h2>' + esc(activeChild.full_name) + '</h2>' +
                '<div class="student-pass-meta">' +
                  '<span>Kelas ' + esc(activeChild.class_name) + '</span>' +
                  '<span>·</span>' +
                  '<span class="tnum">NIS ' + esc(activeChild.student_number) + '</span>' +
                  (guardian ? '<span>·</span><span>' + esc(L.relationship[guardian.relationship]) + '</span>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="actions">' +
              '<button type="button" class="btn ghost" data-kartu="' + activeChild.student_id + '">' + icon('idCard', 18) + '<span>Kartu identitas</span></button>' +
              '<a class="btn" href="/laporan-ortu">' + icon('fileText', 18) + '<span>Laporan semester</span></a>' +
            '</div>' +
          '</div>' +
          '<div class="student-pass-foot">' +
            '<div class="student-pass-meta">' + attPill + '</div>' +
            '<a class="card-link" href="/absensi">Lihat riwayat absensi</a>' +
          '</div>' +
        '</section>';
      } else {
        passHost.innerHTML = emptyState('student', 'Belum ada data anak terhubung', 'Hubungi admin sekolah untuk menghubungkan akun Anda dengan data siswa.');
      }
    }
  }

  /* === Scoped data computation for Guru / Orang Tua / Kepsek === */
  var dev = db.development.filter(function (d) {
    return scopedIds.indexOf(d.student_id) >= 0 && (U.role_id !== 3 || d.verification_status === 'approved');
  });
  var att = db.attendance.filter(function (a) { return scopedIds.indexOf(a.student_id) >= 0; });
  var por = portofolioBoleh().filter(function (p) {
    if (U.role_id !== 3 || !_selectedChildId) return true;
    var activeChild = siswa(_selectedChildId);
    return p.student_id === _selectedChildId || (p.class_name && p.class_name === activeChild.class_name);
  });

  var pendingDev = db.development.filter(function (d) { return d.verification_status === 'pending' && (U.role_id !== 2 || scopedIds.indexOf(d.student_id) >= 0); }).length;
  var pendingPor = db.portfolios.filter(function (p) { return p.verification_status === 'pending' && (U.role_id !== 2 || (p.student_id && scopedIds.indexOf(p.student_id) >= 0) || p.class_name === kelasGuru()); }).length;
  var pendingRep = (db.student_reports || []).filter(function (r) { return r.status === 'pending' && (U.role_id !== 2 || r.class_name === kelasGuru()); }).length;
  var menunggu = pendingDev + pendingPor + pendingRep;

  set('n-siswa', scopedIds.length);
  set('n-dev', dev.length);
  set('n-att', att.length);
  set('n-menunggu', menunggu);
  set('n-karya', por.length);

  var cellMenunggu = $('#cell-menunggu');
  if (cellMenunggu) cellMenunggu.classList.toggle('is-alert', menunggu > 0);

  /* Attendance SVG Donut */
  var hit = { present: 0, excused: 0, sick: 0, absent: 0 };
  att.forEach(function (a) { hit[a.attendance_status] = (hit[a.attendance_status] || 0) + 1; });
  var totalAtt = att.length;
  var pctHadir = totalAtt ? Math.round((hit.present / totalAtt) * 100) : 0;
  set('n-hadir-pct', pctHadir + '%');
  set('n-att-sub', totalAtt + ' catatan kehadiran');

  var donutHost = $('#donut-host');
  if (donutHost) donutHost.innerHTML = renderDonutSVG(hit, totalAtt);

  /* 7-Aspect Bars */
  var barsHost = $('#bars');
  if (barsHost) barsHost.innerHTML = renderAspectBars(dev);

  /* Recent Development Feed */
  var feed = $('#terbaru');
  if (feed) {
    var last = dev.slice().sort(function (a, b) { return b.record_date.localeCompare(a.record_date); }).slice(0, 5);
    feed.innerHTML = last.length
      ? last.map(function (d) {
          var showStatus = U.role_id !== 3;
          return '<article class="feed-item">' +
            '<div class="feed-top">' +
              '<div class="student-cell">' + fotoSiswa(d.student_id, 'sm') + '<b>' + esc(siswa(d.student_id).full_name) + '</b></div>' +
              '<div class="actions">' + aspectTag(d.development_aspect) + (showStatus ? badge('verification_status', d.verification_status) : '') + '</div>' +
            '</div>' +
            '<p class="measure">' + esc(d.assessment) + '</p>' +
            (d.revision_note && showStatus ? '<div class="note">Catatan revisi: ' + esc(d.revision_note) + '</div>' : '') +
            '<div class="feed-meta"><span>' + tgl(d.record_date) + '</span><span>·</span><span>Dicatat oleh ' + esc(pengguna(d.created_by).full_name) + '</span></div>' +
          '</article>';
        }).join('')
      : emptyState('sparkle', 'Belum ada catatan perkembangan', U.role_id === 2 ? 'Mulai catat observasi harian murid untuk tujuh aspek perkembangan.' : 'Catatan yang telah disetujui kepala sekolah akan tampil di sini.', U.role_id === 2 ? '<a class="btn sm" href="/perkembangan">Catat perkembangan</a>' : '');
  }

  /* Parent Portfolio Highlight Strip */
  var karyaHost = $('#karya-sorotan');
  if (karyaHost) {
    var latestPor = por.slice().sort(function (a, b) { return String(b.uploaded_at).localeCompare(String(a.uploaded_at)); }).slice(0, 3);
    karyaHost.innerHTML = latestPor.length
      ? '<div class="gallery-strip">' + latestPor.map(function (p) {
          var nDiskusi = (db.comments || []).filter(function (c) { return c.portfolio_id === p.portfolio_id; }).length;
          return '<article class="work">' +
            '<button type="button" class="work-thumb" data-open-porto="' + p.portfolio_id + '" aria-label="Lihat karya ' + esc(p.title) + '">' +
              '<img src="' + esc(p.file_path) + '" alt="' + esc(p.title) + '" loading="lazy">' +
            '</button>' +
            '<div class="work-body">' +
              '<h3 class="work-title">' + esc(p.title) + '</h3>' +
              '<span class="meta">' + esc(kegiatan(p.activity_id).activity_name) + ' · ' + tgl(p.uploaded_at) + '</span>' +
              '<div class="work-foot">' +
                '<button type="button" class="btn subtle sm" data-open-porto="' + p.portfolio_id + '">' + icon('message', 16) + '<span>' + (nDiskusi ? nDiskusi + ' diskusi' : 'Mulai diskusi') + '</span></button>' +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('') + '</div>'
      : emptyState('images', 'Belum ada karya anak ditampilkan', 'Foto hasil karya kegiatan anak akan tampil di sini setelah diunggah guru dan disetujui kepala sekolah.');
  }

  /* Principal Actionable Verification Queue Strip */
  var queueHost = $('#kepsek-queue');
  if (queueHost) {
    if (menunggu > 0) {
      queueHost.innerHTML = '<section class="queue-strip" aria-label="Antrean verifikasi">' +
        '<div><h3>' + menunggu + ' item menunggu verifikasi Anda</h3><p class="muted">Tinjau sebelum diteruskan kepada orang tua murid.</p></div>' +
        '<div class="queue-links">' +
          (pendingDev ? '<a class="btn ghost sm" href="/perkembangan">Perkembangan <span class="tab-count">' + pendingDev + '</span></a>' : '') +
          (pendingPor ? '<a class="btn ghost sm" href="/portofolio">Portofolio <span class="tab-count">' + pendingPor + '</span></a>' : '') +
          (pendingRep ? '<a class="btn ghost sm" href="/verifikasi-laporan">Laporan semester <span class="tab-count">' + pendingRep + '</span></a>' : '') +
        '</div>' +
      '</section>';
    } else {
      queueHost.innerHTML = '<section class="queue-strip is-clear">' +
        '<div class="student-cell">' + icon('sealCheck', 22) + '<div><h3>Semua tinjauan telah selesai</h3><p class="muted">Belum ada catatan, portofolio, atau laporan baru yang menunggu persetujuan.</p></div></div>' +
      '</section>';
    }
  }
}

/* Delegated Dashboard Click Handlers */
document.addEventListener('click', function (e) {
  var pick = e.target.closest('[data-pick-class]');
  if (pick) {
    pick.disabled = true;
    simpanKelasGuru(pick.dataset.pickClass).then(function (res) {
      toast(res.message || ('Kelas aktif diatur ke ' + pick.dataset.pickClass + '.'));
      segarkan();
    }).catch(function (err) {
      pick.disabled = false;
      toast(err.message || 'Gagal mengatur kelas aktif.', true);
    });
    return;
  }

  var childBtn = e.target.closest('[data-child-id]');
  if (childBtn) {
    _selectedChildId = +childBtn.dataset.childId;
    render();
    return;
  }

  var kartu = e.target.closest('[data-kartu]');
  if (kartu) {
    bukaKartuIdentitas(cari(db.students, 'student_id', kartu.dataset.kartu));
    return;
  }

  var openPor = e.target.closest('[data-open-porto]');
  if (openPor) {
    bukaGambar(cari(db.portfolios, 'portfolio_id', openPor.dataset.openPorto));
    return;
  }

  var admBtn = e.target.closest('[data-adm-act]');
  if (admBtn) {
    var target = cari(db.users, 'user_id', admBtn.dataset.uid);
    if (!target) return;
    var act = admBtn.dataset.admAct;
    var label = act === 'active' ? 'Setujui pendaftaran ' + target.full_name + '?' : 'Tolak pendaftaran ' + target.full_name + '?';
    konfirmasi(label, function () {
      return api('POST', '/api/accounts/' + target.user_id + '/status', { status: act }).then(function () {
        toast(act === 'active' ? 'Akun disetujui dan aktif.' : 'Pendaftaran ditolak.');
      });
    }, { yesLabel: act === 'active' ? 'Setujui akun' : 'Tolak pendaftaran', danger: act === 'rejected' });
  }
});

(function initDashboard() {
  if (!U) return;
  var flash = sessionStorage.getItem('flash');
  if (flash) { toast(flash); sessionStorage.removeItem('flash'); }
  render();
})();

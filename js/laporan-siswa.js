/* Modul laporan perkembangan semester untuk Guru (laporan-guru.html) & Orang Tua (laporan-ortu.html) */
'use strict';

var _activeStudentId = null;
var _activeParentReportId = null;

function laporanSiswa(id, semester) {
  return (db.student_reports || []).find(function (r) { return r.student_id === +id && r.semester === semester; });
}

function statusBadgeLaporan(r) {
  if (!r) return '<span class="badge b-neutral">Belum diisi</span>';
  return badge('verification_status', r.status);
}

function renderEditorGuru(s, semester) {
  var host = $('#report-editor');
  if (!host || !s) return;
  var r = laporanSiswa(s.student_id, semester) || {
    student_id: s.student_id,
    semester: semester,
    status: 'draft',
    scores: {},
    revision_note: '',
    snapshot: snapshotSiswa(s)
  };
  var locked = r.status === 'approved' || r.status === 'pending';

  host.innerHTML =
    (locked ? '<div class="info-note">' + (r.status === 'approved' ? 'Laporan ini sudah disetujui Kepala Sekolah dan dikunci.' : 'Laporan sedang menunggu tinjauan Kepala Sekolah.') + '</div>' : '') +
    renderReportCard(r, !locked);

  if (!locked) {
    wireReportScoreControls(host);
    var saveBtn = host.querySelector('[data-save-report]');
    if (saveBtn) {
      saveBtn.onclick = function () {
        var vals = {};
        for (var i = 0; i < ASPEK.length; i++) {
          var a = ASPEK[i];
          var el = host.querySelector('input[name="score-' + a + '"]');
          var v = Number(el ? el.value : 0);
          if (!Number.isInteger(v) || v < 1 || v > 10) {
            return toast('Pilih nilai 1 sampai 10 untuk aspek "' + a + '" terlebih dahulu.', true);
          }
          vals[a] = v;
        }
        r.scores = vals;
        r.snapshot = snapshotSiswa(s);
        r.status = 'draft';
        r.revision_note = '';
        var idx = db.student_reports.findIndex(function (x) { return x.student_id === s.student_id && x.semester === semester; });
        if (idx >= 0) db.student_reports[idx] = r;
        else {
          r.report_id = newId();
          r.teacher_id = U.user_id;
          r.class_name = kelasGuru();
          db.student_reports.push(r);
        }
        save();
        toast('Draft laporan ' + s.full_name + ' tersimpan.');
        render();
      };
    }
  }
}

function render() {
  var root = $('#report-content');
  var semester = periodeSemester();

  /* === GURU === */
  if (U.role_id === 2) {
    var kids = siswaBoleh().filter(function (s) { return s.status === 'active'; });
    var tersimpan = kids.filter(function (s) { return !!laporanSiswa(s.student_id, semester); }).length;
    var siapAjukan = kids.filter(function (s) {
      var r = laporanSiswa(s.student_id, semester);
      return r && (r.status === 'draft' || r.status === 'revision');
    }).length;

    if (!_activeStudentId && kids.length) _activeStudentId = kids[0].student_id;

    root.innerHTML =
      '<div class="page-header no-print">' +
        '<div class="page-header-copy">' +
          '<h1>Laporan perkembangan semester</h1>' +
          '<p>Kelas ' + esc(kelasGuru()) + ' · Semester ' + esc(semester) + ' · ' + tersimpan + ' dari ' + kids.length + ' siswa tersimpan.</p>' +
        '</div>' +
        '<div class="page-header-actions">' +
          '<button type="button" class="btn" id="ajukan-semua"' + (!siapAjukan ? ' disabled' : '') + '>Ajukan laporan ke Kepala Sekolah</button>' +
        '</div>' +
      '</div>' +
      (kids.length
        ? '<section class="card no-print">' +
            '<div class="card-head"><h2>Pilih siswa</h2><span class="meta">Simpan seluruh draft sebelum mengajukan verifikasi</span></div>' +
            '<div class="report-student-grid">' +
              kids.map(function (s) {
                var r = laporanSiswa(s.student_id, semester);
                var on = _activeStudentId === s.student_id;
                return '<button type="button" class="report-student-btn' + (on ? ' active' : '') + '" data-open-report="' + s.student_id + '">' +
                  '<div class="student-cell">' + fotoSiswa(s.student_id, 'sm') + '<div class="student-cell-text"><b>' + esc(s.full_name) + '</b><span class="meta tnum">NIS ' + esc(s.student_number) + '</span></div></div>' +
                  statusBadgeLaporan(r) +
                '</button>';
              }).join('') +
            '</div>' +
          '</section><div id="report-editor" class="stack"></div>'
        : emptyState('student', 'Belum ada siswa aktif di kelas ini', 'Tambahkan siswa pada menu Data Siswa untuk mulai menyusun laporan semester.'));

    var ajukan = $('#ajukan-semua');
    if (ajukan) {
      ajukan.onclick = function () {
        var missing = kids.filter(function (s) { return !laporanSiswa(s.student_id, semester); });
        if (missing.length) {
          return toast('Simpan laporan seluruh siswa terlebih dahulu: ' + missing.map(function (s) { return s.full_name; }).join(', '), true);
        }
        konfirmasi('Ajukan seluruh draft laporan semester ' + kelasGuru() + ' untuk ditinjau Kepala Sekolah?', function () {
          kids.forEach(function (s) {
            var r = laporanSiswa(s.student_id, semester);
            if (r && (r.status === 'draft' || r.status === 'revision')) {
              r.status = 'pending';
              r.submitted_at = waktuSekarang();
            }
          });
          save();
          toast('Seluruh laporan diajukan ke Kepala Sekolah.');
        }, { yesLabel: 'Ajukan laporan' });
      };
    }

    $$('[data-open-report]', root).forEach(function (b) {
      b.onclick = function () {
        _activeStudentId = +b.dataset.openReport;
        render();
      };
    });

    var activeKid = kids.find(function (s) { return s.student_id === _activeStudentId; });
    if (activeKid) renderEditorGuru(activeKid, semester);
    return;
  }

  /* === ORANG TUA === */
  var reports = (db.student_reports || []).filter(function (r) {
    return r.status === 'approved' && idBoleh().indexOf(r.student_id) >= 0;
  });

  if (!reports.length) {
    root.innerHTML =
      '<div class="page-header no-print"><div class="page-header-copy"><h1>Laporan perkembangan anak</h1><p>Rapor resmi semester yang telah disetujui Kepala Sekolah TK Telkom Mojokerto.</p></div></div>' +
      emptyState('fileText', 'Belum ada laporan semester tersedia', 'Laporan perkembangan semester akan muncul di sini setelah disusun oleh guru dan disetujui oleh Kepala Sekolah.');
    return;
  }

  if (!_activeParentReportId || !reports.some(function (r) { return r.report_id === _activeParentReportId; })) {
    _activeParentReportId = reports[0].report_id;
  }
  var activeRep = reports.find(function (r) { return r.report_id === _activeParentReportId; }) || reports[0];

  root.innerHTML =
    '<div class="page-header no-print">' +
      '<div class="page-header-copy"><h1>Laporan perkembangan anak</h1><p>Dokumen resmi semester yang siap disimpan sebagai PDF atau dicetak.</p></div>' +
      '<div class="page-header-actions"><button type="button" class="btn" id="download-report">' + icon('printer', 18) + '<span>Unduh / Cetak PDF</span></button></div>' +
    '</div>' +
    (reports.length > 1
      ? '<div class="tabs no-print" role="tablist">' + reports.map(function (r) {
          var on = r.report_id === activeRep.report_id;
          return '<button type="button" class="tab-btn' + (on ? ' active' : '') + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-parent-report="' + r.report_id + '">' +
            esc(siswa(r.student_id).full_name) + ' · ' + esc(r.semester) +
          '</button>';
        }).join('') + '</div>'
      : '') +
    '<div id="parent-report-view">' + renderReportCard(activeRep, false) + '</div>';

  var dl = $('#download-report');
  if (dl) dl.onclick = function () { window.print(); };

  $$('[data-parent-report]', root).forEach(function (b) {
    b.onclick = function () {
      _activeParentReportId = +b.dataset.parentReport;
      render();
    };
  });
}

if (U) render();

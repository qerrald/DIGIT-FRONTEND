/* Verifikasi laporan semester oleh Kepala Sekolah — Master-Detail Split Layout + Sticky Decision Bar */
'use strict';

var _verifTab = 'pending';
var _selectedReportId = null;

function labelStatusLaporan(status) {
  return ({ pending: 'Menunggu tinjauan', approved: 'Disetujui', revision: 'Perlu revisi', draft: 'Draft' })[status] || status || '-';
}

function kelasLaporan(r) {
  var st = siswa(r.student_id);
  return (r.class_name || st.class_name || '-') + ' · ' + (r.semester || '-');
}

function render() {
  var root = $('#report-content');
  if (!root) return;

  var reports = (db.student_reports || []).slice().sort(function (a, b) {
    return String(b.submitted_at || b.verified_at || '').localeCompare(String(a.submitted_at || a.verified_at || ''));
  });
  var pending = reports.filter(function (r) { return r.status === 'pending'; });
  var history = reports.filter(function (r) { return r.status === 'approved' || r.status === 'revision'; });
  var list = _verifTab === 'pending' ? pending : history;

  if (_selectedReportId && !list.some(function (r) { return r.report_id === _selectedReportId; })) {
    _selectedReportId = null;
  }
  if (!_selectedReportId && list.length && window.innerWidth >= 1024) {
    _selectedReportId = list[0].report_id;
  }

  var activeReport = list.find(function (r) { return r.report_id === _selectedReportId; }) || null;

  var queueHtml = list.length
    ? list.map(function (r) {
        var st = siswa(r.student_id);
        var on = activeReport && activeReport.report_id === r.report_id;
        return '<button type="button" class="review-queue-item' + (on ? ' active' : '') + '" data-select-report="' + r.report_id + '">' +
          '<div class="student-cell">' + fotoSiswa(st.student_id, 'sm') +
            '<div class="student-cell-text"><b>' + esc(st.full_name) + '</b>' +
            '<span class="meta">' + esc(kelasLaporan(r)) + '</span>' +
            '<span class="meta">' + (r.submitted_at ? 'Diajukan ' + tgl(r.submitted_at) : 'Belum ada tanggal') + '</span></div>' +
          '</div>' +
          badge('verification_status', r.status) +
        '</button>';
      }).join('')
    : emptyState(
        'sealCheck',
        _verifTab === 'pending' ? 'Semua laporan sudah ditinjau' : 'Belum ada riwayat tinjauan',
        _verifTab === 'pending' ? 'Belum ada laporan semester baru dari guru yang menunggu persetujuan.' : 'Laporan yang sudah disetujui atau dikembalikan untuk revisi akan tercatat di sini.'
      );

  var detailHtml = '';
  if (activeReport) {
    var canReview = activeReport.status === 'pending';
    detailHtml =
      '<div class="stack" style="gap:var(--s-4)">' +
        renderReportCard(activeReport, false) +
        (canReview
          ? '<div class="review-decision-bar no-print">' +
              '<div><b>Keputusan Kepala Sekolah</b><p class="muted">Laporan yang disetujui langsung tersedia bagi orang tua.</p></div>' +
              '<div class="actions">' +
                '<button type="button" class="btn danger" id="revisi-report">Minta revisi</button>' +
                '<button type="button" class="btn" id="setuju-report">Setujui laporan</button>' +
              '</div>' +
            '</div>'
          : '<div class="info-note">Status arsip: <b>' + esc(labelStatusLaporan(activeReport.status)) + '</b>' + (activeReport.revision_note ? ' · Catatan revisi: ' + esc(activeReport.revision_note) : '') + '</div>') +
      '</div>';
  } else {
    detailHtml = emptyState('fileText', 'Pilih laporan untuk ditinjau', 'Klik salah satu nama siswa di daftar sebelah kiri untuk memeriksa ringkasan nilai, kehadiran, dan portofolio.');
  }

  root.innerHTML =
    '<div class="page-header no-print">' +
      '<div class="page-header-copy">' +
        '<h1>Verifikasi laporan semester</h1>' +
        '<p>Periksa capaian perkembangan, kehadiran, dan karya murid sebelum diteruskan kepada orang tua.</p>' +
      '</div>' +
    '</div>' +
    '<div class="tabs no-print" role="tablist">' +
      '<button type="button" class="tab-btn' + (_verifTab === 'pending' ? ' active' : '') + '" role="tab" aria-selected="' + (_verifTab === 'pending' ? 'true' : 'false') + '" data-vtab="pending">Menunggu tinjauan <span class="tab-count">' + pending.length + '</span></button>' +
      '<button type="button" class="tab-btn' + (_verifTab === 'history' ? ' active' : '') + '" role="tab" aria-selected="' + (_verifTab === 'history' ? 'true' : 'false') + '" data-vtab="history">Riwayat tinjauan <span class="tab-count">' + history.length + '</span></button>' +
    '</div>' +
    '<div class="review-workspace">' +
      '<aside class="review-sidebar no-print">' + queueHtml + '</aside>' +
      '<section id="review-panel">' + detailHtml + '</section>' +
    '</div>';

  $$('[data-vtab]', root).forEach(function (b) {
    b.onclick = function () {
      _verifTab = b.dataset.vtab;
      _selectedReportId = null;
      render();
    };
  });

  $$('[data-select-report]', root).forEach(function (b) {
    b.onclick = function () {
      _selectedReportId = +b.dataset.selectReport;
      render();
      if (window.innerWidth < 1024) {
        var panel = $('#review-panel');
        if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
  });

  var approve = $('#setuju-report');
  if (approve && activeReport) {
    approve.onclick = function () {
      if (activeReport.status !== 'pending') return toast('Laporan ini sudah diproses.', true);
      approve.disabled = true;
      api('POST', '/api/reports/' + activeReport.report_id + '/verify', { decision: 'approved' })
        .then(function (res) {
          toast(res.message || 'Laporan disetujui dan kini dapat dilihat orang tua.');
          _selectedReportId = null;
          segarkan();
        })
        .catch(function (err) {
          approve.disabled = false;
          toast(err.message || 'Gagal menyetujui laporan.', true);
        });
    };
  }

  var revise = $('#revisi-report');
  if (revise && activeReport) {
    revise.onclick = function () {
      if (activeReport.status !== 'pending') return toast('Laporan ini sudah diproses.', true);
      bukaForm('Catatan revisi laporan', [
        { name: 'note', label: 'Catatan revisi untuk guru', type: 'textarea', required: true, placeholder: 'Jelaskan indikator atau bagian yang perlu dilengkapi...' }
      ], {}, function (v) {
        return api('POST', '/api/reports/' + activeReport.report_id + '/verify', {
          decision: 'revision',
          revision_note: v.note
        }).then(function (res) {
          toast(res.message || 'Laporan dikembalikan kepada guru untuk revisi.');
          _selectedReportId = null;
          return '';
        }).catch(function (err) { return err.message || 'Gagal mengirim revisi laporan.'; });
      }, { submitLabel: 'Kirim catatan revisi' });
    };
  }
}

if (U) render();

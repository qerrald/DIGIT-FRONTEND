/* absensi.html : Batch Daily Roll-Call untuk Guru + Riwayat Absensi (P-SPEC 4.1 - 4.3) */
'use strict';

var _attTab = 'rollcall';
var _rcDraft = {};

function muatDraftRollCall(tanggal) {
  _rcDraft = {};
  var kids = siswaBoleh().filter(function (s) { return s.status === 'active'; });
  kids.forEach(function (s) {
    var existing = db.attendance.find(function (a) { return a.student_id === s.student_id && a.attendance_date === tanggal; });
    _rcDraft[s.student_id] = {
      status: existing ? existing.attendance_status : 'present',
      notes: existing ? (existing.notes || '') : '',
      saved: !!existing
    };
  });
}

function renderRollCall() {
  var host = $('#rollcall-rows');
  if (!host || U.role_id !== 2) return;
  var kids = siswaBoleh().filter(function (s) { return s.status === 'active'; });
  if (!kids.length) {
    host.innerHTML = emptyState('student', 'Belum ada siswa aktif di kelas ini', 'Tambahkan data siswa pada menu Data Siswa terlebih dahulu.');
    return;
  }
  var opts = [
    ['present', 'Hadir'],
    ['excused', 'Izin'],
    ['sick', 'Sakit'],
    ['absent', 'Alpha']
  ];
  host.innerHTML = kids.map(function (s) {
    var d = _rcDraft[s.student_id] || { status: 'present', notes: '', saved: false };
    return '<article class="rollcall-row" data-sid="' + s.student_id + '">' +
      '<div class="student-cell">' + fotoSiswa(s.student_id) +
        '<div class="student-cell-text"><b>' + esc(s.full_name) + '</b>' +
        '<span class="meta tnum">NIS ' + esc(s.student_number) + (d.saved ? ' · Sudah tercatat' : '') + '</span></div>' +
      '</div>' +
      '<div class="att-pills" role="group" aria-label="Status kehadiran ' + esc(s.full_name) + '">' +
        opts.map(function (o) {
          var on = d.status === o[0];
          return '<button type="button" class="att-pill" data-st="' + o[0] + '" data-rc-sid="' + s.student_id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + o[1] + '</button>';
        }).join('') +
      '</div>' +
      '<div class="rollcall-note">' +
        '<label class="sr-only" for="rc-note-' + s.student_id + '">Keterangan ' + esc(s.full_name) + '</label>' +
        '<input id="rc-note-' + s.student_id + '" type="text" data-rc-note="' + s.student_id + '" value="' + esc(d.notes) + '" placeholder="Keterangan (opsional)">' +
      '</div>' +
    '</article>';
  }).join('');
}

function renderHistory() {
  var f = sessionStorage.getItem('f_att') || '';
  var fs = ($('#filter-status') && $('#filter-status').value) || '';
  var guru = U.role_id === 2;
  var rows = dataBoleh(db.attendance)
    .filter(function (a) { return (!f || String(a.student_id) === f) && (!fs || a.attendance_status === fs); })
    .sort(function (a, b) { return b.attendance_date.localeCompare(a.attendance_date); });

  $('#rows').innerHTML = rows.length
    ? rows.map(function (a) {
        var st = siswa(a.student_id);
        return '<tr>' +
          '<td data-label="Tanggal" class="tnum">' + tgl(a.attendance_date) + '</td>' +
          '<td class="cell-primary"><div class="student-cell">' + fotoSiswa(a.student_id) + '<div class="student-cell-text"><b>' + esc(st.full_name) + '</b><span class="meta">' + esc(st.class_name) + '</span></div></div></td>' +
          '<td data-label="Kelas">' + esc(st.class_name) + '</td>' +
          '<td data-label="Status">' + badge('attendance_status', a.attendance_status) + '</td>' +
          '<td data-label="Keterangan">' + esc(a.notes || '-') + '</td>' +
          (guru ? '<td class="cell-actions"><div class="actions"><button type="button" class="btn ghost sm" data-aksi="ubah" data-id="' + a.attendance_id + '">Ubah</button></div></td>' : '') +
        '</tr>';
      }).join('')
    : '<tr class="row-empty"><td colspan="' + (guru ? 6 : 5) + '">' + emptyState('calendarCheck', 'Belum ada riwayat absensi', 'Catatan kehadiran yang cocok dengan filter akan tampil di sini.') + '</td></tr>';
}

function render() {
  var guru = U.role_id === 2;
  var pr = $('#panel-rollcall'), ph = $('#panel-history');
  if (guru) {
    if (pr) pr.hidden = _attTab !== 'rollcall';
    if (ph) ph.hidden = _attTab !== 'history';
    renderRollCall();
  } else {
    if (pr) pr.hidden = true;
    if (ph) ph.hidden = false;
  }
  renderHistory();
}

function formAtt(r) {
  var baru = !r.attendance_id;
  bukaForm(baru ? 'Catat absensi siswa' : 'Ubah absensi', [
    { name: 'student_id', label: 'Siswa', type: 'select', options: opsiSiswa(), blank: 'Pilih siswa', required: true },
    { name: 'attendance_date', label: 'Tanggal', type: 'date', required: true },
    { name: 'attendance_status', label: 'Status kehadiran', type: 'segmented', options: Object.keys(L.attendance_status).map(function (k) { return [k, L.attendance_status[k]]; }), required: true },
    { name: 'notes', label: 'Keterangan', placeholder: 'Contoh: Demam, izin acara keluarga' }
  ], r, function (d) {
    if (d.attendance_date > hariIni()) return 'Tanggal absensi tidak boleh di masa depan.';
    if (db.attendance.some(function (a) { return a.student_id === +d.student_id && a.attendance_date === d.attendance_date && a.attendance_id !== r.attendance_id; })) {
      return 'Absensi siswa pada tanggal tersebut sudah tercatat.';
    }
    var isi = { student_id: +d.student_id, attendance_date: d.attendance_date, attendance_status: d.attendance_status, notes: d.notes };
    if (baru) db.attendance.push(Object.assign({ attendance_id: newId(), recorded_by: U.user_id }, isi));
    else Object.assign(r, isi);
    save();
    if ($('#rc-date')) muatDraftRollCall($('#rc-date').value || hariIni());
    toast('Absensi berhasil disimpan.');
  }, { submitLabel: 'Simpan absensi' });
}

(function () {
  if (!U) return;
  var guru = U.role_id === 2;
  $$('.guru-only').forEach(function (el) { el.hidden = !guru; });
  pasangFilter('f_att');

  var fs = $('#filter-status');
  if (fs) fs.onchange = renderHistory;

  if (guru) {
    var sub = $('#att-subtitle');
    if (sub) sub.textContent = 'Catat kehadiran seluruh murid ' + kelasGuru() + ' sekaligus atau lihat riwayat.';

    var rcDate = $('#rc-date');
    if (rcDate) {
      rcDate.value = hariIni();
      rcDate.max = hariIni();
      muatDraftRollCall(rcDate.value);
      rcDate.onchange = function () {
        if (rcDate.value > hariIni()) {
          toast('Tanggal absensi tidak boleh di masa depan.', true);
          rcDate.value = hariIni();
        }
        muatDraftRollCall(rcDate.value);
        renderRollCall();
      };
    }

    var tabs = $('#att-tabs');
    if (tabs) {
      tabs.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-tab]');
        if (!b) return;
        _attTab = b.dataset.tab;
        $$('button[data-tab]', tabs).forEach(function (x) {
          var on = x === b;
          x.classList.toggle('active', on);
          x.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        render();
      });
    }

    var allPres = $('#rc-all-present');
    if (allPres) allPres.onclick = function () {
      Object.keys(_rcDraft).forEach(function (sid) { _rcDraft[sid].status = 'present'; });
      renderRollCall();
      toast('Semua siswa ditandai Hadir. Klik Simpan untuk mencatat.');
    };

    var rcSave = $('#rc-save');
    if (rcSave) rcSave.onclick = function () {
      var tanggal = ($('#rc-date') && $('#rc-date').value) || hariIni();
      if (tanggal > hariIni()) return toast('Tanggal absensi tidak boleh di masa depan.', true);
      var kids = siswaBoleh().filter(function (s) { return s.status === 'active'; });
      if (!kids.length) return toast('Tidak ada siswa aktif di kelas ini.', true);
      kids.forEach(function (s) {
        var d = _rcDraft[s.student_id] || { status: 'present', notes: '' };
        var existing = db.attendance.find(function (a) { return a.student_id === s.student_id && a.attendance_date === tanggal; });
        if (existing) {
          existing.attendance_status = d.status;
          existing.notes = d.notes.trim();
          existing.recorded_by = U.user_id;
        } else {
          db.attendance.push({
            attendance_id: newId(),
            student_id: s.student_id,
            recorded_by: U.user_id,
            attendance_date: tanggal,
            attendance_status: d.status,
            notes: d.notes.trim()
          });
        }
      });
      save();
      muatDraftRollCall(tanggal);
      toast('Absensi ' + kids.length + ' siswa tanggal ' + tgl(tanggal) + ' tersimpan.');
      segarkan();
    };

    $('#rollcall-rows').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-rc-sid]');
      if (!btn) return;
      var sid = btn.dataset.rcSid;
      if (!_rcDraft[sid]) _rcDraft[sid] = { status: 'present', notes: '' };
      _rcDraft[sid].status = btn.dataset.st;
      var row = btn.closest('.rollcall-row');
      $$('.att-pill', row).forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
    });

    $('#rollcall-rows').addEventListener('input', function (e) {
      var inp = e.target.closest('input[data-rc-note]');
      if (!inp) return;
      var sid = inp.dataset.rcNote;
      if (!_rcDraft[sid]) _rcDraft[sid] = { status: 'present', notes: '' };
      _rcDraft[sid].notes = inp.value;
    });
  }

  var btnAdd = $('#btn-tambah');
  if (btnAdd) btnAdd.onclick = function () { formAtt({ attendance_date: hariIni(), attendance_status: 'present' }); };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-aksi="ubah"]');
    if (b) formAtt(cari(db.attendance, 'attendance_id', b.dataset.id));
  });

  render();
})();

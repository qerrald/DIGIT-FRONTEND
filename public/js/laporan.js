/* laporan.html : Pilih data, ambil data, tampilkan & cetak laporan umum sekolah (P-SPEC 6.1 - 6.3) */
'use strict';

var JENIS = {
  summary: 'Ringkasan sekolah',
  students: 'Data siswa',
  development: 'Perkembangan anak',
  attendance: 'Rekap absensi',
  activities: 'Kegiatan pembelajaran',
  portfolios: 'Portofolio karya'
};

function dalam(d, dari, sampai) {
  d = String(d || '').slice(0, 10);
  return (!dari || d >= dari) && (!sampai || d <= sampai);
}

function tabel(kepala, baris) {
  return '<div class="table-wrap has-cards"><table class="r-table"><thead><tr>' +
    kepala.map(function (k) { return '<th>' + k + '</th>'; }).join('') +
    '</tr></thead><tbody>' +
    (baris.length
      ? baris.map(function (r) {
          return '<tr>' + r.map(function (c, i) {
            return '<td' + (i === 0 ? ' class="cell-primary"' : ' data-label="' + esc(kepala[i]) + '"') + '>' + c + '</td>';
          }).join('') + '</tr>';
        }).join('')
      : '<tr class="row-empty"><td colspan="' + kepala.length + '">' + emptyState('chartBar', 'Tidak ada data pada periode ini', 'Perluas rentang tanggal atau pilih kategori laporan lain.') + '</td></tr>') +
  '</tbody></table></div>';
}

function ambil(dari, sampai) {
  return {
    dev: db.development.filter(function (d) { return dalam(d.record_date, dari, sampai); }),
    att: db.attendance.filter(function (a) { return dalam(a.attendance_date, dari, sampai); }),
    act: db.activities.filter(function (a) { return dalam(a.activity_date, dari, sampai); }),
    por: db.portfolios.filter(function (p) { return dalam(p.uploaded_at, dari, sampai); })
  };
}

function bagian(jenis, data) {
  if (jenis === 'students') {
    return tabel(['Nama siswa', 'NIS', 'Kelas', 'Jenis kelamin', 'Status'], db.students.map(function (s) {
      return ['<b>' + esc(s.full_name) + '</b>', esc(s.student_number), esc(s.class_name), esc(L.gender[s.gender]), badge('student_status', s.status)];
    }));
  }
  if (jenis === 'development') {
    return tabel(['Tanggal', 'Siswa', 'Aspek', 'Penilaian', 'Status'], data.dev.map(function (d) {
      return [tgl(d.record_date), '<b>' + esc(siswa(d.student_id).full_name) + '</b>', aspectTag(d.development_aspect), esc(d.assessment), badge('verification_status', d.verification_status)];
    }));
  }
  if (jenis === 'attendance') {
    return tabel(['Siswa', 'Kelas', 'Hadir', 'Izin', 'Sakit', 'Alpha', 'Total'], db.students.map(function (s) {
      var r = data.att.filter(function (a) { return a.student_id === s.student_id; });
      var c = function (k) { return r.filter(function (a) { return a.attendance_status === k; }).length; };
      return ['<b>' + esc(s.full_name) + '</b>', esc(s.class_name), c('present'), c('excused'), c('sick'), c('absent'), '<b>' + r.length + '</b>'];
    }));
  }
  if (jenis === 'activities') {
    return tabel(['Tanggal', 'Kegiatan', 'Deskripsi', 'Jumlah karya'], data.act.map(function (a) {
      return [tgl(a.activity_date), '<b>' + esc(a.activity_name) + '</b>', esc(a.description || '-'), db.portfolios.filter(function (p) { return p.activity_id === a.activity_id; }).length];
    }));
  }
  if (jenis === 'portfolios') {
    return tabel(['Diunggah', 'Judul karya', 'Kegiatan', 'Target', 'Status'], data.por.map(function (p) {
      return [tgl(p.uploaded_at), '<b>' + esc(p.title) + '</b>', esc(kegiatan(p.activity_id).activity_name), esc(targetPorto(p)), badge('verification_status', p.verification_status)];
    }));
  }
  return '';
}

function tampilkan(jenis, dari, sampai) {
  var data = ambil(dari, sampai);
  var html = '';
  if (jenis === 'summary') {
    var okDev = data.dev.filter(function (x) { return x.verification_status === 'approved'; }).length;
    html += '<section class="metric-ledger">' +
      '<div class="metric-cell"><span class="metric-label">Siswa aktif</span><b class="metric-value">' + db.students.filter(function (s) { return s.status === 'active'; }).length + '</b><span class="metric-sub">Seluruh kelas</span></div>' +
      '<div class="metric-cell"><span class="metric-label">Perkembangan</span><b class="metric-value">' + data.dev.length + '</b><span class="metric-sub">' + okDev + ' disetujui</span></div>' +
      '<div class="metric-cell"><span class="metric-label">Catatan absensi</span><b class="metric-value">' + data.att.length + '</b><span class="metric-sub">Kehadiran terekam</span></div>' +
      '<div class="metric-cell"><span class="metric-label">Kegiatan & karya</span><b class="metric-value">' + data.act.length + ' / ' + data.por.length + '</b><span class="metric-sub">Agenda / portofolio</span></div>' +
    '</section>';
    html += '<div class="stack" style="gap:12px"><h3>Data siswa</h3>' + bagian('students', data) + '</div>';
    html += '<div class="stack" style="gap:12px"><h3>Catatan perkembangan anak</h3>' + bagian('development', data) + '</div>';
    html += '<div class="stack" style="gap:12px"><h3>Rekap absensi</h3>' + bagian('attendance', data) + '</div>';
    html += '<div class="stack" style="gap:12px"><h3>Kegiatan pembelajaran</h3>' + bagian('activities', data) + '</div>';
    html += '<div class="stack" style="gap:12px"><h3>Portofolio karya</h3>' + bagian('portfolios', data) + '</div>';
  } else {
    html += bagian(jenis, data);
  }
  return html;
}

function renderLaporan() {
  var jenis = $('#jenis').value;
  var dari = $('#dari').value;
  var sampai = $('#sampai').value;
  if (dari && sampai && dari > sampai) {
    var er = $('#lap-error');
    er.textContent = 'Tanggal awal tidak boleh melebihi tanggal akhir.';
    er.hidden = false;
    return;
  }
  $('#lap-error').hidden = true;
  $('#hasil').innerHTML =
    '<section class="report-card">' +
      '<header class="report-letterhead">' +
        '<div class="student-cell" style="gap:14px">' +
          '<img src="/assets/logo.png" alt="Logo TK Telkom Mojokerto">' +
          '<div><h2 style="font-size:1.25rem">Laporan ' + esc(JENIS[jenis]) + '</h2>' +
          '<p class="muted">Periode: ' + (dari ? tgl(dari) : 'awal') + ' s.d. ' + (sampai ? tgl(sampai) : 'sekarang') + ' · Disusun oleh ' + esc(U.full_name) + ' · ' + tgl(hariIni()) + '</p></div>' +
        '</div>' +
      '</header>' +
      '<div class="stack" style="gap:20px">' + tampilkan(jenis, dari, sampai) + '</div>' +
    '</section>';
  var btnCetak = $('#btn-cetak');
  if (btnCetak) {
    btnCetak.hidden = false;
    btnCetak.innerHTML = icon('printer', 18) + '<span>Cetak / Simpan PDF</span>';
  }
}

(function () {
  if (!U) return;
  var sel = $('#jenis');
  sel.innerHTML = Object.keys(JENIS).map(function (k) { return '<option value="' + k + '">' + JENIS[k] + '</option>'; }).join('');
  $('#form-laporan').onsubmit = function (e) { e.preventDefault(); renderLaporan(); };
  $('#btn-cetak').onclick = function () { window.print(); };
  renderLaporan();
})();

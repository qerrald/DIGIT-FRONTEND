/* perkembangan.html : Input, ubah, filter 7 aspek, dan verifikasi (P-SPEC 3.1 - 3.5) */
'use strict';

var _aspekFilter = '';

function renderAspekChips() {
  var host = $('#aspek-chips');
  if (!host) return;
  host.innerHTML = '<button type="button" class="choice-chip' + (!_aspekFilter ? ' active' : '') + '" data-aspek="" aria-pressed="' + (!_aspekFilter ? 'true' : 'false') + '">Semua aspek</button>' +
    ASPEK.map(function (a) {
      var on = _aspekFilter === a;
      var st = ASPEK_STYLE[a] || { color: 'var(--brand-primary)' };
      return '<button type="button" class="choice-chip' + (on ? ' active' : '') + '" data-aspek="' + esc(a) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="aspect-dot" style="background:' + st.color + '" aria-hidden="true"></span>' + esc(a) +
      '</button>';
    }).join('');
}

function render() {
  var f = sessionStorage.getItem('f_dev') || '';
  var fs = ($('#filter-status') && $('#filter-status').value) || '';
  var guru = U.role_id === 2;
  var staff = U.role_id !== 3;
  var aksi = guru || U.role_id === 4;

  var rows = dataBoleh(db.development, true)
    .filter(function (d) {
      return (!f || String(d.student_id) === f) &&
             (!_aspekFilter || d.development_aspect === _aspekFilter) &&
             (!fs || d.verification_status === fs);
    })
    .sort(function (a, b) { return b.record_date.localeCompare(a.record_date); });

  var cols = 4 + (staff ? 1 : 0) + (aksi ? 1 : 0);

  $('#rows').innerHTML = rows.length
    ? rows.map(function (d) {
        return '<tr>' +
          '<td data-label="Tanggal" class="tnum">' + tgl(d.record_date) + '</td>' +
          '<td class="cell-primary"><div class="student-cell">' + fotoSiswa(d.student_id) +
            '<div class="student-cell-text"><b>' + esc(siswa(d.student_id).full_name) + '</b><span class="meta">oleh ' + esc(pengguna(d.created_by).full_name) + '</span></div>' +
          '</div></td>' +
          '<td data-label="Aspek">' + aspectTag(d.development_aspect) + '</td>' +
          '<td data-label="Pengamatan" class="cell-body"><p class="measure">' + esc(d.assessment) + '</p>' +
            (d.revision_note && staff ? '<div class="note">Catatan revisi: ' + esc(d.revision_note) + '</div>' : '') +
          '</td>' +
          (staff ? '<td data-label="Status">' + badge('verification_status', d.verification_status) + '</td>' : '') +
          (aksi ? '<td class="cell-actions"><div class="actions">' +
            (guru ? '<button type="button" class="btn ghost sm" data-aksi="ubah" data-id="' + d.development_id + '">Ubah</button>' : '') +
            tombolVerif('dev', d) +
          '</div></td>' : '') +
        '</tr>';
      }).join('')
    : '<tr class="row-empty"><td colspan="' + cols + '">' +
        emptyState('sparkle', 'Belum ada catatan perkembangan', guru ? 'Catat observasi murid pada salah satu dari tujuh aspek perkembangan.' : 'Belum ada catatan perkembangan yang cocok dengan filter ini.', guru ? '<button type="button" class="btn sm" id="empty-add-dev">+ Catatan baru</button>' : '') +
      '</td></tr>';

  var emptyBtn = $('#empty-add-dev');
  if (emptyBtn) emptyBtn.onclick = function () { formDev({ record_date: hariIni() }); };
}

function formDev(r) {
  var baru = !r.development_id;
  bukaForm(baru ? 'Catatan perkembangan baru' : 'Ubah catatan perkembangan', [
    { name: 'student_id', label: 'Siswa', type: 'select', options: opsiSiswa(), blank: 'Pilih siswa', required: true },
    { name: 'record_date', label: 'Tanggal pengamatan', type: 'date', required: true },
    { name: 'development_aspect', label: 'Aspek perkembangan', type: 'chips', options: ASPEK.map(function (a) { return [a, a]; }), required: true },
    { name: 'assessment', label: 'Catatan pengamatan', type: 'textarea', required: true, placeholder: 'Tuliskan perilaku, pencapaian, atau stimulasi yang diamati...', hint: 'Setelah disimpan, catatan menunggu verifikasi Kepala Sekolah sebelum tampil ke orang tua.' }
  ], r, function (d) {
    if (d.record_date > hariIni()) return 'Tanggal pengamatan tidak boleh di masa depan.';
    var payload = {
      student_id: +d.student_id,
      record_date: d.record_date,
      development_aspect: d.development_aspect,
      assessment: d.assessment
    };
    return api(baru ? 'POST' : 'PUT', baru ? '/api/development' : '/api/development/' + r.development_id, payload)
      .then(function (res) {
        toast(res.message || 'Catatan disimpan dan menunggu verifikasi Kepala Sekolah.');
        return '';
      })
      .catch(function (err) { return err.message || 'Catatan perkembangan gagal disimpan.'; });
  }, { submitLabel: baru ? 'Simpan catatan' : 'Simpan perubahan' });
}

(function () {
  if (!U) return;
  var guru = U.role_id === 2, staff = U.role_id !== 3, aksi = guru || U.role_id === 4;
  $$('.guru-only').forEach(function (el) { el.hidden = !guru; });
  $$('.staff-only').forEach(function (el) { el.hidden = !staff; });
  $$('.aksi-col').forEach(function (el) { el.hidden = !aksi; });
  pasangFilter('f_dev');
  renderAspekChips();

  var fs = $('#filter-status');
  if (fs) fs.onchange = render;

  $('#aspek-chips').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-aspek]');
    if (!b) return;
    _aspekFilter = b.dataset.aspek;
    renderAspekChips();
    render();
  });

  $('#btn-tambah').onclick = function () { formDev({ record_date: hariIni() }); };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-aksi]');
    if (!b) return;
    if (b.dataset.aksi === 'ubah') formDev(cari(db.development, 'development_id', b.dataset.id));
    else aksiVerifikasi(b.dataset.aksi, b.dataset.id, b.dataset.tipe);
  });

  render();
})();

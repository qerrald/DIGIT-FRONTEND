/* data-siswa.html : Data siswa (P-SPEC 2.1 - 2.4). Admin dan Guru mengelola; Kepala Sekolah hanya melihat. */
'use strict';

function bisaKelola() { return U.role_id === 1 || U.role_id === 2; }

function render() {
  var q = ($('#cari').value || '').toLowerCase();
  var fk = ($('#filter-kelas') && $('#filter-kelas').value) || '';
  var fs = ($('#filter-status') && $('#filter-status').value) || '';
  var kelola = bisaKelola();

  var rows = siswaBoleh().filter(function (s) {
    return (s.full_name + ' ' + s.student_number).toLowerCase().indexOf(q) >= 0 &&
           (!fk || s.class_name === fk) &&
           (!fs || s.status === fs);
  });

  $('#rows').innerHTML = rows.length
    ? rows.map(function (s) {
        var waliList = db.student_guardians.filter(function (g) { return g.student_id === s.student_id; })
          .map(function (g) { return pengguna(g.user_id).full_name + ' (' + L.relationship[g.relationship] + ')'; });
        var waliHtml = waliList.length
          ? esc(waliList.join(', '))
          : '<span class="meta">Belum terhubung</span>';

        return '<tr>' +
          '<td class="cell-primary"><div class="student-cell">' + fotoSiswa(s.student_id) +
            '<div class="student-cell-text"><b>' + esc(s.full_name) + '</b><span class="meta">' + esc(umur(s.birth_date)) + '</span></div>' +
          '</div></td>' +
          '<td data-label="NIS" class="tnum">' + esc(s.student_number) + '</td>' +
          '<td data-label="Kelas">' + esc(s.class_name) + '</td>' +
          '<td data-label="Jenis kelamin">' + esc(L.gender[s.gender]) + '</td>' +
          '<td data-label="Tanggal lahir" class="tnum">' + tgl(s.birth_date) + '</td>' +
          '<td data-label="Wali">' + waliHtml + '</td>' +
          '<td data-label="Status">' + badge('student_status', s.status) + '</td>' +
          (kelola ? '<td class="cell-actions"><div class="actions">' +
            '<button type="button" class="btn ghost sm" data-aksi="ubah" data-id="' + s.student_id + '">Ubah</button>' +
            '<button type="button" class="btn danger sm" data-aksi="hapus" data-id="' + s.student_id + '">Hapus</button>' +
          '</div></td>' : '') +
        '</tr>';
      }).join('')
    : '<tr class="row-empty"><td colspan="' + (kelola ? 8 : 7) + '">' +
        emptyState('student', 'Tidak ada data siswa ditemukan', 'Ubah kata kunci pencarian atau tambahkan peserta didik baru.') +
      '</td></tr>';
}

function formSiswa(s) {
  var baru = !s.student_id;
  var kelasOpts = U.role_id === 2
    ? [[kelasGuru(), kelasGuru()]]
    : daftarKelas().concat(['TK A', 'TK B']).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).sort().map(function (k) { return [k, k]; });

  bukaForm(baru ? 'Tambah siswa baru' : 'Ubah data siswa', [
    { name: 'full_name', label: 'Nama lengkap', required: true, placeholder: 'Nama lengkap peserta didik' },
    { name: 'student_number', label: 'Nomor Induk Siswa (NIS)', required: true, inputmode: 'numeric', placeholder: 'Contoh: 1004' },
    { name: 'class_name', label: 'Kelas', type: 'select', options: kelasOpts, required: true },
    { name: 'birth_date', label: 'Tanggal lahir', type: 'date', required: true },
    { name: 'gender', label: 'Jenis kelamin', type: 'segmented', options: Object.keys(L.gender).map(function (k) { return [k, L.gender[k]]; }), required: true },
    { name: 'status', label: 'Status siswa', type: 'segmented', options: Object.keys(L.student_status).map(function (k) { return [k, L.student_status[k]]; }), required: true },
    { name: 'photo', label: 'Foto siswa', type: 'file', hint: 'Format JPG atau PNG, maksimal 500 KB.' }
  ], baru ? { gender: 'female', status: 'active', class_name: U.role_id === 2 ? kelasGuru() : kelasOpts[0][0] } : s, function (d) {
    if (db.students.some(function (x) { return x.student_number === d.student_number && x.student_id !== s.student_id; })) {
      return 'Siswa dengan NIS tersebut sudah terdaftar.';
    }
    if (d.birth_date > hariIni()) return 'Tanggal lahir tidak boleh di masa depan.';

    var simpan = function (photo) {
      var isi = {
        full_name: d.full_name,
        student_number: d.student_number,
        class_name: d.class_name,
        birth_date: d.birth_date,
        gender: d.gender,
        status: d.status
      };
      if (photo) isi.photo_url = photo;
      if (baru) db.students.push(Object.assign({ student_id: newId(), photo_url: '' }, isi));
      else Object.assign(s, isi);
      save();
      toast(baru ? 'Data siswa ditambahkan.' : 'Data siswa diperbarui.');
    };

    if (d.photo) {
      if (!/^image\//.test(d.photo.type) || d.photo.size > 500 * 1024) return 'Foto harus berformat JPG/PNG dengan ukuran maksimal 500 KB.';
      return new Promise(function (resolve) {
        var r = new FileReader();
        r.onload = function () { simpan(r.result); resolve(); };
        r.onerror = function () { resolve('Foto gagal dibaca oleh browser.'); };
        r.readAsDataURL(d.photo);
      });
    }
    simpan(null);
  }, { submitLabel: baru ? 'Tambah siswa' : 'Simpan perubahan' });
}

(function () {
  if (!U) return;
  var kelola = bisaKelola();
  $$('.kelola-only').forEach(function (el) { el.hidden = !kelola; });
  var ci = $('#cari-ic'); if (ci) ci.outerHTML = icon('search', 18);

  var fk = $('#filter-kelas');
  if (fk) {
    if (U.role_id === 2) {
      $('#wrap-filter-kelas').hidden = true;
    } else {
      fk.innerHTML = '<option value="">Semua kelas</option>' + daftarKelas().map(function (k) { return '<option value="' + esc(k) + '">' + esc(k) + '</option>'; }).join('');
      fk.onchange = render;
    }
  }
  if ($('#filter-status')) $('#filter-status').onchange = render;

  $('#cari').oninput = render;
  $('#btn-tambah').onclick = function () { formSiswa({}); };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-aksi]');
    if (!b) return;
    var s = cari(db.students, 'student_id', b.dataset.id);
    if (!s) return;
    if (b.dataset.aksi === 'ubah') formSiswa(s);
    if (b.dataset.aksi === 'hapus') {
      var dipakai = [db.development, db.attendance, db.portfolios].some(function (l) { return l.some(function (r) { return r.student_id === s.student_id; }); });
      if (dipakai) return toast('Siswa tidak dapat dihapus karena sudah memiliki catatan atau portofolio.', true);
      konfirmasi('Hapus data siswa ' + s.full_name + '?', function () {
        db.students = db.students.filter(function (x) { return x.student_id !== s.student_id; });
        db.student_guardians = db.student_guardians.filter(function (g) { return g.student_id !== s.student_id; });
        save();
        toast('Data siswa dihapus.');
      }, { yesLabel: 'Hapus siswa', danger: true });
    }
  });

  render();
})();

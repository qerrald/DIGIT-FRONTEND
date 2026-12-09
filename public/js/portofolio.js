/* portofolio.html : Galeri Editorial 4:3, Filter Kegiatan/Status, Lightbox Diskusi, Verifikasi (P-SPEC 5.2 - 5.5) */
'use strict';

function render() {
  var guru = U.role_id === 2;
  var staff = U.role_id !== 3;
  var fk = ($('#filter-kegiatan') && $('#filter-kegiatan').value) || '';
  var fsis = staff ? (($('#filter-siswa') && $('#filter-siswa').value) || '') : '';
  var fs = staff ? (($('#filter-status') && $('#filter-status').value) || '') : '';
  var targetSiswa = fsis ? siswa(+fsis) : null;
  var adaFilter = !!(fk || fsis || fs);

  var rows = portofolioBoleh()
    .filter(function (p) {
      var matchKeg = !fk || String(p.activity_id) === fk;
      var matchSiswa = !fsis || String(p.student_id) === fsis || (p.class_name && targetSiswa && p.class_name === targetSiswa.class_name);
      var matchStatus = !fs || p.verification_status === fs;
      return matchKeg && matchSiswa && matchStatus;
    })
    .slice()
    .sort(function (a, b) { return String(b.uploaded_at).localeCompare(String(a.uploaded_at)); });

  var grid = $('#grid');
  if (!rows.length) {
    grid.innerHTML = '<div style="grid-column:1/-1">' +
      emptyState(
        'images',
        adaFilter ? 'Tidak ada karya yang cocok dengan filter' : 'Belum ada karya portofolio',
        adaFilter
          ? 'Ubah pilihan kegiatan, siswa, atau status verifikasi untuk melihat karya lainnya.'
          : (guru ? 'Unggah foto hasil karya murid dari kegiatan kelas agar dapat ditinjau kepala sekolah dan dinikmati orang tua.'
                  : 'Karya anak akan muncul di sini setelah diunggah guru dan disetujui kepala sekolah.'),
        guru && !adaFilter ? '<button type="button" class="btn sm" id="empty-add-por">+ Unggah karya pertama</button>' : ''
      ) + '</div>';
    var eb = $('#empty-add-por');
    if (eb) eb.onclick = function () { formPor({}); };
    return;
  }

  grid.innerHTML = rows.map(function (p) {
    var commentCount = (db.comments || []).filter(function (c) { return c.portfolio_id === p.portfolio_id; }).length;
    var canDiscuss = U.role_id === 2 || (U.role_id === 3 && p.verification_status === 'approved');
    var discussLabel = commentCount ? (commentCount + ' diskusi') : (canDiscuss ? 'Mulai diskusi' : '0 diskusi');
    var avatars = p.student_id
      ? fotoSiswa(p.student_id, 'sm')
      : '<div class="avatar-stack">' +
          (U.role_id === 3 ? siswaBoleh() : db.students.filter(function (s) { return s.class_name === p.class_name; }))
            .slice(0, 3).map(function (s) { return fotoSiswa(s.student_id, 'sm'); }).join('') +
        '</div>';

    return '<article class="work">' +
      '<button type="button" class="work-thumb" data-aksi="lihat" data-id="' + p.portfolio_id + '" aria-label="Buka karya ' + esc(p.title) + '">' +
        '<img src="' + esc(p.file_path) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async">' +
      '</button>' +
      '<div class="work-body">' +
        '<h3 class="work-title">' + esc(p.title) + '</h3>' +
        '<div class="feed-meta"><span>' + esc(kegiatan(p.activity_id).activity_name) + '</span><span>·</span><span>' + tgl(p.uploaded_at) + '</span></div>' +
        '<div class="student-cell" style="margin-top:2px">' + avatars + '<span class="muted">' + esc(targetPorto(p)) + '</span></div>' +
        (p.description ? '<p class="work-desc">' + esc(p.description) + '</p>' : '') +
        (staff ? '<div>' + badge('verification_status', p.verification_status) + '</div>' : '') +
        (p.revision_note && staff ? '<div class="note">Catatan revisi: ' + esc(p.revision_note) + '</div>' : '') +
        '<div class="work-foot">' +
          '<button type="button" class="btn subtle sm" data-aksi="lihat" data-id="' + p.portfolio_id + '">' + icon('message', 16) + '<span>' + discussLabel + '</span></button>' +
          '<div class="actions">' +
            tombolVerif('por', p) +
            (guru ? '<button type="button" class="btn ghost sm" data-aksi="ubah" data-id="' + p.portfolio_id + '">Ubah</button><button type="button" class="btn danger sm" data-aksi="hapus" data-id="' + p.portfolio_id + '">Hapus</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join('');
}

function formPor(p) {
  var baru = !p.portfolio_id;
  var nilai = Object.assign({}, p, { target: p.class_name ? 'class' : 'student' });
  bukaForm(baru ? 'Tambah karya murid' : 'Ubah karya murid', [
    { name: 'activity_id', label: 'Kegiatan', type: 'select', options: db.activities.map(function (a) { return [a.activity_id, a.activity_name + ' (' + tgl(a.activity_date) + ')']; }), blank: 'Pilih kegiatan', required: true },
    { name: 'title', label: 'Judul karya', required: true, placeholder: 'Contoh: Kolase daun kering' },
    { name: 'description', label: 'Cerita singkat karya', type: 'textarea', placeholder: 'Ceritakan proses belajar atau pencapaian anak...' },
    { name: 'target', label: 'Ditujukan untuk', type: 'segmented', options: [['student', 'Satu siswa'], ['class', 'Satu kelas']], required: true },
    { name: 'student_id', label: 'Siswa', type: 'select', options: opsiSiswa(), blank: 'Pilih siswa', required: true, when: { field: 'target', values: ['student'] } },
    { name: 'class_name', label: 'Kelas', type: 'select', options: (U.role_id === 2 ? [kelasGuru()] : daftarKelas()).filter(Boolean).map(function (k) { return [k, k]; }), blank: 'Pilih kelas', required: true, when: { field: 'target', values: ['class'] } },
    { name: 'file', label: baru ? 'Foto karya' : 'Ganti foto karya (opsional)', type: 'file', required: baru, hint: 'Format JPG, PNG, atau WebP (maks 5 MB). Setelah disimpan, karya menunggu verifikasi Kepala Sekolah.' }
  ], nilai, function (d) {
    if (d.file) {
      if (!/^image\/(jpeg|png|webp)$/.test(d.file.type)) {
        return 'File karya harus berupa gambar (JPG, PNG, atau WebP).';
      }
      if (d.file.size > 5 * 1024 * 1024) {
        return 'Ukuran foto karya maksimal 5 MB.';
      }
    }

    var fd = new FormData();
    fd.append('activity_id', String(+d.activity_id));
    fd.append('title', d.title);
    fd.append('description', d.description || '');
    fd.append('target', d.target);
    if (d.target === 'student') fd.append('student_id', String(+d.student_id));
    else fd.append('class_name', d.class_name || '');
    if (d.file) fd.append('file', d.file);

    return api('POST', baru ? '/api/portfolios' : '/api/portfolios/' + p.portfolio_id, fd)
      .then(function (res) {
        toast(res.message || 'Karya disimpan dan menunggu verifikasi Kepala Sekolah.');
        return '';
      })
      .catch(function (err) { return err.message || 'Karya portofolio gagal disimpan.'; });
  }, { submitLabel: baru ? 'Unggah karya' : 'Simpan perubahan' });
}

(function () {
  if (!U) return;
  $$('.guru-only').forEach(function (el) { el.hidden = U.role_id !== 2; });
  $$('.staff-only').forEach(function (el) { el.hidden = U.role_id === 3; });

  var fk = $('#filter-kegiatan');
  if (fk) {
    var qs = new URLSearchParams(location.search);
    var initKeg = qs.get('kegiatan') || '';
    fk.innerHTML = '<option value="">Semua kegiatan</option>' +
      db.activities.map(function (a) {
        return '<option value="' + a.activity_id + '"' + (String(a.activity_id) === initKeg ? ' selected' : '') + '>' + esc(a.activity_name) + ' (' + tgl(a.activity_date) + ')</option>';
      }).join('');
    fk.onchange = render;
  }
  var fsis = $('#filter-siswa');
  if (fsis && U.role_id !== 3) {
    fsis.innerHTML = '<option value="">Semua siswa</option>' +
      siswaBoleh().map(function (s) {
        return '<option value="' + s.student_id + '">' + esc(s.full_name) + (U.role_id === 4 ? ' (' + esc(s.class_name) + ')' : '') + '</option>';
      }).join('');
    fsis.onchange = render;
  }
  if ($('#filter-status')) $('#filter-status').onchange = render;

  $('#btn-tambah').onclick = function () { formPor({}); };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-aksi]');
    if (!b) return;
    var a = b.dataset.aksi;
    if (a === 'lihat') bukaGambar(cari(db.portfolios, 'portfolio_id', b.dataset.id));
    else if (a === 'ubah') formPor(cari(db.portfolios, 'portfolio_id', b.dataset.id));
    else if (a === 'hapus') {
      konfirmasi('Hapus karya ini dari portofolio?', function () {
        var pid = +b.dataset.id;
        return api('DELETE', '/api/portfolios/' + pid).then(function (res) {
          toast(res.message || 'Karya dihapus.');
        });
      }, { yesLabel: 'Hapus karya', danger: true });
    } else aksiVerifikasi(a, b.dataset.id, b.dataset.tipe);
  });

  render();
})();

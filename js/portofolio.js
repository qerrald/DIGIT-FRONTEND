/* portofolio.html : Galeri Editorial 4:3, Filter Kegiatan/Status, Lightbox Diskusi, Verifikasi (P-SPEC 5.2 - 5.5) */
'use strict';

function render() {
  var guru = U.role_id === 2;
  var staff = U.role_id !== 3;
  var fk = ($('#filter-kegiatan') && $('#filter-kegiatan').value) || '';
  var fs = ($('#filter-status') && $('#filter-status').value) || '';

  var rows = portofolioBoleh()
    .filter(function (p) {
      return (!fk || String(p.activity_id) === fk) && (!fs || p.verification_status === fs);
    })
    .slice()
    .sort(function (a, b) { return String(b.uploaded_at).localeCompare(String(a.uploaded_at)); });

  var grid = $('#grid');
  if (!rows.length) {
    grid.innerHTML = '<div style="grid-column:1/-1">' +
      emptyState(
        'images',
        'Belum ada karya portofolio',
        guru ? 'Unggah foto hasil karya murid dari kegiatan kelas agar dapat ditinjau kepala sekolah dan dinikmati orang tua.'
             : 'Karya anak akan muncul di sini setelah diunggah guru dan disetujui kepala sekolah.',
        guru ? '<button type="button" class="btn sm" id="empty-add-por">+ Unggah karya pertama</button>' : ''
      ) + '</div>';
    var eb = $('#empty-add-por');
    if (eb) eb.onclick = function () { formPor({}); };
    return;
  }

  grid.innerHTML = rows.map(function (p) {
    var commentCount = (db.comments || []).filter(function (c) { return c.portfolio_id === p.portfolio_id; }).length;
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
          '<button type="button" class="btn subtle sm" data-aksi="lihat" data-id="' + p.portfolio_id + '">' + icon('message', 16) + '<span>' + commentCount + ' diskusi</span></button>' +
          '<div class="actions">' +
            tombolVerif('por', p) +
            (guru ? '<button type="button" class="btn ghost sm" data-aksi="ubah" data-id="' + p.portfolio_id + '">Ubah</button><button type="button" class="btn danger sm" data-aksi="hapus" data-id="' + p.portfolio_id + '">Hapus</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join('');
}

function perkecil(file) {
  return new Promise(function (ok, gagal) {
    var fr = new FileReader();
    fr.onerror = gagal;
    fr.onload = function () {
      var img = new Image();
      img.onerror = gagal;
      img.onload = function () {
        var k = Math.min(1, 900 / Math.max(img.width, img.height));
        var c = document.createElement('canvas');
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        ok(c.toDataURL('image/jpeg', 0.78));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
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
    { name: 'file', label: baru ? 'Foto karya' : 'Ganti foto karya (opsional)', type: 'file', required: baru, hint: 'Setelah disimpan, karya menunggu verifikasi Kepala Sekolah.' }
  ], nilai, function (d) {
    var meta = {
      activity_id: +d.activity_id,
      title: d.title,
      description: d.description,
      student_id: d.target === 'student' ? +d.student_id : null,
      class_name: d.target === 'class' ? d.class_name : null,
      verification_status: 'pending',
      verified_by: null,
      revision_note: ''
    };
    var simpan = function (file, url) {
      if (file) Object.assign(meta, { file_path: url, file_name: file.name, file_type: 'image/jpeg' });
      if (baru) db.portfolios.push(Object.assign({ portfolio_id: newId(), uploaded_by: U.user_id, uploaded_at: waktuSekarang() }, meta));
      else Object.assign(p, meta);
      save();
      toast('Karya disimpan dan menunggu verifikasi Kepala Sekolah.');
    };
    if (!d.file) { simpan(null); return; }
    if (!/^image\//.test(d.file.type)) return 'File yang diunggah harus berupa gambar (JPG/PNG).';
    return perkecil(d.file).then(function (url) { simpan(d.file, url); }, function () { return 'Gambar tidak dapat dibaca.'; });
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
        db.portfolios = db.portfolios.filter(function (p) { return p.portfolio_id !== +b.dataset.id; });
        save();
        toast('Karya dihapus.');
      }, { yesLabel: 'Hapus karya', danger: true });
    } else aksiVerifikasi(a, b.dataset.id, b.dataset.tipe);
  });

  render();
})();

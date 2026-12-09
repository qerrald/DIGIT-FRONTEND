/* kegiatan.html : Input & linimasa kegiatan pembelajaran (P-SPEC 5.1) */
'use strict';

function render() {
  var guru = U.role_id === 2;
  var rows = db.activities.filter(function (a) {
    return U.role_id !== 2 || !kelasGuru() ||
      db.portfolios.some(function (p) { return p.activity_id === a.activity_id && ((p.student_id && siswa(p.student_id).class_name === kelasGuru()) || p.class_name === kelasGuru()); }) ||
      a.class_name === kelasGuru() || !a.class_name;
  }).slice().sort(function (a, b) { return b.activity_date.localeCompare(a.activity_date); });

  $('#rows').innerHTML = rows.length
    ? rows.map(function (a) {
        var karya = db.portfolios.filter(function (p) { return p.activity_id === a.activity_id; });
        var siswaKegiatan = karya.reduce(function (acc, p) {
          var list = p.student_id ? [siswa(p.student_id)] : db.students.filter(function (s) { return s.class_name === p.class_name; });
          list.forEach(function (s) { if (s && s.student_id && acc.indexOf(s.student_id) < 0) acc.push(s.student_id); });
          return acc;
        }, []);
        if (!siswaKegiatan.length && a.class_name) {
          siswaKegiatan = db.students.filter(function (s) { return s.class_name === a.class_name; }).map(function (s) { return s.student_id; });
        }

        var parts = String(a.activity_date || '').split('-');
        var day = parts[2] || '-';
        var mon = BULAN[(+parts[1] || 1) - 1] || '';

        var shownIds = siswaKegiatan.slice(0, 5);
        var extra = siswaKegiatan.length - shownIds.length;
        var avatarHtml = shownIds.length
          ? '<div class="avatar-stack">' + shownIds.map(function (id) { return fotoSiswa(id, 'sm'); }).join('') +
            (extra > 0 ? '<span class="avatar-more">+' + extra + '</span>' : '') + '</div>'
          : '<span class="meta">Belum ada foto karya</span>';

        return '<article class="activity-card">' +
          '<div class="date-badge" aria-label="' + tgl(a.activity_date) + '"><b>' + esc(day) + '</b><span>' + esc(mon) + '</span></div>' +
          '<div class="stack" style="gap:6px;min-width:0">' +
            '<div><h3>' + esc(a.activity_name) + '</h3>' +
            '<p class="muted measure">' + esc(a.description || 'Belum ada deskripsi kegiatan.') + '</p></div>' +
            '<div class="feed-meta">' +
              '<span>Dibuat oleh ' + esc(pengguna(a.created_by).full_name) + '</span>' +
              '<span>·</span>' +
              '<span>' + tgl(a.activity_date) + '</span>' +
              (a.class_name ? '<span>·</span><span>' + esc(a.class_name) + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<div class="activity-card-side actions">' +
            avatarHtml +
            '<a class="btn ghost sm" href="/portofolio?kegiatan=' + a.activity_id + '">' + icon('images', 15) + '<span>' + karya.length + ' karya</span></a>' +
            (guru ? '<button type="button" class="btn ghost sm" data-aksi="ubah" data-id="' + a.activity_id + '">Ubah</button>' : '') +
          '</div>' +
        '</article>';
      }).join('')
    : emptyState('sun', 'Belum ada kegiatan pembelajaran', guru ? 'Tambahkan kegiatan kelas agar foto karya murid dapat dikelompokkan dengan rapi.' : 'Kegiatan sekolah yang dicatat guru akan muncul di sini.', guru ? '<button type="button" class="btn sm" id="empty-add-keg">+ Kegiatan baru</button>' : '');

  var eb = $('#empty-add-keg');
  if (eb) eb.onclick = function () { formKegiatan({ activity_date: hariIni() }); };
}

function formKegiatan(a) {
  var baru = !a.activity_id;
  bukaForm(baru ? 'Kegiatan baru' : 'Ubah kegiatan', [
    { name: 'activity_name', label: 'Nama kegiatan', required: true, placeholder: 'Contoh: Melukis pemandangan alam' },
    { name: 'activity_date', label: 'Tanggal kegiatan', type: 'date', required: true },
    { name: 'description', label: 'Deskripsi singkat', type: 'textarea', placeholder: 'Tujuan atau cerita singkat kegiatan belajar...' }
  ], a, function (d) {
    var payload = {
      activity_name: d.activity_name,
      activity_date: d.activity_date,
      description: d.description || ''
    };
    return api(baru ? 'POST' : 'PUT', baru ? '/api/activities' : '/api/activities/' + a.activity_id, payload)
      .then(function (res) {
        toast(res.message || (baru ? 'Kegiatan baru disimpan.' : 'Kegiatan diperbarui.'));
        return '';
      })
      .catch(function (err) { return err.message || 'Kegiatan gagal disimpan.'; });
  }, { submitLabel: baru ? 'Simpan kegiatan' : 'Simpan perubahan' });
}

(function () {
  if (!U) return;
  $$('.guru-only').forEach(function (el) { el.hidden = U.role_id !== 2; });
  $('#btn-tambah').onclick = function () { formKegiatan({ activity_date: hariIni() }); };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-aksi="ubah"]');
    if (b) formKegiatan(cari(db.activities, 'activity_id', b.dataset.id));
  });
  render();
})();

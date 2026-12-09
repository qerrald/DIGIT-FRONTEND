/* kelola-akun.html : Kelola akun (P-SPEC 1.3) - khusus Admin */
'use strict';

function adminAktif() { return db.users.filter(function (u) { return u.role_id === 1 && u.status === 'active'; }); }

var roleAktif = db.users.some(function (u) { return u.status === 'pending'; }) ? 'pending' : '1';

function tombolAksiAkun(u) {
  var aksi = '<button type="button" class="btn ghost sm" data-aksi="ubah" data-id="' + u.user_id + '">Ubah</button>';
  if (u.is_locked) {
    aksi += '<button type="button" class="btn subtle sm" data-aksi="unlock" data-id="' + u.user_id + '">Buka kunci</button>';
  }
  if (u.status === 'pending') {
    aksi += '<button type="button" class="btn sm" data-aksi="active" data-id="' + u.user_id + '">Setujui</button>' +
            '<button type="button" class="btn danger sm" data-aksi="rejected" data-id="' + u.user_id + '">Tolak</button>';
  } else if (u.status === 'active') {
    aksi += '<button type="button" class="btn danger sm" data-aksi="inactive" data-id="' + u.user_id + '">Nonaktifkan</button>';
  } else {
    aksi += '<button type="button" class="btn sm" data-aksi="active" data-id="' + u.user_id + '">Aktifkan</button>';
  }
  return aksi;
}

function statusAkunHtml(u) {
  var html = badge('account_status', u.status);
  if (u.is_locked) {
    html += ' <span class="badge b-revision">Terkunci</span>';
  }
  return html;
}

function render() {
  var q = ($('#cari').value || '').toLowerCase();
  var pendingCount = db.users.filter(function (u) { return u.status === 'pending'; }).length;
  var elP = $('#count-role-pending');
  if (elP) elP.textContent = pendingCount;
  [1, 2, 3, 4].forEach(function (id) {
    var el = $('#count-role-' + id);
    if (el) el.textContent = db.users.filter(function (u) { return u.role_id === id; }).length;
  });

  $$('#role-tabs [data-role]').forEach(function (b) {
    var on = b.dataset.role === roleAktif;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });

  var urut = { pending: 0, active: 1, inactive: 2, rejected: 3 };
  var rows = db.users.filter(function (u) {
    var matchRole = roleAktif === 'pending' ? u.status === 'pending' : String(u.role_id) === roleAktif;
    return matchRole && (u.full_name + ' ' + u.username + ' ' + u.email).toLowerCase().indexOf(q) >= 0;
  }).sort(function (a, b) {
    return (urut[a.status] - urut[b.status]) || a.full_name.localeCompare(b.full_name);
  });

  var groupHost = $('#grouped-accounts');
  var tableWrap = $('#account-table-wrap');

  if (roleAktif === '3') {
    var groups = {};
    rows.forEach(function (u) {
      var gs = db.student_guardians.filter(function (g) { return g.user_id === u.user_id; });
      var kelas = gs.map(function (g) { return siswa(g.student_id).class_name; })
        .filter(function (k, i, a) { return a.indexOf(k) === i; });
      (kelas.length ? kelas : ['Belum terhubung dengan anak']).forEach(function (k) {
        (groups[k] = groups[k] || []).push(u);
      });
    });

    var keys = Object.keys(groups).sort();
    groupHost.innerHTML = keys.length
      ? keys.map(function (k) {
          return '<section class="card">' +
            '<div class="card-head"><h3>Orang Tua · ' + esc(k) + '</h3><span class="meta">' + groups[k].length + ' akun</span></div>' +
            '<div class="account-group-grid">' +
            groups[k].map(function (u) {
              var anak = db.student_guardians.filter(function (g) { return g.user_id === u.user_id; })
                .map(function (g) { return siswa(g.student_id).full_name + ' (' + L.relationship[g.relationship] + ')'; }).join(', ');
              return '<article class="account-card">' +
                '<div class="account-card-top">' +
                  '<div class="student-cell">' +
                    '<span class="student-avatar sm" aria-hidden="true">' + esc(u.full_name.charAt(0).toUpperCase()) + '</span>' +
                    '<div class="student-cell-text"><b>' + esc(u.full_name) + '</b><span class="meta">' + esc(u.email) + '</span></div>' +
                  '</div>' +
                  statusAkunHtml(u) +
                '</div>' +
                '<p class="muted">' + (anak ? 'Anak: ' + esc(anak) : 'Belum terhubung ke data siswa.') + '</p>' +
                '<div class="actions">' + tombolAksiAkun(u) + '</div>' +
              '</article>';
            }).join('') +
            '</div></section>';
        }).join('')
      : emptyState('users', 'Tidak ada akun orang tua', 'Akun orang tua yang cocok dengan pencarian akan dikelompokkan berdasarkan kelas anak.');

    tableWrap.hidden = true;
    return;
  }

  groupHost.innerHTML = '';
  tableWrap.hidden = false;

  $('#rows').innerHTML = rows.length
    ? rows.map(function (u) {
        return '<tr>' +
          '<td class="cell-primary"><div class="student-cell">' +
            '<span class="student-avatar sm" aria-hidden="true">' + esc(u.full_name.charAt(0).toUpperCase()) + '</span>' +
            '<div class="student-cell-text"><b>' + esc(u.full_name) + '</b><span class="meta">' + esc(u.email) + '</span></div>' +
          '</div></td>' +
          '<td data-label="Username">' + esc(u.username) + '</td>' +
          '<td data-label="Peran">' + esc(ROLE[u.role_id]) + '</td>' +
          '<td data-label="Status">' + statusAkunHtml(u) + '</td>' +
          '<td class="cell-actions"><div class="actions">' + tombolAksiAkun(u) + '</div></td>' +
        '</tr>';
      }).join('')
    : '<tr class="row-empty"><td colspan="5">' +
        emptyState('users', roleAktif === 'pending' ? 'Tidak ada pendaftaran menunggu' : 'Tidak ada akun pada kategori ini', 'Semua permintaan telah diproses atau belum ada data yang cocok dengan pencarian.') +
      '</td></tr>';
}

function penjagaAdminTerakhir(target, statusBaru, roleBaru) {
  var aktif = adminAktif();
  if (target.role_id === 1 && target.status === 'active' && aktif.length === 1 && (statusBaru !== 'active' || roleBaru !== 1)) {
    return 'Admin aktif terakhir tidak boleh dinonaktifkan atau diubah perannya.';
  }
  return '';
}

function formAkun(u) {
  var baru = !u.user_id;
  var adm = baru ? {} : (db.admins.find(function (a) { return a.user_id === u.user_id; }) || {});
  var wali = baru ? [] : db.student_guardians.filter(function (g) { return g.user_id === u.user_id; });
  var nilai = Object.assign({}, u, {
    nip: adm.nip,
    position: adm.position,
    relationship: wali[0] ? wali[0].relationship : 'mother',
    children: wali.map(function (g) { return g.student_id; }),
    role_id: u.role_id || 2,
    status: u.status || 'active'
  });

  bukaForm(baru ? 'Tambah akun baru' : 'Ubah akun pengguna', [
    { name: 'full_name', label: 'Nama lengkap', required: true, placeholder: 'Nama lengkap pengguna' },
    { name: 'username', label: 'Username', required: true, placeholder: 'Username unik untuk masuk' },
    { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'nama@tk-telkom.local' },
    { name: 'password', label: 'Kata sandi', type: 'password', required: baru, hint: baru ? 'Minimal 6 karakter. Pengguna wajib menggantinya saat login pertama.' : 'Kosongkan jika tidak ingin mengubah kata sandi.' },
    { name: 'role_id', label: 'Peran', type: 'select', options: [[1, 'Admin'], [2, 'Guru'], [3, 'Orang Tua'], [4, 'Kepala Sekolah']], required: true },
    { name: 'status', label: 'Status akun', type: 'select', options: Object.keys(L.account_status).map(function (k) { return [k, L.account_status[k]]; }), required: true },
    { name: 'nip', label: 'NIP', when: { field: 'role_id', values: ['1'] } },
    { name: 'position', label: 'Jabatan', when: { field: 'role_id', values: ['1'] } },
    { name: 'relationship', label: 'Hubungan dengan anak', type: 'segmented', options: Object.keys(L.relationship).map(function (k) { return [k, L.relationship[k]]; }), when: { field: 'role_id', values: ['3'] } },
    { name: 'children', label: 'Anak yang terhubung', type: 'checks', options: db.students.map(function (s) { return [s.student_id, s.full_name + ' (' + s.class_name + ')']; }), when: { field: 'role_id', values: ['3'] } }
  ], nilai, function (d) {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return 'Format email tidak valid.';
    if (d.password && d.password.length < 6) return 'Kata sandi minimal 6 karakter.';
    var role = +d.role_id;
    if (!baru) { var g = penjagaAdminTerakhir(u, d.status, role); if (g) return g; }

    var payload = {
      role_id: role,
      full_name: d.full_name,
      username: d.username,
      email: d.email,
      password: d.password || '',
      status: d.status,
      nip: d.nip || '-',
      position: d.position || 'Admin',
      relationship: d.relationship || 'mother',
      children: Array.isArray(d.children) ? d.children : []
    };

    return api(baru ? 'POST' : 'PUT', baru ? '/api/accounts' : '/api/accounts/' + u.user_id, payload)
      .then(function (res) {
        toast(res.message || (baru ? 'Akun baru ditambahkan.' : 'Data akun diperbarui.'));
        return '';
      })
      .catch(function (err) { return err.message || 'Data akun gagal disimpan.'; });
  }, { submitLabel: baru ? 'Tambah akun' : 'Simpan perubahan' });
}

(function () {
  if (!U) return;
  var ci = $('#cari-ic'); if (ci) ci.outerHTML = icon('search', 18);
  $('#cari').oninput = render;

  $$('#role-tabs [data-role]').forEach(function (b) {
    b.onclick = function () {
      roleAktif = b.dataset.role;
      render();
    };
  });

  $('#btn-tambah').onclick = function () { formAkun({}); };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-aksi]');
    if (!b) return;
    var u = cari(db.users, 'user_id', b.dataset.id), a = b.dataset.aksi;
    if (!u) return;
    if (a === 'ubah') return formAkun(u);
    if (a === 'unlock') {
      konfirmasi('Buka kunci login untuk ' + u.full_name + '?', function () {
        return api('POST', '/api/accounts/' + u.user_id + '/unlock').then(function (res) {
          toast(res.message || 'Kunci login dibuka.');
        });
      }, { yesLabel: 'Buka kunci' });
      return;
    }
    var g = penjagaAdminTerakhir(u, a, u.role_id);
    if (g) return toast(g, true);
    var teks = { active: 'Aktifkan/setujui akun ', inactive: 'Nonaktifkan akun ', rejected: 'Tolak pendaftaran ' }[a];
    konfirmasi(teks + u.full_name + '?', function () {
      return api('POST', '/api/accounts/' + u.user_id + '/status', { status: a }).then(function (res) {
        toast(res.message || 'Status akun diperbarui.');
      });
    }, { yesLabel: a === 'active' ? 'Aktifkan akun' : a === 'inactive' ? 'Nonaktifkan' : 'Tolak', danger: a !== 'active' });
  });

  render();
})();

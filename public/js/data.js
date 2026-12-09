/* TK Telkom Mojokerto - data.js (Laravel + MySQL API Client)
   Menghubungkan seluruh antarmuka DIGIT ke REST API Laravel (MySQL / phpMyAdmin)
   menggunakan Same-Origin Session Cookie + CSRF Token, tanpa menyimpan data bisnis di localStorage. */
'use strict';

var ROLE = { 1: 'Admin', 2: 'Guru', 3: 'Orang Tua', 4: 'Kepala Sekolah' };
var HOME = { 1: '/dashboard-admin', 2: '/dashboard-guru', 3: '/dashboard-ortu', 4: '/dashboard-kepsek' };
var ASPEK = ['Agama & Moral', 'Kognitif', 'Bahasa', 'Motorik Kasar', 'Motorik Halus', 'Sosial-Emosional', 'Seni'];
var ASPEK_STYLE = {
  'Agama & Moral':    { color: 'var(--aspect-agama)',         bg: 'var(--aspect-agama-bg)' },
  'Kognitif':         { color: 'var(--aspect-kognitif)',      bg: 'var(--aspect-kognitif-bg)' },
  'Bahasa':           { color: 'var(--aspect-bahasa)',        bg: 'var(--aspect-bahasa-bg)' },
  'Motorik Kasar':    { color: 'var(--aspect-motorik-kasar)', bg: 'var(--aspect-motorik-kasar-bg)' },
  'Motorik Halus':    { color: 'var(--aspect-motorik-halus)', bg: 'var(--aspect-motorik-halus-bg)' },
  'Sosial-Emosional': { color: 'var(--aspect-sosial)',        bg: 'var(--aspect-sosial-bg)' },
  'Seni':             { color: 'var(--aspect-seni)',          bg: 'var(--aspect-seni-bg)' }
};
var L = {
  account_status: { active: 'Aktif', inactive: 'Nonaktif', pending: 'Menunggu', rejected: 'Ditolak' },
  student_status: { active: 'Aktif', inactive: 'Nonaktif' },
  gender: { male: 'Laki-laki', female: 'Perempuan' },
  relationship: { father: 'Ayah', mother: 'Ibu', guardian: 'Wali' },
  attendance_status: { present: 'Hadir', excused: 'Izin', sick: 'Sakit', absent: 'Alpha' },
  verification_status: { pending: 'Menunggu', approved: 'Disetujui', revision: 'Perlu revisi', draft: 'Draft' }
};

var db = {
  current_user: null,
  available_classes: ['TK A', 'TK B'],
  class_counts: {},
  roles: [],
  users: [],
  admins: [],
  students: [],
  student_guardians: [],
  development: [],
  attendance: [],
  activities: [],
  portfolios: [],
  comments: [],
  student_reports: []
};

function applyBootstrap(data) {
  if (!data || typeof data !== 'object') return db;
  db.current_user = data.current_user || null;
  db.available_classes = data.available_classes || ['TK A', 'TK B'];
  db.class_counts = data.class_counts || {};
  db.roles = data.roles || [];
  db.users = data.users || [];
  db.admins = data.admins || [];
  db.students = data.students || [];
  db.student_guardians = data.student_guardians || [];
  db.development = data.development || [];
  db.attendance = data.attendance || [];
  db.activities = data.activities || [];
  db.portfolios = data.portfolios || [];
  db.comments = data.comments || [];
  db.student_reports = data.student_reports || [];
  if (typeof U !== 'undefined' && db.current_user) U = db.current_user;
  return db;
}

if (typeof window !== 'undefined' && window.__DIGIT_BOOTSTRAP__) {
  applyBootstrap(window.__DIGIT_BOOTSTRAP__);
}

function csrfToken() {
  var meta = document.querySelector('meta[name="csrf-token"]');
  return meta ? meta.getAttribute('content') : '';
}

function api(method, url, body) {
  var isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  var headers = {
    'Accept': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    'X-CSRF-TOKEN': csrfToken()
  };
  if (!isForm && body !== undefined && body !== null) {
    headers['Content-Type'] = 'application/json';
  }
  var opts = {
    method: method,
    credentials: 'same-origin',
    headers: headers
  };
  if (body !== undefined && body !== null && method !== 'GET') {
    opts.body = isForm ? body : JSON.stringify(body);
  }
  return fetch(url, opts).then(function (res) {
    return res.text().then(function (txt) {
      var json = {};
      try { json = txt ? JSON.parse(txt) : {}; } catch (e) { json = { message: 'Terjadi kesalahan pada server.' }; }
      if (!res.ok) {
        if (res.status === 401 && url.indexOf('/api/auth/login') < 0) {
          location.replace('/login');
        }
        var msg = json.message;
        if (!msg && json.errors) {
          var firstKey = Object.keys(json.errors)[0];
          if (firstKey && json.errors[firstKey] && json.errors[firstKey][0]) msg = json.errors[firstKey][0];
        }
        var err = new Error(msg || 'Permintaan gagal diproses.');
        err.status = res.status;
        err.data = json;
        throw err;
      }
      if (json.db) applyBootstrap(json.db);
      return json;
    });
  });
}

function muatUlang() {
  return api('GET', '/api/bootstrap').then(function (data) {
    applyBootstrap(data);
    return db;
  });
}

function save() { /* No-op: persistensi kini dilakukan di server MySQL lewat api() */ }

/* ----- fungsi bantu umum ----- */
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
var BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
var BULAN_PANJANG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

function tgl(s) {
  if (!s) return '-';
  var p = String(s).slice(0, 10).split('-');
  if (p.length < 3) return s;
  return p[2] + ' ' + (BULAN[+p[1] - 1] || p[1]) + ' ' + p[0];
}

function waktuTgl(s) {
  if (!s) return '-';
  var str = String(s);
  var jam = str.length >= 16 ? str.slice(11, 16) : '';
  return jam ? tgl(str) + ', ' + jam : tgl(str);
}

function hariIni() {
  var d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function hariTanggalSekarang() {
  var d = new Date();
  return HARI[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN_PANJANG[d.getMonth()] + ' ' + d.getFullYear();
}

function waktuSekarang() {
  var d = new Date();
  return hariIni() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ':' + String(d.getSeconds()).padStart(2, '0');
}

function cari(list, field, id) { return (list || []).find(function (x) { return x[field] === +id; }); }
function siswa(id) { return cari(db.students, 'student_id', id) || { full_name: '(dihapus)', class_name: '-' }; }
function pengguna(id) { return cari(db.users, 'user_id', id) || { full_name: '-' }; }
function kegiatan(id) { return cari(db.activities, 'activity_id', id) || { activity_name: '(dihapus)' }; }

function badge(kind, v) {
  var cls = {
    pending: 'b-pending',
    approved: 'b-approved',
    revision: 'b-revision',
    draft: 'b-neutral',
    active: 'b-approved',
    rejected: 'b-revision',
    present: 'b-approved',
    absent: 'b-revision',
    sick: 'b-neutral',
    excused: 'b-pending',
    inactive: 'b-neutral'
  }[v] || 'b-neutral';
  var dot = {
    'b-approved': '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.5 11.5 12.5 5"/></svg>',
    'b-pending': '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="8" cy="8" r="5.5"/><path d="M8 5.2V8l2 1.2"/></svg>',
    'b-revision': '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="8" cy="8" r="5.5"/><path d="M8 5.2V8.4M8 10.9h.01"/></svg>',
    'b-neutral': '<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3"/></svg>'
  }[cls] || '';
  var label = (L[kind] && L[kind][v]) || v || '-';
  return '<span class="badge ' + cls + '"><span class="ic" aria-hidden="true">' + dot + '</span>' + esc(label) + '</span>';
}

function toast(msg, bad) {
  var box = $('#toast');
  if (!box) return;
  box.setAttribute('aria-live', 'polite');
  var t = document.createElement('div');
  t.className = 'toast' + (bad ? ' bad' : '');
  t.setAttribute('role', 'status');
  var glyph = bad
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.4 2.4 4.8-5.2"/></svg>';
  t.innerHTML = '<span class="ic" aria-hidden="true">' + glyph + '</span><span>' + esc(msg) + '</span>';
  box.appendChild(t);
  setTimeout(function () { t.remove(); }, 3600);
}

function user() {
  return db.current_user || null;
}

function rubrikSkor(n) {
  n = Number(n);
  if (!n || n < 1) return 'Belum dinilai';
  if (n <= 3) return 'Perlu stimulasi';
  if (n <= 6) return 'Mulai berkembang';
  if (n <= 8) return 'Berkembang sesuai harapan';
  return 'Berkembang sangat baik';
}

/* ----- aturan hak lihat (selaras P-SPEC 1.2, 3.3, 4.3, 5.4 — juga ditegakkan di server) ----- */
function anakIds(u) {
  return db.student_guardians.filter(function (g) { return g.user_id === u.user_id; }).map(function (g) { return g.student_id; });
}

function kelasGuru() {
  var u = user();
  return u && u.role_id === 2 ? (u.teacher_class || '') : '';
}

function simpanKelasGuru(k) {
  return api('POST', '/api/auth/teacher-class', { teacher_class: k });
}

function siswaBoleh() {
  var u = user();
  if (!u) return [];
  if (u.role_id === 3) {
    var ids = anakIds(u);
    return db.students.filter(function (s) { return ids.indexOf(s.student_id) >= 0; });
  }
  if (u.role_id === 2) {
    var k = kelasGuru();
    return k ? db.students.filter(function (s) { return s.class_name === k; }) : [];
  }
  return db.students;
}

function idBoleh() { return siswaBoleh().map(function (s) { return s.student_id; }); }

function dataBoleh(list, perluVerifikasi) {
  var u = user(), ids = idBoleh();
  return (list || []).filter(function (r) {
    return ids.indexOf(r.student_id) >= 0 && (!perluVerifikasi || u.role_id !== 3 || r.verification_status === 'approved');
  });
}

function portofolioBoleh() {
  var u = user();
  if (!u) return [];
  if (u.role_id === 2) {
    var kg = kelasGuru();
    return db.portfolios.filter(function (p) {
      return !kg || (p.student_id && siswa(p.student_id).class_name === kg) || p.class_name === kg;
    });
  }
  if (u.role_id !== 3) return db.portfolios;
  var ids = idBoleh(), kelas = siswaBoleh().map(function (s) { return s.class_name; });
  return db.portfolios.filter(function (p) {
    return p.verification_status === 'approved' && ((p.student_id && ids.indexOf(p.student_id) >= 0) || (p.class_name && kelas.indexOf(p.class_name) >= 0));
  });
}

function daftarKelas() {
  var k = (db.available_classes || []).slice();
  db.students.forEach(function (s) { if (s.class_name && k.indexOf(s.class_name) < 0) k.push(s.class_name); });
  return k.sort();
}

function fotoSiswa(id, cls) {
  var s = siswa(id);
  return s.photo_url
    ? '<img class="student-avatar ' + (cls || '') + '" src="' + esc(s.photo_url) + '" alt="Foto ' + esc(s.full_name) + '" loading="lazy">'
    : '<span class="student-avatar avatar-fallback ' + (cls || '') + '" aria-hidden="true">' + esc((s.full_name || '?').charAt(0).toUpperCase()) + '</span>';
}

function sapaan(u) {
  if (!u) return '';
  if (u.role_id === 2) return 'Bu/Pak ' + String(u.full_name || '').replace(/^(Bapak\/Ibu|Bapak|Ibu|Pak|Bu)\.?\s+/i, '');
  if (u.role_id === 3) {
    var g = db.student_guardians.find(function (x) { return x.user_id === u.user_id; });
    var rel = (g && g.relationship) || 'guardian';
    var p = rel === 'father' ? 'Bapak ' : rel === 'mother' ? 'Ibu ' : 'Bapak/Ibu ';
    var nama = String(u.full_name || '').replace(/^(Bapak\/Ibu|Bapak|Ibu)\s+/i, '');
    return p + nama;
  }
  return u.full_name;
}

function umur(birth) {
  if (!birth) return '-';
  var b = new Date(String(birth).slice(0, 10) + 'T00:00:00'), n = new Date();
  var y = n.getFullYear() - b.getFullYear();
  if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) y--;
  return y + ' tahun';
}

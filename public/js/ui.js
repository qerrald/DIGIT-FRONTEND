/* TK Telkom Mojokerto - ui.js
   Penjaga akses (P-SPEC 1.2), centralized responsive shell (Desktop Sidebar, Tablet Drawer + Scrim,
   Mobile Bottom Nav + Lainnya Sheet), Phosphor SVG icon engine, accessible modal/bottom-sheet forms,
   split lightbox diskusi, chart SVG, dan aksi verifikasi. */
'use strict';

var U = null;
var _lastFocus = null;
var _activePortfolioId = null;

/* === Phosphor-style Crisp SVG Icon Registry (24x24, 1.75px stroke) === */
var ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/>',
  users: '<path d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19"/><circle cx="10" cy="7.5" r="3"/><path d="M20 19v-1.2a3 3 0 0 0-2.3-2.9M15.8 4.7a3 3 0 0 1 0 5.6"/>',
  student: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M6.5 16a3 3 0 0 1 5 0M14 10h4M14 14h3"/>',
  sparkle: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><path d="m12 6.5 1.6 3.9 3.9 1.6-3.9 1.6L12 17.5l-1.6-3.9-3.9-1.6 3.9-1.6Z"/>',
  calendarCheck: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3.5V6.5M16 3.5V6.5M3.5 9.5h17M9 14.5l2 2 4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  images: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="9.5" r="1.5"/><path d="m4.5 17 4.8-4.5 3.4 3.2 2.8-2.6 4 3.9"/>',
  fileText: '<path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5Z"/><path d="M14 3.5v5h5M8.5 13h7M8.5 16.5h4.5"/>',
  sealCheck: '<path d="m12 3 2.2 1.7 2.8-.2 1.1 2.6 2.5 1.3-.4 2.8 1.5 2.4-1.8 2.1.2 2.8-2.7.9-1.4 2.4L12 20.6l-2.6 1.2-1.4-2.4-2.7-.9.2-2.8-1.8-2.1 1.5-2.4-.4-2.8 2.5-1.3 1.1-2.6 2.8.2Z"/><path d="m9 12.2 2 2 4-4.2"/>',
  chartBar: '<path d="M4 20h16"/><rect x="6" y="12" width="3" height="8" rx="1"/><rect x="10.5" y="8" width="3" height="12" rx="1"/><rect x="15" y="4.5" width="3" height="15.5" rx="1"/>',
  key: '<circle cx="8.5" cy="14.5" r="4"/><path d="m11.5 11.5 8-8M17 6l2.5 2.5M14.5 8.5l2 2"/>',
  logout: '<path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4H9"/><path d="M15.5 16.5 20 12l-4.5-4.5M20 12H9.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/>',
  dots: '<circle cx="5.5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/>',
  eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 6.2A9.8 9.8 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16.8 16.8 0 0 1-3.3 4.1M6.6 6.7A16.5 16.5 0 0 0 2.5 12s3.5 6.5 9.5 6.5a9.6 9.6 0 0 0 3.7-.7"/>',
  printer: '<path d="M7 9V4.5h10V9"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14.5h10v5H7z"/>',
  message: '<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7A2.5 2.5 0 0 1 16.5 16H10l-4.5 3.5V16A2.5 2.5 0 0 1 5 13.5Z"/>',
  edit: '<path d="M15.5 4.5 19.5 8.5 9 19H5v-4L15.5 4.5Z"/>',
  trash: '<path d="M4.5 7h15M9.5 4h5M7 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4L17 7"/>',
  idCard: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 9h18M7.5 14h4M15.5 14h1"/>'
};

function icon(name, size) {
  var s = size || 20;
  var path = ICONS[name] || ICONS.dots;
  return '<span class="ic" aria-hidden="true" style="width:' + s + 'px;height:' + s + 'px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg></span>';
}

function aspectTag(name) {
  var st = ASPEK_STYLE[name] || { color: 'var(--brand-primary)', bg: 'var(--bg-subtle)' };
  return '<span class="aspect-tag" style="--asp-color:' + st.color + ';--asp-bg:' + st.bg + '"><span class="aspect-dot" aria-hidden="true"></span>' + esc(name) + '</span>';
}

function emptyState(iconName, title, desc, actionHtml) {
  return '<div class="empty-state">' +
    '<div class="empty-icon">' + icon(iconName || 'sparkle', 24) + '</div>' +
    '<h3>' + esc(title) + '</h3>' +
    '<p>' + esc(desc) + '</p>' +
    (actionHtml ? '<div class="actions">' + actionHtml + '</div>' : '') +
  '</div>';
}

function hitungBadgeMenu(pageKey) {
  if (!U) return 0;
  if (U.role_id === 1 && pageKey === 'akun') {
    return db.users.filter(function (u) { return u.status === 'pending'; }).length;
  }
  if (U.role_id === 4) {
    if (pageKey === 'perkembangan') return db.development.filter(function (d) { return d.verification_status === 'pending'; }).length;
    if (pageKey === 'portofolio') return db.portfolios.filter(function (p) { return p.verification_status === 'pending'; }).length;
    if (pageKey === 'verifikasi-laporan') return (db.student_reports || []).filter(function (r) { return r.status === 'pending'; }).length;
  }
  if (U.role_id === 2 && pageKey === 'laporan-guru') {
    var k = kelasGuru();
    return (db.student_reports || []).filter(function (r) { return r.status === 'revision' && (!k || r.class_name === k); }).length;
  }
  return 0;
}

/* === Single Source of Truth: Navigation Definition per Role === */
function menuPeran(roleId) {
  var all = [
    { group: 'Utama', key: 'dashboard', label: 'Beranda', short: 'Beranda', href: HOME[roleId], icon: 'home', roles: [1, 2, 3, 4] },
    { group: 'Utama', key: 'akun', label: 'Kelola Akun', short: 'Akun', href: '/kelola-akun', icon: 'users', roles: [1] },
    { group: 'Utama', key: 'siswa', label: 'Data Siswa', short: 'Siswa', href: '/data-siswa', icon: 'student', roles: [1, 2, 4] },
    { group: 'Utama', key: 'absensi', label: 'Absensi', short: 'Absensi', href: '/absensi', icon: 'calendarCheck', roles: [2, 3, 4] },
    { group: 'Utama', key: 'perkembangan', label: 'Perkembangan', short: 'Catatan', href: '/perkembangan', icon: 'sparkle', roles: [2, 3, 4] },
    { group: 'Dokumentasi', key: 'kegiatan', label: 'Kegiatan', short: 'Kegiatan', href: '/kegiatan', icon: 'sun', roles: [2, 4] },
    { group: 'Dokumentasi', key: 'portofolio', label: 'Portofolio Karya', short: 'Karya', href: '/portofolio', icon: 'images', roles: [2, 3, 4] },
    { group: 'Pelaporan', key: 'laporan-guru', label: 'Laporan Siswa', short: 'Rapor', href: '/laporan-guru', icon: 'fileText', roles: [2] },
    { group: 'Pelaporan', key: 'laporan-ortu', label: 'Laporan Anak', short: 'Rapor', href: '/laporan-ortu', icon: 'fileText', roles: [3] },
    { group: 'Pelaporan', key: 'verifikasi-laporan', label: 'Verifikasi Laporan', short: 'Verifikasi', href: '/verifikasi-laporan', icon: 'sealCheck', roles: [4] },
    { group: 'Pelaporan', key: 'laporan', label: 'Laporan Umum', short: 'Laporan', href: '/laporan', icon: 'chartBar', roles: [4] }
  ];
  return all.filter(function (m) { return m.roles.indexOf(roleId) >= 0; });
}

function bottomNavKeys(roleId) {
  if (roleId === 1) return ['dashboard', 'akun', 'siswa'];
  if (roleId === 2) return ['dashboard', 'absensi', 'perkembangan', 'portofolio'];
  if (roleId === 3) return ['dashboard', 'perkembangan', 'portofolio', 'laporan-ortu'];
  if (roleId === 4) return ['dashboard', 'verifikasi-laporan', 'perkembangan', 'laporan'];
  return ['dashboard'];
}

function keluarAplikasi() {
  api('POST', '/api/auth/logout')
    .then(function () { location.href = '/login'; })
    .catch(function () { location.href = '/login'; });
}

function tutupDrawer() {
  var sb = $('#sidebar'), sc = $('#drawer-scrim'), mb = $('#menu-btn');
  if (sb) sb.classList.remove('open');
  if (sc) sc.classList.remove('open');
  if (mb) mb.setAttribute('aria-expanded', 'false');
}

function bukaDrawer() {
  var sb = $('#sidebar'), sc = $('#drawer-scrim'), mb = $('#menu-btn');
  if (sb) sb.classList.add('open');
  if (sc) sc.classList.add('open');
  if (mb) mb.setAttribute('aria-expanded', 'true');
  var closeBtn = $('#drawer-close');
  if (closeBtn) closeBtn.focus();
}

function bukaSheetLainnya() {
  if (!U) return;
  _lastFocus = document.activeElement;
  var halaman = document.body.dataset.page;
  var items = menuPeran(U.role_id);
  var primaryKeys = bottomNavKeys(U.role_id);
  var secondary = items.filter(function (m) { return primaryKeys.indexOf(m.key) < 0; });
  var kelasHtml = '';
  if (U.role_id === 2) {
    var k = kelasGuru();
    kelasHtml = '<div class="field" style="padding-bottom:12px;border-bottom:1px solid var(--border-hairline)">' +
      '<label for="sheet-kelas-guru">Kelas aktif yang diajar</label>' +
      '<select id="sheet-kelas-guru"><option value="">Pilih kelas</option>' +
      daftarKelas().map(function (c) { return '<option value="' + esc(c) + '"' + (k === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
      '</select></div>';
  }
  var html = '<div class="modal-bg" role="dialog" aria-modal="true" aria-label="Menu lainnya">' +
    '<div class="modal">' +
      '<div class="modal-head">' +
        '<div><h3>' + esc(U.full_name) + '</h3><p class="meta">' + esc(ROLE[U.role_id]) + (U.role_id === 2 && kelasGuru() ? ' · ' + esc(kelasGuru()) : '') + '</p></div>' +
        '<button type="button" class="icon-btn" data-tutup-modal aria-label="Tutup menu">' + icon('x', 20) + '</button>' +
      '</div>' +
      '<div class="modal-body">' +
        kelasHtml +
        (secondary.length ? '<div class="sheet-menu">' + secondary.map(function (m) {
          var n = hitungBadgeMenu(m.key);
          return '<a class="sheet-link' + (halaman === m.key ? ' active' : '') + '" href="' + m.href + '">' + icon(m.icon, 20) + '<span>' + esc(m.label) + '</span>' + (n ? '<span class="nav-badge">' + n + '</span>' : '') + '</a>';
        }).join('') + '</div>' : '') +
        '<div class="sheet-menu" style="padding-top:8px;border-top:1px solid var(--border-hairline)">' +
          '<a class="sheet-link' + (halaman === 'sandi' ? ' active' : '') + '" href="/ubah-sandi">' + icon('key', 20) + '<span>Ubah kata sandi</span></a>' +
          '<button type="button" class="sheet-link is-danger" id="sheet-logout">' + icon('logout', 20) + '<span>Keluar dari akun</span></button>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div>';
  $('#modal-root').innerHTML = html;
  wireModalBase();
  var sk = $('#sheet-kelas-guru');
  if (sk) sk.onchange = function () {
    if (!sk.value) return;
    simpanKelasGuru(sk.value).then(function () { location.reload(); }).catch(function (e) { toast(e.message, true); });
  };
  var sl = $('#sheet-logout');
  if (sl) sl.onclick = keluarAplikasi;
}

function renderShell() {
  var halaman = document.body.dataset.page;
  var items = menuPeran(U.role_id);

  /* Skip link */
  if (!$('.skip-link')) {
    var skip = document.createElement('a');
    skip.className = 'skip-link';
    skip.href = '#content';
    skip.textContent = 'Lewati ke konten utama';
    document.body.insertBefore(skip, document.body.firstChild);
  }

  /* Scrim */
  if (!$('#drawer-scrim')) {
    var scrim = document.createElement('div');
    scrim.id = 'drawer-scrim';
    scrim.className = 'drawer-scrim';
    scrim.onclick = tutupDrawer;
    document.body.appendChild(scrim);
  }

  /* Render Sidebar (single source of truth across all 15 authenticated pages) */
  var sb = $('#sidebar');
  if (sb) {
    var groups = {};
    var order = [];
    items.forEach(function (m) {
      if (!groups[m.group]) { groups[m.group] = []; order.push(m.group); }
      groups[m.group].push(m);
    });

    var switcherHtml = '';
    if (U.role_id === 2 && !U.must_change_password) {
      var k = kelasGuru();
      switcherHtml = '<div class="side-switcher"><label for="side-kelas-guru">Kelas aktif' +
        '<select id="side-kelas-guru"><option value="">Pilih kelas...</option>' +
        daftarKelas().map(function (c) { return '<option value="' + esc(c) + '"' + (k === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
        '</select></label></div>';
    }

    var navHtml = order.map(function (grp) {
      return '<div class="nav-group"><span class="nav-group-label">' + esc(grp) + '</span>' +
        groups[grp].map(function (m) {
          var active = halaman === m.key;
          var n = hitungBadgeMenu(m.key);
          return '<a href="' + m.href + '" data-page="' + m.key + '"' + (active ? ' class="active" aria-current="page"' : '') + '>' +
            icon(m.icon, 20) + '<span>' + esc(m.label) + '</span>' +
            (n ? '<span class="nav-badge" aria-label="' + n + ' menunggu">' + n + '</span>' : '') +
          '</a>';
        }).join('') +
      '</div>';
    }).join('');

    var initial = esc((U.full_name || '?').charAt(0).toUpperCase());
    sb.innerHTML =
      '<div>' +
        '<div class="side-head">' +
          '<a class="side-brand" href="' + HOME[U.role_id] + '" aria-label="Beranda TK Telkom Mojokerto">' +
            '<img src="/assets/logo.png" alt="Logo TK Telkom Mojokerto" class="side-logo">' +
          '</a>' +
          '<button type="button" id="drawer-close" class="drawer-close" aria-label="Tutup navigasi">' + icon('x', 20) + '</button>' +
        '</div>' +
        '<span class="side-sub">TK Telkom Mojokerto</span>' +
      '</div>' +
      switcherHtml +
      '<nav id="menu" aria-label="Menu utama">' + navHtml + '</nav>' +
      '<div class="side-foot">' +
        '<a class="side-user' + (halaman === 'sandi' ? ' active' : '') + '" href="/ubah-sandi" title="Ubah kata sandi">' +
          '<span class="student-avatar sm" aria-hidden="true">' + initial + '</span>' +
          '<span class="side-user-info"><b>' + esc(U.full_name) + '</b><span>' + esc(ROLE[U.role_id]) + '</span></span>' +
        '</a>' +
        '<div class="side-foot-actions">' +
          '<a class="btn ghost sm" href="/ubah-sandi">' + icon('key', 15) + '<span>Sandi</span></a>' +
          '<button type="button" class="btn ghost sm" id="side-logout" aria-label="Keluar">' + icon('logout', 15) + '<span>Keluar</span></button>' +
        '</div>' +
      '</div>';

    var dc = $('#drawer-close'); if (dc) dc.onclick = tutupDrawer;
    var sl = $('#side-logout'); if (sl) sl.onclick = keluarAplikasi;
    var sk = $('#side-kelas-guru');
    if (sk) sk.onchange = function () {
      if (!sk.value) return;
      simpanKelasGuru(sk.value).then(function () { location.reload(); }).catch(function (e) { toast(e.message, true); });
    };
  }

  /* Render Topbar cleanly */
  var tb = $('.topbar');
  if (tb) {
    var existingTitle = tb.querySelector('h2, h1');
    var titleText = existingTitle ? existingTitle.textContent.trim() : document.title.split('|')[0].trim();
    var initialTop = esc((U.full_name || '?').charAt(0).toUpperCase());
    var nameParts = U.full_name.trim().split(/\s+/);
    var shortName = nameParts.length >= 3 && /^(Hj\.|H\.|Dr\.|Dra\.|Ir\.)$/i.test(nameParts[1])
      ? nameParts.slice(0, 3).join(' ')
      : nameParts.slice(0, 2).join(' ');
    var kelasChip = (U.role_id === 2 && kelasGuru())
      ? '<span class="class-pill desktop-only"><span class="dot" aria-hidden="true"></span>' + esc(kelasGuru()) + '</span>'
      : '';
    tb.innerHTML =
      '<button type="button" id="menu-btn" class="icon-btn" aria-label="Buka navigasi" aria-controls="sidebar" aria-expanded="false">' + icon('menu', 20) + '</button>' +
      '<div class="topbar-title-wrap">' +
        '<a class="topbar-brand-mobile" href="' + HOME[U.role_id] + '" aria-label="Beranda"><img src="/assets/logo.png" alt="Logo TK Telkom"></a>' +
        '<span class="topbar-title">' + esc(titleText) + '</span>' +
      '</div>' +
      '<div class="topbar-right">' +
        kelasChip +
        '<a class="btn ghost sm desktop-only" href="/ubah-sandi" title="Ubah kata sandi">' + icon('key', 15) + '<span>' + esc(shortName) + '</span></a>' +
        '<button type="button" id="logout" class="btn ghost sm desktop-only">' + icon('logout', 15) + '<span>Keluar</span></button>' +
        '<button type="button" id="mobile-profile-btn" class="topbar-profile-btn" aria-label="Akun dan pengaturan">' +
          '<span class="student-avatar sm" aria-hidden="true">' + initialTop + '</span>' +
          '<span>Akun</span>' +
        '</button>' +
      '</div>';

    var mb = $('#menu-btn'); if (mb) mb.onclick = bukaDrawer;
    var lo = $('#logout'); if (lo) lo.onclick = keluarAplikasi;
    var mp = $('#mobile-profile-btn'); if (mp) mp.onclick = bukaSheetLainnya;
  }

  /* Render Mobile Bottom Navigation (< 768px) */
  if (!U.must_change_password) {
    var bn = $('#bottom-nav');
    if (!bn) {
      bn = document.createElement('nav');
      bn.id = 'bottom-nav';
      bn.setAttribute('aria-label', 'Navigasi bawah');
      document.body.appendChild(bn);
    }
    var pKeys = bottomNavKeys(U.role_id);
    var pItems = pKeys.map(function (k) { return items.find(function (m) { return m.key === k; }); }).filter(Boolean);
    var secondaryActive = !pKeys.includes(halaman);
    bn.innerHTML = '<div class="bnav-list">' +
      pItems.map(function (m) {
        var active = halaman === m.key;
        var n = hitungBadgeMenu(m.key);
        return '<a class="bnav-item' + (active ? ' active' : '') + '" href="' + m.href + '"' + (active ? ' aria-current="page"' : '') + '>' +
          icon(m.icon, 22) +
          '<span class="bnav-label">' + esc(m.short) + '</span>' +
          (n ? '<span class="bnav-dot" aria-label="' + n + ' menunggu">' + (n > 9 ? '9+' : n) + '</span>' : '') +
        '</a>';
      }).join('') +
      '<button type="button" class="bnav-item' + (secondaryActive ? ' active' : '') + '" id="bnav-more" aria-label="Menu lainnya">' +
        icon('dots', 22) +
        '<span class="bnav-label">Lainnya</span>' +
      '</button>' +
    '</div>';
    var bm = $('#bnav-more');
    if (bm) bm.onclick = bukaSheetLainnya;
  }
}

/* === Access Guard (Server-Verified Session via __DIGIT_BOOTSTRAP__) === */
(function guard() {
  var u = user();
  var roles = (document.body.dataset.roles || '').split(',').filter(Boolean);
  if (!u || u.status !== 'active') {
    location.replace('/login');
    return;
  }
  var halaman = document.body.dataset.page;
  if (u.must_change_password && halaman !== 'sandi') {
    location.replace('/ubah-sandi');
    return;
  }
  if (u.role_id === 2 && !u.teacher_class && halaman !== 'dashboard') {
    location.replace(HOME[2]);
    return;
  }
  if (roles.length && roles.indexOf(String(u.role_id)) < 0) {
    location.replace(HOME[u.role_id]);
    return;
  }
  U = u;
  if (u.must_change_password) document.body.classList.add('forced');
  renderShell();

  var flash = sessionStorage.getItem('flash');
  if (flash) {
    toast(flash);
    sessionStorage.removeItem('flash');
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if ($('#modal-root') && $('#modal-root').innerHTML) tutupModal();
      else tutupDrawer();
    }
  });
})();

/* === Modal Lifecycle, Focus Trap & Accessibility === */
function tutupModal() {
  _activePortfolioId = null;
  var root = $('#modal-root');
  if (root) root.innerHTML = '';
  if (_lastFocus && typeof _lastFocus.focus === 'function') {
    try { _lastFocus.focus(); } catch (e) {}
  }
  _lastFocus = null;
}

function wireModalBase() {
  var bg = $('.modal-bg');
  if (!bg) return;
  bg.onclick = function (e) { if (e.target === bg) tutupModal(); };
  $$('[data-tutup-modal]', bg).forEach(function (b) { b.onclick = tutupModal; });

  /* Trap Tab focus inside dialog */
  var focusables = function () {
    return $$('a[href], button:not([disabled]), input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', bg)
      .filter(function (el) { return !el.closest('[hidden]'); });
  };
  var list = focusables();
  if (list.length) list[0].focus();
  bg.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var els = focusables();
    if (!els.length) return;
    var first = els[0], last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

function segarkan() {
  if (typeof render === 'function') render();
  if (U) renderShell();
}

/* === Accessible Form Modal v2 (Supports chips, segmented, live file preview & per-field inline errors) === */
function bukaForm(judul, fields, nilai, onSave, opts) {
  _lastFocus = document.activeElement;
  opts = opts || {};
  var submitLabel = opts.submitLabel || 'Simpan';
  var html = '<div class="modal-bg" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
    '<form class="modal" novalidate>' +
      '<div class="modal-head">' +
        '<h3 id="modal-title">' + esc(judul) + '</h3>' +
        '<button type="button" class="icon-btn" data-tutup-modal aria-label="Tutup formulir">' + icon('x', 20) + '</button>' +
      '</div>' +
      '<div class="modal-body">' +
        '<div id="f-err" class="alert" role="alert" hidden></div>';

  fields.forEach(function (f) {
    var v = nilai[f.name] != null ? nilai[f.name] : '';
    var w = f.when ? ' data-when="' + f.when.field + '" data-values="' + f.when.values.join(',') + '"' : '';
    var hint = f.hint ? '<span class="hint">' + esc(f.hint) + '</span>' : '';
    var errId = 'err-' + f.name;
    var reqMark = f.required ? '<span class="req" aria-hidden="true">*</span>' : '';

    if (f.type === 'checks') {
      html += '<fieldset class="checks"' + w + '><legend>' + esc(f.label) + reqMark + '</legend>' +
        f.options.map(function (o) {
          return '<label><input type="checkbox" name="' + f.name + '" value="' + esc(o[0]) + '"' + ((v || []).indexOf(o[0]) >= 0 ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
        }).join('') + hint + '<span class="field-error" id="' + errId + '" hidden></span></fieldset>';
      return;
    }

    if (f.type === 'chips') {
      html += '<div class="field"' + w + '>' +
        '<span class="field-label">' + esc(f.label) + reqMark + '</span>' +
        '<input type="hidden" name="' + f.name + '" value="' + esc(v) + '">' +
        '<div class="chip-grid" data-chip-for="' + f.name + '">' +
        f.options.map(function (o) {
          var selected = String(o[0]) === String(v);
          var asp = ASPEK_STYLE[o[0]];
          var dot = asp ? '<span class="aspect-dot" style="background:' + asp.color + '" aria-hidden="true"></span>' : '';
          return '<button type="button" class="choice-chip' + (selected ? ' active' : '') + '" data-val="' + esc(o[0]) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' + dot + esc(o[1]) + '</button>';
        }).join('') +
        '</div>' + hint + '<span class="field-error" id="' + errId + '" hidden></span></div>';
      return;
    }

    if (f.type === 'segmented') {
      html += '<div class="field"' + w + '>' +
        '<span class="field-label">' + esc(f.label) + reqMark + '</span>' +
        '<input type="hidden" name="' + f.name + '" value="' + esc(v) + '">' +
        '<div class="seg-group" data-seg-for="' + f.name + '">' +
        f.options.map(function (o) {
          var selected = String(o[0]) === String(v);
          return '<button type="button" class="seg-btn' + (selected ? ' active' : '') + '" data-val="' + esc(o[0]) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' + esc(o[1]) + '</button>';
        }).join('') +
        '</div>' + hint + '<span class="field-error" id="' + errId + '" hidden></span></div>';
      return;
    }

    var inputId = 'fld-' + f.name;
    html += '<div class="field"' + w + '><label for="' + inputId + '">' + esc(f.label) + reqMark + '</label>';
    if (f.type === 'select') {
      html += '<select id="' + inputId + '" name="' + f.name + '" aria-describedby="' + errId + '">' +
        (f.blank ? '<option value="">' + esc(f.blank) + '</option>' : '') +
        f.options.map(function (o) {
          return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
        }).join('') + '</select>';
    } else if (f.type === 'textarea') {
      html += '<textarea id="' + inputId + '" name="' + f.name + '" rows="4" aria-describedby="' + errId + '" placeholder="' + esc(f.placeholder || '') + '">' + esc(v) + '</textarea>';
    } else if (f.type === 'file') {
      html += '<input id="' + inputId + '" type="file" name="' + f.name + '" accept="image/*" aria-describedby="' + errId + '">' +
        '<div class="file-preview" id="preview-' + f.name + '"' + (nilai.photo_url || nilai.file_path ? '' : ' hidden') + '>' +
        '<img src="' + esc(nilai.photo_url || nilai.file_path || '') + '" alt="Pratinjau gambar">' +
        '<div><b>Pratinjau gambar</b><p class="meta">Akan dioptimalkan otomatis saat disimpan.</p></div></div>';
    } else {
      html += '<input id="' + inputId + '" name="' + f.name + '" type="' + (f.type || 'text') + '" value="' + (f.type === 'password' ? '' : esc(v)) + '" autocomplete="off" placeholder="' + esc(f.placeholder || '') + '" aria-describedby="' + errId + '"' + (f.inputmode ? ' inputmode="' + f.inputmode + '"' : '') + '>';
    }
    html += hint + '<span class="field-error" id="' + errId + '" hidden></span></div>';
  });

  html += '</div><div class="modal-foot">' +
    '<button type="button" class="btn ghost" data-tutup-modal>Batal</button>' +
    '<button type="submit" class="btn">' + esc(submitLabel) + '</button>' +
  '</div></form></div>';

  $('#modal-root').innerHTML = html;
  wireModalBase();

  var form = $('#modal-root form');
  var sync = function () {
    $$('[data-when]', form).forEach(function (el) {
      var target = form.elements[el.dataset.when];
      var val = target ? target.value : '';
      el.hidden = el.dataset.values.split(',').indexOf(val) < 0;
    });
  };
  form.addEventListener('change', sync);

  /* Wire chip & segmented selectors */
  $$('[data-chip-for], [data-seg-for]', form).forEach(function (group) {
    var fname = group.dataset.chipFor || group.dataset.segFor;
    group.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-val]');
      if (!btn) return;
      form.elements[fname].value = btn.dataset.val;
      $$('button[data-val]', group).forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var errEl = $('#err-' + fname, form);
      if (errEl) errEl.hidden = true;
      sync();
    });
  });

  /* Wire live file previews */
  $$('input[type="file"]', form).forEach(function (inp) {
    inp.addEventListener('change', function () {
      var f = inp.files[0];
      var prev = $('#preview-' + inp.name, form);
      if (!prev) return;
      if (!f || !/^image\//.test(f.type)) { prev.hidden = true; return; }
      var fr = new FileReader();
      fr.onload = function () {
        prev.querySelector('img').src = fr.result;
        prev.hidden = false;
      };
      fr.readAsDataURL(f);
    });
  });

  sync();

  var tampil = function (f) { return !f.when || f.when.values.indexOf(form.elements[f.when.field].value) >= 0; };

  var clearFieldErrors = function () {
    $('#f-err', form).hidden = true;
    $$('.field-error', form).forEach(function (el) { el.hidden = true; el.textContent = ''; });
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
  };

  var clearOneError = function (name) {
    var errEl = $('#err-' + name, form);
    if (errEl) { errEl.hidden = true; errEl.textContent = ''; }
    var ctrl = form.elements[name];
    if (ctrl && ctrl.removeAttribute) ctrl.removeAttribute('aria-invalid');
  };

  var setFieldError = function (name, msg, shouldFocus) {
    var errEl = $('#err-' + name, form);
    if (errEl) { errEl.textContent = msg; errEl.hidden = false; }
    var ctrl = form.elements[name];
    if (ctrl && ctrl.setAttribute) ctrl.setAttribute('aria-invalid', 'true');
    if (shouldFocus && ctrl && typeof ctrl.focus === 'function' && ctrl.type !== 'hidden') ctrl.focus();
  };

  var readFieldVal = function (f) {
    var el = form.elements[f.name];
    if (!tampil(f)) return f.type === 'checks' ? [] : '';
    if (f.type === 'file') return el && el.files ? el.files[0] : null;
    if (f.type === 'checks') return $$('input[name="' + f.name + '"]:checked', form).map(function (c) { return +c.value; });
    if (!el) return '';
    return f.type === 'password' ? el.value : el.value.trim();
  };

  var validateField = function (f, shouldFocus) {
    if (!tampil(f)) { clearOneError(f.name); return { ok: true, val: f.type === 'checks' ? [] : '' }; }
    var val = readFieldVal(f);
    if (f.required && (!val || (Array.isArray(val) && !val.length))) {
      setFieldError(f.name, f.label + ' wajib diisi.', shouldFocus);
      return { ok: false, val: val };
    }
    if (f.type === 'email' && val && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) {
      setFieldError(f.name, 'Format email tidak valid.', shouldFocus);
      return { ok: false, val: val };
    }
    clearOneError(f.name);
    return { ok: true, val: val };
  };

  /* On-blur validation & live clear-on-input */
  fields.forEach(function (f) {
    if (f.type === 'checks') {
      $$('input[name="' + f.name + '"]', form).forEach(function (cb) {
        cb.addEventListener('change', function () { validateField(f, false); });
      });
      return;
    }
    var ctrl = form.elements[f.name];
    if (!ctrl || ctrl.type === 'hidden') return;
    ctrl.addEventListener('blur', function () {
      ctrl.dataset.touched = '1';
      validateField(f, false);
    });
    var clearEv = (f.type === 'select' || f.type === 'file' || f.type === 'date') ? 'change' : 'input';
    ctrl.addEventListener(clearEv, function () {
      if (ctrl.getAttribute('aria-invalid') === 'true' || ctrl.dataset.touched === '1') {
        validateField(f, false);
      }
    });
  });

  var tampilError = function (msg) {
    var b = $('#f-err', form);
    b.textContent = msg;
    b.hidden = false;
    b.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  form.onsubmit = function (e) {
    e.preventDefault();
    clearFieldErrors();
    var data = {};
    var firstErr = false;

    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      var res = validateField(f, !firstErr);
      data[f.name] = res.val;
      if (!res.ok) firstErr = true;
    }
    if (firstErr) return;

    Promise.resolve(onSave(data)).then(function (err) {
      if (err) tampilError(err);
      else { tutupModal(); segarkan(); }
    });
  };
}

function konfirmasi(teks, fn, opts) {
  _lastFocus = document.activeElement;
  opts = opts || {};
  var yesLabel = opts.yesLabel || 'Ya, lanjutkan';
  var yesCls = opts.danger ? 'btn danger' : 'btn';
  $('#modal-root').innerHTML =
    '<div class="modal-bg" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">' +
      '<div class="modal" style="max-width:440px">' +
        '<div class="modal-head"><h3 id="confirm-title">' + esc(opts.title || 'Konfirmasi') + '</h3>' +
          '<button type="button" class="icon-btn" data-tutup-modal aria-label="Tutup">' + icon('x', 20) + '</button></div>' +
        '<div class="modal-body"><p>' + esc(teks) + '</p></div>' +
        '<div class="modal-foot"><button type="button" class="btn ghost" data-tutup-modal>Batal</button><button type="button" class="' + yesCls + '" data-yes>' + esc(yesLabel) + '</button></div>' +
      '</div>' +
    '</div>';
  wireModalBase();
  $('[data-yes]').onclick = function () {
    var yesBtn = $('[data-yes]');
    if (yesBtn) yesBtn.disabled = true;
    Promise.resolve(fn())
      .then(function () { tutupModal(); segarkan(); })
      .catch(function (err) {
        if (yesBtn) yesBtn.disabled = false;
        toast((err && err.message) || 'Aksi gagal diproses.', true);
      });
  };
}

/* === Split Lightbox + Two-Way Threaded Discussion (portofolio & dashboard-ortu) === */
function bukaGambar(p, opts) {
  if (!p || !U) return;
  opts = opts || {};
  var pid = typeof p === 'object' ? p.portfolio_id : +p;
  p = cari(db.portfolios, 'portfolio_id', pid) || (typeof p === 'object' ? p : null);
  if (!p) return;

  var modalRoot = $('#modal-root');
  if (!opts.keepFocus && (!modalRoot || !modalRoot.innerHTML)) {
    _lastFocus = document.activeElement;
  }
  _activePortfolioId = p.portfolio_id;

  var diskusi = (db.comments || []).filter(function (c) { return c.portfolio_id === p.portfolio_id; })
    .sort(function (a, b) {
      var cmp = String(a.created_at).localeCompare(String(b.created_at));
      return cmp !== 0 ? cmp : (a.comment_id - b.comment_id);
    });

  var bolehDiskusi = U && (U.role_id === 2 || (U.role_id === 3 && p.verification_status === 'approved'));
  var byId = {};
  diskusi.forEach(function (c) { byId[c.comment_id] = c; });

  function rootIdOf(c) {
    var cur = c, guard = 0;
    while (cur && cur.parent_id && byId[cur.parent_id] && guard < 10) {
      cur = byId[cur.parent_id];
      guard++;
    }
    return cur ? cur.comment_id : c.comment_id;
  }

  function renderPesan(item, rootId, isReply) {
    var author = pengguna(item.user_id);
    var roleLabel = ROLE[author.role_id] || '';
    var roleCls = author.role_id === 2 ? 'is-guru' : author.role_id === 3 ? 'is-ortu' : '';
    var waktu = typeof waktuTgl === 'function' ? waktuTgl(item.created_at) : tgl(item.created_at);
    var replyTag = isReply && item.reply_to_name
      ? '<div class="comment-reply-tag">Membalas ' + esc(item.reply_to_name) + '</div>'
      : '';
    var replyBtn = bolehDiskusi
      ? '<div class="comment-actions"><button type="button" class="btn subtle sm" data-reply-root="' + rootId + '" data-reply-name="' + esc(author.full_name) + '">Balas</button></div>'
      : '';
    return '<div class="comment-item' + (isReply ? ' comment-reply' : '') + (roleCls ? ' ' + roleCls : '') + '">' +
      '<div class="feed-top">' +
        '<div class="comment-author"><b>' + esc(author.full_name) + '</b>' +
          (roleLabel ? '<span class="comment-role ' + roleCls + '">' + esc(roleLabel) + '</span>' : '') +
        '</div>' +
        '<span class="meta">' + esc(waktu) + '</span>' +
      '</div>' +
      replyTag +
      '<p>' + esc(item.body) + '</p>' +
      replyBtn +
    '</div>';
  }

  var roots = diskusi.filter(function (c) { return !c.parent_id || !byId[c.parent_id]; });
  var isiKomentar = roots.map(function (c) {
    var balasan = diskusi.filter(function (x) {
      return x.comment_id !== c.comment_id && rootIdOf(x) === c.comment_id;
    }).map(function (x) {
      return renderPesan(x, c.comment_id, true);
    }).join('');
    return renderPesan(c, c.comment_id, false) + balasan;
  }).join('');

  var defaultPlaceholder = U.role_id === 3
    ? 'Tulis komentar, apresiasi, atau pertanyaan untuk guru...'
    : 'Tulis tanggapan atau catatan untuk orang tua...';
  var defaultSubmitLabel = U.role_id === 3 ? 'Kirim komentar' : 'Kirim tanggapan';

  var composerHtml = '';
  if (bolehDiskusi) {
    composerHtml = '<div class="comment-composer">' +
      '<div id="replying-banner" class="replying-pill" hidden><span id="replying-label"></span><button type="button" id="cancel-reply" aria-label="Batal membalas">' + icon('x', 14) + '</button></div>' +
      '<input type="hidden" id="reply-root" value="">' +
      '<input type="hidden" id="reply-to-name" value="">' +
      '<label for="komentar-baru" class="sr-only">Tulis pesan diskusi</label>' +
      '<textarea id="komentar-baru" rows="2" placeholder="' + esc(defaultPlaceholder) + '"></textarea>' +
      '<div class="comment-composer-foot">' +
        '<span class="meta">Ctrl+Enter untuk kirim</span>' +
        '<button type="button" class="btn sm" id="btn-kirim-diskusi" data-kirim-diskusi="' + p.portfolio_id + '">' + esc(defaultSubmitLabel) + '</button>' +
      '</div>' +
    '</div>';
  }

  var emptyMsg = bolehDiskusi
    ? 'Belum ada diskusi pada karya ini. Mulai percakapan langsung dengan menulis pesan di bawah.'
    : 'Belum ada diskusi pada karya ini.';

  $('#modal-root').innerHTML =
    '<div class="modal-bg" role="dialog" aria-modal="true" aria-labelledby="lb-title">' +
      '<div class="modal lightbox">' +
        '<div class="modal-head">' +
          '<div style="min-width:0"><h3 id="lb-title">' + esc(p.title) + '</h3><p class="meta">' + esc(kegiatan(p.activity_id).activity_name) + ' · ' + esc(targetPorto(p)) + ' · ' + tgl(p.uploaded_at) + '</p></div>' +
          '<button type="button" class="icon-btn" data-tutup-modal aria-label="Tutup pratinjau karya">' + icon('x', 20) + '</button>' +
        '</div>' +
        '<div class="lightbox-grid">' +
          '<div class="lightbox-media"><img src="' + esc(p.file_path) + '" alt="' + esc(p.title) + '"></div>' +
          '<div class="lightbox-panel">' +
            '<div class="lightbox-scroll">' +
              (p.description ? '<p class="measure">' + esc(p.description) + '</p>' : '') +
              (U.role_id !== 3 ? '<div>' + badge('verification_status', p.verification_status) + (p.revision_note ? '<div class="note">Catatan revisi: ' + esc(p.revision_note) + '</div>' : '') + '</div>' : '') +
              '<div class="stack"><h4 style="font-size:15px">Diskusi orang tua & guru (' + diskusi.length + ')</h4>' +
                '<div class="comment-list">' + (isiKomentar || '<p class="meta">' + emptyMsg + '</p>') + '</div>' +
              '</div>' +
            '</div>' +
            composerHtml +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

  wireModalBase();

  var scrollEl = $('.lightbox-scroll');
  if (scrollEl && opts.scrollToBottom) {
    scrollEl.scrollTop = scrollEl.scrollHeight;
  }

  var ta = $('#komentar-baru');
  var btnKirim = $('#btn-kirim-diskusi');
  var replyRootEl = $('#reply-root');
  var replyNameEl = $('#reply-to-name');
  var banner = $('#replying-banner');
  var bannerLabel = $('#replying-label');

  function resetReply() {
    if (replyRootEl) replyRootEl.value = '';
    if (replyNameEl) replyNameEl.value = '';
    if (banner) banner.hidden = true;
    if (ta) ta.placeholder = defaultPlaceholder;
    if (btnKirim) btnKirim.textContent = defaultSubmitLabel;
  }

  $$('[data-reply-root]').forEach(function (b) {
    b.onclick = function () {
      if (replyRootEl) replyRootEl.value = b.dataset.replyRoot;
      if (replyNameEl) replyNameEl.value = b.dataset.replyName;
      if (bannerLabel) bannerLabel.textContent = 'Membalas ' + b.dataset.replyName;
      if (banner) banner.hidden = false;
      if (btnKirim) btnKirim.textContent = 'Kirim balasan';
      if (ta) {
        ta.placeholder = 'Tulis balasan untuk ' + b.dataset.replyName + '...';
        ta.focus();
      }
    };
  });

  var cr = $('#cancel-reply');
  if (cr) cr.onclick = resetReply;

  function kirimPesan() {
    if (!ta) return;
    var v = ta.value.trim();
    if (!v) return toast('Pesan diskusi tidak boleh kosong.', true);
    var rootId = Number(replyRootEl && replyRootEl.value) || null;
    var targetName = (replyNameEl && replyNameEl.value) || '';
    if (btnKirim) btnKirim.disabled = true;

    api('POST', '/api/portfolios/' + p.portfolio_id + '/comments', {
      body: v,
      parent_id: rootId,
      reply_to_name: rootId ? targetName : ''
    }).then(function (res) {
      if (typeof render === 'function') render();
      toast(res.message || (rootId ? 'Balasan terkirim.' : 'Pesan diskusi terkirim.'));
      var freshPor = cari(db.portfolios, 'portfolio_id', p.portfolio_id);
      if (freshPor) bukaGambar(freshPor, { keepFocus: true, scrollToBottom: true, focusComposer: true });
    }).catch(function (err) {
      if (btnKirim) btnKirim.disabled = false;
      toast(err.message || 'Gagal mengirim pesan diskusi.', true);
    });
  }

  if (btnKirim) btnKirim.onclick = kirimPesan;
  if (ta) {
    ta.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        kirimPesan();
      }
    });
    if (opts.focusComposer) ta.focus();
  }
}

function targetPorto(p) { return p.student_id ? siswa(p.student_id).full_name : 'Kelas ' + p.class_name; }

/* === Shared Accessible SVG Charts === */
function renderDonutSVG(hit, total) {
  var keys = [
    { k: 'present', label: 'Hadir', color: '#156F4B' },
    { k: 'excused', label: 'Izin',  color: '#D97706' },
    { k: 'sick',    label: 'Sakit', color: '#64748B' },
    { k: 'absent',  label: 'Alpha', color: '#D51E28' }
  ];
  var r = 56, C = 2 * Math.PI * r, offset = 0;
  var pct = total ? Math.round((hit.present || 0) / total * 100) : 0;
  var activeCount = total ? keys.filter(function (item) { return (hit[item.k] || 0) > 0; }).length : 0;
  var capGap = activeCount > 1 ? 17 : 0;
  var segs = total ? keys.map(function (item) {
    var val = hit[item.k] || 0;
    if (!val) return '';
    var len = (val / total) * C;
    var segLen = activeCount === 1 ? C : (len > capGap + 1 ? len - capGap : 1);
    var segOff = activeCount === 1 ? 0 : (len > capGap + 1 ? offset + capGap / 2 : offset + len / 2 - 0.5);
    var out = '<circle cx="74" cy="74" r="' + r + '" fill="none" stroke="' + item.color + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + segLen.toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-segOff).toFixed(2) + '"/>';
    offset += len;
    return out;
  }).join('') : '';

  var svg = '<div class="donut-svg-box" role="img" aria-label="Tingkat kehadiran ' + pct + ' persen dari ' + total + ' catatan">' +
    '<svg viewBox="0 0 148 148">' +
      '<circle cx="74" cy="74" r="' + r + '" fill="none" stroke="var(--bg-subtle)" stroke-width="14"/>' +
      segs +
    '</svg>' +
    '<div class="donut-center"><b>' + pct + '%</b><span>Hadir</span></div>' +
  '</div>';

  var legend = '<div class="legend">' + keys.map(function (item) {
    return '<div class="legend-row"><span class="legend-key"><i style="background:' + item.color + '"></i>' + item.label + '</span><span class="legend-val">' + (hit[item.k] || 0) + '</span></div>';
  }).join('') + '</div>';

  return '<div class="donut-wrap">' + svg + legend + '</div>';
}

function renderAspectBars(devList) {
  var per = ASPEK.map(function (a) {
    return { a: a, n: devList.filter(function (d) { return d.development_aspect === a; }).length };
  });
  var maks = Math.max.apply(null, per.map(function (x) { return x.n; }).concat(1));
  return '<div class="bars">' + per.map(function (x) {
    var st = ASPEK_STYLE[x.a] || { color: 'var(--brand-primary)' };
    var w = Math.round((x.n / maks) * 100);
    return '<div class="bar-row">' +
      '<div class="bar-head"><span class="bar-name"><span class="aspect-dot" style="background:' + st.color + '" aria-hidden="true"></span>' + esc(x.a) + '</span><span class="bar-count">' + x.n + ' catatan</span></div>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + w + '%;--asp-color:' + st.color + '"></div></div>' +
    '</div>';
  }).join('') + '</div>';
}

/* === Verifikasi Kepala Sekolah (P-SPEC 3.5 dan 5.5) === */
function tombolVerif(tipe, r) {
  if (!U || U.role_id !== 4 || r.verification_status !== 'pending') return '';
  var id = tipe === 'dev' ? r.development_id : r.portfolio_id;
  return '<button type="button" class="btn sm" data-aksi="setuju" data-tipe="' + tipe + '" data-id="' + id + '">Setujui</button>' +
    '<button type="button" class="btn danger sm" data-aksi="revisi" data-tipe="' + tipe + '" data-id="' + id + '">Minta revisi</button>';
}

function aksiVerifikasi(aksi, id, tipe) {
  var r = tipe === 'dev' ? cari(db.development, 'development_id', id) : cari(db.portfolios, 'portfolio_id', id);
  if (!r || r.verification_status !== 'pending') return toast('Data ini sudah diverifikasi.', true);
  var endpoint = tipe === 'dev' ? ('/api/development/' + id + '/verify') : ('/api/portfolios/' + id + '/verify');
  if (aksi === 'setuju') {
    api('POST', endpoint, { decision: 'approved' })
      .then(function (res) {
        toast(res.message || 'Catatan disetujui dan tampil untuk orang tua.');
        segarkan();
      })
      .catch(function (err) { toast(err.message, true); });
  } else {
    bukaForm('Minta revisi', [
      { name: 'note', label: 'Catatan revisi untuk guru', type: 'textarea', required: true, placeholder: 'Jelaskan bagian yang perlu dilengkapi atau diperbaiki...' }
    ], {}, function (d) {
      return api('POST', endpoint, { decision: 'revision', revision_note: d.note })
        .then(function (res) { toast(res.message || 'Permintaan revisi dikirim ke guru.'); return ''; })
        .catch(function (err) { return err.message || 'Gagal mengirim revisi.'; });
    }, { submitLabel: 'Kirim catatan revisi' });
  }
}

function opsiSiswa() {
  return siswaBoleh().filter(function (s) { return s.status === 'active'; })
    .map(function (s) { return [s.student_id, s.full_name + ' (' + s.class_name + ')']; });
}

function pasangFilter(key) {
  var sel = $('#filter-siswa');
  if (!sel) return;
  var f = sessionStorage.getItem(key) || '';
  sel.innerHTML = '<option value="">Semua siswa</option>' +
    siswaBoleh().map(function (s) {
      return '<option value="' + s.student_id + '"' + (String(f) === String(s.student_id) ? ' selected' : '') + '>' + esc(s.full_name) + '</option>';
    }).join('');
  sel.onchange = function () { sessionStorage.setItem(key, sel.value); segarkan(); };
}

/* index.html — Interaksi Landing Page Portal TK Telkom Mojokerto
   1. Lively Typewriter Hero + Ambient Desktop Pointer Parallax + Scroll Progress
   2. Progressive Staggered Scroll Reveals (dengan fallback aman)
   3. Live App-Frame Preview (Orang Tua, Absensi Guru interaktif, Rapor SVG)
   4. Role Explorer, 7-Aspect Interactive Explorer + Rubric Highlight & Mobile Sheet */
'use strict';

(function () {
  /* === 0. Active Session Awareness (ubah tombol Masuk -> Buka dashboard jika sudah login) === */
  var current = typeof user === 'function' ? user() : null;
  if (current && current.status === 'active') {
    var dest = current.must_change_password ? 'ubah-sandi.html' : HOME[current.role_id];
    $$('[data-primary-auth]').forEach(function (a) {
      a.href = dest;
      var span = a.querySelector('span:first-child');
      if (span) span.textContent = 'Buka dashboard';
      else a.textContent = 'Buka dashboard';
    });
  }

  /* === 0b. Transparent-over-Hero -> Solid White Nav + Scroll Progress + Active Link Sync === */
  var nav = $('#lp-nav');
  var progressBar = $('#lp-scroll-progress');
  var navLinks = $$('.lp-links a[href^="#"]');
  var sectionIds = navLinks.map(function (a) { return a.getAttribute('href').slice(1); });

  if (nav) {
    var syncNav = function () {
      var y = window.scrollY || window.pageYOffset || 0;
      nav.classList.toggle('is-scrolled', y > 40);

      if (progressBar) {
        var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        var ratio = Math.min(1, Math.max(0, y / maxScroll));
        progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }

      var activeId = sectionIds[0] || 'utama';
      var offset = y + 150;
      sectionIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.offsetTop <= offset) activeId = id;
      });
      navLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + activeId);
      });
    };
    window.addEventListener('scroll', syncNav, { passive: true });
    window.addEventListener('resize', syncNav, { passive: true });
    syncNav();
  }

  /* === 0c. Lively Human-Cadence Typewriter on Hero Golden Headline === */
  var typedEl = $('#hero-typed');
  var cursorEl = $('.hero-cursor');
  if (typedEl) {
    var phrases = ['Tumbuh Kembang', 'Portofolio Karya', 'Absensi Harian', 'Rapor Semester'];
    var pIdx = 0;
    var cIdx = 0;
    var deleting = false;

    var setTypingState = function (active) {
      if (cursorEl) cursorEl.classList.toggle('is-typing', !!active);
    };

    var stepType = function () {
      var word = phrases[pIdx];
      if (!deleting) {
        setTypingState(true);
        cIdx++;
        typedEl.textContent = word.slice(0, cIdx);
        if (cIdx < word.length) {
          /* Variasi ritme ketik alami (lebih cepat pada spasi, lembut pada huruf) */
          var ch = word.charAt(cIdx - 1);
          var delay = ch === ' ' ? 50 : 62 + Math.floor(Math.random() * 28);
          setTimeout(stepType, delay);
        } else {
          setTypingState(false);
          deleting = true;
          setTimeout(stepType, 1750);
        }
      } else {
        setTypingState(true);
        cIdx--;
        typedEl.textContent = word.slice(0, cIdx);
        if (cIdx > 0) {
          setTimeout(stepType, 34);
        } else {
          setTypingState(false);
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(stepType, 280);
        }
      }
    };

    /* Mulai mengetik segera saat halaman terbuka agar efek ketik langsung terasa hidup */
    typedEl.textContent = '';
    setTypingState(true);
    setTimeout(stepType, 220);
  }

  /* === 0d. Subtle Smooth Desktop Pointer Parallax on Hero === */
  var heroEl = $('.lp-hero');
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroEl && finePointer && !reducedMotion) {
    var tx = 0, ty = 0, cx = 0, cy = 0, rafId = 0;
    var tickParallax = function () {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      heroEl.style.setProperty('--px', cx.toFixed(2) + 'px');
      heroEl.style.setProperty('--py', cy.toFixed(2) + 'px');
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        rafId = requestAnimationFrame(tickParallax);
      } else {
        rafId = 0;
      }
    };
    heroEl.addEventListener('pointermove', function (e) {
      var rect = heroEl.getBoundingClientRect();
      var nx = ((e.clientX - rect.left) / rect.width) - 0.5;
      var ny = ((e.clientY - rect.top) / rect.height) - 0.5;
      tx = nx * 16;
      ty = ny * 10;
      if (!rafId) rafId = requestAnimationFrame(tickParallax);
    }, { passive: true });
    heroEl.addEventListener('pointerleave', function () {
      tx = 0;
      ty = 0;
      if (!rafId) rafId = requestAnimationFrame(tickParallax);
    });
  }

  /* === 0e. Progressive Staggered Scroll Reveals (dengan safety fallback) === */
  if (!reducedMotion && 'IntersectionObserver' in window) {
    var revealGroups = [
      { sel: '.lp-section-head', stagger: 0 },
      { sel: '.app-stage', stagger: 0 },
      { sel: '.role-explorer', stagger: 0 },
      { sel: '.flow-step', stagger: 85 },
      { sel: '.aspect-explorer', stagger: 0 },
      { sel: '.desktop-mockup, .phone-mockup', stagger: 120 },
      { sel: '.lp-close-top', stagger: 0 }
    ];
    var targets = [];
    revealGroups.forEach(function (g) {
      $$(g.sel).forEach(function (el, idx) {
        var r = el.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.92) {
          el.classList.add('lp-reveal');
          if (g.stagger) el.style.setProperty('--rv-delay', (idx * g.stagger) + 'ms');
          targets.push(el);
        }
      });
    });

    if (targets.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

      targets.forEach(function (el) { io.observe(el); });

      /* Safety fallback saat scroll cepat / jump anchor agar tidak pernah tertahan transparan */
      var revealVisibleFallback = function () {
        var vh = window.innerHeight || 800;
        targets.forEach(function (el) {
          if (el.classList.contains('is-in')) return;
          if (el.getBoundingClientRect().top <= vh + 40) {
            el.classList.add('is-in');
            io.unobserve(el);
          }
        });
      };
      window.addEventListener('scroll', revealVisibleFallback, { passive: true });
    }
  }

  /* Helper untuk animasi transisi panel halus saat tab/pilihan berganti */
  function animateSwap(el) {
    if (!el || reducedMotion) return;
    el.classList.remove('is-swapping');
    void el.offsetWidth;
    el.classList.add('is-swapping');
  }

  /* === 1. Mobile Navigation Sheet === */
  var menuBtn = $('#lp-menu-btn');
  var sheet = $('#lp-mobile-sheet');
  var menuSvgOpen = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var menuSvgClose = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  var closeSheet = function () {
    if (!sheet || !menuBtn) return;
    sheet.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Buka menu navigasi');
    menuBtn.innerHTML = menuSvgOpen;
    document.body.style.overflow = '';
  };

  if (menuBtn && sheet) {
    menuBtn.onclick = function () {
      var open = sheet.hidden;
      sheet.hidden = !open;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      menuBtn.innerHTML = open ? menuSvgClose : menuSvgOpen;
      document.body.style.overflow = open ? 'hidden' : '';
    };
    $$('a', sheet).forEach(function (a) { a.addEventListener('click', closeSheet); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
  }

  /* === 2. Live App-Frame Tabs + Interactive Roll-Call === */
  var heroRollState = [
    { id: 1, initial: 'A', name: 'Aisyah Putri', nis: '1001', status: 'present' },
    { id: 2, initial: 'B', name: 'Bima Pratama', nis: '1002', status: 'present' },
    { id: 3, initial: 'C', name: 'Citra Lestari', nis: '1003', status: 'sick' }
  ];

  var heroScoreVals = [7, 8, 9, 10, 7, 8, 9];
  var heroAspectShort = ['Agama', 'Kognitif', 'Bahasa', 'M. Kasar', 'M. Halus', 'Sos-Emo', 'Seni'];

  function renderMiniChart(vals, activeIndex) {
    var cx = function (i) { return 62 + i * 76; };
    var cy = function (v) { return 190 - (v - 1) * 16; };
    var grid = [2, 4, 6, 8, 10].map(function (n) {
      var y = cy(n);
      return '<line x1="40" y1="' + y + '" x2="546" y2="' + y + '" class="chart-gridline"/>' +
             '<text x="30" y="' + (y + 4) + '" text-anchor="end" class="chart-tick">' + n + '</text>';
    }).join('');

    var pts = vals.map(function (v, i) { return { x: cx(i), y: cy(v), v: v }; });
    var poly = pts.map(function (p) { return p.x + ',' + p.y; }).join(' ');
    var area = pts[0].x + ',190 ' + poly + ' ' + pts[pts.length - 1].x + ',190';
    var guide = typeof activeIndex === 'number' && pts[activeIndex]
      ? '<line x1="' + pts[activeIndex].x + '" y1="36" x2="' + pts[activeIndex].x + '" y2="190" stroke="var(--brand-primary)" stroke-width="1.5" stroke-dasharray="4 4"/>'
      : '';

    return '<svg viewBox="0 0 572 224" style="width:100%;height:auto;display:block" role="img" aria-label="Grafik contoh capaian tujuh aspek skala 1 sampai 10">' +
      grid +
      '<line x1="40" y1="36" x2="40" y2="190" class="chart-axis"/>' +
      '<line x1="40" y1="190" x2="546" y2="190" class="chart-axis"/>' +
      guide +
      '<polygon class="chart-area" points="' + area + '"/>' +
      '<polyline class="chart-line" points="' + poly + '"/>' +
      pts.map(function (p, i) {
        var on = i === activeIndex;
        return '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (on ? 6.5 : 4.5) + '" fill="' + (on ? 'var(--brand-primary)' : '#fff') + '" stroke="var(--brand-primary)" stroke-width="2.5"/>' +
               '<text x="' + p.x + '" y="' + (p.y - 11) + '" text-anchor="middle" class="chart-val">' + p.v + '</text>' +
               '<text x="' + p.x + '" y="210" text-anchor="middle" class="chart-label" style="' + (on ? 'fill:var(--brand-primary);font-weight:700' : '') + '">' + esc(heroAspectShort[i]) + '</text>';
      }).join('') +
    '</svg>';
  }

  function renderHeroTab(key, withAnim) {
    var stage = $('#hero-frame-stage');
    if (!stage) return;

    if (key === 'ortu') {
      stage.innerHTML =
        '<div class="student-pass">' +
          '<div class="student-pass-main" style="padding:14px 16px">' +
            '<div class="student-pass-person" style="gap:12px">' +
              '<span class="student-avatar" style="width:48px;height:48px;flex-basis:48px;font-size:17px">A</span>' +
              '<div class="student-pass-info">' +
                '<h3 style="font-size:1.05rem">Aisyah Putri</h3>' +
                '<span class="student-pass-meta">Kelas TK A · NIS 1001 · Ibu Sari Dewi</span>' +
              '</div>' +
            '</div>' +
            '<span class="badge b-approved">Hadir hari ini</span>' +
          '</div>' +
        '</div>' +
        '<div class="metric-ledger cols-3">' +
          '<div class="metric-cell" style="padding:14px"><span class="metric-label">Kehadiran</span><b class="metric-value" style="font-size:1.35rem">88%</b><span class="metric-sub">Semester Ganjil</span></div>' +
          '<div class="metric-cell" style="padding:14px"><span class="metric-label">Catatan</span><b class="metric-value" style="font-size:1.35rem">12</b><span class="metric-sub">Disetujui Kepsek</span></div>' +
          '<div class="metric-cell" style="padding:14px"><span class="metric-label">Portofolio</span><b class="metric-value" style="font-size:1.35rem">4</b><span class="metric-sub">Karya belajar</span></div>' +
        '</div>' +
        '<div class="card" style="padding:16px;gap:8px">' +
          '<div class="feed-top">' +
            '<span class="aspect-tag" style="--asp-color:var(--aspect-bahasa);--asp-bg:var(--aspect-bahasa-bg)"><span class="aspect-dot"></span>Bahasa</span>' +
            '<span class="meta tnum">20 Okt 2026 · Bu Rina Wulandari</span>' +
          '</div>' +
          '<p style="font-size:14px">Mulai mengenal huruf vokal dan mampu menyebutkan nama benda di ruang kelas dengan percaya diri.</p>' +
        '</div>';
      if (withAnim) animateSwap(stage);
      return;
    }

    if (key === 'absensi') {
      var counts = { present: 0, excused: 0, sick: 0, absent: 0 };
      heroRollState.forEach(function (s) { counts[s.status]++; });
      var opts = [['present', 'Hadir'], ['excused', 'Izin'], ['sick', 'Sakit'], ['absent', 'Alpha']];

      stage.innerHTML =
        '<div class="card-head">' +
          '<div><h3 style="font-size:15px">Absensi harian · Kelas TK A</h3><p class="meta">Coba klik status kehadiran di bawah ini</p></div>' +
          '<span class="badge b-approved tnum">' + counts.present + ' Hadir · ' + (counts.excused + counts.sick + counts.absent) + ' Lainnya</span>' +
        '</div>' +
        '<div class="hero-rc-list">' +
          heroRollState.map(function (s) {
            return '<div class="hero-rc-row">' +
              '<div class="student-cell">' +
                '<span class="student-avatar sm">' + s.initial + '</span>' +
                '<div class="student-cell-text"><b>' + esc(s.name) + '</b><span class="meta tnum">NIS ' + s.nis + '</span></div>' +
              '</div>' +
              '<div class="hero-rc-pills" role="group" aria-label="Status ' + esc(s.name) + '">' +
                opts.map(function (o) {
                  var on = s.status === o[0];
                  return '<button type="button" class="att-pill" data-hero-rc="' + s.id + '" data-st="' + o[0] + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + o[1] + '</button>';
                }).join('') +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div class="info-note" style="font-size:13px">Guru mencatat seluruh murid dalam satu layar tanpa membuka formulir satu per satu.</div>';
      if (withAnim) animateSwap(stage);
      return;
    }

    if (key === 'rapor') {
      stage.innerHTML =
        '<div class="card" style="padding:18px;gap:14px">' +
          '<div class="card-head">' +
            '<div><h3 style="font-size:15px">Laporan Perkembangan Semester · Aisyah Putri</h3><span class="meta">TK Telkom Mojokerto · Skala 1–10</span></div>' +
            '<span class="badge b-approved">Disetujui</span>' +
          '</div>' +
          renderMiniChart(heroScoreVals, 3) +
          '<p class="meta">Grafik memperbarui otomatis saat guru memilih nilai tiap aspek dan siap dicetak PDF A4.</p>' +
        '</div>';
      if (withAnim) animateSwap(stage);
    }
  }

  var heroTabs = $('#hero-frame-tabs');
  if (heroTabs) {
    heroTabs.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-hero-tab]');
      if (!btn) return;
      $$('button[data-hero-tab]', heroTabs).forEach(function (b) {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      renderHeroTab(btn.dataset.heroTab, true);
    });
  }

  var heroStage = $('#hero-frame-stage');
  if (heroStage) {
    heroStage.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-hero-rc]');
      if (!btn) return;
      var id = +btn.dataset.heroRc;
      heroRollState.forEach(function (s) { if (s.id === id) s.status = btn.dataset.st; });
      renderHeroTab('absensi', false);
    });
  }
  renderHeroTab('ortu', false);

  /* === 3. Role Explorer (Section 3) === */
  var ROLES_DATA = {
    guru: {
      title: 'Ruang kerja Guru',
      desc: 'Dirancang agar pencatatan harian selesai cepat di sela mendampingi murid, baik dari ponsel di ruang kelas maupun laptop saat akhir semester.',
      points: [
        'Pilih kelas aktif (TK A / TK B) sekali klik dari sidebar',
        'Absensi satu kelas sekaligus dengan tombol Hadir, Izin, Sakit, Alpha',
        'Catat observasi tujuh aspek perkembangan dengan chip pilih cepat',
        'Unggah foto karya kegiatan dan balas diskusi orang tua',
        'Susun rapor semester skala 1–10 dengan grafik yang bergerak live',
        'Terima catatan revisi kepala sekolah secara jelas per item'
      ],
      fragment:
        '<div class="card-head"><b style="font-size:14px">Contoh antarmuka Guru · Pilih aspek cepat</b><span class="badge b-pending">Menunggu verifikasi</span></div>' +
        '<div class="chip-grid">' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-bahasa);--asp-bg:var(--aspect-bahasa-bg)"><span class="aspect-dot"></span>Bahasa</span>' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-motorik-halus);--asp-bg:var(--aspect-motorik-halus-bg)"><span class="aspect-dot"></span>Motorik Halus</span>' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-sosial);--asp-bg:var(--aspect-sosial-bg)"><span class="aspect-dot"></span>Sosial-Emosional</span>' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-seni);--asp-bg:var(--aspect-seni-bg)"><span class="aspect-dot"></span>Seni</span>' +
        '</div>'
    },
    ortu: {
      title: 'Beranda Orang Tua',
      desc: 'Fokus memberi ketenangan harian di layar ponsel. Orang tua hanya melihat catatan, foto karya, dan rapor yang sudah diverifikasi kepala sekolah.',
      points: [
        'Kartu identitas anak dan status kehadiran terakhir langsung di atas',
        'Berpindah profil anak dengan mudah jika memiliki lebih dari satu anak',
        'Baca linimasa catatan perkembangan berdasarkan tujuh aspek',
        'Buka galeri foto karya ukuran penuh dan tulis komentar ke guru',
        'Unduh atau cetak Laporan Perkembangan Semester format PDF A4',
        'Daftar mandiri dan langsung aktif dengan NIS serta tanggal lahir anak'
      ],
      fragment:
        '<div class="card-head"><b style="font-size:14px">Contoh antarmuka Orang Tua · Diskusi portofolio</b><span class="meta">Terverifikasi</span></div>' +
        '<div class="comment-item" style="background:var(--bg-surface)"><b>Ibu Sari Dewi</b><p style="font-size:13.5px">Aisyah senang sekali bercerita soal lukisan hewannya di rumah, terima kasih Bu Rina.</p></div>'
    },
    kepsek: {
      title: 'Pusat Verifikasi Kepala Sekolah',
      desc: 'Seluruh catatan observasi, foto karya, dan laporan semester melewati tinjauan mutu terlebih dahulu sebelum tampil di akun orang tua.',
      points: [
        'Ringkasan antrean verifikasi langsung di beranda sekolah',
        'Tinjau laporan semester berdampingan (daftar kiri, lembar rapor kanan)',
        'Bar keputusan tetap terlihat untuk Setujui atau Minta revisi',
        'Pantau kehadiran dan sebaran tujuh aspek seluruh kelas',
        'Susun laporan umum sekolah dengan filter jenis data dan tanggal',
        'Cetak rekap kelembagaan langsung dalam tata letak A4 rapi'
      ],
      fragment:
        '<div class="card-head"><div><b style="font-size:14px">Keputusan Kepala Sekolah · Aisyah Putri (TK A)</b><p class="meta">Laporan yang disetujui langsung tersedia bagi orang tua.</p></div>' +
        '<div class="actions"><span class="btn danger sm" style="pointer-events:none">Minta revisi</span><span class="btn sm" style="pointer-events:none">Setujui laporan</span></div></div>'
    },
    admin: {
      title: 'Panel Administrasi Sekolah',
      desc: 'Menjaga keteraturan akun pengguna dan data induk peserta didik agar seluruh alur monitoring berjalan akurat sejak hari pertama.',
      points: [
        'Setujui atau tolak pendaftaran akun guru dan kepala sekolah langsung dari beranda',
        'Kelola status akun (menunggu, aktif, nonaktif, ditolak) dengan penjaga admin terakhir',
        'Kelompokkan akun orang tua secara otomatis berdasarkan kelas anak',
        'Kelola data induk siswa: NIS, kelas, tanggal lahir, status, dan foto',
        'Hubungkan relasi orang tua dan anak secara terstruktur',
        'Wajib ganti sandi awal untuk akun baru buatan admin'
      ],
      fragment:
        '<div class="card-head"><div class="student-cell"><span class="student-avatar sm">P</span><div class="student-cell-text"><b>Pak Dani Setiawan</b><span class="meta">Guru · Pendaftaran baru</span></div></div>' +
        '<div class="actions"><span class="btn sm" style="pointer-events:none">Setujui</span><span class="btn danger sm" style="pointer-events:none">Tolak</span></div></div>'
    }
  };

  function renderRolePanel(key, withAnim) {
    var host = $('#role-detail-panel');
    var data = ROLES_DATA[key];
    if (!host || !data) return;
    var checkSvg = '<span class="ic" aria-hidden="true" style="width:18px;height:18px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>';
    host.innerHTML =
      '<div class="stack" style="gap:8px">' +
        '<h3>' + esc(data.title) + '</h3>' +
        '<p class="muted measure">' + esc(data.desc) + '</p>' +
      '</div>' +
      '<ul class="role-check-list">' +
        data.points.map(function (pt) { return '<li>' + checkSvg + '<span>' + esc(pt) + '</span></li>'; }).join('') +
      '</ul>' +
      '<div class="role-fragment">' + data.fragment + '</div>';
    if (withAnim) animateSwap(host);
  }

  var roleNav = $('#role-nav');
  if (roleNav) {
    roleNav.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-role-tab]');
      if (!btn) return;
      $$('button[data-role-tab]', roleNav).forEach(function (b) {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      renderRolePanel(btn.dataset.roleTab, true);
    });
  }
  renderRolePanel('guru', false);

  /* === 4. Interactive 7-Aspect Explorer + Live SVG Chart + Rubric Sync === */
  var ASPECT_SAMPLES = [
    { name: 'Agama & Moral', score: 8, note: 'Mengucapkan salam saat masuk kelas, berdoa sebelum belajar, dan terbiasa mengucapkan terima kasih kepada teman.' },
    { name: 'Kognitif', score: 8, note: 'Mampu mengelompokkan balok berdasarkan warna dan bentuk serta membilang benda konkret satu sampai sepuluh.' },
    { name: 'Bahasa', score: 9, note: 'Mulai mengenal huruf vokal, menyimak cerita pendek, dan mampu menyebutkan nama benda di sekitar ruang kelas.' },
    { name: 'Motorik Kasar', score: 10, note: 'Menjaga keseimbangan saat berjalan di garis lurus serta melompat dengan kedua kaki saat senam pagi bersama.' },
    { name: 'Motorik Halus', score: 7, note: 'Dapat memegang gunting dengan posisi jari tepat dan menggunting kertas mengikuti garis lurus dengan rapi.' },
    { name: 'Sosial-Emosional', score: 8, note: 'Mau bergantian memakai mainan balok bersama teman sekelas dan mampu menyampaikan perasaannya dengan tenang.' },
    { name: 'Seni', score: 9, note: 'Antusias memilih kombinasi warna saat mewarnai gambar hewan serta bernyanyi mengikuti irama lagu daerah.' }
  ];

  var sampleScores = ASPECT_SAMPLES.map(function (x) { return x.score; });

  function scoreToBand(score) {
    if (score <= 3) return '1';
    if (score <= 6) return '2';
    if (score <= 8) return '3';
    return '4';
  }

  function renderAspectExplorer(idx, withAnim) {
    var listHost = $('#aspect-ledger');
    var chartHost = $('#aspect-chart-host');
    var noteHost = $('#aspect-note-box');
    if (!listHost || !chartHost || !noteHost) return;

    listHost.innerHTML = ASPECT_SAMPLES.map(function (item, i) {
      var st = ASPEK_STYLE[item.name] || { color: 'var(--brand-primary)' };
      var on = i === idx;
      return '<button type="button" class="aspect-row-btn" data-aspect-idx="' + i + '" aria-selected="' + (on ? 'true' : 'false') + '">' +
        '<span class="bar-name"><span class="aspect-dot" style="background:' + st.color + '" aria-hidden="true"></span>' + esc(item.name) + '</span>' +
        '<span class="aspect-score-pill">' + item.score + ' / 10</span>' +
      '</button>';
    }).join('');

    var cur = ASPECT_SAMPLES[idx];
    var curSt = ASPEK_STYLE[cur.name] || { color: 'var(--brand-primary)', bg: 'var(--bg-subtle)' };
    chartHost.innerHTML = renderMiniChart(sampleScores, idx);
    noteHost.innerHTML =
      '<div class="feed-top">' +
        '<span class="aspect-tag" style="--asp-color:' + curSt.color + ';--asp-bg:' + curSt.bg + '"><span class="aspect-dot"></span>' + esc(cur.name) + '</span>' +
        '<span class="meta tnum">Skor contoh ' + cur.score + '/10 · ' + esc(rubrikSkor(cur.score)) + '</span>' +
      '</div>' +
      '<p style="font-size:14.5px;color:var(--ink-primary)">' + esc(cur.note) + '</p>';

    var activeBand = scoreToBand(cur.score);
    $$('#rubric-row .rubric-cell').forEach(function (cell) {
      cell.classList.toggle('is-active', cell.dataset.band === activeBand);
    });

    if (withAnim) animateSwap(noteHost);
  }

  var aspectLedger = $('#aspect-ledger');
  if (aspectLedger) {
    aspectLedger.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-aspect-idx]');
      if (!btn) return;
      renderAspectExplorer(+btn.dataset.aspectIdx, true);
    });
  }
  renderAspectExplorer(2, false);
})();

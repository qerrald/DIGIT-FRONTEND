/* index.blade.php — Interaksi Landing Page Portal TK Telkom Mojokerto
   1. Active Session Awareness, Transparent->Solid Nav, Scroll Progress & Active Section Sync
   2. Typewriter Hero + Subtle Desktop Pointer Parallax + Progressive Scroll Reveals
   3. Pratinjau Portal Orang Tua (4 tombol di bawah frame: Absensi, Perkembangan, Portofolio, Laporan Anak; isi frame statis/fix) */
'use strict';

(function () {
  /* === 0. Active Session Awareness === */
  var dest = typeof window.__DIGIT_AUTH_DEST__ === 'string' && window.__DIGIT_AUTH_DEST__ ? window.__DIGIT_AUTH_DEST__ : null;
  if (dest) {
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
      var atBottom = (y + window.innerHeight) >= (document.documentElement.scrollHeight - 80);
      if (atBottom && sectionIds.indexOf('kontak') >= 0) {
        activeId = 'kontak';
      } else {
        var offset = y + 160;
        sectionIds.forEach(function (id) {
          if (id === 'kontak') return;
          var el = document.getElementById(id);
          if (el && el.offsetTop <= offset) activeId = id;
        });
      }
      navLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + activeId);
      });
    };
    window.addEventListener('scroll', syncNav, { passive: true });
    window.addEventListener('resize', syncNav, { passive: true });
    syncNav();

    /* Pastikan klik tautan #kontak menyingkap penuh sticky reveal footer */
    $$('a[href="#kontak"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      });
    });
  }

  /* === 0c. Typewriter Hero === */
  var typedEl = $('#hero-typed');
  var cursorEl = $('.hero-cursor');
  if (typedEl) {
    var phrases = ['Tumbuh Kembang', 'Portofolio Karya', 'Absensi Harian', 'Rapor Semester'];
    var pIdx = 0, cIdx = 0, deleting = false;
    var setTypingState = function (active) { if (cursorEl) cursorEl.classList.toggle('is-typing', !!active); };

    var stepType = function () {
      var word = phrases[pIdx];
      if (!deleting) {
        setTypingState(true);
        cIdx++;
        typedEl.textContent = word.slice(0, cIdx);
        if (cIdx < word.length) {
          var ch = word.charAt(cIdx - 1);
          setTimeout(stepType, ch === ' ' ? 50 : 62 + Math.floor(Math.random() * 28));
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
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) rafId = requestAnimationFrame(tickParallax);
      else rafId = 0;
    };
    heroEl.addEventListener('pointermove', function (e) {
      var rect = heroEl.getBoundingClientRect();
      tx = (((e.clientX - rect.left) / rect.width) - 0.5) * 16;
      ty = (((e.clientY - rect.top) / rect.height) - 0.5) * 10;
      if (!rafId) rafId = requestAnimationFrame(tickParallax);
    }, { passive: true });
    heroEl.addEventListener('pointerleave', function () {
      tx = 0; ty = 0;
      if (!rafId) rafId = requestAnimationFrame(tickParallax);
    });
  }

  /* === 0e. Progressive Staggered Scroll Reveals === */
  if (!reducedMotion && 'IntersectionObserver' in window) {
    var revealGroups = [
      { sel: '.about-media-col, .about-content-col', stagger: 90 },
      { sel: '.lp-section-head', stagger: 0 },
      { sel: '.app-stage', stagger: 0 },
      { sel: '.preview-tab-card', stagger: 65 }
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
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
      targets.forEach(function (el) { io.observe(el); });

      var revealVisibleFallback = function () {
        var vh = window.innerHeight || 800;
        targets.forEach(function (el) {
          if (el.classList.contains('is-in')) return;
          if (el.getBoundingClientRect().top <= vh + 40) { el.classList.add('is-in'); io.unobserve(el); }
        });
      };
      window.addEventListener('scroll', revealVisibleFallback, { passive: true });
    }
  }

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

  /* === 2. Pratinjau Statis Portal Orang Tua (dikendalikan 4 tombol di bawah frame) === */
  var CAPTIONS = {
    absensi: 'Portal Orang Tua · Absensi Anak',
    perkembangan: 'Portal Orang Tua · Catatan Perkembangan',
    portofolio: 'Portal Orang Tua · Portofolio Karya & Diskusi',
    laporan: 'Portal Orang Tua · Laporan Perkembangan Semester'
  };

  function renderStaticReportChart() {
    var items = [
      { short: 'Agama', v: 8 },
      { short: 'Kognitif', v: 8 },
      { short: 'Bahasa', v: 9 },
      { short: 'M. Kasar', v: 10 },
      { short: 'M. Halus', v: 8 },
      { short: 'Sos-Emo', v: 9 },
      { short: 'Seni', v: 9 }
    ];
    var cx = function (i) { return 58 + i * 78; };
    var cy = function (v) { return 152 - (v - 1) * 13.5; };
    var grid = [2, 4, 6, 8, 10].map(function (n) {
      var y = cy(n);
      return '<line x1="38" y1="' + y + '" x2="548" y2="' + y + '" class="chart-gridline"/>' +
             '<text x="28" y="' + (y + 4) + '" text-anchor="end" class="chart-tick">' + n + '</text>';
    }).join('');
    var pts = items.map(function (d, i) { return { x: cx(i), y: cy(d.v), v: d.v, short: d.short }; });
    var poly = pts.map(function (p) { return p.x + ',' + p.y; }).join(' ');
    var area = pts[0].x + ',152 ' + poly + ' ' + pts[pts.length - 1].x + ',152';

    return '<svg viewBox="0 0 576 182" class="preview-chart-svg" role="img" aria-label="Grafik capaian tujuh aspek skala 1 sampai 10">' +
      grid +
      '<line x1="38" y1="20" x2="38" y2="152" class="chart-axis"/>' +
      '<line x1="38" y1="152" x2="548" y2="152" class="chart-axis"/>' +
      '<polygon class="chart-area" points="' + area + '"/>' +
      '<polyline class="chart-line" points="' + poly + '"/>' +
      pts.map(function (p) {
        return '<circle cx="' + p.x + '" cy="' + p.y + '" r="4.5" fill="#fff" stroke="var(--brand-primary)" stroke-width="2.4"/>' +
               '<text x="' + p.x + '" y="' + (p.y - 10) + '" text-anchor="middle" class="chart-val">' + p.v + '</text>' +
               '<text x="' + p.x + '" y="170" text-anchor="middle" class="chart-label">' + esc(p.short) + '</text>';
      }).join('') +
    '</svg>';
  }

  function renderPreview(key, withAnim) {
    var stage = $('#hero-frame-stage');
    var cap = $('#preview-frame-caption');
    if (!stage) return;
    if (cap && CAPTIONS[key]) cap.textContent = CAPTIONS[key];

    if (key === 'absensi') {
      stage.innerHTML =
        '<div class="student-pass">' +
          '<div class="student-pass-main" style="padding:13px 18px">' +
            '<div class="student-pass-person" style="gap:12px">' +
              '<span class="student-avatar" style="width:44px;height:44px;flex-basis:44px;font-size:15px">A</span>' +
              '<div class="student-pass-info">' +
                '<h3 style="font-size:1.02rem">Aisyah Putri</h3>' +
                '<span class="student-pass-meta">Kelas TK A · NIS 1001 · Ibu Sari Dewi</span>' +
              '</div>' +
            '</div>' +
            '<span class="badge b-approved">Hadir hari ini</span>' +
          '</div>' +
        '</div>' +
        '<div class="metric-ledger cols-4">' +
          '<div class="metric-cell" style="padding:11px 14px"><span class="metric-label">Hadir</span><b class="metric-value tnum" style="font-size:1.3rem">22</b><span class="metric-sub">92% kehadiran</span></div>' +
          '<div class="metric-cell" style="padding:11px 14px"><span class="metric-label">Izin</span><b class="metric-value tnum" style="font-size:1.3rem">1</b><span class="metric-sub">Acara keluarga</span></div>' +
          '<div class="metric-cell" style="padding:11px 14px"><span class="metric-label">Sakit</span><b class="metric-value tnum" style="font-size:1.3rem">1</b><span class="metric-sub">Demam ringan</span></div>' +
          '<div class="metric-cell" style="padding:11px 14px"><span class="metric-label">Alpha</span><b class="metric-value tnum" style="font-size:1.3rem">0</b><span class="metric-sub">Tanpa keterangan</span></div>' +
        '</div>' +
        '<div class="pv-att-list">' +
          '<div class="pv-att-row"><span class="tnum meta">28 Okt 2026</span><b>Masuk tepat waktu · Senam pagi ceria</b><span class="badge b-approved">Hadir</span></div>' +
          '<div class="pv-att-row"><span class="tnum meta">27 Okt 2026</span><b>Demam ringan, istirahat di rumah</b><span class="badge b-neutral">Sakit</span></div>' +
        '</div>';
      if (withAnim) animateSwap(stage);
      return;
    }

    if (key === 'perkembangan') {
      stage.innerHTML =
        '<div class="pv-aspect-strip">' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-agama);--asp-bg:var(--aspect-agama-bg)"><span class="aspect-dot"></span>Agama &amp; Moral</span>' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-kognitif);--asp-bg:var(--aspect-kognitif-bg)"><span class="aspect-dot"></span>Kognitif</span>' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-bahasa);--asp-bg:var(--aspect-bahasa-bg)"><span class="aspect-dot"></span>Bahasa</span>' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-motorik-kasar);--asp-bg:var(--aspect-motorik-kasar-bg)"><span class="aspect-dot"></span>Motorik Kasar</span>' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-motorik-halus);--asp-bg:var(--aspect-motorik-halus-bg)"><span class="aspect-dot"></span>Motorik Halus</span>' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-sosial);--asp-bg:var(--aspect-sosial-bg)"><span class="aspect-dot"></span>Sosial-Emosional</span>' +
          '<span class="aspect-tag" style="--asp-color:var(--aspect-seni);--asp-bg:var(--aspect-seni-bg)"><span class="aspect-dot"></span>Seni</span>' +
        '</div>' +
        '<div class="pv-dev-list">' +
          '<div class="card" style="padding:14px 16px;gap:7px">' +
            '<div class="feed-top">' +
              '<span class="aspect-tag" style="--asp-color:var(--aspect-bahasa);--asp-bg:var(--aspect-bahasa-bg)"><span class="aspect-dot"></span>Bahasa</span>' +
              '<span class="meta tnum">26 Okt 2026 · Bu Rina Wulandari · <b style="color:var(--leaf-ink)">Terverifikasi</b></span>' +
            '</div>' +
            '<p style="font-size:14px;color:var(--ink-primary)">Aisyah mulai mengenal huruf vokal dengan baik, antusias menyimak cerita pendek, dan mampu menyebutkan nama benda di sekitar ruang kelas dengan percaya diri.</p>' +
          '</div>' +
          '<div class="card" style="padding:14px 16px;gap:7px">' +
            '<div class="feed-top">' +
              '<span class="aspect-tag" style="--asp-color:var(--aspect-motorik-halus);--asp-bg:var(--aspect-motorik-halus-bg)"><span class="aspect-dot"></span>Motorik Halus</span>' +
              '<span class="meta tnum">24 Okt 2026 · Bu Rina Wulandari · <b style="color:var(--leaf-ink)">Terverifikasi</b></span>' +
            '</div>' +
            '<p style="font-size:14px;color:var(--ink-primary)">Sudah dapat memegang gunting dengan posisi jari yang tepat serta menggunting kertas warna mengikuti pola garis lurus dengan rapi dan tenang.</p>' +
          '</div>' +
        '</div>';
      if (withAnim) animateSwap(stage);
      return;
    }

    if (key === 'portofolio') {
      stage.innerHTML =
        '<div class="pv-porto-grid">' +
          '<article class="pv-porto-card">' +
            '<div class="pv-porto-media"><img src="/assets/login-slide-2.webp" alt="Contoh karya gambar murid TK Telkom Mojokerto"></div>' +
            '<div class="pv-porto-body">' +
              '<div class="feed-top"><b>Lukisan Taman &amp; Rumah</b><span class="badge b-approved">Terverifikasi</span></div>' +
              '<span class="meta">Kegiatan: Mewarnai Bersama · 21 Okt 2026</span>' +
              '<p>Aisyah memadukan warna cerah dan menceritakan gambar rumahnya di depan teman sekelas.</p>' +
            '</div>' +
          '</article>' +
          '<article class="pv-porto-card">' +
            '<div class="pv-porto-chat">' +
              '<div class="feed-top"><b>Diskusi 2 Arah dengan Guru</b><span class="meta">2 pesan</span></div>' +
              '<div class="pv-bubble is-parent"><small>Ibu Sari Dewi · Orang Tua</small><p>Aisyah senang sekali cerita soal lukisannya di rumah, terima kasih Bu Rina!</p></div>' +
              '<div class="pv-bubble is-teacher"><small>Bu Rina Wulandari · Guru TK A</small><p>Sama-sama Ibu Sari, Aisyah hari ini sangat fokus dan percaya diri saat bercerita.</p></div>' +
            '</div>' +
          '</article>' +
        '</div>';
      if (withAnim) animateSwap(stage);
      return;
    }

    if (key === 'laporan') {
      stage.innerHTML =
        '<div class="card" style="padding:15px 18px;gap:12px">' +
          '<div class="card-head">' +
            '<div>' +
              '<h3 style="font-size:15px">Laporan Perkembangan Semester · Aisyah Putri (TK A)</h3>' +
              '<span class="meta">Semester Ganjil 2026/2027 · Grafik capaian 7 aspek skala 1–10 · Siap cetak PDF A4</span>' +
            '</div>' +
            '<span class="badge b-approved">Disetujui Kepala Sekolah</span>' +
          '</div>' +
          renderStaticReportChart() +
          '<div class="pv-rubric-bar">' +
            '<span><b>1–3</b> Perlu stimulasi</span>' +
            '<span><b>4–6</b> Mulai berkembang</span>' +
            '<span><b>7–8</b> Sesuai harapan</span>' +
            '<span class="is-hi"><b>9–10</b> Berkembang sangat baik</span>' +
          '</div>' +
        '</div>';
      if (withAnim) animateSwap(stage);
    }
  }

  var tabDock = $('#hero-frame-tabs');
  if (tabDock) {
    tabDock.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-hero-tab]');
      if (!btn) return;
      $$('button[data-hero-tab]', tabDock).forEach(function (b) {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      renderPreview(btn.dataset.heroTab, true);
    });
  }
  renderPreview('absensi', false);

  /* === 3. Motion Primitives / Animate UI: Sliding Tabs + Blur-Fade Transition Panel (#tentang) === */
  var aboutTabsWrap = $('#about-motion-tabs');
  var aboutTabPill = $('#about-tab-pill');
  if (aboutTabsWrap && aboutTabPill) {
    var aboutBtns = $$('button[data-about-tab]', aboutTabsWrap);
    var aboutPanes = $$('[data-about-pane]');

    var moveAboutPill = function (btn, immediate) {
      if (!btn) return;
      if (immediate) aboutTabPill.style.transition = 'none';
      aboutTabPill.style.width = btn.offsetWidth + 'px';
      aboutTabPill.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
      if (immediate) {
        void aboutTabPill.offsetWidth;
        aboutTabPill.style.transition = '';
      }
    };

    var setAboutTab = function (key, withAnim) {
      var activeBtn = null;
      aboutBtns.forEach(function (b) {
        var on = b.dataset.aboutTab === key;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        if (on) activeBtn = b;
      });
      moveAboutPill(activeBtn, !withAnim);

      aboutPanes.forEach(function (pane) {
        var on = pane.dataset.aboutPane === key;
        pane.hidden = !on;
        pane.classList.toggle('is-active', on);
        pane.classList.remove('is-entering');
        if (on && withAnim && !reducedMotion) {
          void pane.offsetWidth;
          pane.classList.add('is-entering');
        }
      });
    };

    aboutTabsWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-about-tab]');
      if (btn) setAboutTab(btn.dataset.aboutTab, true);
    });

    var syncActivePill = function () {
      var cur = aboutBtns.find(function (b) { return b.getAttribute('aria-selected') === 'true'; });
      moveAboutPill(cur, true);
    };

    window.addEventListener('resize', syncActivePill, { passive: true });
    window.addEventListener('load', syncActivePill, { passive: true });

    if (typeof ResizeObserver === 'function') {
      var tabRo = new ResizeObserver(syncActivePill);
      aboutBtns.forEach(function (b) { tabRo.observe(b); });
    }

    setAboutTab('profil', false);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncActivePill);
    }
  }

  /* === 4. Motion Primitives: Interactive 3D Tilt + Glare on Gate Photo === */
  var tiltCard = $('#about-tilt-card');
  if (tiltCard && finePointer && !reducedMotion) {
    tiltCard.addEventListener('pointermove', function (e) {
      var r = tiltCard.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      var rotY = (px - 0.5) * 9;
      var rotX = (0.5 - py) * 7;
      tiltCard.classList.add('is-tilting');
      tiltCard.style.transform = 'perspective(1000px) rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg)';
      tiltCard.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      tiltCard.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    }, { passive: true });

    tiltCard.addEventListener('pointerleave', function () {
      tiltCard.classList.remove('is-tilting');
      tiltCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  }

  /* === 5. Aceternity UI / Motion Primitives: Pointer-Tracking Card Spotlight === */
  if (finePointer) {
    $$('[data-spotlight]').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
      }, { passive: true });
    });
  }
})();

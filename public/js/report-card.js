/* TK Telkom Mojokerto shared semester report-card renderer. Loaded by teacher, parent, and principal report pages. */
'use strict';

function periodeSemester() {
  var d = new Date(), m = d.getMonth() + 1;
  var sem = m >= 7 ? 'Ganjil' : 'Genap';
  var tahun = m >= 7 ? d.getFullYear() + '/' + (d.getFullYear() + 1) : (d.getFullYear() - 1) + '/' + d.getFullYear();
  return sem + ' ' + tahun;
}

function rentangSemester(semester) {
  var m = /^(Ganjil|Genap)\s+(\d{4})\/(\d{4})$/i.exec(String(semester || '').trim());
  if (m) {
    return m[1].toLowerCase() === 'ganjil'
      ? [m[2] + '-07-01', m[2] + '-12-31']
      : [m[3] + '-01-01', m[3] + '-06-30'];
  }
  var y = new Date().getFullYear();
  return String(semester || '').toLowerCase().indexOf('ganjil') >= 0
    ? [y + '-07-01', y + '-12-31']
    : [y + '-01-01', y + '-06-30'];
}

function snapshotSiswa(s, semesterLabel) {
  var semester = semesterLabel || periodeSemester();
  var range = rentangSemester(semester);
  var startStr = range[0], endStr = range[1];
  var inRange = function (d) {
    var sDate = String(d || '').slice(0, 10);
    return sDate >= startStr && sDate <= endStr;
  };
  var att = db.attendance.filter(function (a) { return a.student_id === s.student_id && inRange(a.attendance_date); });
  var count = { present: 0, excused: 0, sick: 0, absent: 0 };
  att.forEach(function (a) { count[a.attendance_status] = (count[a.attendance_status] || 0) + 1; });

  var approved = db.portfolios.filter(function (p) {
    return p.verification_status === 'approved' &&
      inRange(p.uploaded_at) &&
      ((p.student_id === s.student_id) || (p.class_name === s.class_name));
  }).map(function (p) {
    return {
      title: p.title,
      description: p.description,
      file_path: p.file_path,
      file_name: p.file_name,
      uploaded_at: p.uploaded_at,
      activity_name: kegiatan(p.activity_id).activity_name,
      activity_date: kegiatan(p.activity_id).activity_date
    };
  });

  var activities = db.activities.filter(function (a) {
    return inRange(a.activity_date) &&
      (a.class_name === s.class_name || !a.class_name || approved.some(function (p) { return p.activity_name === a.activity_name; }));
  }).map(function (a) {
    return { activity_name: a.activity_name, activity_date: a.activity_date, description: a.description };
  });

  return {
    student: {
      student_id: s.student_id,
      full_name: s.full_name,
      student_number: s.student_number,
      birth_date: s.birth_date,
      gender: s.gender,
      class_name: s.class_name,
      photo_url: s.photo_url || ''
    },
    attendance: count,
    attendance_total: att.length,
    development: db.development.filter(function (d) {
      return d.student_id === s.student_id && d.verification_status === 'approved' && inRange(d.record_date);
    }).map(function (d) {
      return { date: d.record_date, aspect: d.development_aspect, assessment: d.assessment };
    }),
    portfolios: approved,
    activities: activities
  };
}

function renderReportChartSVG(vals) {
  var scores = ASPEK.map(function (a) { return Math.max(0, Math.min(10, Number(vals[a] || 0))); });
  var chartX = function (i) { return 84 + i * 84; };
  var chartY = function (v) { return v <= 0 ? 238 : 238 - (v - 1) * 20; };

  var chartGrid = Array.from({ length: 10 }, function (_, i) {
    var n = i + 1, y = chartY(n);
    return '<line x1="56" y1="' + y + '" x2="626" y2="' + y + '" class="chart-gridline"/>' +
           '<text x="42" y="' + (y + 4) + '" text-anchor="end" class="chart-tick">' + n + '</text>';
  }).join('');

  var hasAny = scores.some(function (v) { return v > 0; });
  var ptsArr = scores.map(function (v, i) { return { x: chartX(i), y: chartY(v), v: v }; });
  var points = ptsArr.map(function (p) { return p.x + ',' + p.y; }).join(' ');
  var areaPoints = hasAny
    ? ptsArr[0].x + ',238 ' + points + ' ' + ptsArr[ptsArr.length - 1].x + ',238'
    : '';

  var chartLabels = ASPEK.map(function (a, i) {
    var words = a.split(' ');
    var first = words.slice(0, Math.ceil(words.length / 2)).join(' ');
    var second = words.slice(Math.ceil(words.length / 2)).join(' ');
    return '<text x="' + chartX(i) + '" y="262" text-anchor="middle" class="chart-label">' +
      '<tspan x="' + chartX(i) + '">' + esc(first) + '</tspan>' +
      (second ? '<tspan x="' + chartX(i) + '" dy="14">' + esc(second) + '</tspan>' : '') +
    '</text>';
  }).join('');

  return '<svg class="report-chart" viewBox="0 0 664 292" role="img" aria-label="Grafik nilai perkembangan tujuh aspek skala 1 sampai 10">' +
    '<text x="14" y="148" transform="rotate(-90 14 148)" class="chart-axis-title" text-anchor="middle">Nilai (1–10)</text>' +
    chartGrid +
    '<line x1="56" y1="54" x2="56" y2="238" class="chart-axis"/>' +
    '<line x1="56" y1="238" x2="626" y2="238" class="chart-axis"/>' +
    (hasAny ? '<polygon class="chart-area" points="' + areaPoints + '"/>' : '') +
    (hasAny ? '<polyline class="chart-line" points="' + points + '"/>' : '') +
    ptsArr.map(function (p, i) {
      if (!p.v) return '';
      return '<circle class="chart-point" cx="' + p.x + '" cy="' + p.y + '" r="5"><title>' + esc(ASPEK[i]) + ': ' + p.v + '/10</title></circle>' +
             '<text class="chart-val" x="' + p.x + '" y="' + (p.y - 11) + '" text-anchor="middle">' + p.v + '</text>';
    }).join('') +
    chartLabels +
  '</svg>';
}

function renderReportCard(r, editable) {
  var snap = r.snapshot || snapshotSiswa(siswa(r.student_id));
  var st = snap.student;
  var vals = r.scores || {};
  var semesterLabel = r.semester || periodeSemester();

  var scoreBlock = '';
  if (editable) {
    scoreBlock = '<div class="score-matrix">' + ASPEK.map(function (a) {
      var cur = Number(vals[a] || 0);
      var asp = ASPEK_STYLE[a] || { color: 'var(--brand-primary)' };
      return '<div class="score-row" data-score-aspect="' + esc(a) + '">' +
        '<input type="hidden" name="score-' + esc(a) + '" value="' + (cur || '') + '">' +
        '<div class="score-row-top">' +
          '<span class="bar-name"><span class="aspect-dot" style="background:' + asp.color + '"></span>' + esc(a) + '</span>' +
          '<span class="score-rubric" data-rubric-for="' + esc(a) + '">' + (cur ? cur + '/10 · ' + rubrikSkor(cur) : 'Pilih skor 1–10') + '</span>' +
        '</div>' +
        '<div class="score-scale" role="group" aria-label="Skor ' + esc(a) + '">' +
          Array.from({ length: 10 }, function (_, idx) {
            var n = idx + 1;
            var on = cur === n;
            return '<button type="button" class="score-num" data-score-val="' + n + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + n + '</button>';
          }).join('') +
        '</div>' +
      '</div>';
    }).join('') + '</div>';
  } else {
    scoreBlock = '<div class="score-matrix">' + ASPEK.map(function (a) {
      var cur = Number(vals[a] || 0);
      var asp = ASPEK_STYLE[a] || { color: 'var(--brand-primary)' };
      return '<div class="score-row"><div class="score-row-top">' +
        '<span class="bar-name"><span class="aspect-dot" style="background:' + asp.color + '"></span>' + esc(a) + '</span>' +
        '<span class="tnum"><b>' + (cur || '-') + '/10</b> <span class="meta">· ' + esc(rubrikSkor(cur)) + '</span></span>' +
      '</div></div>';
    }).join('') + '</div>';
  }

  return '<article class="report-card">' +
    '<header class="report-letterhead">' +
      '<div class="student-cell" style="gap:14px">' +
        '<img src="/assets/logo.png" alt="Logo TK Telkom Mojokerto">' +
        '<div>' +
          '<h2 style="font-size:1.3rem">Laporan Perkembangan Semester</h2>' +
          '<p class="muted">TK Telkom Mojokerto · Semester ' + esc(semesterLabel) + '</p>' +
        '</div>' +
      '</div>' +
      (r.status ? badge('verification_status', r.status) : '') +
    '</header>' +

    '<section class="stack report-student-box" style="gap:14px">' +
      '<div class="student-cell" style="gap:14px">' +
        fotoSiswa(st.student_id, 'lg') +
        '<div class="student-cell-text">' +
          '<h3 style="font-size:1.2rem">' + esc(st.full_name) + '</h3>' +
          '<span class="muted">Kelas ' + esc(st.class_name) + ' · Nomor Induk Siswa ' + esc(st.student_number) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="report-profile-grid">' +
        '<div><span>Nomor Induk Siswa</span><b class="tnum">' + esc(st.student_number) + '</b></div>' +
        '<div><span>Kelas</span><b>' + esc(st.class_name) + '</b></div>' +
        '<div><span>Tanggal lahir & usia</span><b>' + tgl(st.birth_date) + ' (' + esc(umur(st.birth_date)) + ')</b></div>' +
        '<div><span>Jenis kelamin</span><b>' + esc(L.gender[st.gender]) + '</b></div>' +
      '</div>' +
    '</section>' +

    '<section class="report-section report-section-att">' +
      '<div class="report-section-head"><h3>Rekap kehadiran semester</h3></div>' +
      renderDonutSVG(snap.attendance, snap.attendance_total) +
    '</section>' +

    '<section class="report-section report-section-scores">' +
      '<div class="report-section-head"><h3>Capaian tujuh aspek perkembangan</h3><p class="muted">Skala penilaian 1 (perlu stimulasi) hingga 10 (berkembang sangat baik).</p></div>' +
      scoreBlock +
      '<div class="report-chart-wrap">' +
        '<div class="card-head"><span class="meta">Grafik capaian per indikator</span><span class="meta">Skala 1–10</span></div>' +
        '<div class="report-chart-scroll" id="live-report-chart">' + renderReportChartSVG(vals) + '</div>' +
      '</div>' +
    '</section>' +

    '<section class="report-section report-section-dev">' +
      '<div class="report-section-head"><h3>Catatan perkembangan terverifikasi</h3></div>' +
      (snap.development.length
        ? '<div class="feed">' + snap.development.map(function (d) {
            return '<div class="feed-item"><div class="feed-top">' + aspectTag(d.aspect) + '<span class="meta tnum">' + tgl(d.date) + '</span></div><p class="measure">' + esc(d.assessment) + '</p></div>';
          }).join('') + '</div>'
        : '<p class="muted">Belum ada catatan perkembangan yang disetujui pada semester ini.</p>') +
    '</section>' +

    '<section class="report-section report-section-act">' +
      '<div class="report-section-head"><h3>Kegiatan & portofolio semester</h3></div>' +
      (snap.activities.length
        ? '<div class="report-timeline">' + snap.activities.map(function (a) {
            var works = snap.portfolios.filter(function (p) { return p.activity_name === a.activity_name; });
            return '<div class="report-timeline-item">' +
              '<div><b>' + esc(a.activity_name) + '</b> <span class="meta">· ' + tgl(a.activity_date) + '</span></div>' +
              (a.description ? '<p class="muted measure">' + esc(a.description) + '</p>' : '') +
              (works.length
                ? '<div class="stack report-works-list" style="gap:10px">' + works.map(function (p) {
                    return '<div class="student-cell report-work-item" style="align-items:flex-start">' +
                      (p.file_path ? '<img class="report-media" src="' + esc(p.file_path) + '" alt="' + esc(p.title) + '" loading="lazy">' : '') +
                      '<div class="stack" style="gap:4px"><b>' + esc(p.title) + '</b><p class="muted">' + esc(p.description || '') + '</p></div>' +
                    '</div>';
                  }).join('') + '</div>'
                : '<p class="meta">Belum ada dokumentasi karya terverifikasi pada kegiatan ini.</p>') +
            '</div>';
          }).join('') + '</div>'
        : '<p class="muted">Belum ada kegiatan pada semester ini.</p>') +
    '</section>' +

    (r.revision_note ? '<div class="note">Catatan revisi Kepala Sekolah: ' + esc(r.revision_note) + '</div>' : '') +
    (editable ? '<div class="actions no-print" style="padding-top:8px"><button type="button" class="btn" data-save-report="' + r.student_id + '">Simpan draft laporan</button></div>' : '') +
  '</article>';
}

function wireReportScoreControls(container) {
  if (!container) return;
  container.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-score-val]');
    if (!btn) return;
    var row = btn.closest('[data-score-aspect]');
    if (!row) return;
    var asp = row.dataset.scoreAspect;
    var val = Number(btn.dataset.scoreVal);
    var hidden = row.querySelector('input[type="hidden"]');
    if (hidden) hidden.value = val;

    $$('button[data-score-val]', row).forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    var rub = row.querySelector('[data-rubric-for]');
    if (rub) rub.textContent = val + '/10 · ' + rubrikSkor(val);

    /* Live-update SVG chart */
    var currentVals = {};
    ASPEK.forEach(function (a) {
      var inp = container.querySelector('input[name="score-' + a + '"]');
      if (inp && inp.value) currentVals[a] = Number(inp.value);
    });
    var chartHost = $('#live-report-chart', container);
    if (chartHost) chartHost.innerHTML = renderReportChartSVG(currentVals);
  });
}

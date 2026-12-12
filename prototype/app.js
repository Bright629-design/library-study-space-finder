(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var ICON = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    pods: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 2 4.5 5"/>',
    me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'
  };

  function ic(n, s) {
    s = s || 20;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>';
  }

  var FLOORS = [
    { id: 'G', name: 'Ground floor', short: 'Ground' },
    { id: '1', name: 'Floor 1', short: 'Floor 1' },
    { id: '2', name: 'Floor 2', short: 'Floor 2' },
    { id: '3', name: 'Floor 3', short: 'Floor 3' }
  ];

  var NOISE = ['Silent', 'Quiet', 'Moderate'];

  var ZONES0 = [
    { id: 'g1', f: 'G', name: 'Open commons', noise: 2, seats: 80, free: 12, out: 40, group: true, seat: 'Open tables', r: [3, 3, 58, 52] },
    { id: 'g2', f: 'G', name: 'Computer area', noise: 2, seats: 40, free: 9, out: 40, group: false, seat: 'Computer desks', r: [64, 3, 33, 52] },
    { id: 'f1a', f: '1', name: 'Quiet zone', noise: 1, seats: 60, free: 22, out: 30, group: false, seat: 'Individual desks', r: [3, 3, 58, 50] },
    { id: 'f1b', f: '1', name: 'Discussion tables', noise: 2, seats: 36, free: 14, out: 20, group: true, seat: 'Group tables', r: [64, 3, 33, 50] },
    { id: 'f2a', f: '2', name: 'Quiet zone A', noise: 1, seats: 40, free: 12, out: 28, group: false, seat: 'Individual desks', r: [3, 3, 45, 42] },
    { id: 'f2b', f: '2', name: 'Quiet zone B', noise: 1, seats: 40, free: 26, out: 10, group: false, seat: 'Individual desks', r: [51, 3, 46, 42] },
    { id: 'f2c', f: '2', name: 'Open desks', noise: 2, seats: 40, free: 21, out: 24, group: true, seat: 'Shared desks', r: [3, 49, 45, 46] },
    { id: 'f3a', f: '3', name: 'Silent reading room', noise: 0, seats: 70, free: 44, out: 12, group: false, seat: 'Reading tables', r: [3, 3, 60, 62] },
    { id: 'f3b', f: '3', name: 'Research carrels', noise: 0, seats: 30, free: 18, out: 30, group: false, seat: 'Single carrels', r: [66, 3, 31, 62] }
  ];

  var PODS = [
    { n: 1, f: 'G', cap: 4, r: [3, 61, 22, 34] },
    { n: 2, f: 'G', cap: 6, r: [27, 61, 22, 34] },
    { n: 3, f: '1', cap: 4, r: [3, 59, 22, 36] },
    { n: 4, f: '1', cap: 4, r: [27, 59, 22, 36] },
    { n: 5, f: '1', cap: 6, r: [51, 59, 22, 36] },
    { n: 6, f: '2', cap: 6, r: [51, 49, 21, 22] },
    { n: 7, f: '2', cap: 4, r: [75, 49, 22, 22] },
    { n: 8, f: '2', cap: 4, r: [51, 74, 21, 21] }
  ];

  var DEC = {
    G: [{ t: 'Entrance & Help Desk', r: [52, 61, 45, 34] }],
    '1': [{ t: 'Stairs & Lift', r: [75, 59, 22, 36] }],
    '2': [{ t: 'Stairs & Lift', r: [75, 74, 22, 21] }],
    '3': [
      { t: 'Stairs & Lift', r: [3, 69, 34, 26] },
      { t: 'Quiet Study Alcove (no pods)', r: [40, 69, 57, 26] }
    ]
  };

  var NOW = new Date();
  var DAYS = [0, 1, 2, 3].map(function (i) {
    var d = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + i);
    var shortWd = d.toLocaleDateString('en-GB', { weekday: 'short' });
    return {
      wd: i === 0 ? 'Today' : (i === 1 ? 'Tomorrow' : shortWd),
      sub: shortWd + ' ' + d.getDate(),
      day: d.getDate(),
      full: d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
    };
  });

  var HOUR = NOW.getHours();
  var PAST_CUT = (HOUR >= 9 && HOUR <= 17) ? HOUR : (HOUR > 17 ? 18 : 0);
  var NOW_SLOT = Math.min(17, Math.max(9, HOUR));
  var OPEN = 9;
  var CLOSE = 19;

  function fmt(h) { return (h % 12 || 12) + ':00 ' + (h < 12 ? 'am' : 'pm'); }
  function floorName(id) { return FLOORS.filter(function (f) { return f.id === id; })[0].name; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  var S;
  var themePref = 'system'; // 'system' | 'light' | 'dark'
  var lastTab = null;
  var lastOverlay = null;
  var nextId = 1;

  function initState() {
    S = {
      tab: 'home',
      overlay: null,
      floor: '2',
      sel: { type: 'zone', id: 'f2a' },
      detail: null,
      query: '',
      filters: { noise: 'any', outlets: false, group: 1, free: false },
      B: { date: 0, size: 4, dur: 2, start: null, pod: null, want: null },
      bookings: [],
      cancelAsk: null,
      updated: Date.now(),
      zones: ZONES0.map(function (z) { return Object.assign({}, z); })
    };
  }
  initState();

  /* Theme helpers */
  function resolvedTheme() {
    if (themePref === 'light' || themePref === 'dark') return themePref;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme() {
    var root = document.documentElement;
    if (themePref === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', themePref);

    var cur = resolvedTheme();
    var stageBtn = $('#stageThemeBtn');
    var stageLbl = $('#stageThemeLabel');
    if (stageBtn && stageLbl) {
      stageLbl.textContent = cur === 'dark' ? 'Light mode' : 'Dark mode';
      stageBtn.setAttribute('aria-label', 'Switch to ' + (cur === 'dark' ? 'light' : 'dark') + ' theme');
    }
  }

  function toggleTheme() {
    themePref = resolvedTheme() === 'dark' ? 'light' : 'dark';
    applyTheme();
  }

  /* Status & filtering helpers */
  function status(z) {
    var r = z.free / z.seats;
    if (z.free === 0) return { k: 'full', label: 'Full', short: 'Full' };
    if (r >= 0.3) return { k: 'ok', label: 'Plenty of space', short: 'Plenty' };
    if (r >= 0.1) return { k: 'mid', label: 'Filling up', short: 'Filling' };
    return { k: 'full', label: 'Almost full', short: 'Almost full' };
  }

  function floorStats(fid) {
    var zs = S.zones.filter(function (z) { return z.f === fid; });
    var seats = 0, free = 0;
    zs.forEach(function (z) { seats += z.seats; free += z.free; });
    var pctFull = Math.round((seats - free) / seats * 100);
    var r = free / seats;
    var k = r >= 0.3 ? 'ok' : (r >= 0.1 ? 'mid' : 'full');
    var stLabel = k === 'ok' ? 'Plenty' : (k === 'mid' ? 'Filling' : 'Almost full');
    return { seats: seats, free: free, pct: pctFull, k: k, label: stLabel };
  }

  function leastBusyFloorId() {
    var bestId = FLOORS[0].id;
    var bestScore = Infinity;
    FLOORS.forEach(function (fl) {
      var st = floorStats(fl.id);
      var score = st.pct - st.free * 0.001;
      if (score < bestScore) {
        bestScore = score;
        bestId = fl.id;
      }
    });
    return bestId;
  }

  function activeCount() {
    var f = S.filters;
    return (f.noise !== 'any' ? 1 : 0) + (f.outlets ? 1 : 0) + (f.group > 1 ? 1 : 0) + (f.free ? 1 : 0);
  }

  function hasActiveFilterOrQuery() {
    return activeCount() > 0 || S.query.trim().length > 0;
  }

  function matchZone(z, useQuery) {
    var f = S.filters;
    if (f.noise === 'quiet' && z.noise > 1) return false;
    if (f.noise === 'silent' && z.noise > 0) return false;
    if (f.outlets && z.out / z.seats < 0.5) return false;
    if (f.group >= 3 && !z.group) return false;
    if (f.group > 1 && z.free < f.group) return false;
    if (f.free && z.free === 0) return false;
    if (useQuery) {
      var q = S.query.trim().toLowerCase();
      if (q && (z.name + ' ' + floorName(z.f) + ' ' + NOISE[z.noise] + ' ' + z.seat).toLowerCase().indexOf(q) < 0) return false;
    }
    return true;
  }

  function outletPct(z) {
    return Math.round(z.out / z.seats * 100);
  }

  /* Pods & bookings */
  function hashBooked(n, d, h) { return ((n * 7 + d * 5 + h * 3) % 5) === 0; }
  function userBooked(n, d, h) {
    return S.bookings.some(function (b) {
      return b.status !== 'cancelled' && b.pod === n && b.date === d && h >= b.start && h < b.start + b.dur;
    });
  }
  function podFree(p, d, start, dur) {
    for (var h = start; h < start + dur; h++) {
      if (hashBooked(p.n, d, h) || userBooked(p.n, d, h)) return false;
    }
    return true;
  }
  function podOptions(h) {
    var B = S.B;
    return PODS.filter(function (p) { return p.cap >= B.size && podFree(p, B.date, h, B.dur); });
  }
  function slotReason(h) {
    var B = S.B;
    if (B.date === 0 && h < PAST_CUT) return 'past';
    if (h + B.dur > CLOSE) return 'full';
    return podOptions(h).length > 0 ? 'ok' : 'full';
  }
  function fixBooking() {
    var B = S.B;
    if (B.start !== null && slotReason(B.start) !== 'ok') { B.start = null; B.pod = null; }
    if (B.start !== null && B.pod !== null && !podOptions(B.start).some(function (p) { return p.n === B.pod; })) B.pod = null;
  }
  function podsFreeNow() {
    return PODS.filter(function (p) { return podFree(p, 0, NOW_SLOT, 1); }).length;
  }

  /* Markup helpers */
  function A(a, v) {
    return 'data-a="' + a + '" data-v="' + esc(v === undefined ? '' : v) + '" data-fk="' + a + ':' + esc(v === undefined ? '' : v) + '"';
  }
  function stChip(z) {
    var s = status(z);
    return '<span class="st ' + s.k + '">' + s.label + '</span>';
  }
  function themeBtnHTML() {
    var cur = resolvedTheme();
    return '<button type="button" class="iconbtn bordered" ' + A('toggle-theme') + ' aria-label="Switch to ' + (cur === 'dark' ? 'light' : 'dark') + ' theme" title="Switch theme">' + ic(cur === 'dark' ? 'sun' : 'moon', 19) + '</button>';
  }

  function activeBarHTML() {
    if (!hasActiveFilterOrQuery()) return '';
    var f = S.filters;
    var chips = [];
    if (f.noise === 'quiet') chips.push('<button type="button" class="chip-rm" ' + A('rm-noise') + ' aria-label="Remove Quiet filter">Quiet &times;</button>');
    if (f.noise === 'silent') chips.push('<button type="button" class="chip-rm" ' + A('rm-noise') + ' aria-label="Remove Silent filter">Silent only &times;</button>');
    if (f.outlets) chips.push('<button type="button" class="chip-rm" ' + A('rm-out') + ' aria-label="Remove Power outlets filter">Outlets 50%+ &times;</button>');
    if (f.group > 1) chips.push('<button type="button" class="chip-rm" ' + A('rm-grp') + ' aria-label="Remove Group size filter">Group ' + f.group + '+ &times;</button>');
    if (f.free) chips.push('<button type="button" class="chip-rm" ' + A('rm-free') + ' aria-label="Remove Free seats filter">Free only &times;</button>');
    if (S.query.trim()) chips.push('<button type="button" class="chip-rm" ' + A('clear-query') + ' aria-label="Clear search query">"' + esc(S.query.trim()) + '" &times;</button>');

    return '<div class="activebar" role="region" aria-label="Active filters">' +
      '<span class="activebar-label">Active:</span>' +
      chips.join('') +
      '<button type="button" class="chip-clear" ' + A('clear-all') + '>Clear all</button>' +
      '</div>';
  }

  /* Home screen */
  function floorsSectionHTML() {
    var leastId = leastBusyFloorId();
    var cards = FLOORS.map(function (fl) {
      var st = floorStats(fl.id);
      var isLeast = fl.id === leastId;
      return '<button type="button" class="fcard' + (isLeast ? ' is-least' : '') + '" data-floor-card="' + fl.id + '" ' + A('floor-go', fl.id) +
        ' aria-label="' + fl.name + (isLeast ? ', least busy floor' : '') + ', ' + st.free + ' seats free, ' + st.pct + ' percent full. Open floor plan">' +
        '<div class="fcard-top"><span class="fname">' + fl.name + '</span>' +
        (isLeast ? '<span class="least-tag">Least busy</span>' : '') + '</div>' +
        '<span class="fnum"><span data-fl-free>' + st.free + '</span><small> free</small></span>' +
        '<div class="track" aria-hidden="true"><i class="' + st.k + '" data-fl-bar style="width:' + st.pct + '%"></i></div>' +
        '<div class="fmeta"><span data-fl-pct>' + st.pct + '% full</span><span data-fl-st>' + st.label + '</span></div></button>';
    }).join('');
    return '<h2><span>Floors</span><span class="count">Tap to open map</span></h2><div class="fgrid">' + cards + '</div>';
  }

  function podsBannerHTML() {
    return '<div class="card podcard">' +
      '<div><b>Group pods</b><div class="sub"><span id="pods-free-now">' + podsFreeNow() + '</span> of ' + PODS.length + ' free now</div></div>' +
      '<button type="button" class="btn pri" ' + A('tab', 'pods') + '>Book a pod</button></div>';
  }

  function matches() {
    return S.zones.filter(function (z) { return matchZone(z, true); }).sort(function (a, b) { return b.free - a.free; });
  }
  function countText() {
    var n = matches().length;
    return n + (n === 1 ? ' match' : ' matches');
  }

  function resultsHTML() {
    var m = matches();
    if (!m.length) {
      return '<div class="empty"><b>No spaces match these filters</b>' +
        '<span>Try turning off one filter (such as power outlets or group size) or clearing your search.</span>' +
        '<button type="button" class="btn pri" ' + A('clear-all') + '>Clear filters and search</button></div>';
    }
    return m.map(function (z) {
      var op = outletPct(z);
      var hasPower = op >= 50;
      return '<button type="button" class="row" data-zone-row="' + z.id + '" ' + A('space', z.id) + '>' +
        '<span class="row-main"><span class="row-title">' + z.name + '</span>' +
        '<span class="sub">' + floorName(z.f) + ' &middot; ' + z.seat + '</span>' +
        '<span class="tags">' +
          '<span class="tag">' + NOISE[z.noise] + '</span>' +
          '<span class="tag' + (hasPower ? ' power' : '') + '">' + (hasPower ? ic('bolt', 12) : '') + ' ' + op + '% outlets (' + z.out + '/' + z.seats + ')</span>' +
          (z.group ? '<span class="tag">Groups</span>' : '') +
        '</span></span>' +
        '<span class="free"><span class="num" data-z-free>' + z.free + '</span><span class="sub">seats free</span><span data-z-chip>' + stChip(z) + '</span></span></button>';
    }).join('');
  }

  function homeDynamicHTML() {
    var filtering = hasActiveFilterOrQuery();
    var spacesSection = '<h2><span>' + (filtering ? 'Matching spaces' : 'All spaces') + '</span><span class="count" id="count">' + countText() + '</span></h2>' +
      '<div class="list" id="results">' + resultsHTML() + '</div>';
    var floorsSection = floorsSectionHTML();
    var podsBanner = podsBannerHTML();

    return activeBarHTML() + (filtering ? (spacesSection + floorsSection + podsBanner) : (floorsSection + podsBanner + spacesSection));
  }

  function homeHTML() {
    var act = activeCount(), f = S.filters;
    return '<div class="head"><div class="head-main"><span class="eyebrow">University library</span><h1>Study spaces</h1>' +
      '<span class="live"><span class="dot"></span>Live (sample) &middot; updated <span id="ago">just now</span></span></div>' +
      themeBtnHTML() + '</div>' +
      '<div class="scroll">' +
      '<div class="searchrow">' +
        '<div class="searchbox"><label class="sr" for="q">Search spaces</label>' +
          '<span class="search-ico">' + ic('search', 17) + '</span>' +
          '<input id="q" type="search" placeholder="Search floor or space" value="' + esc(S.query) + '" autocomplete="off">' +
          (S.query ? '<button type="button" class="search-clear" id="search-clear-btn" ' + A('clear-query') + ' aria-label="Clear search">' + ic('close', 16) + '</button>' : '') +
        '</div>' +
        '<button type="button" class="btn" ' + A('open-filters') + '>' + ic('filter', 18) + ' Filters' + (act ? ' <span class="badge" aria-label="' + act + ' active">' + act + '</span>' : '') + '</button>' +
      '</div>' +
      '<div class="chips" role="group" aria-label="Quick filters">' +
        '<button type="button" class="pill" ' + A('chip-quiet') + ' aria-pressed="' + (f.noise === 'quiet') + '">Quiet</button>' +
        '<button type="button" class="pill" ' + A('chip-out') + ' aria-pressed="' + f.outlets + '">Outlets 50%+</button>' +
        '<button type="button" class="pill" ' + A('chip-group') + ' aria-pressed="' + (f.group >= 3) + '">Group-friendly</button>' +
      '</div>' +
      '<div id="home-dynamic">' + homeDynamicHTML() + '</div>' +
      '</div>';
  }

  /* Map screen */
  function mapHTML() {
    var fl = S.floor;
    var zs = S.zones.filter(function (z) { return z.f === fl; });
    var ps = PODS.filter(function (p) { return p.f === fl; });
    var filtering = hasActiveFilterOrQuery();
    var matchN = zs.filter(function (z) { return matchZone(z, true); }).length;

    var seg = FLOORS.map(function (x) {
      return '<button type="button" class="pill" ' + A('floor', x.id) + ' aria-pressed="' + (x.id === fl) + '">' + x.short + '</button>';
    }).join('');

    function pos(r) {
      return 'left:' + r[0] + '%;top:' + r[1] + '%;width:' + r[2] + '%;height:' + r[3] + '%';
    }

    var zhtml = zs.map(function (z) {
      var s = status(z);
      var dim = filtering && !matchZone(z, true);
      var sel = S.sel.type === 'zone' && S.sel.id === z.id;
      return '<button type="button" class="zone ' + s.k + (dim ? ' dim' : '') + '" data-map-zone="' + z.id + '" style="' + pos(z.r) + '" ' + A('zone', z.id) +
        ' aria-pressed="' + sel + '" aria-label="' + z.name + ', ' + z.free + ' seats free, ' + s.label + (dim ? ', filtered out' : '') + '">' +
        '<div class="zone-top"><b>' + z.name + '</b><span class="zone-badge" data-mz-badge>' + s.short + '</span></div>' +
        '<span data-mz-free>' + z.free + ' free &middot; ' + outletPct(z) + '% power</span></button>';
    }).join('');

    var phtml = ps.map(function (p) {
      var taken = !podFree(p, 0, NOW_SLOT, 1);
      var dim = activeCount() > 0 && (S.filters.noise !== 'any' || S.filters.outlets);
      var sel = S.sel.type === 'pod' && S.sel.id === p.n;
      return '<button type="button" class="pod' + (taken ? ' taken' : '') + (dim ? ' dim' : '') + '" style="' + pos(p.r) + '" ' + A('podsel', p.n) +
        ' aria-pressed="' + sel + '" aria-label="Pod ' + p.n + ', up to ' + p.cap + ' people, ' + (taken ? 'taken now' : 'free now') + '">' +
        '<b>Pod ' + p.n + '</b><span>' + (taken ? 'Taken' : 'Free') + ' &middot; ' + p.cap + 'p</span></button>';
    }).join('');

    var dhtml = (DEC[fl] || []).map(function (d) {
      return '<div class="dec" style="' + pos(d.r) + '">' + d.t + '</div>';
    }).join('');

    var panel = '';
    if (S.sel.type === 'zone') {
      var z = S.zones.filter(function (q) { return q.id === S.sel.id; })[0];
      if (z) {
        panel = '<div class="card" id="map-inspector"><div class="row2"><b style="font:700 18px var(--font-d)">' + z.name + '</b>' + stChip(z) + '</div>' +
          '<div><span class="num">' + z.free + '</span> <span class="sub">of ' + z.seats + ' seats free</span></div>' +
          '<div class="sub">' + NOISE[z.noise] + ' &middot; Power at ' + z.out + ' of ' + z.seats + ' seats (' + outletPct(z) + '%)</div>' +
          '<button type="button" class="btn pri lg" ' + A('space', z.id) + '>View space details</button></div>';
      }
    } else {
      var p = PODS.filter(function (q) { return q.n === S.sel.id; })[0];
      if (p) {
        var tk = !podFree(p, 0, NOW_SLOT, 1);
        panel = '<div class="card" id="map-inspector"><div class="row2"><b style="font:700 18px var(--font-d)">Pod ' + p.n + '</b>' +
          '<span class="st ' + (tk ? 'full' : 'ok') + '">' + (tk ? 'Taken now' : 'Free now') + '</span></div>' +
          '<div class="sub">' + floorName(p.f) + ' &middot; Seats up to ' + p.cap + ' people</div>' +
          '<button type="button" class="btn pri lg" ' + A('book-pod', p.n) + '>Book Pod ' + p.n + '</button></div>';
      }
    }

    var filterBanner = filtering
      ? '<div class="activebar" style="margin-top:0;margin-bottom:10px"><span><b>' + matchN + ' of ' + zs.length + '</b> spaces match filters (others faded)</span>' +
        '<button type="button" class="chip-clear" ' + A('clear-all') + '>Clear</button></div>'
      : '';

    return '<div class="head"><div class="head-main"><span class="eyebrow">Floor plan</span><h1>' + floorName(fl) + '</h1>' +
      '<span class="live"><span class="dot"></span>Live (sample) &middot; updated <span id="ago">just now</span></span></div>' +
      themeBtnHTML() + '</div>' +
      '<div class="scroll"><div class="seg" role="group" aria-label="Choose floor">' + seg + '</div>' +
      filterBanner +
      '<div class="map-wrap"><div class="map-compass"><span>&uarr; North windows</span><span>Tap any zone or pod</span></div>' +
      '<div class="map" role="region" aria-label="' + floorName(fl) + ' map">' + zhtml + phtml + dhtml + '</div></div>' +
      '<div class="legend" aria-label="Map legend">' +
        '<span><i class="sw" style="background:var(--ok-bg);border-color:var(--ok-bd)"></i>Plenty</span>' +
        '<span><i class="sw" style="background:repeating-linear-gradient(-45deg,var(--mid-bg),var(--mid-bg) 4px,var(--surface) 4px,var(--surface) 6px);border-color:var(--mid-bd)"></i>Filling</span>' +
        '<span><i class="sw" style="background:var(--full-bg);border-color:var(--full-bd);border-style:double;border-width:2px"></i>Almost full</span>' +
        '<span><i class="sw" style="background:var(--surface);border-color:var(--accent)"></i>Pod free</span>' +
        '<span><i class="sw" style="background:repeating-linear-gradient(45deg,var(--surface3),var(--surface3) 3px,var(--line) 3px,var(--line) 4px);border-color:var(--line-strong);border-style:dashed"></i>Pod taken</span>' +
        '<span><i class="sw" style="background:var(--surface2);border-color:var(--line-strong);border-style:dashed;opacity:.5"></i>Filtered out</span>' +
        '<span><i class="sw" style="background:var(--accent-soft);border-color:var(--accent);border-width:2px"></i>Selected</span>' +
      '</div>' +
      panel + '</div>';
  }

  /* Pods screen */
  function podsHTML() {
    var B = S.B;
    var step = B.start === null ? 2 : (B.pod === null ? 3 : 4);

    var dates = DAYS.map(function (d, i) {
      return '<button type="button" class="date" ' + A('date', i) + ' aria-pressed="' + (B.date === i) + '" aria-label="' + d.full + '">' +
        '<span>' + d.wd + '</span><b>' + d.day + '</b><span>' + d.sub.split(' ')[0] + '</span></button>';
    }).join('');

    var slots = '';
    var hasPast = false, hasFull = false;
    for (var h = OPEN; h <= 17; h++) {
      var reason = slotReason(h);
      if (reason === 'past') hasPast = true;
      if (reason === 'full') hasFull = true;
      var cls = reason === 'past' ? ' is-past' : (reason === 'full' ? ' is-full' : '');
      var sub = reason === 'past' ? '<small>Passed</small>' : (reason === 'full' ? '<small>Full</small>' : '');
      slots += '<button type="button" class="slot' + cls + '" ' + A('start', h) + ' aria-pressed="' + (B.start === h) + '"' +
        (reason !== 'ok' ? ' disabled' : '') + '><span>' + fmt(h) + '</span>' + sub + '</button>';
    }

    var slotHint = '';
    if (hasPast && hasFull) slotHint = 'Passed times and fully booked slots are disabled.';
    else if (hasPast) slotHint = 'Earlier times today have already passed.';
    else if (hasFull) slotHint = 'Crossed-out times have no pod free for ' + B.size + (B.size === 1 ? ' person.' : ' people.');
    else slotHint = 'Afternoon times are from 12:00 pm to 5:00 pm.';

    var wantBanner = '';
    if (B.want) {
      var wp = PODS.filter(function (p) { return p.n === B.want; })[0];
      var wantAvail = B.start === null || podOptions(B.start).some(function (p) { return p.n === B.want; });
      wantBanner = '<div class="want-banner' + (wantAvail ? '' : ' warn') + '">' +
        '<span>' + (wantAvail
          ? '<b>Pod ' + B.want + '</b> (' + floorName(wp.f) + ', up to ' + wp.cap + ' people) pre-selected.'
          : '<b>Pod ' + B.want + '</b> is not free for this slot/group size. Pick another below.') + '</span>' +
        '<button type="button" class="chip-clear" ' + A('clear-want') + '>Clear</button></div>';
    }

    var availPods = B.start !== null ? podOptions(B.start) : [];
    var opts = '';
    if (B.start === null) {
      opts = '<p class="hint">Pick a start time above to see available pods.</p>';
    } else if (!availPods.length) {
      opts = '<div class="empty"><b>No pods available</b><span>Try a different start time or smaller group size.</span></div>';
    } else {
      opts = '<div class="list">' + availPods.map(function (p) {
        return '<button type="button" class="podopt" ' + A('pickpod', p.n) + ' aria-pressed="' + (B.pod === p.n) + '">' +
          '<span><b>Pod ' + p.n + '</b><br><span class="sub">' + floorName(p.f) + ' &middot; Up to ' + p.cap + ' people</span></span>' +
          '<span class="st ok">Free</span></button>';
      }).join('') + '</div>';
    }

    var ready = B.start !== null && B.pod !== null;
    var summaryTitle = ready
      ? 'Pod ' + B.pod + ' &middot; ' + fmt(B.start) + '–' + fmt(B.start + B.dur)
      : (B.start !== null ? 'Pick a pod to continue' : 'Pick a start time');
    var summarySub = DAYS[B.date].wd + ' &middot; ' + B.size + ' ppl &middot; ' + B.dur + (B.dur === 1 ? ' hr' : ' hrs');

    return '<div class="head"><div class="head-main"><span class="eyebrow">Group study</span><h1>Book a pod</h1></div>' +
      themeBtnHTML() + '</div>' +
      '<div class="scroll">' +
      '<div class="steps-bar" aria-label="Booking progress">' +
        '<div class="step-pill done">1. Date &amp; group</div>' +
        '<div class="step-pill ' + (step > 2 ? 'done' : 'active') + '">2. Start time</div>' +
        '<div class="step-pill ' + (step === 4 ? 'done' : (step === 3 ? 'active' : '')) + '">3. Pick pod</div>' +
      '</div>' +
      wantBanner +
      '<div class="sect" style="margin-top:0"><b>Date</b><div class="dates">' + dates + '</div></div>' +
      '<div class="sect"><div class="row2"><div><b>Group size</b><div class="sub">Pods seat 4 or 6</div></div>' +
        '<div class="stepper"><button type="button" class="btn" ' + A('size', -1) + ' aria-label="Fewer people"' + (B.size <= 1 ? ' disabled' : '') + '>-</button>' +
        '<output aria-live="polite">' + B.size + (B.size === 1 ? ' person' : ' people') + '</output>' +
        '<button type="button" class="btn" ' + A('size', 1) + ' aria-label="More people"' + (B.size >= 6 ? ' disabled' : '') + '>+</button></div></div></div>' +
      '<div class="sect"><div class="row2"><b>Duration</b><div class="seg" style="margin:0;width:190px" role="group" aria-label="Duration">' +
        '<button type="button" class="pill" ' + A('dur', 1) + ' aria-pressed="' + (B.dur === 1) + '">1 hour</button>' +
        '<button type="button" class="pill" ' + A('dur', 2) + ' aria-pressed="' + (B.dur === 2) + '">2 hours</button></div></div></div>' +
      '<div class="sect"><b>Start time</b><div class="slots">' + slots + '</div><p class="hint">' + slotHint + '</p></div>' +
      '<div class="sect"><b>Available pods' + (B.start !== null ? ' (' + availPods.length + ')' : '') + '</b>' + opts + '</div>' +
      '<p class="hint" style="margin-top:14px">Pods are released if nobody checks in within 10 minutes of the start time.</p>' +
      '</div>' +
      '<div class="sticky-foot">' +
        '<div class="sticky-summary"><b>' + summaryTitle + '</b><span>' + summarySub + '</span></div>' +
        '<button type="button" class="btn pri" ' + A('review') + (ready ? '' : ' disabled') + '>Review booking</button>' +
      '</div>';
  }

  /* Me / Bookings screen */
  function meHTML() {
    var bs = S.bookings.slice().sort(function (a, b) { return a.date - b.date || a.start - b.start; });
    var list = bs.length ? bs.map(function (b) {
      var p = PODS.filter(function (q) { return q.n === b.pod; })[0];
      var st = b.status === 'cancelled'
        ? '<span class="st full">Cancelled</span>'
        : (b.status === 'checked-in' ? '<span class="st ok">Checked in</span>' : '<span class="st mid">Upcoming</span>');
      var acts = '';
      if (b.status === 'booked') {
        if (S.cancelAsk === b.id) {
          acts = '<div class="cancel-box"><b>Cancel Pod ' + b.pod + ' on ' + DAYS[b.date].full + '?</b>' +
            '<div class="acts"><button type="button" class="btn warn" ' + A('cancel-do', b.id) + '>Yes, cancel booking</button>' +
            '<button type="button" class="btn" ' + A('cancel-keep') + '>Keep booking</button></div></div>';
        } else {
          acts = '<div class="acts"><button type="button" class="btn soft" ' + A('checkin', b.id) + '>Check in</button>' +
            '<button type="button" class="btn" ' + A('cancel-ask', b.id) + '>Cancel booking</button></div>';
        }
      }
      return '<div class="card bk"><div class="meta"><div><b style="font:700 17px var(--font-d)">Pod ' + b.pod + '</b><div class="sub">' + floorName(p.f) + ' &middot; Up to ' + p.cap + ' people</div></div>' + st + '</div>' +
        '<div>' + DAYS[b.date].full + '<br><b>' + fmt(b.start) + ' to ' + fmt(b.start + b.dur) + '</b> &middot; ' + b.size + (b.size === 1 ? ' person' : ' people') + '</div>' +
        acts + '</div>';
    }).join('') : '<div class="empty"><b>No bookings yet</b><span>Book a group study pod for 1 or 2 hours.</span><button type="button" class="btn pri" ' + A('tab', 'pods') + '>Book a pod</button></div>';

    var curTheme = resolvedTheme();
    return '<div class="head"><div class="head-main"><span class="eyebrow">Your account</span><h1>My bookings</h1></div>' +
      themeBtnHTML() + '</div>' +
      '<div class="scroll"><div class="list">' + list + '</div>' +
      '<div class="sect" style="margin-top:24px"><b>Appearance &amp; demo controls</b>' +
      '<div class="card"><div class="row2"><div><b>Theme</b><div class="sub">Currently ' + curTheme + ' mode</div></div>' +
      '<div class="seg" style="margin:0;width:154px" role="group" aria-label="Theme">' +
        '<button type="button" class="pill" ' + A('set-theme', 'light') + ' aria-pressed="' + (curTheme === 'light') + '">Light</button>' +
        '<button type="button" class="pill" ' + A('set-theme', 'dark') + ' aria-pressed="' + (curTheme === 'dark') + '">Dark</button>' +
      '</div></div></div>' +
      '<button type="button" class="btn" ' + A('reset-demo') + '>Reset demo</button>' +
      '<p class="hint">Clears your bookings and filters so the next tester starts fresh.</p></div></div>';
  }

  function tabsHTML() {
    var T = [['home', 'Home', 'home'], ['map', 'Map', 'map'], ['pods', 'Pods', 'pods'], ['me', 'Me', 'me']];
    return '<nav class="tabs" aria-label="Main navigation">' + T.map(function (t) {
      return '<button type="button" class="tab" ' + A('tab', t[0]) + (S.tab === t[0] ? ' aria-current="page"' : '') + '>' +
        ic(t[2], 22) + '<span>' + t[1] + '</span></button>';
    }).join('') + '</nav>';
  }

  /* Overlays */
  function filtersOverlay() {
    var f = S.filters, n = S.zones.filter(function (z) { return matchZone(z, true); }).length;
    function nz(v, l) {
      return '<button type="button" class="pill" ' + A('noise', v) + ' aria-pressed="' + (f.noise === v) + '">' + l + '</button>';
    }
    return '<div class="ov sheet" data-backdrop="close"><div class="sheet-body" role="dialog" aria-modal="true" aria-labelledby="filters-title">' +
      '<div class="row2"><h1 id="filters-title" style="font-size:21px">Filters</h1>' +
      '<div style="display:flex;gap:4px"><button type="button" class="btn ghost" ' + A('reset-filters') + '>Reset</button>' +
      '<button type="button" class="iconbtn" ' + A('close') + ' aria-label="Close filters">' + ic('close') + '</button></div></div>' +
      '<div class="sect" style="margin:0"><b>Noise level</b><div class="seg" style="margin:0" role="group" aria-label="Noise level">' +
      nz('any', 'Any') + nz('quiet', 'Quiet') + nz('silent', 'Silent only') + '</div>' +
      '<p class="hint" style="margin:0">Quiet includes both Quiet and Silent zones.</p></div>' +
      '<div class="row2"><div><b>Power outlets</b><div class="sub">Outlets at 50% or more of seats</div></div>' +
      '<button type="button" class="pill" ' + A('out') + ' aria-pressed="' + f.outlets + '">' + (f.outlets ? 'On' : 'Off') + '</button></div>' +
      '<div class="row2"><div><b>Group size</b><div class="sub">Enough free seats together</div></div>' +
      '<div class="stepper"><button type="button" class="btn" ' + A('grp', -1) + ' aria-label="Fewer people"' + (f.group <= 1 ? ' disabled' : '') + '>-</button>' +
      '<output aria-live="polite">' + f.group + '</output><button type="button" class="btn" ' + A('grp', 1) + ' aria-label="More people"' + (f.group >= 6 ? ' disabled' : '') + '>+</button></div></div>' +
      '<div class="row2"><div><b>Free seats only</b><div class="sub">Hide full spaces</div></div>' +
      '<button type="button" class="pill" ' + A('free') + ' aria-pressed="' + f.free + '">' + (f.free ? 'On' : 'Off') + '</button></div>' +
      '<button type="button" class="btn pri lg" ' + A('close') + '>Show ' + n + (n === 1 ? ' space' : ' spaces') + '</button>' +
      '</div></div>';
  }

  function detailOverlay() {
    var z = S.zones.filter(function (q) { return q.id === S.detail; })[0];
    if (!z) return '';
    var st = status(z), pctFull = Math.round((z.seats - z.free) / z.seats * 100), op = outletPct(z), zi = S.zones.indexOf(z);
    var base = [25, 40, 55, 70, 80, 85, 90, 75, 60, 45, 30], bars = '';
    for (var i = 0; i < base.length; i++) {
      var h8 = 8 + i, v = Math.min(100, Math.round(base[i] * (0.7 + ((zi + i) % 3) * 0.15)));
      bars += '<i' + (h8 === clamp(HOUR, 8, 18) ? ' class="now"' : '') + ' style="height:' + v + '%" title="' + fmt(h8) + ' (' + v + '% typical)"></i>';
    }
    return '<div class="ov full" role="dialog" aria-modal="true" aria-labelledby="detail-title">' +
      '<div class="topbar"><button type="button" class="iconbtn" ' + A('close') + ' aria-label="Back">' + ic('back') + '</button>' +
      '<h1 id="detail-title">' + z.name + '</h1><span class="st best">' + floorName(z.f) + '</span></div>' +
      '<div class="scroll">' +
        '<div class="card"><div class="row2"><div><span class="num" id="det-free" style="font-size:34px">' + z.free + '</span> <span class="sub">of ' + z.seats + ' seats free</span></div>' +
        '<span id="det-chip">' + stChip(z) + '</span></div>' +
        '<div class="track" aria-hidden="true"><i id="det-bar" class="' + st.k + '" style="width:' + pctFull + '%"></i></div>' +
        '<div class="sub">Live (sample) &middot; updated <span id="ago">just now</span></div></div>' +
        '<div class="card" style="margin-top:12px;padding-top:4px;padding-bottom:4px;gap:0">' +
          '<div class="attr"><span>Noise level</span><b>' + NOISE[z.noise] + '</b></div>' +
          '<div class="attr"><span>Power outlets</span><b>' + z.out + ' of ' + z.seats + ' seats (' + op + '%)</b></div>' +
          '<div class="attr"><span>Seating</span><b>' + z.seat + '</b></div>' +
          '<div class="attr"><span>Floor</span><b>' + floorName(z.f) + '</b></div>' +
          '<div class="attr"><span>Group friendly</span><b>' + (z.group ? 'Yes' : 'No') + '</b></div>' +
        '</div>' +
        '<div class="sect"><b>Typical busy times</b>' +
        '<div class="bars" role="img" aria-label="Typical busy times chart peaking in the early afternoon">' + bars + '</div>' +
        '<div class="axis"><span>8 am</span><span>12 pm</span><span>4 pm</span><span>6 pm</span></div>' +
        '<p class="hint" style="margin:0">Blue bar marks the current hour. Simulated sample data.</p></div>' +
      '</div>' +
      '<div class="sticky-foot">' +
        '<div class="sticky-summary"><b>' + floorName(z.f) + '</b><span>' + NOISE[z.noise] + ' &middot; ' + op + '% outlets</span></div>' +
        '<button type="button" class="btn pri" ' + A('show-map', z.id) + '>Show on floor plan</button>' +
      '</div></div>';
  }

  function reviewOverlay() {
    var B = S.B, p = PODS.filter(function (q) { return q.n === B.pod; })[0];
    if (!p) return '';
    return '<div class="ov sheet" data-backdrop="close"><div class="sheet-body" role="dialog" aria-modal="true" aria-labelledby="rev-title">' +
      '<div class="row2"><h1 id="rev-title" style="font-size:21px">Review booking</h1>' +
      '<button type="button" class="iconbtn" ' + A('close') + ' aria-label="Close">' + ic('close') + '</button></div>' +
      '<div class="card" style="padding-top:4px;padding-bottom:4px;gap:0">' +
        '<div class="attr"><span>Pod</span><b>Pod ' + p.n + ', ' + floorName(p.f) + '</b></div>' +
        '<div class="attr"><span>Date</span><b>' + DAYS[B.date].full + '</b></div>' +
        '<div class="attr"><span>Time</span><b>' + fmt(B.start) + ' to ' + fmt(B.start + B.dur) + ' (' + B.dur + (B.dur === 1 ? ' hr' : ' hrs') + ')</b></div>' +
        '<div class="attr"><span>Group</span><b>' + B.size + (B.size === 1 ? ' person' : ' people') + '</b></div>' +
      '</div>' +
      '<p class="hint" style="margin:0">Check in at the pod within 10 minutes of the start time or it is released. You can cancel anytime in My bookings.</p>' +
      '<button type="button" class="btn pri lg" ' + A('confirm') + '>Confirm booking</button>' +
      '<button type="button" class="btn lg" ' + A('close') + '>Go back</button>' +
      '</div></div>';
  }

  function confirmOverlay() {
    var b = S.bookings[S.bookings.length - 1];
    if (!b) return '';
    var p = PODS.filter(function (q) { return q.n === b.pod; })[0];
    return '<div class="ov full" role="dialog" aria-modal="true" aria-labelledby="conf-title"><div class="scroll"><div class="big"><div class="ring">' + ic('check', 42) + '</div>' +
      '<h1 id="conf-title">Pod ' + b.pod + ' is yours</h1><span class="sub">Booking confirmed</span></div>' +
      '<div class="card" style="margin-top:14px;padding-top:4px;padding-bottom:4px;gap:0">' +
        '<div class="attr"><span>Where</span><b>Pod ' + b.pod + ', ' + floorName(p.f) + '</b></div>' +
        '<div class="attr"><span>Date</span><b>' + DAYS[b.date].full + '</b></div>' +
        '<div class="attr"><span>Time</span><b>' + fmt(b.start) + ' to ' + fmt(b.start + b.dur) + ' (' + b.dur + (b.dur === 1 ? ' hour' : ' hours') + ')</b></div>' +
        '<div class="attr"><span>Group</span><b>' + b.size + (b.size === 1 ? ' person' : ' people') + '</b></div>' +
      '</div>' +
      '<p class="hint" style="text-align:center">Check in within 10 minutes of ' + fmt(b.start) + ' or the pod is released.</p>' +
      '<div class="sect">' +
        '<button type="button" class="btn pri lg" ' + A('view-bookings') + '>View my bookings</button>' +
        '<button type="button" class="btn lg" ' + A('done') + '>Back to Home</button>' +
      '</div></div></div>';
  }

  /* Render & In-place Updates */
  function render() {
    var view = $('#view'), sc = view.querySelector('.scroll'), top = sc ? sc.scrollTop : 0;
    var focusKey = document.activeElement && document.activeElement.getAttribute ? document.activeElement.getAttribute('data-fk') : null;
    var body = { home: homeHTML, map: mapHTML, pods: podsHTML, me: meHTML }[S.tab]();
    var ov = S.overlay === 'filters' ? filtersOverlay()
      : S.overlay === 'space' ? detailOverlay()
      : S.overlay === 'review' ? reviewOverlay()
      : S.overlay === 'confirm' ? confirmOverlay() : '';

    view.innerHTML = body + tabsHTML() + ov;

    var sc2 = view.querySelector('.scroll');
    if (sc2 && lastTab === S.tab && lastOverlay === S.overlay) sc2.scrollTop = top;

    if (S.overlay && S.overlay !== lastOverlay) {
      var firstFocus = view.querySelector('.ov button, .ov [tabindex]');
      if (firstFocus) firstFocus.focus();
    } else if (focusKey) {
      var el = view.querySelector('[data-fk="' + focusKey + '"]');
      if (el && !el.disabled) el.focus();
    }

    lastTab = S.tab;
    lastOverlay = S.overlay;
    updateAgo();
  }

  function refreshHomeFromInput() {
    var dyn = $('#home-dynamic');
    if (dyn) dyn.innerHTML = homeDynamicHTML();
    var box = document.querySelector('.searchbox');
    if (!box) return;
    var clr = $('#search-clear-btn');
    if (S.query && !clr) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-clear';
      btn.id = 'search-clear-btn';
      btn.setAttribute('data-a', 'clear-query');
      btn.setAttribute('data-fk', 'clear-query:');
      btn.setAttribute('aria-label', 'Clear search');
      btn.innerHTML = ic('close', 16);
      box.appendChild(btn);
    } else if (!S.query && clr) {
      clr.remove();
    }
  }

  function updateLiveInPlace() {
    updateAgo();
    if (S.overlay === 'space') {
      var dz = S.zones.filter(function (q) { return q.id === S.detail; })[0];
      if (!dz) return;
      var df = $('#det-free'), dc = $('#det-chip'), db = $('#det-bar');
      var ds = status(dz), pctFull = Math.round((dz.seats - dz.free) / dz.seats * 100);
      if (df) df.textContent = dz.free;
      if (dc) dc.innerHTML = stChip(dz);
      if (db) { db.className = ds.k; db.style.width = pctFull + '%'; }
      return;
    }
    if (S.overlay) return;

    if (S.tab === 'home') {
      var leastId = leastBusyFloorId();
      document.querySelectorAll('[data-floor-card]').forEach(function (card) {
        var fid = card.getAttribute('data-floor-card');
        var st = floorStats(fid);
        var isLeast = fid === leastId;
        card.classList.toggle('is-least', isLeast);
        var topEl = card.querySelector('.fcard-top');
        var tag = card.querySelector('.least-tag');
        if (isLeast && !tag && topEl) {
          var s = document.createElement('span');
          s.className = 'least-tag';
          s.textContent = 'Least busy';
          topEl.appendChild(s);
        } else if (!isLeast && tag) {
          tag.remove();
        }
        var fr = card.querySelector('[data-fl-free]');
        var bar = card.querySelector('[data-fl-bar]');
        var pct = card.querySelector('[data-fl-pct]');
        var stl = card.querySelector('[data-fl-st]');
        if (fr) fr.textContent = st.free;
        if (bar) { bar.className = st.k; bar.style.width = st.pct + '%'; }
        if (pct) pct.textContent = st.pct + '% full';
        if (stl) stl.textContent = st.label;
      });
      var pf = $('#pods-free-now');
      if (pf) pf.textContent = podsFreeNow();
      document.querySelectorAll('[data-zone-row]').forEach(function (row) {
        var zid = row.getAttribute('data-zone-row');
        var z = S.zones.filter(function (q) { return q.id === zid; })[0];
        if (!z) return;
        var fr = row.querySelector('[data-z-free]');
        var ch = row.querySelector('[data-z-chip]');
        if (fr) fr.textContent = z.free;
        if (ch) ch.innerHTML = stChip(z);
      });
    } else if (S.tab === 'map') {
      document.querySelectorAll('[data-map-zone]').forEach(function (btn) {
        var zid = btn.getAttribute('data-map-zone');
        var z = S.zones.filter(function (q) { return q.id === zid; })[0];
        if (!z) return;
        var s = status(z);
        var dim = hasActiveFilterOrQuery() && !matchZone(z, true);
        btn.className = 'zone ' + s.k + (dim ? ' dim' : '');
        var bg = btn.querySelector('[data-mz-badge]');
        var fr = btn.querySelector('[data-mz-free]');
        if (bg) bg.textContent = s.short;
        if (fr) fr.textContent = z.free + ' free \u00b7 ' + outletPct(z) + '% power';
      });
      if (S.sel.type === 'zone') {
        var sz = S.zones.filter(function (q) { return q.id === S.sel.id; })[0];
        var ins = $('#map-inspector');
        if (sz && ins) {
          var numEl = ins.querySelector('.num');
          var stEl = ins.querySelector('.st');
          var s2 = status(sz);
          if (numEl) numEl.textContent = sz.free;
          if (stEl) { stEl.className = 'st ' + s2.k; stEl.textContent = s2.label; }
        }
      }
    }
  }

  function updateAgo() {
    var s = Math.floor((Date.now() - S.updated) / 1000), t = s < 5 ? 'just now' : s + ' s ago';
    var els = document.querySelectorAll('#ago');
    for (var i = 0; i < els.length; i++) els[i].textContent = t;
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* Actions */
  function act(a, v) {
    var f = S.filters, B = S.B;
    switch (a) {
      case 'toggle-theme': toggleTheme(); break;
      case 'set-theme': themePref = v; applyTheme(); break;
      case 'tab': S.tab = v; S.overlay = null; S.cancelAsk = null; break;
      case 'floor-go': S.floor = v; S.sel = { type: 'zone', id: S.zones.filter(function (z) { return z.f === v; })[0].id }; S.tab = 'map'; break;
      case 'floor': S.floor = v; S.sel = { type: 'zone', id: S.zones.filter(function (z) { return z.f === v; })[0].id }; break;
      case 'zone': S.sel = { type: 'zone', id: v }; break;
      case 'podsel': S.sel = { type: 'pod', id: +v }; break;
      case 'book-pod': B.want = +v; B.start = null; B.pod = null; S.tab = 'pods'; toast('Pod ' + v + ' pre-selected. Pick a date and time.'); break;
      case 'clear-want': B.want = null; break;
      case 'open-filters': S.overlay = 'filters'; break;
      case 'close': S.overlay = null; break;
      case 'noise': f.noise = v; break;
      case 'out': f.outlets = !f.outlets; break;
      case 'grp': f.group = clamp(f.group + (+v), 1, 6); break;
      case 'free': f.free = !f.free; break;
      case 'rm-noise': f.noise = 'any'; break;
      case 'rm-out': f.outlets = false; break;
      case 'rm-grp': f.group = 1; break;
      case 'rm-free': f.free = false; break;
      case 'clear-query': S.query = ''; break;
      case 'reset-filters': S.filters = { noise: 'any', outlets: false, group: 1, free: false }; break;
      case 'clear-all': S.filters = { noise: 'any', outlets: false, group: 1, free: false }; S.query = ''; break;
      case 'chip-quiet': f.noise = f.noise === 'quiet' ? 'any' : 'quiet'; break;
      case 'chip-out': f.outlets = !f.outlets; break;
      case 'chip-group': f.group = f.group >= 3 ? 1 : 4; break;
      case 'space': S.detail = v; S.overlay = 'space'; break;
      case 'show-map':
        var z = S.zones.filter(function (q) { return q.id === v; })[0];
        S.floor = z.f; S.sel = { type: 'zone', id: z.id }; S.tab = 'map'; S.overlay = null;
        break;
      case 'date': B.date = +v; fixBooking(); break;
      case 'size': B.size = clamp(B.size + (+v), 1, 6); fixBooking(); break;
      case 'dur': B.dur = +v; fixBooking(); break;
      case 'start':
        B.start = +v; B.pod = null;
        if (B.want && podOptions(B.start).some(function (p) { return p.n === B.want; })) B.pod = B.want;
        break;
      case 'pickpod': B.pod = +v; break;
      case 'review': if (B.start !== null && B.pod !== null) S.overlay = 'review'; break;
      case 'confirm':
        if (B.start !== null && B.pod !== null) {
          S.bookings.push({ id: nextId++, pod: B.pod, date: B.date, start: B.start, dur: B.dur, size: B.size, status: 'booked' });
          B.start = null; B.pod = null; B.want = null; S.overlay = 'confirm';
        }
        break;
      case 'done': S.overlay = null; S.tab = 'home'; break;
      case 'view-bookings': S.overlay = null; S.tab = 'me'; break;
      case 'cancel-ask': S.cancelAsk = +v; break;
      case 'cancel-keep': S.cancelAsk = null; break;
      case 'cancel-do':
        S.bookings.forEach(function (b) { if (b.id === +v) b.status = 'cancelled'; });
        S.cancelAsk = null; toast('Booking cancelled. The pod is free again.');
        break;
      case 'checkin':
        S.bookings.forEach(function (b) { if (b.id === +v) b.status = 'checked-in'; });
        toast('Checked in. Enjoy your session.');
        break;
      case 'reset-demo':
        initState(); nextId = 1; toast('Demo reset');
        break;
    }
    render();
  }

  var view = $('#view');
  view.addEventListener('click', function (e) {
    if (e.target && e.target.getAttribute && e.target.getAttribute('data-backdrop') === 'close') {
      act('close');
      return;
    }
    var el = e.target.closest('[data-a]');
    if (!el || el.disabled) return;
    act(el.getAttribute('data-a'), el.getAttribute('data-v'));
  });

  view.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'q') {
      S.query = e.target.value;
      refreshHomeFromInput();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && S.overlay) {
      act('close');
    }
  });

  var stageThemeBtn = $('#stageThemeBtn');
  if (stageThemeBtn) {
    stageThemeBtn.addEventListener('click', function () {
      toggleTheme();
      render();
    });
  }

  /* Live occupancy simulation (in-place DOM update) */
  setInterval(function () {
    S.zones.forEach(function (z) {
      z.free = clamp(z.free + Math.floor(Math.random() * 5) - 2, 0, z.seats);
    });
    S.updated = Date.now();
    updateLiveInPlace();
  }, 6000);
  setInterval(updateAgo, 1000);

  applyTheme();
  render();
})();

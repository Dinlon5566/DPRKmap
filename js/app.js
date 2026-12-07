/*
 * js/app.js — state, hash routing, zoom/pan, era switching, keyboard, selfTest.
 *
 * State: { era, lang, sel, extras, hover, home }   (era ids are strings)
 * Hash:  #era=2025&sel=rgb&lang=zh&extras=0   (extras omitted = 1)
 * Home:  the bare page (no hash, or a hash without era= / sel=) = latest era + the static #intro in the panel.
 *        The title link returns there; picking an era or a unit leaves it.
 * QA:    DPRK.app.state, DPRK.app.selfTest()  (or open with #selftest=1)
 */
(function () {
  'use strict';
  var DPRK = window.DPRK;
  var I = DPRK.i18n, t = I.t;
  // CDN fallback only used when lib/dagre.min.js is missing; pinned version + SRI (same bytes as the vendored file)
  var CONTACT_EMAIL = 'admin@dinlon5566.com', REPO_URL = 'https://github.com/Dinlon5566/DPRKmap';
  var DAGRE_CDN ='https://cdn.jsdelivr.net/npm/@dagrejs/dagre@1.1.8/dist/dagre.min.js';
  var DAGRE_SRI = 'sha384-APx0Be9S9z04dTSdhLIIDbTZcU5XrIh2mdU3KlrwJ6+r/5wn/XSXNb6BBAGWZ++D';

  /* ---------- console error counter (for selfTest; installed only with #selftest=1 at load) ---------- */
  var errorCount = 0;
  var origError = console.error;
  var SELFTEST_AT_LOAD = /(^#|&)selftest=1(&|$)/.test(location.hash);
  if (SELFTEST_AT_LOAD) {
    console.error = function () { errorCount++; return origError.apply(console, arguments); };
    window.addEventListener('error', function () { errorCount++; });
    window.addEventListener('unhandledrejection', function () { errorCount++; });
  }

  var state = { era: null, lang: I.pageLang, sel: null, extras: true, hover: null, home: false };
  var view = { k: 1, tx: 0, ty: 0, userZoomed: false };
  var layout = null;
  var fitK = 0.08;          // scale chosen by the last fit()
  var fitWhole = false;     // last fit() showed the whole chart ("Fit" button / "0"), kept on automatic refits
  var els = {};
  var lastHash = null;
  var applying = false;
  var started = false;
  var search = null;
  var testing = false;      // true while selfTest runs (suppresses announcements)

  function $(id) { return document.getElementById(id); }

  /* ---------- banner ---------- */
  function banner(msg, kind) {
    var b = $('banner');
    if (!b) return;
    var item = document.createElement('div');
    item.className = 'banner-item ' + (kind || 'warn');
    item.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    var text = document.createElement('div');
    text.className = 'banner-text';
    if (Array.isArray(msg)) msg.forEach(function (m) { var p = document.createElement('div'); p.textContent = m; text.appendChild(p); });
    else text.textContent = msg;
    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'banner-close';
    x.setAttribute('aria-label', I.strings.dismiss.zh + ' / ' + I.strings.dismiss.en);
    x.textContent = '×';
    x.addEventListener('click', function () { item.remove(); if (!b.children.length) b.hidden = true; });
    item.appendChild(text); item.appendChild(x);
    b.appendChild(item);
    b.hidden = false;
  }
  function both(key) { return I.strings[key].zh + ' / ' + I.strings[key].en; }

  /* ---------- dagre ---------- */
  function ensureDagre() {
    return new Promise(function (resolve, reject) {
      if (window.dagre && window.dagre.layout && window.dagre.graphlib) { resolve(window.dagre); return; }
      var s = document.createElement('script');
      s.src = DAGRE_CDN;
      s.integrity = DAGRE_SRI;
      s.crossOrigin = 'anonymous';
      s.async = true;
      function fail() { banner([I.strings.dagreFail.zh, I.strings.dagreFail.en], 'error'); reject(new Error('dagre unavailable')); }
      s.onload = function () { if (window.dagre && window.dagre.layout) resolve(window.dagre); else fail(); };
      s.onerror = fail;
      document.head.appendChild(s);
    });
  }

  /* ---------- helpers ---------- */
  function erasSorted() { return DPRK.erasSorted(); }
  function defaultEra() { var e = erasSorted(); return e.length ? e[e.length - 1].id : null; }
  function curEra() { return DPRK.era(state.era); }
  function eraHas(era, id) { return !!(era && id && era.nodes.some(function (n) { return n.id === id; })); }
  function isNarrow() { return window.matchMedia('(max-width: 1099px)').matches; }

  /* ---------- hash ---------- */
  function readHash() {
    var p = new URLSearchParams(location.hash.replace(/^#/, ''));
    return { era: p.get('era'), sel: p.get('sel'), lang: p.get('lang'), extras: p.get('extras'), selftest: p.get('selftest') };
  }
  function hashFor(s) {
    var p = new URLSearchParams();
    if (s.era) p.set('era', s.era);
    if (s.sel) p.set('sel', s.sel);
    p.set('lang', s.lang);
    return '#' + p.toString();
  }
  function writeHash(push) {
    if (state.home) { writeBare(push); return; }
    var hsh = hashFor(state);
    if (location.hash === hsh) return;
    lastHash = hsh;
    if (push) location.hash = hsh;                       // creates a history entry; hashchange ignored via lastHash
    else history.replaceState(null, '', hsh);
  }
  /** Home is the bare page: drop the hash entirely (no trailing "#"). */
  function writeBare(push) {
    lastHash = '';
    if (!location.hash && location.href.indexOf('#') < 0) return;
    var url = location.pathname + location.search;
    try {
      if (push) history.pushState(null, '', url); else history.replaceState(null, '', url);
    } catch (e) {
      // some browsers refuse URL rewrites on file://; an empty fragment is the closest equivalent
      if (push) location.hash = ''; else history.replaceState(null, '', '#');
    }
  }
  /** popstate + hashchange (back/forward, the intro's "#era=…" links, a hand-edited URL). */
  function onHashChange() {
    if (applying) return;
    var raw = location.hash;
    if (raw === '#') raw = '';
    if (raw === lastHash) return;
    // in-page anchors (e.g. "#panel", "#ref-3") are not state hashes: never reset state for them
    if (raw && raw.indexOf('=') < 0) return;
    var hsh = readHash();
    lastHash = raw;
    var wasHome = state.home;
    setState(stateFromHash(hsh), { noHash: true });
    if (state.home && !wasHome) fit(true);
    else if (state.sel) setTimeout(function () { revealNode(state.sel); }, 30);
    if (hsh.selftest === '1') setTimeout(selfTest, 50);
  }
  function stateFromHash(hsh) {
    var s = {};
    // no era and no unit in the hash (bare page, "#lang=en", "#selftest=1") → home
    s.home = !hsh.era && !hsh.sel;
    s.era = !s.home && hsh.era && DPRK.era(hsh.era) ? String(hsh.era) : (s.home ? defaultEra() : (state.era || defaultEra()));
    s.lang = hsh.lang === 'en' ? 'en' : (hsh.lang === 'zh' ? 'zh' : state.lang);
    s.extras = true;   // every unit is always shown; there is no "core only" switch for readers
    s.sel = hsh.sel && DPRK.entity(hsh.sel) ? hsh.sel : null;
    return s;
  }

  /* ---------- state ---------- */
  function setState(patch, o) {
    o = o || {};
    if (applying) return;
    applying = true;
    try {
      var prev = { era: state.era, lang: state.lang, sel: state.sel, extras: state.extras, home: state.home };
      Object.keys(patch).forEach(function (k) { state[k] = patch[k]; });
      if (!DPRK.era(state.era)) state.era = defaultEra();
      state.era = state.era == null ? null : String(state.era);
      if (state.sel && !DPRK.entity(state.sel)) state.sel = null;
      var eraChanged = prev.era !== state.era;
      // switching era keeps the selection only if the entity exists in the new era
      if (eraChanged && prev.era != null && state.sel && !eraHas(curEra(), state.sel)) state.sel = null;
      // selecting a unit always leaves the home view
      state.home = !!state.home && !state.sel;
      var homeChanged = prev.home !== state.home;
      var langChanged = prev.lang !== state.lang;
      var extrasChanged = prev.extras !== state.extras;
      var selChanged = prev.sel !== state.sel;
      DPRK.config.extras = state.extras;
      // narrow screens: an era overview (no unit, not home) uses the lower "peek" sheet height (css/app.css);
      // set before fit() below so the chart is fitted to the area left above the sheet
      document.body.classList.toggle('sheet-peek', !state.home && !state.sel);

      if (langChanged || !started) { I.setLang(state.lang); paintChrome(); }
      else if (eraChanged || extrasChanged) paintTabs();
      if (!state.era) { applying = false; return; }
      if (eraChanged || extrasChanged || langChanged || !layout) {
        drawChart(o.animate !== false && started && !langChanged);
        if ((eraChanged && !view.userZoomed) || !started) fit(started && o.animate !== false);
        else if (eraChanged && state.sel && !o.noHash) setTimeout(function () { revealNode(state.sel); }, 0);
        // a kept pan/zoom rarely suits the new era's layout on a phone, and anywhere it can point at empty space: refit
        else if (eraChanged && (isNarrow() || !anyNodeVisible())) fit(o.animate !== false);
      }
      if (selChanged || eraChanged || langChanged || extrasChanged || homeChanged || !started || o.forcePanel) {
        DPRK.panel.render(state);
        if (selChanged && state.sel) setPanelOpen(true);
        if (started && (selChanged || eraChanged || homeChanged)) announce();
      }
      if (homeChanged || langChanged || !started) paintToggleLabel();
      paintHighlight();
      if (!o.noHash) writeHash(o.push !== false && started);
      started = true;
    } finally {
      applying = false;
    }
  }

  /* ---------- chart ---------- */
  function drawChart(animate) {
    var era = curEra();
    try {
      layout = DPRK.layout.computeLayout(era, { extras: state.extras, lang: state.lang });
    } catch (err) {
      banner(t('renderError') + ' ' + (err && err.message), 'error');
      if (err && typeof err === 'object') err.bannerShown = true;   // boot() must not show a second banner
      throw err;
    }
    DPRK.render.draw(layout, { animate: animate });
    var svg = DPRK.render.svg();
    svg.setAttribute('aria-label', t('chartAria', { era: I.pick(era.label), n: layout.nodes.length, m: layout.edges.length }));
    els.chart.setAttribute('data-era', era.id);
  }

  function relatedSet(id) {
    if (!layout || !id) return null;
    var up = {}, down = {};
    layout.edges.forEach(function (e) {
      var p = e.edge.layoutReverse ? e.to : e.from, c = e.edge.layoutReverse ? e.from : e.to;
      (down[p] = down[p] || []).push(c);
      (up[c] = up[c] || []).push(p);
    });
    var set = new Set([id]);
    [up, down].forEach(function (adj) {
      var q = [id], seen = {};
      seen[id] = true;
      while (q.length) {
        var v = q.shift();
        (adj[v] || []).forEach(function (w) { if (!seen[w]) { seen[w] = true; set.add(w); q.push(w); } });
      }
    });
    return set;
  }
  function paintHighlight() {
    var focus = state.hover || state.sel;
    if (focus && !DPRK.render.nodeEl(focus)) focus = null;
    DPRK.render.highlight(focus, relatedSet(focus), state.sel);
  }

  /* ---------- zoom / pan ---------- */
  function applyView(animate) {
    var vp = DPRK.render.viewport();
    vp.classList.toggle('vp-anim', !!animate);
    vp.style.transform = 'translate(' + view.tx + 'px,' + view.ty + 'px) scale(' + view.k + ')';
    if (els.zoomLevel) els.zoomLevel.textContent = Math.round(view.k * 100) + '%';
    paintPartial();
  }
  /** Flag (#chart.partial + hint text) whether part of the chart lies outside the visible area. */
  var partialShown = null;
  function paintPartial() {
    if (!layout || !els.chart) return;
    var r = visibleRect(), s = 4;
    var x1 = view.tx, y1 = view.ty, x2 = view.tx + layout.width * view.k, y2 = view.ty + layout.height * view.k;
    var partial = x1 < -s || y1 < -s || x2 > r.width + s || y2 > r.height + s;
    if (partial === partialShown) return;
    partialShown = partial;
    els.chart.classList.toggle('partial', partial);
    $('chartHint').textContent = t(partial ? 'chartHintMore' : 'chartHint');
  }
  /** Part of the chart the reader can actually see: on narrow screens an open bottom sheet covers its lower part.
   *  (offsetHeight is the sheet's layout height, unaffected by its slide transform, so this is the target state.) */
  function visibleRect() {
    var r = DPRK.render.svg().getBoundingClientRect();
    var h = r.height;
    if (isNarrow() && document.body.classList.contains('panel-open') && els.panel) {
      h = Math.min(h, window.innerHeight - els.panel.offsetHeight - r.top);
    }
    return { width: r.width, height: r.height ? Math.max(Math.min(80, r.height), h) : 0 };
  }
  /** Narrow screens: never start below this zoom (node labels stay legible); the "Fit" button still shows everything. */
  var READ_K = 0.6;
  /** Wide screens: smallest on-screen size (px) of a node's main label line for an automatic first view. */
  var MIN_LABEL_PX = 9.5;
  var labelPx = 0;
  /** CSS font size of the main node label (.node .zh, 15px today), read once from a drawn node. */
  function nodeLabelPx() {
    if (!labelPx) {
      var tx = els.chart && els.chart.querySelector('.node text.zh, .node text.apt-label');
      labelPx = (tx && parseFloat(getComputedStyle(tx).fontSize)) || 0;
    }
    return labelPx || 15;
  }
  /** Lowest zoom for an automatic view: READ_K on narrow screens, MIN_LABEL_PX of label text on wide ones. */
  function readK() { return isNarrow() ? READ_K : MIN_LABEL_PX / nodeLabelPx(); }
  /** Fit the chart into the visible area. whole=false (automatic views): where the whole chart would be
   *  unreadably small, start at readK() with the top of the hierarchy in view instead ("Fit" / "0" pass whole=true). */
  function fit(animate, whole) {
    if (!layout) return;
    var r = visibleRect();
    if (!r.width || !r.height) return;
    var pad = 14;
    var k = Math.min((r.width - 2 * pad) / layout.width, (r.height - 2 * pad) / layout.height, 1.3);
    k = Math.max(0.05, k);
    fitK = k;
    var root = null;
    var rk = readK();
    if (!whole && k < rk) {
      layout.nodes.forEach(function (n) {
        if (n.group == null && (!root || n.y < root.y || (n.y === root.y && Math.abs(n.x + n.w / 2 - layout.width / 2) < Math.abs(root.x + root.w / 2 - layout.width / 2)))) root = n;
      });
    }
    if (root) {
      k = rk;
      view.k = k;
      // centre the top unit; if the chart is narrow enough at this zoom, centre the whole width instead
      view.tx = layout.width * k <= r.width - 2 * pad ? (r.width - layout.width * k) / 2 : r.width / 2 - (root.x + root.w / 2) * k;
      view.ty = 60 - root.y * k;   // below the zoom buttons in the top-left corner
    } else {
      view.k = k;
      view.tx = (r.width - layout.width * k) / 2;
      view.ty = Math.max(pad, (r.height - layout.height * k) / 2);
    }
    view.userZoomed = false;
    fitWhole = !!whole;
    applyView(animate);
  }
  /** True when at least one node of the current layout lies inside the visible part of the chart. */
  function anyNodeVisible() {
    if (!layout) return true;
    var r = visibleRect(), hit = false;
    layout.nodes.forEach(function (n) {
      var x = n.x * view.k + view.tx, y = n.y * view.k + view.ty;
      if (x < r.width && y < r.height && x + n.w * view.k > 0 && y + n.h * view.k > 0) hit = true;
    });
    return hit;
  }
  /** Smallest zoom: 8 %, or less if "fit" needed less (so zooming never fights the fitted view). */
  function minK() { return Math.min(0.08, fitK); }
  function zoomAt(px, py, factor, animate) {
    var nk = Math.max(minK(), Math.min(4, view.k * factor));
    var f = nk / view.k;
    view.tx = px - (px - view.tx) * f;
    view.ty = py - (py - view.ty) * f;
    view.k = nk;
    view.userZoomed = true;
    applyView(animate);
  }
  function zoomCenter(factor) {
    var r = visibleRect();
    zoomAt(r.width / 2, r.height / 2, factor, true);
  }
  /** Pan so that a node is visible (used for search / keyboard selection). */
  function revealNode(id) {
    var g = DPRK.render.nodeEl(id);
    if (!g || !layout) return;
    var n = null;
    layout.nodes.forEach(function (x) { if (x.id === id) n = x; });
    if (!n) return;
    var r = visibleRect();   // above the bottom sheet on narrow screens
    var sx = n.x * view.k + view.tx, sy = n.y * view.k + view.ty, sw = n.w * view.k, sh = n.h * view.k;
    var m = 40;
    if (sx >= m && sy >= m && sx + sw <= r.width - m && sy + sh <= r.height - m) return;
    if (view.k < 0.55) { view.k = 0.8; sw = n.w * view.k; sh = n.h * view.k; }
    view.tx = r.width / 2 - (n.x + n.w / 2) * view.k;
    view.ty = r.height / 2 - (n.y + n.h / 2) * view.k;
    view.userZoomed = true;
    applyView(true);
  }

  function bindPanZoom(svg) {
    var pointers = new Map(), down = null, dragging = false, suppressClick = false, pinch = null;
    svg.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var r = svg.getBoundingClientRect();
      var dy = ev.deltaMode === 1 ? ev.deltaY * 33 : ev.deltaMode === 2 ? ev.deltaY * 400 : ev.deltaY;
      zoomAt(ev.clientX - r.left, ev.clientY - r.top, Math.exp(-dy * (ev.ctrlKey ? 0.01 : 0.0015)), false);
    }, { passive: false });
    svg.addEventListener('pointerdown', function (ev) {
      if (ev.button !== 0 && ev.pointerType === 'mouse') return;
      pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (pointers.size === 1) {
        down = { x: ev.clientX, y: ev.clientY, tx: view.tx, ty: view.ty, id: ev.pointerId };
        dragging = false;
      } else if (pointers.size === 2) {
        var pts = Array.from(pointers.values());
        pinch = { d: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), k: view.k, tx: view.tx, ty: view.ty,
          mx: (pts[0].x + pts[1].x) / 2, my: (pts[0].y + pts[1].y) / 2 };
        dragging = true;
      }
    });
    svg.addEventListener('pointermove', function (ev) {
      if (!pointers.has(ev.pointerId)) return;
      pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      var r = svg.getBoundingClientRect();
      if (pinch && pointers.size >= 2) {
        var pts = Array.from(pointers.values());
        var d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        var nk = Math.max(minK(), Math.min(4, pinch.k * d / Math.max(1, pinch.d)));
        var mx = pinch.mx - r.left, my = pinch.my - r.top;
        var cmx = (pts[0].x + pts[1].x) / 2 - r.left, cmy = (pts[0].y + pts[1].y) / 2 - r.top;
        view.k = nk;
        view.tx = cmx - (mx - pinch.tx) * nk / pinch.k;
        view.ty = cmy - (my - pinch.ty) * nk / pinch.k;
        view.userZoomed = true;
        applyView(false);
        return;
      }
      if (!down || ev.pointerId !== down.id) return;
      var dx = ev.clientX - down.x, dy = ev.clientY - down.y;
      if (!dragging && Math.hypot(dx, dy) > 4) {
        dragging = true;
        try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
        svg.classList.add('panning');
      }
      if (dragging) {
        view.tx = down.tx + dx; view.ty = down.ty + dy; view.userZoomed = true;
        applyView(false);
      }
    });
    function up(ev) {
      pointers.delete(ev.pointerId);
      if (pointers.size < 2) pinch = null;
      if (pointers.size === 1) {
        // one finger left after a pinch: continue panning from the current view (no snap back)
        var rest = pointers.entries().next().value;
        down = { x: rest[1].x, y: rest[1].y, tx: view.tx, ty: view.ty, id: rest[0] };
      }
      if (pointers.size === 0) {
        if (dragging) { suppressClick = true; setTimeout(function () { suppressClick = false; }, 0); }
        down = null; dragging = false;
        svg.classList.remove('panning');
      }
    }
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    svg.addEventListener('click', function (ev) {
      if (suppressClick) return;
      var g = ev.target.closest && ev.target.closest('.node');
      if (g) {
        var id = g.getAttribute('data-id');
        onNodeActivate(id);
        // narrow screens: the sheet slides up over the chart, so keep the tapped unit in view above it
        if (isNarrow()) setTimeout(function () { revealNode(id); }, 30);
      }
      else setState({ sel: null });
    });
    svg.addEventListener('keydown', function (ev) {
      var g = ev.target.closest && ev.target.closest('.node');
      if (!g) return;
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onNodeActivate(g.getAttribute('data-id')); }
    });
    svg.addEventListener('pointerover', function (ev) {
      if (ev.pointerType === 'touch') return;
      var g = ev.target.closest && ev.target.closest('.node');
      if (!dragging) setHover(svg, g ? g.getAttribute('data-id') : null, HOVER_DWELL_MS);
    });
    svg.addEventListener('pointerleave', function () { setHover(svg, null, 0); });
    svg.addEventListener('focusin', function (ev) {
      var g = ev.target.closest && ev.target.closest('.node');
      if (g) setHover(svg, g.getAttribute('data-id'), 0);
    });
    svg.addEventListener('focusout', function () { setHover(svg, null, 0); });
  }
  /* Hover / focus highlight. Pointing at a unit for HOVER_DWELL_MS starts a slow fade of everything unrelated
   * (class hl-in); leaving the unit cancels a pending start and restores quickly (class hl-out). Keyboard focus
   * skips the wait. The class sets the opacity timing while that fade runs (css/app.css: 600 ms in, 50 ms out)
   * and is then removed, so the fades used when switching era are untouched. */
  var HOVER_DWELL_MS = 300, HL_IN_MS = 600, HL_OUT_MS = 50, hoverTimer = null, hlTimer = null;
  function setHover(svg, id, dwell) {
    if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
    if (id === state.hover) return;
    if (state.hover) { state.hover = null; paintHover(svg, 'hl-out', HL_OUT_MS); }   // left the highlighted unit
    if (!id) return;
    if (!dwell) { state.hover = id; paintHover(svg, 'hl-in', HL_IN_MS); return; }
    hoverTimer = setTimeout(function () { hoverTimer = null; state.hover = id; paintHover(svg, 'hl-in', HL_IN_MS); }, dwell);
  }
  function paintHover(svg, cls, ms) {
    svg.classList.remove('hl-in', 'hl-out');
    svg.classList.add(cls);
    paintHighlight();
    if (hlTimer) clearTimeout(hlTimer);
    hlTimer = setTimeout(function () { hlTimer = null; svg.classList.remove('hl-in', 'hl-out'); }, ms + 60);
  }

  /** The one selection handler: used by clicks, keyboard, search and selfTest. */
  function onNodeActivate(id, o) {
    setState({ sel: id || null }, o);
  }
  /** Search pick. reason (from DPRK.panel.search) set → the match was an operation or malware: show that item too. */
  function selectFromSearch(id, reason) {
    var era = curEra();
    if (eraHas(era, id)) {
      var n = era.nodes.filter(function (x) { return x.id === id; })[0];
      setState({ sel: id, extras: n.extra ? true : state.extras });
    } else {
      // switch to the latest era that contains it
      var eras = erasSorted().filter(function (e) { return eraHas(e, id); });
      if (eras.length) {
        var target = eras[eras.length - 1];
        var tn = target.nodes.filter(function (x) { return x.id === id; })[0];
        setState({ era: target.id, sel: id, extras: tn.extra ? true : state.extras });
      } else setState({ sel: id });
    }
    setTimeout(function () { revealNode(id); if (reason && state.sel === id) DPRK.panel.revealHit(reason); }, 30);
  }
  function selectInEra(id, eraId) {
    var era = DPRK.era(eraId);
    if (!era) return;
    var n = era.nodes.filter(function (x) { return x.id === id; })[0];
    setState({ era: eraId, sel: n ? id : null, extras: n && n.extra ? true : state.extras, home: false });
  }
  function stepEra(d) {
    var eras = erasSorted();
    var i = eras.findIndex(function (e) { return e.id === state.era; });
    var j = Math.max(0, Math.min(eras.length - 1, i + d));
    if (i >= 0 && j === i) return;   // already at the first / last era: nothing to switch (home stays home)
    goEra(eras[j].id);
  }
  /** Switch era (and leave home: an era tab click, even on the active tab, shows that era's overview);
   *  if an era tab had focus, keep focus on the (new) active tab. */
  function goEra(id) {
    var ae = document.activeElement;
    var tabFocused = !!(ae && els.eraTabs.contains(ae));
    if (id !== state.era || state.home) setState({ era: id, home: false });
    if (tabFocused) {
      var tab = tabFor(id);
      if (tab && document.activeElement !== tab) tab.focus();
    }
  }
  function tabFor(id) {
    var kids = els.eraTabs.children;
    for (var i = 0; i < kids.length; i++) if (kids[i].getAttribute('data-era') === id) return kids[i];
    return null;
  }

  /** Title click: home view (latest era, nothing selected, fitted chart, intro at the top of the panel, focus on its heading). */
  function goHome() {
    setState({ home: true, era: defaultEra(), sel: null });
    fit(true);
    if (isNarrow()) setPanelOpen(true);
    var body = els.panel.querySelector('.panel-body');
    if (body) body.scrollTop = 0;
    var hd = DPRK.panel.homeHeading();
    if (hd && state.home) hd.focus({ preventScroll: true });
  }

  /* ---------- chrome (header, legend, dialog) ---------- */
  /** Era tabs: buttons are created once per era list and updated in place (keeps keyboard focus). */
  function paintTabs() {
    var box = els.eraTabs;
    var eras = erasSorted();
    var same = box.children.length === eras.length && eras.every(function (era, i) { return box.children[i].getAttribute('data-era') === era.id; });
    if (!same) {
      while (box.firstChild) box.removeChild(box.firstChild);
      eras.forEach(function (era) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'era-tab';
        b.setAttribute('role', 'tab');
        b.setAttribute('data-era', era.id);
        var l = document.createElement('span'); l.className = 'tab-label';
        var r = document.createElement('span'); r.className = 'tab-range';
        r.textContent = era.dateRange ? (era.dateRange.from + (era.dateRange.to && era.dateRange.to !== era.dateRange.from ? '–' + era.dateRange.to : '')) : '';
        b.appendChild(l); b.appendChild(r);
        b.addEventListener('click', function () { goEra(era.id); });
        box.appendChild(b);
      });
    }
    eras.forEach(function (era, i) {
      var b = box.children[i], active = era.id === state.era;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
      b.setAttribute('tabindex', active ? '0' : '-1');
      b.querySelector('.tab-label').textContent = I.pick(era.label);
    });
  }
  function paintChrome() {
    document.title = t('appTitle');
    $('appTitle').textContent = t('appTitle');
    $('appTitle').title = t('homeTitle');
    els.eraTabs.setAttribute('aria-label', t('eraTabsLabel'));
    paintTabs();
    var lb = $('langBtn');
    lb.textContent = t('langToggle');
    lb.setAttribute('aria-label', t('langToggleAria'));
    lb.setAttribute('lang', state.lang === 'zh' ? 'en' : 'zh-Hant');
    $('search').placeholder = t('searchPlaceholder');
    $('search').setAttribute('aria-label', t('searchAria'));
    [['zoomIn', 'zoomIn'], ['zoomOut', 'zoomOut'], ['fitBtn', 'fitAria']].forEach(function (p) {
      $(p[0]).setAttribute('aria-label', t(p[1])); $(p[0]).title = t(p[1]);
    });
    $('fitBtn').textContent = t('fit');
    var ab = $('aboutBtn');
    ab.textContent = t('about'); ab.setAttribute('aria-label', t('about'));
    partialShown = null;   // repaint the hint line in the new language
    paintPartial();
    if (!layout) $('chartHint').textContent = t('chartHint');
    $('legendTitle').textContent = t('legend');
    var lgBody = $('legendBody');
    while (lgBody.firstChild) lgBody.removeChild(lgBody.firstChild);
    lgBody.appendChild(DPRK.panel.legend(true));
    paintToggleLabel();
    els.panel.setAttribute('aria-label', t('panelAria'));
    $('banner').setAttribute('aria-label', t('notices'));
    paintAbout();
    if (search) search.refresh();
  }
  function paintAbout() {
    $('aboutTitle').textContent = t('aboutTitle');
    var body = $('aboutBody');
    while (body.firstChild) body.removeChild(body.firstChild);
    t('aboutBody').forEach(function (p) { var e = document.createElement('p'); e.textContent = p; body.appendChild(e); });
    [['aboutContact', 'mailto:' + CONTACT_EMAIL, CONTACT_EMAIL], ['aboutRepo', REPO_URL, REPO_URL.replace('https://', '')]].forEach(function (row) {
      var e = document.createElement('p'), a = document.createElement('a');
      e.className = 'about-link';
      e.appendChild(document.createTextNode(t(row[0])));
      a.href = row[1]; a.textContent = row[2];
      if (row[1].indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener'; }
      e.appendChild(a); body.appendChild(e);
    });
    var k = document.createElement('p'); k.className = 'muted'; k.textContent = t('keyboardHelp'); body.appendChild(k);
    $('aboutClose').textContent = t('close');
  }
  function openAbout() {
    var d = $('aboutDlg');
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
  }
  /** Bottom-sheet handle (narrow screens): "Introduction" on home, "Details" elsewhere. */
  function paintToggleLabel() {
    var l = $('panelToggleLabel');
    if (l) l.textContent = t(state.home ? 'panelToggleHome' : 'panelToggle');
  }
  function setPanelOpen(open, animate) {
    var was = document.body.classList.contains('panel-open');
    document.body.classList.toggle('panel-open', !!open);
    $('panelToggle').setAttribute('aria-expanded', open ? 'true' : 'false');
    syncPanelInert();
    // narrow screens: the sheet changes how much chart is visible; refit an untouched overview to the new area
    // (with a unit selected, revealNode keeps that unit in view instead)
    if (was !== !!open && started && isNarrow() && !view.userZoomed && !state.sel && !testing) fit(animate !== false, fitWhole);
  }
  /** Collapsed bottom sheet (narrow screens): body is off-screen, so take it out of the Tab order / a11y tree. */
  function syncPanelInert() {
    var body = els.panel && els.panel.querySelector('.panel-body');
    if (body) body.inert = !document.body.classList.contains('panel-open') && isNarrow();
  }
  /** Short polite announcement of what the panel now shows (the panel itself is not a live region). */
  function announce() {
    var st = $('selStatus');
    if (!st || testing) return;
    var era = curEra();
    var msg = '';
    if (state.sel && DPRK.entity(state.sel)) {
      var e = DPRK.entity(state.sel);
      msg = t('statusEntity', { name: state.lang === 'en' ? e.names.en : e.names.zh + ' / ' + e.names.en });
    } else if (state.home) msg = t('statusHome');
    else if (era) msg = t('statusEra', { era: I.pick(era.label) });
    if (st.textContent !== msg) st.textContent = msg;
  }

  /* ---------- keyboard ---------- */
  function onKey(ev) {
    var tg = ev.target;
    var typing = tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT' || tg.isContentEditable);
    var dlg = $('aboutDlg');
    if (dlg && dlg.open) return;
    if (typing || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    // ←/→ switch era only from the tablist, the chart or the page itself (not from inside the panel etc.)
    var eraKeysOk = !tg || tg === document.body || tg === document.documentElement || els.eraTabs.contains(tg) || els.chart.contains(tg);
    var inTabs = !!(tg && els.eraTabs.contains(tg));
    if (ev.key === '/') { ev.preventDefault(); $('search').focus(); $('search').select(); }
    else if (ev.key === 'ArrowLeft' && eraKeysOk) { ev.preventDefault(); stepEra(-1); }
    else if (ev.key === 'ArrowRight' && eraKeysOk) { ev.preventDefault(); stepEra(1); }
    else if ((ev.key === 'Home' || ev.key === 'End') && inTabs) {
      ev.preventDefault();
      var es = erasSorted();
      if (es.length) goEra(es[ev.key === 'Home' ? 0 : es.length - 1].id);
    }
    else if (ev.key === 'Escape') { if (state.sel) setState({ sel: null }); if (isNarrow()) setPanelOpen(false); }
    else if (ev.key === '+' || ev.key === '=') zoomCenter(1.25);
    else if (ev.key === '-' || ev.key === '_') zoomCenter(0.8);
    else if (ev.key === '0') fit(true, true);
  }

  /* ---------- selfTest ---------- */
  function selfTest() {
    var failures = [], warnings = [];
    var errBefore = errorCount;
    var saved = { era: state.era, sel: state.sel, extras: state.extras, lang: state.lang, home: state.home };
    var savedView = { k: view.k, tx: view.tx, ty: view.ty, userZoomed: view.userZoomed };
    var savedOpen = document.body.classList.contains('panel-open');
    var eras = erasSorted(), nSel = 0;
    testing = true;
    try {
    function check(cond, msg) { if (!cond) failures.push(msg); }
    eras.forEach(function (era) {
      [false, true].forEach(function (ex) {
        try {
          setState({ era: era.id, sel: null, extras: ex, home: false }, { noHash: true, animate: false });
        } catch (err) { failures.push(era.id + ' extras=' + ex + ': render threw ' + err.message); return; }
        var L = layout;
        var visN = era.nodes.filter(function (n) { return ex || !n.extra; });
        check(L.nodes.length === visN.length, era.id + ' extras=' + ex + ': ' + L.nodes.length + ' of ' + visN.length + ' nodes laid out');
        L.nodes.forEach(function (n) {
          check([n.x, n.y, n.w, n.h].every(isFinite), era.id + ': non-finite geometry for ' + n.id);
          check(!!DPRK.render.nodeEl(n.id), era.id + ': node not drawn ' + n.id);
        });
        for (var i = 0; i < L.nodes.length; i++) {
          for (var j = i + 1; j < L.nodes.length; j++) {
            var a = L.nodes[i], b = L.nodes[j];
            if (a.x < b.x + b.w - 1 && b.x < a.x + a.w - 1 && a.y < b.y + b.h - 1 && b.y < a.y + a.h - 1) failures.push(era.id + ' extras=' + ex + ': overlap ' + a.id + ' / ' + b.id);
          }
        }
        // independent blocks: every grouped node inside its frame, frames apart from each other and from the tree
        var tag = era.id + ' extras=' + ex + ': ';
        var G = L.groups || [], gById = {};
        G.forEach(function (f) {
          gById[f.id] = f;
          check([f.x, f.y, f.w, f.h].every(isFinite) && f.w > 0 && f.h > 0, tag + 'bad frame geometry ' + f.id);
          check(!!(DPRK.render.frameEl && DPRK.render.frameEl(f.id)), tag + 'frame not drawn ' + f.id);
          check(f.x >= 0 && f.y >= 0 && f.x + f.w <= L.width + 0.5 && f.y + f.h <= L.height + 0.5, tag + 'frame outside the chart ' + f.id);
        });
        var visGroups = {};
        visN.forEach(function (n) { if (n.group != null && n.group !== '') visGroups[n.group] = true; });
        check(Object.keys(visGroups).length === G.length, tag + G.length + ' of ' + Object.keys(visGroups).length + ' block frames laid out');
        var tb = null;
        L.nodes.forEach(function (n) {
          var src = era.nodes.filter(function (x) { return x.id === n.id; })[0];
          var want = src && src.group != null && src.group !== '' ? String(src.group) : null;
          check(n.group === want, tag + 'node ' + n.id + ' in block ' + n.group + ', expected ' + want);
          if (n.group == null) {
            tb = tb ? { x1: Math.min(tb.x1, n.x), y1: Math.min(tb.y1, n.y), x2: Math.max(tb.x2, n.x + n.w), y2: Math.max(tb.y2, n.y + n.h) }
              : { x1: n.x, y1: n.y, x2: n.x + n.w, y2: n.y + n.h };
            return;
          }
          var f = gById[n.group];
          if (!f) { failures.push(tag + 'no frame for block ' + n.group); return; }
          check(n.x >= f.x + 1 && n.y >= f.y + 20 && n.x + n.w <= f.x + f.w - 1 && n.y + n.h <= f.y + f.h - 1, tag + 'node ' + n.id + ' outside its frame ' + f.id);
        });
        for (var fi = 0; fi < G.length; fi++) {
          var A = G[fi];
          if (tb) check(!(A.x < tb.x2 && tb.x1 < A.x + A.w && A.y < tb.y2 && tb.y1 < A.y + A.h), tag + 'frame ' + A.id + ' overlaps the tree');
          if (tb) check(A.y >= tb.y2 + 70, tag + 'frame ' + A.id + ' closer than 70px to the tree');
          for (var fj = fi + 1; fj < G.length; fj++) {
            var B = G[fj];
            check(!(A.x < B.x + B.w && B.x < A.x + A.w && A.y < B.y + B.h && B.y < A.y + A.h), tag + 'frames overlap ' + A.id + ' / ' + B.id);
          }
        }
        L.edges.forEach(function (e) {
          check(e.d && !/NaN|undefined|Infinity/.test(e.d), era.id + ': bad path ' + e.key);
          // informational: segments passing through other nodes
          for (var s = 1; s < e.points.length; s++) {
            var p = e.points[s - 1], q = e.points[s];
            L.nodes.forEach(function (n) {
              if (n.id === e.from || n.id === e.to) return;
              var x1 = Math.min(p[0], q[0]), x2 = Math.max(p[0], q[0]), y1 = Math.min(p[1], q[1]), y2 = Math.max(p[1], q[1]);
              if (x2 > n.x + 1 && x1 < n.x + n.w - 1 && y2 > n.y + 1 && y1 < n.y + n.h - 1) warnings.push(era.id + ' extras=' + ex + ': edge ' + e.key + ' crosses ' + n.id);
            });
          }
        });
        var visSet = {};
        visN.forEach(function (n) { visSet[n.id] = true; });
        var nE = era.edges.filter(function (e) { return visSet[e.from] && visSet[e.to]; }).length;
        check(L.edges.length === nE, era.id + ' extras=' + ex + ': ' + L.edges.length + ' of ' + nE + ' edges drawn');
      });
      // every node, via the click handler, extras on
      setState({ era: era.id, sel: null, extras: true, home: false }, { noHash: true, animate: false });
      var ov = els.panel.querySelector('.p-overview');
      check(ov && ov.textContent.trim().length > 0, era.id + ': empty era overview');
      era.nodes.forEach(function (n) {
        onNodeActivate(n.id, { noHash: true, animate: false });
        nSel++;
        var p = els.panel;
        var zh = p.querySelector('.p-name-main'), en = p.querySelector('.p-name-sub'), desc = p.querySelector('.p-desc');
        check(state.sel === n.id, era.id + ': selection did not stick for ' + n.id);
        check(zh && zh.textContent.trim(), era.id + ': empty title in panel for ' + n.id);
        if (state.lang !== 'en') check(en && en.textContent.trim(), era.id + ': empty English subtitle in panel for ' + n.id);
        check(desc && desc.textContent.trim(), era.id + ': empty description for ' + n.id);
        var up = p.querySelector('a.p-permalink');
        check(up && up.getAttribute('href') === DPRK.panel.unitPageUrl(n.id, state.lang), era.id + ': unit-page link missing or wrong for ' + n.id);
        var g =DPRK.render.nodeEl(n.id);
        check(g && g.classList.contains('sel'), era.id + ': node not highlighted ' + n.id);
      });
      // English UI once per era
      setState({ lang: 'en', sel: era.nodes[0] && era.nodes[0].id }, { noHash: true, animate: false });
      var en2 = els.panel.querySelector('.p-desc');
      check(en2 && en2.textContent.trim(), era.id + ': empty English description');
      var up2 = els.panel.querySelector('a.p-permalink');
      check(!era.nodes[0] || (up2 && /\/en\/unit\/[^/]+\.html$/.test(up2.getAttribute('href'))), era.id + ': English unit-page link does not point into en/unit/');
      setState({ lang: saved.lang, sel: null }, { noHash: true, animate: false });
    });
    // home view: the static intro is in the panel, only the block for the UI language is shown,
    // every "start here" link resolves to an existing era / unit, and selecting a unit leaves home
    ['zh', 'en'].forEach(function (lg) {
      setState({ home: true, era: defaultEra(), sel: null, lang: lg }, { noHash: true, animate: false });
      var tag = 'home (' + lg + '): ';
      var intro = els.panel.querySelector('#intro');
      check(!!intro, tag + 'intro article not in the panel');
      check(!els.panel.querySelector('.p-overview'), tag + 'era overview shown instead of the intro');
      if (!intro) return;
      var want = lg === 'en' ? 'en' : 'zh-Hant', other = lg === 'en' ? 'zh-Hant' : 'en';
      var blk = null, oth = null;
      Array.prototype.forEach.call(intro.children, function (c) {
        if (c.getAttribute('lang') === want) blk = c; else if (c.getAttribute('lang') === other) oth = c;
      });
      check(blk && getComputedStyle(blk).display !== 'none' && blk.textContent.trim().length > 300, tag + 'intro block missing, hidden or empty');
      check(oth && getComputedStyle(oth).display === 'none', tag + 'other-language intro block not hidden');
      var hd = DPRK.panel.homeHeading();
      check(hd && blk && blk.contains(hd) && hd.getAttribute('tabindex') === '-1', tag + 'intro heading not focusable');
      // hash links ("#era=…&sel=…") must resolve; plain page links (e.g. the unit index) are not routes
      var hashLinks = blk ? blk.querySelectorAll('.intro-start a[href^="#"]') : [];
      check(hashLinks.length >= 5, tag + 'start-here hash links missing');
      check(blk && blk.querySelector('.intro-start a[href$="units.html"]'), tag + 'start-here link to the unit index missing');
      if (blk) blk.querySelectorAll('a[href^="#"]').forEach(function (a) {
        var p = new URLSearchParams(a.getAttribute('href').slice(1)), er = DPRK.era(p.get('era')), sl = p.get('sel');
        check(!!er, tag + 'start-here link to unknown era ' + a.getAttribute('href'));
        if (sl) check(er && DPRK.entity(sl) && eraHas(er, sl), tag + 'start-here link to a unit not in that era ' + a.getAttribute('href'));
      });
      var first = curEra().nodes[0];
      if (first) {
        onNodeActivate(first.id, { noHash: true, animate: false });
        check(!state.home && state.sel === first.id && !els.panel.querySelector('#intro'), tag + 'selecting a unit did not leave home');
      }
    });
    // search: an operation name and a malware name each lead to their unit(s) with a reason line;
    // a unit's own name ranks first and needs no reason
    var withInc = null, withMal = null;
    Object.keys(DPRK.entities).forEach(function (id) {
      var e = DPRK.entities[id];
      if (!withInc && e.incidents && e.incidents.length) withInc = e;
      if (!withMal && e.malware && e.malware.length) withMal = e;
    });
    ['zh', 'en'].forEach(function (lg) {
      setState({ lang: lg, sel: null, home: false }, { noHash: true, animate: false });
      var tag = 'search (' + lg + '): ';
      function hasReason(q, id, kinds) {
        var rs = DPRK.panel.search(q);
        check(rs.some(function (r) { return r.reason && kinds.indexOf(r.reason.kind) >= 0 && r.reason.label && r.reason.text; }), tag + '"' + q + '" gave no result with a ' + kinds.join('/') + ' reason');
        check(rs.some(function (r) { return r.id === id; }), tag + '"' + q + '" did not list ' + id);
      }
      if (withInc) hasReason(withInc.incidents[0].name[lg], withInc.id, ['op']);
      if (withMal) hasReason(withMal.malware[0].name, withMal.id, ['malware', 'tool']);
      var e0 = DPRK.entity(curEra().nodes[0].id), r0 = DPRK.panel.search(lg === 'en' ? e0.names.en : e0.names.zh)[0];
      check(r0 && r0.id === e0.id && !r0.reason, tag + 'own name of ' + e0.id + ' not ranked first without a reason');
      if (withMal) {
        var inp = $('search');
        inp.value = withMal.malware[0].name;
        inp.dispatchEvent(new Event('input'));
        check(!!$('searchResults').querySelector('.sr-item .sr-why mark'), tag + 'reason line with a marked match not drawn');
        inp.value = '';
        search.close();
        $('searchResults').hidden = true;
      }
    });
    setState({ era: saved.era, sel: saved.sel, extras: saved.extras, lang: saved.lang, home: saved.home }, { noHash: true, animate: false });
    check(state.home === saved.home, 'home state not restored');
    } catch (err) {
      failures.push('selfTest threw: ' + (err && err.message));
    } finally {
      testing = false;
    }
    view.k = savedView.k; view.tx = savedView.tx; view.ty = savedView.ty; view.userZoomed = savedView.userZoomed;
    applyView(false);
    setPanelOpen(savedOpen);
    state.hover = null;
    paintHighlight();
    writeHash(false);
    var errs = errorCount - errBefore;
    var ok = !failures.length && errs === 0;
    var res = { ok: ok, eras: eras.length, nodes: nSel, failures: failures, warnings: warnings, consoleErrors: errorCount, consoleErrorsDuringTest: errs };
    if (warnings.length) console.info('SELFTEST notes (' + warnings.length + ' edge/node crossings):', warnings);
    if (SELFTEST_AT_LOAD) console.info('SELFTEST info: ' + errorCount + ' console error(s) since load, ' + errs + ' during the test');
    else console.info('SELFTEST info: console-error counting is off (load the page with #selftest=1 to enable it)');
    if (ok) console.log('SELFTEST OK ' + eras.length + ' eras / ' + nSel + ' nodes');
    else console.warn('SELFTEST FAIL', { failures: failures, consoleErrorsDuringTest: errs, consoleErrors: errorCount });
    return res;
  }

  /* ---------- start ---------- */
  function start() {
    els.chart = $('chart');
    els.panel = $('panel');
    els.eraTabs = $('eraTabs');
    els.zoomLevel = $('zoomLevel');
    var r = DPRK.render.init($('chartCanvas'));
    bindPanZoom(r.svg);
    DPRK.panel.init({
      el: els.panel,
      onSelect: function (id) { onNodeActivate(id); if (id) setTimeout(function () { revealNode(id); }, 30); },
      onSelectInEra: selectInEra,
      onEra: function (eraId) { setState({ era: eraId, home: false }); },
      getState: function () { return state; }
    });
    search = DPRK.panel.initSearch($('search'), $('searchResults'), selectFromSearch);

    // the title is the "home" link: latest era, nothing selected, whole chart in view, the introduction
    // in the panel, bare URL (language is kept)
    $('appTitle').addEventListener('click', function (ev) {
      ev.preventDefault();
      goHome();
    });
    $('langBtn').addEventListener('click', function () { setState({ lang: state.lang === 'zh' ? 'en' : 'zh' }, { push: false }); });
    $('zoomIn').addEventListener('click', function () { zoomCenter(1.25); });
    $('zoomOut').addEventListener('click', function () { zoomCenter(0.8); });
    $('fitBtn').addEventListener('click', function () { fit(true, true); });
    $('aboutBtn').addEventListener('click', openAbout);
    $('aboutClose').addEventListener('click', function () { var d = $('aboutDlg'); if (d.close) d.close(); else d.removeAttribute('open'); });
    $('aboutDlg').addEventListener('click', function (ev) { if (ev.target === ev.currentTarget && ev.currentTarget.close) ev.currentTarget.close(); });
    $('panelToggle').addEventListener('click', function () { setPanelOpen(!document.body.classList.contains('panel-open')); });
    // skip link: move focus to the panel without touching the hash (a hash change would be routed as state)
    $('skipLink').addEventListener('click', function (ev) {
      ev.preventDefault();
      if (isNarrow()) setPanelOpen(true);
      els.panel.focus();
    });
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);   // back/forward to the bare (home) entry
    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { syncPanelInert(); if (!view.userZoomed) fit(false, fitWhole); }, 120);
    });
    syncPanelInert();
    window.addEventListener('beforeprint', function () { fit(false, true); });   // print the whole chart
    window.addEventListener('afterprint', function () { fit(false); });
    var cr = els.chart.getBoundingClientRect();
    if (isNarrow() || cr.width < 1000 || cr.height < 600) $('legend').removeAttribute('open');

    var hsh = readHash();
    var init = stateFromHash(hsh);
    // initial language: "lang" in the hash > the served page's <html lang> (en/index.html → en) > zh
    if (hsh.lang !== 'en' && hsh.lang !== 'zh') init.lang = I.pageLang;
    setState(init, { push: false, animate: false });
    lastHash = location.hash;
    // narrow screen: open the bottom sheet so the introduction (home, full height) or the era overview
    // (lower "peek" height, chart refitted above it) is visible; focus is not moved on load
    if (isNarrow()) setPanelOpen(true, false);
    if (state.sel) setTimeout(function () { revealNode(state.sel); }, 60);
    if (hsh.selftest === '1') setTimeout(selfTest, 80);
  }

  function boot() {
    try { DPRK.finalize(); } catch (err) { banner(t('renderError') + ' ' + err.message, 'error'); return; }
    if (DPRK.problems && DPRK.problems.length) banner([both('dataProblems')].concat(DPRK.problems), 'warn');
    if (!erasSorted().length) { banner(both('noEras'), 'error'); return; }
    ensureDagre()
      .then(function () { return document.fonts && document.fonts.ready ? document.fonts.ready : null; })
      .then(start)
      .catch(function (err) {
        if (!(err && (err.bannerShown || /dagre/.test(err.message)))) banner(t('renderError') + ' ' + (err && err.message), 'error');
        origError.call(console, err);
      });
  }

  DPRK.app = {
    state: state,
    view: view,
    selfTest: selfTest,
    setState: function (p, o) { setState(p, o); },
    select: onNodeActivate,
    fit: fit,
    ensureDagre: ensureDagre,
    layout: function () { return layout; },
    errors: function () { return errorCount; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

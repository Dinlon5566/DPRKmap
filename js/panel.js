/*
 * js/panel.js — side panel (entity details / era overview), legend, search.
 *
 *   DPRK.panel.init({ el, onSelect(id), onEra(eraId), onSelectInEra(id, eraId) })
 *   DPRK.panel.render(state)           state = { era, sel, lang, extras, home }  (home + no sel → the static #intro)
 *   DPRK.panel.homeHeading()           → h2 of the intro block for the current language
 *   DPRK.panel.legend()                → DOM element (bilingual figure legend)
 *   DPRK.panel.initSearch(input, listEl, onPick(id, reason))   reason: what matched (null for a shown name)
 *   DPRK.panel.search(q)               → [{ id, reason }]   (names first, then operations / malware)
 *   DPRK.panel.revealHit(reason)       open + scroll to the matched operation / malware item in the unit panel
 *   DPRK.panel.diff(prevEra, curEra, extras) → { added, removed, reparented, relabelled }
 *
 * All data text is inserted with textContent (never innerHTML). External links are http(s) only.
 */
(function () {
  'use strict';
  var DPRK = window.DPRK;
  var I = DPRK.i18n;
  var t = I.t, pick = I.pick;

  var opts = null;

  /* ---------- tiny DOM builder ---------- */
  function h(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === 'text') e.textContent = v;
        else if (k === 'class') e.className = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function add(parent, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(parent, x); }); return; }
    parent.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  /** Stable comparator on ISO-ish date strings (returns 0 on equal dates). */
  function byDate(a, b) {
    var x = String(a.date || ''), y = String(b.date || '');
    return x < y ? -1 : x > y ? 1 : 0;
  }
  function safeUrl(u) { return typeof u === 'string' && /^https?:\/\//i.test(u) ? u : null; }

  /* ---------- static unit pages (unit/<id>.html, en/unit/<id>.html) ---------- */
  // Site root = the folder that holds js/panel.js, taken from this script's own resolved URL, so it is
  // right from index.html and from en/index.html (which loads ../js/panel.js), over http(s) and file://.
  var SITE_ROOT = (function () {
    var s = document.currentScript || document.querySelector('script[src$="js/panel.js"]');
    var src = s && s.src ? s.src : '';
    return /js\/panel\.js(?:[?#].*)?$/.test(src) ? src.replace(/js\/panel\.js(?:[?#].*)?$/, '') : '';
  })();
  /** URL of a unit's static page in the given UI language ('zh' → unit/<id>.html, 'en' → en/unit/<id>.html). */
  function unitPageUrl(id, lang) {
    return SITE_ROOT + (lang === 'en' ? 'en/' : '') + 'unit/' + encodeURIComponent(id) + '.html';
  }

  /* ---------- helpers ---------- */
  function eraNode(era, id) {
    if (!era) return null;
    for (var i = 0; i < era.nodes.length; i++) if (era.nodes[i].id === id) return era.nodes[i];
    return null;
  }
  /** Independent block definition ({id,label,note}) for a block id in an era (schema §12). */
  function blockDef(era, gid) {
    var gs = (era && era.groups) || [];
    for (var i = 0; i < gs.length; i++) if (gs[i] && gs[i].id === gid) return gs[i];
    return { id: gid, label: { zh: gid, en: gid } };
  }
  /** Blocks of an era that have visible members, in era.groups order: [{ def, ids }]. */
  function eraBlocks(era, extras) {
    var out = [], idx = {};
    ((era && era.groups) || []).forEach(function (g) { if (g && g.id && idx[g.id] == null) { idx[g.id] = out.length; out.push({ def: g, ids: [] }); } });
    visibleNodes(era, extras).forEach(function (n) {
      if (n.group == null || n.group === '') return;
      if (idx[n.group] == null) { idx[n.group] = out.length; out.push({ def: blockDef(era, n.group), ids: [] }); }
      out[idx[n.group]].ids.push(n.id);
    });
    return out.filter(function (b) { return b.ids.length; });
  }
  function visibleNodes(era, extras) {
    return (era.nodes || []).filter(function (n) { return extras || !n.extra; });
  }
  /** Name in current UI language (era label override first). */
  function nameOf(id, era) {
    var n = eraNode(era, id), e = DPRK.entity(id);
    if (n && n.label) return pick(n.label);
    if (e) return pick(e.names);
    return id;
  }
  function otherName(id) {
    var e = DPRK.entity(id);
    if (!e) return id;
    return I.lang() === 'zh' ? e.names.en : (e.names.ko || '');
  }
  function catOf(id, era) {
    var n = eraNode(era, id), e = DPRK.entity(id);
    return (n && n.category) || (e && e.category) || 'organ';
  }
  // "confirmed" is the default state and is not labelled (it only added clutter); unrated items get no chip either.
  // `force` draws the chip anyway (used by the legend's explanation of the levels).
  function confChip(c, extraClass, force) {
    if (!c) return force ? h('span', { class: 'chip conf conf-none' + (extraClass ? ' ' + extraClass : ''), text: t('conf.none') }) : null;
    if (c === 'confirmed' && !force) return null;
    return h('span', { class: 'chip conf conf-' + c + (extraClass ? ' ' + extraClass : ''), title: t('confHelp.' + c), text: t('conf.' + c) });
  }
  function catBadge(cat) {
    return h('span', { class: 'badge cat-badge' }, h('span', { class: 'swatch sw-' + cat, 'aria-hidden': 'true' }), t('cat.' + cat));
  }
  function edgeChip(kind) {
    return h('span', { class: 'chip ekind ek-' + kind, title: t('edgeKind') },
      h('svg', { class: 'ek-line', width: 22, height: 8, viewBox: '0 0 22 8', 'aria-hidden': 'true' }), t('edge.' + kind));
  }
  function fixEdgeChipSvg(root) {
    // draw the little line inside each edge-kind chip (SVG children must be namespaced)
    root.querySelectorAll('svg.ek-line').forEach(function (s) {
      var NS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(NS, 'svg');
      ['class', 'width', 'height', 'viewBox', 'aria-hidden'].forEach(function (a) { if (s.getAttribute(a)) svg.setAttribute(a, s.getAttribute(a)); });
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M1 4 H17');
      var m = document.createElementNS(NS, 'path');
      m.setAttribute('d', 'M15 0.5 L21 4 L15 7.5 Z');
      svg.appendChild(p); svg.appendChild(m);
      s.parentNode.replaceChild(svg, s);
    });
  }
  function entityLink(id, era, onClick) {
    var present = !!eraNode(era, id);
    return h('button', {
      type: 'button', class: 'elink' + (present ? '' : ' absent'), title: otherName(id),
      onclick: function () { onClick ? onClick(id) : opts.onSelect(id); }
    }, h('span', { class: 'swatch sw-' + catOf(id, era), 'aria-hidden': 'true' }), nameOf(id, era));
  }
  function paragraphs(text, cls) {
    return String(text || '').split(/\n\s*\n/).filter(function (p) { return p.trim(); }).map(function (p) {
      return h('p', { class: cls || null, text: p.trim() });
    });
  }
  function section(id, title, body, extra) {
    return h('section', { class: 'p-sec p-' + id, 'aria-labelledby': 'h-' + id },
      h('h3', { id: 'h-' + id }, title, extra || null), body);
  }

  /* ---------- folding long sections ----------
   * A unit panel can have 15 sections; newcomers need the first few. After a panel is built, the
   * list-like sections below become <details> (closed, with an item count), except one key section
   * that stays open. A section the reader opens or closes keeps that state for the rest of the visit. */
  var FOLDABLE = ['sanctions', 'targets', 'incidents', 'legal', 'ttps', 'profiles', 'malware', 'intel',
    'locations', 'people', 'timeline', 'refs', 'caveats', 'legend'];
  var foldPref = {};   // section id -> true (open) / false (closed), set when the reader toggles one
  function foldSections(wrap, openId) {
    Array.prototype.slice.call(wrap.children).forEach(function (sec) {
      var m = /(?:^| )p-([a-z]+)(?: |$)/.exec(sec.className.replace('p-sec', ''));
      var id = m && m[1];
      if (!id || FOLDABLE.indexOf(id) < 0 || sec.tagName !== 'SECTION') return;
      var h3 = sec.querySelector(':scope > h3');
      if (!h3) return;
      var items = sec.querySelectorAll(':scope > ul > li, :scope > ol > li, :scope > div > ul > li, :scope > div > table > tbody > tr, :scope > .targets .chip');
      var det = h('details', { class: 'p-fold' });
      det.open = foldPref.hasOwnProperty(id) ? foldPref[id] : id === openId;
      if (det.open) det.dataset.initial = '1';   // the toggle event this queues is not a reader's choice
      var sum = h('summary', null, h3, items.length && id !== 'legend' ? h('span', { class: 'fold-count', text: String(items.length) }) : null);
      det.appendChild(sum);
      while (sec.firstChild) det.appendChild(sec.firstChild);
      sec.appendChild(det);
      sec.classList.add('p-sec-fold');
      det.addEventListener('toggle', function () {
        if (det.dataset.initial) { delete det.dataset.initial; return; }
        if (det.dataset.printing) { if (!det.open) delete det.dataset.printing; return; }
        foldPref[id] = det.open;
      });
    });
  }
  // printing shows every section; folds go back afterwards
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details.p-fold:not([open])').forEach(function (d) { d.dataset.printing = '1'; d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    document.querySelectorAll('details.p-fold[data-printing]').forEach(function (d) { d.open = false; });
  });

  /* ---------- references / citations ---------- */
  function RefBook() {
    this.list = []; this.byId = {};
  }
  RefBook.prototype.add = function (ref) {
    if (ref == null) return null;
    var id = typeof ref === 'string' ? ref : ref.id;
    if (!id) return null;
    var loc = typeof ref === 'object' && ref.loc ? String(ref.loc) : null;
    var entry = this.byId[id];
    if (!entry) { entry = { id: id, n: this.list.length + 1, locs: [] }; this.byId[id] = entry; this.list.push(entry); }
    if (loc && entry.locs.indexOf(loc) < 0) entry.locs.push(loc);
    return entry;
  };
  RefBook.prototype.addAll = function (refs) { var self = this; (refs || []).forEach(function (r) { self.add(r); }); };
  // Inline "[n p. 23]" markers were removed: readers found them cluttered and hard to verify.
  // cite() now only registers the sources so the References list at the bottom stays complete.
  RefBook.prototype.cite = function (refs) {
    this.addAll(refs);
    return null;
  };
  /**
   * Like cite(), but also returns one external-link icon per source document that has a URL,
   * so readers can open an indictment, sanction notice or report directly from the item.
   * At most 3 icons; the rest are summarised as "+n" (they stay in the References list).
   */
  RefBook.prototype.links = function (refs) {
    this.addAll(refs);
    if (!refs || !refs.length) return null;
    var seen = {}, out = [], extra = 0;
    refs.forEach(function (r) {
      var id = typeof r === 'string' ? r : (r && r.id);
      if (!id || seen[id]) return;
      seen[id] = true;
      var src = DPRK.source(id), url = src && safeUrl(src.url);
      if (!url) return;
      if (out.length >= 3) { extra++; return; }
      var loc = typeof r === 'object' && r.loc ? ' (' + r.loc + ')' : '';
      var meta = src.title + ' · ' + src.publisher + ' · ' + src.date + loc;
      out.push(extLink(url, t('openDoc') + t('sepColon') + src.title, t('openDoc') + '\n' + meta));
    });
    if (!out.length) return null;
    if (extra) out.push(h('span', { class: 'ext-more', title: t('moreSources', { n: extra }), text: '+' + extra }));
    return h('span', { class: 'ext-links' }, out);
  };
  RefBook.prototype.render = function () {
    if (!this.list.length) return h('p', { class: 'muted', text: t('noData') });
    return h('ul', { class: 'refs' }, this.list.map(function (entry) {
      var src = DPRK.source(entry.id);
      var locs = entry.locs.length ? ' (' + entry.locs.join(', ') + ')' : '';
      if (!src) return h('li', { id: 'ref-' + entry.n, value: entry.n }, h('span', { class: 'muted', text: t('sourceMissing') + ': ' + entry.id }));
      var url = safeUrl(src.url);
      var title = url
        ? h('a', { href: url, target: '_blank', rel: 'noopener noreferrer', title: t('openSource'), class: 'ref-link' }, src.title, ' ', extIcon())
        : h('span', { class: 'ref-title', text: src.title });
      return h('li', { id: 'ref-' + entry.n, value: entry.n },
        title, h('span', { class: 'ref-meta', text: ' · ' + src.publisher + ' · ' + src.date + locs }),
        src.type ? h('span', { class: 'chip stype', text: t('src.' + src.type) }) : null);
    }));
  };

  /** Small "open in new tab" icon (box with an arrow), built as SVG so it scales with the text. */
  function extIcon() {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    var p = document.createElementNS(NS, 'path');
    p.setAttribute('d', 'M9 2.5h4.5V7M13.5 2.5 7.5 8.5M11.5 9.5v3.25a.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75v-7.5a.75.75 0 0 1 .75-.75H6.5');
    p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', '1.6');
    p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(p);
    return svg;
  }
  function extLink(url, label, tip) {
    return h('a', { class: 'ext', href: url, target: '_blank', rel: 'noopener noreferrer', title: tip, 'aria-label': label }, extIcon());
  }

  /* ---------- legend ---------- */
  function legend(compact) {
    var NS = 'http://www.w3.org/2000/svg';
    function sw(cat) {
      var s = document.createElementNS(NS, 'svg');
      s.setAttribute('width', '30'); s.setAttribute('height', '18'); s.setAttribute('viewBox', '0 0 30 18'); s.setAttribute('aria-hidden', 'true');
      var r = document.createElementNS(NS, 'rect');
      r.setAttribute('x', '0.6'); r.setAttribute('y', '0.6'); r.setAttribute('width', '28.8'); r.setAttribute('height', '16.8');
      r.setAttribute('class', 'lg-sw lg-' + cat);
      s.appendChild(r);
      return s;
    }
    function line(kind) {
      var s = document.createElementNS(NS, 'svg');
      s.setAttribute('width', '34'); s.setAttribute('height', '12'); s.setAttribute('viewBox', '0 0 34 12'); s.setAttribute('aria-hidden', 'true');
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M33 6 H8'); p.setAttribute('class', 'edge k-' + kind);
      p.setAttribute('marker-end', kind === 'control' ? 'url(#arrowRed)' : 'url(#arrow)');
      s.appendChild(p);
      return s;
    }
    var cats = ['apt', 'it', 'mixed', 'front', 'university', 'finance', 'foreign'];
    var kinds = ['control', 'confirmed', 'inferred'];
    var grid = h('div', { class: 'lg-grid' },
      h('ul', { class: 'lg-col' }, cats.map(function (c) { return h('li', null, sw(c), h('span', { text: t('cat.' + c) })); })),
      h('ul', { class: 'lg-col' }, kinds.map(function (k) { return h('li', null, line(k), h('span', { text: t('edge.' + k) })); }).concat([
        h('li', null, sw('disputed'), h('span', { text: t('legendDisputed') }))
      ])));
    if (compact) return grid;
    return h('div', { class: 'legend-full' }, grid,
      h('h4', { text: t('confidenceLevels') }),
      h('ul', { class: 'conf-help' }, ['confirmed', 'reported', 'disputed', 'inferred'].map(function (c) {
        return h('li', null, confChip(c, null, true), ' ', t('confHelp.' + c));
      })));
  }
  function decorateLegendSwatches(root) {
    // disputed demo swatch
    root.querySelectorAll('rect.lg-disputed').forEach(function (r) {
      r.setAttribute('class', 'lg-sw lg-organ');
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', '24'); c.setAttribute('cy', '5.5'); c.setAttribute('r', '3.6'); c.setAttribute('class', 'badge-disputed');
      r.parentNode.appendChild(c);
    });
  }

  /* ---------- diff between eras ---------- */
  function layoutParents(era, extras) {
    var vis = {};
    visibleNodes(era, extras).forEach(function (n) { vis[n.id] = n; });
    var par = {};
    Object.keys(vis).forEach(function (id) { par[id] = []; });
    (era.edges || []).forEach(function (e) {
      if (e.kind === 'control' || !vis[e.from] || !vis[e.to]) return;
      var p = e.layoutReverse ? e.to : e.from, c = e.layoutReverse ? e.from : e.to;
      if (par[c].indexOf(p) < 0) par[c].push(p);
    });
    return { vis: vis, par: par };
  }
  function displayLabel(era, id, lang) {
    var n = eraNode(era, id), e = DPRK.entity(id);
    var l = (n && n.label) || (e && e.names) || { zh: id, en: id };
    return String(l[lang] || l.zh || l.en || id);
  }
  /**
   * Core of a label for rename detection: the newest name after any "→", with parenthetical notes
   * (founding year, former name, "Lab 110"…) removed. "人民武力省→國防省（2020）" → "國防省".
   */
  function coreName(s) {
    s = String(s || '');
    var parts = s.split(/\s*(?:→|->)\s*/);
    s = parts[parts.length - 1];
    var prev;
    do { prev = s; s = s.replace(/\s*[（(][^（）()]*[）)]\s*/g, ' '); } while (s !== prev);
    return s.replace(/\s+/g, ' ').trim().toLowerCase();
  }
  /** True when two labels name the same thing (identical core, or one label already contains the other's name). */
  function sameName(a, b) {
    var ca = coreName(a), cb = coreName(b), la = String(a).toLowerCase(), lb = String(b).toLowerCase();
    if (!ca || !cb) return la === lb;
    return ca === cb || la.indexOf(cb) >= 0 || lb.indexOf(ca) >= 0;
  }
  function diff(prev, cur, extras) {
    var A = layoutParents(prev, extras), B = layoutParents(cur, extras);
    var out = { added: [], removed: [], reparented: [], relabelled: [] };
    Object.keys(B.vis).forEach(function (id) { if (!A.vis[id]) out.added.push(id); });
    Object.keys(A.vis).forEach(function (id) { if (!B.vis[id]) out.removed.push(id); });
    Object.keys(B.vis).forEach(function (id) {
      if (!A.vis[id]) return;
      var a = A.par[id].slice().sort().join(','), b = B.par[id].slice().sort().join(',');
      if (a !== b && (A.par[id].length || B.par[id].length)) out.reparented.push({ id: id, from: A.par[id], to: B.par[id] });
      var lang = I.lang();
      if (!sameName(displayLabel(prev, id, lang), displayLabel(cur, id, lang))) out.relabelled.push({ id: id });
    });
    return out;
  }

  /* ---------- entity view ---------- */
  function renderEntity(state, era, id) {
    var ent = DPRK.entity(id);
    var wrap = h('div', { class: 'p-entity' });
    if (!ent) {
      wrap.appendChild(h('p', { class: 'muted', text: id }));
      return wrap;
    }
    var refs = new RefBook();
    // reserve reference numbers in reading order
    refs.addAll(ent.sources);
    var node = eraNode(era, id);

    // header
    var presence = DPRK.erasSorted().map(function (er) {
      var n = eraNode(er, id), active = er.id === state.era;
      return h('button', {
        type: 'button', class: 'chip era-chip' + (active ? ' active' : '') + (n ? '' : ' off'),
        disabled: n ? null : true, 'aria-pressed': active ? 'true' : 'false',
        title: pick(er.label) + ' (' + er.dateRange.from + '–' + er.dateRange.to + ')' + (n ? '' : ' — ' + t('notInThisEra')),
        onclick: function () { if (n && !active) opts.onSelectInEra(id, er.id); }
      }, pick(er.label));
    });
    var head = h('header', { class: 'p-head' },
      h('div', { class: 'p-head-nav' },
        h('button', { type: 'button', class: 'back', 'aria-label': t('backToEraAria'), onclick: function () { opts.onSelect(null); } }, t('backToEra')),
        // plain link to the unit's static page (crawlable, shareable); same tab, like any page link
        h('a', { class: 'p-permalink', href: unitPageUrl(id, I.lang()), title: t('unitPageHelp') }, t('unitPage'))),
      // Chinese UI: Chinese title, English subtitle, Korean below. English UI: English title, Korean subtitle.
      I.lang() === 'en'
        ? h('h2', { class: 'p-name-main', lang: 'en', text: ent.names.en })
        : h('h2', { class: 'p-name-main', lang: 'zh-Hant', text: ent.names.zh }),
      I.lang() === 'en'
        ? (ent.names.ko ? h('div', { class: 'p-name-sub', lang: 'ko', text: ent.names.ko }) : null)
        : h('div', { class: 'p-name-sub', lang: 'en', text: ent.names.en }),
      (I.lang() !== 'en' && ent.names.ko) ? h('div', { class: 'p-name-ko', lang: 'ko', text: ent.names.ko }) : null,
      h('div', { class: 'p-badges' }, catBadge(catOf(id, era)),
        !node ? h('span', { class: 'chip muted', text: t('notInThisEra') })
          : (confChip(node.confidence) ? h('span', { class: 'conf-wrap' }, h('span', { class: 'muted small', text: t('eraNodeConfidence') + ' ' }), confChip(node.confidence)) : null)),
      h('div', { class: 'p-eras' }, h('span', { class: 'muted small', title: t('inErasHelp'), text: t('inEras') + ' ' }), presence)
    );
    wrap.appendChild(head);

    // aliases + short + founded
    var al = [];
    if (ent.short) [ent.short.zh, ent.short.en].forEach(function (s) { if (s && s !== ent.names.zh && s !== ent.names.en && al.indexOf(s) < 0) al.push(s); });
    (ent.aliases || []).forEach(function (a) { if (al.indexOf(a) < 0) al.push(a); });
    // English UI: drop aliases written in Chinese characters (Korean and Latin ones stay)
    if (I.lang() === 'en') al = al.filter(function (a) { return !/[一-鿿]/.test(a); });
    var facts = [];
    if (ent.founded) facts.push(h('span', { class: 'fact' }, h('b', { text: t('founded') + ' ' }), ent.founded));
    if (ent.dissolved) facts.push(h('span', { class: 'fact' }, h('b', { text: t('dissolved') + ' ' }), ent.dissolved));
    if (al.length || facts.length) {
      wrap.appendChild(section('aliases', t('aliases'), h('div', null,
        al.length ? h('ul', { class: 'alias-list' }, al.map(function (a) { return h('li', { class: 'chip alias', text: a }); })) : null,
        facts.length ? h('div', { class: 'facts' }, facts) : null)));
    }

    // this era
    var eraBox = h('div', { class: 'era-box' });
    if (!node) {
      eraBox.appendChild(h('p', { class: 'muted', text: t('notInThisEra') + ' (' + pick(era.label) + ')' }));
    } else {
      if (node.label) eraBox.appendChild(h('p', null, h('span', { class: 'muted', text: t('shownAs') + t('sepColon') }), h('b', { text: node.label.zh + ' / ' + node.label.en })));
      if (node.group != null && node.group !== '') {
        var bd = blockDef(era, node.group);
        eraBox.appendChild(h('div', { class: 'block-line' },
          h('p', { class: 'block-name' }, h('span', { class: 'muted', text: t('blockOf') + t('sepColon') }), h('b', { text: pick(bd.label) || node.group })),
          h('p', { class: 'block-note', text: bd.note ? pick(bd.note) : t('blockNoParent') })));
      }
      if (node.note) {
        eraBox.appendChild(h('div', { class: 'era-note conf-' + (node.confidence || 'none') },
          confChip(node.confidence), ' ', h('span', { class: 'p-note', text: pick(node.note) }), refs.cite(node.sources)));
      } else if (node.sources && node.sources.length) {
        refs.addAll(node.sources);
        if (confChip(node.confidence)) eraBox.appendChild(h('p', { class: 'small' }, confChip(node.confidence)));
      }
      var ups = [], downs = [];
      (era.edges || []).forEach(function (e) {
        var p = e.layoutReverse ? e.to : e.from, c = e.layoutReverse ? e.from : e.to;
        if (e.kind === 'control') { p = e.from; c = e.to; }
        if (c === id) ups.push({ other: p, e: e });
        else if (p === id) downs.push({ other: c, e: e });
      });
      function relRow(r) {
        var e = r.e;
        return h('li', { class: 'rel-row' + (e.confidence ? ' conf-' + e.confidence : '') },
          entityLink(r.other, era), ' ', e.kind === 'confirmed' ? null : edgeChip(e.kind), e.confidence ? confChip(e.confidence) : null,
          e.layoutReverse ? h('span', { class: 'muted small', text: ' (' + nameOf(e.from, era) + ' → ' + nameOf(e.to, era) + ')' }) : null,
          e.note ? h('div', { class: 'rel-note', text: pick(e.note) }) : null,
          refs.cite(e.sources));
      }
      if (ups.length) eraBox.appendChild(h('div', { class: 'rel' }, h('h4', { text: t('parents') }), h('ul', null, ups.map(relRow))));
      if (downs.length) eraBox.appendChild(h('div', { class: 'rel' }, h('h4', { text: t('children') }), h('ul', null, downs.map(relRow))));
    }
    wrap.appendChild(section('era', t('thisEra') + ' · ' + pick(era.label), eraBox));

    // description
    // an intel item of kind 'single-source' is a status line under the description, not an entry in the intel list
    var singleSource = (ent.intel || []).filter(function (x) { return x.kind === 'single-source'; })[0];
    wrap.appendChild(section('desc', t('description'), h('div', { class: 'p-desc' }, paragraphs(pick(ent.descriptions)), refs.cite(ent.sources),
      singleSource ? h('p', { class: 'hint single-source' }, pick(singleSource.summary), refs.links(singleSource.sources)) : null)));

    // sanctions
    if (ent.sanctions && ent.sanctions.length) {
      wrap.appendChild(section('sanctions', t('sanctions'), h('div', { class: 'table-wrap' }, h('table', { class: 'sanctions' },
        h('thead', null, h('tr', null, ['sanctionList', 'sanctionRef', 'sanctionDate', 'sanctionBasis'].map(function (k) { return h('th', { scope: 'col', text: t(k) }); }))),
        h('tbody', null, ent.sanctions.map(function (s) {
          return h('tr', null, h('td', { text: s.list || '' }), h('td', { text: s.ref || '' }), h('td', { text: s.date || '' }), h('td', { text: s.basis || '' }));
        }))))));
    }

    // who and where it targets
    if (ent.targets && ent.targets.length) {
      var tg = h('div', { class: 'targets' });
      ['sector', 'region'].forEach(function (kind) {
        var items = ent.targets.filter(function (x) { return x.kind === kind; });
        if (!items.length) return;
        refs.addAll([].concat.apply([], items.map(function (x) { return x.sources || []; })));
        tg.appendChild(h('div', { class: 'target-row' }, h('span', { class: 'muted small', text: t('targetKind.' + kind) + t('sepColon') }),
          items.map(function (x) { return h('span', { class: 'chip', text: pick(x.name) }); })));
      });
      wrap.appendChild(section('targets', t('targets'), tg));
    }

    // notable operations
    if (ent.incidents && ent.incidents.length) {
      var inc = ent.incidents.slice().sort(byDate);
      wrap.appendChild(section('incidents', t('incidents'), h('ul', { class: 'items' }, inc.map(function (x) {
        return h('li', { class: 'item incident-item' },
          h('div', { class: 'item-head' }, h('span', { class: 'item-date', text: x.date || '' }),
            h('span', { class: 'item-title', text: pick(x.name) }),
            x.loss ? h('span', { class: 'chip loss', text: pick(x.loss) }) : null,
            x.confidence ? confChip(x.confidence) : null, refs.links(x.sources)),
          h('div', { class: 'item-body', text: pick(x.summary) }));
      }))));
    }

    // legal
    if (ent.legal && ent.legal.length) {
      var legal = ent.legal.slice().sort(byDate);
      wrap.appendChild(section('legal', t('legal'), h('ul', { class: 'items' }, legal.map(function (l) {
        return h('li', { class: 'item legal-item' },
          h('div', { class: 'item-head' }, h('span', { class: 'chip lk lk-' + l.kind, text: t('legal.' + l.kind) }),
            h('span', { class: 'item-date', text: l.date || '' }), l.jurisdiction ? h('span', { class: 'chip juris', text: l.jurisdiction }) : null),
          h('div', { class: 'item-title' }, l.title || '', refs.links(l.sources)),
          l.summary ? h('div', { class: 'item-body', text: pick(l.summary) }) : null);
      }))));
    }

    // ttps
    if (ent.ttps && ent.ttps.length) {
      wrap.appendChild(section('ttps', t('ttps'), h('ul', { class: 'items' }, ent.ttps.map(function (x) {
        var idEl = null;
        if (x.id && /^T\d{4}(\.\d{3})?$/.test(x.id)) {
          var parts = x.id.split('.');
          var url = 'https://attack.mitre.org/techniques/' + parts[0] + '/' + (parts[1] ? parts[1] + '/' : '');
          idEl = h('a', { class: 'chip mitre', href: url, target: '_blank', rel: 'noopener noreferrer', title: 'MITRE ATT&CK ' + x.id, text: x.id });
        } else if (x.id) idEl = h('span', { class: 'chip mitre', text: x.id });
        return h('li', { class: 'item ttp-item' },
          h('div', { class: 'item-head' }, idEl, h('span', { class: 'item-title', text: pick(x.name) })),
          x.note ? h('div', { class: 'item-body', text: pick(x.note) }) : null,
          refs.cite(x.sources));
      })), h('span', { class: 'muted small', text: ' · ' + t('ttpsHelp') })));
    }

    // threat-intel profiles (ATT&CK / Malpedia / ETDA / MISP)
    if (ent.profiles && ent.profiles.length) {
      wrap.appendChild(section('profiles', t('profiles'), h('ul', { class: 'items' }, ent.profiles.map(function (p) {
        var ok = /^https?:\/\//.test(String(p.url || ''));
        var head = h('div', { class: 'item-head' },
          h('span', { class: 'chip prof prof-' + p.kind, text: t('profileKind.' + p.kind) }),
          ok ? h('a', { class: 'item-title', href: p.url, target: '_blank', rel: 'noopener noreferrer', text: (p.name || p.id) + ' (' + p.id + ')' })
             : h('span', { class: 'item-title', text: (p.name || p.id) + ' (' + p.id + ')' }));
        return h('li', { class: 'item prof-item' }, head,
          p.note ? h('div', { class: 'item-body' }, pick(p.note), p.see ? [' ', entityLink(p.see, era)] : null) : null);
      })), h('span', { class: 'muted small', text: ' · ' + t('profilesHelp') })));
    }

    // malware families and tools
    if (ent.malware && ent.malware.length) {
      wrap.appendChild(section('malware', t('malware'), h('ul', { class: 'items' }, ent.malware.map(function (m) {
        var links = [];
        if (m.malpedia) links.push(h('a', { class: 'chip mitre', href: 'https://malpedia.caad.fkie.fraunhofer.de/details/' + encodeURIComponent(m.malpedia), target: '_blank', rel: 'noopener noreferrer', title: 'Malpedia ' + m.malpedia, text: 'Malpedia' }));
        if (m.mitre && /^S\d{4}$/.test(m.mitre)) links.push(h('a', { class: 'chip mitre', href: 'https://attack.mitre.org/software/' + m.mitre + '/', target: '_blank', rel: 'noopener noreferrer', title: 'MITRE ATT&CK ' + m.mitre, text: 'ATT&CK ' + m.mitre }));
        var head = h('div', { class: 'item-head' },
          h('span', { class: 'item-title', text: m.name }),
          m.kind ? h('span', { class: 'chip juris', text: t('malwareKind.' + m.kind) }) : null);
        links.forEach(function (l) { head.appendChild(l); });
        return h('li', { class: 'item malware-item' }, head,
          (m.aliases && m.aliases.length) ? h('div', { class: 'muted small', text: t('aliases') + t('sepColon') + m.aliases.join(t('sepList')) }) : null,
          m.note ? h('div', { class: 'item-body' }, pick(m.note), refs.links(m.sources)) : refs.links(m.sources));
      }))));
    }

    // intel
    var intel = (ent.intel || []).filter(function (x) { return x.kind !== 'single-source'; }).sort(byDate);
    if (intel.length) {
      wrap.appendChild(section('intel', t('intel'), h('ul', { class: 'items' }, intel.map(function (x) {
        return h('li', { class: 'item intel-item' },
          x.date ? h('span', { class: 'item-date', text: x.date }) : null, ' ',
          h('span', { class: 'item-body' }, pick(x.summary), x.see ? [' ', entityLink(x.see, era)] : null), refs.links(x.sources));
      }))));
    }

    // where it operates
    if (ent.locations && ent.locations.length) {
      wrap.appendChild(section('locations', t('locations'), h('ul', { class: 'items' }, ent.locations.map(function (x) {
        return h('li', { class: 'item loc-item' },
          h('div', { class: 'item-head' }, h('span', { class: 'item-title', text: pick(x.place) })),
          x.note ? h('div', { class: 'item-body', text: pick(x.note) }) : null,
          refs.cite(x.sources));
      }))));
    }

    // publicly sanctioned / indicted people linked to the unit
    if (ent.people && ent.people.length) {
      wrap.appendChild(section('people', t('people'), h('ul', { class: 'items' }, ent.people.map(function (x) {
        return h('li', { class: 'item person-item' },
          h('div', { class: 'item-head' }, h('span', { class: 'item-title', text: x.name }),
            h('span', { class: 'chip lk lk-' + (x.status === 'official' ? 'advisory' : (x.status === 'sanctioned' ? 'sanction' : 'indictment')), text: t('personStatus.' + x.status) })),
          h('div', { class: 'item-body' }, pick(x.role), refs.links(x.sources)));
      })), h('span', { class: 'muted small', text: ' · ' + t('peopleHelp') })));
    }

    // timeline
    if (ent.timeline && ent.timeline.length) {
      wrap.appendChild(section('timeline', t('timeline'), h('ol', { class: 'timeline' }, ent.timeline.map(function (ev) {
        return h('li', { class: 'tl-item' + (ev.confidence ? ' conf-' + ev.confidence : '') },
          h('span', { class: 'tl-date', text: ev.date || '' }),
          h('div', { class: 'tl-body' }, h('span', { text: pick(ev) }), ' ', ev.confidence ? confChip(ev.confidence) : null, refs.links(ev.sources)));
      }))));
    }

    // related
    var rel = (ent.related || []).filter(function (r) { return DPRK.entity(r); });
    if (rel.length) {
      wrap.appendChild(section('related', t('related'), h('div', { class: 'related-list' }, rel.map(function (r) { return entityLink(r, era); }))));
    }

    // references (all refs used anywhere above + entity-level)
    var refSec = section('refs', t('references'), refs.render());
    // spec order: … timeline → references → related, so insert refs before the related section
    if (rel.length) wrap.insertBefore(refSec, wrap.lastChild); else wrap.appendChild(refSec);

    // one key section stays open: operations for hacking units, sanctions or legal actions for the rest
    var cat = catOf(id, era);
    var keyOrder = (cat === 'apt' || cat === 'mixed') ? ['incidents', 'legal', 'ttps', 'intel', 'timeline']
      : ['sanctions', 'legal', 'incidents', 'intel', 'timeline'];
    // ...but only a short one: a 28-item list left open defeats the folding
    var openId = keyOrder.filter(function (k) {
      var s = wrap.querySelector(':scope > .p-' + k);
      return s && s.querySelectorAll('li, tbody tr').length <= 10;
    })[0];
    foldSections(wrap, openId);

    fixEdgeChipSvg(wrap);
    return wrap;
  }

  /* ---------- era overview ---------- */
  function renderOverview(state, era) {
    var eras = DPRK.erasSorted();
    var idx = eras.indexOf(era);
    var prev = idx > 0 ? eras[idx - 1] : null;
    var refs = new RefBook();
    var vis = visibleNodes(era, state.extras);
    var visIds = {};
    vis.forEach(function (n) { visIds[n.id] = true; });
    var nEdges = (era.edges || []).filter(function (e) { return visIds[e.from] && visIds[e.to]; }).length;

    var wrap = h('div', { class: 'p-overview' });
    wrap.appendChild(h('header', { class: 'p-head' },
      h('div', { class: 'muted small', text: t('eraOverview') }),
      h('h2', { class: 'p-era-title', text: pick(era.label) }),
      h('div', { class: 'p-era-range', text: t('dateRange') + ' ' + era.dateRange.from + ' – ' + era.dateRange.to }),
      h('div', { class: 'p-counts' }, t('counts', { n: vis.length, m: nEdges })),
      h('p', { class: 'hint', text: t('clickHint') })));
    wrap.appendChild(section('summary', t('summary'), h('div', { class: 'p-desc' }, paragraphs(pick(era.summary)))));

    // independent blocks (era.groups)
    var blocks = eraBlocks(era, state.extras);
    if (blocks.length) {
      wrap.appendChild(section('blocks', t('blocks'), h('div', null,
        h('p', { class: 'muted small', text: t('blocksHelp') }),
        blocks.map(function (b) {
          return h('div', { class: 'block-item', 'data-group': b.def.id },
            h('h4', { text: pick(b.def.label) || b.def.id }),
            b.def.note ? h('p', { class: 'block-note', text: pick(b.def.note) }) : null,
            h('div', { class: 'block-members' }, b.ids.map(function (id) { return entityLink(id, era); })));
        }))));
    }

    // changes
    var ch = h('div', { class: 'changes' });
    if (!prev) ch.appendChild(h('p', { class: 'muted', text: t('changesFirst') }));
    else {
      var authored = era.changesFromPrevious || [];
      if (authored.length) {
        ch.appendChild(h('h4', { text: t('changesAuthored') }));
        ch.appendChild(h('ul', { class: 'items' }, authored.map(function (c) {
          return h('li', { class: 'item change-item' + (c.confidence ? ' conf-' + c.confidence : '') },
            h('div', { class: 'item-body', text: pick(c) }),
            h('div', { class: 'change-meta' }, c.confidence ? confChip(c.confidence) : null,
              (c.entities || []).filter(function (x) { return DPRK.entity(x); }).map(function (x) {
                var inCur = !!eraNode(era, x);
                return entityLink(x, era, function (id) { if (inCur) opts.onSelect(id); else if (eraNode(prev, id)) opts.onSelectInEra(id, prev.id); else opts.onSelect(id); });
              }),
              refs.cite(c.sources)));
        })));
      }
      var d = diff(prev, era, state.extras);
      ch.appendChild(h('h4', { text: t('changesAuto', { prev: pick(prev.label), cur: pick(era.label) }) }));
      if (!d.added.length && !d.removed.length && !d.reparented.length && !d.relabelled.length) {
        ch.appendChild(h('p', { class: 'muted', text: t('noAutoChanges') }));
      } else {
        var dl = h('dl', { class: 'autodiff' });
        if (d.added.length) {
          dl.appendChild(h('dt', { class: 'd-added' }, '+ ' + t('added') + ' (' + d.added.length + ')'));
          dl.appendChild(h('dd', null, d.added.map(function (x) { return entityLink(x, era); })));
        }
        if (d.removed.length) {
          dl.appendChild(h('dt', { class: 'd-removed' }, '− ' + t('removed') + ' (' + d.removed.length + ')'));
          dl.appendChild(h('dd', null, d.removed.map(function (x) {
            return entityLink(x, prev, function (id) { opts.onSelectInEra(id, prev.id); });
          })));
        }
        if (d.reparented.length) {
          dl.appendChild(h('dt', { class: 'd-moved' }, '↷ ' + t('reparented') + ' (' + d.reparented.length + ')'));
          dl.appendChild(h('dd', null, h('ul', { class: 'moved' }, d.reparented.map(function (r) {
            return h('li', null, entityLink(r.id, era), ': ',
              h('span', { class: 'muted', text: (r.from.map(function (p) { return nameOf(p, prev); }).join(t('sepList')) || '—') + ' → ' +
                (r.to.map(function (p) { return nameOf(p, era); }).join(t('sepList')) || '—') }));
          }))));
        }
        if (d.relabelled.length) {
          dl.appendChild(h('dt', { class: 'd-relabel' }, '✎ ' + t('relabelled') + ' (' + d.relabelled.length + ')'));
          dl.appendChild(h('dd', null, h('ul', { class: 'moved' }, d.relabelled.map(function (r) {
            return h('li', null, h('span', { class: 'muted', text: nameOf(r.id, prev) + ' → ' }), entityLink(r.id, era));
          }))));
        }
        ch.appendChild(dl);
      }
    }
    wrap.appendChild(section('changes', t('changes'), ch));

    if (era.caveats && era.caveats.length) {
      wrap.appendChild(section('caveats', t('caveats'), h('ul', { class: 'caveats' }, era.caveats.map(function (c) { return h('li', { text: pick(c) }); }))));
    }
    var lg = legend(false);
    decorateLegendSwatches(lg);
    wrap.appendChild(section('legend', t('legend'), lg));
    if (refs.list.length) wrap.appendChild(section('refs', t('references'), refs.render()));
    foldSections(wrap, null);
    fixEdgeChipSvg(wrap);
    return wrap;
  }

  /* ---------- home view (introduction) ---------- */
  // The introduction is static HTML in index.html (<article id="intro">), so it is readable without
  // JavaScript and by crawlers. The home view moves that same node into the panel; while other views
  // are shown it is detached and kept here, ready to be re-attached. Never copy its text into i18n.js.
  var introEl = null;
  function introNode() {
    if (!introEl) introEl = document.getElementById('intro');
    return introEl;
  }
  function renderHome() {
    return h('div', { class: 'p-home' }, introNode());
  }
  /** First h2 of the intro block shown for the current UI language (CSS hides the other block). */
  function homeHeading() {
    var intro = introNode();
    if (!intro) return null;
    var want = I.lang() === 'en' ? 'en' : 'zh-Hant';
    for (var i = 0; i < intro.children.length; i++) {
      if (intro.children[i].getAttribute('lang') === want) return intro.children[i].querySelector('h2');
    }
    return intro.querySelector('h2');
  }

  /**
   * After a search pick that matched an operation or a malware family: open that folded section of the
   * unit panel, scroll it into view and mark the matching item. Returns true when the item was found.
   */
  function revealHit(reason) {
    if (!reason || !reason.item || (reason.kind !== 'op' && reason.kind !== 'malware' && reason.kind !== 'tool')) return false;
    var body = opts.el.querySelector('.panel-body');
    var sec = body && body.querySelector('.p-' + (reason.kind === 'op' ? 'incidents' : 'malware'));
    if (!sec) return false;
    var want = reason.kind === 'op' ? pick(reason.item) : String(reason.item);
    var li = null;
    sec.querySelectorAll('li.item').forEach(function (x) {
      var tt = x.querySelector('.item-title');
      if (!li && tt && tt.textContent === want) li = x;
    });
    var det = sec.querySelector('details.p-fold');
    // opening it here is not the reader's choice: keep it out of the remembered fold state
    if (det && !det.open) { det.dataset.initial = '1'; det.open = true; }
    var target = li || sec;
    body.scrollTop += target.getBoundingClientRect().top - body.getBoundingClientRect().top - 12;
    if (li) {
      li.classList.add('search-hit');
      setTimeout(function () { li.classList.remove('search-hit'); }, 2600);
    }
    return !!li;
  }

  /* ---------- public render ---------- */
  function render(state) {
    var el = opts.el;
    var era = DPRK.era(state.era);
    var body = el.querySelector('.panel-body');
    var scrollTop = 0;
    var home = !!(state.home && !state.sel && era && introNode());
    var key = state.era + '|' + (state.sel || '') + '|' + state.extras + (home ? '|home' : '');
    var keepScroll = body && body.getAttribute('data-for') === key;
    if (keepScroll) scrollTop = body.scrollTop;
    // focus inside the old body means the change came from a control in the panel:
    // move focus to the new heading so keyboard / screen-reader users are not dropped to <body>
    var hadFocus = !!(body && document.activeElement && body.contains(document.activeElement));
    var nb = h('div', { id: 'panelBody', class: 'panel-body', 'data-for': key });
    if (body && body.inert) nb.inert = true;
    if (!era) nb.appendChild(h('p', { class: 'muted', text: t('noEras') }));
    else if (state.sel && DPRK.entity(state.sel)) nb.appendChild(renderEntity(state, era, state.sel));
    else if (home) nb.appendChild(renderHome());
    else nb.appendChild(renderOverview(state, era));
    var heading = home ? homeHeading() : nb.querySelector('h2');
    if (heading) heading.setAttribute('tabindex', '-1');
    if (body) el.replaceChild(nb, body); else el.appendChild(nb);
    nb.scrollTop = keepScroll ? scrollTop : 0;
    if (hadFocus && heading) heading.focus({ preventScroll: keepScroll });
  }

  /* ---------- search ---------- */
  function norm(s) {
    s = String(s == null ? '' : s);
    try { s = s.normalize('NFKC'); } catch (e) { /* old browsers */ }
    return s.toLowerCase().replace(/[\s.\-_·・()（）［］\[\]'"’,，、/／]+/g, '');
  }
  /**
   * Search index, built once per language (catalog = null forces a rebuild). Per unit:
   *   names   – shown names, short names, aliases, era labels, the id  (tier 0: always ranked first)
   *   things  – notable operations (zh + en name) and malware / tools (name + aliases)  (tier 1)
   * Each key: { n: normalised text, raw, kind: 'name'|'alias'|'op'|'malware'|'tool', shown?, date?, label? }.
   * Units in the current era get a small bonus; the reason line says what matched when it is not a shown name.
   */
  var catalog = null;
  function buildCatalog() {
    var en = I.lang() === 'en';
    catalog = Object.keys(DPRK.entities).map(function (id) {
      var e = DPRK.entities[id];
      var names = [], things = [];
      function nm(raw, kind, shown) { if (raw) names.push({ n: norm(raw), raw: String(raw), kind: kind, shown: !!shown }); }
      // the result row shows names.zh + names.en (Chinese UI) or names.en + names.ko (English UI)
      nm(e.names.zh, 'alias', !en); nm(e.names.en, 'alias', true); nm(e.names.ko, 'alias', en);
      if (e.short) { nm(e.short.zh, 'alias'); nm(e.short.en, 'alias'); }
      (e.aliases || []).forEach(function (a) { nm(a, 'alias'); });
      DPRK.erasSorted().forEach(function (er) {
        var n = eraNode(er, id);
        if (n && n.label) { nm(n.label.zh, 'alias'); nm(n.label.en, 'alias'); }
      });
      nm(id, 'alias');
      (e.incidents || []).forEach(function (x) {
        if (!x || !x.name) return;
        var year = x.date ? String(x.date).slice(0, 4) : '';
        // the UI language first, so a match in both languages is shown in the reader's language
        [en ? x.name.en : x.name.zh, en ? x.name.zh : x.name.en].forEach(function (raw) {
          if (raw) things.push({ n: norm(raw), raw: String(raw), kind: 'op', year: year, item: x.name });
        });
      });
      (e.malware || []).forEach(function (m) {
        if (!m || !m.name) return;
        var kind = m.kind === 'tool' ? 'tool' : 'malware';
        things.push({ n: norm(m.name), raw: String(m.name), kind: kind, item: m.name });
        (m.aliases || []).forEach(function (a) { if (a) things.push({ n: norm(a), raw: String(a), kind: kind, of: String(m.name), item: m.name }); });
      });
      return { id: id, names: names.filter(function (k) { return k.n; }), things: things.filter(function (k) { return k.n; }) };
    });
  }
  /** 0 exact, 1 prefix, 2 substring, Infinity no match. */
  function rank(k, nq) {
    if (k === nq) return 0;
    var i = k.indexOf(nq);
    return i === 0 ? 1 : i > 0 ? 2 : Infinity;
  }
  /** Best-matching key of a list (first one wins ties, so the list order is the preference order). */
  function bestKey(keys, nq) {
    var best = null, bs = Infinity;
    keys.forEach(function (k) { var s = rank(k.n, nq); if (s < bs) { bs = s; best = k; } });
    return best ? { key: best, score: bs } : null;
  }
  /**
   * → [{ id, reason }] (at most 14). reason = null when the query is in a name the result row shows;
   * otherwise { kind, label, text, q, year?, of? } (label = translated kind, text = the matched string).
   */
  function search(q) {
    if (!catalog) buildCatalog();
    var nq = norm(q);
    if (!nq) return [];
    var cur = opts && opts.getState ? opts.getState() : {};
    var curEra = DPRK.era(cur.era);
    var res = [];
    catalog.forEach(function (c) {
      var bonus = eraNode(curEra, c.id) ? 0 : 0.5;
      var nb = bestKey(c.names, nq);
      if (nb) {
        var shownHit = c.names.some(function (k) { return k.shown && k.n.indexOf(nq) >= 0; });
        res.push({ id: c.id, score: nb.score + bonus, reason: shownHit ? null : why(nb.key, q) });
        return;
      }
      var tb = bestKey(c.things, nq);
      if (tb) res.push({ id: c.id, score: 10 + tb.score + bonus, reason: why(tb.key, q) });
    });
    res.sort(function (a, b) { return a.score - b.score || (a.id < b.id ? -1 : 1); });
    return res.slice(0, 14).map(function (r) { return { id: r.id, reason: r.reason }; });
  }
  function why(k, q) {
    return { kind: k.kind, label: t('searchWhy.' + k.kind), text: k.raw, q: q, year: k.year || '', of: k.of || '', item: k.item || null };
  }
  /** [start, end) of the normalised query inside raw text (norm() drops spaces and punctuation), or null. */
  function matchRange(raw, q) {
    var nq = norm(q);
    if (!nq) return null;
    var flat = '', map = [];
    for (var i = 0; i < raw.length; i++) {
      var c = norm(raw[i]);
      for (var j = 0; j < c.length; j++) { flat += c[j]; map.push(i); }
    }
    var at = flat.indexOf(nq);
    if (at < 0) return null;
    return [map[at], map[at + nq.length - 1] + 1];
  }
  /** "Operation: Bybit theft (2025)" with the matched part in <mark>. */
  function reasonLine(r) {
    var line = h('span', { class: 'sr-why' }, h('span', { class: 'sr-why-kind', text: r.label + t('sepColon') }));
    var mr = matchRange(r.text, r.q);
    if (mr) line.appendChild(h('span', null, r.text.slice(0, mr[0]), h('mark', { text: r.text.slice(mr[0], mr[1]) }), r.text.slice(mr[1])));
    else line.appendChild(document.createTextNode(r.text));
    var tail = r.of || r.year;
    if (tail) line.appendChild(document.createTextNode(I.lang() === 'en' ? ' (' + tail + ')' : '（' + tail + '）'));
    return line;
  }

  function initSearch(input, list, onPick) {
    var composing = false, active = -1, results = [];
    function close() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; input.removeAttribute('aria-activedescendant'); }
    function paint() {
      while (list.firstChild) list.removeChild(list.firstChild);
      var q = input.value.trim();
      if (!q) { close(); return; }
      results = search(q);
      var cur = opts.getState ? opts.getState() : {};
      if (!results.length) {
        list.appendChild(h('li', { class: 'sr-empty', role: 'option', 'aria-disabled': 'true', text: t('searchNone') }));
      }
      results.forEach(function (r, i) {
        var id = r.id, e = DPRK.entity(id);
        var erasIn = DPRK.erasSorted().filter(function (er) { return eraNode(er, id); });
        var li = h('li', { id: 'sr-' + i, role: 'option', class: 'sr-item' + (i === active ? ' active' : ''), 'aria-selected': i === active ? 'true' : 'false',
          onmousedown: function (ev) { ev.preventDefault(); },
          onclick: function () { pickIt(i); } },
          h('span', { class: 'swatch sw-' + e.category, 'aria-hidden': 'true' }),
          h('span', { class: 'sr-names' }, h('span', { class: 'sr-zh', text: I.lang() === 'en' ? e.names.en : e.names.zh }), h('span', { class: 'sr-en', text: I.lang() === 'en' ? (e.names.ko || '') : e.names.en }),
            r.reason ? reasonLine(r.reason) : null),
          h('span', { class: 'sr-eras' }, erasIn.length ? erasIn.map(function (er) {
            return h('span', { class: 'chip mini' + (er.id === cur.era ? ' active' : ''), text: pick(er.label) });
          }) : h('span', { class: 'muted small', text: t('searchNotInEra') })));
        list.appendChild(li);
      });
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      if (active >= 0) input.setAttribute('aria-activedescendant', 'sr-' + active); else input.removeAttribute('aria-activedescendant');
    }
    function pickIt(i) {
      var r = results[i];
      if (!r) return;
      close();
      input.value = '';
      input.blur();
      onPick(r.id, r.reason);
    }
    input.addEventListener('compositionstart', function () { composing = true; });
    input.addEventListener('compositionend', function () { composing = false; active = -1; paint(); });
    input.addEventListener('input', function (ev) {
      if (composing || ev.isComposing) return;
      active = -1; paint();
    });
    input.addEventListener('focus', function () { if (input.value.trim()) paint(); });
    input.addEventListener('blur', function () { setTimeout(close, 150); });
    input.addEventListener('keydown', function (ev) {
      if (ev.isComposing || composing || ev.keyCode === 229) return;
      if (ev.key === 'ArrowDown') { ev.preventDefault(); if (list.hidden) paint(); active = Math.min(results.length - 1, active + 1); paint(); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); active = Math.max(0, active - 1); paint(); }
      else if (ev.key === 'Enter') { ev.preventDefault(); if (results.length) pickIt(active >= 0 ? active : 0); }
      else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (!list.hidden) close(); else { input.value = ''; input.blur(); } }
    });
    return { refresh: function () { catalog = null; if (!list.hidden) paint(); }, close: close, search: search };
  }

  DPRK.panel = {
    // resolve the static intro now: the first render replaces the static panel body that contains it
    init: function (o) { opts = o; introNode(); },
    homeHeading: homeHeading,
    unitPageUrl: unitPageUrl,
    intro: introNode,
    render: render,
    legend: function (compact) { var l = legend(compact); decorateLegendSwatches(l); return l; },
    initSearch: initSearch,
    search: function (q) { return search(q); },
    revealHit: revealHit,
    diff: diff,
    h: h
  };
})();

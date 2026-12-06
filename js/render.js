/*
 * js/render.js — SVG drawing with keyed enter / update / exit.
 *
 *   DPRK.render.init(container)            → creates <svg> with defs, returns { svg, viewport }
 *   DPRK.render.draw(layout, { animate })   → nodes keyed by entity id, edges keyed by from|to|kind
 *   DPRK.render.highlight(focusId|null, relatedSet|null, selectedId|null)
 *   DPRK.render.nodeEl(id)
 *
 * Positions use style.transform (CSS transitions do not apply to the SVG transform attribute).
 */
(function () {
  'use strict';
  var DPRK = window.DPRK;
  var NS = 'http://www.w3.org/2000/svg';

  var svg = null, viewport = null, gFrames = null, gEdges = null, gLabels = null, gNodes = null;
  var nodes = new Map();   // id → <g>
  var edges = new Map();   // key → { path, label, d }
  var frames = new Map();  // block id → <g>  (independent-block frames, behind everything)
  var nodeBlock = {};      // node id → block id (last draw)
  var FADE_MS = 320;

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) e.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }

  function init(container) {
    // role="group" (not "img") so the focusable node buttons stay in the accessibility tree
    // explicit tabindex=-1: Chrome otherwise makes the clipped <svg> a "focusable scroller" (an empty Tab stop)
    svg = el('svg', { id: 'chartSvg', role: 'group', 'aria-label': '', focusable: 'false', tabindex: '-1' });
    svg.setAttribute('xmlns', NS);
    var defs = el('defs', null, svg);
    // hatched patterns (palette of the source figure); userSpaceOnUse so they scale with the chart
    var pm = el('pattern', { id: 'mixed', patternUnits: 'userSpaceOnUse', width: 9, height: 9, patternTransform: 'rotate(40)' }, defs);
    el('rect', { width: 9, height: 9, fill: '#76bde5' }, pm);
    el('path', { d: 'M0 0 V9', stroke: '#e6797b', 'stroke-width': 3 }, pm);
    var pf = el('pattern', { id: 'front', patternUnits: 'userSpaceOnUse', width: 8, height: 8, patternTransform: 'rotate(40)' }, defs);
    el('rect', { width: 8, height: 8, fill: '#f7f7f7' }, pf);
    el('path', { d: 'M0 0 V8', stroke: '#a3a3a3', 'stroke-width': 3 }, pf);
    [['arrow', '#222'], ['arrowRed', '#bd3034'], ['arrowSel', '#0b5cd5']].forEach(function (m) {
      var mk = el('marker', { id: m[0], viewBox: '0 0 10 10', refX: 9.6, refY: 5, markerWidth: 10, markerHeight: 10,
        markerUnits: 'userSpaceOnUse', orient: 'auto-start-reverse' }, defs);
      el('path', { d: 'M0 0 L10 5 L0 10 Z', fill: m[1] }, mk);
    });
    el('rect', { class: 'bg', x: 0, y: 0, width: '100%', height: '100%' }, svg);
    viewport = el('g', { id: 'viewport' }, svg);
    gFrames = el('g', { class: 'frames' }, viewport);
    gEdges = el('g', { class: 'edges' }, viewport);
    gLabels = el('g', { class: 'edge-labels' }, viewport);
    gNodes = el('g', { class: 'nodes' }, viewport);
    container.appendChild(svg);
    return { svg: svg, viewport: viewport };
  }

  function entityName(id) {
    var e = DPRK.entity(id);
    if (!e) return id;
    if (DPRK.i18n.lang() === 'en') return e.names.en + (e.names.ko ? ' / ' + e.names.ko : '');
    return e.names.zh + ' / ' + e.names.en;
  }

  /** (Re)build the inside of a node group. */
  function fillNode(g, n) {
    while (g.firstChild) g.removeChild(g.firstChild);
    var cls = 'node cat-' + n.cat + (n.apt ? ' apt' : '') +
      (n.conf === 'disputed' ? ' disputed' : '') + (n.conf === 'inferred' ? ' conf-inferred' : '');
    var keep = [];
    ['sel', 'dim', 'hl', 'hover-focus', 'entering'].forEach(function (c) { if (g.classList.contains(c)) keep.push(c); });
    g.setAttribute('class', cls + (keep.length ? ' ' + keep.join(' ') : ''));
    g.setAttribute('data-id', n.id);
    g.setAttribute('data-w', n.w);
    g.setAttribute('data-h', n.h);
    el('rect', { class: 'box', x: 0, y: 0, width: n.w, height: n.h, rx: 0.6 }, g);
    var midX = n.w / 2;
    if (n.apt) {
      var lh = 18, y0 = n.h / 2 - (n.en.length - 1) * lh / 2;
      n.en.forEach(function (line, i) {
        var t = el('text', { class: 'apt-label', x: midX, y: y0 + i * lh, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
        t.textContent = line;
      });
    } else {
      var zhH = 18, enH = 12.5;
      var block = n.zh.length * zhH + n.en.length * enH;
      var y = (n.h - block) / 2;
      n.zh.forEach(function (line) {
        var t = el('text', { class: 'zh', x: midX, y: y + zhH / 2 + 0.5, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
        t.textContent = line;
        y += zhH;
      });
      n.en.forEach(function (line) {
        var t = el('text', { class: 'en', x: midX, y: y + enH / 2, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
        t.textContent = line;
        y += enH;
      });
    }
    if (n.conf === 'disputed') el('circle', { class: 'badge-disputed', cx: n.w - 7, cy: 7, r: 4 }, g);
    var title = el('title', null, g);
    var tr = DPRK.i18n.t;
    title.textContent = entityName(n.id) + (n.conf ? ' · ' + tr('conf.' + n.conf) : '');
    var label = (n.zh.length ? n.zh.join('') + ' ' : '') + n.en.join(' ');
    g.setAttribute('aria-label', label);
    g.setAttribute('role', 'button');
    g.setAttribute('aria-roledescription', DPRK.i18n.t('nodeRole'));
    g.setAttribute('tabindex', '0');
    g._sig = sigOf(n);
  }

  /** Signature of a node's content (includes UI language: the tooltip/roledescription are localized). */
  function sigOf(n) { return JSON.stringify([n.w, n.h, n.cat, n.extra, n.conf, n.zh, n.en, DPRK.i18n.lang()]); }

  function setPos(g, x, y) { g.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }

  function fadeIn(elm, delay) {
    elm.style.opacity = '0';
    // force style flush so the transition runs
    void elm.getBoundingClientRect();
    if (delay) elm.style.transitionDelay = delay + 'ms';
    elm.style.opacity = '';
    if (delay) setTimeout(function () { elm.style.transitionDelay = ''; }, delay + FADE_MS + 50);
  }

  function fadeOutRemove(elm) {
    elm.classList.add('exiting');
    if (elm.hasAttribute('tabindex')) elm.setAttribute('tabindex', '-1');   // exiting nodes leave the Tab order
    elm.style.opacity = '0';
    elm.style.pointerEvents = 'none';
    elm._exitTimer = setTimeout(function () { if (elm.parentNode) elm.parentNode.removeChild(elm); }, FADE_MS + 40);
  }

  function edgeClass(e) {
    var c = 'edge k-' + e.kind + ' r-' + e.route;
    if (e.conf === 'disputed') c += ' c-disputed';
    return c;
  }

  /** (Re)build an independent-block frame: tinted rounded rect + title; not focusable, <title> = note. */
  function fillFrame(g, f) {
    while (g.firstChild) g.removeChild(g.firstChild);
    g.setAttribute('class', 'block-frame' + (g.classList.contains('dim') ? ' dim' : ''));
    g.setAttribute('data-group', f.id);
    g.setAttribute('aria-hidden', 'true');
    el('rect', { class: 'frame', x: 0, y: 0, width: f.w, height: f.h, rx: 8 }, g);
    var t = el('text', { class: 'frame-title', x: 14, y: 23 }, g);
    t.textContent = f.label;
    var title = el('title', null, g);
    title.textContent = f.label + (f.note ? '\n' + f.note : '');
    g._sig = frameSig(f);
  }
  function frameSig(f) { return JSON.stringify([f.w, f.h, f.label, f.note]); }

  function drawFrames(list, animate) {
    var live = {};
    (list || []).forEach(function (f) {
      live[f.id] = true;
      var g = frames.get(f.id);
      if (!g) {
        g = el('g', null, gFrames);
        fillFrame(g, f);
        setPos(g, f.x, f.y);
        frames.set(f.id, g);
        if (animate) fadeIn(g, 120);
      } else {
        if (g._exitTimer) {
          clearTimeout(g._exitTimer); g._exitTimer = null;
          g.classList.remove('exiting'); g.style.pointerEvents = '';
          if (!g.parentNode) gFrames.appendChild(g);
          g.style.opacity = '';
        }
        if (g._sig !== frameSig(f)) fillFrame(g, f);
        setPos(g, f.x, f.y);
      }
    });
    Array.from(frames.keys()).forEach(function (id) {
      if (live[id]) return;
      var g = frames.get(id);
      frames.delete(id);
      if (animate) fadeOutRemove(g); else if (g.parentNode) g.parentNode.removeChild(g);
    });
  }

  function draw(layout, opts) {
    opts = opts || {};
    var animate = opts.animate !== false && nodes.size > 0;
    svg.classList.toggle('no-anim', !animate);
    var live = {};
    nodeBlock = {};
    layout.nodes.forEach(function (n) { if (n.group != null) nodeBlock[n.id] = n.group; });
    drawFrames(layout.groups, animate);

    // nodes: enter / update
    layout.nodes.forEach(function (n) {
      live[n.id] = true;
      var g = nodes.get(n.id);
      if (!g) {
        g = el('g', null, gNodes);
        fillNode(g, n);
        setPos(g, n.x, n.y);
        nodes.set(n.id, g);
        if (animate) fadeIn(g, 120);
      } else {
        if (g._exitTimer) {
          clearTimeout(g._exitTimer); g._exitTimer = null;
          g.classList.remove('exiting'); g.style.pointerEvents = ''; g.setAttribute('tabindex', '0');
          if (!g.parentNode) gNodes.appendChild(g);
          g.style.opacity = '';
        }
        if (g._sig !== sigOf(n)) fillNode(g, n);
        setPos(g, n.x, n.y);
      }
    });
    // nodes: exit
    Array.from(nodes.keys()).forEach(function (id) {
      if (live[id]) return;
      var g = nodes.get(id);
      nodes.delete(id);
      if (animate) fadeOutRemove(g); else if (g.parentNode) g.parentNode.removeChild(g);
    });
    // DOM (= Tab) order follows the layout: tree nodes top-to-bottom, then left-to-right;
    // then block nodes, block by block (era.groups order), each in reading order.
    // Only re-append when the order differs, so a focused node is not moved needlessly.
    function bi(n) { return n.blockIndex != null && n.blockIndex >= 0 ? n.blockIndex : -1; }
    var order = layout.nodes.slice().sort(function (a, b) { return (bi(a) - bi(b)) || (a.y - b.y) || (a.x - b.x); })
      .map(function (n) { return nodes.get(n.id); });
    var liveKids = Array.prototype.filter.call(gNodes.childNodes, function (c) { return !c.classList.contains('exiting'); });
    if (order.some(function (g, i) { return liveKids[i] !== g; })) {
      var focused = document.activeElement;
      order.forEach(function (g) { gNodes.appendChild(g); });
      if (focused && gNodes.contains(focused) && document.activeElement !== focused) focused.focus({ preventScroll: true });
    }

    // edges: keyed; unchanged path kept, changed → cross-fade
    var liveE = {};
    layout.edges.forEach(function (e) {
      liveE[e.key] = true;
      var cur = edges.get(e.key);
      var labelSig = e.label ? JSON.stringify(e.label) : '';
      if (cur && cur.d === e.d && cur.labelSig === labelSig) {
        cur.path.setAttribute('class', edgeClass(e) + keepCls(cur.path));
        setMarker(cur.path, e);
        return;
      }
      if (cur) retireEdge(cur, animate);
      var p = el('path', { class: edgeClass(e), d: e.d, 'data-key': e.key, 'data-from': e.from, 'data-to': e.to }, gEdges);
      setMarker(p, e);
      var lab = null;
      if (e.label) {
        lab = el('g', { class: 'elabel k-' + e.kind, 'data-key': e.key, 'data-from': e.from, 'data-to': e.to }, gLabels);
        el('rect', { x: e.label.x, y: e.label.y, width: e.label.w, height: e.label.h, rx: 2 }, lab);
        var t = el('text', { x: e.label.x + e.label.w / 2, y: e.label.y + e.label.h / 2, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, lab);
        t.textContent = e.label.text;
      }
      if (animate) { fadeIn(p, 260); if (lab) fadeIn(lab, 260); }
      edges.set(e.key, { path: p, label: lab, d: e.d, labelSig: labelSig });
    });
    Array.from(edges.keys()).forEach(function (k) {
      if (liveE[k]) return;
      retireEdge(edges.get(k), animate);
      edges.delete(k);
    });

    svg.setAttribute('data-era', layout.era);
  }

  function keepCls(p) {
    var keep = [];
    ['dim', 'hl'].forEach(function (c) { if (p.classList.contains(c)) keep.push(c); });
    return keep.length ? ' ' + keep.join(' ') : '';
  }

  function setMarker(p, e) {
    p.setAttribute('marker-end', e.kind === 'control' ? 'url(#arrowRed)' : 'url(#arrow)');
  }

  function retireEdge(cur, animate) {
    [cur.path, cur.label].forEach(function (x) {
      if (!x) return;
      if (animate) fadeOutRemove(x); else if (x.parentNode) x.parentNode.removeChild(x);
    });
  }

  /**
   * Highlight: when focusId is set, everything not in `related` is dimmed;
   * edges are highlighted when both ends are related. selectedId gets the .sel outline.
   */
  function highlight(focusId, related, selectedId) {
    nodes.forEach(function (g, id) {
      g.classList.toggle('sel', id === selectedId);
      g.classList.toggle('hover-focus', !!focusId && id === focusId && id !== selectedId);
      g.classList.toggle('dim', !!focusId && !!related && !related.has(id));
      g.setAttribute('aria-pressed', id === selectedId ? 'true' : 'false');
    });
    edges.forEach(function (cur) {
      var f = cur.path.getAttribute('data-from'), t = cur.path.getAttribute('data-to');
      var on = !!focusId && related && related.has(f) && related.has(t);
      var dim = !!focusId && !on;
      cur.path.classList.toggle('dim', dim);
      cur.path.classList.toggle('hl', on);
      if (cur.label) cur.label.classList.toggle('dim', dim);
    });
    // a block frame dims when none of its members is related to the focused node
    var litBlocks = {};
    if (focusId && related) related.forEach(function (id) { if (nodeBlock[id] != null) litBlocks[nodeBlock[id]] = true; });
    frames.forEach(function (g, gid) { g.classList.toggle('dim', !!focusId && !!related && !litBlocks[gid]); });
  }

  DPRK.render = {
    init: init,
    draw: draw,
    highlight: highlight,
    nodeEl: function (id) { return nodes.get(id) || null; },
    nodeIds: function () { return Array.from(nodes.keys()); },
    frameEl: function (id) { return frames.get(id) || null; },
    frameIds: function () { return Array.from(frames.keys()); },
    svg: function () { return svg; },
    viewport: function () { return viewport; }
  };
})();

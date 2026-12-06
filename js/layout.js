/*
 * js/layout.js — era graph → coordinates.
 *
 *   DPRK.layout.computeLayout(era, { extras, lang }) →
 *     { nodes: [{ id, x, y, w, h, cat, apt, extra, conf, zh:[lines], en:[lines] }],   // x,y = TOP-LEFT corner
 *       edges: [{ key, from, to, kind, conf, edge, points:[[x,y],…], d, label? }],
 *       groups: [{ id, index, x, y, w, h, label, note, members }],   // independent-block frames (incl. title bar)
 *       width, height, key }
 *   Node fields: group = block id (or null for tree nodes), blockIndex = index into groups (−1 for tree nodes).
 *
 *   Independent blocks (data/_schema.md §12): nodes with `group` are left out of the tree. Each block is laid
 *   out alone — members with internal edges as a small tree (same code path as a branch), the rest in a
 *   wrapped grid — inside a titled frame; frames go in a band below the tree, left → right in era.groups order.
 *
 * Strategy (see the plan, section 渲染):
 *   1. filter nodes by `extras`; layout direction honours `layoutReverse`; control edges are not
 *      structural unless they are a node's only way in.
 *   2. split into branches (era.branches, left → right) by BFS; unreachable nodes → trailing "misc" column.
 *   3. leaf-stack collapsing: a parent whose children are all compact (leaves, or parents of leaves)
 *      becomes ONE dagre node and is expanded afterwards as an indented list with a left spine;
 *      a parent with mostly leaf children (or `stack:true`) stacks just those leaves (partial stack).
 *   4. one dagre run per branch (TB, ranksep 46, nodesep 24); rows are top-aligned afterwards.
 *   5. branches are contour-packed left → right (a branch may slide under a neighbour where there is room);
 *      a small greedy search tries "sinking" a wide fan below its neighbours (a long trunk, like the
 *      Third Bureau in Figure 1) and wrapping a wide fan into two rows, and keeps what fits a 16:9 view best.
 *   6. edges: orthogonal elbows only. Parent→children share one bus line; multi-rank edges follow
 *      dagre's dummy columns snapped to V/H; stacks use a spine; everything else (cross-branch,
 *      control, root→non-branch) goes through a small gutter router that avoids node boxes.
 *   7. cached per (era, lang, extras).
 */
(function () {
  'use strict';
  var DPRK = window.DPRK;

  var FONT_STACK = "'Noto Sans TC','Microsoft JhengHei','PingFang TC','Noto Sans CJK TC','Heiti TC','Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif";
  var F = {
    zh: '600 15px ' + FONT_STACK,
    en: '400 10.5px ' + FONT_STACK,
    apt: '600 15px ' + FONT_STACK,
    label: '400 10.5px ' + FONT_STACK,
    blockTitle: '700 14px ' + FONT_STACK
  };
  var C = {
    ranksep: 46, nodesep: 24, edgesep: 12,
    branchGap: 44, vGap: 14,
    indent: 28, stackGap: 10, sideOff: 12,
    minW: 110, maxW: 270, aptMinW: 140, enWrap: 230, padX: 24,
    baseH: 44, enLineH: 12, zhLineH: 18, aptH: 38,
    margin: 28,
    aspect: 1.75,             // target view aspect for the compaction search
    // independent blocks (era.groups): frame padding / title bar, grid gaps, band below the tree
    blockPad: 16, blockTitleH: 36, blockCols: 4, blockGridX: 18, blockGridY: 16,
    blockGap: 32, blockBandGap: 84, blockMinBand: 720, blockMaxBand: 2400
  };

  var cache = {};
  var ctx2d = null;

  function tw(font, s) {
    if (!ctx2d) ctx2d = document.createElement('canvas').getContext('2d');
    ctx2d.font = font;
    return ctx2d.measureText(String(s)).width;
  }

  var CJK = '⺀-鿿豈-﫿＀-￯　-〿';
  var TOKEN_RE = new RegExp('[' + CJK + ']|[^\\s' + CJK + ']+|\\s+', 'g');

  /** Wrap text to lines no wider than maxW: one line if it fits, else a balanced 2-line split, else greedy. */
  function wrap(text, font, maxW) {
    text = String(text == null ? '' : text).replace(/\s+/g, ' ').trim();
    if (!text) return [];
    if (tw(font, text) <= maxW) return [text];
    var tk = text.match(TOKEN_RE) || [text];
    var best = null, bestW = Infinity;
    for (var i = 1; i < tk.length; i++) {
      var a = tk.slice(0, i).join('').trim(), b = tk.slice(i).join('').trim();
      if (!a || !b) continue;
      var w = Math.max(tw(font, a), tw(font, b));
      if (w < bestW) { bestW = w; best = [a, b]; }
    }
    if (best && bestW <= maxW + 16) return best;
    // break any single token wider than maxW by character so it cannot overflow the box
    tk = tk.reduce(function (acc, tok) {
      if (!tok.trim() || tw(font, tok) <= maxW) { acc.push(tok); return acc; }
      var piece = '';
      Array.from(tok).forEach(function (ch) {
        if (piece && tw(font, piece + ch) > maxW) { acc.push(piece); acc.push(' '); piece = ch; }
        else piece += ch;
      });
      if (piece) acc.push(piece);
      return acc;
    }, []);
    var lines = [], cur = '';
    tk.forEach(function (t) {
      var next = cur + t;
      if (cur.trim() && tw(font, next.trim()) > maxW) { lines.push(cur.trim()); cur = t.trim() ? t : ''; }
      else cur = next;
    });
    if (cur.trim()) lines.push(cur.trim());
    return lines;
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /**
   * Display info for one era node. Two lines: a large primary line and a small secondary line.
   *   Chinese UI: primary = Chinese name, secondary = English name.
   *   English UI: primary = English name, secondary = Korean name (omitted when none is recorded).
   * The fields keep their historical names: info.zh = primary lines, info.en = secondary lines.
   */
  function nodeInfo(n, lang) {
    var ent = DPRK.entity(n.id);
    var names = (ent && ent.names) || { zh: n.id, en: n.id };
    var cat = n.category || (ent && ent.category) || 'organ';
    var zh = (n.label && n.label.zh) || names.zh || n.id;
    var en = (n.label && n.label.en) || names.en || n.id;
    var inner = C.maxW - C.padX;
    var info = { id: n.id, cat: cat, apt: cat === 'apt', extra: !!n.extra, conf: n.confidence || null, zh: [], en: [] };
    if (info.apt) {
      info.en = wrap(en, F.apt, inner);
      var wa = 0; info.en.forEach(function (l) { wa = Math.max(wa, tw(F.apt, l)); });
      info.w = Math.round(clamp(wa + C.padX, C.aptMinW, C.maxW));
      info.h = C.aptH + C.zhLineH * (info.en.length - 1);
    } else {
      if (lang === 'en') {
        // an era-specific label (a former name, say) must not be paired with the Korean of the current name
        var relabelled = n.label && n.label.en && n.label.en !== names.en;
        var ko = (n.label && n.label.ko) || (relabelled ? '' : names.ko) || '';
        info.zh = wrap(en, F.zh, inner);
        info.en = ko ? wrap(ko, F.en, C.enWrap) : [];
      } else {
        if (!(n.label && n.label.zh) && ent && ent.short && ent.short.zh && tw(F.zh, zh) > inner) zh = ent.short.zh;
        info.zh = wrap(zh, F.zh, inner);
        info.en = wrap(en, F.en, C.enWrap);
      }
      var w = 0;
      info.zh.forEach(function (l) { w = Math.max(w, tw(F.zh, l)); });
      info.en.forEach(function (l) { w = Math.max(w, tw(F.en, l)); });
      info.w = Math.round(clamp(w + C.padX, C.minW, C.maxW));
      info.h = C.baseH + C.enLineH * Math.max(0, info.en.length - 1) + C.zhLineH * Math.max(0, info.zh.length - 1);
    }
    return info;
  }

  /* ---------- geometry helpers ---------- */

  function R(x, y, w, h) { return { x: x, y: y, w: w, h: h }; }
  function cx(r) { return r.x + r.w / 2; }
  function cy(r) { return r.y + r.h / 2; }
  function right(r) { return r.x + r.w; }
  function bottom(r) { return r.y + r.h; }

  function simplify(pts) {
    var out = [];
    pts.forEach(function (p) {
      var q = [Math.round(p[0] * 2) / 2, Math.round(p[1] * 2) / 2];
      var last = out[out.length - 1];
      if (last && Math.abs(last[0] - q[0]) < 0.6 && Math.abs(last[1] - q[1]) < 0.6) return;
      out.push(q);
    });
    // drop collinear middle points
    var res = [];
    out.forEach(function (p) {
      while (res.length >= 2) {
        var a = res[res.length - 2], b = res[res.length - 1];
        var colX = Math.abs(a[0] - b[0]) < 0.6 && Math.abs(b[0] - p[0]) < 0.6;
        var colY = Math.abs(a[1] - b[1]) < 0.6 && Math.abs(b[1] - p[1]) < 0.6;
        if (colX || colY) {
          // only merge if b lies between a and p (no backtracking spikes)
          var between = colX ? (b[1] - a[1]) * (p[1] - b[1]) >= 0 : (b[0] - a[0]) * (p[0] - b[0]) >= 0;
          if (between) { res.pop(); continue; }
        }
        break;
      }
      res.push(p);
    });
    return res;
  }

  function pathD(pts) {
    if (!pts.length) return '';
    var d = 'M' + pts[0][0] + ',' + pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i];
      if (Math.abs(a[0] - b[0]) < 0.01) d += ' V' + b[1];
      else if (Math.abs(a[1] - b[1]) < 0.01) d += ' H' + b[0];
      else d += ' L' + b[0] + ',' + b[1];
    }
    return d;
  }

  function segs(pts) {
    var s = [];
    for (var i = 1; i < pts.length; i++) s.push([pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]]);
    return s;
  }

  function segHitsRect(s, r, pad) {
    var x1 = Math.min(s[0], s[2]), x2 = Math.max(s[0], s[2]);
    var y1 = Math.min(s[1], s[3]), y2 = Math.max(s[1], s[3]);
    return x2 > r.x - pad && x1 < r.x + r.w + pad && y2 > r.y - pad && y1 < r.y + r.h + pad;
  }

  function segRect(s, pad) {
    var x1 = Math.min(s[0], s[2]), x2 = Math.max(s[0], s[2]);
    var y1 = Math.min(s[1], s[3]), y2 = Math.max(s[1], s[3]);
    return R(x1 - pad, y1 - pad, x2 - x1 + 2 * pad, y2 - y1 + 2 * pad);
  }

  /** Overlap (collinear, same axis, within 3px) and crossing counts between a segment and a list of segments. */
  function segInteract(a, list) {
    var ov = 0, cr = 0;
    var aV = Math.abs(a[0] - a[2]) < 0.5;
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      var bV = Math.abs(b[0] - b[2]) < 0.5;
      if (aV && bV) {
        if (Math.abs(a[0] - b[0]) < 3 && Math.min(Math.max(a[1], a[3]), Math.max(b[1], b[3])) - Math.max(Math.min(a[1], a[3]), Math.min(b[1], b[3])) > 2) ov++;
      } else if (!aV && !bV) {
        if (Math.abs(a[1] - b[1]) < 3 && Math.min(Math.max(a[0], a[2]), Math.max(b[0], b[2])) - Math.max(Math.min(a[0], a[2]), Math.min(b[0], b[2])) > 2) ov++;
      } else {
        var v = aV ? a : b, h = aV ? b : a;
        if (v[0] > Math.min(h[0], h[2]) + 1 && v[0] < Math.max(h[0], h[2]) - 1 &&
            h[1] > Math.min(v[1], v[3]) + 1 && h[1] < Math.max(v[1], v[3]) - 1) cr++;
      }
    }
    return { ov: ov, cr: cr };
  }

  /* ---------- main ---------- */

  function computeLayout(era, opts) {
    opts = opts || {};
    var extras = opts.extras !== false;
    var lang = opts.lang === 'en' ? 'en' : 'zh';
    var key = era.id + '|' + lang + '|' + (extras ? 1 : 0);
    if (cache[key]) return cache[key];
    var res = build(era, extras, lang);
    res.key = key;
    cache[key] = res;
    return res;
  }

  function build(era, extras, lang) {
    if (!window.dagre) throw new Error('dagre is not loaded');

    /* 1. visible graph */
    var vis = {}, ids = [];
    (era.nodes || []).forEach(function (n) {
      if (!n || !n.id || vis[n.id]) return;
      if (!extras && n.extra) return;
      vis[n.id] = n; ids.push(n.id);
    });
    var edges = [], seenE = {};
    (era.edges || []).forEach(function (e) {
      if (!e || !vis[e.from] || !vis[e.to] || e.from === e.to) return;
      var k = e.from + '|' + e.to + '|' + e.kind;
      if (seenE[k]) return;
      seenE[k] = true;
      edges.push(e);
    });
    var M = {};
    ids.forEach(function (id) { M[id] = nodeInfo(vis[id], lang); });

    /* independent blocks (era.groups, schema §12): grouped nodes are kept out of the tree */
    var blockOf = {}, blockDefs = [], blockIdx = {};
    (era.groups || []).forEach(function (g) {
      if (!g || !g.id || blockIdx[g.id] != null) return;
      blockIdx[g.id] = blockDefs.length; blockDefs.push({ def: g, ids: [] });
    });
    ids.forEach(function (id) {
      var gid = vis[id].group;
      if (gid == null || gid === '') return;
      gid = String(gid);
      if (blockIdx[gid] == null) { blockIdx[gid] = blockDefs.length; blockDefs.push({ def: { id: gid, label: { zh: gid, en: gid } }, ids: [] }); }
      blockOf[id] = gid; blockDefs[blockIdx[gid]].ids.push(id);
    });
    blockDefs = blockDefs.filter(function (b) { return b.ids.length; });
    var treeIds = ids.filter(function (id) { return blockOf[id] == null; });
    var treeEdges = edges.filter(function (e) { return blockOf[e.from] == null && blockOf[e.to] == null; });
    var root = vis[era.root] && blockOf[era.root] == null ? era.root : null;

    var T = core(treeIds, vis, treeEdges, M, root, era.branches || []);
    var rects = T.rects, routes = T.routes;

    /* blocks: each laid out on its own, then placed in a band below the tree */
    var tb = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
    treeIds.forEach(function (id) { var r = rects[id]; tb.x1 = Math.min(tb.x1, r.x); tb.y1 = Math.min(tb.y1, r.y); tb.x2 = Math.max(tb.x2, right(r)); tb.y2 = Math.max(tb.y2, bottom(r)); });
    routes.forEach(function (rt) { rt.pts.forEach(function (p) { tb.x1 = Math.min(tb.x1, p[0]); tb.x2 = Math.max(tb.x2, p[0]); tb.y2 = Math.max(tb.y2, p[1]); }); });
    if (!isFinite(tb.x1)) tb = { x1: 0, y1: 0, x2: 0, y2: -C.blockBandGap };
    var frames = [];
    if (blockDefs.length) {
      var blocks = blockDefs.map(function (b) { return layoutBlock(b, vis, edges, M, blockOf, lang); });
      var limit = Math.min(Math.max(tb.x2 - tb.x1, C.blockMinBand), C.blockMaxBand);
      var bx = tb.x1, by = tb.y2 + C.blockBandGap, rowH = 0;
      blocks.forEach(function (B, bi) {
        if (bx > tb.x1 && bx + B.w - tb.x1 > limit) { bx = tb.x1; by += rowH + C.blockGap; rowH = 0; }
        Object.keys(B.rects).forEach(function (id) { var r = B.rects[id]; rects[id] = R(r.x + bx, r.y + by, r.w, r.h); });
        B.routes.forEach(function (rt) { routes.push({ e: rt.e, cat: rt.cat, pts: rt.pts.map(function (p) { return [p[0] + bx, p[1] + by]; }) }); });
        frames.push({ id: B.id, index: bi, x: bx, y: by, w: B.w, h: B.h, label: B.label, note: B.note });
        bx += B.w + C.blockGap; rowH = Math.max(rowH, B.h);
      });
      // edges that cross block ↔ tree or block ↔ block are invalid data (validator E16) but are still drawn
      var routed = new Set(routes.map(function (rt) { return rt.e; }));
      var stray = edges.filter(function (e) { return !routed.has(e); });
      if (stray.length) {
        var allRects = ids.map(function (id) { return { id: id, r: rects[id] }; });
        var existing = [];
        routes.forEach(function (rt) { existing = existing.concat(segs(rt.pts)); });
        stray.forEach(function (e) {
          var pts = routeGeneric(rects[e.from], rects[e.to], e.from, e.to, allRects, existing);
          routes.push({ e: e, cat: 'cross', pts: pts });
          existing = existing.concat(segs(pts));
        });
      }
    }
    return finish(era, lang, ids, M, T, rects, routes, frames, blockOf);
  }

  /**
   * One independent block: a small top-down tree for the members that have internal edges
   * (same code path as a branch), the rest in a wrapped grid below it, inside a titled frame.
   * Coordinates are local to the frame's top-left corner.
   */
  function layoutBlock(b, vis, edges, M, blockOf, lang) {
    var gid = b.def.id, members = b.ids;
    var bEdges = edges.filter(function (e) { return blockOf[e.from] === gid && blockOf[e.to] === gid; });
    var linked = {};
    bEdges.forEach(function (e) { linked[e.from] = linked[e.to] = true; });
    var treeIds = members.filter(function (id) { return linked[id]; });
    var loose = members.filter(function (id) { return !linked[id]; });
    var rects = {}, routes = [], treeW = 0, treeH = 0;
    if (treeIds.length) {
      var T = core(treeIds, vis, bEdges, M, null, []);
      var x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      treeIds.forEach(function (id) { var r = T.rects[id]; x1 = Math.min(x1, r.x); y1 = Math.min(y1, r.y); x2 = Math.max(x2, right(r)); y2 = Math.max(y2, bottom(r)); });
      T.routes.forEach(function (rt) { rt.pts.forEach(function (p) { x1 = Math.min(x1, p[0]); x2 = Math.max(x2, p[0]); y1 = Math.min(y1, p[1]); y2 = Math.max(y2, p[1]); }); });
      treeIds.forEach(function (id) { var r = T.rects[id]; rects[id] = R(r.x - x1, r.y - y1, r.w, r.h); });
      T.routes.forEach(function (rt) { routes.push({ e: rt.e, cat: rt.cat, pts: rt.pts.map(function (p) { return [p[0] - x1, p[1] - y1]; }) }); });
      treeW = x2 - x1; treeH = y2 - y1;
    }
    // grid: uniform cells (widest loose node), up to C.blockCols per row, nodes centred in their cell
    var cellW = 0, cols = Math.min(C.blockCols, loose.length), gridW = 0, gridH = 0, grid = [];
    loose.forEach(function (id) { cellW = Math.max(cellW, M[id].w); });
    if (loose.length) {
      gridW = cols * cellW + (cols - 1) * C.blockGridX;
      var y = 0;
      for (var i = 0; i < loose.length; i += cols) {
        var row = loose.slice(i, i + cols), rh = 0;
        row.forEach(function (id) { rh = Math.max(rh, M[id].h); });
        row.forEach(function (id, j) { grid.push({ id: id, x: j * (cellW + C.blockGridX) + (cellW - M[id].w) / 2, y: y + (rh - M[id].h) / 2 }); });
        y += rh + C.blockGridY;
      }
      gridH = y - C.blockGridY;
    }
    var label = pickLang(b.def.label, lang) || gid;
    var titleW = tw(F.blockTitle, label) + 2 * C.blockPad;
    var contentW = Math.max(treeW, gridW);
    var w = Math.ceil(Math.max(contentW + 2 * C.blockPad, titleW, C.minW + 2 * C.blockPad));
    var inner = w - 2 * C.blockPad;
    var top = C.blockTitleH;
    var tdx = C.blockPad + (inner - treeW) / 2;
    Object.keys(rects).forEach(function (id) { var r = rects[id]; rects[id] = R(r.x + tdx, r.y + top, r.w, r.h); });
    routes.forEach(function (rt) { rt.pts = rt.pts.map(function (p) { return [p[0] + tdx, p[1] + top]; }); });
    var gy = top + (treeIds.length ? treeH + (loose.length ? C.blockGridY + 8 : 0) : 0);
    var gdx = C.blockPad + (inner - gridW) / 2;
    grid.forEach(function (g) { rects[g.id] = R(g.x + gdx, g.y + gy, M[g.id].w, M[g.id].h); });
    var h = Math.ceil(gy + gridH + C.blockPad);
    return { id: gid, w: w, h: h, rects: rects, routes: routes, label: label, note: pickLang(b.def.note, lang) };
  }

  function pickLang(o, lang) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return String(o[lang] || o.zh || o.en || '');
  }

  /**
   * Tree layout (steps 1–6 of the header) for a set of node ids: branches, stacks, per-branch dagre,
   * packing / compaction, root, gutter routing. Returns raw (un-normalised) rects and routes.
   */
  function core(ids, vis, edges, M, root, branchList) {
    var rs = C.ranksep;
    var lp = {}, lc = {}, isLayout = new Map();
    ids.forEach(function (id) { lp[id] = []; lc[id] = []; });
    function addL(e) {
      var p = e.layoutReverse ? e.to : e.from, c = e.layoutReverse ? e.from : e.to;
      if (c === root) return;
      lp[c].push({ id: p, e: e }); lc[p].push({ id: c, e: e });
      isLayout.set(e, { p: p, c: c });
    }
    edges.forEach(function (e) { if (e.kind !== 'control') addL(e); });
    edges.forEach(function (e) {
      if (e.kind !== 'control') return;
      var c = e.layoutReverse ? e.from : e.to;
      if (c !== root && lp[c].length === 0) addL(e);
    });

    /* 2. branches */
    var heads = [], assign = {}, groupIds = [];
    function bfs(h) {
      if (assign[h] != null || h === root) return false;
      var gi = groupIds.length, list = [h];
      assign[h] = gi;
      for (var i = 0; i < list.length; i++) {
        lc[list[i]].forEach(function (k) {
          if (assign[k.id] == null && k.id !== root) { assign[k.id] = gi; list.push(k.id); }
        });
      }
      groupIds.push(list);
      heads.push(h);
      return true;
    }
    var idSet = {};
    ids.forEach(function (id) { idSet[id] = true; });
    branchList.forEach(function (b) { if (idSet[b]) bfs(b); });
    if (root) lc[root].forEach(function (k) { bfs(k.id); });
    var nBranches = heads.length;
    var misc = ids.filter(function (id) { return id !== root && assign[id] == null; });
    if (misc.length) {
      var mi = groupIds.length;
      misc.forEach(function (id) { assign[id] = mi; });
      groupIds.push(misc);
      heads.push(null);
    }
    var headSet = {};
    heads.forEach(function (h) { if (h) headSet[h] = true; });

    /* 3. stacks */
    var depthMemo = {};
    function stackableKids(P) {
      return lc[P].filter(function (k) {
        return assign[k.id] === assign[P] && lp[k.id].length === 1 && !k.e.layoutReverse &&
          k.e.kind !== 'control' && !headSet[k.id] && compactDepth(k.id) <= 1;
      });
    }
    function compactDepth(id) {
      if (depthMemo[id] != null) return depthMemo[id];
      depthMemo[id] = Infinity; // cycle guard
      var kids = lc[id], d;
      if (!kids.length) d = 0;
      else if (vis[id].stack === false) d = Infinity;
      else {
        var sk = stackableKids(id);
        d = (sk.length === kids.length && sk.every(function (k) { return lc[k.id].length === 0; })) ? 1 : Infinity;
      }
      depthMemo[id] = d;
      return d;
    }
    var stacked = {}, stackParent = {};
    ids.forEach(function (P) {
      if (P === root || !lc[P].length || vis[P].stack === false) return;
      var kids = lc[P], S = stackableKids(P), chosen = null;
      if (S.length === kids.length) chosen = S;
      else if (vis[P].stack === true) chosen = S;
      else {
        var leaves = S.filter(function (k) { return lc[k.id].length === 0; });
        if (leaves.length >= 2 && leaves.length > kids.length - leaves.length) chosen = leaves;
      }
      if (chosen && chosen.length) {
        chosen = chosen.filter(function (k) { return k.e.kind !== 'inferred'; })
          .concat(chosen.filter(function (k) { return k.e.kind === 'inferred'; }));
        stacked[P] = chosen;
        chosen.forEach(function (k) { stackParent[k.id] = P; });
      }
    });
    function topOf(id) { while (stackParent[id] != null) id = stackParent[id]; return id; }
    var blockMemo = {};
    function block(id) {
      if (blockMemo[id]) return blockMemo[id];
      var m = M[id], items = [{ id: id, dx: 0, dy: 0 }], y = m.h, w = m.w;
      (stacked[id] || []).forEach(function (k) {
        y += C.stackGap;
        var b = block(k.id);
        b.items.forEach(function (it) { items.push({ id: it.id, dx: it.dx + C.indent, dy: it.dy + y }); });
        y += b.h;
        w = Math.max(w, C.indent + b.w);
      });
      return (blockMemo[id] = { w: w, h: y, items: items });
    }

    /* 4. per-group dagre */
    function groupKids(gi) {
      var bus = {}, side = {};
      groupIds[gi].forEach(function (P) {
        if (stackParent[P] != null) return;
        lc[P].forEach(function (k) {
          if (assign[k.id] !== gi || stackParent[k.id] === P || topOf(k.id) === P) return;
          var tgt = stacked[P] ? side : bus;
          (tgt[P] = tgt[P] || []).push({ id: k.id, e: k.e });
        });
      });
      return { bus: bus, side: side };
    }

    function layoutGroup(gi, mods) {
      mods = mods || {};
      var list = groupIds[gi];
      var g = new window.dagre.graphlib.Graph({ multigraph: false });
      g.setGraph({ rankdir: 'TB', ranksep: rs, nodesep: C.nodesep, edgesep: C.edgesep, marginx: 0, marginy: 0 });
      g.setDefaultEdgeLabel(function () { return {}; });
      var tops = list.filter(function (id) { return stackParent[id] == null; });
      tops.forEach(function (id) { var b = block(id); g.setNode(id, { width: b.w, height: b.h }); });
      var K = groupKids(gi);
      var chainOf = {}; // P + '>' + kid → [[u,v],…]
      var juncs = [];
      tops.forEach(function (P) {
        var bus = K.bus[P] || [], m = mods[P];
        if (!m) {
          bus.forEach(function (k) { g.setEdge(P, k.id, { minlen: 1, weight: 1 }); chainOf[P + '>' + k.id] = [[P, k.id]]; });
        } else {
          m.rows.forEach(function (row, ri) {
            var kids = bus.filter(function (k) { return row.kids.indexOf(k.id) >= 0; });
            if (!row.minlen) {
              kids.forEach(function (k) { g.setEdge(P, k.id, { minlen: 1, weight: 1 }); chainOf[P + '>' + k.id] = [[P, k.id]]; });
            } else {
              var J = '\u0001j:' + P + ':' + ri;
              g.setNode(J, { width: 2, height: 2 });
              juncs.push(J);
              g.setEdge(P, J, { minlen: row.minlen, weight: 4 });
              kids.forEach(function (k) { g.setEdge(J, k.id, { minlen: 1, weight: 1 }); chainOf[P + '>' + k.id] = [[P, J], [J, k.id]]; });
            }
          });
        }
        (K.side[P] || []).forEach(function (k) { g.setEdge(P, k.id, { minlen: 1, weight: 1 }); chainOf[P + '>' + k.id] = [[P, k.id]]; });
      });
      window.dagre.layout(g);

      // rows (top-aligned)
      var rowsY = [];
      g.nodes().forEach(function (v) {
        var nd = g.node(v), found = null;
        for (var i = 0; i < rowsY.length; i++) if (Math.abs(rowsY[i].y - nd.y) < 0.5) { found = rowsY[i]; break; }
        if (!found) { found = { y: nd.y, h: 0 }; rowsY.push(found); }
        found.h = Math.max(found.h, nd.height || 0);
      });
      rowsY.sort(function (a, b) { return a.y - b.y; });
      rowsY.forEach(function (r) { r.top = r.y - r.h / 2; r.bottom = r.y + r.h / 2; });
      function rowOf(y) {
        var bi = 0, bd = Infinity;
        for (var i = 0; i < rowsY.length; i++) { var d = Math.abs(rowsY[i].y - y); if (d < bd) { bd = d; bi = i; } }
        return bi;
      }
      function gapAfter(ri) { return ri + 1 < rowsY.length ? rowsY[ri + 1].top - rs / 2 : rowsY[ri].bottom + rs / 2; }

      var rects = {}, comp = {}, rowIdx = {};
      tops.forEach(function (id) {
        var nd = g.node(id), b = block(id), ri = rowOf(nd.y), top = rowsY[ri].top, left = nd.x - b.w / 2;
        comp[id] = R(left, top, b.w, b.h);
        b.items.forEach(function (it) { rects[it.id] = R(left + it.dx, top + it.dy, M[it.id].w, M[it.id].h); rowIdx[it.id] = ri; });
      });
      var jpos = {};
      juncs.forEach(function (J) { var nd = g.node(J); jpos[J] = { x: nd.x, y: nd.y, row: rowOf(nd.y) }; });

      function nearestX(pts, y) {
        var best = null, bd = Infinity;
        for (var i = 1; i < pts.length - 1; i++) { var d = Math.abs(pts[i].y - y); if (d < bd) { bd = d; best = pts[i].x; } }
        return bd < rs ? best : null;
      }
      function xsFor(chain) {
        var xs = {};
        chain.forEach(function (uv) {
          var u = uv[0], v = uv[1];
          var ru = jpos[u] ? jpos[u].row : rowIdx[u], rv = jpos[v] ? jpos[v].row : rowIdx[v];
          var pts = (g.edge(u, v) || {}).points || [];
          for (var k = ru + 1; k < rv; k++) { var x = nearestX(pts, rowsY[k].y); if (x != null) xs[k] = x; }
          if (jpos[v]) xs[rv] = jpos[v].x;
        });
        return xs;
      }
      function downRoute(sx, sy, rFrom, rTo, xs, tx, ty) {
        var pts = [[sx, sy]], y = gapAfter(rFrom), x = sx;
        pts.push([x, y]);
        for (var k = rFrom + 1; k < rTo; k++) {
          if (xs[k] != null) x = xs[k];
          pts.push([x, y]);
          y = gapAfter(k);
          pts.push([x, y]);
        }
        pts.push([tx, y]); pts.push([tx, ty]);
        return pts;
      }

      var routes = [];
      function addRoute(e, P, kid, fwd, kind) {
        var pts = fwd;
        if (e.layoutReverse) pts = fwd.slice().reverse();
        routes.push({ e: e, pts: simplify(pts), cat: kind });
      }
      tops.forEach(function (P) {
        var pr = rects[P];
        (K.bus[P] || []).forEach(function (k) {
          var kr = rects[k.id], chain = chainOf[P + '>' + k.id];
          var sx = cx(pr);
          if (k.e.layoutReverse) sx = clamp(cx(kr), pr.x + 10, right(pr) - 10);
          var pts = downRoute(sx, bottom(pr), rowIdx[P], rowIdx[k.id], xsFor(chain), cx(kr), kr.y);
          addRoute(k.e, P, k.id, pts, 'bus');
        });
        (K.side[P] || []).forEach(function (k) {
          var kr = rects[k.id], cr = comp[P], xsd = right(cr) + C.sideOff;
          var pts = downRoute(xsd, cy(pr), rowIdx[P], rowIdx[k.id], xsFor(chainOf[P + '>' + k.id]), cx(kr), kr.y);
          pts.unshift([right(pr), cy(pr)]);
          addRoute(k.e, P, k.id, pts, 'side');
        });
      });
      Object.keys(stacked).forEach(function (P) {
        if (assign[P] !== gi) return;
        var pr = rects[P], sx = pr.x + C.indent / 2;
        stacked[P].forEach(function (k) {
          var kr = rects[k.id];
          addRoute(k.e, P, k.id, [[sx, bottom(pr)], [sx, cy(kr)], [kr.x, cy(kr)]], 'stack');
        });
      });

      // bbox + obstacles
      var obs = [], minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      list.forEach(function (id) {
        var r = rects[id]; obs.push(r);
        minX = Math.min(minX, r.x); minY = Math.min(minY, r.y); maxX = Math.max(maxX, right(r)); maxY = Math.max(maxY, bottom(r));
      });
      routes.forEach(function (rt) {
        segs(rt.pts).forEach(function (s) {
          var r = segRect(s, 2); obs.push(r);
          minX = Math.min(minX, r.x); maxX = Math.max(maxX, right(r)); maxY = Math.max(maxY, bottom(r));
        });
      });
      return { gi: gi, rects: rects, comp: comp, routes: routes, obs: obs, rowIdx: rowIdx, rows: rowsY,
        bbox: R(minX, minY, maxX - minX, maxY - minY), mods: mods, K: K };
    }

    /* 5. packing + root */
    function pack(Ls) {
      var placed = [], offs = [];
      Ls.forEach(function (L, i) {
        var dx;
        if (i === 0) dx = -L.bbox.x;
        else {
          dx = -Infinity;
          for (var a = 0; a < placed.length; a++) {
            var A = placed[a];
            for (var b = 0; b < L.obs.length; b++) {
              var B = L.obs[b];
              if (A.y < bottom(B) + C.vGap && B.y < bottom(A) + C.vGap) {
                var need = right(A) + C.branchGap - B.x;
                if (need > dx) dx = need;
              }
            }
          }
          if (dx === -Infinity) dx = offs[i - 1] + Ls[i - 1].bbox.x + Ls[i - 1].bbox.w + C.branchGap - L.bbox.x;
        }
        offs.push(dx);
        L.obs.forEach(function (r) { placed.push(R(r.x + dx, r.y, r.w, r.h)); });
      });
      var minX = Infinity, maxX = -Infinity, maxY = 0;
      Ls.forEach(function (L, i) {
        minX = Math.min(minX, L.bbox.x + offs[i]); maxX = Math.max(maxX, right(L.bbox) + offs[i]); maxY = Math.max(maxY, bottom(L.bbox));
      });
      var rootH = root ? M[root].h + rs : 0;
      return { offs: offs, W: maxX - minX, H: maxY + rootH };
    }
    function score(p) { return Math.min(C.aspect / Math.max(1, p.W), 1 / Math.max(1, p.H)); }

    var Ls = groupIds.map(function (_, gi) { return layoutGroup(gi, {}); });
    var P0 = pack(Ls), best = score(P0);
    var searchLog = [{ step: 'base', W: Math.round(P0.W), H: Math.round(P0.H) }];

    // greedy compaction search (sink / wrap one fan at a time)
    function descendants(gi, P) {
      var out = [], seen = {}, q = [P];
      while (q.length) {
        var v = q.shift();
        lc[v].forEach(function (k) { if (!seen[k.id] && assign[k.id] === gi) { seen[k.id] = true; out.push(k.id); q.push(k.id); } });
      }
      return out;
    }
    function candidates(L) {
      var gi = L.gi, out = [];
      var bus = L.K.bus;
      var fans = Object.keys(bus).filter(function (P) { return bus[P].length >= 2 && !L.mods[P]; }).map(function (P) {
        var ds = descendants(gi, P), x1 = Infinity, x2 = -Infinity;
        ds.forEach(function (d) { var r = L.rects[d]; x1 = Math.min(x1, r.x); x2 = Math.max(x2, right(r)); });
        return { P: P, w: x2 - x1 };
      }).sort(function (a, b) { return b.w - a.w; }).slice(0, 2);
      fans.forEach(function (f) {
        var P = f.P, kids = bus[P].map(function (k) { return k.id; });
        var kidsTop = Infinity;
        kids.forEach(function (k) { kidsTop = Math.min(kidsTop, L.rects[k].y); });
        // sinking a branch head's own fan (e.g. a ministry row under the State Affairs Commission)
        // leaves a tall blank trunk at the top of the chart; only sub-fans may sink (like Figure 1's Third Bureau row).
        var sinkable = !headSet[P];
        if (sinkable) [gi - 1, gi + 1].forEach(function (nb) {
          if (nb < 0 || nb >= Ls.length) return;
          var need = bottom(Ls[nb].bbox) + rs - kidsTop;
          if (need <= 0) return;
          var k = 1 + Math.ceil(need / rs);
          out.push({ gi: gi, P: P, mod: { rows: [{ kids: kids, minlen: k }] } });
          if (k > 3) out.push({ gi: gi, P: P, mod: { rows: [{ kids: kids, minlen: Math.ceil(k / 2) }] } });
        });
        if (kids.length >= 4) {
          var half = Math.ceil(kids.length / 2), row1 = kids.slice(0, half), row2 = kids.slice(half);
          var deep = 0, pr = L.rowIdx[P];
          row1.forEach(function (k) {
            deep = Math.max(deep, L.rowIdx[k] - pr);
            descendants(gi, k).forEach(function (d) { deep = Math.max(deep, L.rowIdx[d] - pr); });
          });
          out.push({ gi: gi, P: P, mod: { rows: [{ kids: row1, minlen: 0 }, { kids: row2, minlen: Math.max(1, deep) }] } });
        }
      });
      return out;
    }
    for (var iter = 0; iter < 3; iter++) {
      var bestCand = null, bestS = best;
      Ls.forEach(function (L) {
        candidates(L).forEach(function (cand) {
          var mods = {};
          Object.keys(L.mods).forEach(function (k) { mods[k] = L.mods[k]; });
          mods[cand.P] = cand.mod;
          var L2 = layoutGroup(cand.gi, mods);
          var trial = Ls.slice(); trial[cand.gi] = L2;
          var pk = pack(trial), s = score(pk);
          if (s > bestS * 1.03) { bestS = s; bestCand = { gi: cand.gi, L: L2, P: cand.P, mod: cand.mod, W: Math.round(pk.W), H: Math.round(pk.H) }; }
        });
      });
      if (!bestCand) break;
      Ls[bestCand.gi] = bestCand.L;
      best = bestS;
      searchLog.push({ step: iter, P: bestCand.P, rows: bestCand.mod.rows.map(function (r) { return r.kids.length + '@' + r.minlen; }).join(' '), W: bestCand.W, H: bestCand.H });
    }

    /* 6. assemble in global coordinates */
    var PK = pack(Ls);
    var rects = {}, routes = [];
    Ls.forEach(function (L, i) {
      var dx = PK.offs[i];
      Object.keys(L.rects).forEach(function (id) { var r = L.rects[id]; rects[id] = R(r.x + dx, r.y, r.w, r.h); });
      L.routes.forEach(function (rt) { routes.push({ e: rt.e, cat: rt.cat, pts: rt.pts.map(function (p) { return [p[0] + dx, p[1]]; }) }); });
    });
    var routed = new Set();
    routes.forEach(function (rt) { routed.add(rt.e); });

    if (root) {
      var hs = heads.slice(0, nBranches).filter(function (h) { return h && rects[h]; });
      var midX = hs.length ? (cx(rects[hs[0]]) + cx(rects[hs[hs.length - 1]])) / 2 : 0;
      var rm = M[root];
      rects[root] = R(midX - rm.w / 2, -(rm.h + rs), rm.w, rm.h);
      var rr = rects[root];
      edges.forEach(function (e) {
        if (e.from !== root || !headSet[e.to] || e.layoutReverse) return;
        var hr = rects[e.to];
        routes.push({ e: e, cat: 'root', pts: simplify([[cx(rr), bottom(rr)], [cx(rr), -rs / 2], [cx(hr), -rs / 2], [cx(hr), hr.y]]) });
        routed.add(e);
      });
    }

    // generic router for everything else (control, cross-branch, root→non-branch, misc)
    var allRects = ids.map(function (id) { return { id: id, r: rects[id] }; });
    var existing = [];
    routes.forEach(function (rt) { existing = existing.concat(segs(rt.pts)); });
    var rest = edges.filter(function (e) { return !routed.has(e); });
    rest.sort(function (a, b) { return (a.kind === 'control' ? 0 : 1) - (b.kind === 'control' ? 0 : 1); });
    rest.forEach(function (e) {
      var pts = routeGeneric(rects[e.from], rects[e.to], e.from, e.to, allRects, existing);
      routes.push({ e: e, cat: 'cross', pts: pts });
      existing = existing.concat(segs(pts));
    });

    return { rects: rects, routes: routes, stacked: stacked, stackParent: stackParent, assign: assign,
      nGroups: groupIds.length, nBranches: nBranches, search: searchLog };
  }

  /* 7. labels, normalisation, output */
  function finish(era, lang, ids, M, T, rects, routes, frames, blockOf) {
    var stacked = T.stacked, stackParent = T.stackParent, assign = T.assign;
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    function grow(x1, y1, x2, y2) { minX = Math.min(minX, x1); minY = Math.min(minY, y1); maxX = Math.max(maxX, x2); maxY = Math.max(maxY, y2); }
    ids.forEach(function (id) { var r = rects[id]; grow(r.x, r.y, right(r), bottom(r)); });
    frames.forEach(function (f) { grow(f.x, f.y, f.x + f.w, f.y + f.h); });
    var frameIdx = {};
    frames.forEach(function (f) { frameIdx[f.id] = f.index; });
    routes.forEach(function (rt) {
      rt.pts.forEach(function (p) { grow(p[0], p[1], p[0], p[1]); });
      var e = rt.e;
      if (e.label && (e.label.zh || e.label.en)) {
        var text = (e.label[lang] || e.label.zh || e.label.en);
        var w = tw(F.label, text) + 8, h = 15, best = null, bl = -1;
        segs(rt.pts).forEach(function (s) { var l = Math.abs(s[0] - s[2]) + Math.abs(s[1] - s[3]); if (l > bl) { bl = l; best = s; } });
        if (best) {
          var lx = (best[0] + best[2]) / 2, ly = (best[1] + best[3]) / 2;
          rt.label = { text: text, x: lx - w / 2, y: ly - h / 2, w: w, h: h };
          grow(lx - w / 2, ly - h / 2, lx + w / 2, ly + h / 2);
        }
      }
    });
    if (!isFinite(minX)) { minX = minY = 0; maxX = maxY = 100; }
    var ox = C.margin - minX, oy = C.margin - minY;
    var outNodes = ids.map(function (id) {
      var r = rects[id], m = M[id];
      return { id: id, x: Math.round((r.x + ox) * 2) / 2, y: Math.round((r.y + oy) * 2) / 2, w: r.w, h: r.h,
        cat: m.cat, apt: m.apt, extra: m.extra, conf: m.conf, zh: m.zh, en: m.en,
        stackRoot: !!stacked[id], stacked: stackParent[id] != null,
        branch: blockOf[id] == null && assign[id] != null ? assign[id] : -1,
        group: blockOf[id] != null ? blockOf[id] : null,
        blockIndex: blockOf[id] != null ? frameIdx[blockOf[id]] : -1 };
    });
    var outGroups = frames.map(function (f) {
      return { id: f.id, index: f.index, x: Math.round((f.x + ox) * 2) / 2, y: Math.round((f.y + oy) * 2) / 2, w: f.w, h: f.h,
        label: f.label, note: f.note || '',
        members: ids.filter(function (id) { return blockOf[id] === f.id; }) };
    });
    var outEdges = routes.map(function (rt) {
      var e = rt.e;
      var pts = simplify(rt.pts.map(function (p) { return [p[0] + ox, p[1] + oy]; }));
      var o = { key: e.from + '|' + e.to + '|' + e.kind, from: e.from, to: e.to, kind: e.kind, conf: e.confidence || null,
        edge: e, route: rt.cat, points: pts, d: pathD(pts) };
      if (rt.label) o.label = { text: rt.label.text, x: rt.label.x + ox, y: rt.label.y + oy, w: rt.label.w, h: rt.label.h };
      return o;
    });
    return { era: era.id, nodes: outNodes, edges: outEdges, groups: outGroups,
      width: Math.ceil(maxX - minX + 2 * C.margin), height: Math.ceil(maxY - minY + 2 * C.margin),
      branchGroups: T.nGroups, branches: T.nBranches, search: T.search };
  }

  /**
   * Gutter router for an edge that is not part of a branch tree. Tries side→gutter→side routes
   * (exit S left/right, run vertically in a gap, enter T from the side facing the gap) and
   * bottom→gap→top routes; keeps the cheapest (node hits ≫ overlaps with other edges ≫ crossings, length).
   */
  function routeGeneric(S, T, sId, tId, allRects, existing) {
    var obst = allRects.filter(function (o) { return o.id !== sId && o.id !== tId; }).map(function (o) { return o.r; });
    var best = null;
    function cost(pts) {
      var ss = segs(pts), hits = 0, ov = 0, cr = 0, len = 0;
      ss.forEach(function (s) {
        len += Math.abs(s[0] - s[2]) + Math.abs(s[1] - s[3]);
        for (var i = 0; i < obst.length; i++) if (segHitsRect(s, obst[i], 5)) hits++;
        var it = segInteract(s, existing); ov += it.ov; cr += it.cr;
      });
      return { hits: hits, ov: ov, cr: cr, total: hits * 10000 + ov * 400 + cr * 12 + len };
    }
    function consider(pts) {
      var c = cost(pts);
      if (!best || c.total < best.c.total) best = { pts: pts, c: c };
    }
    function scan(lo, hi, make) {
      if (lo > hi) return;
      var step = 4, samples = [];
      for (var v = lo; v <= hi + 0.01; v += step) {
        var pts = make(v), c = cost(pts);
        samples.push({ v: v, k: c.hits * 1000 + c.ov });
      }
      // runs of equal (hits, overlaps): try the centre of each run, nudged toward the endpoints if the run is open-ended
      var i = 0;
      while (i < samples.length) {
        var j = i;
        while (j + 1 < samples.length && samples[j + 1].k === samples[i].k) j++;
        var a = samples[i].v, b = samples[j].v, mid = (a + b) / 2;
        if (b - a > 160) { consider(make(a + 24)); consider(make(b - 24)); }
        consider(make(mid));
        i = j + 1;
      }
    }
    var span0 = Math.min(S.x, T.x) - 200, span1 = Math.max(right(S), right(T)) + 200;
    [['L', 'L'], ['L', 'R'], ['R', 'L'], ['R', 'R']].forEach(function (cfg) {
      var sx = cfg[0] === 'L' ? S.x : right(S), tx = cfg[1] === 'L' ? T.x : right(T);
      var lo = span0, hi = span1;
      if (cfg[0] === 'L') hi = Math.min(hi, S.x - 12); else lo = Math.max(lo, right(S) + 12);
      if (cfg[1] === 'L') hi = Math.min(hi, T.x - 14); else lo = Math.max(lo, right(T) + 14);
      scan(lo, hi, function (gx) { return [[sx, cy(S)], [gx, cy(S)], [gx, cy(T)], [tx, cy(T)]]; });
    });
    // side exit → vertical gutter → horizontal just above (below) the target → enter from top (bottom)
    ['L', 'R'].forEach(function (side) {
      var sx = side === 'L' ? S.x : right(S);
      var lo = side === 'L' ? span0 : right(S) + 12, hi = side === 'L' ? S.x - 12 : span1;
      if (T.y > cy(S) + 30) {
        var gyT = T.y - 16;
        scan(lo, hi, function (gx) { return [[sx, cy(S)], [gx, cy(S)], [gx, gyT], [cx(T), gyT], [cx(T), T.y]]; });
      } else if (bottom(T) < cy(S) - 30) {
        var gyB = bottom(T) + 16;
        scan(lo, hi, function (gx) { return [[sx, cy(S)], [gx, cy(S)], [gx, gyB], [cx(T), gyB], [cx(T), bottom(T)]]; });
      }
    });
    if (T.y > bottom(S) + 24) {
      scan(bottom(S) + 10, T.y - 12, function (gy) { return [[cx(S), bottom(S)], [cx(S), gy], [cx(T), gy], [cx(T), T.y]]; });
    } else if (bottom(T) < S.y - 24) {
      scan(bottom(T) + 12, S.y - 10, function (gy) { return [[cx(S), S.y], [cx(S), gy], [cx(T), gy], [cx(T), bottom(T)]]; });
    } else {
      // same row (e.g. two ministries): go under or over both boxes along a free lane instead of
      // straight through the siblings in between; the x is nudged off-centre so it does not sit on the parent bus.
      var sxx = cx(S) + S.w * 0.3, txx = cx(T) + T.w * 0.3;
      var rowB = Math.max(bottom(S), bottom(T)), rowT = Math.min(S.y, T.y);
      scan(rowB + 12, rowB + 320, function (gy) { return [[sxx, bottom(S)], [sxx, gy], [txx, gy], [txx, bottom(T)]]; });
      scan(rowT - 320, rowT - 12, function (gy) { return [[sxx, S.y], [sxx, gy], [txx, gy], [txx, T.y]]; });
    }
    if (!best) {
      // overlapping boxes or no room: plain elbow
      return simplify([[cx(S), cy(S)], [cx(S), cy(T)], [cx(T) > cx(S) ? T.x : right(T), cy(T)]]);
    }
    return simplify(best.pts);
  }

  DPRK.layout = {
    computeLayout: computeLayout,
    clearCache: function () { cache = {}; },
    measure: tw,
    wrap: wrap,
    nodeInfo: nodeInfo,
    fonts: F,
    FONT_STACK: FONT_STACK,
    config: C
  };
})();

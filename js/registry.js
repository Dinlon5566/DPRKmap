/*
 * js/registry.js — DPRK 全域資料登錄器（瀏覽器與 node 驗證器共用）
 *
 * 瀏覽器：以一般 <script> 載入，定義 window.DPRK。
 * Node：  global.DPRK = require('./js/registry.js');  之後 require 資料檔即可。
 *
 * 資料檔一律使用裸識別字 DPRK（不要寫 window.DPRK），不得使用 fetch / import / export。
 * 契約全文見 data/_schema.md。
 */
(function (root) {
  'use strict';

  // 若已存在（例如被載入兩次），沿用同一個實例，避免資料遺失。
  if (root.DPRK && root.DPRK.__isRegistry) {
    if (typeof module !== 'undefined' && module.exports) module.exports = root.DPRK;
    return;
  }

  var hasOwn = Object.prototype.hasOwnProperty;

  var DPRK = {
    __isRegistry: true,
    version: 1,

    /** 列舉值（驗證器與前端共用）。 */
    enums: {
      category: ['leader', 'organ', 'apt', 'it', 'mixed', 'front', 'university', 'finance', 'foreign'],
      confidence: ['confirmed', 'reported', 'disputed', 'inferred'],
      edgeKind: ['confirmed', 'inferred', 'control'],
      sourceType: ['un', 'doj', 'ofac', 'gov', 'vendor', 'media', 'academic', 'testimony', 'notes'],
      legalKind: ['indictment', 'complaint', 'sanction', 'advisory', 'reward', 'court'],
      patchFields: ['timeline', 'ttps', 'legal', 'intel', 'aliases', 'related', 'sources', 'profiles', 'malware',
        'incidents', 'targets', 'locations', 'people'],
      targetKind: ['sector', 'region'],
      personStatus: ['sanctioned', 'indicted', 'both', 'official'],
      profileKind: ['mitre', 'malpedia', 'etda', 'misp', 'other'],
      malwareKind: ['backdoor', 'rat', 'loader', 'downloader', 'stealer', 'ransomware', 'wiper', 'tool', 'other'],
      sourcePrefix: ['msmt-', 'notes-', 'poe-', 'unsc-', 'doj-', 'ofac-', 'nis-', 'hp-', 'army-',
        'mandiant-', 'rf-', 'reuters-', 'dailynk-', 'book-', 'other-']
    },

    /** 執行期設定（前端可改）。 */
    config: { stacks: true, extras: true, carried: true },   // extras：顯示 Figure 1 沒畫的節點（預設顯示，點線外框）

    /** 目錄：id → 物件。請透過 add* 寫入，勿直接改。 */
    sources: {},
    entities: {},
    eras: {},

    /** addPatch / addTimeline 的待套用補丁：[{entityId, patch, order}] */
    patches: [],

    /** finalize() 發現但不致命的問題（例如 addPatch 指向不存在的實體）。 */
    problems: [],

    finalized: false
  };

  function isObj(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }

  /** DPRK.addSources({ "msmt-2025-2": {title, publisher, date, url?, type}, ... }) */
  DPRK.addSources = function (obj) {
    if (!isObj(obj)) throw new Error('addSources expects an object keyed by source id');
    Object.keys(obj).forEach(function (id) {
      if (hasOwn.call(DPRK.sources, id)) throw new Error('duplicate source id: ' + id);
      var s = obj[id];
      if (!isObj(s)) throw new Error('source ' + id + ' must be an object');
      s.id = id;
      DPRK.sources[id] = s;
    });
    DPRK.finalized = false;
    return DPRK;
  };

  /** DPRK.addEntities({ "rgb": {names, category, descriptions, sources, ...}, ... }) */
  DPRK.addEntities = function (obj) {
    if (!isObj(obj)) throw new Error('addEntities expects an object keyed by entity id');
    Object.keys(obj).forEach(function (id) {
      if (hasOwn.call(DPRK.entities, id)) throw new Error('duplicate entity id: ' + id);
      var e = obj[id];
      if (!isObj(e)) throw new Error('entity ' + id + ' must be an object');
      e.id = id;
      DPRK.entities[id] = e;
    });
    DPRK.finalized = false;
    return DPRK;
  };

  /** DPRK.addEra({ id: "2025", order: 4, ... }) — id 必須是字串。 */
  DPRK.addEra = function (era) {
    if (!isObj(era)) throw new Error('addEra expects an era object');
    if (typeof era.id !== 'string' || !era.id) throw new Error('era id must be a non-empty string');
    if (hasOwn.call(DPRK.eras, era.id)) throw new Error('duplicate era id: ' + era.id);
    DPRK.eras[era.id] = era;
    DPRK.finalized = false;
    return DPRK;
  };

  /**
   * DPRK.addPatch("rgb", { timeline?, ttps?, legal?, intel?, aliases?, related? })
   * 讓非擁有者替別人的實體追加陣列欄位；finalize() 時才合併（完全相同的項目去重），
   * 所以實體可晚於呼叫才登錄。其他欄位一律 throw。
   */
  DPRK.addPatch = function (entityId, patch) {
    if (typeof entityId !== 'string' || !entityId) throw new Error('addPatch expects an entity id string');
    if (!isObj(patch)) throw new Error('addPatch(' + entityId + ') expects an object');
    var clean = {};
    Object.keys(patch).forEach(function (k) {
      if (DPRK.enums.patchFields.indexOf(k) < 0) throw new Error('addPatch(' + entityId + '): field "' + k + '" is not patchable');
      if (!Array.isArray(patch[k])) throw new Error('addPatch(' + entityId + '): ' + k + ' must be an array');
      clean[k] = patch[k].slice();
    });
    DPRK.patches.push({ entityId: entityId, patch: clean, order: DPRK.patches.length });
    DPRK.finalized = false;
    return DPRK;
  };

  /** DPRK.addTimeline(id, events) ≡ DPRK.addPatch(id, { timeline: events }) */
  /**
   * DPRK.addFacts('rgb', { founded?: '2009-02', dissolved?: '2015', more?: {zh, en}, sources?: [...] })
   * Background for entities owned by another file: fills a missing founded / dissolved date and appends one
   * extra description paragraph. `sources` are added to the entity's source list.
   */
  DPRK.facts = {};
  DPRK.addFacts = function (entityId, f) {
    if (typeof entityId !== 'string' || !entityId || !isObj(f)) throw new Error('addFacts(id, {founded?, dissolved?, more?, sources?})');
    (DPRK.facts[entityId] = DPRK.facts[entityId] || []).push(f);
    if (Array.isArray(f.sources) && f.sources.length) DPRK.addPatch(entityId, { sources: f.sources });
    DPRK.finalized = false;
    return DPRK;
  };

  /**
   * DPRK.addCarried('2016-2023', [{ id: 'cabinet', from?: 'leader', reverse?: true, extra?: true, note?: {zh, en} }, ...], { note: {zh, en} })
   * Units that an earlier era shows, that no source reports as dissolved, and that the named era has no source for.
   * While DPRK.config.carried is true (the default; there is no reader-facing control), finalize() adds each one to
   * the era as a node flagged `carried: true` with confidence "inferred", plus one inferred edge from its parent.
   * Sources are copied from the most recent earlier era that shows the unit. `from` (the parent) defaults to that era's parent. `reverse` draws the edge child → parent with layoutReverse,
   * as training institutions are drawn; it is taken from the earlier edge when there is one.
   * An item is skipped when the era already lists the unit. Problems are reported through DPRK.problems.
   */
  DPRK.carried = [];
  DPRK.addCarried = function (eraId, items, opts) {
    if (typeof eraId !== 'string' || !eraId || !Array.isArray(items)) throw new Error('addCarried(eraId, [{id, from?}], {note})');
    DPRK.carried.push({ eraId: eraId, items: items, note: opts && opts.note });
    DPRK.finalized = false;
    return DPRK;
  };

  function applyCarried() {
    var eras = DPRK.erasSorted();
    eras.forEach(function (era) {
      era.nodes = (era.nodes || []).filter(function (n) { return !(n && n.carried); });
      era.edges = (era.edges || []).filter(function (e) { return !(e && e.carried); });
    });
    if (!DPRK.config.carried) return;
    function nodeIn(era, id) { for (var i = 0; i < era.nodes.length; i++) if (era.nodes[i].id === id) return era.nodes[i]; return null; }
    eras.forEach(function (era, idx) {
      DPRK.carried.forEach(function (c) {
        if (c.eraId !== era.id) return;
        c.items.forEach(function (it) {
          var tag = 'addCarried ' + era.id + ' / ' + (it && it.id) + ': ';
          if (!isObj(it) || !DPRK.entity(it.id)) { DPRK.problems.push(tag + 'entity not found'); return; }
          if (nodeIn(era, it.id)) return;                       // the era has its own sources for the unit
          var prevEra = null, prev = null;
          for (var k = idx - 1; k >= 0 && !prev; k--) { prev = nodeIn(eras[k], it.id); if (prev) prevEra = eras[k]; }
          if (!prev) { DPRK.problems.push(tag + 'no earlier era shows this unit'); return; }
          var from = it.from, prevEdge = null;
          (prevEra.edges || []).forEach(function (e) {
            if (e.kind === 'control') return;
            var up = e.layoutReverse ? (e.from === it.id ? e.to : null) : (e.to === it.id ? e.from : null);
            if (!up) return;
            if (from ? up === from : (!prevEdge && nodeIn(era, up))) prevEdge = e;
          });
          var rev = !!(it.reverse || (prevEdge && prevEdge.layoutReverse));
          if (!from && prevEdge) from = prevEdge.layoutReverse ? prevEdge.to : prevEdge.from;
          if (!from || !nodeIn(era, from)) { DPRK.problems.push(tag + 'parent ' + (from || '(none)') + ' is not in the era'); return; }
          var note = it.note || c.note;
          var node = { id: it.id, carried: true, confidence: 'inferred', sources: (prev.sources || []).slice() };
          if (it.extra) node.extra = true;
          if (note) node.note = note;
          era.nodes.push(node);
          var es = prevEdge && Array.isArray(prevEdge.sources) && prevEdge.sources.length ? prevEdge.sources : (prev.sources || []);
          var edge = rev ? { from: it.id, to: from, layoutReverse: true } : { from: from, to: it.id };
          edge.kind = 'inferred'; edge.confidence = 'inferred'; edge.carried = true; edge.sources = es.slice();
          era.edges.push(edge);
        });
      });
    });
    DPRK.carried.forEach(function (c) { if (!DPRK.era(c.eraId)) DPRK.problems.push('addCarried target era not found: ' + c.eraId); });
  }

  /**
   * DPRK.addCodenames('kimsuky', [{ name: 'Emerald Sleet', by: 'Microsoft', note?: {zh, en}, sources: [...] }, ...])
   * Vendor code names for an entity, with the vendor that coined each one. Kept apart from `aliases`
   * (which stay plain strings for search); finalize() also adds every code name to the entity's aliases.
   */
  DPRK.codenames = [];
  DPRK.addCodenames = function (entityId, list) {
    if (typeof entityId !== 'string' || !entityId) throw new Error('addCodenames expects an entity id string');
    if (!Array.isArray(list)) throw new Error('addCodenames(' + entityId + ') expects an array');
    list.forEach(function (c) {
      if (!isObj(c) || typeof c.name !== 'string' || !c.name || typeof c.by !== 'string' || !c.by) {
        throw new Error('addCodenames(' + entityId + '): each item needs name and by');
      }
      DPRK.codenames.push({ entityId: entityId, name: c.name, by: c.by, note: c.note, sources: Array.isArray(c.sources) ? c.sources.slice() : [] });
    });
    DPRK.addPatch(entityId, { aliases: list.map(function (c) { return c.name; }) });
    DPRK.finalized = false;
    return DPRK;
  };

  /**
   * DPRK.codenameList(entityId?) — code names with duplicates merged: one item per entityId + name
   * (name compared case-insensitively), in registration order. Returns
   * [{ entityId, name, by: [vendor, ...], note, sources }]; `by` keeps every vendor that registered the
   * name, the first `note` wins, `sources` are the union. With an entityId, only that entity's names.
   * Items whose entity does not exist are left out (the validator reports them as E17).
   */
  DPRK.codenameList = function (entityId) {
    var out = [], byKey = {};
    DPRK.codenames.forEach(function (c) {
      if (entityId && c.entityId !== entityId) return;
      if (!hasOwn.call(DPRK.entities, c.entityId)) return;
      var k = c.entityId + '|' + String(c.name).toLowerCase();
      var item = byKey[k];
      if (!item) {
        item = byKey[k] = { entityId: c.entityId, name: c.name, by: [], note: c.note, sources: [] };
        out.push(item);
      }
      if (item.by.indexOf(c.by) < 0) item.by.push(c.by);
      if (!item.note && c.note) item.note = c.note;
      var seen = {};
      item.sources.forEach(function (s) { seen[key(s)] = true; });
      (c.sources || []).forEach(function (s) { if (!seen[key(s)]) { seen[key(s)] = true; item.sources.push(s); } });
    });
    return out;
  };

  /** DPRK.setKo({ id: '한글 이름', ... }) — supplies a Korean name for entities that have none (applied at finalize). */
  DPRK.koNames = {};
  DPRK.setKo = function (map) {
    if (!isObj(map)) throw new Error('setKo expects an object keyed by entity id');
    Object.keys(map).forEach(function (id) { if (typeof map[id] === 'string' && map[id]) DPRK.koNames[id] = map[id]; });
    DPRK.finalized = false;
    return DPRK;
  };

  DPRK.addTimeline = function (entityId, events) {
    if (!Array.isArray(events)) throw new Error('addTimeline(' + entityId + ') expects an array of events');
    return DPRK.addPatch(entityId, { timeline: events });
  };

  /** 依 order 排序的時代陣列（order 相同時依 id）。 */
  DPRK.erasSorted = function () {
    return Object.keys(DPRK.eras).map(function (k) { return DPRK.eras[k]; }).sort(function (a, b) {
      var d = (a.order || 0) - (b.order || 0);
      return d !== 0 ? d : (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    });
  };

  DPRK.entity = function (id) { return hasOwn.call(DPRK.entities, id) ? DPRK.entities[id] : null; };
  DPRK.era = function (id) { id = String(id); return hasOwn.call(DPRK.eras, id) ? DPRK.eras[id] : null; };
  DPRK.source = function (id) {
    if (isObj(id)) id = id.id;               // 允許 {id, loc} 引用
    return hasOwn.call(DPRK.sources, id) ? DPRK.sources[id] : null;
  };

  function key(x) { try { return JSON.stringify(x); } catch (e) { return String(Math.random()); } }

  /**
   * 套用 addPatch 補丁（陣列合併、完全相同者去重）、補預設空陣列、timeline 依日期穩定排序；
   * 回傳 erasSorted()。冪等：各實體的原始陣列保存在不可列舉的 _base，重複呼叫結果相同。
   * addPatch 指向不存在的實體 → 記入 DPRK.problems（validator 報 E14；瀏覽器 console.error）。
   */
  DPRK.finalize = function () {
    DPRK.problems = [];
    var fields = DPRK.enums.patchFields;
    var ids = Object.keys(DPRK.entities);
    ids.forEach(function (id) {
      var e = DPRK.entities[id];
      if (!e._base) {
        var base = {};
        fields.forEach(function (k) { base[k] = Array.isArray(e[k]) ? e[k].slice() : (e[k] === undefined ? [] : e[k]); });
        Object.defineProperty(e, '_base', { value: base, enumerable: false, writable: true, configurable: true });
      }
      fields.forEach(function (k) { e[k] = Array.isArray(e._base[k]) ? e._base[k].slice() : e._base[k]; });
      if (!Array.isArray(e.sanctions)) e.sanctions = [];
      // addFacts: founded / dissolved fill gaps only; `more` paragraphs are appended to the description (idempotent)
      if (!e._baseDesc) Object.defineProperty(e, '_baseDesc', { value: { zh: e.descriptions && e.descriptions.zh, en: e.descriptions && e.descriptions.en, founded: e.founded, dissolved: e.dissolved }, enumerable: false });
      e.founded = e._baseDesc.founded; e.dissolved = e._baseDesc.dissolved;
      if (e.descriptions) { e.descriptions.zh = e._baseDesc.zh; e.descriptions.en = e._baseDesc.en; }
      (DPRK.facts[id] || []).forEach(function (f) {
        if (f.founded && !e.founded) e.founded = f.founded;
        if (f.dissolved && !e.dissolved) e.dissolved = f.dissolved;
        if (f.more && f.more.zh && f.more.en && e.descriptions) { e.descriptions.zh += '\n\n' + f.more.zh; e.descriptions.en += '\n\n' + f.more.en; }
      });
    });
    Object.keys(DPRK.facts).forEach(function (id) { if (!DPRK.entity(id)) DPRK.problems.push('addFacts target not found: ' + id); });
    DPRK.patches.forEach(function (p) {
      var e = DPRK.entity(p.entityId);
      if (!e) { DPRK.problems.push('addPatch/addTimeline target not found: ' + p.entityId); return; }
      Object.keys(p.patch).forEach(function (k) {
        if (!Array.isArray(e[k])) e[k] = [];
        var seen = {};
        e[k].forEach(function (x) { seen[key(x)] = true; });
        p.patch[k].forEach(function (x) { var kk = key(x); if (!seen[kk]) { seen[kk] = true; e[k].push(x); } });
      });
    });
    // 近似重複合併：不同資料檔常對同一件事各記一筆（例如 C 與 E 都寫了 UNSCR 2270 列名）。
    // legal 以 date+kind、ttps 以 MITRE id、timeline 以 date 為鍵；保留第一筆（擁有者的），來源取聯集，缺的 summary/note 補上。
    function mergeNear(list, keyOf) {
      if (!Array.isArray(list) || list.length < 2) return list;
      var out = [], byKey = {};
      list.forEach(function (x) {
        var k = keyOf(x);
        if (k == null || !byKey[k]) { if (k != null) byKey[k] = x; out.push(x); return; }
        var first = byKey[k], seen = {};
        first.sources = Array.isArray(first.sources) ? first.sources.slice() : [];
        first.sources.forEach(function (s) { seen[key(s)] = true; });
        (x.sources || []).forEach(function (s) { if (!seen[key(s)]) { seen[key(s)] = true; first.sources.push(s); } });
        ['summary', 'note', 'jurisdiction'].forEach(function (f) { if (first[f] == null && x[f] != null) first[f] = x[f]; });
      });
      return out;
    }
    ids.forEach(function (id) {
      var e = DPRK.entities[id];
      e.legal = mergeNear(e.legal, function (l) { return l && l.date ? String(l.date) + '|' + (l.kind || '') : null; });
      e.ttps = mergeNear(e.ttps, function (t) { return t && t.id ? String(t.id) : null; });
      e.timeline = mergeNear(e.timeline, function (ev) { return ev && ev.date ? String(ev.date) : null; });
      e.profiles = mergeNear(e.profiles, function (p) { return p && p.kind && p.id ? p.kind + '|' + String(p.id).toLowerCase() : null; });
      e.malware = mergeNear(e.malware, function (m) { return m && m.name ? String(m.name).toLowerCase() : null; });
      e.incidents = mergeNear(e.incidents, function (x) { return x && x.date && x.name && x.name.en ? String(x.date).slice(0, 7) + '|' + String(x.name.en).toLowerCase() : null; });
      e.targets = mergeNear(e.targets, function (x) { return x && x.kind && x.name && x.name.en ? x.kind + '|' + String(x.name.en).toLowerCase() : null; });
      e.locations = mergeNear(e.locations, function (x) { return x && x.place && x.place.en ? String(x.place.en).toLowerCase() : null; });
      e.people = mergeNear(e.people, function (x) { return x && x.name ? String(x.name).toLowerCase() : null; });
      if (!e.names.ko && hasOwn.call(DPRK.koNames, id)) e.names.ko = DPRK.koNames[id];
    });
    ids.forEach(function (id) {
      var tl = DPRK.entities[id].timeline;
      if (!Array.isArray(tl)) return;
      // 穩定排序：日期字串 YYYY / YYYY-MM / YYYY-MM-DD 可字典序比較
      var idx = tl.map(function (ev, i) { return { ev: ev, i: i }; });
      idx.sort(function (a, b) {
        var da = String((a.ev && a.ev.date) || ''), db = String((b.ev && b.ev.date) || '');
        return da < db ? -1 : da > db ? 1 : a.i - b.i;
      });
      DPRK.entities[id].timeline = idx.map(function (x) { return x.ev; });
    });
    applyCarried();
    if (DPRK.problems.length && typeof console !== 'undefined' && typeof window !== 'undefined') {
      DPRK.problems.forEach(function (m) { console.error('[DPRK] ' + m); });
    }
    DPRK.finalized = true;
    return DPRK.erasSorted();
  };

  root.DPRK = DPRK;
  if (typeof module !== 'undefined' && module.exports) module.exports = DPRK;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));

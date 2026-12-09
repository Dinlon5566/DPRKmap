#!/usr/bin/env node
/*
 * scripts/validate.js — DPRKmap 資料驗證器（node、零相依）
 *
 *   node scripts/validate.js            驗證正式資料（data/ 下依序載入，並比對 index.html）
 *   node scripts/validate.js --fixture  只驗證 data/_fixture.js
 *
 * 任何錯誤 → exit 1。契約見 data/_schema.md。
 *
 * 錯誤：
 *   E00 資料檔載入失敗（語法錯誤、執行期例外）／零個資料檔被載入
 *   E01 names / descriptions 缺 zh 或 en
 *   E02 列舉值不合法（category、confidence、edge kind、source type）；sanctions 缺 ref/date
 *   E03 sources 為空或引用不存在的來源 id；來源缺必填欄位；timeline 事件缺 date/zh/en；日期格式錯
 *   E04 era 必填欄位缺漏；branches ⊄ nodes；root ∉ nodes；order 重複；雙語欄位不完整
 *   E05 node / changes / related 引用的實體 id 不在目錄；時代內 node 重複
 *   E06 edge 端點不在 era.nodes、kind 不在列舉、重複邊（同 from→to）
 *   E07 孤兒節點（root 以外沒有任何版面父節點）；root 有非 control 的入邊
 *   E08 環（以版面方向計，尊重 layoutReverse）
 *   E09 非 "2025" 時代的 node / edge 缺 sources 或 confidence；
 *       "2025" 時代中 extra 節點、及連到 extra 節點的邊也必須有 sources 與 confidence
 *   E10 非第一個時代缺 changesFromPrevious 或項目缺 zh/en
 *   E11 跨檔重複 id（registry throw）
 *   E12 ttps / legal / intel 項目缺必填欄位、legal.kind 不在列舉、或來源 id 無法解析
 *   E13 index.html 的 data/*.js script 清單與本檔 DATA_FILES 不一致
 *   E14 addPatch / addTimeline 指向不存在的實體
 *   E15 資料檔含禁用語法（window.DPRK、fetch(、import、export、require(）
 *   E16 獨立區塊（era.groups）結構錯誤、邊跨越區塊與組織樹、區塊節點缺 sources／confidence
 *   E17 addCodenames：目標實體不存在、sources 為空或引用不存在的來源 id、note 缺 zh/en
 * 警告：
 *   W00 資料檔尚不存在（略過）
 *   W01 目錄中的實體未被任何時代使用
 *   W02 實體缺 names.ko（apt 與 foreign 類不計：廠商代號與外國實體沒有韓文名稱）
 *   W03 edge 有 note 但無 confidence
 *   W04 confidence 為 disputed 但無 note
 *   W05 apt 類實體沒有 ttps
 *   W06 非 extra 節點的版面父節點全是 extra 節點（關閉 extras 時會變孤兒）
 *   W07 timeline 事件缺 sources 或 confidence
 *   W08 來源 id 前綴不在清單
 *   W09 apt 類實體沒有威脅情資檔案（profiles）
 *   W10 era.groups 定義的區塊沒有任何節點
 *   W11 跨時代信心升級：同一條 from→to 的邊，較晚時代的信心高於上一次出現時，
 *       而較晚時代的那條邊沒有自己的 sources（"2025" 時代未寫 confidence 視為 confirmed）
 *   W12 已確認的事件（confidence 為 confirmed 或未寫）沒有任何 un／doj／ofac／gov 類來源
 *   W13 同一實體的同一廠商代號被不同的 by 登錄
 *   W14 實體在某個時代缺席，但前後的時代都有（中間缺席）
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FIXTURE = process.argv.includes('--fixture');

// 與 index.html 的 data/ script 順序一致（契約）。
const DATA_FILES = [
  'data/sources-msmt.js',
  'data/sources-historical.js',
  'data/sources-era3.js',
  'data/entities-core.js',
  'data/entities-historical.js',
  'data/entities-era3.js',
  'data/entities-additions.js',
  'data/entities-groups.js',
  'data/entities-clusters.js',
  'data/sources-intel.js',
  'data/sources-corroboration.js',
  'data/sources-ops.js',
  'data/sources-additions.js',
  'data/sources-groups.js',
  'data/sources-enrich.js',
  'data/sources-clusters.js',
  'data/sources-history-apt.js',
  'data/intel-apt.js',
  'data/corroboration.js',
  'data/ops.js',
  'data/enrich.js',
  'data/history-apt.js',
  'data/sources-reorg.js',
  'data/reorg.js',
  'data/sources-crypto-2026.js',
  'data/crypto-2026.js',
  'data/sources-official-2026.js',
  'data/official-2026.js',
  'data/sources-vendor-2026.js',
  'data/vendor-2026.js',
  'data/sources-background.js',
  'data/background.js',
  'data/sources-codenames.js',
  'data/codenames.js',
  'data/sources-ops-history.js',
  'data/ops-history.js',
  'data/names-ko.js',
  'data/era-1-pre2009.js',
  'data/era-2-2009-2015.js',
  'data/era-3-2016-2023.js',
  'data/era-4-2025.js',
  'data/carried.js'
];
const FIXTURE_FILES = ['data/_fixture.js'];

const errors = [];
const warnings = [];
const err = (code, msg) => errors.push(code + ' ' + msg);
const warn = (code, msg) => warnings.push(code + ' ' + msg);

global.DPRK = require('../js/registry.js');
const DPRK = global.DPRK;
const E = DPRK.enums;

// ---------- 載入 ----------
const FORBIDDEN = [
  [/\bwindow\.DPRK\b/, 'window.DPRK'],
  [/\bfetch\s*\(/, 'fetch('],
  [/^\s*import\b/m, 'import'],
  [/\bimport\s*\(/, 'import('],
  [/^\s*export\b/m, 'export'],
  [/\bmodule\.exports\b/, 'module.exports'],
  [/\brequire\s*\(/, 'require(']
];

const files = FIXTURE ? FIXTURE_FILES : DATA_FILES;
let loaded = 0;
for (const rel of files) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) { warn('W00', rel + ': file not found yet, skipped'); continue; }
  const text = fs.readFileSync(abs, 'utf8');
  for (const [re, name] of FORBIDDEN) if (re.test(text)) err('E15', rel + ': forbidden token "' + name + '"');
  try {
    require(abs);
    loaded++;
  } catch (e) {
    const msg = (e && e.message) || String(e);
    if (/^duplicate /.test(msg)) err('E11', rel + ': ' + msg);
    else {
      const where = e && e.stack ? (e.stack.split('\n').find(l => l.includes(rel.replace('/', path.sep)) || l.includes(rel)) || '').trim() : '';
      err('E00', rel + ': ' + msg + (where ? ' (' + where + ')' : ''));
    }
  }
}
if (loaded === 0) err('E00', 'no data files loaded (' + (FIXTURE ? 'fixture missing' : 'no data files yet') + ')');

// ---------- index.html 比對 ----------
if (!FIXTURE) {
  const idx = path.join(ROOT, 'index.html');
  if (!fs.existsSync(idx)) err('E13', 'index.html not found');
  else {
    const html = fs.readFileSync(idx, 'utf8').replace(/<!--[\s\S]*?-->/g, m => m.includes('<script') ? '' : m);
    const listed = [];
    const re = /<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi;
    let m;
    while ((m = re.exec(html))) {
      const src = m[1].replace(/^\.\//, '');
      if (/^data\//.test(src) && !/^data\/_fixture\.js$/.test(src)) listed.push(src);
    }
    if (JSON.stringify(listed) !== JSON.stringify(DATA_FILES)) {
      err('E13', 'index.html data/ scripts differ from DATA_FILES\n      index.html: ' + listed.join(', ') + '\n      expected:   ' + DATA_FILES.join(', '));
    }
  }
}

// ---------- finalize ----------
let eras = [];
try { eras = DPRK.finalize(); } catch (e) { err('E00', 'finalize() threw: ' + e.message); }
for (const p of DPRK.problems || []) err('E14', p);

// ---------- 工具 ----------
const has = (o, k) => o != null && Object.prototype.hasOwnProperty.call(o, k);
const nonEmptyStr = s => typeof s === 'string' && s.trim().length > 0;
const bilingual = o => o != null && typeof o === 'object' && nonEmptyStr(o.zh) && nonEmptyStr(o.en);
const DATE_RE = /^\d{4}(-\d{2}(-\d{2})?)?$/;
const srcId = s => (s && typeof s === 'object') ? s.id : s;

function checkSourceRefs(where, list, required, code) {
  code = code || 'E03';
  if (list === undefined || list === null) { if (required) err(code, where + ': sources missing'); return; }
  if (!Array.isArray(list)) { err(code, where + ': sources must be an array'); return; }
  if (required && list.length === 0) err(code, where + ': sources empty');
  for (const s of list) {
    const id = srcId(s);
    if (!nonEmptyStr(id)) err(code, where + ': invalid source reference ' + JSON.stringify(s));
    else if (!has(DPRK.sources, id)) err(code, where + ': unknown source id "' + id + '"');
  }
}
function checkConfidence(where, c) {
  if (c !== undefined && !E.confidence.includes(c)) err('E02', where + ': confidence "' + c + '" not in ' + E.confidence.join('|'));
}

// ---------- 來源 ----------
for (const id of Object.keys(DPRK.sources)) {
  const s = DPRK.sources[id];
  const w = 'source ' + id;
  if (!E.sourcePrefix.some(p => id.startsWith(p))) warn('W08', w + ': id prefix not in ' + E.sourcePrefix.join(' '));
  for (const k of ['title', 'publisher', 'date']) if (!nonEmptyStr(s[k])) err('E03', w + ': missing ' + k);
  if (nonEmptyStr(s.date) && !DATE_RE.test(s.date)) err('E03', w + ': date "' + s.date + '" not YYYY[-MM[-DD]]');
  if (!E.sourceType.includes(s.type)) err('E02', w + ': type "' + s.type + '" not in ' + E.sourceType.join('|'));
}

// ---------- 實體 ----------
const noKo = [];
for (const id of Object.keys(DPRK.entities)) {
  const e = DPRK.entities[id];
  const w = 'entity ' + id;
  if (!e.names || !nonEmptyStr(e.names.zh) || !nonEmptyStr(e.names.en)) err('E01', w + ': names.zh / names.en required');
  if (!e.descriptions || !nonEmptyStr(e.descriptions.zh) || !nonEmptyStr(e.descriptions.en)) err('E01', w + ': descriptions.zh / descriptions.en required');
  if (e.names && !nonEmptyStr(e.names.ko) && e.category !== 'apt' && e.category !== 'foreign') noKo.push(id);
  if (e.short !== undefined && !bilingual(e.short)) err('E01', w + ': short must have zh and en');
  if (!E.category.includes(e.category)) err('E02', w + ': category "' + e.category + '" not in ' + E.category.join('|'));
  if (!Array.isArray(e.aliases)) err('E02', w + ': aliases must be an array');
  for (const [i, s] of (e.sanctions || []).entries()) {
    if (!s || !nonEmptyStr(s.ref) || !nonEmptyStr(s.date)) err('E02', w + ': sanctions[' + i + '] missing ref/date');
    else if (!DATE_RE.test(s.date)) err('E03', w + ': sanctions[' + i + '].date "' + s.date + '" not YYYY[-MM[-DD]]');
  }
  for (const k of ['founded', 'dissolved']) if (e[k] !== undefined && e[k] !== null && !(nonEmptyStr(e[k]) && DATE_RE.test(e[k]))) err('E03', w + ': ' + k + ' "' + e[k] + '" not YYYY[-MM[-DD]]');
  checkSourceRefs(w, e.sources, true);
  for (const [i, ev] of (e.timeline || []).entries()) {
    const tw = w + ' timeline[' + i + '] (' + (ev && ev.date) + ')';
    if (!ev || !nonEmptyStr(ev.date) || !nonEmptyStr(ev.zh) || !nonEmptyStr(ev.en)) { err('E03', tw + ': date/zh/en required'); continue; }
    if (!DATE_RE.test(ev.date)) err('E03', tw + ': date not YYYY[-MM[-DD]]');
    if (!Array.isArray(ev.sources) || ev.sources.length === 0 || !ev.confidence) warn('W07', tw + ': missing sources or confidence');
    checkSourceRefs(tw, ev.sources, false);
    checkConfidence(tw, ev.confidence);
  }
  // 修訂 1：ttps / legal / intel（選填；存在時檢查結構）
  for (const k of ['ttps', 'legal', 'intel']) {
    if (e[k] !== undefined && !Array.isArray(e[k])) { err('E12', w + ': ' + k + ' must be an array'); e[k] = []; }
  }
  for (const [i, t] of (e.ttps || []).entries()) {
    const tw = w + ' ttps[' + i + ']';
    if (!t || !bilingual(t.name)) err('E12', tw + ': name.zh / name.en required');
    if (t && t.id !== undefined && !/^T\d{4}(\.\d{3})?$/.test(t.id)) err('E12', tw + ': id "' + t.id + '" not a MITRE ATT&CK technique id (T####[.###])');
    if (t && t.note !== undefined && !bilingual(t.note)) err('E12', tw + ': note must have zh and en');
    checkSourceRefs(tw, t && t.sources, true, 'E12');
  }
  for (const [i, l] of (e.legal || []).entries()) {
    const lw = w + ' legal[' + i + ']';
    if (!l || !E.legalKind.includes(l.kind)) err('E12', lw + ': kind "' + (l && l.kind) + '" not in ' + E.legalKind.join('|'));
    if (!l || !nonEmptyStr(l.title)) err('E12', lw + ': title required');
    if (!l || !nonEmptyStr(l.date) || !DATE_RE.test(l.date)) err('E12', lw + ': date required as YYYY[-MM[-DD]]');
    if (l && l.summary !== undefined && !bilingual(l.summary)) err('E12', lw + ': summary must have zh and en');
    checkSourceRefs(lw, l && l.sources, true, 'E12');
  }
  for (const [i, it] of (e.intel || []).entries()) {
    const iw = w + ' intel[' + i + ']';
    if (!it || !bilingual(it.summary)) err('E12', iw + ': summary.zh / summary.en required');
    if (it && it.date !== undefined && !(nonEmptyStr(it.date) && DATE_RE.test(it.date))) err('E12', iw + ': date not YYYY[-MM[-DD]]');
    if (it && it.kind !== undefined && it.kind !== 'single-source') err('E12', iw + ': kind must be "single-source" when present');
    if (it && it.see !== undefined && !DPRK.entity(it.see)) err('E12', iw + ': see "' + it.see + '" is not an entity id');
    checkSourceRefs(iw, it && it.sources, true, 'E12');
  }
  if (e.category === 'apt' && !(Array.isArray(e.ttps) && e.ttps.length)) warn('W05', w + ': apt entity without ttps');
  // 第 10 節：profiles / malware（選填；存在時檢查結構）
  for (const k of ['profiles', 'malware']) {
    if (e[k] !== undefined && !Array.isArray(e[k])) { err('E12', w + ': ' + k + ' must be an array'); e[k] = []; }
  }
  for (const [i, p] of (e.profiles || []).entries()) {
    const pw = w + ' profiles[' + i + ']';
    if (!p || !E.profileKind.includes(p.kind)) err('E12', pw + ': kind "' + (p && p.kind) + '" not in ' + E.profileKind.join('|'));
    if (!p || !nonEmptyStr(p.id)) err('E12', pw + ': id required');
    if (!p || !nonEmptyStr(p.name)) err('E12', pw + ': name required');
    if (!p || !/^https?:\/\//.test(String(p.url || ''))) err('E12', pw + ': url must be http(s)');
    if (p && p.note !== undefined && !bilingual(p.note)) err('E12', pw + ': note must have zh and en');
    if (p && p.see !== undefined && !DPRK.entity(p.see)) err('E12', pw + ': see "' + p.see + '" is not an entity id');
  }
  for (const [i, m] of (e.malware || []).entries()) {
    const mw = w + ' malware[' + i + ']';
    if (!m || !nonEmptyStr(m.name)) err('E12', mw + ': name required');
    if (m && m.kind !== undefined && !E.malwareKind.includes(m.kind)) err('E12', mw + ': kind "' + m.kind + '" not in ' + E.malwareKind.join('|'));
    if (m && m.mitre !== undefined && !/^S\d{4}$/.test(m.mitre)) err('E12', mw + ': mitre "' + m.mitre + '" not an ATT&CK software id (S####)');
    if (m && m.note !== undefined && !bilingual(m.note)) err('E12', mw + ': note must have zh and en');
    checkSourceRefs(mw, m && m.sources, true, 'E12');
  }
  // 第 11 節：incidents / targets / locations / people（選填；存在時檢查結構）
  for (const k of ['incidents', 'targets', 'locations', 'people']) {
    if (e[k] !== undefined && !Array.isArray(e[k])) { err('E12', w + ': ' + k + ' must be an array'); e[k] = []; }
  }
  for (const [i, x] of (e.incidents || []).entries()) {
    const xw = w + ' incidents[' + i + ']';
    if (!x || !nonEmptyStr(x.date) || !DATE_RE.test(x.date)) err('E12', xw + ': date required as YYYY[-MM[-DD]]');
    if (!x || !bilingual(x.name)) err('E12', xw + ': name.zh / name.en required');
    if (!x || !bilingual(x.summary)) err('E12', xw + ': summary.zh / summary.en required');
    if (x && x.loss !== undefined && !bilingual(x.loss)) err('E12', xw + ': loss must have zh and en');
    if (x && x.confidence !== undefined && !E.confidence.includes(x.confidence)) err('E12', xw + ': confidence not in enum');
    checkSourceRefs(xw, x && x.sources, true, 'E12');
  }
  for (const [i, x] of (e.targets || []).entries()) {
    const xw = w + ' targets[' + i + ']';
    if (!x || !E.targetKind.includes(x.kind)) err('E12', xw + ': kind "' + (x && x.kind) + '" not in ' + E.targetKind.join('|'));
    if (!x || !bilingual(x.name)) err('E12', xw + ': name.zh / name.en required');
    checkSourceRefs(xw, x && x.sources, true, 'E12');
  }
  for (const [i, x] of (e.locations || []).entries()) {
    const xw = w + ' locations[' + i + ']';
    if (!x || !bilingual(x.place)) err('E12', xw + ': place.zh / place.en required');
    if (x && x.note !== undefined && !bilingual(x.note)) err('E12', xw + ': note must have zh and en');
    checkSourceRefs(xw, x && x.sources, true, 'E12');
  }
  for (const [i, x] of (e.people || []).entries()) {
    const xw = w + ' people[' + i + ']';
    if (!x || !nonEmptyStr(x.name)) err('E12', xw + ': name required');
    if (!x || !bilingual(x.role)) err('E12', xw + ': role.zh / role.en required');
    if (!x || !E.personStatus.includes(x.status)) err('E12', xw + ': status "' + (x && x.status) + '" not in ' + E.personStatus.join('|') + ' (only publicly sanctioned / indicted persons or named officials)');
    checkSourceRefs(xw, x && x.sources, true, 'E12');
  }
  if (e.category === 'apt' && !(Array.isArray(e.profiles) && e.profiles.length)) warn('W09', w + ': apt entity without threat-intel profiles (ATT&CK / Malpedia)');
  for (const r of e.related || []) if (!has(DPRK.entities, r)) err('E05', w + ': related id "' + r + '" not in catalog');
}
if (noKo.length) warn('W02', noKo.length + ' entities without names.ko: ' + noKo.join(', '));

// ---------- 時代 ----------
const usedIds = new Set();
const orders = new Map();
const summary = [];

eras.forEach((era, eraIdx) => {
  const w = 'era ' + era.id;
  const strict = era.id !== '2025';
  if (typeof era.order !== 'number' || !isFinite(era.order)) err('E04', w + ': order must be a number');
  else if (orders.has(era.order)) err('E04', w + ': order ' + era.order + ' duplicates era ' + orders.get(era.order));
  else orders.set(era.order, era.id);
  if (!bilingual(era.label)) err('E04', w + ': label.zh / label.en required');
  if (!bilingual(era.summary)) err('E04', w + ': summary.zh / summary.en required');
  if (!era.dateRange || !nonEmptyStr(era.dateRange.from) || !nonEmptyStr(era.dateRange.to)) err('E04', w + ': dateRange.from / dateRange.to required');
  else for (const k of ['from', 'to']) if (!DATE_RE.test(era.dateRange[k])) err('E04', w + ': dateRange.' + k + ' not YYYY[-MM[-DD]]');
  if (!Array.isArray(era.nodes)) { err('E04', w + ': nodes must be an array'); era.nodes = []; }
  if (!Array.isArray(era.edges)) { err('E04', w + ': edges must be an array'); era.edges = []; }
  if (!Array.isArray(era.branches)) { err('E04', w + ': branches must be an array'); era.branches = []; }
  for (const [i, c] of (era.caveats || []).entries()) if (!bilingual(c)) err('E04', w + ': caveats[' + i + '] needs zh and en');

  // nodes
  const nodeMap = new Map();
  for (const n of era.nodes) {
    if (!n || !nonEmptyStr(n.id)) { err('E05', w + ': node without id'); continue; }
    const nw = w + ' node ' + n.id;
    if (nodeMap.has(n.id)) err('E05', nw + ': duplicate node in era');
    nodeMap.set(n.id, n);
    if (!has(DPRK.entities, n.id)) err('E05', nw + ': id not in entity catalog');
    else usedIds.add(n.id);
    if (n.label !== undefined && !bilingual(n.label)) err('E04', nw + ': label must have zh and en');
    if (n.note !== undefined && !bilingual(n.note)) err('E04', nw + ': note must have zh and en');
    if (n.category !== undefined && !E.category.includes(n.category)) err('E02', nw + ': category "' + n.category + '" not in enum');
    checkConfidence(nw, n.confidence);
    if (strict || n.extra) {
      const why = strict ? 'outside era "2025"' : 'on extra node';
      if (!Array.isArray(n.sources) || n.sources.length === 0) err('E09', nw + ': sources required ' + why);
      if (!n.confidence) err('E09', nw + ': confidence required ' + why);
    }
    checkSourceRefs(nw, n.sources, false);
    if (n.confidence === 'disputed' && !n.note) warn('W04', nw + ': disputed without note');
  }
  if (!nonEmptyStr(era.root)) err('E04', w + ': root required');
  else if (!nodeMap.has(era.root)) err('E04', w + ': root "' + era.root + '" not in nodes');
  for (const b of era.branches) if (!nodeMap.has(b)) err('E04', w + ': branch "' + b + '" not in nodes');

  // edges
  const seen = new Set();
  const parents = new Map();   // 版面子 → [版面父]
  const children = new Map();
  for (const id of nodeMap.keys()) { parents.set(id, []); children.set(id, []); }
  for (const [i, ed] of era.edges.entries()) {
    const ew = w + ' edge[' + i + '] ' + (ed && ed.from) + '→' + (ed && ed.to);
    if (!ed) { err('E06', ew + ': empty'); continue; }
    let ok = true;
    for (const k of ['from', 'to']) if (!nodeMap.has(ed[k])) { err('E06', ew + ': ' + k + ' "' + ed[k] + '" not in era.nodes'); ok = false; }
    if (!E.edgeKind.includes(ed.kind)) err('E06', ew + ': kind "' + ed.kind + '" not in ' + E.edgeKind.join('|'));
    const key = ed.from + '→' + ed.to;
    if (seen.has(key)) err('E06', ew + ': duplicate edge');
    seen.add(key);
    if (ed.note !== undefined && !bilingual(ed.note)) err('E04', ew + ': note must have zh and en');
    if (ed.label !== undefined && !bilingual(ed.label)) err('E04', ew + ': label must have zh and en');
    checkConfidence(ew, ed.confidence);
    const touchesExtra = [ed.from, ed.to].some(id => nodeMap.get(id) && nodeMap.get(id).extra);
    if (strict || touchesExtra) {
      const why = strict ? 'outside era "2025"' : 'on edge touching an extra node';
      if (!Array.isArray(ed.sources) || ed.sources.length === 0) err('E09', ew + ': sources required ' + why);
      if (!ed.confidence) err('E09', ew + ': confidence required ' + why);
    }
    checkSourceRefs(ew, ed.sources, false);
    if (ed.note && !ed.confidence) warn('W03', ew + ': note without confidence');
    if (ed.confidence === 'disputed' && !ed.note) warn('W04', ew + ': disputed without note');
    if (!ok) continue;
    const p = ed.layoutReverse ? ed.to : ed.from;
    const c = ed.layoutReverse ? ed.from : ed.to;
    parents.get(c).push({ id: p, kind: ed.kind });
    children.get(p).push(c);
  }

  // 第 12 節：獨立區塊（era.groups）
  const groupIds = new Set();
  if (era.groups !== undefined && !Array.isArray(era.groups)) { err('E16', w + ': groups must be an array'); era.groups = []; }
  for (const [i, g] of (era.groups || []).entries()) {
    const gw = w + ' groups[' + i + ']';
    if (!g || !nonEmptyStr(g.id)) { err('E16', gw + ': id required'); continue; }
    if (groupIds.has(g.id)) err('E16', gw + ': duplicate group id ' + g.id);
    groupIds.add(g.id);
    if (!bilingual(g.label)) err('E16', gw + ': label.zh / label.en required');
    if (g.note !== undefined && !bilingual(g.note)) err('E16', gw + ': note must have zh and en');
    if (![...nodeMap.values()].some(n => n.group === g.id)) warn('W10', gw + ': group "' + g.id + '" has no nodes');
  }
  for (const ed of era.edges) {
    if (!ed || !nodeMap.has(ed.from) || !nodeMap.has(ed.to)) continue;
    const ga = nodeMap.get(ed.from).group, gb = nodeMap.get(ed.to).group;
    if (ga !== gb) err('E16', w + ' edge ' + ed.from + '→' + ed.to + ': edges may not cross between an independent block and the tree (or another block); use `related` on the entities instead');
  }
  for (const [id, n] of nodeMap) {
    if (n.group !== undefined && (!Array.isArray(n.sources) || !n.sources.length || !E.confidence.includes(n.confidence))) err('E16', w + ' node ' + id + ': grouped nodes need sources and confidence');
  }

  // E07 孤兒 / root 入邊；W06 extras
  for (const [id, n] of nodeMap) {
    const ps = parents.get(id);
    if (id === era.root) {
      if (ps.some(p => p.kind !== 'control')) err('E07', w + ': root "' + id + '" has a non-control incoming edge');
      continue;
    }
    if (n.group !== undefined) {
      // 獨立區塊的節點：不需要版面父節點，但 group 必須在 era.groups 定義，且不得列入 branches
      if (!groupIds.has(n.group)) err('E16', w + ' node ' + id + ': group "' + n.group + '" not defined in era.groups');
      if (era.branches.includes(id)) err('E16', w + ' node ' + id + ': a grouped node cannot be a branch head');
      continue;
    }
    if (ps.length === 0) err('E07', w + ' node ' + id + ': orphan (no layout parent; give it a parent edge or put it in an independent block with `group`)');
    else if (!n.extra && ps.every(p => nodeMap.get(p.id) && nodeMap.get(p.id).extra)) warn('W06', w + ' node ' + id + ': all layout parents are extra nodes');
  }

  // E08 環
  const color = new Map();
  const cyc = [];
  const visit = (u, stack) => {
    color.set(u, 1); stack.push(u);
    for (const v of children.get(u) || []) {
      if (color.get(v) === 1) cyc.push(stack.slice(stack.indexOf(v)).concat(v).join(' → '));
      else if (!color.get(v)) visit(v, stack);
    }
    stack.pop(); color.set(u, 2);
  };
  for (const id of nodeMap.keys()) if (!color.get(id)) visit(id, []);
  for (const c of cyc) err('E08', w + ': cycle ' + c);

  // E10 changesFromPrevious
  const ch = era.changesFromPrevious;
  if (eraIdx > 0) {
    if (!Array.isArray(ch) || ch.length === 0) err('E10', w + ': changesFromPrevious required (not the first era)');
  }
  for (const [i, c] of (Array.isArray(ch) ? ch : []).entries()) {
    const cw = w + ' changesFromPrevious[' + i + ']';
    if (!bilingual(c)) err('E10', cw + ': zh and en required');
    for (const id of (c && c.entities) || []) if (!has(DPRK.entities, id)) err('E05', cw + ': entity "' + id + '" not in catalog');
    checkSourceRefs(cw, c && c.sources, strict);
    if (strict && !(c && c.confidence)) err('E09', cw + ': confidence required outside era "2025"');
    checkConfidence(cw, c && c.confidence);
  }

  // 統計
  const cats = {}; const kinds = {};
  let extras = 0;
  for (const n of nodeMap.values()) {
    const ent = DPRK.entities[n.id];
    const cat = n.category || (ent && ent.category) || '?';
    cats[cat] = (cats[cat] || 0) + 1;
    if (n.extra) extras++;
  }
  for (const ed of era.edges) if (ed) kinds[ed.kind] = (kinds[ed.kind] || 0) + 1;
  summary.push({ id: era.id, order: era.order, nodes: nodeMap.size, extras, cats, edges: era.edges.length, kinds });
});

for (const id of Object.keys(DPRK.entities)) if (!usedIds.has(id)) warn('W01', 'entity ' + id + ' is not used by any era');

// ---------- 中間缺席（W14） ----------
// 同一個實體在較早與較晚的時代都出現，中間的時代卻沒有。除非該時代確實沒有這個單位，否則讀者會以為它消失又重現。
{
  const order = DPRK.erasSorted();
  const where = {};
  order.forEach((era, i) => (era.nodes || []).forEach(n => { (where[n.id] = where[n.id] || []).push(i); }));
  for (const id of Object.keys(where)) {
    const at = where[id];
    for (let k = 1; k < at.length; k++) {
      for (let m = at[k - 1] + 1; m < at[k]; m++) warn('W14', 'entity ' + id + ': absent from era ' + order[m].id + ' but present in ' + order[at[k - 1]].id + ' and ' + order[at[k]].id);
    }
  }
}

// ---------- 第 13 節：跨時代信心升級（W11） ----------
// 同一條 from→to 的邊，較晚時代的信心高於它上一次出現時的信心，而較晚時代的那條邊沒有自己的 sources。
// "2025" 時代未寫 confidence 的節點與邊預設為 confirmed（Figure 1 的預設來源）。
const CONF_RANK = { inferred: 0, disputed: 1, reported: 2, confirmed: 3 };
const edgeConf = (era, ed) => ed.confidence || (era.id === '2025' ? 'confirmed' : null);
const lastSeen = new Map();   // 'from→to' → { era, conf }
for (const era of eras) {
  for (const ed of era.edges || []) {
    if (!ed || !nonEmptyStr(ed.from) || !nonEmptyStr(ed.to)) continue;
    const k = ed.from + '→' + ed.to;
    const conf = edgeConf(era, ed);
    const prev = lastSeen.get(k);
    if (prev && conf && prev.conf && CONF_RANK[conf] > CONF_RANK[prev.conf] && !(Array.isArray(ed.sources) && ed.sources.length)) {
      warn('W11', 'era ' + era.id + ' edge ' + k + ': confidence rises from ' + prev.conf + ' (era ' + prev.era + ') to ' + conf + (ed.confidence ? '' : ' (2025 default)') + ' without sources of its own');
    }
    if (conf) lastSeen.set(k, { era: era.id, conf });
  }
}

// ---------- 第 13 節：官方來源不足的已確認事件（W12） ----------
// incidents 未寫 confidence 即視為 confirmed（與介面一致：confirmed 不加標籤）。
const OFFICIAL_TYPES = ['un', 'doj', 'ofac', 'gov'];
for (const id of Object.keys(DPRK.entities)) {
  for (const x of DPRK.entities[id].incidents || []) {
    if (!x || (x.confidence !== undefined && x.confidence !== 'confirmed')) continue;
    const types = (Array.isArray(x.sources) ? x.sources : []).map(s => { const src = DPRK.source(srcId(s)); return src && src.type; });
    if (!types.some(t => OFFICIAL_TYPES.includes(t))) {
      warn('W12', 'entity ' + id + ' incident ' + (x.date || '?') + ' "' + ((x.name && x.name.en) || '') + '": confirmed' + (x.confidence ? '' : ' (default)') +
        ' but no un/doj/ofac/gov source (types: ' + (types.filter(Boolean).join(', ') || 'none') + ')');
    }
  }
}

// ---------- 第 14 節：廠商代號（E17、W13） ----------
const cnBy = new Map();   // entityId + '|' + name.toLowerCase() → { label, by: Set }
for (const [i, c] of (DPRK.codenames || []).entries()) {
  const cw = 'codename[' + i + '] ' + (c && c.entityId) + ' "' + (c && c.name) + '"';
  if (!c || !has(DPRK.entities, c.entityId)) { err('E17', cw + ': target entity not in catalog'); continue; }
  if (!Array.isArray(c.sources) || c.sources.length === 0) err('E17', cw + ': sources required (at least one)');
  else for (const s of c.sources) {
    const sid = srcId(s);
    if (!nonEmptyStr(sid) || !has(DPRK.sources, sid)) err('E17', cw + ': unknown source id "' + sid + '"');
  }
  if (c.note !== undefined && !bilingual(c.note)) err('E17', cw + ': note must have zh and en');
  const k = c.entityId + '|' + String(c.name).toLowerCase();
  if (!cnBy.has(k)) cnBy.set(k, { label: c.entityId + ' "' + c.name + '"', by: new Set() });
  cnBy.get(k).by.add(c.by);
}
for (const v of cnBy.values()) {
  if (v.by.size > 1) warn('W13', 'codename ' + v.label + ': registered by different vendors (' + [...v.by].join(', ') + ')');
}

// ---------- 輸出 ----------
const pad = (s, n) => { s = String(s); return s + ' '.repeat(Math.max(0, n - s.length)); };
console.log('DPRKmap validate' + (FIXTURE ? ' (--fixture)' : '') + ': ' + loaded + '/' + files.length + ' data files loaded; ' +
  Object.keys(DPRK.sources).length + ' sources, ' + Object.keys(DPRK.entities).length + ' entities, ' + eras.length + ' eras');
console.log('');
const catCols = E.category;
const kindCols = E.edgeKind;
const header = pad('era', 12) + pad('ord', 5) + pad('nodes', 7) + pad('extra', 7) +
  catCols.map(c => pad(c, c.length + 2)).join('') + '| ' + pad('edges', 7) + kindCols.map(k => pad(k, k.length + 2)).join('');
console.log(header);
console.log('-'.repeat(header.length));
for (const r of summary) {
  console.log(pad(r.id, 12) + pad(r.order, 5) + pad(r.nodes, 7) + pad(r.extras, 7) +
    catCols.map(c => pad(r.cats[c] || 0, c.length + 2)).join('') + '| ' + pad(r.edges, 7) +
    kindCols.map(k => pad(r.kinds[k] || 0, k.length + 2)).join(''));
}
if (!summary.length) console.log('(no eras)');
console.log('');

if (warnings.length) {
  console.log('Warnings (' + warnings.length + '):');
  for (const m of warnings) console.log('  ' + m);
  console.log('');
}
if (errors.length) {
  console.log('Errors (' + errors.length + '):');
  for (const m of errors) console.log('  ' + m);
  console.log('');
  console.log('FAIL: ' + errors.length + ' error(s), ' + warnings.length + ' warning(s)');
  process.exit(1);
}
console.log('OK: 0 errors, ' + warnings.length + ' warning(s)');

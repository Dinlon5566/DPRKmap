#!/usr/bin/env node
/*
 * scripts/build-pages.js — static, crawlable pages for DPRKmap (node, zero dependencies)
 *
 *   node scripts/build-pages.js           write / update every generated file
 *   node scripts/build-pages.js --check   write nothing; exit 1 if any generated file is missing,
 *                                         out of date or stale (run it next to scripts/validate.js)
 *
 * Generated files (do not edit them by hand):
 *   index.html               only the block between <!-- build:head:start --> and <!-- build:head:end -->
 *   en/index.html            English entry page: index.html with <html lang="en">, an English head
 *                            and every asset path prefixed with ../
 *   units.html, en/units.html            unit index per language, grouped by category
 *   unit/<id>.html, en/unit/<id>.html    one page per unit and language (no app JavaScript)
 *   methods.html, codenames.html, flow.html (and en/…)   reading pages: methods and limitations, vendor
 *                            code names (from DPRK.codenames), flow of funds (stage map FLOW_MAP below);
 *                            their prose comes from content/<page>.<lang>.txt (format: see readContent)
 *   sitemap.xml              only when site.json has a baseUrl (deleted otherwise)
 *
 * Texts for the home page head live in site.json. Absolute-URL tags (canonical, hreflang, og:url,
 * og:image, summary_large_image) and sitemap.xml are emitted only when site.json "baseUrl" is set.
 * The data are loaded exactly as scripts/validate.js does (registry + data/*.js, then finalize()).
 * UI labels come from js/i18n.js; only page-specific wording lives in PAGE_STRINGS below.
 * Relative links in every generated page except the two app entry pages are checked; a broken one stops the build.
 * Output is deterministic (no timestamps), UTF-8 with LF line endings.
 */
'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');

var ROOT = path.resolve(__dirname, '..');
var CHECK = process.argv.indexOf('--check') >= 0;
var HEAD_START = '<!-- build:head:start -->';
var HEAD_END = '<!-- build:head:end -->';
var CAT_ORDER = ['leader', 'organ', 'apt', 'mixed', 'it', 'front', 'university', 'finance', 'foreign'];
var LANGS = ['zh', 'en'];
var HTML_LANG = { zh: 'zh-Hant', en: 'en' };
var OG_LOCALE = { zh: 'zh_TW', en: 'en_GB' };

function fail(msg) { console.error('build-pages: ' + msg); process.exit(1); }
function readText(rel) { return fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n'); }

/* ---------- site config ---------- */
var site;
try { site = JSON.parse(readText('site.json')); } catch (e) { fail('cannot read site.json: ' + e.message); }
var BASE = String(site.baseUrl || '').trim();
if (BASE && !/^https?:\/\/[^\s"<>]+$/.test(BASE)) fail('site.json baseUrl must be an absolute http(s) URL or empty');
if (BASE && BASE.slice(-1) !== '/') BASE += '/';
function abs(rel) { return BASE ? BASE + rel : null; }

/* ---------- data (same loading as scripts/validate.js) ---------- */
var indexHtml = readText('index.html');
var DATA_FILES = [];
indexHtml.replace(/<!--[\s\S]*?-->/g, '').replace(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi, function (m, src) {
  src = src.replace(/^\.\//, '');
  if (/^data\//.test(src) && src !== 'data/_fixture.js') DATA_FILES.push(src);
  return m;
});
if (!DATA_FILES.length) fail('no data/*.js scripts found in index.html');
global.DPRK = require('../js/registry.js');
var DPRK = global.DPRK;
DATA_FILES.forEach(function (rel) {
  try { require(path.join(ROOT, rel)); } catch (e) { fail(rel + ': ' + e.message + ' (run node scripts/validate.js)'); }
});
var ERAS = DPRK.finalize();
if (DPRK.problems && DPRK.problems.length) fail('data problems: ' + DPRK.problems.join('; ') + ' (run node scripts/validate.js)');
var IDS = Object.keys(DPRK.entities).sort();

/* ---------- UI strings: js/i18n.js plus a few page-only strings ---------- */
var I18N = (function () {
  var docEl = { getAttribute: function () { return 'zh-Hant'; }, setAttribute: function () {} };
  var ctx = { window: { DPRK: {} }, document: { documentElement: docEl } };
  ctx.window.document = ctx.document;
  vm.runInNewContext(readText('js/i18n.js'), ctx, { filename: 'js/i18n.js' });
  return ctx.window.DPRK.i18n.strings;
})();
var PAGE_STRINGS = {
  home: { zh: '首頁', en: 'Home' },
  unitIndex: { zh: '單位索引', en: 'Unit index' },
  breadcrumb: { zh: '導覽路徑', en: 'Breadcrumb' },
  skip: { zh: '跳到內容', en: 'Skip to content' },
  openChart: { zh: '在互動式組織圖中查看', en: 'Open in the interactive chart' },
  openChartHome: { zh: '開啟互動式組織圖', en: 'Open the interactive chart' },
  eraPlaces: { zh: '各時代的位置', en: 'Place in each era' },
  openEra: { zh: '在組織圖中開啟', en: 'Open in the chart' },
  category: { zh: '類別', en: 'Category' },
  profilesHelp: { zh: '外部資料庫對這個單位的整理頁面，分群範圍不一定相同。', en: 'External knowledge-base pages on this unit. Their group boundaries may differ.' },
  indexLead: { zh: '全部 {n} 個單位，依類別排列。點名稱可看單位說明、各時代的位置與來源。', en: 'All {n} units, grouped by category. Select a name to see the unit\'s description, its place in each era and its sources.' },
  categories: { zh: '類別', en: 'Categories' },
  siteNav: { zh: '網站導覽', en: 'Site navigation' },
  // the three reading pages (titles double as link labels)
  pageMethods: { zh: '方法與限制', en: 'Methods and limitations' },
  pageCodenames: { zh: '廠商代號對照表', en: 'Vendor code names' },
  pageFlow: { zh: '資金流向', en: 'Flow of funds' },
  // code names
  cnByUnit: { zh: '依單位檢視', en: 'By unit' },
  cnByVendor: { zh: '依廠商檢視', en: 'By vendor' },
  cnVendors: { zh: '廠商', en: 'Vendors' },
  cnUnit: { zh: '單位', en: 'Unit' },
  cnName: { zh: '代號', en: 'Code name' },
  cnVendor: { zh: '命名廠商', en: 'Named by' },
  cnEmpty: { zh: '代號資料仍在整理中，完成後將列於此處。', en: 'The code-name data are still being compiled and will be listed here.' },
  cnSection: { zh: '廠商代號', en: 'Vendor code names' },
  cnSectionHelp: { zh: '資安廠商對本單位相關活動的命名，各家劃定的範圍未必相同。', en: 'Names that security vendors give to activity linked to this unit. Each vendor draws its own boundaries.' },
  cnSeeAll: { zh: '各家代號的完整對照', en: 'All vendor code names' },
  // money flows
  flowStages: { zh: '階段', en: 'Stages' },
  flowNone: { zh: '本站未收錄此階段的獨立單位。', en: 'The site lists no separate unit for this stage.' },
  flowOther: { zh: '其他相關單位', en: 'Other related units' },
  flowOtherHelp: { zh: '下列單位屬於組織圖中的「洗錢與變現服務」或「金融管道」區塊，但未列入上方任何階段。', en: 'These units belong to the chart\'s laundering and cash-out services or financial channels blocks but are not assigned to any stage above.' }
};
function T(lang, key, vars) {
  var e = PAGE_STRINGS[key] || I18N[key];
  if (!e) fail('missing UI string: ' + key);
  var s = e[lang] != null ? e[lang] : e.zh;
  if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? String(vars[k]) : m; });
  return s;
}
function pick(obj, lang) {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  var v = obj[lang];
  if (v == null || v === '') v = lang === 'zh' ? obj.en : obj.zh;
  return v == null ? '' : String(v);
}

/* ---------- small helpers ---------- */
function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function safeUrl(u) { return typeof u === 'string' && /^https?:\/\/[^\s"<>]+$/i.test(u) ? u : null; }
function byDate(a, b) { var x = String(a.date || ''), y = String(b.date || ''); return x < y ? -1 : x > y ? 1 : 0; }
function stableSort(list, cmp) {
  return list.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return cmp(a.x, b.x) || a.i - b.i; }).map(function (o) { return o.x; });
}
function eraNode(era, id) {
  for (var i = 0; i < era.nodes.length; i++) if (era.nodes[i].id === id) return era.nodes[i];
  return null;
}
function erasOf(id) { return ERAS.filter(function (er) { return !!eraNode(er, id); }); }
function latestEra(id) { var l = erasOf(id); return l.length ? l[l.length - 1] : ERAS[ERAS.length - 1]; }
function mainName(e, lang) { return lang === 'en' ? e.names.en : e.names.zh; }
function subName(e, lang) { return lang === 'en' ? (e.names.ko || '') : (e.names.en !== e.names.zh ? e.names.en : ''); }
function hasHan(s) { return /[㐀-鿿豈-﫿]/.test(s); }
function paragraphs(text) {
  return String(text || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
}
function lc(s) { return String(s || '').toLowerCase(); }
function cmpStr(a, b) { return a < b ? -1 : a > b ? 1 : 0; }
/** Code names: by first vendor, then by name (case-insensitive). */
function cnCompare(a, b) { return cmpStr(lc(a.by[0]), lc(b.by[0])) || cmpStr(lc(a.name), lc(b.name)); }
function chartHash(eraId, id) { return '#era=' + encodeURIComponent(eraId) + '&sel=' + encodeURIComponent(id); }

/**
 * A clean excerpt of at most `max` characters from the first paragraph: whole sentences when
 * possible, otherwise cut at a word boundary with an ellipsis.
 */
var ABBREV = /(?:^|[\s(])(?:No|Mr|Ms|Dr|St|Co|Inc|Ltd|Corp|vs|etc|e\.g|i\.e|U\.S|U\.K|Jr|Sr|Gen|Lt|Col)$/;
function excerpt(text, max, lang) {
  var p = (paragraphs(text)[0] || '').replace(/\s+/g, ' ').trim();
  if (p.length <= max) return p;
  var best = -1, i, ch;
  for (i = 0; i < max && i < p.length; i++) {
    ch = p.charAt(i);
    if (lang === 'zh') {
      if ('。！？'.indexOf(ch) >= 0) best = i + 1;
    } else if ('.!?'.indexOf(ch) >= 0 && p.charAt(i + 1) === ' ' && /[A-Z"“(0-9]/.test(p.charAt(i + 2)) &&
               !ABBREV.test(p.slice(Math.max(0, i - 8), i)) && !/(^|\s)[A-Z]$/.test(p.slice(Math.max(0, i - 2), i))) {
      best = i + 1;
    }
  }
  if (best >= max * 0.45) return p.slice(0, best).trim();
  var cut = p.slice(0, max - 1);
  if (lang === 'en') {
    var sp = cut.lastIndexOf(' ');
    if (sp > max * 0.5) cut = cut.slice(0, sp);
  } else {
    // do not split a Latin word or a number
    var m = /[A-Za-z0-9.,'’\-]+$/.exec(cut);
    if (m && /[A-Za-z0-9]/.test(p.charAt(cut.length)) && m.index > max * 0.5) cut = cut.slice(0, m.index);
  }
  return cut.replace(/[\s,，、；;：:（(「“"'-]+$/, '') + '…';
}

/* ---------- references (same rules as js/panel.js RefBook) ---------- */
function RefBook() { this.list = []; this.byId = {}; }
RefBook.prototype.add = function (ref) {
  if (ref == null) return;
  var id = typeof ref === 'string' ? ref : ref.id;
  if (!id) return;
  var loc = typeof ref === 'object' && ref.loc ? String(ref.loc) : null;
  var entry = this.byId[id];
  if (!entry) { entry = { id: id, locs: [] }; this.byId[id] = entry; this.list.push(entry); }
  if (loc && entry.locs.indexOf(loc) < 0) entry.locs.push(loc);
};
RefBook.prototype.addAll = function (refs) { var self = this; (refs || []).forEach(function (r) { self.add(r); }); };
RefBook.prototype.html = function (lang) {
  if (!this.list.length) return '<p class="muted">' + esc(T(lang, 'noData')) + '</p>';
  return '<ol class="refs">\n' + this.list.map(function (entry) {
    var src = DPRK.source(entry.id);
    if (!src) return '<li class="muted">' + esc(T(lang, 'sourceMissing')) + '</li>';
    var url = safeUrl(src.url);
    var locs = entry.locs.length ? ' (' + entry.locs.join(', ') + ')' : '';
    var title = url
      ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" title="' + esc(T(lang, 'openSource')) + '">' + esc(src.title) + '</a>'
      : '<span class="ref-title">' + esc(src.title) + '</span>';
    return '<li>' + title + '<span class="ref-meta"> · ' + esc(src.publisher) + ' · ' + esc(src.date) + esc(locs) + '</span>' +
      (src.type ? ' <span class="chip stype">' + esc(T(lang, 'src.' + src.type)) + '</span>' : '') + '</li>';
  }).join('\n') + '\n</ol>';
};

/* ---------- shared fragments ---------- */
function confChip(c, lang) {
  if (!c || c === 'confirmed') return '';   // "confirmed" is the default and carries no chip
  return ' <span class="chip conf conf-' + esc(c) + '" title="' + esc(T(lang, 'confHelp.' + c)) + '">' + esc(T(lang, 'conf.' + c)) + '</span>';
}
function swatch(cat) { return '<span class="swatch sw-' + esc(cat) + '" aria-hidden="true"></span>'; }
function catBadge(cat, lang) { return '<span class="badge cat-badge">' + swatch(cat) + esc(T(lang, 'cat.' + cat)) + '</span>'; }
/** Link to another unit's static page. `prefix` is the path from the current page to the unit/ folder. */
function unitLink(id, lang, prefix, cls) {
  var e = DPRK.entity(id);
  if (!e) return esc(id);
  var other = subName(e, lang);
  return '<a class="' + (cls || 'elink') + '" href="' + esc(prefix + id + '.html') + '"' + (other ? ' title="' + esc(other) + '"' : '') + '>' +
    swatch(e.category) + esc(mainName(e, lang)) + '</a>';
}
function section(id, title, body, help) {
  return '<section class="sec sec-' + id + '" aria-labelledby="h-' + id + '">\n<h2 id="h-' + id + '">' + esc(title) + '</h2>\n' +
    (help ? '<p class="help">' + esc(help) + '</p>\n' : '') + body + '\n</section>';
}
function paras(text) { return paragraphs(text).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('\n'); }

/* ---------- <head> ---------- */
function jsonLd(obj, indent) {
  var s = JSON.stringify(obj, null, 2).replace(/<\//g, '<\\/');
  return indent + '<script type="application/ld+json">\n' + s.split('\n').map(function (l) { return indent + l; }).join('\n') + '\n' + indent + '</script>';
}
/**
 * SEO head lines. o = { lang, title, description, rel (page path from the site root), alt: {zh, en} page paths,
 * ogType, ld (JSON-LD object) }
 */
function seoHead(o, indent) {
  var L = [];
  var lang = o.lang, other = lang === 'zh' ? 'en' : 'zh';
  L.push('<title>' + esc(o.title) + '</title>');
  L.push('<meta name="description" content="' + esc(o.description) + '">');
  L.push('<meta name="robots" content="index, follow">');
  L.push('<meta property="og:type" content="' + esc(o.ogType || 'website') + '">');
  L.push('<meta property="og:site_name" content="' + esc(site[lang].siteName) + '">');
  L.push('<meta property="og:title" content="' + esc(o.ogTitle || o.title) + '">');
  L.push('<meta property="og:description" content="' + esc(o.description) + '">');
  L.push('<meta property="og:locale" content="' + OG_LOCALE[lang] + '">');
  L.push('<meta property="og:locale:alternate" content="' + OG_LOCALE[other] + '">');
  if (BASE) {
    var img = site.ogImage || {};
    L.push('<meta property="og:url" content="' + esc(abs(o.rel)) + '">');
    L.push('<meta property="og:image" content="' + esc(abs(img.path || 'og-image.png')) + '">');
    if (img.width) L.push('<meta property="og:image:width" content="' + esc(img.width) + '">');
    if (img.height) L.push('<meta property="og:image:height" content="' + esc(img.height) + '">');
    L.push('<meta property="og:image:alt" content="' + esc(site[lang].ogImageAlt || site[lang].siteName) + '">');
    L.push('<meta name="twitter:card" content="summary_large_image">');
    L.push('<link rel="canonical" href="' + esc(abs(o.rel)) + '">');
    L.push('<link rel="alternate" hreflang="zh-Hant" href="' + esc(abs(o.alt.zh)) + '">');
    L.push('<link rel="alternate" hreflang="en" href="' + esc(abs(o.alt.en)) + '">');
    L.push('<link rel="alternate" hreflang="x-default" href="' + esc(abs(o.alt.zh)) + '">');
  } else {
    L.push('<meta name="twitter:card" content="summary">');
  }
  return L.map(function (l) { return indent + l; }).join('\n') + '\n' + jsonLd(o.ld, indent) + analyticsHead(indent);
}
/* Google Analytics tag, emitted on every page when site.json "analyticsId" holds a GA4 measurement id (G-XXXXXXXXXX). */
function analyticsHead(indent) {
  var id = site.analyticsId;
  if (!id) return '';
  if (!/^G-[A-Z0-9]+$/.test(id)) throw new Error('site.json "analyticsId" must look like G-XXXXXXXXXX, got: ' + id);
  return '\n' + [
    '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script>',
    '<script>',
    '  window.dataLayer = window.dataLayer || [];',
    '  function gtag(){dataLayer.push(arguments);}',
    "  gtag('js', new Date());",
    "  gtag('config', '" + id + "');",
    '</script>'
  ].map(function (l) { return indent + l; }).join('\n');
}
function websiteLd(lang) {
  var other = lang === 'zh' ? 'en' : 'zh';
  var ld = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site[lang].siteName,
    alternateName: site[other].siteName,
    description: site[lang].description,
    inLanguage: HTML_LANG[lang]
  };
  if (BASE) ld.url = abs(lang === 'en' ? 'en/' : '');
  ld.license = site.license;
  ld.dateModified = site.dateModified;
  ld.author = { '@type': 'Person', name: site.author };
  ld.about = {
    '@type': 'Country',
    name: 'North Korea',
    alternateName: ['Democratic People\'s Republic of Korea', 'DPRK'].concat(lang === 'zh' ? ['北韓', '朝鮮民主主義人民共和國'] : [])
  };
  return ld;
}
function homeHead(lang) {
  return seoHead({
    lang: lang, title: site[lang].title, description: site[lang].description,
    rel: lang === 'en' ? 'en/' : '', alt: { zh: '', en: 'en/' }, ld: websiteLd(lang)
  }, '  ');
}
function breadcrumbLd(lang, items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(function (it, i) {
      var li = { '@type': 'ListItem', position: i + 1, name: it.name };
      if (BASE && it.rel != null) li.item = abs(it.rel);
      return li;
    })
  };
}
function webPageLd(lang, name, description, rel, crumbs) {
  var ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: name, description: description, inLanguage: HTML_LANG[lang] };
  if (BASE) ld.url = abs(rel);
  ld.isPartOf = { '@type': 'WebSite', name: site[lang].siteName };
  if (BASE) ld.isPartOf.url = abs(lang === 'en' ? 'en/' : '');
  ld.dateModified = site.dateModified;
  ld.breadcrumb = breadcrumbLd(lang, crumbs);
  return ld;
}

/* ---------- page shell ---------- */
/**
 * o = { lang, depth (folders below the site root), head, bodyClass, crumbs: [{name, href}], switchHref, main,
 *       current (key in SITE_PAGES of this page, if any) }
 */
/** Links shared by the footer of every generated page and the header of the unit index: [key, file, label key]. */
var SITE_PAGES = [
  ['units', 'units.html', 'unitIndex'],
  ['methods', 'methods.html', 'pageMethods'],
  ['codenames', 'codenames.html', 'pageCodenames'],
  ['flow', 'flow.html', 'pageFlow']
];
/**
 * <nav> with the reading pages; `langUp` is the path from the current page to its language root.
 * The footer (withHome) marks the current page; the header of the unit index leaves it out.
 */
function siteLinks(lang, langUp, current, cls, withHome) {
  var items = [];
  if (withHome) items.push('<li><a href="' + langUp + 'index.html">' + esc(T(lang, 'openChartHome')) + '</a></li>');
  SITE_PAGES.forEach(function (p) {
    if (!withHome && p[0] === current) return;
    items.push('<li><a href="' + langUp + p[1] + '"' + (p[0] === current ? ' aria-current="page"' : '') + '>' + esc(T(lang, p[2])) + '</a></li>');
  });
  return '<nav class="' + cls + '" aria-label="' + esc(T(lang, 'siteNav')) + '"><ul>' + items.join('') + '</ul></nav>';
}
function pageShell(o) {
  var lang = o.lang, up = new Array(o.depth + 1).join('../');
  var langUp = new Array(o.depth - (lang === 'en' ? 1 : 0) + 1).join('../');
  // explicit index.html so the links also work when the files are opened straight from disk (file://)
  var homeHref = langUp + 'index.html';
  var crumbs = '<nav class="crumbs" aria-label="' + esc(T(lang, 'breadcrumb')) + '"><ol>' + o.crumbs.map(function (c, i) {
    var last = i === o.crumbs.length - 1;
    return '<li>' + (last ? '<span aria-current="page">' + esc(c.name) + '</span>' : '<a href="' + esc(c.href) + '">' + esc(c.name) + '</a>') + '</li>';
  }).join('') + '</ol></nav>';
  return '<!DOCTYPE html>\n<html lang="' + HTML_LANG[lang] + '">\n<head>\n' +
    '  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    o.head + '\n' +
    '  <link rel="icon" href="' + up + 'favicon-32.png" sizes="32x32" type="image/png">\n' +
    '  <link rel="icon" href="' + up + 'favicon.svg" type="image/svg+xml">\n' +
    '  <link rel="apple-touch-icon" href="' + up + 'apple-touch-icon.png">\n' +
    '  <link rel="stylesheet" href="' + up + 'css/pages.css">\n' +
    '</head>\n<body class="' + o.bodyClass + '">\n' +
    '<a class="skip" href="#main">' + esc(T(lang, 'skip')) + '</a>\n' +
    '<header class="site-head">\n<div class="site-head-in">\n' +
    '<a class="site-name" href="' + homeHref + '">' + esc(T(lang, 'appTitle')) + '</a>\n' +
    '<a class="lang-switch" href="' + esc(o.switchHref) + '" hreflang="' + (lang === 'zh' ? 'en' : 'zh-Hant') + '" lang="' + (lang === 'zh' ? 'en' : 'zh-Hant') + '">' + esc(T(lang, 'langToggle')) + '</a>\n' +
    '</div>\n</header>\n' +
    '<main id="main" class="page">\n' + crumbs + '\n' + o.main + '\n</main>\n' +
    '<footer class="site-foot">\n' + siteLinks(lang, langUp, o.current, 'foot-nav', true) + '\n</footer>\n' +
    '</body>\n</html>\n';
}

/* ---------- unit page ---------- */
function unitPage(id, lang) {
  var e = DPRK.entity(id);
  var refs = new RefBook();
  refs.addAll(e.sources);
  var depth = lang === 'en' ? 2 : 1;
  var homeHref = '../index.html';             // zh: unit/ -> site root; en: en/unit/ -> en/
  var indexHref = '../units.html';
  var latest = latestEra(id);
  var chartHref = homeHref + chartHash(latest.id, id);
  var name = mainName(e, lang), sub = subName(e, lang);
  var out = [];

  // header: names, category, presence across eras, chart link
  var head = '<header class="u-head">\n<h1 lang="' + HTML_LANG[lang] + '">' + esc(name) + '</h1>\n';
  if (lang === 'zh') {
    if (sub) head += '<p class="u-sub" lang="en">' + esc(sub) + '</p>\n';
    if (e.names.ko) head += '<p class="u-ko" lang="ko">' + esc(e.names.ko) + '</p>\n';
  } else if (e.names.ko) {
    head += '<p class="u-sub" lang="ko">' + esc(e.names.ko) + '</p>\n';
  }
  var present = erasOf(id);
  head += '<p class="u-badges"><span class="muted small">' + esc(T(lang, 'category')) + esc(T(lang, 'sepColon')) + '</span>' + catBadge(e.category, lang) + '</p>\n';
  head += '<p class="u-eras"><span class="muted small">' + esc(T(lang, 'inEras')) + ' </span>' + ERAS.map(function (er) {
    var on = present.indexOf(er) >= 0;
    var label = esc(pick(er.label, lang));
    return on ? '<a class="chip era-chip" href="' + esc(homeHref + chartHash(er.id, id)) + '">' + label + '</a>'
      : '<span class="chip era-chip off" title="' + esc(T(lang, 'notInThisEra')) + '">' + label + '</span>';
  }).join(' ') + '</p>\n';
  head += '<p class="cta"><a class="btn primary" href="' + esc(chartHref) + '">' + esc(T(lang, 'openChart')) + '</a></p>\n</header>';
  out.push(head);

  // aliases, founded / dissolved
  var al = [];
  if (e.short) [e.short.zh, e.short.en].forEach(function (s) { if (s && s !== e.names.zh && s !== e.names.en && al.indexOf(s) < 0) al.push(s); });
  (e.aliases || []).forEach(function (a) { if (al.indexOf(a) < 0) al.push(a); });
  if (lang === 'en') al = al.filter(function (a) { return !hasHan(a); });
  // vendor code names get their own section below; leave them out of the plain alias chips
  var codes = DPRK.codenameList(id);
  if (codes.length) {
    var codeKeys = {};
    codes.forEach(function (c) { codeKeys[String(c.name).toLowerCase()] = 1; });
    al = al.filter(function (a) { return !codeKeys[String(a).toLowerCase()]; });
  }
  var facts = [];
  if (e.founded) facts.push('<span class="fact"><b>' + esc(T(lang, 'founded')) + '</b> ' + esc(e.founded) + '</span>');
  if (e.dissolved) facts.push('<span class="fact"><b>' + esc(T(lang, 'dissolved')) + '</b> ' + esc(e.dissolved) + '</span>');
  if (al.length || facts.length) {
    out.push(section('aliases', T(lang, 'aliases'),
      (al.length ? '<ul class="alias-list">' + al.map(function (a) { return '<li class="chip alias">' + esc(a) + '</li>'; }).join('') + '</ul>' : '') +
      (facts.length ? '\n<p class="facts">' + facts.join(' ') + '</p>' : '')));
  }
  if (codes.length) {
    out.push(section('codenames', T(lang, 'cnSection'), '<ul class="cn-list">\n' + stableSort(codes, cnCompare).map(function (c) {
      refs.addAll(c.sources);
      return '<li><span class="cn-name">' + esc(c.name) + '</span> <span class="cn-by">' + esc(c.by.join(T(lang, 'sepList'))) + '</span>' +
        (c.note ? '<span class="cn-note">' + esc(pick(c.note, lang)) + '</span>' : '') + '</li>';
    }).join('\n') + '\n</ul>\n<p class="small"><a href="../codenames.html">' + esc(T(lang, 'cnSeeAll')) + '</a></p>', T(lang, 'cnSectionHelp')));
  }

  // description (+ the single-source status line, as in the panel)
  var single = (e.intel || []).filter(function (x) { return x.kind === 'single-source'; })[0];
  if (single) refs.addAll(single.sources);
  out.push(section('desc', T(lang, 'description'), '<div class="desc">\n' + paras(pick(e.descriptions, lang)) +
    (single ? '\n<p class="hint">' + esc(pick(single.summary, lang)) + '</p>' : '') + '\n</div>'));

  // place in each era
  var eraItems = present.map(function (er) {
    var n = eraNode(er, id);
    refs.addAll(n.sources);
    var h = '<li class="era-item">\n<h3><a href="' + esc(homeHref + chartHash(er.id, id)) + '" title="' + esc(T(lang, 'openEra')) + '">' + esc(pick(er.label, lang)) + '</a>' +
      ' <span class="muted small">' + esc(T(lang, 'dateRange')) + ' ' + esc(er.dateRange.from) + ' – ' + esc(er.dateRange.to) + '</span>' + confChip(n.confidence, lang) + '</h3>\n';
    if (n.label) h += '<p><span class="muted">' + esc(T(lang, 'shownAs')) + esc(T(lang, 'sepColon')) + '</span><b>' + esc(pick(n.label, lang)) + '</b></p>\n';
    if (n.category && n.category !== e.category) h += '<p>' + catBadge(n.category, lang) + '</p>\n';
    if (n.group != null && n.group !== '') {
      var bd = null;
      (er.groups || []).forEach(function (g) { if (g && g.id === n.group) bd = g; });
      h += '<p class="block-line"><span class="muted">' + esc(T(lang, 'blockOf')) + esc(T(lang, 'sepColon')) + '</span><b>' + esc(bd ? pick(bd.label, lang) : n.group) + '</b></p>\n' +
        '<p class="block-note">' + esc(bd && bd.note ? pick(bd.note, lang) : T(lang, 'blockNoParent')) + '</p>\n';
    }
    if (n.note) h += '<p class="era-note conf-' + esc(n.confidence || 'none') + '">' + esc(pick(n.note, lang)) + '</p>\n';
    var ups = [], downs = [];
    (er.edges || []).forEach(function (ed) {
      var p = ed.layoutReverse ? ed.to : ed.from, c = ed.layoutReverse ? ed.from : ed.to;
      if (ed.kind === 'control') { p = ed.from; c = ed.to; }
      if (c === id) ups.push({ other: p, e: ed });
      else if (p === id) downs.push({ other: c, e: ed });
    });
    function relRow(r) {
      var ed = r.e;
      refs.addAll(ed.sources);
      var nm = function (x) { var nn = eraNode(er, x), ee = DPRK.entity(x); return nn && nn.label ? pick(nn.label, lang) : (ee ? mainName(ee, lang) : x); };
      return '<li>' + unitLink(r.other, lang, '') +
        (ed.kind !== 'confirmed' ? ' <span class="chip ekind ek-' + esc(ed.kind) + '">' + esc(T(lang, 'edge.' + ed.kind)) + '</span>' : '') +
        confChip(ed.confidence, lang) +
        (ed.layoutReverse ? ' <span class="muted small">(' + esc(nm(ed.from)) + ' → ' + esc(nm(ed.to)) + ')</span>' : '') +
        (ed.note ? '<div class="rel-note">' + esc(pick(ed.note, lang)) + '</div>' : '') + '</li>';
    }
    if (ups.length) h += '<div class="rel"><h4>' + esc(T(lang, 'parents')) + '</h4><ul>' + ups.map(relRow).join('') + '</ul></div>\n';
    if (downs.length) h += '<div class="rel"><h4>' + esc(T(lang, 'children')) + '</h4><ul>' + downs.map(relRow).join('') + '</ul></div>\n';
    return h + '</li>';
  });
  if (eraItems.length) out.push(section('eras', T(lang, 'eraPlaces'), '<ol class="era-list">\n' + eraItems.join('\n') + '\n</ol>'));

  // sanctions
  if (e.sanctions && e.sanctions.length) {
    out.push(section('sanctions', T(lang, 'sanctions'), '<div class="table-wrap"><table class="sanctions">\n<thead><tr>' +
      ['sanctionList', 'sanctionRef', 'sanctionDate', 'sanctionBasis'].map(function (k) { return '<th scope="col">' + esc(T(lang, k)) + '</th>'; }).join('') + '</tr></thead>\n<tbody>\n' +
      e.sanctions.map(function (s) { return '<tr><td>' + esc(s.list || '') + '</td><td>' + esc(s.ref || '') + '</td><td>' + esc(s.date || '') + '</td><td>' + esc(s.basis || '') + '</td></tr>'; }).join('\n') +
      '\n</tbody>\n</table></div>'));
  }

  // targets
  if (e.targets && e.targets.length) {
    var tg = ['sector', 'region'].map(function (kind) {
      var items = e.targets.filter(function (x) { return x.kind === kind; });
      if (!items.length) return '';
      items.forEach(function (x) { refs.addAll(x.sources); });
      return '<p class="target-row"><span class="muted small">' + esc(T(lang, 'targetKind.' + kind)) + esc(T(lang, 'sepColon')) + '</span>' +
        items.map(function (x) { return '<span class="chip">' + esc(pick(x.name, lang)) + '</span>'; }).join(' ') + '</p>';
    }).filter(Boolean).join('\n');
    out.push(section('targets', T(lang, 'targets'), tg));
  }

  // notable operations
  if (e.incidents && e.incidents.length) {
    out.push(section('incidents', T(lang, 'incidents'), '<ul class="items">\n' + stableSort(e.incidents, byDate).map(function (x) {
      refs.addAll(x.sources);
      return '<li class="item"><div class="item-head"><span class="item-date">' + esc(x.date || '') + '</span> <span class="item-title">' + esc(pick(x.name, lang)) + '</span>' +
        (x.loss ? ' <span class="chip loss">' + esc(pick(x.loss, lang)) + '</span>' : '') + confChip(x.confidence, lang) + '</div>' +
        '<p class="item-body">' + esc(pick(x.summary, lang)) + '</p></li>';
    }).join('\n') + '\n</ul>'));
  }

  // legal and official actions
  if (e.legal && e.legal.length) {
    out.push(section('legal', T(lang, 'legal'), '<ul class="items">\n' + stableSort(e.legal, byDate).map(function (l) {
      refs.addAll(l.sources);
      return '<li class="item"><div class="item-head"><span class="chip lk lk-' + esc(l.kind) + '">' + esc(T(lang, 'legal.' + l.kind)) + '</span> <span class="item-date">' + esc(l.date || '') + '</span>' +
        (l.jurisdiction ? ' <span class="chip juris">' + esc(l.jurisdiction) + '</span>' : '') + '</div>' +
        '<p class="item-title">' + esc(l.title || '') + '</p>' + (l.summary ? '<p class="item-body">' + esc(pick(l.summary, lang)) + '</p>' : '') + '</li>';
    }).join('\n') + '\n</ul>'));
  }

  // techniques
  if (e.ttps && e.ttps.length) {
    out.push(section('ttps', T(lang, 'ttps'), '<ul class="items">\n' + e.ttps.map(function (x) {
      refs.addAll(x.sources);
      var idEl = '';
      if (x.id && /^T\d{4}(\.\d{3})?$/.test(x.id)) {
        var parts = x.id.split('.');
        idEl = '<a class="chip mitre" href="https://attack.mitre.org/techniques/' + parts[0] + '/' + (parts[1] ? parts[1] + '/' : '') + '" target="_blank" rel="noopener noreferrer" title="MITRE ATT&amp;CK ' + esc(x.id) + '">' + esc(x.id) + '</a> ';
      } else if (x.id) idEl = '<span class="chip mitre">' + esc(x.id) + '</span> ';
      return '<li class="item"><div class="item-head">' + idEl + '<span class="item-title">' + esc(pick(x.name, lang)) + '</span></div>' +
        (x.note ? '<p class="item-body">' + esc(pick(x.note, lang)) + '</p>' : '') + '</li>';
    }).join('\n') + '\n</ul>', T(lang, 'ttpsHelp')));
  }

  // threat-intel profiles
  if (e.profiles && e.profiles.length) {
    out.push(section('profiles', T(lang, 'profiles'), '<ul class="items">\n' + e.profiles.map(function (p) {
      var url = safeUrl(p.url), label = (p.name || p.id) + ' (' + p.id + ')';
      return '<li class="item"><div class="item-head"><span class="chip prof prof-' + esc(p.kind) + '">' + esc(T(lang, 'profileKind.' + p.kind)) + '</span> ' +
        (url ? '<a class="item-title" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '</a>' : '<span class="item-title">' + esc(label) + '</span>') + '</div>' +
        (p.note ? '<p class="item-body">' + esc(pick(p.note, lang)) + (p.see && DPRK.entity(p.see) ? ' ' + unitLink(p.see, lang, '') : '') + '</p>' : '') + '</li>';
    }).join('\n') + '\n</ul>', T(lang, 'profilesHelp')));
  }

  // malware and tools
  if (e.malware && e.malware.length) {
    out.push(section('malware', T(lang, 'malware'), '<ul class="items">\n' + e.malware.map(function (m) {
      refs.addAll(m.sources);
      var links = '';
      if (m.malpedia) links += ' <a class="chip mitre" href="https://malpedia.caad.fkie.fraunhofer.de/details/' + esc(encodeURIComponent(m.malpedia)) + '" target="_blank" rel="noopener noreferrer" title="Malpedia ' + esc(m.malpedia) + '">Malpedia</a>';
      if (m.mitre && /^S\d{4}$/.test(m.mitre)) links += ' <a class="chip mitre" href="https://attack.mitre.org/software/' + m.mitre + '/" target="_blank" rel="noopener noreferrer" title="MITRE ATT&amp;CK ' + m.mitre + '">ATT&amp;CK ' + m.mitre + '</a>';
      return '<li class="item"><div class="item-head"><span class="item-title">' + esc(m.name) + '</span>' +
        (m.kind ? ' <span class="chip juris">' + esc(T(lang, 'malwareKind.' + m.kind)) + '</span>' : '') + links + '</div>' +
        (m.aliases && m.aliases.length ? '<p class="muted small">' + esc(T(lang, 'aliases') + T(lang, 'sepColon') + m.aliases.join(T(lang, 'sepList'))) + '</p>' : '') +
        (m.note ? '<p class="item-body">' + esc(pick(m.note, lang)) + '</p>' : '') + '</li>';
    }).join('\n') + '\n</ul>'));
  }

  // outside intel
  var intel = stableSort((e.intel || []).filter(function (x) { return x.kind !== 'single-source'; }), byDate);
  if (intel.length) {
    out.push(section('intel', T(lang, 'intel'), '<ul class="items">\n' + intel.map(function (x) {
      refs.addAll(x.sources);
      return '<li class="item">' + (x.date ? '<span class="item-date">' + esc(x.date) + '</span> ' : '') +
        '<span class="item-body">' + esc(pick(x.summary, lang)) + (x.see && DPRK.entity(x.see) ? ' ' + unitLink(x.see, lang, '') : '') + '</span></li>';
    }).join('\n') + '\n</ul>'));
  }

  // locations
  if (e.locations && e.locations.length) {
    out.push(section('locations', T(lang, 'locations'), '<ul class="items">\n' + e.locations.map(function (x) {
      refs.addAll(x.sources);
      return '<li class="item"><span class="item-title">' + esc(pick(x.place, lang)) + '</span>' + (x.note ? '<p class="item-body">' + esc(pick(x.note, lang)) + '</p>' : '') + '</li>';
    }).join('\n') + '\n</ul>'));
  }

  // people
  if (e.people && e.people.length) {
    out.push(section('people', T(lang, 'people'), '<ul class="items">\n' + e.people.map(function (x) {
      refs.addAll(x.sources);
      var lk = x.status === 'official' ? 'advisory' : (x.status === 'sanctioned' ? 'sanction' : 'indictment');
      return '<li class="item"><div class="item-head"><span class="item-title">' + esc(x.name) + '</span> <span class="chip lk lk-' + lk + '">' + esc(T(lang, 'personStatus.' + x.status)) + '</span></div>' +
        '<p class="item-body">' + esc(pick(x.role, lang)) + '</p></li>';
    }).join('\n') + '\n</ul>', capitalise(T(lang, 'peopleHelp'), lang)));
  }

  // timeline
  if (e.timeline && e.timeline.length) {
    out.push(section('timeline', T(lang, 'timeline'), '<ol class="timeline">\n' + e.timeline.map(function (ev) {
      refs.addAll(ev.sources);
      return '<li class="tl-item' + (ev.confidence ? ' conf-' + esc(ev.confidence) : '') + '"><span class="tl-date">' + esc(ev.date || '') + '</span>' +
        '<span class="tl-body">' + esc(pick(ev, lang)) + confChip(ev.confidence, lang) + '</span></li>';
    }).join('\n') + '\n</ol>'));
  }

  // related units
  var rel = (e.related || []).filter(function (r) { return DPRK.entity(r) && r !== id; });
  if (rel.length) out.push(section('related', T(lang, 'related'), '<p class="related-list">' + rel.map(function (r) { return unitLink(r, lang, ''); }).join(' ') + '</p>'));

  // references
  out.push(section('refs', T(lang, 'references'), refs.html(lang)));

  // head
  var siteName = site[lang].siteName;
  var titleName = lang === 'zh' ? (e.names.en && e.names.en !== e.names.zh ? e.names.zh + '（' + e.names.en + '）' : e.names.zh)
    : (e.names.ko ? e.names.en + ' (' + e.names.ko + ')' : e.names.en);
  var title = titleName + (lang === 'zh' ? '｜' : ' | ') + siteName;
  var desc = excerpt(pick(e.descriptions, lang), lang === 'zh' ? 110 : 160, lang);
  var rel0 = (lang === 'en' ? 'en/' : '') + 'unit/' + id + '.html';
  var crumbs = [
    { name: T(lang, 'home'), href: homeHref, rel: lang === 'en' ? 'en/' : '' },
    { name: T(lang, 'unitIndex'), href: indexHref, rel: (lang === 'en' ? 'en/' : '') + 'units.html' },
    { name: name, rel: rel0 }
  ];
  var head = seoHead({
    lang: lang, title: title, ogTitle: titleName, description: desc, ogType: 'article', rel: rel0,
    alt: { zh: 'unit/' + id + '.html', en: 'en/unit/' + id + '.html' },
    ld: webPageLd(lang, titleName, desc, rel0, crumbs)
  }, '  ');
  return pageShell({
    lang: lang, depth: depth, head: head, bodyClass: 'page-unit cat-' + e.category, crumbs: crumbs,
    switchHref: lang === 'zh' ? '../en/unit/' + id + '.html' : '../../unit/' + id + '.html',
    indexHref: indexHref,
    main: '<article class="unit">\n' + out.join('\n') + '\n</article>'
  });
}
function capitalise(s, lang) { return lang === 'en' ? s.charAt(0).toUpperCase() + s.slice(1) + '.' : s + '。'; }

/* ---------- unit index ---------- */
function indexPage(lang) {
  var depth = lang === 'en' ? 1 : 0;
  var collator = new Intl.Collator(lang === 'zh' ? 'zh-Hant' : 'en', { sensitivity: 'base', numeric: true });
  var groups = CAT_ORDER.map(function (cat) {
    var ids = IDS.filter(function (id) { return DPRK.entity(id).category === cat; });
    ids = stableSort(ids, function (a, b) { return collator.compare(mainName(DPRK.entity(a), lang), mainName(DPRK.entity(b), lang)) || (a < b ? -1 : a > b ? 1 : 0); });
    return { cat: cat, ids: ids };
  }).filter(function (g) { return g.ids.length; });
  // categories not in CAT_ORDER (should not happen; kept so no unit is ever dropped)
  var known = {};
  CAT_ORDER.forEach(function (c) { known[c] = 1; });
  var rest = IDS.filter(function (id) { return !known[DPRK.entity(id).category]; });
  if (rest.length) fail('unknown categories for: ' + rest.join(', '));

  var main = '<header class="u-head">\n<h1>' + esc(T(lang, 'unitIndex')) + '</h1>\n<p class="lead">' + esc(T(lang, 'indexLead', { n: IDS.length })) + '</p>\n' +
    '<p class="cta"><a class="btn primary" href="./">' + esc(T(lang, 'openChartHome')) + '</a></p>\n' +
    siteLinks(lang, '', 'units', 'page-links', false) + '\n' +
    '<nav class="cat-nav" aria-label="' + esc(T(lang, 'categories')) + '"><ul>' + groups.map(function (g) {
      return '<li><a href="#cat-' + g.cat + '">' + swatch(g.cat) + esc(T(lang, 'cat.' + g.cat)) + ' <span class="muted">' + g.ids.length + '</span></a></li>';
    }).join('') + '</ul></nav>\n</header>\n' +
    groups.map(function (g) {
      return '<section class="sec cat-group" id="cat-' + g.cat + '" aria-labelledby="h-cat-' + g.cat + '">\n<h2 id="h-cat-' + g.cat + '">' + swatch(g.cat) + esc(T(lang, 'cat.' + g.cat)) +
        ' <span class="muted count">' + g.ids.length + '</span></h2>\n<ul class="unit-list">\n' + g.ids.map(function (id) {
          var e = DPRK.entity(id), sub = subName(e, lang);
          return '<li><a class="unit-name" href="unit/' + esc(id) + '.html">' + esc(mainName(e, lang)) + '</a>' +
            (sub ? ' <span class="unit-sub" lang="' + (lang === 'zh' ? 'en' : 'ko') + '">' + esc(sub) + '</span>' : '') +
            '<p class="unit-desc">' + esc(excerpt(pick(e.descriptions, lang), lang === 'zh' ? 70 : 150, lang)) + '</p></li>';
        }).join('\n') + '\n</ul>\n</section>';
    }).join('\n');

  var rel0 = (lang === 'en' ? 'en/' : '') + 'units.html';
  var title = site[lang].unitsTitle + (lang === 'zh' ? '｜' : ' | ') + site[lang].siteName;
  var desc = String(site[lang].unitsDescription).replace('{n}', IDS.length);
  var crumbs = [
    { name: T(lang, 'home'), href: 'index.html', rel: lang === 'en' ? 'en/' : '' },
    { name: T(lang, 'unitIndex'), rel: rel0 }
  ];
  var head = seoHead({
    lang: lang, title: title, ogTitle: site[lang].unitsTitle, description: desc, rel: rel0,
    alt: { zh: 'units.html', en: 'en/units.html' },
    ld: webPageLd(lang, site[lang].unitsTitle, desc, rel0, crumbs)
  }, '  ');
  return pageShell({
    lang: lang, depth: depth, head: head, bodyClass: 'page-index', crumbs: crumbs,
    switchHref: lang === 'zh' ? 'en/units.html' : '../units.html',
    indexHref: 'units.html', current: 'units',
    main: main
  });
}

/* ---------- reading pages: methods, vendor code names, flow of funds ---------- */
/**
 * Page texts live in content/<page>.<lang>.txt, a small plain-text format read here (zero dependencies):
 *
 *   description: one line for <meta name="description">
 *   ---
 *   Lead paragraphs (everything before the first heading).
 *   ## Section title {#id}
 *   ### Sub-section title {#id}
 *
 * Blocks are separated by blank lines; a block whose lines all start with "- " is a list, any other block is
 * one paragraph (its lines are joined). Inline: [text](href) is a link (relative paths resolve from the page's
 * own folder, so "unit/rgb.html" and "codenames.html" work in both languages), *text* is set in italics.
 * Lines starting with "//" are comments. Every heading needs an {#id}; generated lists are attached to ids.
 */
function readContent(name, lang) {
  var rel = 'content/' + name + '.' + lang + '.txt';
  var text;
  try { text = readText(rel); } catch (e) { fail('cannot read ' + rel + ': ' + e.message); }
  var cut = text.indexOf('\n---\n');
  if (cut < 0) fail(rel + ': missing the "---" line that ends the header');
  var meta = {};
  text.slice(0, cut).split('\n').forEach(function (l) {
    var m = /^(\w+):\s*(.*)$/.exec(l.trim());
    if (m) meta[m[1]] = m[2].trim();
  });
  if (!meta.description) fail(rel + ': "description:" line required');
  var blocks = [], cur = [];
  function flush() { if (cur.length) { blocks.push(cur); cur = []; } }
  text.slice(cut + 5).split('\n').forEach(function (l) {
    if (/^\s*\/\//.test(l)) return;
    if (/^#{2,3} /.test(l)) { flush(); blocks.push([l.trim()]); return; }
    if (!l.trim()) { flush(); return; }
    cur.push(l.trim());
  });
  flush();
  return { rel: rel, meta: meta, blocks: blocks };
}
function inlineText(s, rel) {
  var out = '', last = 0, re = /\[([^\]]+)\]\(([^)\s]+)\)|\*([^*]+)\*/g, m;
  while ((m = re.exec(s))) {
    out += esc(s.slice(last, m.index));
    if (m[3] != null) out += '<i>' + esc(m[3]) + '</i>';
    else if (/^https?:/i.test(m[2])) {
      if (!safeUrl(m[2])) fail(rel + ': unsafe link ' + m[2]);
      out += '<a href="' + esc(m[2]) + '" target="_blank" rel="noopener noreferrer">' + esc(m[1]) + '</a>';
    } else {
      if (/^(?:[a-z][a-z0-9+.\-]*:|\/)/i.test(m[2])) fail(rel + ': links must be http(s) or relative: ' + m[2]);
      out += '<a href="' + esc(m[2]) + '">' + esc(m[1]) + '</a>';
    }
    last = re.lastIndex;
  }
  return out + esc(s.slice(last));
}
/**
 * Renders a content file. hooks[id] (HTML) is appended at the end of the section or sub-section with that id;
 * every hook must find its id. Returns { lead, body, titles: {id: heading HTML} }.
 */
function renderContent(c, lang, hooks) {
  hooks = hooks || {};
  var lead = [], body = [], titles = {}, open2 = null, open3 = null;
  var joiner = lang === 'zh' ? '' : ' ';
  function close(id) { if (hooks[id]) body.push(hooks[id]); body.push('</section>'); }
  function closeSub() { if (open3) { close(open3); open3 = null; } }
  function closeSec() { closeSub(); if (open2) { close(open2); open2 = null; } }
  c.blocks.forEach(function (b) {
    var h = b.length === 1 ? /^(#{2,3}) (.+?)\s*\{#([a-z0-9-]+)\}$/.exec(b[0]) : null;
    if (b.length === 1 && /^#{2,3} /.test(b[0]) && !h) fail(c.rel + ': heading needs an {#id}: ' + b[0]);
    if (h) {
      var id = h[3];
      if (titles.hasOwnProperty(id)) fail(c.rel + ': duplicate heading id #' + id);
      titles[id] = inlineText(h[2], c.rel);
      if (h[1].length === 2) {
        closeSec();
        open2 = id;
        body.push('<section class="sec sec-' + id + '" aria-labelledby="h-' + id + '">\n<h2 id="h-' + id + '">' + titles[id] + '</h2>');
      } else {
        if (!open2) fail(c.rel + ': ### heading outside a ## section: ' + b[0]);
        closeSub();
        open3 = id;
        body.push('<section class="subsec subsec-' + id + '" aria-labelledby="h-' + id + '">\n<h3 id="h-' + id + '">' + titles[id] + '</h3>');
      }
      return;
    }
    var html = b.every(function (l) { return /^- /.test(l); })
      ? '<ul class="doc-list">\n' + b.map(function (l) { return '<li>' + inlineText(l.slice(2), c.rel) + '</li>'; }).join('\n') + '\n</ul>'
      : '<p>' + inlineText(b.join(joiner), c.rel) + '</p>';
    (open2 ? body : lead).push(html);
  });
  closeSec();
  Object.keys(hooks).forEach(function (k) { if (!titles.hasOwnProperty(k)) fail(c.rel + ': no heading {#' + k + '} for the generated list'); });
  return { lead: lead.join('\n'), body: body.join('\n'), titles: titles };
}
/** o = { key (SITE_PAGES key), file, lang, titleKey, content, lead, headExtra?, body } */
function docPage(o) {
  var lang = o.lang, title = T(lang, o.titleKey), rel0 = (lang === 'en' ? 'en/' : '') + o.file;
  var desc = o.content.meta.description;
  var crumbs = [
    { name: T(lang, 'home'), href: 'index.html', rel: lang === 'en' ? 'en/' : '' },
    { name: title, rel: rel0 }
  ];
  var head = seoHead({
    lang: lang, title: title + (lang === 'zh' ? '｜' : ' | ') + site[lang].siteName, ogTitle: title, description: desc,
    ogType: 'article', rel: rel0, alt: { zh: o.file, en: 'en/' + o.file }, ld: webPageLd(lang, title, desc, rel0, crumbs)
  }, '  ');
  var main = '<article class="doc doc-' + o.key + '">\n<header class="u-head">\n<h1>' + esc(title) + '</h1>\n' +
    (o.lead ? '<div class="lead">\n' + o.lead + '\n</div>\n' : '') + (o.headExtra || '') + '</header>\n' + o.body + '\n</article>';
  return pageShell({
    lang: lang, depth: lang === 'en' ? 1 : 0, head: head, bodyClass: 'page-doc page-' + o.key, crumbs: crumbs,
    switchHref: lang === 'zh' ? 'en/' + o.file : '../' + o.file, indexHref: 'units.html', current: o.key, main: main
  });
}

function methodsPage(lang) {
  var c = readContent('methods', lang), r = renderContent(c, lang);
  return docPage({ key: 'methods', file: 'methods.html', lang: lang, titleKey: 'pageMethods', content: c, lead: r.lead, body: r.body });
}

/**
 * Vendor naming conventions shown above each vendor's table on the code-name page:
 * content/codename-vendors.json = { "<by, exactly as in DPRK.addCodenames>": { "zh": "...", "en": "..." } }.
 * A vendor without an entry, or with an empty text in the page's language, gets no note.
 */
var VENDOR_NOTES = (function () {
  try { return JSON.parse(readText('content/codename-vendors.json')); } catch (e) { fail('content/codename-vendors.json: ' + e.message); }
})();
function unitItemList(ids, lang) {
  return '<ul class="flow-units">\n' + ids.map(function (id) {
    return '<li>' + unitLink(id, lang, 'unit/') + '<p class="unit-desc">' + esc(excerpt(pick(DPRK.entity(id).descriptions, lang), lang === 'zh' ? 70 : 150, lang)) + '</p></li>';
  }).join('\n') + '\n</ul>';
}
function codenamesPage(lang) {
  var c = readContent('codenames', lang), r = renderContent(c, lang);
  var list = DPRK.codenameList(), refs = new RefBook(), parts = r.body ? [r.body] : [];
  var collator = new Intl.Collator(lang === 'zh' ? 'zh-Hant' : 'en', { sensitivity: 'base', numeric: true });
  var th = function (k) { return '<th scope="col">' + esc(T(lang, k)) + '</th>'; };
  var nameCell = function (x) {
    return '<span class="cn-name">' + esc(x.name) + '</span>' + (x.note ? '<span class="cn-note">' + esc(pick(x.note, lang)) + '</span>' : '');
  };
  if (!list.length) {
    parts.push('<section class="sec sec-cn-empty">\n<p class="muted">' + esc(T(lang, 'cnEmpty')) + '</p>\n</section>');
  } else {
    // by unit: units in category order, then by name; each unit's names by vendor, then by name
    var byUnit = {}, unitIds = [];
    list.forEach(function (x) {
      if (!byUnit[x.entityId]) { byUnit[x.entityId] = []; unitIds.push(x.entityId); }
      byUnit[x.entityId].push(x);
      refs.addAll(x.sources);
    });
    unitIds = stableSort(unitIds, function (a, b) {
      var ea = DPRK.entity(a), eb = DPRK.entity(b);
      return (CAT_ORDER.indexOf(ea.category) - CAT_ORDER.indexOf(eb.category)) || collator.compare(mainName(ea, lang), mainName(eb, lang)) || cmpStr(a, b);
    });
    parts.push(section('cn-unit', T(lang, 'cnByUnit'), '<div class="table-wrap"><table class="cn-table">\n<thead><tr>' + th('cnUnit') + th('cnName') + th('cnVendor') + '</tr></thead>\n' +
      unitIds.map(function (id) {
        var rows = stableSort(byUnit[id], cnCompare);
        return '<tbody>\n' + rows.map(function (x, i) {
          return '<tr>' + (i === 0 ? '<th scope="row"' + (rows.length > 1 ? ' rowspan="' + rows.length + '"' : '') + '>' + unitLink(id, lang, 'unit/') + '</th>' : '') +
            '<td>' + nameCell(x) + '</td><td>' + esc(x.by.join(T(lang, 'sepList'))) + '</td></tr>';
        }).join('\n') + '\n</tbody>';
      }).join('\n') + '\n</table></div>'));

    // by vendor: vendors alphabetically; a name registered by two vendors appears under both
    var vendors = [], byVendor = {}, slugOf = {}, slugs = {};
    list.forEach(function (x) {
      x.by.forEach(function (v) { if (!byVendor[v]) { byVendor[v] = []; vendors.push(v); } byVendor[v].push(x); });
    });
    vendors = stableSort(vendors, function (a, b) { return cmpStr(lc(a), lc(b)) || cmpStr(a, b); });
    vendors.forEach(function (v, i) {
      var s = 'v-' + (lc(v).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || String(i + 1));
      while (slugs[s]) s += '-' + (i + 1);
      slugs[s] = 1; slugOf[v] = s;
    });
    parts.push(section('cn-vendor', T(lang, 'cnByVendor'),
      '<nav class="cat-nav" aria-label="' + esc(T(lang, 'cnVendors')) + '"><ul>' + vendors.map(function (v) {
        return '<li><a href="#' + slugOf[v] + '">' + esc(v) + ' <span class="muted">' + byVendor[v].length + '</span></a></li>';
      }).join('') + '</ul></nav>\n' +
      vendors.map(function (v) {
        var note = VENDOR_NOTES && VENDOR_NOTES[v] && typeof VENDOR_NOTES[v][lang] === 'string' ? VENDOR_NOTES[v][lang].trim() : '';
        var rows = stableSort(byVendor[v], function (a, b) { return cmpStr(lc(a.name), lc(b.name)); });
        return '<div class="cn-vendor" id="' + slugOf[v] + '">\n<h3>' + esc(v) + ' <span class="muted count">' + rows.length + '</span></h3>\n' +
          (note ? '<p class="help">' + esc(note) + '</p>\n' : '') +
          '<div class="table-wrap"><table class="cn-table">\n<thead><tr>' + th('cnName') + th('cnUnit') + '</tr></thead>\n<tbody>\n' +
          rows.map(function (x) { return '<tr><td>' + nameCell(x) + '</td><td>' + unitLink(x.entityId, lang, 'unit/') + '</td></tr>'; }).join('\n') +
          '\n</tbody>\n</table></div>\n</div>';
      }).join('\n')));
    parts.push(section('refs', T(lang, 'references'), refs.html(lang)));
  }
  return docPage({ key: 'codenames', file: 'codenames.html', lang: lang, titleKey: 'pageCodenames', content: c, lead: r.lead, body: parts.join('\n') });
}

/**
 * Flow of funds. Stage ids are headings in content/flow.<lang>.txt. FLOW_MAP assigns entities to stages
 * (judged from each entity's own description; it is a typology, not a claim that two listed units ever
 * exchanged funds). Ids that do not exist (yet) are skipped. Entities of the independent blocks in
 * FLOW_BLOCKS that are not in the map are listed at the end under "Other related units".
 */
var FLOW_STAGES = ['steal', 'wallets', 'mix', 'cashout', 'repatriate'];
var IT_STAGES = ['it-jobs', 'it-pay', 'it-convert', 'it-return'];
var FLOW_BLOCKS = ['laundering', 'finance'];
var FLOW_MAP = {
  // theft: the units whose descriptions centre on cryptocurrency or bank theft
  'tradertraitor': ['steal'],
  'cryptocore': ['steal'],
  'citrine-sleet': ['steal'],
  'apt38-bluenoroff': ['steal'],
  'lazarus': ['steal'],
  // mixers and other laundering services
  'blender-io': ['mix'],
  'tornado-cash': ['mix'],
  'sinbad-io': ['mix'],
  'chipmixer': ['mix'],
  'railgun': ['mix'],
  // cash-out: OTC brokers, exchanges and payment platforms
  'otc-traders-china': ['cashout'],
  'garantex': ['cashout'],
  'huione-group': ['cashout'],
  // banks and their overseas representatives
  'foreign-trade-bank': ['repatriate', 'it-return'],
  'kkbc': ['repatriate', 'it-return'],
  'korea-daesong-bank': ['repatriate', 'it-return'],
  'first-credit-bank': ['repatriate'],
  'ryujong-credit-bank': ['it-return'],
  // IT-worker income
  'us-laptop-farms': ['it-jobs'],
  'taggcar': ['it-jobs'],
  'asatryan-llc': ['it-jobs'],
  'fortuna-llc': ['it-jobs'],
  'wang-shell-companies': ['it-pay'],
  'quangvietdnbg': ['it-convert']
};
function flowPage(lang) {
  var c = readContent('flow', lang), hooks = {};
  var collator = new Intl.Collator(lang === 'zh' ? 'zh-Hant' : 'en', { sensitivity: 'base', numeric: true });
  FLOW_STAGES.concat(IT_STAGES).forEach(function (st) {
    var ids = Object.keys(FLOW_MAP).filter(function (id) { return FLOW_MAP[id].indexOf(st) >= 0 && DPRK.entity(id); });
    hooks[st] = ids.length ? unitItemList(ids, lang) : '<p class="muted small">' + esc(T(lang, 'flowNone')) + '</p>';
  });
  var r = renderContent(c, lang, hooks);
  var other = {};
  ERAS.forEach(function (er) {
    er.nodes.forEach(function (n) { if (FLOW_BLOCKS.indexOf(n.group) >= 0 && !FLOW_MAP.hasOwnProperty(n.id) && DPRK.entity(n.id)) other[n.id] = 1; });
  });
  var otherIds = stableSort(Object.keys(other).sort(), function (a, b) { return collator.compare(mainName(DPRK.entity(a), lang), mainName(DPRK.entity(b), lang)); });
  var steps = '<nav class="flow-steps" aria-label="' + esc(T(lang, 'flowStages')) + '"><ol>' + FLOW_STAGES.map(function (st) {
    return '<li><a href="#h-' + st + '">' + r.titles[st] + '</a></li>';
  }).join('') + '</ol></nav>\n';
  var body = r.body + (otherIds.length ? '\n' + section('flow-other', T(lang, 'flowOther'), unitItemList(otherIds, lang), T(lang, 'flowOtherHelp')) : '');
  return docPage({ key: 'flow', file: 'flow.html', lang: lang, titleKey: 'pageFlow', content: c, lead: r.lead, headExtra: steps, body: body });
}

var DOC_PAGES = [
  { file: 'methods.html', build: methodsPage },
  { file: 'codenames.html', build: codenamesPage },
  { file: 'flow.html', build: flowPage }
];

/**
 * Relative links and in-page anchors in the generated pages must resolve: to another generated file, to a file
 * on disk, or to an id in the same page. index.html and en/index.html (the app) are not checked.
 */
function brokenLinks(files) {
  var bad = [];
  Object.keys(files).sort().forEach(function (rel) {
    if (!/\.html$/.test(rel) || rel === 'index.html' || rel === 'en/index.html') return;
    var html = files[rel], dir = path.posix.dirname(rel), ids = {};
    html.replace(/\sid="([^"]+)"/g, function (m, id) { ids[id] = 1; return m; });
    html.replace(/\shref="([^"]*)"/g, function (m, href) {
      href = href.replace(/&amp;/g, '&');
      if (/^(?:[a-z][a-z0-9+.\-]*:|\/\/)/i.test(href)) return m;
      if (href.charAt(0) === '#') { if (href.length > 1 && !ids[decodeURIComponent(href.slice(1))]) bad.push(rel + ': ' + href); return m; }
      var target = path.posix.normalize(path.posix.join(dir, href.split('#')[0].split('?')[0]));
      if (target === '.' || target.slice(-1) === '/') return m;
      if (!files.hasOwnProperty(target) && !fs.existsSync(path.join(ROOT, target))) bad.push(rel + ': ' + href);
      return m;
    });
  });
  return bad;
}

/* ---------- index.html head block and en/index.html ---------- */
function replaceHead(html, lang) {
  var a = html.indexOf(HEAD_START), b = html.indexOf(HEAD_END);
  if (a < 0 || b < a) fail('index.html: markers ' + HEAD_START + ' / ' + HEAD_END + ' not found in <head>');
  var lineStart = html.lastIndexOf('\n', a) + 1;
  var indent = html.slice(lineStart, a);
  return html.slice(0, a) + HEAD_START + '\n' + homeHead(lang) + '\n' + indent + html.slice(b);
}
/**
 * Every relative path (assets in css/, js/, data/, lib/, root icons, and page links such as units.html)
 * gets ../ in en/index.html, so it resolves to the same file as from index.html.
 * Hash links, absolute URLs and other schemes are left alone.
 */
function prefixAssets(html) {
  return html.replace(/(\s(?:src|href)\s*=\s*)(["'])([^"']*)\2/gi, function (m, pre, q, url) {
    if (!url || /^(?:[a-z][a-z0-9+.\-]*:|\/|#|\?)/i.test(url)) return m;
    return pre + q + '../' + url.replace(/^\.\//, '') + q;
  });
}
function englishIndex(zhIndex) {
  var html = replaceHead(zhIndex, 'en');
  if (!/<html lang="zh-Hant">/.test(html)) fail('index.html: expected <html lang="zh-Hant">');
  html = html.replace('<html lang="zh-Hant">', '<html lang="en">');
  return prefixAssets(html);
}

/* ---------- sitemap ---------- */
function sitemap() {
  var pairs = [['', 'en/'], ['units.html', 'en/units.html']].concat(DOC_PAGES.map(function (p) { return [p.file, 'en/' + p.file]; })).concat(IDS.map(function (id) { return ['unit/' + id + '.html', 'en/unit/' + id + '.html']; }));
  var urls = [];
  pairs.forEach(function (p) {
    [p[0], p[1]].forEach(function (loc) {
      urls.push('  <url>\n    <loc>' + esc(abs(loc)) + '</loc>\n' + (site.dateModified ? '    <lastmod>' + esc(site.dateModified) + '</lastmod>\n' : '') +
        '    <xhtml:link rel="alternate" hreflang="zh-Hant" href="' + esc(abs(p[0])) + '"/>\n' +
        '    <xhtml:link rel="alternate" hreflang="en" href="' + esc(abs(p[1])) + '"/>\n' +
        '    <xhtml:link rel="alternate" hreflang="x-default" href="' + esc(abs(p[0])) + '"/>\n  </url>');
    });
  });
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join('\n') + '\n</urlset>\n';
}

/* ---------- build ---------- */
var files = {};   // rel path -> content
files['index.html'] = replaceHead(indexHtml, 'zh');
files['en/index.html'] = englishIndex(files['index.html']);
LANGS.forEach(function (lang) {
  files[(lang === 'en' ? 'en/' : '') + 'units.html'] = indexPage(lang);
  DOC_PAGES.forEach(function (p) { files[(lang === 'en' ? 'en/' : '') + p.file] = p.build(lang); });
  IDS.forEach(function (id) { files[(lang === 'en' ? 'en/' : '') + 'unit/' + id + '.html'] = unitPage(id, lang); });
});
if (BASE) files['sitemap.xml'] = sitemap();

// the app panel links every era node to unit/<id>.html and en/unit/<id>.html: both must exist
var missingNodes = [];
ERAS.forEach(function (er) {
  er.nodes.forEach(function (n) {
    if (!files.hasOwnProperty('unit/' + n.id + '.html') || !files.hasOwnProperty('en/unit/' + n.id + '.html')) missingNodes.push(er.id + ':' + n.id);
  });
});
if (missingNodes.length) fail('era nodes without a unit page: ' + missingNodes.join(', '));
var broken = brokenLinks(files);
if (broken.length) fail('links to missing files or anchors:\n  ' + broken.join('\n  '));

// stale files: unit pages whose id is gone, and a sitemap left over from a build with a baseUrl
var stale = [];
['unit', 'en/unit'].forEach(function (dir) {
  var absDir = path.join(ROOT, dir);
  if (!fs.existsSync(absDir)) return;
  fs.readdirSync(absDir).sort().forEach(function (f) {
    var rel = dir + '/' + f;
    if (/\.html$/.test(f) && !files.hasOwnProperty(rel)) stale.push(rel);
  });
});
if (!BASE && fs.existsSync(path.join(ROOT, 'sitemap.xml'))) stale.push('sitemap.xml');

var changed = [], same = 0;
Object.keys(files).sort().forEach(function (rel) {
  var absPath = path.join(ROOT, rel);
  var cur = fs.existsSync(absPath) ? fs.readFileSync(absPath, 'utf8').replace(/\r\n/g, '\n') : null;
  if (cur === files[rel]) { same++; return; }
  changed.push({ rel: rel, missing: cur === null });
});

var total = 0;
Object.keys(files).forEach(function (rel) { total += Buffer.byteLength(files[rel], 'utf8'); });
if (!BASE) console.log('note: site.json "baseUrl" is empty, so canonical, hreflang, og:url, og:image and sitemap.xml are left out. Set it and run this script again to go live.');

if (CHECK) {
  if (!changed.length && !stale.length) {
    console.log('build-pages --check: OK, ' + Object.keys(files).length + ' generated files up to date');
    process.exit(0);
  }
  changed.forEach(function (c) { console.log('  ' + (c.missing ? 'missing:    ' : 'out of date: ') + c.rel); });
  stale.forEach(function (rel) { console.log('  stale:      ' + rel); });
  console.log('build-pages --check: FAIL, ' + (changed.length + stale.length) + ' file(s) need a rebuild (run node scripts/build-pages.js)');
  process.exit(1);
}

changed.forEach(function (c) {
  var absPath = path.join(ROOT, c.rel);
  fs.mkdirSync(path.dirname(absPath), { recursive: true });
  fs.writeFileSync(absPath, files[c.rel], 'utf8');
});
stale.forEach(function (rel) { fs.unlinkSync(path.join(ROOT, rel)); });
console.log('build-pages: ' + Object.keys(files).length + ' files (' + IDS.length + ' units x 2 languages, 2 unit indexes, ' + DOC_PAGES.length + ' reading pages x 2 languages, index.html head, en/index.html' +
  (BASE ? ', sitemap.xml' : '') + '), ' + Math.round(total / 1024) + ' KiB; ' + changed.length + ' written, ' + same + ' unchanged, ' + stale.length + ' removed');

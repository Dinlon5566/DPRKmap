/*
 * js/i18n.js — UI strings (繁體中文 / English).
 *
 * DPRK.i18n.t(key, vars?)  → string in the current UI language ({name} placeholders).
 * DPRK.i18n.setLang('zh'|'en') also sets <html lang> to zh-Hant / en.
 * Node labels in the chart are always bilingual and do NOT go through t().
 */
(function () {
  'use strict';
  var DPRK = window.DPRK;

  var S = {
    appTitle: { zh: '北韓網路行動組織圖', en: 'DPRK Cyber Operations Org Chart' },
    homeTitle: { zh: '回到首頁（簡介）', en: 'Back to the home page (introduction)' },
    eraTabsLabel: { zh: '選擇時代', en: 'Choose an era' },
    langToggle: { zh: 'English', en: '中文' },
    langToggleAria: { zh: '切換為英文介面', en: 'Switch interface to Chinese' },
    searchPlaceholder: { zh: '搜尋單位、事件、惡意程式…', en: 'Search units, incidents, malware…' },
    searchAria: { zh: '搜尋單位、事件或惡意程式', en: 'Search units, incidents or malware' },
    searchNone: { zh: '沒有符合的結果', en: 'No matches' },
    // second line of a search result that matched on something other than the shown name
    'searchWhy.alias': { zh: '別名', en: 'Alias' },
    'searchWhy.op': { zh: '行動', en: 'Operation' },
    'searchWhy.malware': { zh: '惡意程式', en: 'Malware' },
    'searchWhy.tool': { zh: '工具', en: 'Tool' },
    searchNotInEra: { zh: '不在任何時代圖中', en: 'Not in any era chart' },
    zoomIn: { zh: '放大', en: 'Zoom in' },
    zoomOut: { zh: '縮小', en: 'Zoom out' },
    fit: { zh: '全圖', en: 'Fit' },
    fitAria: { zh: '縮放至全圖', en: 'Fit chart to view' },
    about: { zh: '關於本圖', en: 'About this chart' },
    close: { zh: '關閉', en: 'Close' },
    dismiss: { zh: '關閉提示', en: 'Dismiss' },
    chartAria: { zh: '{era} 組織圖：{n} 個單位、{m} 條關係。點擊單位查看詳細資料。', en: 'Org chart for {era}: {n} units, {m} links. Click a unit for details.' },
    chartHint: { zh: '滾輪縮放 · 拖曳平移 · 點擊單位看詳情 · ←/→ 切換時代', en: 'Wheel to zoom · drag to pan · click a unit · ←/→ switch era' },
    // shown instead of chartHint while part of the chart lies outside the view
    chartHintMore: { zh: '還有更多單位在畫面外：拖曳平移，或按「全圖」看全部', en: 'More units lie off screen: drag to pan, or press Fit to see them all' },
    panelToggle: { zh: '詳細資料', en: 'Details' },
    panelToggleHome: { zh: '簡介', en: 'Introduction' },
    panelAria: { zh: '詳細資料面板', en: 'Details panel' },
    notices: { zh: '通知', en: 'Notices' },
    nodeRole: { zh: '單位', en: 'unit' },
    statusEntity: { zh: '已選取：{name}', en: 'Selected: {name}' },
    statusEra: { zh: '時代總覽：{era}', en: 'Era overview: {era}' },
    statusHome: { zh: '首頁：簡介', en: 'Home: introduction' },
    sepColon: { zh: '：', en: ': ' },
    sepList: { zh: '、', en: ', ' },

    // legend
    legend: { zh: '圖例', en: 'Legend' },
    'cat.leader': { zh: '最高領導人', en: 'Supreme leader' },
    'cat.organ': { zh: '機關／部門', en: 'Organ / department' },
    'cat.apt': { zh: '惡意網路行動單位', en: 'Malicious cyber unit' },
    'cat.it': { zh: 'IT 工作實體或掩護公司', en: 'IT worker entity or front company' },
    'cat.mixed': { zh: 'IT 工作及惡意網路活動', en: 'IT work and malicious cyber activity' },
    'cat.front': { zh: '掩護公司', en: 'Front company' },
    'cat.university': { zh: '大學', en: 'University' },
    'cat.finance': { zh: '金融機構', en: 'Financial institution' },
    'cat.foreign': { zh: '境外組織', en: 'Non-DPRK organisation' },
    'edge.control': { zh: '直接控制關係', en: 'Direct control' },
    'edge.confirmed': { zh: '已確認隸屬關係', en: 'Confirmed subordination' },
    'edge.inferred': { zh: '推測隸屬關係', en: 'Suspected subordination' },
    legendDisputed: { zh: '橘點：本時代位置有爭議', en: 'Orange dot: placement disputed in this era' },

    // confidence
    'conf.confirmed': { zh: '已確認', en: 'Confirmed' },
    'conf.reported': { zh: '有報導', en: 'Reported' },
    'conf.disputed': { zh: '有爭議', en: 'Disputed' },
    'conf.inferred': { zh: '推測', en: 'Inferred' },
    'conf.none': { zh: '未標示', en: 'Unrated' },
    'confHelp.confirmed': { zh: '聯合國、美國司法部等官方文件或制裁監督報告', en: 'UN, US DOJ or other official documents, or the sanctions-monitoring report' },
    'confHelp.reported': { zh: '可信廠商、媒體或南韓國情院', en: 'Credible vendor, media or ROK NIS' },
    'confHelp.disputed': { zh: '來源互相矛盾，見備註', en: 'Sources conflict (see the note)' },
    'confHelp.inferred': { zh: '推測，未經證實', en: 'Inference, unverified' },
    confidenceLevels: { zh: '信心等級', en: 'Confidence levels' },

    // legal kinds
    'legal.indictment': { zh: '起訴書', en: 'Indictment' },
    'legal.complaint': { zh: '刑事告訴', en: 'Complaint' },
    'legal.sanction': { zh: '制裁列名', en: 'Sanction' },
    'legal.advisory': { zh: '官方公告', en: 'Advisory' },
    'legal.reward': { zh: '懸賞', en: 'Reward' },
    'legal.court': { zh: '法院', en: 'Court' },

    // source types
    'src.un': { zh: '聯合國', en: 'UN' },
    'src.doj': { zh: '美國司法部', en: 'US DOJ' },
    'src.ofac': { zh: 'OFAC', en: 'OFAC' },
    'src.gov': { zh: '政府', en: 'Government' },
    'src.vendor': { zh: '資安廠商', en: 'Vendor' },
    'src.media': { zh: '媒體', en: 'Media' },
    'src.academic': { zh: '學術', en: 'Academic' },
    'src.testimony': { zh: '證詞', en: 'Testimony' },
    'src.notes': { zh: '筆記', en: 'Notes' },

    // panel sections
    aliases: { zh: '別名', en: 'Aliases' },
    founded: { zh: '成立', en: 'Founded' },
    dissolved: { zh: '撤銷', en: 'Dissolved' },
    inEras: { zh: '出現於', en: 'Appears in' },
    inErasHelp: { zh: '點選切換時代（保留選取）', en: 'Click to switch era (keeps selection)' },
    notInThisEra: { zh: '本時代圖中沒有此單位', en: 'Not in this era\'s chart' },
    thisEra: { zh: '本時代', en: 'In this era' },
    shownAs: { zh: '本時代標示為', en: 'Shown in this era as' },
    eraNodeConfidence: { zh: '本時代信心', en: 'Confidence in this era' },
    parents: { zh: '上級', en: 'Reports to' },
    children: { zh: '下轄', en: 'Oversees' },
    blockOf: { zh: '所屬區塊', en: 'Block' },
    blockNoParent: { zh: '此單位在獨立區塊中，不掛在組織樹上（公開來源未說明其上級）。', en: 'This unit sits in a separate block, outside the org tree (public sources do not name a parent).' },
    blocks: { zh: '獨立區塊', en: 'Separate blocks' },
    blocksHelp: { zh: '圖下方的方框：掛不上組織樹的單位（上級不明，或不是北韓機關）。', en: 'The framed boxes below the chart: units that cannot be placed in the org tree (no known parent, or not DPRK bodies).' },
    edgeKind: { zh: '關係', en: 'Link' },
    description: { zh: '說明', en: 'Description' },
    sanctions: { zh: '制裁', en: 'Sanctions' },
    sanctionList: { zh: '名單', en: 'List' },
    sanctionRef: { zh: '編號', en: 'Ref.' },
    sanctionDate: { zh: '日期', en: 'Date' },
    sanctionBasis: { zh: '依據', en: 'Basis' },
    legal: { zh: '起訴書與官方行動', en: 'Legal & official actions' },
    ttps: { zh: '攻擊手法', en: 'TTPs' },
    ttpsHelp: { zh: 'MITRE ATT&CK 技術編號', en: 'MITRE ATT&CK technique IDs' },
    targets: { zh: '攻擊與活動對象', en: 'Who it targets' },
    'targetKind.sector': { zh: '產業與對象', en: 'Sectors' },
    'targetKind.region': { zh: '國家與地區', en: 'Countries / regions' },
    incidents: { zh: '重大行動與事件', en: 'Notable operations' },
    locations: { zh: '活動地點', en: 'Where it operates' },
    people: { zh: '相關人員', en: 'People' },
    peopleHelp: { zh: '僅列已被公開制裁、起訴或官方文件點名者', en: 'only people publicly sanctioned, indicted or named in official documents' },
    'personStatus.sanctioned': { zh: '已受制裁', en: 'sanctioned' },
    'personStatus.indicted': { zh: '已被起訴', en: 'indicted' },
    'personStatus.both': { zh: '已受制裁並被起訴', en: 'sanctioned and indicted' },
    'personStatus.official': { zh: '官方文件點名', en: 'named in official documents' },
    profiles: { zh: '威脅情資檔案', en: 'Threat-intel profiles' },
    profilesHelp: { zh: '外部資料庫對這個單位的整理頁面，各家劃分群組的範圍不盡相同', en: 'External knowledge-base pages on this unit. Each one draws its group boundaries differently.' },
    'profileKind.mitre': { zh: 'MITRE ATT&CK', en: 'MITRE ATT&CK' },
    'profileKind.malpedia': { zh: 'Malpedia', en: 'Malpedia' },
    'profileKind.etda': { zh: 'ETDA 威脅群組卡', en: 'ETDA threat group card' },
    'profileKind.misp': { zh: 'MISP Galaxy', en: 'MISP Galaxy' },
    'profileKind.other': { zh: '其他資料庫', en: 'Other database' },
    malware: { zh: '惡意程式與工具', en: 'Malware & tools' },
    'malwareKind.backdoor': { zh: '後門', en: 'backdoor' },
    'malwareKind.rat': { zh: '遠端控制木馬', en: 'RAT' },
    'malwareKind.loader': { zh: '載入器', en: 'loader' },
    'malwareKind.downloader': { zh: '下載器', en: 'downloader' },
    'malwareKind.stealer': { zh: '竊資程式', en: 'stealer' },
    'malwareKind.ransomware': { zh: '勒索軟體', en: 'ransomware' },
    'malwareKind.wiper': { zh: '破壞性抹除程式', en: 'wiper' },
    'malwareKind.tool': { zh: '工具', en: 'tool' },
    'malwareKind.other': { zh: '其他', en: 'other' },
    intel: { zh: '外部情資', en: 'External intel' },
    timeline: { zh: '時間軸', en: 'Timeline' },
    references: { zh: '參考文獻', en: 'References' },
    related: { zh: '相關單位', en: 'Related entities' },
    noData: { zh: '（無）', en: '(none)' },
    openSource: { zh: '開啟來源（新分頁）', en: 'Open source (new tab)' },
    openDoc: { zh: '開啟原始文件（新分頁）', en: 'Open the source document (new tab)' },
    moreSources: { zh: '另有 {n} 份來源，見下方參考文獻', en: '{n} more sources in References below' },
    sourceMissing: { zh: '未知來源', en: 'Unknown source' },
    backToEra: { zh: '← 時代總覽', en: '← Era overview' },
    backToEraAria: { zh: '取消選取，回到時代總覽', en: 'Clear selection and return to the era overview' },
    unitPage: { zh: '單位頁面', en: 'Unit page' },
    unitPageHelp: { zh: '這個單位的獨立網頁，可以分享或加入書籤', en: 'A standalone page for this unit, to share or bookmark' },

    // era overview
    eraOverview: { zh: '時代總覽', en: 'Era overview' },
    dateRange: { zh: '期間', en: 'Period' },
    summary: { zh: '摘要', en: 'Summary' },
    caveats: { zh: '資料限制', en: 'Caveats' },
    changes: { zh: '與前一時代相比的變化', en: 'Changes vs previous era' },
    changesFirst: { zh: '這是第一個時代。', en: 'This is the first era.' },
    changesAuthored: { zh: '整理', en: 'Curated' },
    changesAuto: { zh: '自動比對（{prev} → {cur}）', en: 'Automatic diff ({prev} → {cur})' },
    added: { zh: '新增', en: 'Added' },
    removed: { zh: '移除', en: 'Removed' },
    reparented: { zh: '隸屬改變', en: 'Parent changed' },
    relabelled: { zh: '改名／標示改變', en: 'Renamed / relabelled' },
    noAutoChanges: { zh: '沒有偵測到節點或隸屬變化。', en: 'No node or parent changes detected.' },
    counts: { zh: '{n} 個單位 · {m} 條關係', en: '{n} units · {m} links' },
    clickHint: { zh: '點擊圖中任何單位，查看名稱、隸屬、制裁、起訴書、攻擊手法與來源。', en: 'Click any unit in the chart to see its names, parents, sanctions, legal actions, TTPs and sources.' },

    // banners
    dagreFail: {
      zh: '無法載入排版程式庫 dagre（lib/dagre.min.js 與 CDN 備援都失敗），圖表無法顯示。請確認檔案存在或網路連線。',
      en: 'Could not load the dagre layout library (both lib/dagre.min.js and the CDN fallback failed), so the chart cannot be drawn. Check that the file exists or that you are online.'
    },
    noEras: { zh: '沒有任何時代資料（data/era-*.js 未載入）。', en: 'No era data was loaded (data/era-*.js).' },
    dataProblems: { zh: '資料問題（開發用）：', en: 'Data problems (dev):' },
    renderError: { zh: '繪圖時發生錯誤：', en: 'Error while drawing the chart:' },

    // about dialog
    aboutTitle: { zh: '關於這張圖', en: 'About this chart' },
    aboutBody: {
      zh: [
        '這張圖整理北韓從事網路行動、派遣 IT 工作者的機關，以及這些機關之間的隸屬關係，並比較 2009 年以前、2009–2015、2016–2023 與 2025 年四個時代的變化。內容全部來自公開資料，包括聯合國安理會的決議、制裁名單與專家小組報告，2025 年的多邊制裁監督報告，美國司法部的起訴書、財政部的制裁公告、CISA 與 FBI 的警示，以及資安公司的研究和主要媒體的報導。',
        '每個單位和每條關係都註明出處，並依證據強弱分級。有聯合國或美國司法部等官方文件確認的，不另外標示。只見於資安公司、媒體或南韓國家情報院的，標為「有報導」。來源彼此矛盾的標為「有爭議」，備註會寫出各方的說法。沒有直接證據、只是推論的，則標為「推測」。',
        '北韓組織的公開資訊很少，各家說法常常對不上，連單位名稱的翻譯都不統一。這張圖是研究時的參考工具，不代表任何政府或機構的立場。內容和原始文件有出入時，請以原始文件為準。',
        '這個網站只有靜態網頁，不使用 cookie，也不蒐集或追蹤訪客的任何資料。版面排列用的是開放原始碼程式庫 dagre（MIT 授權），隨網站一起提供。只有在這份程式庫載入失敗時，網頁才會改從 jsDelivr 下載同一個版本。'
      ],
      en: [
        'This chart shows which North Korean bodies run cyber operations and send IT workers abroad, how they relate to one another, and how that changed across four eras: before 2009, 2009–2015, 2016–2023 and 2025. Everything comes from public sources: UN Security Council resolutions, sanctions lists and Panel of Experts reports, the 2025 multilateral sanctions-monitoring report, US Department of Justice indictments, Treasury sanctions notices, CISA and FBI advisories, security-company research and major media.',
        'Every unit and every link cites its sources and is graded by the strength of the evidence. Anything confirmed by official documents, such as those of the UN or the US Department of Justice, carries no label. Items that rest on security companies, media or South Korea\'s National Intelligence Service are marked “Reported”. Where sources contradict each other, the item is marked “Disputed” and a note sets out who says what. Inferences without direct evidence are marked “Inferred”.',
        'Public information on North Korean organisations is thin, accounts often disagree, and even the names are translated in different ways. This chart is a research aid and does not represent the position of any government or organisation. Where it differs from an original document, trust the document.',
        'The site is a set of static pages. It sets no cookies and does not collect or track anything about its visitors. The layout uses dagre, an open-source library (MIT licence) that ships with the site. Only if that copy fails to load does the page fetch the same version from jsDelivr.'
      ]
    },
    keyboardHelp: { zh: '鍵盤操作：按 ← 或 → 切換時代，按 / 搜尋，按 Esc 取消選取。也可以用 Tab 移到單位上，再按 Enter 選取。', en: 'Keyboard: press ← or → to change era, / to search and Esc to clear the selection. You can also Tab to a unit and press Enter to select it.' }
  };

  // Language of the page as served (index.html is zh-Hant, en/index.html is en). Read once at load,
  // before setLang() starts rewriting <html lang>; app.js uses it when the URL hash has no "lang".
  var pageLang = /^en\b/i.test(document.documentElement.getAttribute('lang') || '') ? 'en' : 'zh';
  var lang = pageLang;

  function t(key, vars) {
    var entry = S[key];
    var s;
    if (!entry) s = key;
    else s = entry[lang] != null ? entry[lang] : entry.zh;
    if (vars && typeof s === 'string') {
      s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? String(vars[k]) : m; });
    }
    return s;
  }

  /** Pick the current-language string from a {zh,en} object (falls back to the other language). */
  function pick(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    var v = obj[lang];
    if (v == null || v === '') v = lang === 'zh' ? obj.en : obj.zh;
    return v == null ? '' : String(v);
  }

  function setLang(l) {
    lang = l === 'en' ? 'en' : 'zh';
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-Hant' : 'en');
    return lang;
  }

  DPRK.i18n = {
    strings: S,
    t: t,
    pick: pick,
    setLang: setLang,
    pageLang: pageLang,
    lang: function () { return lang; }
  };
})();

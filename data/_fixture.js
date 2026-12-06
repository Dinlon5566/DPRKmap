/*
 * data/_fixture.js — 前端開發用假資料（整合時從 index.html 移除）。
 * 內容大致取材自公開資訊，但僅供版面／互動測試，不是正式資料；正式資料見 data/era-*.js。
 *
 * 與真資料並存時：只登錄「尚未存在」的來源與實體（避免 duplicate id throw），
 * 時代 id 為 fixture-a / fixture-b，不與正式時代衝突。
 */
(function () {
  function onlyNew(obj, table) {
    var out = {};
    Object.keys(obj).forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(table, k)) out[k] = obj[k]; });
    return out;
  }

  var S1 = { id: 'other-fixture-1', loc: 'p.1' };
  var S2 = 'other-fixture-2';

  DPRK.addSources(onlyNew({
    'other-fixture-1': {
      title: 'Fixture source A (dev only)',
      publisher: 'DPRKmap fixture',
      date: '2025-01-01',
      url: 'https://example.org/fixture-a',
      type: 'notes'
    },
    'other-fixture-2': {
      title: 'Fixture source B (dev only)',
      publisher: 'DPRKmap fixture',
      date: '2025-06-01',
      type: 'media'
    }
  }, DPRK.sources));

  var rgbIsFixture = !DPRK.entity('rgb');   // 只對 fixture 自己登錄的 rgb 打補丁

  DPRK.addEntities(onlyNew({
    'leader': {
      names: { zh: '最高領導人', en: 'Supreme Leader', ko: '최고령도자' },
      short: { zh: '領導人', en: 'Leader' },
      category: 'leader',
      descriptions: { zh: '北韓最高領導人，直接掌控偵察總局等網路單位。', en: 'The DPRK supreme leader, who directly controls cyber units such as the RGB.' },
      sources: [S1],
      timeline: [{ date: '2011-12', zh: '金正恩繼任。', en: 'Kim Jong Un succeeds Kim Jong Il.', sources: [S1], confidence: 'confirmed' }]
    },
    'kpa-supreme-command': {
      names: { zh: '朝鮮人民軍最高司令部', en: "Korean People's Army Supreme Command" },
      short: { zh: '人民軍最高司令部', en: 'KPA Supreme Command' },
      category: 'organ',
      descriptions: { zh: '人民軍的最高指揮機構。', en: "The top command body of the Korean People's Army." },
      sources: [S1]
    },
    'gsd': {
      names: { zh: '總參謀部', en: 'General Staff Department' },
      aliases: ['GSD'],
      category: 'organ',
      descriptions: { zh: '人民軍作戰指揮中樞，偵察總局在其之下。', en: 'The KPA operational command hub; the RGB sits beneath it.' },
      sources: [S1]
    },
    'rgb': {
      names: { zh: '偵察總局', en: 'Reconnaissance General Bureau', ko: '정찰총국' },
      short: { zh: '偵察總局（RGB）', en: 'RGB' },
      aliases: ['RGB', 'KPe.031'],
      category: 'organ',
      descriptions: {
        zh: '北韓主要的情報與網路行動機構，2009 年由多個單位整併而成。',
        en: 'The DPRK\'s primary intelligence and cyber operations agency, formed in 2009 from a merger of several units.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.031', date: '2016-03-02', basis: 'UNSCR 2270' }],
      founded: '2009-02',
      sources: [S1, S2],
      timeline: [{ date: '2009-02', zh: '整併成立。', en: 'Formed by merger.', sources: [S1], confidence: 'reported' }],
      related: ['third-bureau']
    },
    'moranbong': {
      names: { zh: '牡丹峰大學', en: 'Moranbong University' },
      category: 'university',
      descriptions: { zh: '為偵察總局培養網路人才的大學。', en: 'A university that trains cyber personnel for the RGB.' },
      sources: [S1]
    },
    'third-bureau': {
      names: { zh: '第 3 局（技術偵察局）', en: 'Third Bureau (Technical Reconnaissance Bureau)' },
      short: { zh: '第 3 局', en: 'Third Bureau' },
      category: 'organ',
      descriptions: { zh: '偵察總局下負責網路行動的局。', en: 'The RGB bureau responsible for cyber operations.' },
      sources: [S1]
    },
    'rc-110': {
      names: { zh: '110 研究所', en: '110 Research Center' },
      aliases: ['Lab 110', 'Bureau 121'],
      category: 'organ',
      descriptions: { zh: '第 3 局下的網路行動單位，常與「Lazarus Group」連結。', en: 'A Third Bureau cyber unit often associated with the "Lazarus Group".' },
      sources: [S1, S2]
    },
    'temp-hermit': {
      names: { zh: 'Temp.Hermit', en: 'Temp.Hermit' },
      category: 'apt',
      descriptions: { zh: '與 110 研究所相關的 APT 群集。', en: 'An APT cluster associated with the 110 Research Center.' },
      sources: [S2],
      ttps: [{ id: 'T1566.001', name: { zh: '魚叉式網路釣魚附件', en: 'Spearphishing Attachment' },
        note: { zh: '以求職信為誘餌寄送惡意附件。', en: 'Malicious attachments disguised as job applications.' }, sources: [S2] }],
      legal: [{ kind: 'complaint', title: 'United States v. Park Jin Hyok (criminal complaint, unsealed)', date: '2018-09-06',
        jurisdiction: 'US (C.D. Cal.)', sources: [S1],
        summary: { zh: '美國司法部起訴朴振赫，指其為朝鮮博覽會合資公司員工並參與多起攻擊。', en: 'DOJ charged Park Jin Hyok, alleged to work for Chosun Expo, over multiple intrusions.' } }],
      intel: [{ date: '2025-06', sources: [S2],
        summary: { zh: '廠商報告指此群集持續針對國防與航太產業。', en: 'Vendor reporting says the cluster keeps targeting defence and aerospace.' } }]
    },
    'chosun-expo': {
      names: { zh: '朝鮮博覽會合資公司', en: 'Korea Expo Joint Venture Corporation' },
      aliases: ['Chosun Expo'],
      category: 'front',
      descriptions: { zh: '110 研究所使用的掩護公司。', en: 'A front company used by the 110 Research Center.' },
      sources: [S2]
    },
    'sac': {
      names: { zh: '國務委員會', en: 'State Affairs Commission', ko: '국무위원회' },
      category: 'organ',
      descriptions: { zh: '北韓最高國家權力機構，2016 年 6 月成立。', en: 'The DPRK\'s supreme state body, established in June 2016.' },
      founded: '2016-06',
      sources: [S1]
    },
    'mss': {
      names: { zh: '國家保衛省', en: 'Ministry of State Security' },
      aliases: ['MSS'],
      category: 'organ',
      descriptions: { zh: '北韓秘密警察與反情報機構。', en: 'The DPRK secret police and counter-intelligence ministry.' },
      sources: [S1]
    },
    'apt37': {
      names: { zh: 'APT37', en: 'APT37' },
      aliases: ['ScarCruft', 'Reaper'],
      category: 'apt',
      descriptions: { zh: '一般歸屬國家保衛省的 APT 群集。', en: 'An APT cluster generally attributed to the MSS.' },
      sources: [S2],
      ttps: [{ id: 'T1203', name: { zh: '利用用戶端漏洞執行', en: 'Exploitation for Client Execution' }, sources: [S2] }]
    },
    'kwp-cc': {
      names: { zh: '朝鮮勞動黨中央委員會', en: "Korean Workers' Party Central Committee" },
      short: { zh: '勞動黨中央', en: 'WPK CC' },
      category: 'organ',
      descriptions: { zh: '執政黨的中央機構。', en: 'The central body of the ruling party.' },
      sources: [S1]
    },
    'mid': {
      names: { zh: '軍需工業部', en: 'Munitions Industry Department' },
      aliases: ['MID', 'KPe.028'],
      category: 'organ',
      descriptions: { zh: '勞動黨中央負責武器生產的部門，轄下有 IT 工作者單位。', en: 'The party department responsible for weapons production, with IT worker units beneath it.' },
      sources: [S1]
    },
    'gb-313': {
      names: { zh: '313 總局', en: '313 General Bureau' },
      category: 'organ',
      descriptions: { zh: '軍需工業部下的 IT 工作者派遣機構。', en: 'An MID body that dispatches IT workers abroad.' },
      sources: [S1]
    },
    'yanbian-silverstar': {
      names: { zh: '延邊銀星網路', en: 'Yanbian Silver Star Network' },
      aliases: ['Yanbian Silverstar'],
      category: 'it',
      descriptions: { zh: '設於中國的 IT 工作者公司。', en: 'A China-based IT worker company.' },
      sanctions: [{ list: 'OFAC', ref: 'SDN', date: '2018-09-13', basis: 'E.O. 13722' }],
      sources: [S1]
    },
    'volasys-silverstar': {
      names: { zh: 'Volasys Silverstar', en: 'Volasys Silverstar' },
      category: 'it',
      descriptions: { zh: '延邊銀星的俄羅斯前台公司。', en: 'A Russia-based front of Yanbian Silverstar.' },
      sanctions: [{ list: 'OFAC', ref: 'SDN', date: '2018-09-13', basis: 'E.O. 13722' }],
      sources: [S1]
    },
    'it-worker-unit-mid': {
      names: { zh: '北韓 IT 工作者單位', en: 'DPRK IT worker unit' },
      category: 'mixed',
      descriptions: { zh: '同時從事 IT 工作與惡意網路活動的單位。', en: 'A unit engaged in both IT work and malicious cyber activity.' },
      sources: [S2]
    },
    'rc-227': {
      names: { zh: '227 研究所', en: 'Research Center 227' },
      category: 'organ',
      descriptions: { zh: '報導指 2025 年 3 月成立的偵察總局單位（僅正文提及）。', en: 'An RGB unit reportedly established in March 2025 (text-only mention).' },
      founded: '2025-03',
      sources: [S2]
    }
  }, DPRK.entities));

  // 跨檔補丁示範：合併 legal 陣列（finalize() 時套用、完全相同者去重）。
  if (rgbIsFixture) {
    DPRK.addPatch('rgb', {
      legal: [{ kind: 'sanction', title: 'UNSCR 2270 Annex II (KPe.031)', date: '2016-03-02', jurisdiction: 'UN',
        sources: [S1], summary: { zh: '安理會將偵察總局列入制裁名單。', en: 'The Security Council designated the RGB.' } }]
    });
    DPRK.addTimeline('rgb', [{ date: '2016-03-02', zh: '列入 UNSCR 2270 制裁名單。', en: 'Designated under UNSCR 2270.', sources: [S1], confidence: 'confirmed' }]);
  }

  var C = 'confirmed';

  DPRK.addEra({
    id: 'fixture-a',
    order: 1,
    label: { zh: '測試時代 A', en: 'Fixture era A' },
    dateRange: { from: '2016', to: '2023' },
    summary: { zh: '前端開發用的第一個假時代。', en: 'First fake era for frontend development.' },
    root: 'leader',
    branches: ['kpa-supreme-command', 'sac', 'kwp-cc'],
    nodes: [
      { id: 'leader', label: { zh: '金正恩', en: 'Kim Jong Un' }, sources: [S1], confidence: C },
      { id: 'kpa-supreme-command', sources: [S1], confidence: C },
      { id: 'gsd', sources: [S1], confidence: C },
      { id: 'rgb', sources: [S1], confidence: C },
      { id: 'moranbong', sources: [S1], confidence: 'reported' },
      { id: 'third-bureau', sources: [S1], confidence: C },
      { id: 'rc-110', label: { zh: '121 局／110 研究所', en: 'Bureau 121 / Lab 110' }, sources: [S1, S2], confidence: 'disputed',
        note: { zh: '部分來源稱 121 局，部分稱 110 研究所；兩者關係不明。', en: 'Some sources say Bureau 121, others Lab 110; their relationship is unclear.' } },
      { id: 'temp-hermit', sources: [S2], confidence: 'reported' },
      { id: 'chosun-expo', sources: [S2], confidence: C },
      { id: 'sac', sources: [S1], confidence: C },
      { id: 'mss', sources: [S1], confidence: C },
      { id: 'apt37', sources: [S2], confidence: 'reported' },
      { id: 'kwp-cc', sources: [S1], confidence: C },
      { id: 'mid', sources: [S1], confidence: C },
      { id: 'gb-313', stack: true, sources: [S1], confidence: C },
      { id: 'yanbian-silverstar', sources: [S1], confidence: C },
      { id: 'it-worker-unit-mid', sources: [S2], confidence: 'inferred' }
    ],
    edges: [
      { from: 'leader', to: 'kpa-supreme-command', kind: C, sources: [S1], confidence: C },
      { from: 'leader', to: 'sac', kind: C, sources: [S1], confidence: C },
      { from: 'leader', to: 'kwp-cc', kind: C, sources: [S1], confidence: C },
      { from: 'leader', to: 'rgb', kind: 'control', sources: [S1], confidence: C,
        label: { zh: '直接控制', en: 'direct control' } },
      { from: 'kpa-supreme-command', to: 'gsd', kind: C, sources: [S1], confidence: C },
      { from: 'gsd', to: 'rgb', kind: C, sources: [S1], confidence: C },
      { from: 'moranbong', to: 'rgb', kind: C, layoutReverse: true, sources: [S1], confidence: 'reported',
        note: { zh: '牡丹峰大學為偵察總局輸送人才（版面上畫在偵察總局下方）。', en: 'Moranbong University supplies personnel to the RGB (drawn below the RGB).' } },
      { from: 'rgb', to: 'third-bureau', kind: C, sources: [S1], confidence: C },
      { from: 'third-bureau', to: 'rc-110', kind: C, sources: [S1], confidence: C },
      { from: 'rc-110', to: 'temp-hermit', kind: C, sources: [S2], confidence: 'reported' },
      { from: 'rc-110', to: 'chosun-expo', kind: C, sources: [S2], confidence: C },
      { from: 'sac', to: 'mss', kind: C, sources: [S1], confidence: C },
      { from: 'mss', to: 'apt37', kind: C, sources: [S2], confidence: 'reported' },
      { from: 'kwp-cc', to: 'mid', kind: C, sources: [S1], confidence: C },
      { from: 'mid', to: 'gb-313', kind: C, sources: [S1], confidence: C },
      { from: 'gb-313', to: 'yanbian-silverstar', kind: C, sources: [S1], confidence: C },
      { from: 'gb-313', to: 'it-worker-unit-mid', kind: 'inferred', sources: [S2], confidence: 'inferred',
        note: { zh: '隸屬關係為推測。', en: 'Subordination is inferred.' } }
    ],
    caveats: [{ zh: '此為開發用假資料。', en: 'This is development fixture data.' }]
  });

  DPRK.addEra({
    id: 'fixture-b',
    order: 2,
    label: { zh: '測試時代 B', en: 'Fixture era B' },
    dateRange: { from: '2025', to: '2025' },
    summary: { zh: '第二個假時代：新增 Volasys、移除牡丹峰、110 研究所改標籤。', en: 'Second fake era: adds Volasys, removes Moranbong, relabels the 110 Research Center.' },
    root: 'leader',
    branches: ['kpa-supreme-command', 'sac', 'kwp-cc'],
    nodes: [
      { id: 'leader', label: { zh: '金正恩', en: 'Kim Jong Un' }, sources: [S1], confidence: C },
      { id: 'kpa-supreme-command', sources: [S1], confidence: C },
      { id: 'gsd', sources: [S1], confidence: C },
      { id: 'rgb', sources: [S1], confidence: C },
      { id: 'third-bureau', sources: [S1], confidence: C },
      { id: 'rc-110', label: { zh: '110 研究所*', en: '110 Research Center' }, sources: [S1], confidence: C },
      { id: 'temp-hermit', sources: [S2], confidence: 'reported' },
      { id: 'chosun-expo', sources: [S2], confidence: C },
      { id: 'rc-227', extra: true, sources: [S2], confidence: 'reported' },
      { id: 'sac', sources: [S1], confidence: C },
      { id: 'mss', sources: [S1], confidence: C },
      { id: 'apt37', sources: [S2], confidence: 'reported' },
      { id: 'kwp-cc', sources: [S1], confidence: C },
      { id: 'mid', sources: [S1], confidence: C },
      { id: 'gb-313', stack: true, sources: [S1], confidence: C },
      { id: 'yanbian-silverstar', sources: [S1], confidence: C },
      { id: 'volasys-silverstar', sources: [S1], confidence: C },
      { id: 'it-worker-unit-mid', sources: [S2], confidence: 'inferred' }
    ],
    edges: [
      { from: 'leader', to: 'kpa-supreme-command', kind: C, sources: [S1], confidence: C },
      { from: 'leader', to: 'sac', kind: C, sources: [S1], confidence: C },
      { from: 'leader', to: 'kwp-cc', kind: C, sources: [S1], confidence: C },
      { from: 'leader', to: 'rgb', kind: 'control', sources: [S1], confidence: C },
      { from: 'kpa-supreme-command', to: 'gsd', kind: C, sources: [S1], confidence: C },
      { from: 'gsd', to: 'rgb', kind: C, sources: [S1], confidence: C },
      { from: 'rgb', to: 'third-bureau', kind: C, sources: [S1], confidence: C },
      { from: 'rgb', to: 'rc-227', kind: C, sources: [S2], confidence: 'reported' },
      { from: 'third-bureau', to: 'rc-110', kind: C, sources: [S1], confidence: C },
      { from: 'rc-110', to: 'temp-hermit', kind: C, sources: [S2], confidence: 'reported' },
      { from: 'rc-110', to: 'chosun-expo', kind: C, sources: [S2], confidence: C },
      { from: 'sac', to: 'mss', kind: C, sources: [S1], confidence: C },
      { from: 'mss', to: 'apt37', kind: C, sources: [S2], confidence: 'reported' },
      { from: 'kwp-cc', to: 'mid', kind: C, sources: [S1], confidence: C },
      { from: 'mid', to: 'gb-313', kind: C, sources: [S1], confidence: C },
      { from: 'gb-313', to: 'yanbian-silverstar', kind: C, sources: [S1], confidence: C },
      { from: 'gb-313', to: 'volasys-silverstar', kind: C, sources: [S1], confidence: C },
      { from: 'gb-313', to: 'it-worker-unit-mid', kind: 'inferred', sources: [S2], confidence: 'inferred' }
    ],
    changesFromPrevious: [
      { zh: '新增 Volasys Silverstar（313 總局下）。', en: 'Volasys Silverstar added (under the 313 General Bureau).',
        entities: ['volasys-silverstar', 'gb-313'], sources: [S1], confidence: C },
      { zh: '移除牡丹峰大學。', en: 'Moranbong University removed.',
        entities: ['moranbong'], sources: [S1], confidence: 'inferred' },
      { zh: '110 研究所標籤改回正式名稱。', en: 'The 110 Research Center label reverts to its formal name.',
        entities: ['rc-110'], sources: [S1, S2], confidence: 'reported' },
      { zh: '正文提及 227 研究所（僅於顯示正文實體時出現）。', en: 'Research Center 227 mentioned in text (shown only with extras on).',
        entities: ['rc-227'], sources: [S2], confidence: 'reported' }
    ],
    caveats: [{ zh: '此為開發用假資料。', en: 'This is development fixture data.' }]
  });
})();

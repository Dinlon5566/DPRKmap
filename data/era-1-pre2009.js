/*
 * data/era-1-pre2009.js — 時代 ①：2009 年 2 月偵察總局成立以前（金正日時期）。
 * 擁有者：agent D。結構以 HP 2014 組織圖、CSIS 2015、美國國防部 2012/2013 報告為主；
 * 這些來源多為 2009 年後回溯描述，故許多節點標 reported／inferred。
 */
(function () {
  var HP = 'hp-2014-profiling-an-enigma';
  var CSIS = 'other-csis-2015-nk-cyber-ops';
  var ATP = 'army-atp-7-100-2-2020';
  var DOD12 = 'other-dod-2012-dprk';
  var DOD13 = 'other-dod-2013-dprk';
  var FEAKIN = 'other-feakin-2013-ijkus';
  var KINU23 = 'other-kinu-2023-cyber-strategy';
  var C = 'confirmed', R = 'reported', D = 'disputed', I = 'inferred';

  DPRK.addEra({
    id: 'pre2009',
    order: 1,
    label: { zh: '2009 年以前', en: 'Before 2009' },
    dateRange: { from: '1986', to: '2009-01' },
    summary: {
      zh: '金正日時期，北韓的網路能力分散在軍、黨、政三條線。軍方由人民軍偵察局（121 部隊）與總參謀部的電子戰局、指揮自動化局負責。勞動黨作戰部與 35 號室從事對南滲透與海外情報。內閣下的朝鮮電腦中心（KCC）成立於 1990 年，平壤資訊中心（PIC）成立於 1986 年，兩者為民用 IT 與海外分支的基礎。人才來自 1986 年創校的美林大學，以及金日成、金策兩校。',
      en: 'Under Kim Jong Il, DPRK cyber capability was spread across the army, party and state. On the military side were the KPA Reconnaissance Bureau (Unit 121) and the GSD\'s Electronic Warfare and Command Automation Bureaus. The KWP Operations Department and Office 35 ran infiltration of the South and foreign intelligence. Under the Cabinet, the Korea Computer Center (KCC), founded in 1990, and the Pyongyang Informatics Center (PIC), founded in 1986, were the base for civilian IT and overseas branches. Talent came from Mirim College, founded in 1986, and from Kim Il Sung University and Kim Chaek University.'
    },
    root: 'leader',
    branches: ['kpa-supreme-command', 'ndc', 'cabinet', 'kwp-cc'],
    nodes: [
      { id: 'leader', label: { zh: '金正日', en: 'Kim Jong Il', ko: '김정일' }, sources: [{ id: DOD12, loc: 'p.19' }], confidence: C,
        note: { zh: '以國防委員長及人民軍最高司令官身分直接掌控軍隊（1992 年憲法）。', en: 'Controlled the military directly as NDC chairman and KPA supreme commander (1992 constitution).' } },

      // ── 人民軍（左） ──
      { id: 'kpa-supreme-command', label: { zh: '人民軍最高司令部', en: 'Korean People\'s Army Supreme Command' }, sources: [{ id: DOD12, loc: 'p.19' }], confidence: C },
      { id: 'gsd', sources: [{ id: DOD13, loc: 'p.13' }, { id: CSIS, loc: 'p.45' }], confidence: C },
      { id: 'kpa-recon-bureau', sources: [{ id: CSIS, loc: 'pp.35–39' }], confidence: R,
        note: { zh: 'CSIS 稱之為「人民武力部偵察局」，HP 則將其後身偵察總局列於總參謀部之下。', en: 'CSIS calls it the "MPAF Reconnaissance Bureau", while HP draws its successor, the RGB, under the GSD.' } },
      { id: 'unit-121', label: { zh: '121 部隊', en: 'Unit 121' }, sources: [{ id: HP, loc: 'pp.22–23, 47' }, 'other-defensetech-2007-unit-121', { id: CSIS, loc: 'p.42 n.36' }, { id: FEAKIN, loc: 'pp.71, 73' }, { id: KINU23, loc: 'p.330' }], confidence: D,
        note: { zh: '成立時間的說法不一。Defense Tech 部落格與韓國《統一政策研究》2023 年刊載的論文均稱 1998 年。Feakin 2013 年的文獻回顧則稱 121 部隊於 1990 年代末成立於總參謀部偵察局內，2008 年升格為局內的獨立部門。HP 引述 2006 年 7 月入侵美韓軍方系統一事。CSIS 指 121 部隊曾別稱「技術偵察部隊」，與當時稱為 Lab 110 的 110 研究所關係不明。', en: 'Accounts of its founding differ. The Defense Tech blog and a 2023 paper in KINU\'s journal Unification Policy Studies both give 1998. Feakin\'s 2013 literature review says it was set up in the late 1990s inside the General Staff\'s Reconnaissance Bureau and became a department of its own within the bureau in 2008. HP cites a July 2006 breach of US and South Korean military systems. CSIS notes Unit 121 was once also called the "Technical Reconnaissance Unit", and its relation to Lab 110 is unclear.' } },
      { id: 'command-automation-bureau', sources: [{ id: CSIS, loc: 'p.47' }], confidence: R },
      { id: 'unit-31', sources: [{ id: CSIS, loc: 'p.47' }], confidence: I,
        note: { zh: '見於 2009 年韓國統一研究院報告。成立年不詳，2009 年前是否存在屬推論。', en: 'Described in a 2009 KINU report. Its founding date is unknown, so existence before 2009 is inferred.' } },
      { id: 'unit-32', sources: [{ id: CSIS, loc: 'p.47' }], confidence: I,
        note: { zh: '同 31 部隊：2009 年報告所載，2009 年前存在屬推論。', en: 'As for Unit 31: described in 2009, existence before 2009 is inferred.' } },
      { id: 'unit-56', sources: [{ id: CSIS, loc: 'p.47' }], confidence: I,
        note: { zh: '同 31 部隊：2009 年報告所載，2009 年前存在屬推論。', en: 'As for Unit 31: described in 2009, existence before 2009 is inferred.' } },
      { id: 'ew-bureau', sources: [{ id: CSIS, loc: 'pp.38, 49' }], confidence: R },
      { id: 'mirim-college', label: { zh: '美林大學', en: 'Mirim College' }, sources: [{ id: CSIS, loc: 'p.38' }, { id: HP, loc: 'p.42' }], confidence: R },
      { id: 'enemy-collapse-bureau', sources: [{ id: CSIS, loc: 'pp.47–49' }], confidence: D,
        note: { zh: '媒體多置於總參謀部下，也有說法稱 1965 年起屬總政治局。', en: 'Media usually place it under the GSD, though others say it has belonged to the General Political Bureau since 1965.' } },
      { id: 'unit-204', sources: [{ id: CSIS, loc: 'pp.47–49' }, { id: HP, loc: 'p.24' }, 'other-computerworld-2014-12-19', { id: 'other-kinu-2023-cyber-strategy', loc: 'p.330' }], confidence: D,
        note: { zh: '網路心理戰單位。脫北者金興光表示，北韓 1995 年在總參謀部下的敵軍瓦解工作局成立 204 部隊，但 CSIS 指出，無法確定其所指為 204 部隊或敵軍瓦解工作局本身的成立。韓國《統一政策研究》2023 年刊載的論文則指出 204 部隊成立於 1999 年，約 200 人。HP 2014 與 Computerworld 2014 將 204 部隊列於勞動黨之下。', en: 'An online psychological-warfare unit. Defector Kim Heung-kwang says it was set up in 1995 under the GSD\'s Enemy Collapse Sabotage Bureau, though CSIS notes it is unclear whether he meant the founding of the unit or of the bureau itself. A 2023 paper in KINU\'s journal Unification Policy Studies dates Unit 204 to 1999, with about 200 personnel. HP 2014 and Computerworld 2014 place it under the Workers\' Party.' } },

      // ── 國防委員會（中） ──
      { id: 'ndc', sources: [{ id: HP, loc: 'p.21' }, { id: DOD12, loc: 'p.19' }], confidence: C },
      { id: 'mnd', label: { zh: '人民武力部', en: 'Ministry of People\'s Armed Forces' }, sources: [{ id: HP, loc: 'p.22' }, { id: DOD13, loc: 'p.13' }], confidence: C,
        note: { zh: '當時稱人民武力部／人民武力省（MPAF），至 2020 年改名為國防省。人民武力部是人民軍的行政上級。', en: 'Then the Ministry of People\'s Armed Forces (MPAF), renamed Ministry of National Defence only in 2020. It was the administrative superior of the KPA.' } },
      { id: 'mss', label: { zh: '國家安全保衛部', en: 'State Security Department' }, sources: [{ id: HP, loc: 'p.22' }, { id: DOD13, loc: 'p.13' }], confidence: C,
        note: { zh: 'HP 稱其下有通訊監控與駭客組。南韓國情院 2005 年評估 KCC 初創時受其指導。', en: 'HP says it has a communications-monitoring and hacking group. The NIS assessed in 2005 that the KCC was originally set up under its guidance.' } },
      { id: 'mps', label: { zh: '人民保安省', en: 'Ministry of People\'s Security' }, sources: [{ id: HP, loc: 'p.22' }], confidence: R },

      // ── 內閣（中右） ──
      { id: 'cabinet', sources: [{ id: HP, loc: 'p.25' }], confidence: R },
      { id: 'kcc', sources: [{ id: CSIS, loc: 'pp.53–54' }, { id: HP, loc: 'p.13' }], confidence: R },
      { id: 'kcc-overseas', sources: [{ id: HP, loc: 'pp.13, 25' }, { id: CSIS, loc: 'p.54' }], confidence: R },
      { id: 'pic', sources: [{ id: CSIS, loc: 'p.57' }], confidence: R },
      { id: 'kim-chaek-univ', sources: [{ id: HP, loc: 'p.41' }, { id: CSIS, loc: 'p.52' }], confidence: R },
      { id: 'kim-il-sung-univ', sources: [{ id: HP, loc: 'p.41' }, { id: CSIS, loc: 'p.52' }], confidence: R },

      // ── 勞動黨（右） ──
      { id: 'kwp-cc', sources: [{ id: HP, loc: 'p.24' }], confidence: R },
      { id: 'operations-dept', sources: [{ id: CSIS, loc: 'p.38' }], confidence: R },
      { id: 'moranbong', sources: ['dailynk-2009-07-13-moranbong'], confidence: R,
        note: { zh: 'Daily NK 2009 年根據單一匿名消息報導，牡丹峰大學 1997 年創立，由勞動黨作戰部直接管理。此外未見其他獨立來源。',
          en: 'Daily NK reported in 2009, from one anonymous source, that Moranbong University was founded in 1997 and run directly by the KWP Operations Department. No other independent source is known.' } },
      { id: 'office-35', sources: [{ id: CSIS, loc: 'p.39' }, { id: HP, loc: 'p.24' }], confidence: R },
      { id: 'ufd', sources: [{ id: HP, loc: 'p.24' }, { id: DOD13, loc: 'p.13' }], confidence: C },
      { id: 'bureau-225', sources: [{ id: HP, loc: 'p.24' }], confidence: R }
    ],
    edges: [
      { from: 'leader', to: 'kpa-supreme-command', kind: 'confirmed', sources: [{ id: DOD12, loc: 'p.19' }], confidence: C },
      { from: 'leader', to: 'ndc', kind: 'confirmed', sources: [{ id: DOD12, loc: 'p.19' }], confidence: C },
      { from: 'leader', to: 'cabinet', kind: 'confirmed', sources: [{ id: HP, loc: 'pp.21, 26' }], confidence: R },
      { from: 'leader', to: 'kwp-cc', kind: 'confirmed', sources: [{ id: HP, loc: 'p.26' }], confidence: C },

      { from: 'kpa-supreme-command', to: 'gsd', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.45' }, { id: DOD13, loc: 'p.13' }], confidence: C,
        note: { zh: 'CSIS 指出，金正日將總參謀部置於最高司令官直接控制下，實質上不受人民武力部節制。', en: 'CSIS: Kim Jong Il placed the GSD under the supreme commander\'s direct control, largely free of MPAF control.' } },
      { from: 'gsd', to: 'kpa-recon-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'pp.35–39' }, { id: HP, loc: 'p.22' }], confidence: D,
        note: { zh: '多稱「人民武力部偵察局」，實際指揮線屬總參謀部或人民武力部說法不一。', en: 'Usually called the "MPAF Reconnaissance Bureau". Sources differ on whether its command line ran through the GSD or the MPAF.' } },
      { from: 'kpa-recon-bureau', to: 'unit-121', kind: 'inferred', sources: [{ id: FEAKIN, loc: 'pp.71, 73' }, { id: HP, loc: 'pp.22–23' }, { id: CSIS, loc: 'pp.39–41' }], confidence: R,
        note: { zh: 'Feakin 2013 年的文獻回顧指出，121 部隊於 1990 年代末成立於總參謀部偵察局內，2008 年升格為局內的獨立部門。此說僅見於這份二手文獻，其依據是 Duk-Ki Kim 2012 年的論文。CSIS 另指出，偵察局的技術單位其後併入偵察總局。', en: 'Feakin\'s 2013 literature review says Unit 121 was set up in the late 1990s inside the General Staff\'s Reconnaissance Bureau and became a department of its own within the bureau in 2008. The claim appears only in this secondary review, which relies on a 2012 article by Duk-Ki Kim. CSIS adds that the bureau\'s technical unit later moved into the RGB.' } },
      { from: 'gsd', to: 'command-automation-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.47' }, { id: ATP, loc: 'para. E-3' }], confidence: R },
      { from: 'command-automation-bureau', to: 'unit-31', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.47' }], confidence: I },
      { from: 'command-automation-bureau', to: 'unit-32', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.47' }], confidence: I },
      { from: 'command-automation-bureau', to: 'unit-56', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.47' }], confidence: I },
      { from: 'gsd', to: 'ew-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'pp.38, 49' }], confidence: R },
      { from: 'mirim-college', to: 'ew-bureau', kind: 'inferred', layoutReverse: true, sources: [{ id: CSIS, loc: 'p.38' }], confidence: R,
        label: { zh: '培養軍官', en: 'trains officers' },
        note: { zh: '1986 年為新設的電子戰局培養電子戰軍官而建校。', en: 'Founded in 1986 to train EW officers for the newly created EW Bureau.' } },
      { from: 'gsd', to: 'enemy-collapse-bureau', kind: 'inferred', sources: [{ id: CSIS, loc: 'pp.47–49' }, { id: 'other-etnews-2016-03-03-kim-heung-kwang' }], confidence: D,
        note: { zh: '敵軍瓦解工作局隸屬總參謀部或總政治局有爭議。金興光表示敵軍瓦解工作局屬總參謀部。CSIS 引述 2006 年的南韓報導，指出敵軍瓦解工作局 1965 年已由人民軍移至總政治局，並說明將該局列於總參謀部之下，僅因媒體慣用此說。', en: 'Whether the bureau sits under the GSD or the General Political Bureau is disputed. Kim Heung-kwang says it belongs to the GSD. CSIS cites a 2006 South Korean report that it moved from the KPA to the General Political Bureau in 1965, and explains that its own placement of the bureau under the GSD simply follows common media usage.' } },
      { from: 'enemy-collapse-bureau', to: 'unit-204', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.49' }, { id: HP, loc: 'p.24' }, 'other-computerworld-2014-12-19', { id: 'other-kinu-2023-cyber-strategy', loc: 'p.330' }], confidence: D,
        note: { zh: '金興光與韓國《統一政策研究》2023 年刊載的論文都將 204 部隊列於敵軍瓦解工作局之下。HP 與 Computerworld 則列於勞動黨之下。', en: 'Kim Heung-kwang and a 2023 paper in KINU\'s journal Unification Policy Studies both place Unit 204 under the Enemy Collapse Sabotage Bureau. HP and Computerworld place it under the Party instead.' } },

      { from: 'ndc', to: 'mnd', kind: 'confirmed', sources: [{ id: HP, loc: 'p.22' }, { id: DOD13, loc: 'p.13' }], confidence: C },
      { from: 'mnd', to: 'gsd', kind: 'inferred', sources: [{ id: DOD13, loc: 'p.13' }, { id: CSIS, loc: 'p.45' }], confidence: R,
        label: { zh: '行政', en: 'admin.' },
        note: { zh: '國防部報告指出，人民武力部為人民軍的行政上級，作戰指揮由其下的總參謀部行使。', en: 'DoD: the MPAF is the KPA\'s administrative superior, with operational command exercised by its subordinate GSD.' } },
      { from: 'ndc', to: 'mss', kind: 'confirmed', sources: [{ id: HP, loc: 'p.22' }, { id: DOD13, loc: 'p.13' }], confidence: D,
        note: { zh: 'HP 將國家安全保衛部列於國防委員會之下，國防部報告則稱國家安全保衛部是直接向最高領導人負責的自主機關。', en: 'HP draws the State Security Department under the NDC, while DoD describes the State Security Department as an autonomous agency reporting directly to the leader.' } },
      { from: 'ndc', to: 'mps', kind: 'confirmed', sources: [{ id: HP, loc: 'p.22' }], confidence: R },

      { from: 'cabinet', to: 'kcc', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.53' }], confidence: R,
        note: { zh: '2003 年起為內閣直屬第 3 工業總局。據國情院評估，KCC 創設初期受國家安全保衛部指導。', en: 'The Cabinet\'s 3rd Industrial General Bureau from 2003. At its founding, per the NIS, it worked under State Security Department guidance.' } },
      { from: 'kcc', to: 'kcc-overseas', kind: 'confirmed', sources: [{ id: HP, loc: 'p.13' }, { id: CSIS, loc: 'p.54' }], confidence: R },
      { from: 'cabinet', to: 'pic', kind: 'inferred', sources: [{ id: CSIS, loc: 'p.57' }], confidence: I,
        note: { zh: '來源未說明 PIC 的上級機關。隸屬內閣是依其民用 IT 中心性質所做的推測。', en: 'Sources do not state the PIC\'s parent body. Its place under the Cabinet is inferred from its role as a civilian IT centre.' } },
      { from: 'kim-chaek-univ', to: 'kcc', kind: 'inferred', layoutReverse: true, sources: [{ id: CSIS, loc: 'pp.53, 55' }], confidence: R,
        label: { zh: '輸送人才', en: 'feeds graduates' } },
      { from: 'kim-il-sung-univ', to: 'kcc', kind: 'inferred', layoutReverse: true, sources: [{ id: CSIS, loc: 'p.55' }, { id: HP, loc: 'p.41' }], confidence: R,
        label: { zh: '輸送人才', en: 'feeds graduates' } },

      { from: 'kwp-cc', to: 'operations-dept', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.38' }], confidence: R },
      { from: 'moranbong', to: 'operations-dept', kind: 'inferred', layoutReverse: true, sources: ['dailynk-2009-07-13-moranbong'], confidence: R,
        note: { zh: 'Daily NK 稱畢業生分發至作戰部本部或對南聯絡所。', en: 'Daily NK says graduates were posted to Operations Department headquarters or to the liaison offices for South Korea.' } },
      { from: 'kwp-cc', to: 'office-35', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.39' }, { id: HP, loc: 'p.24' }], confidence: R },
      { from: 'kwp-cc', to: 'ufd', kind: 'confirmed', sources: [{ id: HP, loc: 'p.24' }], confidence: R },
      { from: 'kwp-cc', to: 'bureau-225', kind: 'inferred', sources: [{ id: HP, loc: 'pp.24, 26' }], confidence: R,
        note: { zh: 'HP 置於勞動黨「統一局」之下，確切上級不明。', en: 'HP places it under the party\'s "Unification Bureau", but its exact parent is unclear.' } }
    ],
    caveats: [
      { zh: '本時代幾乎沒有同時期的公開官方文件。多數結構來自 HP、CSIS 在 2014–2015 年的回溯分析與脫北者說法，成立年份常不詳。', en: 'Almost no contemporaneous official documents exist for this era. Most of the structure comes from retrospective 2014–2015 analyses by HP and CSIS and from defector accounts, and founding dates are often unknown.' },
      { zh: '「121 部隊」「110 號研究室（Lab 110）」等番號在 2009 年前的隸屬僅能推論。公開來源中未見 110 研究所在 2009 年以前存在的可靠記載。', en: 'Pre-2009 placement of designations such as Unit 121 and "Lab 110" can only be inferred. No reliable source records the 110 Research Center before 2009.' },
      { zh: '國防委員會（NDC）與 2016 年成立的國務委員會（SAC）是不同機關。人民武力部則至 2020 年改名為國防省。', en: 'The National Defence Commission is not the State Affairs Commission, which was created only in 2016. The MPAF was renamed Ministry of National Defence only in 2020.' }
    ]
  });
})();

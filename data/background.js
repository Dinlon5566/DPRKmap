/*
 * data/background.js — 早期組織、戰略演變與人力估計的背景補充。
 * 只用 DPRK.addSources 以外的補充 API（addPatch、addFacts、addEntities、addCodenames、setKo），不改別人的檔。
 * 新實體：gsd-operations-bureau、rgb-7th-bureau、liaison-128（掛在 data/era-2-2009-2015.js）。
 */
(function () {
  var CSIS15 = 'other-csis-2015-nk-cyber-ops';   // T2；loc 用印刷頁碼
  var CSIS14 = 'other-csis-2014-nk-cyber-org';   // T1（3 頁短評）
  var FEAKIN = 'other-feakin-2013-ijkus';        // P2
  var KINU23 = 'other-kinu-2023-cyber-strategy'; // S2
  var HRNK = 'other-hrnk-2026-rgb';
  var R = 'reported', D = 'disputed';
  function T(zh, en) { return { zh: zh, en: en }; }
  function S(id, loc) { return { id: id, loc: loc }; }

  /* ---------- 2009–2015 時代新增的單位 ---------- */
  DPRK.addEntities({
    'gsd-operations-bureau': {
      names: { zh: '總參謀部作戰局', en: 'GSD Operations Bureau' },
      short: { zh: '作戰局（總參謀部）', en: 'Operations Bureau (GSD)' },
      aliases: ['작전국', 'Operations Bureau of the General Staff Department'],
      category: 'organ',
      descriptions: T(
        '朝鮮人民軍總參謀部負責作戰計畫、戰略與一般管理的部門。CSIS 2015 年的報告指出，作戰局未必直接執行網路行動，但可能負責將網路行動納入常規作戰計畫，並決定網路兵力的規劃與部署。作戰局長兼任總參謀部第一副總參謀長，部分專家認為作戰局長與最高司令官之間有越過總參謀長的直接管道。\n\nCSIS 2014 年的短評指出，作戰局曾被指稱從事網路行動，但其行動性質與執行單位的公開資訊甚少。脫北者團體 NKIS 稱，總參謀部於 2014 年 2 月至 3 月首次舉行納入網路指揮管制整合的全軍演習，CSIS 並未證實此說。',
        'The General Staff Department department in charge of operational planning, strategy and general management. CSIS\'s 2015 report says the bureau may not conduct cyber operations itself but probably helps fold them into conventional operational plans and shapes decisions on cyber force planning and deployment. Its director is also first vice chief of the General Staff, and some experts see a direct channel between the director and the supreme commander that bypasses the chief of the General Staff.\n\nCSIS\'s 2014 commentary says the bureau has been credited with cyber operations, but little is public about their nature or the unit that carries them out. The defector group NKIS claims the General Staff held its first army-wide exercise with integrated cyber command and control in February and March 2014, a claim CSIS did not confirm.'),
      sources: [S(CSIS15, 'pp.45–47'), S(CSIS14, 'p.2')],
      related: ['gsd', 'command-automation-bureau', 'mirim-college']
    },

    'rgb-7th-bureau': {
      names: { zh: '偵察總局第 7 局（後方支援局）', en: 'RGB 7th Bureau (Rear Services)' },
      short: { zh: '第 7 局', en: '7th Bureau' },
      aliases: ['후방지원국', 'Rear Services Bureau', '7th Bureau Rear Services'],
      category: 'organ',
      descriptions: T(
        'CSIS 2015 年的報告依據 Bermudez 2010 年的研究與美國國防部 2013 年的報告，列出偵察總局作戰、偵察、海外情報、南北對話、技術與後方勤務六個局，後方勤務局編號為第 7 局。CSIS 指出，並無跡象顯示第 5 局與第 7 局由 2009 年整併的其他機關改編而來，亦不知其源自人民武力部偵察局或為新設。CSIS 的組織圖同時列出第 7 局與 121 局，並稱 121 局是新增的第七個局。\n\n韓國《統一政策研究》2023 年刊載的論文同樣將第 7 局列為後方支援局。各來源均未說明第 7 局與網路行動的關係。',
        'CSIS\'s 2015 report, drawing on Bermudez (2010) and the US Defense Department\'s 2013 report, lists six RGB bureaus: operations, reconnaissance, foreign intelligence, inter-Korean dialogue, technical work and rear services, with rear services numbered as the 7th Bureau. CSIS says there is no sign that the 5th and 7th Bureaus were formed from other bodies in the 2009 merger, and that it is unknown whether they came from the KPA Reconnaissance Bureau or are new. The CSIS chart shows both the 7th Bureau and Bureau 121, which CSIS calls a new seventh bureau.\n\nA 2023 paper in KINU\'s journal Unification Policy Studies likewise lists the 7th Bureau as the rear-support bureau. No source describes any role it has in cyber operations.'),
      sources: [S(CSIS15, 'pp.38–39'), S(KINU23, 'p.331')],
      related: ['rgb', 'unit-121']
    },

    'liaison-128': {
      names: { zh: '128 聯絡所', en: '128 Liaison Office' },
      aliases: ['128 연락소', '128th Liaison Station', 'Liaison Office 128'],
      category: 'organ',
      descriptions: T(
        'CSIS 2015 年的報告指出，南韓媒體與研究報告常將 414 聯絡所與 128 聯絡所稱為偵察總局的主要網路單位。CSIS 認為此說言過其實：兩所均早於偵察總局成立，原為勞動黨作戰部（今偵察總局第 1 局）的情報支援單位，使用網路手段多半僅為支援原有任務。CSIS 亦指出，這兩個名稱仍有較低的可能是掩護番號。\n\nHRNK 2026 年的報告則將 128 聯絡所列於負責支援任務的第 6 局之下，稱其負責無線電干擾、攔截並解密外國情報機關的通訊，以及以主要國家為目標的駭客攻擊。同一份報告另一處在介紹技術偵察局與 110 研究所時，則稱 128 聯絡所亦在其體系下運作。',
        'CSIS\'s 2015 report says South Korean media and research reports often describe the 414 and 128 Liaison Offices as major RGB cyber units. CSIS considers this an overstatement: both offices predate the RGB and began as intelligence-support units of the KWP Operations Department, now the RGB 1st Bureau, so their use of cyber means most likely supports their original missions. CSIS adds that there is a low possibility that both names are cover designations.\n\nHRNK\'s 2026 report instead places the 128 Liaison Station under the 6th Bureau, which provides support, and says it handles radio jamming, intercepting and decrypting traffic from foreign intelligence sites, and hacking major countries. Elsewhere, in its account of the Technical Reconnaissance Bureau and the 110th Research Institute, the same report says the station operates within that broader structure.'),
      sources: [S(CSIS15, 'pp.43–44'), S(HRNK, 'pp.15, 34')],
      related: ['liaison-414', 'rgb-1st-bureau', 'rgb-6th-bureau']
    }
  });

  /* ---------- 121 部隊的早期沿革 ---------- */
  DPRK.addPatch('unit-121', {
    timeline: [
      { date: '2008',
        zh: 'Feakin 2013 年的文獻回顧指出，121 部隊於 1990 年代末成立於總參謀部偵察局內，原為局內的專業單位，2008 年升格為局內的獨立部門。此說目前僅見於這份二手文獻，其依據是 Duk-Ki Kim 2012 年的論文。',
        en: 'A 2013 literature review by Tobias Feakin says Unit 121 was set up in the late 1990s inside the General Staff\'s Reconnaissance Bureau as a specialist unit and was raised in 2008 to a department of its own within the bureau. The claim appears only in this secondary review, which relies on a 2012 article by Duk-Ki Kim.',
        sources: [S(FEAKIN, 'pp.71, 73')], confidence: R }
    ],
    intel: [
      { date: '2023', sources: [S(KINU23, 'pp.330–331')],
        summary: T('韓國《統一政策研究》2023 年刊載的論文指出 121 局創設於 1998 年，並稱偵察總局第 3 局（海外情報局）即 121 局，又名「網路戰指導局」，本部位於平壤大同江流域。CSIS 2015 年的報告則將 121 局列為第 3 局以外、新增的第七個局。',
          'A 2023 paper in KINU\'s journal Unification Policy Studies says Bureau 121 was created in 1998 and that the RGB\'s 3rd Bureau (foreign intelligence) is Bureau 121, also called the "Cyber Warfare Guidance Bureau", headquartered along the Taedong River in Pyongyang. CSIS\'s 2015 report instead treats Bureau 121 as a new seventh bureau, separate from the 3rd.') }
    ],
    aliases: ['전자정찰국 사이버전지도국', '기술정찰조'],
    sources: [S(FEAKIN, 'pp.71, 73')]
  });

  /* ---------- 110 研究所：韓文別名、瀋陽掩護公司、與電腦技術研究所的關係 ---------- */
  DPRK.addPatch('rc-110', {
    aliases: ['110호 연구소', '기술정찰조 110호 연구소'],
    intel: [
      { date: '2014-12-18', kind: 'single-source', sources: [S(CSIS14, 'p.1')],
        summary: T('CSIS 2014 年的短評指出，110 研究所等單位被指控利用瀋陽一家名為「Chosun Baeksul Trading Company」的 IT 掩護公司，向南韓客戶販售惡意軟體。該短評未註明此說的出處。',
          'CSIS\'s 2014 commentary says Lab 110, among others, has been accused of using an IT front company in Shenyang named Chosun Baeksul Trading Company to sell malicious software to South Korean customers. The commentary gives no source for the claim.') },
      { date: '2023', sources: [S(KINU23, 'p.331'), S(CSIS15, 'p.42')],
        summary: T('韓國《統一政策研究》2023 年刊載的論文將 110 研究所的別稱寫作「컴퓨터기술연구소」（電腦技術研究所），並列於 121 局之下。CSIS 2015 年的報告則指出，南在俊 2013 年 3 月出席國情院長人事聽證會時，將 110 研究所與電腦技術研究所並列為兩個單位。',
          'A 2023 paper in KINU\'s journal Unification Policy Studies gives "Computer Technology Research Institute" as another name for Lab 110 and places it under Bureau 121. CSIS\'s 2015 report notes that Nam Jae-joon, at his confirmation hearing as NIS director in March 2013, named Lab 110 and the Computer Technology Research Lab as two separate units.'),
        see: 'computer-tech-research-lab' }
    ]
  });
  DPRK.addPatch('computer-tech-research-lab', { aliases: ['컴퓨터기술연구소'] });

  /* ---------- 204 部隊成立年的兩說 ---------- */
  DPRK.addPatch('unit-204', {
    timeline: [
      { date: '1995',
        zh: '脫北者金興光表示，北韓於 1995 年在總參謀部下成立敵軍瓦解工作局的 204 部隊。CSIS 指出，無法確定其所指為 204 部隊或敵軍瓦解工作局本身的成立。韓國《統一政策研究》2023 年刊載的論文則稱 204 部隊成立於 1999 年。',
        en: 'Defector Kim Heung-kwang says North Korea set up Unit 204 of the Enemy Collapse Sabotage Bureau under the General Staff in 1995. CSIS notes it is unclear whether he meant the founding of the unit or of the bureau itself. A 2023 paper in KINU\'s journal Unification Policy Studies dates the unit to 1999.',
        sources: [S(CSIS15, 'p.49')], confidence: D },
      { date: '1999',
        zh: '韓國《統一政策研究》2023 年刊載的論文指出，北韓於 1999 年在敵軍瓦解工作局下成立約 200 人的網路心理戰單位 204 部隊。脫北者金興光則稱成立於 1995 年。',
        en: 'A 2023 paper in KINU\'s journal Unification Policy Studies says North Korea set up Unit 204, a cyber psychological-warfare unit of about 200 people, under the Enemy Collapse Sabotage Bureau in 1999. Defector Kim Heung-kwang dates it to 1995.',
        sources: [S(KINU23, 'p.330')], confidence: D }
    ]
  });

  /* ---------- 統一戰線部：對外宣傳網站 ---------- */
  DPRK.addPatch('ufd', {
    intel: [
      { date: '2023', sources: [S(KINU23, 'p.332')],
        summary: T('韓國《統一政策研究》2023 年刊載的論文指出，統一戰線部於 2012 年吸收負責對南間諜工作的 225 局，並透過外圍組織祖國和平統一委員會經營「救國戰線」與「우리민족끼리」（我們民族之間）等網站，宣傳北韓體制並從事對南心理戰。',
          'A 2023 paper in KINU\'s journal Unification Policy Studies says the United Front Department absorbed Bureau 225, which handled espionage against the South, in 2012. Through its affiliate, the Committee for the Peaceful Reunification of the Fatherland, it runs websites such as "Kuguk Jonson" and "Uriminzokkiri", which promote the regime and wage psychological warfare against the South.') }
    ],
    sources: [S(KINU23, 'p.332')]
  });

  /* ---------- 人力估計 ---------- */
  DPRK.addPatch('rgb', {
    intel: [
      { date: '2023', sources: [S(FEAKIN, 'p.73'), S(CSIS14, 'p.1'), S(CSIS15, 'p.35'), S(KINU23, 'p.332')],
        summary: T('各方對北韓網路人力的估計差距甚大，所指範圍也不一致。Feakin 2013 年的文獻回顧指出，各種估計從數百人到數萬人不等，並列出三個數字：Duk-Ki Kim 估計 121 部隊約 300 人，南韓國情院長元世勳 2010 年稱北韓網路戰部隊有約 1,000 名專業駭客，另有 2011 年的南韓刊物稱已增至約 3,000 人。CSIS 2014 年的短評引述南韓政府的分析，稱約有 5,900 名「網路戰士」，但不清楚是否包含支援人員。CSIS 2015 年的報告引述南韓政府 2015 年的估計，稱約 6,800 名駭客。韓國《統一政策研究》2023 年刊載的論文引述作者先前的報告，稱 121 局約 6,000 人，其中直接駭客約 1,200 人、技術支援約 1,800 人、外圍人員約 3,000 人。',
          'Estimates of North Korea\'s cyber workforce vary widely and do not count the same thing. Feakin\'s 2013 literature review says estimates range from a few hundred to tens of thousands and cites three figures: Duk-Ki Kim puts Unit 121 at about 300, NIS director Won Sei-hoon said in 2010 that the cyber warfare unit had about 1,000 professional hackers, and a 2011 South Korean publication said it had grown to about 3,000. CSIS\'s 2014 commentary cites South Korean government analysis of about 5,900 "cyber warriors", without knowing whether support staff are included. CSIS\'s 2015 report cites a 2015 South Korean government estimate of 6,800 hackers. A 2023 paper in KINU\'s journal Unification Policy Studies, citing the author\'s own earlier report, puts Bureau 121 at about 6,000, of whom about 1,200 hack directly, about 1,800 provide technical support and about 3,000 belong to affiliated groups.') }
    ]
  });
})();

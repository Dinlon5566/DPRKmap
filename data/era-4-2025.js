/*
 * data/era-4-2025.js — 時代 ④：2025 年（MSMT/2025/2 Figure 1 快照）。
 * 擁有者：agent C。
 *
 * 骨幹＝MSMT/2025/2 報告的 Figure 1（編者據原圖重繪的 SVG 版本）：
 *   55 個 <g id> 節點；65 條 <path class="edge"> 之中，56 條是有箭頭的隸屬邊，
 *   6 條是無箭頭的匯流排／幹線（53 局、軍需工業部、313 總局、第 3 局、110 研究所、63 研究所），
 *   3 條是圖例範例線（紅／實／虛）。本檔把 56 條隸屬邊逐一編碼（見每條的 svg 註記）。
 * extra: true ＝ Figure 1 沒畫、來自正文或外部情資的節點／邊。
 */
(function () {
  var MSMT = 'msmt-2025-2';
  function M(loc) { return { id: MSMT, loc: loc }; }
  var F1 = M('p. 13 Figure 1');
  var C = 'confirmed', R = 'reported', I = 'inferred', D = 'disputed';

  function n(id, extra) {
    var o = { id: id, sources: [F1], confidence: C };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }
  function e(from, to, kind, extra) {
    var o = { from: from, to: to, kind: kind || C, sources: [F1], confidence: kind === 'inferred' ? I : C };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }

  DPRK.addEra({
    id: '2025',
    order: 4,
    label: { zh: '2025 年', en: '2025' },
    dateRange: { from: '2024-01', to: '2025-11' },
    summary: {
      zh: '金正恩之下分為三支。人民軍一支由總參謀部經偵察總局至第 3 局。國務委員會轄國家保衛省、國防省、原子能工業省與人民保安省。勞動黨中央則有 39 號室、軍需工業部與科學教育部。駭客能力集中在偵察總局第 3 局，包括 110 研究所、63 研究所與 970 所，至少有 7 個 APT。IT 工作者分散在各部會，經由掩護公司派往中國、俄羅斯、寮國、坦尚尼亞等地。幾乎每個單位均隸屬聯合國受制裁的實體。',
      en: 'Under Kim Jong Un there are three branches. The KPA branch runs from the General Staff through the RGB to its Third Bureau. The State Affairs Commission oversees the MSS, MND, MAEI and MPS. The party Central Committee holds Office 39, the MID and the Science and Education Department. Hacking expertise is concentrated in the RGB Third Bureau: the 110 and 63 Research Centers and Office 970, with at least seven APTs. IT workers are spread across ministries and sent through front companies to China, Russia, Laos, Tanzania and elsewhere. Almost every unit sits under a UN-designated entity.'
    },
    root: 'leader',
    branches: ['kpa-supreme-command', 'sac', 'kwp-cc'],

    groups: [
      { id: 'finance', label: { zh: '金融管道', en: 'Financial channels' },
        note: { zh: '為北韓收款、匯兌、轉移資金的銀行。美國 2025 年的制裁將這些銀行與洗白網路犯罪所得、IT 工作者收入相連結，但未指明其隸屬單位。', en: 'Banks that receive, exchange and move money for North Korea. US sanctions in 2025 tie them to laundering cybercrime proceeds and IT-worker pay, but do not say which unit they belong to.' } },
      { id: 'unplaced', label: { zh: '上級不明的單位', en: 'Units with no known parent' },
        note: { zh: '官方制裁點名、與 IT 工作者或加密貨幣有關的北韓單位，以及資安廠商另行追蹤的北韓駭客群集。公開來源未說明這些單位的上級。', en: 'North Korean bodies named in official sanctions in connection with IT workers or cryptocurrency, and North Korean hacking clusters that security vendors track separately. Public sources do not state their parent.' } },
      { id: 'laundering', label: { zh: '洗錢與變現服務', en: 'Laundering and cash-out services' },
        note: { zh: '北韓以外的混幣器、交易平台、金融集團與場外交易商。各國政府指稱北韓駭客利用這些管道洗白或兌現竊得的加密貨幣。這些都不是北韓機關。', en: 'Mixers, exchanges, financial groups and over-the-counter traders outside North Korea. Governments say North Korean hackers used them to launder or cash out stolen crypto. They are not DPRK bodies.' } },
      { id: 'foreign', label: { zh: '境外協力者與掩護', en: 'Overseas facilitators and fronts' },
        note: { zh: '被美國制裁或起訴、僱用北韓 IT 工作者、為其換匯、代管筆電或開設空殼公司的境外個人與公司，均非北韓機關。', en: 'Non-North Korean people and companies sanctioned or charged by the US for employing North Korean IT workers, exchanging their money, hosting laptops or setting up shell companies. They are not DPRK bodies.' } },
      { id: 'partners', label: { zh: '合作的犯罪集團', en: 'Criminal partners' },
        note: { zh: '資安廠商觀察到與北韓駭客合作的勒索軟體集團。每一例均僅有單一廠商的說法，並無官方確認。', en: 'Ransomware groups that security vendors have seen working with North Korean hackers. Each rests on a single vendor\'s account, without official confirmation.' } }
    ],

    nodes: [
      n('leader', { label: { zh: '金正恩', en: 'Kim Jong Un', ko: '김정은' } }),

      /* 左：人民軍 → 偵察總局 */
      n('kpa-supreme-command'),
      n('gsd'),
      n('rgb', { sources: [F1, 'other-ajunews-2025-09-15-grib', { id: 'other-mod-japan-2026-dwp', loc: 'p. 217' }],
        note: { zh: '2025 年 9 月，北韓官方媒體首次出現「偵察情報總局」的名稱。南韓統一部推定這是偵察總局擴大改編而成，日本 2026 年版防衛白書亦採用新名稱。2025 年的多邊制裁監督報告仍使用舊名。', en: 'In September 2025 the name "General Reconnaissance Information Bureau" first appeared in North Korean state media. South Korea\'s Unification Ministry presumes it is an expanded reorganisation of the RGB, and Japan\'s 2026 defence white paper also uses the new name. The 2025 multilateral sanctions-monitoring report still uses the old name.' } }),
      n('moranbong'),
      n('third-bureau'),
      n('rc-110', { label: { zh: '110 研究所', en: '110 Research Center' },
        note: { zh: '110 研究所轄下的 APT 常被合稱為「Lazarus Group」，這個詞有時也泛指整個北韓網路計畫。部分來源寫作 110 Research Institute。', en: 'The 110 Research Center\'s APTs are often collectively called the "Lazarus Group", a term sometimes also used for the whole DPRK cyber programme. Some sources call it the 110 Research Institute.' } }),
      n('temp-hermit'),
      n('citrine-sleet'),
      n('tradertraitor'),
      n('cryptocore'),
      n('moonstone-sleet', { confidence: I,
        note: { zh: '與 110 研究所的隸屬是推測，2025 年的多邊制裁監督報告在正文中列為「隸屬未確認」。', en: 'Its place under the 110 Research Center is only suspected. The text of the 2025 multilateral sanctions-monitoring report lists its affiliation as unconfirmed.' } }),
      n('chosun-expo', { category: 'front', label: { zh: '朝鮮博覽會合資公司', en: 'Chosun Expo Joint Venture Corporation' } }),
      n('liaison-722'),
      n('rc-63', { confidence: D, label: { zh: '63 研究所', en: '63 Research Center' },
        note: { zh: '2025 年的多邊制裁監督報告其中一處將 63 研究所列於第 3 局之下。同一份報告另一處卻指出，63 研究所原屬 414 聯絡所，2015 年改為偵察總局直屬。', en: 'One passage of the 2025 multilateral sanctions-monitoring report places the 63 Research Center under the Third Bureau. Another passage of the same report says it belonged to the 414 Liaison Office until 2015 and has since reported directly to the RGB.' } }),
      n('kimsuky'),
      n('ta408', { label: { zh: 'TA408', en: 'TA408' },
        note: { zh: '部分資料將這個單位印作 TA406，但 TA406 是 Konni 的別名。2025 年的多邊制裁監督報告正文所載為 TA408，又稱 Cerium。', en: 'Some material prints this unit as TA406, but TA406 is an alias of Konni. The text of the 2025 multilateral sanctions-monitoring report names TA408, also known as Cerium.' } }),
      n('konni'),
      n('office-970'),
      n('andariel'),
      n('liaison-414'),

      /* 中：國務委員會 */
      n('sac'),
      n('mss'),
      n('apt37'),
      n('mnd'),
      n('bureau-53'),
      n('osong-shipping'),
      n('chonsurim'),
      n('junggongchon'),
      n('liaoning-cti'),
      n('bureau-61'),
      n('chinyong'),
      n('alias-llc'),
      n('shenyang-geumpungri'),
      n('pioneer-bencont'),
      n('maei', { sources: [F1, 'other-unikorea-2026-power-chart'],
        note: { zh: '2025 年的多邊制裁監督報告組織圖將原子能工業省列於國務委員會之下。南韓統一部 2026 年的北韓權力機構圖則將其列為內閣所屬的部會。', en: 'The organisation chart in the 2025 multilateral sanctions-monitoring report places the ministry under the State Affairs Commission. South Korea\'s Unification Ministry chart of North Korean power structures for 2026 lists it as a Cabinet ministry.' } }),
      n('office-607'),
      n('kmctc'),
      n('mps', { label: { zh: '社會安全省（原人民保安省）', en: 'Ministry of Social Security (formerly People\'s Security)', ko: '사회안전성' },
        note: { zh: '2020 年改名社會安全省，但報告仍使用改名前的名稱「人民保安省」（Ministry of Public Security）。', en: 'Renamed the Ministry of Social Security in 2020, but the report still uses the pre-2020 name, Ministry of Public Security.' } }),
      n('amnokgang'),

      /* 右：勞動黨中央 */
      n('kwp-cc'),
      n('office-39'),
      n('kyonghung-it'),
      n('mid'),
      n('gb-313'),
      n('yanbian-silverstar'),
      n('volasys-silverstar'),
      n('sinhung-it'),
      n('gb-75'),
      n('ryugyong'),
      n('sans-fab'),
      n('sangsin', { note: { zh: '2025 年的多邊制裁監督報告在組織圖中列出 Sangsin，但逐一介紹各單位的正文未提及。報告另一處關於 IT 工作者的個案研究則談到 Sangsin。', en: 'The organisation chart in the 2025 multilateral sanctions-monitoring report lists Sangsin, but the report\'s unit-by-unit overview does not. A case study on IT workers elsewhere in the report covers it.' } }),
      n('it-worker-unit-mid', { category: 'mixed', confidence: I,
        note: { zh: '與軍需工業部的隸屬是推測，報告正文並無對應段落。', en: 'Its place under the MID is only suspected. The report text has no matching passage.' } }),
      n('sed'),
      n('pitb'),

      /* extra：正文才有 */
      { id: 'rc-227', extra: true, sources: [M('p. 18'), 'dailynk-2025-03-lab227'], confidence: R,
        note: { zh: '南韓媒體報導 227 研究所於 2025 年 3 月成立，報告正文也有提及。', en: 'Reported established in March 2025 by South Korean media. It is also mentioned in the report text.' } },
      { id: 'bureau-325', extra: true, sources: [M('p. 12')], confidence: R,
        note: { zh: '報告僅指出獨立研究與媒體指認 325 局，未說明其上級。325 局隸屬偵察總局僅為推測。', en: 'The report only says independent researchers and media have identified a 325 Bureau and gives no parent. Its place under the RGB is only an inference.' } },
      { id: 'green-pine', extra: true, sources: [M('p. 14')], confidence: C },
      { id: 'cabinet', extra: true, sources: ['other-koreatimes-2025-04-04-cabinet'], confidence: C,
        note: { zh: '內閣持續運作。北韓官方媒體 2025 年 4 月報導內閣全體會議，由總理朴泰成主持。', en: 'The Cabinet keeps operating. North Korean state media reported a plenary meeting of the Cabinet in April 2025 under Premier Pak Thae Song.' } },
      { id: 'ufd', extra: true, label: { zh: '黨中央委員會 10 局（原統一戰線部）', en: 'Party Central Committee Bureau 10 (formerly the United Front Department)' },
        sources: ['other-asiae-2024-05-21-ufd', 'other-koreatimes-2026-04-08-ufd'], confidence: R,
        note: { zh: '南韓統一部 2024 年 5 月表示，統一戰線部已改為黨中央委員會 10 局，對南心理戰的職能並未改變。北韓 2026 年 4 月發表的聲明稱張今哲為外務省第一副相兼外務省「第十部」部長，專家據此認為對南事務已併入外務省。', en: 'South Korea\'s Unification Ministry said in May 2024 that the United Front Department had become Bureau 10 of the Party Central Committee, with its psychological warfare role against the South unchanged. A North Korean statement of April 2026 named Jang Kum Chol as first vice foreign minister and director general of the foreign ministry\'s Tenth Department, which experts took as confirmation that inter-Korean affairs had been moved into the ministry.' } },
      { id: 'kyonghung-trading-bureau', extra: true, sources: [M('pp. 57–59')], confidence: C,
        note: { zh: '報告正文指出，Kyonghung IT 為該局的子公司。', en: 'The report text says Kyonghung IT is this bureau\'s subsidiary.' } },
      { id: 'kktc', extra: true, sources: [M('p. 64')], confidence: R,
        note: { zh: '報告稱 KKTC 是 53 局「可能的」掩護公司。', en: 'The report calls it a "possible" Bureau 53 front.' } },
      { id: 'umnal', extra: true, sources: [M('p. 64')], confidence: C },
      { id: 'state-it-bureau', extra: true, sources: [M('pp. 20–21'), M('p. 56')], confidence: I,
        note: { zh: '報告未說明國家資訊技術局的上級，隸屬國務委員會僅為推測。', en: 'The report does not say whom the State Information Technology Bureau reports to. Its place under the SAC is only an inference.' } },
      { id: 'sans', extra: true, sources: [M('p. 21')], confidence: C,
        note: { zh: '報告正文提到第二自然科學院，並將其外事局直接列於軍需工業部之下。', en: 'Mentioned in the report text, which lists its Foreign Affairs Bureau directly under the MID.' } },
      { id: 'contagious-interview', extra: true, sources: [M('p. 23')], confidence: I,
        note: { zh: '報告正文列為「隸屬未確認」，隸屬 110 研究所僅為推測。', en: 'Listed as "unconfirmed affiliation". Its place under the 110 Research Center is only an inference.' } },
      { id: 'wagemole', extra: true, sources: [M('p. 23'), M('p. 64')], confidence: I,
        note: { zh: '報告指出 Wagemole 可能由相關北韓 IT 工作者執行，隸屬未確認。一名 Umnal 成員可能與此有關。', en: 'The report says it is probably run by associated IT workers, with affiliation unconfirmed. One Umnal member may be linked.' } },

      /* extra：外部情資（MSMT 報告沒有） */
      { id: 'korea-sobaeksu', extra: true, sources: ['ofac-2025-07-24'], confidence: C,
        note: { zh: '資料來自美國財政部 2025 年 7 月 24 日的制裁公告。', en: 'Based on the US Treasury designation of 24 July 2025.' } },
      { id: 'korea-sinjin', extra: true, sources: ['ofac-2025-08-27'], confidence: R,
        note: { zh: '資料來自美國財政部 2025 年 8 月 27 日的制裁公告。公告稱其隸屬「人民武力省總政治局」，並指揮 Chinyong 的 IT 工作者。', en: 'Based on the US Treasury designation of 27 August 2025, which says it sits under the "Ministry of People\'s Armed Forces General Political Bureau" and directs Chinyong\'s IT workers.' } },

      /* extra：南韓制裁、美國指引與廠商報告補上的單位（missing-units agent） */
      { id: 'kpa-gpb', extra: true, sources: ['ofac-2025-08-27'], confidence: R,
        note: { zh: '美國財政部指出 Korea Sinjin 隸屬「人民武力省總政治局」。這是公開文件中少數將軍隊政治機關與 IT 工作者收入相連結的說法。', en: 'US Treasury says Korea Sinjin is subordinate to the "Ministry of People\'s Armed Forces General Political Bureau". This is one of the few public statements tying the army\'s political apparatus to IT-worker revenue.' } },
      { id: 'myongan-company', extra: true, sources: ['other-rok-mofa-2024-05-24'], confidence: C,
        note: { zh: '南韓 2024 年 5 月 24 日制裁該公司在海參崴的 5 名 IT 人員，並指出該公司屬軍需工業部。', en: 'South Korea sanctioned five of its IT workers in Vladivostok on 24 May 2024, saying the company belongs to the Munitions Industry Department.' } },
      { id: 'korea-kumjong', extra: true, sources: ['other-rok-mofa-2024-12-26-it', 'other-rfa-2024-12-26-313'], confidence: C,
        note: { zh: '南韓 2024 年 12 月 26 日制裁。公告未載明上級。推測其隸屬 313 總局，唯一依據是同一次行動中受制裁的其他對象均屬 313 總局。', en: 'Sanctioned by South Korea on 26 December 2024. The announcement gives no parent. It is presumed to belong to the 313 General Bureau only because everyone else in the same action belongs to that bureau.' } },
      { id: 'mirim-college', extra: true, label: { zh: '平壤自動化大學（美林大學）', en: 'Pyongyang University of Automation (Mirim College)' }, category: 'university',
        sources: ['ofac-2023-05-23', 'other-rok-2023-02-10-cyber-sanctions', 'other-sekoia-2026-beyond-lazarus'], confidence: R,
        note: { zh: '美國與南韓 2023 年的制裁仍有效。美國財政部指出該校畢業生多進入偵察總局的網路單位。2024–2025 年未見新的官方文件提及該校。', en: 'The 2023 US and South Korean designations still stand. US Treasury says many of its graduates join RGB cyber units. No new official document mentions it in 2024–25.' } },
      { id: 'kim-il-sung-univ', extra: true, sources: ['other-sekoia-2026-beyond-lazarus', 'other-2022-05-16-it-advisory'], confidence: R },
      { id: 'kim-chaek-univ', extra: true, sources: ['other-sekoia-2026-beyond-lazarus', 'other-2022-05-16-it-advisory'], confidence: R },
      { id: 'kumsong-academy', extra: true, sources: ['other-rok-mofa-2023-05-23-it', 'other-2022-05-16-it-advisory', 'other-sekoia-2026-beyond-lazarus'], confidence: R,
        note: { zh: '培養資訊與網路資優生的平壤中學，南韓 2023 年將其列入制裁。', en: 'A Pyongyang secondary school for pupils gifted in IT and cyber, sanctioned by South Korea in 2023.' } },

      /* extra：廠商另行追蹤的群集（threat clusters agent；見 data/entities-clusters.js） */
      { id: 'unc2970', extra: true, sources: ['mandiant-2024-09-18-unc2970', 'other-gtig-2026-02-13-ai-tracker'], confidence: R,
        note: { zh: 'UNC2970 在 2024 年以植入木馬的 PDF 閱讀器鎖定能源與航太業的資深員工。Google 2026 年指出這個群集持續鎖定國防目標，並冒充企業招募人員。', en: 'In 2024 it used a trojanised PDF reader against senior staff in energy and aerospace. In 2026 Google said it keeps targeting defence and impersonating corporate recruiters.' } },

      /* 獨立區塊（_schema.md §12）：不掛在組織樹上，與樹之間不畫邊，以實體的 related 互連 */
      { id: 'foreign-trade-bank', group: 'finance', sources: ['ofac-2025-11-04', 'unsc-1718-list'], confidence: C,
        note: { zh: '美國 2025 年 11 月制裁其駐海參崴首席代表等 2 人。', en: 'The US sanctioned two of its representatives, including its Vladivostok chief, in November 2025.' } },
      { id: 'kkbc', group: 'finance', sources: ['unsc-1718-list', 'ofac-2023-04-24-jy1435', 'doj-2025-06-05-forfeiture'], confidence: C,
        note: { zh: '聯合國制裁名單仍列有光鮮銀行。美國司法部 2025 年 6 月提出民事沒收告訴，指稱北韓 IT 工作者的收入經 Sim Hyon Sop 匯回北韓。美國財政部 2023 年稱 Sim 為光鮮銀行副代表，司法部這份文件則稱其為對外貿易銀行代表。', en: 'The bank remains on the UN sanctions list. In June 2025 the US Justice Department filed a civil forfeiture complaint alleging that North Korean IT workers\' earnings were sent home through Sim Hyon Sop. The US Treasury called Sim the bank\'s deputy representative in 2023, while the Justice Department filing calls him a Foreign Trade Bank representative.' } },
      { id: 'first-credit-bank', group: 'finance', sources: ['ofac-2025-11-04', 'ofac-2025-11-04-recent-actions'], confidence: C,
        note: { zh: '美國指稱兩名銀行員為該銀行管理含 530 萬美元加密貨幣的資金，部分與北韓勒索軟體行為者有關。', en: 'The US alleges two bankers managed funds for it including US$5.3 million in crypto, partly linked to a DPRK ransomware actor.' } },
      { id: 'ryujong-credit-bank', group: 'finance', sources: ['ofac-2025-11-04', 'ofac-2025-11-04-recent-actions'], confidence: C },
      { id: 'korea-daesong-bank', group: 'finance', sources: ['ofac-2025-11-04', 'unsc-1718-list'], confidence: C,
        note: { zh: '聯合國名單指出該銀行屬 39 號室。', en: 'The UN list says it belongs to Office 39.' } },
      { id: 'korea-songkwang', group: 'unplaced', sources: ['ofac-2025-07-08'], confidence: C },
      { id: 'korea-saenal', group: 'unplaced', sources: ['ofac-2025-07-08'], confidence: C },
      { id: 'fftdc', group: 'unplaced', sources: ['ofac-2026-10-28'], confidence: C,
        note: { zh: '於 2026 年 10 月受制裁，但所述活動始於 2025 年。', en: 'Sanctioned only in October 2026, but the activity described began in 2025.' } },
      { id: 'komid', group: 'unplaced', sources: ['other-protos-2025-10-23-msmt', 'ofac-2025-09-25-sb0264'], confidence: R,
        note: { zh: '以 USDT 支付採購交易的說法來自 2025 年的多邊制裁監督報告，經媒體轉述。美國財政部確認 KOMID 又名 221 總局。', en: 'The claim of USDT payments in procurement deals comes from the 2025 multilateral sanctions-monitoring report as relayed by the media. The US Treasury confirms KOMID is also known as the 221 General Bureau.' } },
      { id: 'unc3782', group: 'unplaced', extra: true, sources: ['mandiant-2025-04-m-trends'], confidence: R,
        note: { zh: 'Mandiant 追蹤的加密貨幣釣魚群集，2024 年將 Solana 使用者導向錢包清空器網頁。', en: 'A crypto-phishing cluster tracked by Mandiant. In 2024 it steered Solana users to wallet-drainer pages.' } },
      { id: 'coral-sleet', group: 'unplaced', extra: true, sources: ['other-microsoft-2025-jasper-sleet', 'other-microsoft-2026-10-29-dprk-ai', 'other-microsoft-naming'], confidence: R,
        note: { zh: 'Microsoft 2025 年仍稱 Storm-1877，列為與 IT 工作者活動不同、從事詐騙求職的北韓群集。Microsoft 其後將其正式命名為 Coral Sleet。', en: 'Still called Storm-1877 by Microsoft in 2025 and listed as a North Korean cluster pursuing fraudulent employment, separate from the IT-worker activity. Microsoft later gave it the full name Coral Sleet.' } },
      { id: 'huione-group', group: 'laundering', sources: ['other-fincen-2025-05-01-huione', 'other-fincen-2025-10-14-huione', 'other-koreaherald-2025-10-22-msmt'], confidence: C },
      { id: 'otc-traders-china', group: 'laundering', sources: ['other-koreaherald-2025-10-22-msmt', MSMT], confidence: C,
        note: { zh: '本時代並無新點名的交易商。2025 年的多邊制裁監督報告指出北韓仍透過中國等地的海外仲介兌現。', en: 'No new traders were named in this era. The 2025 multilateral sanctions-monitoring report says the DPRK still cashes out through overseas brokers in China and elsewhere.' } },
      { id: 'tornado-cash', group: 'laundering', sources: ['other-elliptic-2024-03-14-tornado', 'ofac-2025-03-21-tornado-delisting'], confidence: R,
        note: { zh: '北韓 2024 年再度使用 Tornado Cash 是 Elliptic 的觀察。美國於 2025 年 3 月 21 日撤銷制裁。', en: 'Renewed North Korean use in 2024 is Elliptic\'s observation. The US lifted its sanctions on 21 March 2025.' } },
      { id: 'garantex', group: 'laundering', sources: ['other-techcrunch-2025-03-07-garantex', 'doj-2025-03-07-garantex'], confidence: R,
        note: { zh: '2025 年 3 月遭多國查扣，經營者被起訴。與 Lazarus 的關聯僅見於起訴書的指控。', en: 'Seized in an international operation and its operators charged in March 2025. The Lazarus link rests only on an allegation in the indictment.' } },
      { id: 'asatryan-llc', group: 'foreign', sources: ['ofac-2025-07-08'], confidence: C },
      { id: 'fortuna-llc', group: 'foreign', sources: ['ofac-2025-07-08'], confidence: C },
      { id: 'quangvietdnbg', group: 'foreign', sources: ['ofac-2026-03-12'], confidence: C },
      { id: 'us-laptop-farms', group: 'foreign', sources: ['doj-2025-07-24-chapman', 'doj-2025-01-23'], confidence: C },
      { id: 'wang-shell-companies', group: 'foreign', sources: ['doj-2025-06-30', 'doj-2026-04-15-wang'], confidence: C,
        note: { zh: '美國司法部指出，兩名主要被告已認罪，並於 2026 年 4 月被判刑。', en: 'The US Justice Department says the two main defendants pleaded guilty and were sentenced in April 2026.' } },
      { id: 'taggcar', group: 'foreign', sources: ['other-bleepingcomputer-2026-05-laptop-farms', 'doj-2025-01-23'], confidence: C },
      { id: 'play-ransomware', group: 'partners', sources: ['other-unit42-2024-10-30-play'], confidence: R,
        note: { zh: 'Unit 42 以中等信心判斷與 Andariel 合作。', en: 'Unit 42 assesses with moderate confidence that it worked with Andariel.' } },
      { id: 'qilin-ransomware', group: 'partners', sources: ['other-bleepingcomputer-2025-03-qilin'], confidence: R,
        note: { zh: 'Microsoft 指出 Moonstone Sleet 部署 Qilin 的勒索軟體。', en: 'Microsoft says Moonstone Sleet deploys its ransomware.' } },
    ],

    edges: [
      /* 指揮層 */
      e('leader', 'kpa-supreme-command'),                                   // M675 57 V78 H184 V101
      e('leader', 'sac'),                                                   // M675 78 V99
      e('leader', 'kwp-cc'),                                                // M675 78 H1244 V99
      e('leader', 'rgb', 'control', { sources: [F1, M('p. 14')],
        label: { zh: '可直接指揮', en: 'direct line' },
        note: { zh: '某參與國評估，重大網路行動等特殊情況下，金正恩可能與偵察總局保有直接指揮線。', en: 'A Participating State assesses that for special cases such as major cyber operations, Kim may keep a direct line of control to the RGB.' } }), // M547 39 H429 V260 H311 red

      /* 左支 */
      e('kpa-supreme-command', 'gsd'),                                      // M184 155 V178
      e('gsd', 'rgb'),                                                      // M184 211 V231
      e('moranbong', 'rgb', C, { layoutReverse: true,
        note: { zh: '牡丹峰大學輸送畢業生進入偵察總局的網路單位。', en: 'Moranbong supplies graduates to the RGB\'s cyber units.' } }), // M92 340 V285
      e('rgb', 'third-bureau'),                                             // M184 285 V474
      e('third-bureau', 'rc-110'),                                          // M183 528 V647 H124 V673
      e('third-bureau', 'liaison-722'),                                     // bus 647 → V673 @582
      e('third-bureau', 'rc-63', C, { confidence: D, sources: [F1, M('p. 14'), M('p. 16')],
        note: { zh: '2025 年的多邊制裁監督報告其中一處將 63 研究所列於第 3 局之下。同一份報告另一處則指出 63 研究所 2015 年起直屬偵察總局。', en: 'One passage of the 2025 multilateral sanctions-monitoring report places the 63 Research Center under the Third Bureau. Another passage of the same report instead says the 63 Research Center has reported directly to the RGB since 2015.' } }), // bus @810
      e('third-bureau', 'office-970'),                                      // bus @1041
      e('third-bureau', 'liaison-414', C, { confidence: D,                  // bus @1257
        sources: [F1, { id: 'other-csis-2015-nk-cyber-ops', loc: 'pp. 43–44' }, { id: 'other-hrnk-2026-rgb', loc: 'p. 10' }],
        note: { zh: '2025 年的多邊制裁監督報告組織圖將 414 聯絡所列於第 3 局之下。CSIS 2015 年的研究則將 414 聯絡所列於偵察總局第 1 局（作戰局）之下。HRNK 2026 年的報告同樣將 414 聯絡所列為第 1 局轄下的聯絡所之一。公開資料不足以判斷這是改隸，或是各來源的認定不同。',
                en: 'The organisation chart in the 2025 multilateral sanctions-monitoring report places the 414 Liaison Office under the Third Bureau. A 2015 CSIS study instead places it under the RGB\'s 1st (Operations) Bureau, and a 2026 HRNK report likewise lists it among the 1st Bureau\'s liaison stations. Public information is not enough to tell whether the office was moved or the sources simply disagree.' } }),
      e('rc-110', 'chosun-expo'),                                           // M227 690 H282
      e('liaison-722', 'chosun-expo'),                                      // M486 690 H456
      e('rc-110', 'moonstone-sleet', 'inferred', { sources: [F1, M('p. 23')],
        note: { zh: '疑似隸屬，報告正文列為隸屬未確認。', en: 'Suspected subordination. The text says affiliation is unconfirmed.' } }), // M227 684 H262 V610 dashed
      e('rc-110', 'temp-hermit'),                                           // spine M44 707 V893 → H87
      e('rc-110', 'citrine-sleet'),
      e('rc-110', 'tradertraitor'),
      e('rc-110', 'cryptocore'),
      e('rc-63', 'kimsuky', C, { confidence: C,                            // spine M706 707 V836 → H729
        sources: [F1, { id: 'other-ic3-csa-2024-05-02-kimsuky', loc: 'p. 2' }, { id: 'poe-2023-171', loc: 'p. 69, figure XXXVII' }, 'mandiant-2022-not-so-lazarus', 'other-dtex-2025-05-14-cyber-syndicate'],
        note: { zh: '美國聯邦調查局、國務院與國家安全局 2024 年的聯合警示指出，Kimsuky 在行政上隸屬 63 研究所，該所為偵察總局內的單位。聯合國專家小組 2023 年的報告依會員國資料，也將 Kimsuky 對應至 63 研究所。Mandiant 2022 年曾將 Kimsuky 歸入偵察總局第 5 局，2023 年的評估則不再標示各組所屬的局。資安公司 DTEX 2025 年的評估未提及 63 研究所，而是將 Kimsuky 與 Andariel 歸於第 3 局同一個間諜單位之下。',
                en: 'A 2024 joint advisory by the FBI, the State Department and the NSA says Kimsuky is administratively subordinate to the 63 Research Center, an element of the RGB. The UN Panel of Experts\' 2023 report, drawing on Member State information, also pairs Kimsuky with the 63 Research Center. Mandiant placed Kimsuky in the RGB\'s 5th Bureau in 2022, but its 2023 assessment no longer assigned groups to bureaus. The security firm DTEX\'s 2025 assessment does not mention the 63 Research Center and groups Kimsuky with Andariel in a single 3rd Bureau espionage element.' } }),
      e('rc-63', 'ta408', C, { confidence: D,
        sources: [F1, 'mandiant-2022-not-so-lazarus', 'other-dtex-2025-05-14-cyber-syndicate'],
        note: { zh: '2025 年的多邊制裁監督報告依參與國資料，將 TA408（又稱 Cerium）列於 63 研究所之下。Mandiant 2022 年則認為 Cerium 的活動屬於 325 局，該局於 2021 年新設，專責蒐集新冠疫情情報。資安公司 DTEX 2025 年也指出這個群組過去即為 325 局，並將 TA408 歸於第 3 局另一個間諜單位之下，與 Kimsuky 分開。目前未見任何政府以本國名義說明 TA408 的上級單位。',
                en: 'The 2025 multilateral sanctions-monitoring report, citing participating-state information, lists TA408 (also called Cerium) under the 63 Research Center. Mandiant assessed in 2022 that the activity tracked as Cerium belongs to Bureau 325, a unit set up in 2021 to gather COVID-19 intelligence. The security firm DTEX said in 2025 that the group was historically Bureau 325, and places it under a separate 3rd Bureau espionage element, apart from Kimsuky. No government has named its parent unit in its own name.' } }),
      e('rc-63', 'konni', C, { confidence: R,
        sources: [F1, 'other-dtex-2025-05-14-cyber-syndicate'],
        note: { zh: '僅有 2025 年的多邊制裁監督報告將 Konni 列於 63 研究所之下。資安公司 DTEX 2025 年的評估則將 Konni 歸於第 3 局另一個間諜單位之下，與 Kimsuky 分開。',
                en: 'Only the 2025 multilateral sanctions-monitoring report lists Konni under the 63 Research Center. The security firm DTEX\'s 2025 assessment instead places Konni in a separate 3rd Bureau espionage element, apart from Kimsuky.' } }),
      e('office-970', 'andariel', C, { confidence: D,                       // M953 708 V739 H973
        sources: [F1, { id: 'poe-2023-171', loc: 'p. 69, figure XXXVII' }, 'ofac-2019-09-13', 'other-cisa-aa24-207a', 'other-dtex-2025-05-14-cyber-syndicate'],
        note: { zh: '聯合國專家小組 2023 年的報告依會員國資料，將 Andariel 對應至偵察總局的 970 所。2025 年的多邊制裁監督報告沿用這個說法。美國財政部 2019 年制裁時則指出 Andariel 是 Lazarus 的子群，而 Lazarus 隸屬 110 研究所。美國、南韓與英國 2024 年的聯合警示僅指出 Andariel 屬於偵察總局第 3 局，未指明為何單位。資安公司 DTEX 2025 年的評估將 Andariel 列於第 3 局一個承接舊 970 所的間諜單位之下。',
                en: 'The UN Panel of Experts\' 2023 report, drawing on Member State information, pairs Andariel with the RGB\'s Office 970, and the 2025 multilateral sanctions-monitoring report repeats that link. When the US Treasury sanctioned Andariel in 2019, it called the group a Lazarus sub-group and placed Lazarus under the 110 Research Center. A 2024 joint advisory by the US, South Korea and the UK says only that Andariel belongs to the RGB\'s 3rd Bureau, without naming a unit. The security firm DTEX\'s 2025 assessment places it in a 3rd Bureau espionage element that it presents as the successor to Office 970.' } }),

      /* 中支 */
      e('sac', 'mss'),                                                      // M675 133 V150 H550 V165
      e('sac', 'mnd'),                                                      // M675 150 H863 V165
      e('sac', 'maei', C, { confidence: R,                                  // M675 150 V279 H348 V300
        sources: [F1, 'other-unikorea-2026-power-chart'],
        note: { zh: '2025 年的多邊制裁監督報告僅在組織圖中將原子能工業省列於國務委員會之下，正文未說明其上級機關。南韓統一部 2026 年的北韓權力機構圖則將原子能工業省列為內閣所屬的部會。多邊報告的組織圖並未列出內閣，兩份圖表的年份亦不同，公開資料不足以判斷原子能工業省是否曾經改隸。', en: 'The 2025 multilateral sanctions-monitoring report places the ministry under the State Affairs Commission only in its organisation chart, and its text does not name the ministry\'s parent. South Korea\'s Unification Ministry chart of North Korean power structures for 2026 lists it as a Cabinet ministry. The multilateral report\'s chart does not show the Cabinet at all, and the two charts date from different years, so public information is not enough to tell whether the ministry was ever moved.' } }),
      e('sac', 'mps'),                                                      // M579 279 V300
      e('mss', 'apt37', C, { confidence: R,                                 // M461 200 V229 H499
        sources: [F1, 'mandiant-2022-not-so-lazarus', 'mandiant-2023-structure', { id: 'other-mod-japan-2026-dwp', loc: 'p. 217' }],
        note: { zh: 'Mandiant 2022 年與 2023 年評估，APT37 的活動最符合國家保衛省的需求，但未指稱 APT37 即為該省的單位，也表示無法確定 APT37 是否仍以該省的任務為主。2025 年的多邊制裁監督報告在論及國家保衛省的段落中提到 APT37，但未列出依據。日本 2026 年版防衛白書的表格將國家保衛省列為與 APT37 有關的機關，出處註明為該份多邊報告。目前未見任何政府以本國的獨立調查說明 APT37 的上級機關。',
                en: 'Mandiant assessed in 2022 and 2023 that APT37\'s activity aligns most closely with the needs of the Ministry of State Security, without saying it is a ministry unit, and said it was unclear whether the group still serves those needs. The 2025 multilateral sanctions-monitoring report discusses APT37 in its section on the ministry but cites no source for the link. A table in Japan\'s 2026 defence white paper lists the ministry as the body linked to APT37, citing that multilateral report. No government has named APT37\'s parent body on the basis of its own findings.' } }),
      e('maei', 'office-607'),                                              // M348 355 V369
      e('office-607', 'kmctc'),                                             // M260 404 V440 H282
      e('mps', 'amnokgang'),                                                // M482 336 V375 H500
      e('mnd', 'bureau-53'),                                                // M740 200 V233 H781
      e('mnd', 'bureau-61'),                                                // M740 233 V443
      e('bureau-53', 'osong-shipping'),                                     // spine M790 251 V394 → H808
      e('bureau-53', 'chonsurim'),
      e('bureau-53', 'junggongchon'),
      e('bureau-53', 'liaoning-cti'),
      e('bureau-61', 'chinyong'),                                           // M605 478 V507 H623
      e('chinyong', 'alias-llc'),                                           // M792 524 V549 H471 V575
      e('chinyong', 'shenyang-geumpungri'),                                 // M792 549 H700 V575
      e('chinyong', 'pioneer-bencont'),                                     // M792 549 H927 V575

      /* 右支 */
      { from: 'leader', to: 'cabinet', kind: C, sources: ['other-koreatimes-2025-04-04-cabinet'], confidence: R },
      { from: 'kwp-cc', to: 'ufd', kind: C, sources: ['other-asiae-2024-05-21-ufd'], confidence: R },
      e('kwp-cc', 'office-39'),                                            // M1199 188 H1148
      e('kwp-cc', 'mid'),                                                   // M1199 188 H1228
      e('kwp-cc', 'sed'),                                                   // M1199 153 V460 H1165
      e('office-39', 'kyonghung-it'),                                       // M1056 206 V240 H1073
      e('sed', 'pitb'),                                                     // M1007 478 V516 H1033
      e('mid', 'gb-313'),                                                   // spine M1251 206 V518 → H1295
      e('mid', 'gb-75'),
      e('mid', 'sans-fab'),
      e('mid', 'it-worker-unit-mid', 'inferred', {
        note: { zh: '疑似隸屬，報告正文未說明。', en: 'Suspected subordination, not explained in the text.' } }), // M1251 518 V609 H1294 dashed
      e('gb-313', 'yanbian-silverstar'),                                    // spine M1320 257 V376 → H1337
      e('gb-313', 'volasys-silverstar'),
      e('gb-313', 'sinhung-it'),
      e('gb-75', 'ryugyong'),                                               // M1318 439 V468 H1337
      e('sans-fab', 'sangsin'),                                             // M1319 533 V563 H1337

      /* extra：正文才有（每條都附來源與信心） */
      { from: 'rgb', to: 'rc-227', kind: C, sources: [M('p. 18'), 'dailynk-2025-03-lab227'], confidence: R },
      { from: 'rgb', to: 'bureau-325', kind: 'inferred', sources: [M('p. 12'), 'mandiant-2022-not-so-lazarus'], confidence: R,
        note: { zh: '2025 年的多邊制裁監督報告未說明 325 局的上級。Mandiant 2022 年評估 325 局隸屬偵察總局。', en: 'The 2025 multilateral sanctions-monitoring report does not state Bureau 325\'s parent. Mandiant assessed in 2022 that it belongs to the RGB.' } },
      { from: 'rgb', to: 'green-pine', kind: C, sources: [M('p. 14')], confidence: C },
      { from: 'office-39', to: 'kyonghung-trading-bureau', kind: C, sources: [M('pp. 57–59')], confidence: C },
      { from: 'bureau-53', to: 'kktc', kind: 'inferred', sources: [M('p. 64')], confidence: R,
        note: { zh: '報告稱 KKTC 是 53 局可能的掩護公司。', en: 'The report calls KKTC a possible Bureau 53 front.' } },
      { from: 'chinyong', to: 'umnal', kind: C, sources: [M('p. 64')], confidence: C },
      { from: 'sac', to: 'state-it-bureau', kind: 'inferred', sources: [M('pp. 20–21'), M('p. 56')], confidence: I,
        note: { zh: '報告未說明國家資訊技術局的上級，隸屬國務委員會僅為推測。', en: 'The report does not state the State Information Technology Bureau\'s parent. Its place under the SAC is only an inference.' } },
      { from: 'mid', to: 'sans', kind: 'inferred', sources: [M('p. 21')], confidence: I,
        note: { zh: '報告將外事局列於軍需工業部之下，但未直接指出第二自然科學院本體隸屬軍需工業部。', en: 'The report lists the Foreign Affairs Bureau under the MID but does not state outright that the Academy itself sits under the MID.' } },
      { from: 'rc-110', to: 'contagious-interview', kind: 'inferred', sources: [M('p. 23')], confidence: I,
        note: { zh: '隸屬未確認。', en: 'Affiliation unconfirmed.' } },
      { from: 'rc-110', to: 'wagemole', kind: 'inferred', sources: [M('p. 23')], confidence: I,
        note: { zh: '隸屬未確認，也可能與 Chinyong 旗下的 Umnal 有關。', en: 'Affiliation unconfirmed. It may also be linked to Chinyong\'s Umnal delegation.' } },

      /* extra：外部情資 */
      { from: 'mid', to: 'korea-sobaeksu', kind: C, sources: ['ofac-2025-07-24'], confidence: C,
        note: { zh: '美國財政部指出其為軍需工業部的掩護公司。', en: 'US Treasury: a front company for the MID.' } },
      { from: 'mnd', to: 'korea-sinjin', kind: 'inferred', sources: ['ofac-2025-08-27'], confidence: R,
        note: { zh: '財政部所載的上級為「人民武力省總政治局」。人民武力省是國防省的舊名，因此與國防省的關係僅為近似。', en: 'Treasury names the parent as the "Ministry of People\'s Armed Forces General Political Bureau". The MPAF is the MND\'s former name, so the link to the MND is only approximate.' } },

      /* extra：補充單位（missing-units agent） */
      { from: 'mnd', to: 'kpa-gpb', kind: 'inferred', sources: ['ofac-2025-08-27'], confidence: R,
        note: { zh: '財政部的用語為「人民武力省總政治局」，人民武力省即今日的國防省。總政治局一般被視為人民軍的機關，與國防省的確切關係未見官方說明。', en: 'Treasury\'s wording is "Ministry of People\'s Armed Forces General Political Bureau", and the MPAF is today\'s MND. The bureau is generally treated as a KPA body, and its exact relationship to the ministry is not set out in official sources.' } },
      { from: 'kpa-gpb', to: 'korea-sinjin', kind: C, sources: ['ofac-2025-08-27'], confidence: C,
        note: { zh: '美國財政部指出 Korea Sinjin 隸屬總政治局。', en: 'US Treasury: Korea Sinjin is subordinate to the General Political Bureau.' } },
      { from: 'mid', to: 'myongan-company', kind: C, sources: ['other-rok-mofa-2024-05-24'], confidence: C,
        note: { zh: '南韓外交部指出該公司屬軍需工業部。', en: 'South Korea\'s foreign ministry: it belongs to the Munitions Industry Department.' } },
      { from: 'gb-313', to: 'korea-kumjong', kind: 'inferred', sources: ['other-rok-mofa-2024-12-26-it', 'other-rfa-2024-12-26-313'], confidence: I,
        note: { zh: '此為推測。Kumjong 與 14 名 313 總局人員在同一次行動中受制裁，但公告未載明 Kumjong 的上級。', en: 'Inference: sanctioned in the same action as 14 operatives of the 313 General Bureau, but the announcement does not name its parent.' } },
      { from: 'mirim-college', to: 'rgb', kind: C, layoutReverse: true, sources: ['ofac-2023-05-23'], confidence: R,
        label: { zh: '輸送畢業生', en: 'feeds graduates to' },
        note: { zh: '美國財政部 2023 年指出，畢業生多進入偵察總局的網路單位。', en: 'US Treasury said in 2023 that many graduates join RGB cyber units.' } },
      { from: 'kim-il-sung-univ', to: 'rgb', kind: 'inferred', layoutReverse: true, sources: ['other-sekoia-2026-beyond-lazarus', { id: 'other-hrnk-2026-rgb', loc: 'p. 51' }], confidence: R,
        label: { zh: '輸送畢業生', en: 'feeds graduates to' },
        note: { zh: '去向不只偵察總局一處。Sekoia 與 Kudelski 2026 年的報告指出，大學的頂尖學生會被編入偵察總局，或分派至軍需工業部、國防省的 IT 單位，並以 HRNK 2026 年的偵察總局報告為依據。HRNK 報告僅將金日成綜合大學列為錦星中學資優生的升學去處之一，未提及軍需工業部或國防省。', en: 'Graduates do not go only to the RGB. Sekoia and Kudelski reported in 2026 that top university students are commissioned into the RGB or placed in IT units of the Munitions Industry Department or the defence ministry, citing a 2026 HRNK report on the RGB. The HRNK report itself lists Kim Il Sung University only as one of the places gifted Kumsong pupils go on to, and does not mention the Munitions Industry Department or the defence ministry.' } },
      { from: 'kim-chaek-univ', to: 'rgb', kind: 'inferred', layoutReverse: true, sources: ['other-sekoia-2026-beyond-lazarus', { id: 'other-hrnk-2026-rgb', loc: 'pp. 51–52' }], confidence: R,
        label: { zh: '輸送畢業生', en: 'feeds graduates to' },
        note: { zh: '去向不只偵察總局一處。Sekoia 與 Kudelski 2026 年的報告指出，大學的頂尖學生會被編入偵察總局，或分派至軍需工業部、國防省的 IT 單位，並以 HRNK 2026 年的偵察總局報告為依據。HRNK 報告指出金策工業綜合大學與美林大學培養偵察總局駭客所需的大部分技能，但未提及軍需工業部或國防省。', en: 'Graduates do not go only to the RGB. Sekoia and Kudelski reported in 2026 that top university students are commissioned into the RGB or placed in IT units of the Munitions Industry Department or the defence ministry, citing a 2026 HRNK report on the RGB. The HRNK report says Kim Chaek University of Technology and Mirim College develop most of the skills an RGB hacker needs, but does not mention the Munitions Industry Department or the defence ministry.' } },
      { from: 'kumsong-academy', to: 'kim-il-sung-univ', kind: 'inferred', layoutReverse: true, sources: ['other-2022-05-16-it-advisory', 'other-sekoia-2026-beyond-lazarus'], confidence: R,
        label: { zh: '升學', en: 'students move on to' } },
      { from: 'kumsong-academy', to: 'kim-chaek-univ', kind: 'inferred', layoutReverse: true, sources: ['other-2022-05-16-it-advisory', 'other-sekoia-2026-beyond-lazarus'], confidence: R,
        label: { zh: '升學', en: 'students move on to' } },

      /* extra：廠商另行追蹤的群集（threat clusters agent） */
      { from: 'temp-hermit', to: 'unc2970', kind: 'inferred', sources: ['mandiant-2024-09-18-unc2970', 'mandiant-2023-03-09-unc2970-part1'], confidence: R,
        note: { zh: 'Mandiant 指出 UNC2970 的活動與 TEMP.Hermit 重疊，2023 年更以高度信心懷疑兩者相同。但 Mandiant 持續以獨立代號追蹤 UNC2970，因此這層關係仍屬推測。', en: 'Mandiant says UNC2970\'s activity overlaps with TEMP.Hermit, and in 2023 it suspected with high confidence they are the same. But it has always tracked UNC2970 under its own name, so the link remains unconfirmed.' } },
    ],

    changesFromPrevious: [
      { zh: '據報 227 研究所於 2025 年 3 月成立，專攻 AI 驅動的進階駭客技術。', en: 'Research Center 227 is reported established in March 2025, focused on advanced AI-driven hacking.',
        entities: ['rc-227', 'rgb'], sources: [M('p. 18'), 'dailynk-2025-03-lab227'], confidence: R },
      { zh: '新群組 Moonstone Sleet 出現，由 Microsoft 於 2024 年 5 月命名，疑似隸屬 110 研究所。', en: 'A new group, Moonstone Sleet, appears. Microsoft named it in May 2024, and it is suspected of belonging to the 110 Research Center.',
        entities: ['moonstone-sleet', 'rc-110'], sources: [M('p. 23'), 'other-microsoft-2024-moonstone'], confidence: C },
      { zh: '國防省 61 局與 Chinyong 的海外派遣團名義被點名：Alias LLC（海參崴）、Pioneer Bencont Star（永珍）、Shenyang GeumpungRi（瀋陽）。', en: 'MND Bureau 61 and the names of Chinyong\'s overseas delegations are published: Alias LLC (Vladivostok), Pioneer Bencont Star (Vientiane) and Shenyang GeumpungRi (Shenyang).',
        entities: ['bureau-61', 'chinyong', 'alias-llc', 'pioneer-bencont', 'shenyang-geumpungri'], sources: [M('p. 22')], confidence: C },
      { zh: '平壤資訊技術局駐寮國人員於 2023 年移轉至國家保衛省，獲明確證實。', en: 'Former PITB staff in Laos are confirmed explicitly as transferred to the Ministry of State Security in 2023.',
        entities: ['pitb', 'mss'], sources: [M('p. 18')], confidence: C },
      { zh: '313 總局的掩護公司除 Yanbian Silverstar、Volasys Silver Star 外，首次公開 Sinhung 等多家。', en: 'Besides Yanbian Silverstar and Volasys Silver Star, the 313 General Bureau\'s fronts now include Sinhung and others published for the first time.',
        entities: ['gb-313', 'sinhung-it'], sources: [M('p. 21')], confidence: C },
      { zh: '2025 年的多邊制裁監督報告將 970 所列為 Andariel 的上級，沿用聯合國專家小組 2023 年的說法。美國財政部 2019 年則將 Andariel 列於 110 研究所體系之下。',
        en: 'The 2025 multilateral sanctions-monitoring report lists Office 970 as Andariel\'s parent, following the UN Panel of Experts\' 2023 report. The US Treasury placed Andariel within the 110 Research Center\'s structure in 2019.',
        entities: ['office-970', 'andariel'], sources: [M('p. 16'), { id: 'poe-2023-171', loc: 'p. 69, figure XXXVII' }, 'ofac-2019-09-13'], confidence: D },
      { zh: '2025 年的多邊制裁監督報告將 TA408（Cerium）列為 63 研究所轄下的 APT。Mandiant 2022 年則認為 Cerium 屬於 325 局。',
        en: 'The 2025 multilateral sanctions-monitoring report lists TA408 (Cerium) as an APT under the 63 Research Center. Mandiant assessed in 2022 that Cerium belongs to Bureau 325.',
        entities: ['ta408', 'rc-63'], sources: [M('p. 16'), 'mandiant-2022-not-so-lazarus'], confidence: D },
      { zh: '國防省 53 局的 Chonsurim、Junggongchon 等 IT 掩護公司，以及 39 號室的 Kyonghung IT，首次被公開點名並標出上級單位。', en: 'MND Bureau 53\'s IT fronts, including Chonsurim and Junggongchon, and Office 39\'s Kyonghung IT are publicly named with their parent units for the first time.',
        entities: ['bureau-53', 'chonsurim', 'junggongchon', 'kyonghung-it', 'office-39'], sources: [M('p. 21'), M('p. 22')], confidence: C },
      { zh: '美國 2025 年的單邊行動提供更多細節。OFAC 先後制裁 53 局與 Chonsurim（01-16）、Andariel 相關的 Song Kum Hyok（07-08）、軍需工業部掩護公司 Korea Sobaeksu（07-24）、Shenyang Geumpungri 與 Korea Sinjin（08-27），以及 KMCTC（11-04）。司法部則有 DPRK RevGen 起訴與筆電農場搜索（01-23、06-30）。', en: 'US unilateral actions in 2025 add further detail. OFAC designated Bureau 53 and Chonsurim (16 Jan), Andariel-linked Song Kum Hyok (8 Jul), MID front Korea Sobaeksu (24 Jul), Shenyang Geumpungri and Korea Sinjin (27 Aug) and KMCTC (4 Nov). DOJ brought "DPRK RevGen" indictments and searched laptop farms (23 Jan, 30 Jun).',
        entities: ['bureau-53', 'chonsurim', 'andariel', 'korea-sobaeksu', 'shenyang-geumpungri', 'korea-sinjin', 'kmctc'],
        sources: ['ofac-2025-01-16', 'ofac-2025-07-08', 'ofac-2025-07-24', 'ofac-2025-08-27', 'ofac-2025-11-04', 'doj-2025-01-23', 'doj-2025-06-30'], confidence: C },
      { zh: '南韓 2024 年的制裁點出軍需工業部更多派遣管道。5 月 24 日點名海參崴的 Myongan 公司人員。12 月 26 日點名 313 總局在瀋陽、丹東、延吉、長春、大連與赤道幾內亞的 IT 代表團，以及 Kumjong 公司。美國同月起訴延邊銀星與 Volasys Silverstar 的 14 名人員。',
        en: 'South Korean designations in 2024 expose more Munitions Industry Department channels. On 24 May South Korea named Myongan Company staff in Vladivostok. On 26 December it named the 313 General Bureau\'s IT delegations in Shenyang, Dandong, Yanji, Changchun, Dalian and Equatorial Guinea, plus the Kumjong company. The same month the US charged 14 Yanbian Silverstar and Volasys Silverstar personnel.',
        entities: ['mid', 'myongan-company', 'gb-313', 'korea-kumjong', 'yanbian-silverstar', 'volasys-silverstar'],
        sources: ['other-rok-mofa-2024-05-24', 'other-rok-mofa-2024-12-26-it', 'other-rfa-2024-12-26-313', 'doj-2024-12-11-silverstar'], confidence: C },
      { zh: '廠商另行追蹤的北韓群集持續活動。2024 年，UNC2970 改以植入木馬的 PDF 閱讀器鎖定能源與航太業資深員工，UNC3782 則轉向 Solana 使用者。Microsoft 2025 年將 Storm-1877 列為與 IT 工作者活動不同的詐騙求職群集，之後正式命名為 Coral Sleet。',
        en: 'Clusters that vendors track separately stay active. In 2024 UNC2970 used a trojanised PDF reader against senior staff in energy and aerospace, and UNC3782 turned to Solana users. In 2025 Microsoft listed Storm-1877 as a fraudulent-employment cluster separate from the IT-worker activity, and later gave it the full name Coral Sleet.',
        entities: ['unc2970', 'unc3782', 'coral-sleet'],
        sources: ['mandiant-2024-09-18-unc2970', 'mandiant-2025-04-m-trends', 'other-microsoft-2025-jasper-sleet', 'other-microsoft-naming'], confidence: R },
      { zh: '2025 年 9 月，北韓官方媒體首次出現「偵察情報總局」的名稱。據韓國媒體轉述，南韓統一部隨即表示首次確認這個機關，並推定由偵察總局擴大改編而成。日本 2026 年版防衛白書亦採用新名稱。',
        en: 'In September 2025 the name "General Reconnaissance Information Bureau" first appeared in North Korean state media. South Korea\'s Unification Ministry, as relayed by South Korean media, said it had identified the body for the first time and presumed it to be an expanded reorganisation of the RGB. Japan\'s 2026 defence white paper also uses the new name.',
        entities: ['rgb'], sources: ['other-ajunews-2025-09-15-grib', 'other-koreatimes-2025-09-15-grib', { id: 'other-mod-japan-2026-dwp', loc: 'p. 217' }], confidence: R }
    ],

    caveats: [
      { zh: '2025 年的多邊制裁監督報告對 63 研究所的隸屬前後不一。報告一處指出 63 研究所 2015 年起直屬偵察總局，另一處與其組織圖則將 63 研究所列於第 3 局之下。', en: 'The 2025 multilateral sanctions-monitoring report is inconsistent about the 63 Research Center\'s placement. One passage says it has reported directly to the RGB since 2015, while another passage and the report\'s organisation chart place it under the Third Bureau.' },
      { zh: '報告僅在指 110 研究所的四個 APT 時使用「Lazarus Group」，即 Temp.Hermit、Citrine Sleet、TraderTraitor 與 CryptoCore，不泛指整個北韓網路計畫。', en: 'The report uses "Lazarus Group" only for the 110 Research Center\'s four APTs, Temp.Hermit, Citrine Sleet, TraderTraitor and CryptoCore, not for the DPRK cyber programme as a whole.' },
      { zh: '報告大量論斷的來源僅寫「參與國資訊」，外界無法獨立查核。', en: 'Many of the report\'s claims are sourced only to "Participating State information" and cannot be independently verified.' },
      { zh: '組織圖沿用 2025 年的多邊制裁監督報告所用的舊名。2025 年 9 月，北韓官方媒體首次出現「偵察情報總局」的新名稱，南韓統一部推定由偵察總局擴大改編而成。2026 年初，國家保衛省改名為「國家情報局」，南韓統一部 2026 年的權力機構圖已將其列於國務委員會之下。2026 年 3 月，社會安全省改隸內閣。這些改名與改組都發生在報告發表前後，局級以下的結構並無新的公開資料，因此各局、各研究所與 APT 的位置仍依 2025 年的資料繪製。', en: 'The chart keeps the old names used in the 2025 multilateral sanctions-monitoring report. In September 2025 a new name, General Reconnaissance Information Bureau, first appeared in North Korean state media. South Korea\'s Unification Ministry presumes the bureau is an expanded reorganisation of the RGB. In early 2026 the Ministry of State Security was renamed as a "national intelligence" agency, which the Unification Ministry\'s 2026 chart lists under the State Affairs Commission, and in March 2026 the Ministry of Social Security was moved under the Cabinet. These changes came around the time of the report\'s release or later, and there is no new public information on the structure below bureau level, so bureaus, research centres and APTs are still drawn as of 2025.' }
    ]
  });
})();

/*
 * data/entities-core.js — 核心實體目錄：MSMT/2025/2 Figure 1 的 55 個實體＋正文才出現的 10 個實體。
 * 擁有者：agent C。資料取自公開的 MSMT/2025/2 報告；頁碼為 MSMT 報告頁碼（notesRef 欄位中的 s1、s4-1 等為編者內部的章節代號，不對外顯示）。
 * 其他時代的 agent 若要替這些實體加事件，請用 DPRK.addTimeline(id, [...])，不要改本檔。
 */
(function () {
  var MSMT = 'msmt-2025-2';
  function M(loc) { return { id: MSMT, loc: loc }; }
  var UN_KP = 'UN 1718 Committee';

  var E = {

    /* ───────────── 指揮層 ───────────── */

    'leader': {
      names: { zh: '最高領導人', en: 'Supreme Leader' },
      short: { zh: '領導人', en: 'Leader' },
      category: 'leader',
      descriptions: {
        zh: '北韓最高領導人，同時統領人民軍最高司令部、國務委員會與勞動黨中央委員會。\n\n某參與國評估，在重大網路行動等特殊情況下，金正恩可能與偵察總局保有直接指揮線，必要時可直達作戰層級的網路單位。據報 2025 年的 227 研究所亦由他直接下令成立。',
        en: 'The DPRK\'s supreme leader, at the head of the KPA Supreme Command, the State Affairs Commission and the Korean Workers\' Party Central Committee.\n\nOne Participating State assesses that, for special cases such as major cyber operations, Kim may keep a direct line of control to the RGB that can reach all the way down to operational cyber units. Media reports say he personally ordered the creation of Research Center 227 in 2025.'
      },
      sources: [M('p. 14'), M('p. 18')],
      timeline: [
        { date: '2025-02', zh: '據報直接下令成立偵察總局 227 研究所（次月見報）。', en: 'Reportedly orders the RGB to set up Research Center 227 (reported the following month).', sources: [M('p. 18'), 'dailynk-2025-03-lab227'], confidence: 'reported' }
      ],
      related: ['rgb', 'rc-227'],
      notesRef: 's1 §2.1 p.14; §2.2 p.18'
    },

    'kpa-supreme-command': {
      names: { zh: '朝鮮人民軍最高司令部', en: "Korean People's Army Supreme Command" },
      short: { zh: '人民軍最高司令部', en: 'KPA Supreme Command' },
      aliases: ['KPA Supreme Command'],
      category: 'organ',
      descriptions: {
        zh: '朝鮮人民軍的最高指揮機構，往下經總參謀部統轄偵察總局等軍事機關。\n\n報告指出，人民軍與勞動黨亦透過黨中央軍事委員會、人民軍總政治局等其他機制，下達政策指導並實施行政監督。',
        en: 'The top command authority of the Korean People\'s Army, overseeing the RGB and other military bodies through the General Staff Department.\n\nThe report notes that the KPA and the party also steer these units through other bodies, such as the WPK Central Military Commission and the KPA General Political Bureau.'
      },
      sources: [M('p. 14')],
      related: ['gsd', 'rgb'],
      notesRef: 's1 §2.1 p.14'
    },

    'gsd': {
      names: { zh: '總參謀部', en: 'General Staff Department' },
      aliases: ['GSD', 'KPA General Staff Department'],
      category: 'organ',
      descriptions: {
        zh: '朝鮮人民軍總參謀部，位於人民軍最高司令部之下。2025 年的多邊制裁監督報告將偵察總局列於總參謀部之下，但偵察總局在重大行動時可能直接受金正恩指揮。',
        en: 'The General Staff Department of the Korean People\'s Army, under the KPA Supreme Command. The 2025 multilateral sanctions-monitoring report places the RGB under the General Staff, though for major operations the RGB may take orders directly from Kim Jong Un.'
      },
      sources: [M('pp. 13–14')],
      related: ['kpa-supreme-command', 'rgb'],
      notesRef: 's1 §2.1 p.14'
    },

    'rgb': {
      names: { zh: '偵察總局', en: 'Reconnaissance General Bureau', ko: '정찰총국' },
      short: { zh: '偵察總局（RGB）', en: 'RGB' },
      aliases: ['RGB', 'KPA Unit 586', '朝鮮人民軍 586 部隊', 'KPe.031'],
      category: 'organ',
      descriptions: {
        zh: '北韓主要的對外情報機關，又稱朝鮮人民軍 586 部隊，負責情報蒐集與秘密行動，並指揮北韓能力最強的網路單位。北韓的網路專業大多集中於此，特別是第 3 局（技術偵察局）轄下至少 7 個可明確區分的 APT。\n\n活動範圍包括竊取加密貨幣與金融竊盜、間諜、破壞與勒索、IT 接案，也透過掩護公司 Green Pine 從事武器交易與採購。偵察總局 2016 年由 UNSCR 2270 列名，會員國須凍結其資產，並驅逐為其工作的人員。',
        en: 'The DPRK\'s main foreign-intelligence agency, responsible for intelligence collection and clandestine operations, and the command home of the country\'s most capable cyber units. It is also known as KPA Unit 586. Most North Korean cyber expertise is concentrated here, above all in the Third Bureau (Technical Reconnaissance Bureau), which fields at least seven distinguishable APTs.\n\nIts portfolio runs from cryptocurrency and financial theft to espionage, destructive attacks and extortion, and freelance IT work. Through the designated front company Green Pine it also handles arms sales and procurement. The RGB was designated under UNSCR 2270 in 2016, so states must freeze its assets and expel individuals working on its behalf.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.031', date: '2016-03-02', basis: 'UNSCR 2270' }],
      sources: [M('pp. 14–18'), M('p. 12'), 'unsc-res-2270'],
      timeline: [
        { date: '2015', zh: '據 2025 年多邊制裁監督報告其中一處的說法，63 研究所於該年由 414 聯絡所改為偵察總局直屬。', en: 'According to one passage of the 2025 multilateral sanctions-monitoring report, the 63 Research Center is moved out of the 414 Liaison Office this year to report directly to the RGB.', sources: [M('p. 16')], confidence: 'disputed' },
        { date: '2016-03-02', zh: '由 UNSCR 2270 列入 1718 委員會名單（KPe.031）。', en: 'Designated by UNSCR 2270 on the 1718 Committee list (KPe.031).', sources: [M('p. 12'), 'unsc-res-2270'], confidence: 'confirmed' },
        { date: '2016', zh: '傳統金融機構與 SWIFT 攻擊之後，於 2016–2017 年另組專責竊取加密貨幣的團隊（今稱 TraderTraitor、CryptoCore）。', en: 'After earlier hits on banks and SWIFT, forms dedicated cryptocurrency-theft teams during 2016–2017 (today tracked as TraderTraitor and CryptoCore).', sources: [M('p. 15')], confidence: 'confirmed' },
        { date: '2025-03', zh: '媒體報導在平壤萬景台區新設 227 研究所，研發 AI 驅動的進階駭客技術。', en: 'Media report a new Research Center 227 in Pyongyang\'s Mangyongdae district, developing advanced AI-driven hacking techniques.', sources: [M('p. 18'), 'dailynk-2025-03-lab227'], confidence: 'reported' }
      ],
      related: ['third-bureau', 'moranbong', 'rc-227', 'green-pine', 'chosun-expo', 'leader'],
      notesRef: 's1 §2.2 pp.14–18'
    },

    'moranbong': {
      names: { zh: '牡丹峰大學', en: 'Moranbong University', ko: '모란봉대학' },
      category: 'university',
      descriptions: {
        zh: '據參與國提供的資訊，該校與偵察總局長期合作，將優秀、往往具菁英人脈的畢業生輸送至網路單位。',
        en: 'According to Participating State information, this university has a long-standing relationship with the RGB and feeds talented and often well-connected graduates into its cyber units.'
      },
      sources: [M('pp. 14–15')],
      related: ['rgb'],
      notesRef: 's1 §2.2 p.15'
    },

    'third-bureau': {
      names: { zh: '第 3 局（技術偵察局）', en: 'Third Bureau (Technical Reconnaissance Bureau)' },
      short: { zh: '第 3 局', en: 'Third Bureau' },
      aliases: ['Technical Reconnaissance Bureau', '技術偵察局'],
      category: 'organ',
      descriptions: {
        zh: '偵察總局內負責技術偵察的局，北韓網路單位最集中之處。轄下至少有 7 個可明確區分的 APT，分屬 110 研究所、63 研究所與 970 所。414 聯絡所與 722 聯絡所同樣向第 3 局報告。',
        en: 'The RGB bureau in charge of technical reconnaissance and the densest concentration of North Korean cyber units. At least seven distinguishable APTs sit beneath it, spread across the 110 Research Center, the 63 Research Center and Office 970. The 414 and 722 Liaison Offices also report to it.'
      },
      sources: [M('pp. 14–17')],
      related: ['rgb', 'rc-110', 'rc-63', 'office-970', 'liaison-414', 'liaison-722'],
      notesRef: 's1 §2.2 pp.14–17'
    },

    'sac': {
      names: { zh: '國務委員會', en: 'State Affairs Commission', ko: '국무위원회' },
      aliases: ['SAC'],
      category: 'organ',
      descriptions: {
        zh: '北韓最高國家權力機關，直屬金正恩，下轄國家保衛省、國防省、原子能工業省與人民保安省。',
        en: 'The DPRK\'s highest organ of state power, directly under Kim Jong Un, overseeing the Ministry of State Security, the Ministry of National Defence, the Ministry of Atomic Energy Industry and the Ministry of Public Security.'
      },
      sources: [M('p. 14')],
      related: ['mss', 'mnd', 'maei', 'mps'],
      notesRef: 's1 §2.1 p.14'
    },

    'kwp-cc': {
      names: { zh: '朝鮮勞動黨中央委員會', en: "Korean Workers' Party Central Committee" },
      short: { zh: '勞動黨中央', en: 'KWP CC' },
      aliases: ['KWP', 'WPK', "Workers' Party of Korea"],
      category: 'organ',
      descriptions: {
        zh: '執政黨的中央機構，下有 39 號室、軍需工業部與科學教育部。勞動黨本身不在 1718 委員會制裁名單上。但 UNSCR 2270 第 32 段要求各國凍結北韓政府或勞動黨所屬實體的資產，只要該國認定這些實體與受禁計畫有關。',
        en: 'The central body of the ruling party, with Office 39, the Munitions Industry Department and the Science and Education Department beneath it. The party itself is not on the 1718 Committee list, but UNSCR 2270 OP32 requires states to freeze the assets of DPRK government or WPK entities that the state determines are linked to prohibited programmes.'
      },
      sources: [M('p. 12'), M('p. 14')],
      related: ['office-39', 'mid', 'sed'],
      notesRef: 's1 §1.2 p.12; §2.1 p.14'
    },

    /* ───────────── 偵察總局體系 ───────────── */

    'rc-110': {
      names: { zh: '110 研究所', en: '110 Research Center', ko: '110호연구소' },
      aliases: ['110 Research Institute', 'Lab 110', 'Lazarus Group (report usage)'],
      category: 'organ',
      descriptions: {
        zh: '第 3 局下能力最精銳、人數可能是偵察總局最多的單位，至少轄有 4 個以牟利為主的 APT：Temp.Hermit、Citrine Sleet、TraderTraitor、CryptoCore。報告僅在指稱這四個 APT 時使用「Lazarus Group」一詞。\n\n報告的英文寫法不一，有時作 Research Institute，有時作 Research Center。722 聯絡所過去對該所具有行政管轄權。',
        en: 'The most elite unit under the Third Bureau and possibly the RGB\'s largest by headcount. It runs at least four mostly profit-driven APTs: Temp.Hermit, Citrine Sleet, TraderTraitor and CryptoCore. The report reserves the label "Lazarus Group" for these four alone.\n\nThe report spells the name two ways, sometimes "Research Institute" and sometimes "Research Center". The 722 Liaison Office once held administrative authority over it.'
      },
      sources: [M('pp. 15–16')],
      timeline: [
        { date: '2016', zh: '2016–2017 年偵察總局另組的加密貨幣竊盜團隊（TraderTraitor、CryptoCore）編入本所。', en: 'The cryptocurrency-theft teams the RGB stood up in 2016–2017 (TraderTraitor, CryptoCore) sit within this center.', sources: [M('p. 15')], confidence: 'confirmed' }
      ],
      related: ['temp-hermit', 'citrine-sleet', 'tradertraitor', 'cryptocore', 'chosun-expo', 'liaison-722', 'moonstone-sleet'],
      notesRef: 's1 §2.2 pp.15–16'
    },

    'liaison-722': {
      names: { zh: '722 聯絡所', en: '722 Liaison Office', ko: '722연락소' },
      category: 'organ',
      descriptions: {
        zh: '向第 3 局報告的網路單位，同時從事 IT 接案與駭客行動，是「IT 工作者也是駭客」最早的組織層級例證。報告列出與該單位相關的北韓網段。\n\n722 聯絡所過去對 110 研究所有行政管轄權，也與 110 研究所的掩護公司 Chosun Expo Joint Venture 有關。',
        en: 'A cyber unit reporting to the Third Bureau that mixes freelance IT work with hacking. It is the earliest organisation-level example of IT workers doubling as hackers. The report lists DPRK address space linked to the unit.\n\nIt formerly held administrative authority over the 110 Research Center and is linked to that center\'s front company, Chosun Expo Joint Venture.'
      },
      sources: [M('pp. 16–17'), 'other-trendmicro-2017'],
      related: ['rc-110', 'chosun-expo', 'third-bureau'],
      notesRef: 's1 §2.2 pp.16–17'
    },

    'rc-63': {
      names: { zh: '63 研究所', en: '63 Research Center', ko: '63연구소' },
      aliases: ['63 Researcher Center'],
      category: 'organ',
      descriptions: {
        zh: '以間諜為主的網路單位，至少有 3 個相關 APT：Kimsuky、TA408 與 Konni。其中 Konni 近年亦兼營牟利行動。\n\n63 研究所的隸屬關係前後矛盾。2025 年的多邊制裁監督報告一處指出，該所原屬 414 聯絡所，2015 年改為偵察總局直屬。同一份報告另一處則仍將其列於第 3 局之下。部分資料將名稱拼成「63 Researcher Center」。',
        en: 'An espionage-focused unit tied to at least three APTs: Kimsuky, TA408 and Konni. Konni has added profit-driven operations in recent years.\n\nIts placement is contradictory. In one place the 2025 multilateral sanctions-monitoring report says it belonged to the 414 Liaison Office until 2015 and then came directly under the RGB. Another passage of the same report still places it under the Third Bureau. Some material misspells it as "63 Researcher Center".'
      },
      sources: [M('p. 14'), M('p. 16')],
      timeline: [
        { date: '2015', zh: '從 414 聯絡所移出，改為偵察總局直屬。這是該報告其中一處的說法，同一份報告另一處仍將其列於第 3 局之下。', en: 'Moved out of the 414 Liaison Office to report directly to the RGB. That is what one passage of the report says. Another passage still places it under the Third Bureau.', sources: [M('p. 16')], confidence: 'disputed' }
      ],
      related: ['kimsuky', 'ta408', 'konni', 'liaison-414', 'third-bureau'],
      notesRef: 's1 §2.2 p.16'
    },

    'office-970': {
      names: { zh: '970 所', en: 'Office 970', ko: '970소' },
      category: 'organ',
      descriptions: {
        zh: '第 3 局下的單位，Andariel 的所屬單位。1718 委員會專家小組先前已指出 Andariel 與 970 所的關聯。',
        en: 'A Third Bureau unit and the parent of Andariel. The 1718 Committee Panel of Experts had earlier pointed to the link between Andariel and Office 970.'
      },
      sources: [M('p. 16')],
      related: ['andariel', 'third-bureau'],
      notesRef: 's1 §2.2 p.16'
    },

    'liaison-414': {
      names: { zh: '414 聯絡所', en: '414 Liaison Office', ko: '414연락소' },
      category: 'organ',
      descriptions: {
        zh: '隸屬第 3 局的單位，過去有獨立的網路任務，鎖定南韓總統府、統一部等政府機關，從事一系列情報蒐集行動。63 研究所在 2015 年以前隸屬於 414 聯絡所。',
        en: 'A unit under the Third Bureau that historically ran its own cyber mission against South Korean government targets such as the presidential office and the Ministry of Unification, conducting a string of intelligence-collection operations. The 63 Research Center belonged to it until 2015.'
      },
      sources: [M('pp. 16–17')],
      timeline: [
        { date: '2015', zh: '據 2025 年多邊制裁監督報告其中一處的說法，63 研究所這年移出，改為偵察總局直屬。', en: 'According to one passage of the 2025 multilateral sanctions-monitoring report, the 63 Research Center is moved out this year to report directly to the RGB.', sources: [M('p. 16')], confidence: 'disputed' }
      ],
      related: ['rc-63', 'third-bureau'],
      notesRef: 's1 §2.2 pp.16–17'
    },

    'chosun-expo': {
      names: { zh: '朝鮮博覽會合資公司', en: 'Chosun Expo Joint Venture Corporation', ko: '조선엑스포합영회사' },
      short: { zh: '朝鮮博覽會', en: 'Chosun Expo' },
      aliases: ['Korea Expo Joint Venture', 'Korea Expo Joint Venture Corporation', 'Chosun Expo'],
      category: 'front',
      descriptions: {
        zh: '偵察總局的掩護公司，與 110 研究所、722 聯絡所相關，以惡意網路活動為偵察總局創收。美國檢方指控，與該公司有關的北韓駭客在 2014-11 入侵 Sony Pictures，並涉及 2017-05 的 WannaCry。\n\n美國司法部 2018-09-06 起訴 Park Jin Hyok，檢方指控他為該公司工作。公司又稱 Korea Expo Joint Venture Corporation。',
        en: 'An RGB front company tied to the 110 Research Center and the 722 Liaison Office that earns money for the RGB through malicious cyber activity. US prosecutors allege that hackers linked to it breached Sony Pictures in November 2014 and that it is connected to the WannaCry outbreak of May 2017.\n\nThe US Department of Justice charged Park Jin Hyok on 6 September 2018. Prosecutors allege he worked for this company. It is also called the Korea Expo Joint Venture Corporation.'
      },
      sources: [M('p. 17'), 'doj-2018-park'],
      timeline: [
        { date: '2014-11', zh: '相關駭客以魚叉式釣魚入侵 Sony Pictures Entertainment，竊取並公開機密資料。', en: 'Affiliated hackers breach Sony Pictures Entertainment via spear-phishing, stealing and leaking confidential data.', sources: [M('p. 17')], confidence: 'confirmed' },
        { date: '2017-05', zh: 'WannaCry 勒索軟體感染 150 多國、30 萬台以上電腦。', en: 'WannaCry ransomware infects more than 300,000 computers in over 150 countries.', sources: [M('p. 17')], confidence: 'confirmed' },
        { date: '2018-09-06', zh: '美國司法部起訴 Park Jin Hyok，指控他為本公司工作。', en: 'The US Department of Justice charges Park Jin Hyok, alleging he worked for the company.', sources: ['doj-2018-park', M('p. 17')], confidence: 'confirmed' }
      ],
      related: ['rc-110', 'liaison-722', 'temp-hermit', 'rgb'],
      notesRef: 's1 §2.2 p.17'
    },

    'temp-hermit': {
      names: { zh: 'Temp.Hermit', en: 'Temp.Hermit' },
      aliases: ['UNC577', 'Lazarus Group (report usage)', 'Labyrinth Chollima', 'Diamond Sleet', 'ZINC'],
      category: 'apt',
      descriptions: {
        zh: '110 研究所轄下的 APT，屬於本報告定義的「Lazarus Group」。報告將 2014 年 Sony Pictures 入侵、2016 年孟加拉央行 8,100 萬美元竊案與 2017 年 WannaCry 均歸於該組織。近年轉向供應鏈入侵，包括以新聞網站水坑攻擊搭配認證軟體漏洞，滲透南韓企業。',
        en: 'An APT under the 110 Research Center and part of what the report calls the "Lazarus Group". The report credits it with the 2014 Sony Pictures intrusion, the US$81 million Bangladesh Bank theft in 2016 and WannaCry in 2017. More recently it has turned to supply-chain compromises, including watering-hole attacks on news sites combined with authentication-software flaws to break into South Korean companies.'
      },
      sources: [M('p. 15'), M('p. 17')],
      timeline: [
        { date: '2014-11', zh: 'Sony Pictures 入侵。', en: 'Sony Pictures intrusion.', sources: [M('p. 15')], confidence: 'confirmed' },
        { date: '2016-02', zh: '自孟加拉中央銀行竊取 8,100 萬美元。', en: 'Steals US$81 million from Bangladesh Bank.', sources: [M('p. 15')], confidence: 'confirmed' },
        { date: '2017-05', zh: 'WannaCry 勒索軟體爆發。', en: 'WannaCry ransomware outbreak.', sources: [M('p. 15'), M('p. 17')], confidence: 'confirmed' }
      ],
      related: ['rc-110', 'chosun-expo'],
      notesRef: 's1 §2.2 p.15; s5 §1.1'
    },

    'citrine-sleet': {
      names: { zh: 'Citrine Sleet', en: 'Citrine Sleet' },
      aliases: ['AppleJeus', 'Gleaming Pisces', 'UNC4736'],
      category: 'apt',
      descriptions: {
        zh: '110 研究所轄下以竊取加密貨幣為主的 APT。惡意程式中寫死「Jeus」字樣。典型手法是誘使受害者下載假的加密貨幣交易程式，例如 Celas Trade Pro。',
        en: 'A cryptocurrency-focused APT under the 110 Research Center. Its malware hard-codes the string "Jeus", and its signature technique is luring victims into installing fake crypto-trading apps such as Celas Trade Pro.'
      },
      sources: [M('p. 15')],
      related: ['rc-110'],
      notesRef: 's1 §2.2 p.15'
    },

    'tradertraitor': {
      names: { zh: 'TraderTraitor', en: 'TraderTraitor' },
      aliases: ['Jade Sleet', 'UNC4899', 'Slow Pisces', 'Pressure Chollima', 'APT38 / Bluenoroff (partial, legacy)'],
      category: 'apt',
      descriptions: {
        zh: '110 研究所轄下的加密貨幣竊盜 APT，是偵察總局在 2016–2017 年另組的專責團隊之一。過去外界統稱的 APT38／Bluenoroff，報告認為實為 TraderTraitor 與 CryptoCore 兩個 APT。',
        en: 'A cryptocurrency-theft APT under the 110 Research Center and one of the dedicated teams the RGB created in 2016–2017. The report treats the activity once lumped together as APT38 or Bluenoroff as really two APTs: TraderTraitor and CryptoCore.'
      },
      sources: [M('p. 15')],
      timeline: [
        { date: '2016', zh: '2016–2017 年間成立，專責竊取加密貨幣。', en: 'Formed during 2016–2017 as a dedicated cryptocurrency-theft team.', sources: [M('p. 15')], confidence: 'confirmed' }
      ],
      related: ['rc-110', 'cryptocore'],
      notesRef: 's1 §2.2 p.15'
    },

    'cryptocore': {
      names: { zh: 'CryptoCore', en: 'CryptoCore' },
      aliases: ['Sapphire Sleet', 'Alluring Pisces', 'Dangerous Password', 'CryptoMimic', 'Leery Turtle', 'APT38 / Bluenoroff (partial, legacy)'],
      category: 'apt',
      descriptions: {
        zh: '110 研究所轄下的加密貨幣竊盜 APT，與 TraderTraitor 同為 2016–2017 年成立的專責團隊，兩者合起來即為過去所稱的 APT38／Bluenoroff。',
        en: 'A cryptocurrency-theft APT under the 110 Research Center. Like TraderTraitor it dates from the dedicated teams formed in 2016–2017, and together the two make up what used to be called APT38 or Bluenoroff.'
      },
      sources: [M('p. 15')],
      timeline: [
        { date: '2016', zh: '2016–2017 年間成立，專責竊取加密貨幣。', en: 'Formed during 2016–2017 as a dedicated cryptocurrency-theft team.', sources: [M('p. 15')], confidence: 'confirmed' }
      ],
      related: ['rc-110', 'tradertraitor'],
      notesRef: 's1 §2.2 p.15'
    },

    'kimsuky': {
      names: { zh: 'Kimsuky', en: 'Kimsuky' },
      aliases: ['APT43', 'Emerald Sleet', 'Velvet Chollima', 'THALLIUM'],
      category: 'apt',
      descriptions: {
        zh: '63 研究所轄下以間諜為主的 APT，用魚叉式釣魚蒐集地緣政治與外交政策情報，目標多為南韓與美國官員、記者與外交政策研究者。近年也竄改南韓產業公會網站提供的安全軟體，並應徵遠端職缺。',
        en: 'An espionage APT under the 63 Research Center that uses spear-phishing to gather geopolitical and foreign-policy intelligence, mostly from South Korean and US officials, journalists and policy researchers. Recently it has also tampered with security software distributed by a South Korean trade association and applied for remote jobs.'
      },
      sources: [M('p. 16')],
      related: ['rc-63', 'ta408', 'konni'],
      notesRef: 's1 §2.2 p.16; s5 §1.2'
    },

    'ta408': {
      names: { zh: 'TA408', en: 'TA408' },
      aliases: ['Cerium'],
      category: 'apt',
      descriptions: {
        zh: '63 研究所轄下的 APT，約 2019 年起以客製惡意程式攻擊全球航太、國防、工程與製藥業，以及美國與南韓軍方。\n\n部分資料將該單位寫成 TA406，但 TA406 是 Konni 的別名。2025 年多邊制裁監督報告正文記為 TA408，又稱 Cerium。',
        en: 'An APT under the 63 Research Center that since around 2019 has used custom malware against aerospace, defence, engineering and pharmaceutical firms worldwide, as well as the US and South Korean militaries.\n\nSome material prints this unit as TA406, but TA406 is an alias of Konni. The text of the 2025 multilateral sanctions-monitoring report names TA408, also known as Cerium.'
      },
      sources: [M('p. 16')],
      timeline: [
        { date: '2019', zh: '約此時起鎖定航太、國防、工程、製藥與美韓軍方。', en: 'Begins targeting aerospace, defence, engineering, pharma and US/ROK military around this time.', sources: [M('p. 16')], confidence: 'confirmed' }
      ],
      related: ['rc-63', 'konni', 'kimsuky'],
      notesRef: 's1 §2.2 p.16'
    },

    'konni': {
      names: { zh: 'Konni', en: 'Konni' },
      aliases: ['TA406'],
      category: 'apt',
      descriptions: {
        zh: '63 研究所轄下的 APT，至少從 2012 年起鎖定俄羅斯政府官員與俄國外交政策相關目標，近五年內亦開始兼營牟利行動。',
        en: 'An APT under the 63 Research Center that has gone after Russian government officials and Russian foreign-policy targets since at least 2012, and has added profit-driven operations within the past five years.'
      },
      sources: [M('p. 16')],
      timeline: [
        { date: '2012', zh: '至少自此開始鎖定俄羅斯官員。', en: 'Targeting of Russian officials dates back at least to this year.', sources: [M('p. 16')], confidence: 'confirmed' }
      ],
      related: ['rc-63', 'ta408'],
      notesRef: 's1 §2.2 p.16'
    },

    'andariel': {
      names: { zh: 'Andariel', en: 'Andariel' },
      aliases: ['Onyx Sleet', 'Silent Chollima', 'APT45', 'PLUTONIUM', 'Jumpy Pisces'],
      category: 'apt',
      descriptions: {
        zh: '970 所轄下的 APT。2025 年的多邊制裁監督報告將 2013 年癱瘓南韓廣播與銀行網路的 DarkSeoul 攻擊歸於 Andariel，但南韓政府與 HP 當年歸因於 110 研究所／Lazarus。\n\n2021–2022 年，Andariel 以 Maui 勒索軟體攻擊美國醫院與醫療機構，即 Rim Jong Hyok 一案。此外持續鎖定國防、航太、核能與工程單位，竊取機密技術以推進核武與飛彈計畫。',
        en: 'The APT under Office 970. The 2025 multilateral sanctions-monitoring report attributes to it the 2013 DarkSeoul attacks that crippled South Korean broadcasters and banks, though Seoul and HP attributed them to Lab 110/Lazarus at the time.\n\nIn 2021–2022 it hit US hospitals with Maui ransomware, the case in which Rim Jong Hyok was charged. It also keeps stealing defence, aerospace, nuclear and engineering secrets to advance the nuclear and missile programmes.'
      },
      sources: [M('p. 16'), M('p. 11'), 'doj-2024-rim'],
      timeline: [
        { date: '2013-03', zh: 'DarkSeoul 攻擊癱瘓南韓廣播媒體與銀行網路。歸因有爭議：2025 年的報告歸於 Andariel，南韓政府與 HP 當年歸於 110 研究所／Lazarus。', en: 'DarkSeoul attacks paralyse South Korean broadcasters and bank networks. Attribution is disputed: the 2025 report credits Andariel, while Seoul and HP attributed them to Lab 110/Lazarus at the time.', sources: [M('p. 16'), { id: 'hp-2014-profiling-an-enigma', loc: 'p.50' }], confidence: 'disputed' },
        { date: '2021', zh: '2021–2022 年以 Maui 勒索軟體勒索 5 家美國醫院與醫療機構。', en: 'Maui ransomware used against five US hospitals and healthcare providers during 2021–2022.', sources: [M('p. 11'), 'doj-2024-rim'], confidence: 'confirmed' },
        { date: '2024-07-25', zh: '美國司法部起訴與 Andariel 有關的 Rim Jong Hyok。', en: 'The US Department of Justice indicts Rim Jong Hyok, linked to Andariel.', sources: ['doj-2024-rim', M('p. 11')], confidence: 'confirmed' }
      ],
      related: ['office-970'],
      notesRef: 's1 §2.2 p.16; s5 §2.3'
    },

    'moonstone-sleet': {
      names: { zh: 'Moonstone Sleet', en: 'Moonstone Sleet' },
      aliases: ['Storm-1789'],
      category: 'mixed',
      descriptions: {
        zh: '與北韓有關的群組，部署勒索軟體、從事間諜行動，有時與北韓 IT 工作者合作牟利。2024 年初成立假公司 C.C. Waterfall 推廣惡意遊戲 DeTankWar，同一網域也出現在一名 IT 工作者管理人的專案中。',
        en: 'A DPRK-linked group that deploys ransomware, conducts espionage and sometimes teams up with North Korean IT workers for revenue. In early 2024 it set up the fake company C.C. Waterfall to push a malicious game, DeTankWar, whose domain also turned up in a project run by an IT-worker manager.'
      },
      sources: [M('p. 23'), 'other-microsoft-2024-moonstone'],
      timeline: [
        { date: '2024-01', zh: '2024 年初以假公司 C.C. Waterfall 推廣 DeTankWar 惡意遊戲。', en: 'In early 2024, promotes the malicious DeTankWar game through the fake firm C.C. Waterfall.', sources: [M('p. 23')], confidence: 'confirmed' },
        { date: '2024-05-28', zh: 'Microsoft 公開命名 Moonstone Sleet。', en: 'Microsoft publicly names Moonstone Sleet.', sources: ['other-microsoft-2024-moonstone'], confidence: 'reported' }
      ],
      related: ['rc-110', 'chinyong'],
      notesRef: 's1 §2.9 p.23'
    },

    /* ───────────── 國務委員會體系 ───────────── */

    'mss': {
      names: { zh: '國家保衛省', en: 'Ministry of State Security' },
      aliases: ['MSS'],
      category: 'organ',
      descriptions: {
        zh: '國務委員會下的機關，透過駭客、魚叉式釣魚等手段監控並鎖定北韓外交官、貿易公司人員、海外北韓人與在南韓的脫北者。轄下有 Scarcruft（APT37），以及在北韓境內從事遠端 IT 工作與網路行動的團隊。\n\n2023 年，國家保衛省接收了前平壤資訊技術局駐寮國的人員，以擴大 IT 工作。截至 2023 年，至少一個疑似所屬單位在平壤普通江區柳京飯店附近設有辦公室，可能即位於飯店內。國家保衛省本身未列名，但將 IT 工作者派駐海外違反 UNSCR 2397。',
        en: 'A ministry under the State Affairs Commission that uses hacking and spear-phishing to watch and target North Korean diplomats, trading-company staff, North Koreans abroad and defectors in South Korea. It controls Scarcruft (APT37) and in-country teams doing remote IT work and malicious cyber activity.\n\nIn 2023 it absorbed former Pyongyang Information Technology Bureau staff based in Laos to expand its IT work. By 2023 at least one suspected MSS unit had an office near the Ryugyong Hotel in Pothonggang district, possibly inside it. The ministry itself is not designated, but sending its IT workers abroad violates UNSCR 2397.'
      },
      sources: [M('pp. 18–19'), M('p. 12')],
      timeline: [
        { date: '2023', zh: '前 PITB 駐寮國人員移轉至國家保衛省。', en: 'Former PITB personnel in Laos are transferred to the MSS.', sources: [M('p. 18')], confidence: 'confirmed' },
        { date: '2023-08', zh: '衛星影像顯示其設施在 2023-08～2024-01 活動較頻繁。', en: 'Satellite imagery shows heightened activity at an MSS facility from 2023-08 to 2024-01.', sources: [M('p. 19')], confidence: 'confirmed' }
      ],
      related: ['apt37', 'pitb', 'sac'],
      notesRef: 's1 §2.3 pp.18–19'
    },

    'apt37': {
      names: { zh: 'APT37', en: 'APT37' },
      aliases: ['Scarcruft', 'ScarCruft', 'InkySquid', 'Reaper', 'Ricochet Chollima', 'TA-RedAnt'],
      category: 'apt',
      descriptions: {
        zh: '國家保衛省轄下的 APT，報告寫作 Scarcruft。長期以間諜行動鎖定脫北者社群、人權組織與南韓政府，曾入侵廣告公司伺服器，並利用 IE 零時差漏洞鎖定國安官員與北韓相關 NGO。',
        en: 'The Ministry of State Security\'s APT, which the report calls Scarcruft. It has long spied on defector communities, human-rights groups and the South Korean government, including a campaign that hijacked an advertising company\'s servers and used an Internet Explorer zero-day against security officials and North Korea-focused NGOs.'
      },
      sources: [M('p. 18')],
      related: ['mss'],
      notesRef: 's1 §2.3 p.18; s5 §3'
    },

    'mnd': {
      names: { zh: '國防省', en: 'Ministry of National Defence' },
      aliases: ['MND', 'Ministry of National Defense',"Ministry of the People's Armed Forces (MPAF, former name)", '人民武力省（舊稱）', 'KPe.054'],
      category: 'organ',
      descriptions: {
        zh: '國務委員會下的機關，負責朝鮮人民軍的一般行政與後勤。參與國指認其底下有多個 IT 工作者組織，團隊在北韓境內，也派往坦尚尼亞、俄羅斯、寮國、中國等地：53 局以掩護公司經營 IT 團隊，61 局控制 Chinyong。\n\n2017-12-22 由 UNSCR 2397 列名，當時名稱為人民武力省。',
        en: 'A ministry under the State Affairs Commission responsible for the KPA\'s general administration and logistics. Participating States identify several IT-worker organisations beneath it, working inside North Korea and in Tanzania, Russia, Laos and China: Bureau 53 runs IT teams through front companies, and Bureau 61 controls Chinyong.\n\nIt was designated on 22 December 2017 by UNSCR 2397, when it was still called the Ministry of the People\'s Armed Forces.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.054', date: '2017-12-22', basis: 'UNSCR 2397' }],
      sources: [M('p. 22'), M('p. 12'), 'unsc-sc13141', 'unsc-res-2397'],
      timeline: [
        { date: '2017-12-22', zh: '以「人民武力省」名義由 UNSCR 2397 列名（KPe.054）。', en: 'Designated by UNSCR 2397 as the Ministry of the People\'s Armed Forces (KPe.054).', sources: ['unsc-sc13141', M('p. 12')], confidence: 'confirmed' }
      ],
      related: ['bureau-53', 'bureau-61', 'sac'],
      notesRef: 's1 §2.8 p.22'
    },

    'bureau-53': {
      names: { zh: '53 局', en: 'Bureau 53', ko: '53국' },
      aliases: ['Department 53', 'External Economic Technical General Bureau', '對外經濟技術總局'],
      category: 'organ',
      descriptions: {
        zh: '國防省下的武器交易實體，販售先進傳統武器與軍規通訊設備，也以 IT、軟體開發等各行業的掩護公司創收，並以「國防省對外經濟技術總局」名義運作。已公開的掩護公司有 Osong Shipping、Chonsurim Trading、Liaoning China Trade Industry，參與國另指認 Junggongchon Trading。',
        en: 'The Ministry of National Defence\'s arms-trading arm, selling advanced conventional weapons and military-grade communications gear. It also earns money through front companies in IT, software development and other sectors, and operates as the MND\'s External Economic Technical General Bureau. Publicly known fronts include Osong Shipping, Chonsurim Trading and Liaoning China Trade Industry, and a Participating State adds Junggongchon Trading.'
      },
      sources: [M('p. 22'), 'ofac-2025-01-16'],
      timeline: [
        { date: '2025-01-16', zh: 'OFAC 依 E.O. 13722 對 53 局、Chonsurim 與其寮國派遣團負責人實施美國單邊制裁。', en: 'OFAC imposes US unilateral sanctions on Bureau 53, Chonsurim and the head of its Laos delegation under E.O. 13722.', sources: ['ofac-2025-01-16'], confidence: 'confirmed' }
      ],
      related: ['mnd', 'osong-shipping', 'chonsurim', 'junggongchon', 'liaoning-cti', 'kktc'],
      notesRef: 's1 §2.8 p.22; s4-1 pp.64–65'
    },

    'osong-shipping': {
      names: { zh: 'Osong 船運公司', en: 'Osong Shipping Company', ko: '오성선박회사' },
      category: 'it',
      descriptions: {
        zh: '53 局已公開的掩護公司之一，被列為其創收用的企業門面。',
        en: 'One of Bureau 53\'s publicly identified front companies, used as a corporate face for its revenue generation.'
      },
      sources: [M('p. 22')],
      related: ['bureau-53'],
      notesRef: 's1 §2.8 p.22'
    },

    'chonsurim': {
      names: { zh: 'Chonsurim 貿易公司', en: 'Chonsurim Trading Company', ko: '천수림무역회사' },
      aliases: ['Chonsurim Trading Corporation'],
      category: 'it',
      descriptions: {
        zh: '53 局的掩護公司。至少從 2021 年起，指揮寮國永珍一個至少 8 人的 IT 工作者派遣團，以偽造證件為各國企業從事區塊鏈與一般軟體開發。曾有成員在美國 NFT 新創公司擔任主管，再將工作轉包給其他北韓人。',
        en: 'A Bureau 53 front company. Since at least 2021 it has directed an IT-worker delegation of at least eight people in Vientiane, Laos, using forged documents to do blockchain and general software work for companies worldwide. One member rose to a management role at a US NFT start-up and subcontracted work to other North Koreans.'
      },
      sources: [M('p. 22'), M('pp. 64–65'), 'ofac-2025-01-16'],
      timeline: [
        { date: '2021', zh: '至少自此指揮寮國的 IT 工作者。', en: 'Directing IT workers in Laos since at least this year.', sources: [M('pp. 64–65')], confidence: 'confirmed' },
        { date: '2025-01-16', zh: '遭 OFAC 實施美國單邊制裁。', en: 'OFAC imposes US unilateral sanctions.', sources: ['ofac-2025-01-16'], confidence: 'confirmed' }
      ],
      related: ['bureau-53'],
      notesRef: 's1 §2.8 p.22; s4-1 pp.64–65'
    },

    'junggongchon': {
      names: { zh: 'Junggongchon 貿易公司', en: 'Junggongchon Trading Corporation', ko: '중공천무역회사' },
      aliases: ['Junggongchon Trading Company'],
      category: 'it',
      descriptions: {
        zh: '參與國指認的 53 局掩護公司，其 IT 團隊派駐坦尚尼亞，可能還有其他非洲國家。',
        en: 'A Bureau 53 front identified by a Participating State. Its IT team works in Tanzania and possibly other African countries.'
      },
      sources: [M('p. 22')],
      related: ['bureau-53'],
      notesRef: 's1 §2.8 p.22'
    },

    'liaoning-cti': {
      names: { zh: '遼寧中國貿易工業公司', en: 'Liaoning China Trade Industry Company' },
      aliases: ['Liaoning China Trade Industry Co.'],
      category: 'it',
      descriptions: {
        zh: '設在中國的公司。美國財政部指出，該公司向 53 局運送電腦與網路設備，並於 2025 年 1 月將其列入制裁。',
        en: 'A China-based company. US Treasury says it shipped computers and network equipment to Bureau 53, and sanctioned it in January 2025.'
      },
      sources: [M('p. 22')],
      related: ['bureau-53'],
      notesRef: 's1 §2.8 p.22'
    },

    'bureau-61': {
      names: { zh: '61 局', en: 'Bureau 61', ko: '61국' },
      aliases: ['Department 61'],
      category: 'organ',
      descriptions: {
        zh: '國防省下的單位，控制 Chinyong 資訊技術合作公司。至少從 2021 年起，經營 Chinyong 在海參崴、永珍與瀋陽的派遣團。',
        en: 'A Ministry of National Defence bureau that controls the Chinyong Information Technology Cooperation Company, running Chinyong\'s delegations in Vladivostok, Vientiane and Shenyang since at least 2021.'
      },
      sources: [M('p. 22')],
      timeline: [
        { date: '2021', zh: '至少自此經營 Chinyong 的海外派遣團。', en: 'Running Chinyong\'s overseas delegations since at least this year.', sources: [M('p. 22')], confidence: 'confirmed' }
      ],
      related: ['mnd', 'chinyong'],
      notesRef: 's1 §2.8 p.22'
    },

    'chinyong': {
      names: { zh: 'Chinyong 資訊技術合作公司', en: 'Chinyong Information Technology Cooperation Company' },
      short: { zh: 'Chinyong', en: 'Chinyong' },
      aliases: ['Chinyong IT Cooperation Company', 'Chinyong Information Technology Development Cooperation Company', 'Jinyong IT Cooperation Company'],
      category: 'it',
      descriptions: {
        zh: '由國防省 61 局控制的 IT 工作者公司，旗下派遣團以不同名義運作：海參崴的 Alias LLC、永珍的 Pioneer Bencont Star Real Estate，以及瀋陽的 Shenyang GeumpungRi。海參崴與永珍兩團原本在阿聯杜拜。2023 年底從寮國移至海參崴的 Umnal 亦屬其下。\n\n報告對全名有三種寫法，上方名稱採用報告逐一介紹各單位時的寫法。',
        en: 'An IT-worker company controlled by MND Bureau 61. Its delegations operate under different names: Alias LLC in Vladivostok, Pioneer Bencont Star Real Estate in Vientiane and Shenyang GeumpungRi in Shenyang. The Vladivostok and Vientiane teams originally worked out of Dubai. Umnal, which moved from Laos to Vladivostok in late 2023, also belongs to it.\n\nThe report spells the full name three different ways. The name above follows the spelling in the report\'s unit-by-unit overview.'
      },
      sources: [M('pp. 22–23'), M('p. 64'), 'ofac-2024-03-27'],
      timeline: [
        { date: '2021', zh: '61 局至少自此經營其派遣團，這些團隊原在杜拜。', en: 'Bureau 61 has run its delegations, originally based in Dubai, since at least this year.', sources: [M('p. 22')], confidence: 'confirmed' },
        { date: '2024-03-27', zh: '美國財政部公告（jy2215）點名 Chinyong。', en: 'Named in a US Treasury action (jy2215).', sources: ['ofac-2024-03-27'], confidence: 'confirmed' }
      ],
      related: ['bureau-61', 'alias-llc', 'shenyang-geumpungri', 'pioneer-bencont', 'umnal'],
      notesRef: 's1 §2.8 p.22; s4-1 p.64'
    },

    'alias-llc': {
      names: { zh: 'Alias 有限責任公司', en: 'Alias LLC' },
      aliases: ['Alis LLC'],
      category: 'it',
      descriptions: {
        zh: 'Chinyong 在俄羅斯海參崴派遣團的掩護公司，又寫作 Alis LLC。該團隊原本在杜拜，與 2023 年底遷來的 Umnal 有合資關係。',
        en: 'The front name of Chinyong\'s delegation in Vladivostok, Russia, also spelled Alis LLC. The team originally worked from Dubai and now has a joint venture with Umnal, which arrived in late 2023.'
      },
      sources: [M('p. 22'), M('p. 64')],
      related: ['chinyong', 'umnal'],
      notesRef: 's1 §2.8 p.22; s4-1 p.64'
    },

    'shenyang-geumpungri': {
      names: { zh: '瀋陽 Geumpung Ri 網路技術有限公司', en: 'Shenyang GeumpungRi Network Technology Co., Ltd.', ko: '선양금풍리네트워크과학기술유한공사' },
      short: { zh: '瀋陽 Geumpung Ri', en: 'Shenyang GeumpungRi' },
      aliases: ['Shenyang Geumpung Ri Network Technology Company Limited'],
      category: 'it',
      descriptions: {
        zh: 'Chinyong 在中國瀋陽的派遣團，2024 年參與國向中國通報的四個 IT 派遣團之一，中國未表示採取行動。2025-08-27 遭 OFAC 單邊制裁，被描述為 2021 年以來為 Chinyong 等單位賺得逾 100 萬美元。',
        en: 'Chinyong\'s delegation in Shenyang, China, and one of four IT delegations a Participating State reported to China in 2024. China indicated no action. OFAC sanctioned it on 27 August 2025, saying it had earned more than US$1 million for Chinyong and others since 2021.'
      },
      sources: [M('p. 22'), M('p. 56'), 'ofac-2025-08-27'],
      timeline: [
        { date: '2024', zh: '參與國向中國通報其運作。', en: 'A Participating State reports its operations to China.', sources: [M('p. 56')], confidence: 'confirmed' },
        { date: '2025-08-27', zh: 'OFAC 依 E.O. 13687 實施美國單邊制裁。', en: 'OFAC imposes US unilateral sanctions under E.O. 13687.', sources: ['ofac-2025-08-27'], confidence: 'confirmed' }
      ],
      related: ['chinyong'],
      notesRef: 's1 §2.8 p.22; s4-1 p.56'
    },

    'pioneer-bencont': {
      names: { zh: 'Pioneer Bencont Star 房地產', en: 'Pioneer Bencont Star Real Estate' },
      category: 'it',
      descriptions: {
        zh: 'Chinyong 在寮國永珍派遣團的掩護名義，該團原本在杜拜。',
        en: 'The front name used by Chinyong\'s delegation in Vientiane, Laos. The team originally operated from Dubai.'
      },
      sources: [M('p. 22')],
      related: ['chinyong'],
      notesRef: 's1 §2.8 p.22'
    },

    'maei': {
      names: { zh: '原子能工業省', en: 'Ministry of Atomic Energy Industry' },
      aliases: ['MAEI', 'Ministry of Atomic Energy and Industry', 'KPe.027'],
      category: 'organ',
      descriptions: {
        zh: '北韓核武計畫的關鍵機關，管理核武計畫的日常運作與寧邊核子研究中心。專家小組先前已揭露原子能工業省經營 IT 工作者團隊賺取外匯，參與國也指認其轄下的 607 管理所經營 KMCTC。2016 年由 UNSCR 2270 列名。\n\n報告詞彙表寫 Ministry of Atomic Energy Industry，正文寫 Ministry of Atomic Energy and Industry，兩者同指一個實體。',
        en: 'A key body in the nuclear weapons programme, running its day-to-day operations and the Yongbyon Nuclear Research Centre. The Panel of Experts had already exposed its IT-worker teams earning foreign currency, and a Participating State identifies its 607 Management Office as the operator of KMCTC. Designated by UNSCR 2270 in 2016.\n\nThe report\'s glossary says "Ministry of Atomic Energy Industry" while the body says "Ministry of Atomic Energy and Industry". Both refer to the same entity.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.027', date: '2016-03-02', basis: 'UNSCR 2270' }],
      sources: [M('p. 20'), M('p. 12'), 'unsc-res-2270'],
      timeline: [
        { date: '2016-03-02', zh: '由 UNSCR 2270 列名（KPe.027）。', en: 'Designated by UNSCR 2270 (KPe.027).', sources: [M('p. 12'), 'unsc-res-2270'], confidence: 'confirmed' }
      ],
      related: ['office-607', 'kmctc', 'sac'],
      notesRef: 's1 §2.5 p.20'
    },

    'office-607': {
      names: { zh: '607 管理所', en: '607 Management Office' },
      category: 'organ',
      descriptions: {
        zh: '原子能工業省轄下的單位，某參與國指認其為朝鮮萬景台電腦技術公司（KMCTC）的經營單位。',
        en: 'A unit of the Ministry of Atomic Energy Industry that a Participating State identifies as the operator of the Korea Mangyongdae Computer Technology Corporation (KMCTC).'
      },
      sources: [M('p. 20')],
      related: ['maei', 'kmctc'],
      notesRef: 's1 §2.5 p.20'
    },

    'kmctc': {
      names: { zh: '朝鮮萬景台電腦技術公司', en: 'Korea Mangyongdae Computer Technology Corporation', ko: '조선만경대컴퓨터기술회사' },
      short: { zh: 'KMCTC', en: 'KMCTC' },
      aliases: ['KMCTC'],
      category: 'it',
      descriptions: {
        zh: '607 管理所經營的 IT 工作者公司，主要在中國瀋陽、丹東，現任總裁是北韓官員 U Yong Su。以中國人擔任「銀行代理人」收款，並持大量多國化名與平台帳號，常同時保有一份以上的工作。2023 年曾以詐騙方式受僱於中國一家地區醫院網路。\n\n報告發布後，OFAC 於 2025-11-04 將 KMCTC 與 U Yong Su 列入美國單邊制裁名單。',
        en: 'An IT-worker company run by the 607 Management Office, based mainly in Shenyang and Dandong, China, and headed by DPRK official U Yong Su. It routes pay through Chinese "banking proxies", holds large numbers of foreign aliases and platform accounts, and its workers often hold more than one job at once. In 2023 its staff were fraudulently hired by a regional hospital network in China.\n\nAfter the report came out, OFAC placed KMCTC and U Yong Su under US unilateral sanctions on 4 November 2025.'
      },
      sources: [M('p. 20'), M('pp. 56–57'), 'ofac-2025-11-04'],
      timeline: [
        { date: '2023-10', zh: '2023-10～11 以詐騙手法受僱於中國一家地區醫院網路。', en: 'In October–November 2023, fraudulently hired by a regional hospital network in China.', sources: [M('pp. 56–57')], confidence: 'confirmed' },
        { date: '2024', zh: '參與國向中國通報其運作。', en: 'A Participating State reports its operations to China.', sources: [M('p. 56')], confidence: 'confirmed' },
        { date: '2025-11-04', zh: 'OFAC 依 E.O. 13810 對 KMCTC 與總裁 U Yong Su 實施美國單邊制裁。', en: 'OFAC imposes US unilateral sanctions on KMCTC and its president U Yong Su under E.O. 13810.', sources: ['ofac-2025-11-04'], confidence: 'confirmed' }
      ],
      related: ['office-607', 'maei'],
      notesRef: 's1 §2.5 p.20; s4-1 pp.56–57'
    },

    'mps': {
      names: { zh: '人民保安省', en: 'Ministry of Public Security' },
      aliases: ['MPS', 'Ministry of Social Security', '社會安全省'],
      category: 'organ',
      descriptions: {
        zh: '國務委員會下的機關，2020 年改名社會安全省，報告仍沿用改名前的「人民保安省」。報告未描述該機關本身，僅提及其經營 Amnokgang 技術開發公司。人民保安省本身未列名，但將 IT 工作者派駐海外違反 UNSCR 2397。',
        en: 'A ministry under the State Affairs Commission, renamed the Ministry of Social Security in 2020. The report still uses the pre-2020 name, Ministry of Public Security. The report does not describe the ministry itself beyond noting that it runs the Amnokgang Technology Development Corporation. It is not designated, but sending its IT workers abroad violates UNSCR 2397.'
      },
      sources: [M('p. 20'), M('p. 12')],
      related: ['amnokgang', 'sac'],
      notesRef: 's1 §2.4 p.20'
    },

    'amnokgang': {
      names: { zh: 'Amnokgang 技術開發公司', en: 'Amnokgang Technology Development Corporation', ko: '압록강기술개발회사' },
      short: { zh: 'Amnokgang', en: 'Amnokgang' },
      aliases: ['Yalu River Technology Development Company', 'Amnokgang Technology Corporation'],
      category: 'it',
      descriptions: {
        zh: '人民保安省經營的公司，南韓與專家小組先前已指認。經營 IT 工作者團隊，並透過海外網路取得並轉售商用與軍用技術。在俄羅斯的團隊 2023 年中～2025 年中經一名越南協助者將逾 200 萬美元法定貨幣換成加密貨幣。',
        en: 'A Ministry of Public Security company previously identified by South Korea and the Panel of Experts. It runs IT-worker teams and uses overseas networks to acquire and resell commercial and military technology. Its Russia-based team converted more than US$2 million in fiat into cryptocurrency through a Vietnamese facilitator between mid-2023 and mid-2025.'
      },
      sources: [M('p. 20'), M('p. 64')],
      related: ['mps'],
      notesRef: 's1 §2.4 p.20; s4-1 p.64'
    },

    /* ───────────── 勞動黨體系 ───────────── */

    'office-39': {
      names: { zh: '39 號室', en: 'Office 39', ko: '당 39호실' },
      aliases: ['Room 39', 'Bureau 39', 'KPe.030'],
      category: 'organ',
      descriptions: {
        zh: '勞動黨內行事隱密的部門，為最高領導階層管理法定貨幣、從事非法經濟活動並創收。參與國發現至少 Kyonghung IT Exchange Company 這個派遣團為 39 號室工作。2016 年由 UNSCR 2270 列名。',
        en: 'A secretive party department that manages hard currency, runs illicit business and raises money for the top leadership. Participating States found at least one IT delegation working for it, the Kyonghung IT Exchange Company. Designated by UNSCR 2270 in 2016.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.030', date: '2016-03-02', basis: 'UNSCR 2270' }],
      sources: [M('p. 21'), M('p. 12'), 'unsc-res-2270'],
      timeline: [
        { date: '2016-03-02', zh: '由 UNSCR 2270 列名（KPe.030）。', en: 'Designated by UNSCR 2270 (KPe.030).', sources: [M('p. 21'), 'unsc-res-2270'], confidence: 'confirmed' }
      ],
      related: ['kyonghung-it', 'kyonghung-trading-bureau', 'kwp-cc'],
      notesRef: 's1 §2.7 p.21; s4-1 pp.57–59'
    },

    'kyonghung-it': {
      names: { zh: 'Kyonghung 資訊技術交流公司', en: 'Kyonghung Information Technology Exchange Company' },
      short: { zh: 'Kyonghung IT', en: 'Kyonghung IT' },
      aliases: ['Kyonghung IT Exchange Company', 'Kyonghung IT'],
      category: 'it',
      descriptions: {
        zh: '39 號室下 Kyonghung Trading Bureau 的子公司，總部在中國丹東，共 15 人，主任隸屬偵察總局。成員住在丹東鳳城一家服裝工廠宿舍，四人一組為客戶開發賭博網站，也轉賣取得的個資、為犯罪組織從事 SEO，並冒用真實中國人身分接案。收入每月匯回母公司。',
        en: 'A subsidiary of the Kyonghung Trading Bureau under Office 39, headquartered in Dandong, China, with 15 staff. Its director belongs to the RGB. The team lives in a garment-factory dormitory in Fengcheng and builds gambling websites in four-person squads. It also resells personal data it gains access to, does SEO for criminal gambling sites and poses as real Chinese individuals to win contracts. Earnings are remitted monthly to the parent bureau.'
      },
      sources: [M('p. 21'), M('pp. 57–59')],
      related: ['office-39', 'kyonghung-trading-bureau', 'rgb'],
      notesRef: 's1 §2.7 p.21; s4-1 pp.57–59'
    },

    'mid': {
      names: { zh: '軍需工業部', en: 'Munitions Industry Department' },
      aliases: ['MID', 'KPe.028'],
      category: 'organ',
      descriptions: {
        zh: '勞動黨中央委員會下的部門，參與彈道飛彈計畫的關鍵環節並監督核武計畫。轄下 313 總局、75 指導局與第二自然科學院外事局均派出 IT 工作者，其中 313 總局擁有的 IT 工作者公司最多。軍需工業部也透過這些管道採購武器計畫零件，2016 年由 UNSCR 2270 列名。\n\n2015 年初朝鮮電腦中心改組，大部分人員併入 313 總局。',
        en: 'A department under the party Central Committee that handles key parts of the ballistic missile programme and oversees the nuclear programme. Its 313 General Bureau, 75 Guidance Bureau and SANS Foreign Affairs Bureau all send out IT workers, and the 313 General Bureau has the most IT-worker companies of any body. The same channels procure parts for weapons programmes. Designated by UNSCR 2270 in 2016.\n\nWhen the Korea Computer Center was reorganised in early 2015, most of its staff went to the 313 General Bureau.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.028', date: '2016-03-02', basis: 'UNSCR 2270' }],
      sources: [M('pp. 20–21'), M('p. 12'), 'unsc-res-2270'],
      timeline: [
        { date: '2015', zh: '朝鮮電腦中心改組，大部分人員併入轄下 313 總局。', en: 'The Korea Computer Center is reorganised, and most staff move to the MID\'s 313 General Bureau.', sources: [M('pp. 20–21')], confidence: 'confirmed' },
        { date: '2016-03-02', zh: '由 UNSCR 2270 列名（KPe.028）。', en: 'Designated by UNSCR 2270 (KPe.028).', sources: [M('p. 20'), 'unsc-res-2270'], confidence: 'confirmed' }
      ],
      related: ['gb-313', 'gb-75', 'sans', 'sans-fab', 'it-worker-unit-mid', 'kwp-cc'],
      notesRef: 's1 §2.6 pp.20–21'
    },

    'gb-313': {
      names: { zh: '313 總局', en: '313 General Bureau', ko: '313총국' },
      category: 'organ',
      descriptions: {
        zh: '軍需工業部轄下單位。2015 年初朝鮮電腦中心（KCC）一分為三時，吸收了其中大部分人員，至今仍擁有最多的 IT 工作者公司。已公開的掩護公司有 Yanbian Silverstar 與 Volasys Silver Star。2025 年的多邊制裁監督報告首次公開 Sinhung Information Technology Trading Corporation 等多家。',
        en: 'A Munitions Industry Department bureau. When the Korea Computer Center (KCC) was split three ways in early 2015, it took in most of the staff, and it still controls more IT-worker companies than any other body. Its previously exposed fronts are Yanbian Silverstar and Volasys Silver Star. The 2025 multilateral sanctions-monitoring report publishes several more for the first time, including Sinhung Information Technology Trading Corporation.'
      },
      sources: [M('p. 21')],
      timeline: [
        { date: '2015', zh: '吸收朝鮮電腦中心大部分人員。', en: 'Absorbs most of the Korea Computer Center\'s staff.', sources: [M('p. 21')], confidence: 'confirmed' }
      ],
      related: ['mid', 'yanbian-silverstar', 'volasys-silverstar', 'sinhung-it', 'state-it-bureau', 'pitb'],
      notesRef: 's1 §2.6 p.21'
    },

    'yanbian-silverstar': {
      names: { zh: '延邊銀星網路', en: 'Yanbian Silverstar Network Technology Co., Ltd.' },
      short: { zh: '延邊銀星', en: 'Yanbian Silverstar' },
      aliases: ['Yanbian Silver Star Network', 'Yanbian Silverstar'],
      category: 'it',
      descriptions: {
        zh: '313 總局已公開的掩護公司，設於中國。美國財政部 2018-09 曾對該公司採取行動。',
        en: 'A previously exposed 313 General Bureau front based in China. The US Treasury acted against it in September 2018.'
      },
      sources: [M('p. 21')],
      related: ['gb-313', 'volasys-silverstar'],
      notesRef: 's1 §2.6 p.21'
    },

    'volasys-silverstar': {
      names: { zh: 'Volasys Silverstar', en: 'Volasys Silver Star' },
      aliases: ['Volasys Silverstar'],
      category: 'it',
      descriptions: {
        zh: '313 總局已公開的掩護公司，與 Yanbian Silverstar 同在 2018-09 被美國財政部點名。',
        en: 'A previously exposed 313 General Bureau front, named by the US Treasury alongside Yanbian Silverstar in September 2018.'
      },
      sources: [M('p. 21')],
      related: ['gb-313', 'yanbian-silverstar'],
      notesRef: 's1 §2.6 p.21'
    },

    'sinhung-it': {
      names: { zh: 'Sinhung 資訊技術貿易公司', en: 'Sinhung Information Technology Trading Corporation', ko: '신흥정보기술무역회사' },
      short: { zh: 'Sinhung', en: 'Sinhung' },
      aliases: ['Sinhung IT Trading Corporation'],
      category: 'it',
      descriptions: {
        zh: '313 總局的掩護公司，由 2025 年的多邊制裁監督報告首次公開。',
        en: 'A 313 General Bureau front company made public for the first time in the 2025 multilateral sanctions-monitoring report.'
      },
      sources: [M('p. 21')],
      related: ['gb-313'],
      notesRef: 's1 §2.6 p.21'
    },

    'gb-75': {
      names: { zh: '75 指導局', en: '75 Guidance Bureau', ko: '75지도국' },
      category: 'organ',
      descriptions: {
        zh: '軍需工業部轄下單位，以 Ryugyong 名義派遣 IT 工作者至中國。',
        en: 'A Munitions Industry Department bureau that sends IT workers to China under the Ryugyong name.'
      },
      sources: [M('p. 21')],
      related: ['mid', 'ryugyong'],
      notesRef: 's1 §2.6 p.21'
    },

    'ryugyong': {
      names: { zh: 'Ryugyong 技術公司', en: 'DPRK Ryugyong Technology Company' },
      short: { zh: 'Ryugyong', en: 'Ryugyong' },
      aliases: ['Ryugyong Technology Corporation', 'Ryugyong Software Development Company', 'Sonbong Technology Trading Corporation', 'Korean Pioneer Technology Co LTD'],
      category: 'it',
      descriptions: {
        zh: '75 指導局的掩護公司，至少 2012 年起在中國派駐 IT 工作者，俄羅斯也有據點。Ryugyong 也直接在中國為受制裁的武器計畫採購材料，包括無人機零件。員工持有飛彈導引電路圖與精密軸承的出貨清單，因此 IT 外包收入可能直接成為武器零件的貨款。',
        en: 'A 75 Guidance Bureau front that has had IT workers in China since at least 2012 and also has a presence in Russia. It doubles as a procurement channel, buying materials in China for sanctioned weapons programmes, including UAV parts. Its staff held missile-guidance circuit diagrams and shipping lists for precision bearings, so outsourcing fees paid to it may go straight into weapons components.'
      },
      sources: [M('p. 21'), M('p. 63')],
      timeline: [
        { date: '2012', zh: '至少自此在中國派駐 IT 工作者。', en: 'IT workers in China since at least this year.', sources: [M('p. 63')], confidence: 'confirmed' }
      ],
      related: ['gb-75'],
      notesRef: 's1 §2.6 p.21; s4-1 p.63'
    },

    'sans-fab': {
      names: { zh: '第二自然科學院外事局', en: 'SANS Foreign Affairs Bureau', ko: '제2자연과학원 외사국' },
      short: { zh: 'SANS 外事局', en: 'SANS FAB' },
      aliases: ['SANS FAB'],
      category: 'organ',
      descriptions: {
        zh: '第二自然科學院的外事局。參與國發現該局積極派遣 IT 工作者至寮國：2019 年中派駐的團隊與一家寮國公司合資，至 2024 年中賺得逾 250 萬美元，2024 年底部分成員移往中國。',
        en: 'The foreign-affairs bureau of the Second Academy of Natural Sciences. It actively sends IT workers to Laos: a team deployed in mid-2019 under a joint venture with a Lao company earned more than US$2.5 million by mid-2024, and part of it moved to China in late 2024.'
      },
      sources: [M('p. 21'), M('pp. 66–67')],
      timeline: [
        { date: '2019', zh: '2019 年中與寮國公司合資，派遣 IT 工作者至寮國。', en: 'Deploys IT workers to Laos in mid-2019 under a joint venture with a Lao company.', sources: [M('p. 66')], confidence: 'confirmed' },
        { date: '2024-12', zh: '2024 年底部分成員從寮國移往中國。', en: 'Some members move from Laos to China in late 2024.', sources: [M('pp. 66–67')], confidence: 'confirmed' }
      ],
      related: ['sans', 'sangsin', 'mid'],
      notesRef: 's1 §2.6 p.21; s4-1 pp.66–67'
    },

    'sangsin': {
      names: { zh: 'Sangsin 貿易公司', en: 'Sangsin Trading Corporation' },
      aliases: ['Sangsin Trading Corp.'],
      category: 'it',
      descriptions: {
        zh: '第二自然科學院外事局的掩護公司，報告逐一介紹各單位的正文未提及該公司。報告另一處有一則 IT 工作者個案研究：Sangsin／SANS FAB 在寮國的派遣團多在 2019 年中抵達，從事軟體開發與可驗證憑證專案，也涉入加密貨幣投資詐騙。團隊借用美國人的接案平台帳號與美國線上支付帳戶收款。',
        en: 'A front company of the SANS Foreign Affairs Bureau, not mentioned in the report\'s unit-by-unit overview. A case study on IT workers elsewhere in the report covers the Sangsin/SANS FAB delegation in Laos, most of which arrived in mid-2019. The team did software development and verifiable-credential projects and also ran crypto-investment scams, using borrowed US freelancer accounts and US online-payment accounts to receive payment.'
      },
      sources: [M('p. 13'), M('pp. 66–67')],
      timeline: [
        { date: '2019', zh: '派遣團多在 2019 年中抵達寮國。', en: 'Most of the delegation arrives in Laos in mid-2019.', sources: [M('p. 66')], confidence: 'confirmed' }
      ],
      related: ['sans-fab', 'sans'],
      notesRef: 's1 Figure 1 p.13; s4-1 pp.66–67'
    },

    'it-worker-unit-mid': {
      names: { zh: '北韓 IT 工作者單位', en: 'DPRK IT worker unit' },
      category: 'mixed',
      descriptions: {
        zh: '同時從事 IT 工作與惡意網路活動、疑似隸屬軍需工業部的 IT 工作者單位。報告正文並無對應段落，亦未指明為何單位。\n\n產業界對北韓遠端 IT 工作者整體活動另有命名：Microsoft 稱之為 Jasper Sleet（舊稱 Storm-0287），至少自 2020 年初追蹤。這個名稱指的是橫跨各派遣機關的行為模式，並非單一機關：冒用或租用身分、假 LinkedIn／GitHub 檔案、AI 換臉與變聲、筆電農場、VPN 與遠端管理工具。美國司法部的「DPRK RevGen: Domestic Enabler Initiative」針對的正是這類活動與在美協助者，並在 2025-01 與 2025-06 分兩波展開起訴與搜索。下方的手法、起訴書與外部情資即來自這些跨機關的追蹤。',
        en: 'An IT-worker unit that also conducts malicious cyber activity and is suspected to belong to the Munitions Industry Department. The report text has no matching passage and does not say which unit this is.\n\nIndustry tracks the DPRK remote IT-worker activity as a whole under its own names: Microsoft calls it Jasper Sleet (formerly Storm-0287), tracked since at least early 2020. That is not one agency but a behaviour pattern shared by delegations across ministries: stolen or rented identities, fake LinkedIn and GitHub profiles, AI face-swapping and voice changing, laptop farms, VPNs and remote-management tools. The US Justice Department\'s "DPRK RevGen: Domestic Enabler Initiative" targets exactly this activity and its US-based enablers, with waves of indictments and searches in January and June 2025. The TTPs, legal actions and intel below come from that cross-agency tracking.'
      },
      aliases: ['Jasper Sleet (Microsoft)', 'Storm-0287', 'DPRK remote IT workers'],
      sources: [M('p. 13'), 'other-microsoft-2025-jasper-sleet', 'doj-2025-06-30', 'doj-2025-01-23'],
      related: ['mid', 'korea-sobaeksu', 'korea-sinjin', 'chinyong'],
      notesRef: 's1 Figure 1 p.13 (no text counterpart)'
    },

    'sed': {
      names: { zh: '科學教育部', en: 'Science and Education Department of the KWP Central Committee' },
      short: { zh: '科學教育部', en: 'Science and Education Dept.' },
      category: 'organ',
      descriptions: {
        zh: '勞動黨中央委員會下的部門，平壤資訊技術局（PITB）的上級。科學教育部未列名，但 UNSCR 2270 第 32 段要求各國凍結北韓政府或勞動黨所屬實體的資產，只要該國認定這些實體與受禁計畫有關。其 IT 工作者派駐海外則違反 UNSCR 2397。',
        en: 'A department of the party Central Committee and the parent of the Pyongyang Information Technology Bureau (PITB). It is not designated. UNSCR 2270 OP32 requires states to freeze the assets of DPRK government or WPK entities that the state determines are linked to prohibited programmes, and posting its IT workers abroad violates UNSCR 2397.'
      },
      sources: [M('p. 12'), M('p. 18')],
      related: ['pitb', 'kwp-cc'],
      notesRef: 's1 §1.2 p.12; §2.3 p.18'
    },

    'pitb': {
      names: { zh: '平壤資訊技術局', en: 'Pyongyang Information Technology Bureau', ko: '평양정보기술국' },
      short: { zh: 'PITB', en: 'PITB' },
      aliases: ['PITB'],
      category: 'it',
      descriptions: {
        zh: '勞動黨科學教育部下的 IT 工作者組織，前身是平壤資訊中心。2015 年初朝鮮電腦中心改組時，有部分人員移至平壤資訊中心。2023 年，前 PITB 駐寮國人員被移轉至國家保衛省以擴大 IT 工作。',
        en: 'An IT-worker organisation under the party\'s Science and Education Department, descended from the Pyongyang Information Center. Some Korea Computer Center staff moved to that center when the KCC was reorganised in early 2015. In 2023 former PITB personnel in Laos were transferred to the Ministry of State Security to expand its IT work.'
      },
      sources: [M('p. 18'), M('p. 20')],
      timeline: [
        { date: '2015', zh: '朝鮮電腦中心改組，部分人員移往平壤資訊中心（今 PITB）。', en: 'KCC reorganisation sends some staff to the Pyongyang Information Center (now PITB).', sources: [M('p. 20')], confidence: 'confirmed' },
        { date: '2023', zh: '駐寮國的前 PITB 人員移轉至國家保衛省。', en: 'Former PITB staff in Laos are transferred to the Ministry of State Security.', sources: [M('p. 18')], confidence: 'confirmed' }
      ],
      related: ['sed', 'mss', 'gb-313', 'state-it-bureau', 'pic'],
      notesRef: 's1 §2.3 p.18; §2.6 p.20'
    },

    /* ───────────── 正文才有、圖上沒畫的實體（extra） ───────────── */

    'rc-227': {
      names: { zh: '227 研究所', en: 'Research Center 227', ko: '227연구소' },
      aliases: ['Lab 227', '227th Research Center', '227 Research Center'],
      category: 'organ',
      descriptions: {
        zh: '偵察總局在平壤萬景台區新設的單位，2025 年 3 月由南韓媒體報導，專門研發進階網路駭客技術。Daily NK 的報導標題指出，該單位將聚焦 AI 驅動的駭客技術。據報是金正恩前一個月直接下令成立。',
        en: 'A new RGB unit in Pyongyang\'s Mangyongdae district, reported by South Korean media in March 2025, that develops advanced hacking techniques. Daily NK\'s headline said it would focus on AI-driven hacking. Kim Jong Un reportedly ordered it set up the month before.'
      },
      founded: '2025-03',
      sources: [M('p. 12'), M('p. 18'), 'dailynk-2025-03-lab227'],
      timeline: [
        { date: '2025-03', zh: '媒體報導成立。', en: 'Establishment reported by media.', sources: [M('p. 18'), 'dailynk-2025-03-lab227'], confidence: 'reported' }
      ],
      related: ['rgb', 'leader'],
      notesRef: 's1 §2.2 p.18'
    },

    'bureau-325': {
      names: { zh: '325 局', en: '325 Bureau' },
      category: 'organ',
      descriptions: {
        zh: '獨立研究者與媒體指認的北韓網路或 IT 單位之一。報告僅列出名稱，未說明其上級、任務或活動。',
        en: 'One of the DPRK cyber or IT units identified by independent researchers and the media. The report only names it and says nothing about its parent body, mission or activity.'
      },
      sources: [M('p. 12')],
      related: [],
      notesRef: 's1 §1.2 p.12'
    },

    'green-pine': {
      names: { zh: 'Green Pine Associated Corporation', en: 'Green Pine Associated Corporation' },
      short: { zh: 'Green Pine', en: 'Green Pine' },
      aliases: ['Saeng Pil Trading Corporation', 'Saeng Pil Trading Company', 'KPe.010'],
      category: 'front',
      descriptions: {
        zh: '偵察總局的受制裁掩護公司，從事非法武器交易與採購。報告其他章節提到，其下屬 IT 工作者由俄方機構擔保，以學生簽證入境俄羅斯。其駐柬埔寨代表則控制存有 Axie Infinity 贓款的帳戶。',
        en: 'A designated RGB front company used for illicit arms trading and procurement. Elsewhere in the report, IT workers attached to it entered Russia on student visas sponsored by a Russian institution, and its Cambodia representative controlled accounts holding proceeds of the Axie Infinity theft.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.010', date: '2012-05-02', basis: '1718 Committee designation' }],
      sources: [M('p. 14'), M('p. 50'), M('p. 63')],
      related: ['rgb'],
      notesRef: 's1 §2.2 p.14; s3 p.50; s4-1 p.63'
    },

    'kyonghung-trading-bureau': {
      names: { zh: 'Kyonghung 貿易局', en: 'Kyonghung Trading Bureau' },
      aliases: ['Kyonghung Trading Company'],
      category: 'organ',
      descriptions: {
        zh: '39 號室下屬的貿易機構，Kyonghung IT 的母公司，派遣團每月將大部分收入匯回本局。',
        en: 'A trading body under Office 39 and the parent of Kyonghung IT, which remits most of its earnings to it every month.'
      },
      sources: [M('pp. 57–59')],
      related: ['office-39', 'kyonghung-it'],
      notesRef: 's4-1 pp.57–59'
    },

    'kktc': {
      names: { zh: 'Korea Kyongru 貿易公司', en: 'Korea Kyongru Trading Corporation' },
      short: { zh: 'KKTC', en: 'KKTC' },
      aliases: ['KKTC'],
      category: 'it',
      descriptions: {
        zh: '國防省 53 局可能的掩護公司。2025 年初起以 25 人、10 年合約將 IT 工作者派往海參崴的俄羅斯公司 LLC Renova，月薪至少 1,200 美元，並由俄方代開銀行帳戶。',
        en: 'A probable front company of MND Bureau 53. From early 2025 it placed 25 IT workers with the Vladivostok firm LLC Renova on a ten-year contract paying at least US$1,200 a month, with the Russian side opening bank accounts for them.'
      },
      sources: [M('p. 64')],
      timeline: [
        { date: '2025', zh: '2025 年初起與 LLC Renova 簽 10 年、25 人合約。', en: 'Ten-year contract for 25 workers with LLC Renova from early 2025.', sources: [M('p. 64')], confidence: 'confirmed' }
      ],
      related: ['bureau-53'],
      notesRef: 's4-1 p.64'
    },

    'umnal': {
      names: { zh: 'Umnal', en: 'Umnal' },
      category: 'it',
      descriptions: {
        zh: 'Chinyong 旗下的 IT 工作者派遣團。2023 年底從寮國移至俄羅斯海參崴，與 Alias LLC 合資，成員持公務護照出國。依 Palo Alto Networks 提供的資訊，一名成員曾使用假身分，可能與 Wagemole、Contagious Interview 活動有關。',
        en: 'A Chinyong IT-worker delegation that moved from Laos to Vladivostok in late 2023 and runs a joint venture with Alias LLC. Its members travel on public-affairs passports. According to information from Palo Alto Networks, one member used false identities and may be connected to the Wagemole and Contagious Interview activity.'
      },
      sources: [M('p. 64')],
      timeline: [
        { date: '2023-12', zh: '2023 年底從寮國移至海參崴。', en: 'Relocates from Laos to Vladivostok in late 2023.', sources: [M('p. 64')], confidence: 'confirmed' }
      ],
      related: ['chinyong', 'alias-llc', 'wagemole', 'contagious-interview'],
      notesRef: 's4-1 p.64'
    },

    'state-it-bureau': {
      names: { zh: '國家資訊技術局', en: 'State Information Technology Bureau', ko: '국가정보기술국' },
      aliases: ['Informatization Bureau', '資訊化局', '정보화국', 'Informatization Guidance Bureau', '資訊化指導局', '정보화지도국', 'State Informatization Bureau (probably the same body)'],
      category: 'organ',
      descriptions: {
        zh: '朝鮮電腦中心（KCC，조선컴퓨터센터）2015 年初改組後，本體改名而成的機關，又稱資訊化局、資訊化指導局。報告未說明其上級。\n\n報告談 IT 工作者的章節提到 2024 年參與國向中國通報的派遣團之一「State Informatization Bureau」，很可能是同一機關，但報告並未明言，這僅為推測。',
        en: 'What remained of the Korea Computer Center (KCC) after its early-2015 reorganisation, renamed and also known as the Informatization Bureau or Informatization Guidance Bureau. The report does not say what body it reports to.\n\nThe report\'s chapter on IT workers lists a "State Informatization Bureau" among the delegations reported to China in 2024. It is probably the same organisation, but the report does not say so and this is only an inference.'
      },
      sources: [M('pp. 20–21'), M('p. 56')],
      timeline: [
        { date: '2015', zh: '朝鮮電腦中心一分為三，本體改名為國家資訊技術局。', en: 'The Korea Computer Center is split three ways, and its core is renamed the State Information Technology Bureau.', sources: [M('pp. 20–21')], confidence: 'confirmed' }
      ],
      related: ['gb-313', 'pitb', 'kcc'],
      notesRef: 's1 §2.6 pp.20–21; s4-1 p.56'
    },

    'contagious-interview': {
      names: { zh: 'Contagious Interview', en: 'Contagious Interview' },
      aliases: ['CL-STA-0240', 'DeceptiveDevelopment', 'Tenacious Pungsan', 'DEV#POPPER', 'PurpleBravo', 'Famous Chollima (partial)'],
      category: 'apt',
      descriptions: {
        zh: '一系列假招募網路行動：行為者扮成招募人員，寄出夾帶惡意 npm 套件的假程式測驗，對象特別是加密貨幣產業的開發者，目的是創收。報告列為「隸屬未確認」。',
        en: 'A series of fake-recruiter campaigns in which operators pose as hiring managers and send coding tests laced with malicious npm packages, especially to cryptocurrency developers, to make money. The report lists its affiliation as unconfirmed.'
      },
      sources: [M('p. 23'), 'other-unit42-2023-11'],
      timeline: [
        { date: '2023-11', zh: 'Unit 42 首次公開（CL-STA-0240）。', en: 'First disclosed by Unit 42 (CL-STA-0240).', sources: ['other-unit42-2023-11'], confidence: 'reported' }
      ],
      related: ['wagemole', 'umnal'],
      notesRef: 's1 §2.10 p.23; s2-2'
    },

    'wagemole': {
      names: { zh: 'Wagemole', en: 'Wagemole' },
      aliases: ['CL-STA-0241', 'Famous Chollima (partial)'],
      category: 'mixed',
      descriptions: {
        zh: '可能由相關北韓 IT 工作者進行的行動，使用 Contagious Interview 的變體，製作假職缺廣告與技能測驗頁面。Wagemole 與 Contagious Interview 互為鏡像，一個扮招募方，一個扮求職方。駐俄的 Umnal 派遣團中有一名成員可能與該行動有關。',
        en: 'An operation probably run by associated North Korean IT workers, using a variant of Contagious Interview to build fake job ads and skill-test pages. It is the mirror image of Contagious Interview, with one side posing as recruiters and the other as applicants. A member of the Umnal delegation in Russia may be linked to it.'
      },
      sources: [M('p. 23'), M('p. 64'), 'other-unit42-2023-11'],
      timeline: [
        { date: '2023-11', zh: 'Unit 42 首次公開（CL-STA-0241）。', en: 'First disclosed by Unit 42 (CL-STA-0241).', sources: ['other-unit42-2023-11'], confidence: 'reported' }
      ],
      related: ['contagious-interview', 'umnal'],
      notesRef: 's1 §2.10 p.23; s2-2; s4-1 p.64'
    },

    'sans': {
      names: { zh: '第二自然科學院', en: 'Second Academy of Natural Sciences', ko: '제2자연과학원' },
      aliases: ['SANS', 'Second Academy of National Sciences (report glossary typo)', 'KPe.018'],
      category: 'organ',
      descriptions: {
        zh: '受制裁實體，負責研發北韓的先進武器系統，包括飛彈，可能也包括核武。其外事局派遣 IT 工作者至寮國。',
        en: 'A designated entity that develops North Korea\'s advanced weapons systems, including missiles and possibly nuclear weapons. Its Foreign Affairs Bureau sends IT workers to Laos.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.018', date: '2013-03-07', basis: 'UNSCR 2094 / 1718 Committee designation' }],
      sources: [M('p. 21'), M('p. 8')],
      related: ['sans-fab', 'mid'],
      notesRef: 's1 §2.6 p.21'
    }
  };

  /* ───────────── 外部情資新增的實體（Figure 1 與 MSMT 正文都沒有） ───────────── */

  E['korea-sobaeksu'] = {
    names: { zh: '朝鮮小白水貿易公司', en: 'Korea Sobaeksu Trading Company' },
    short: { zh: 'Sobaeksu', en: 'Sobaeksu' },
    aliases: ['Sobaeksu United Corporation'],
    category: 'it',
    descriptions: {
      zh: '美國財政部 2025-07-24 指為軍需工業部的掩護公司：軍需工業部以該公司將 IT 工作者團隊派往越南等海外地點，也經手核計畫相關採購。其北韓代表 Kim Se Un 在越南經營公司僱用北韓 IT 工作者，Jo Kyong Hun 則是駐北韓的 IT 團隊長。',
      en: 'Named by the US Treasury on 24 July 2025 as a front company for the Munitions Industry Department, which has used it to send IT-worker teams abroad, including to Vietnam, and to handle nuclear-related procurement. Its North Korean representative Kim Se Un runs a Vietnam-based company that hires DPRK IT workers, and Jo Kyong Hun is a Pyongyang-based IT team leader.'
    },
    sources: ['ofac-2025-07-24'],
    legal: [
      { kind: 'sanction', title: 'OFAC designation of Korea Sobaeksu Trading Company, Kim Se Un, Jo Kyong Hun (E.O. 13382) and Myong Chol Min (E.O. 13810)', date: '2025-07-24', jurisdiction: 'US',
        sources: ['ofac-2025-07-24'],
        summary: { zh: '美國單邊制裁。國務院另懸賞最高 300 萬美元徵求 Kim Se Un 與 Myong Chol Min 的情資。', en: 'US unilateral sanctions. The State Department also offers up to US$3 million each for information on Kim Se Un and Myong Chol Min.' } }
    ],
    related: ['mid'],
    notesRef: '— (external: OFAC sb0205)'
  };

  E['korea-sinjin'] = {
    names: { zh: '朝鮮新進貿易公司', en: 'Korea Sinjin Trading Corporation' },
    short: { zh: 'Sinjin', en: 'Sinjin' },
    category: 'it',
    descriptions: {
      zh: '美國財政部 2025-08-27 制裁的北韓公司，稱其隸屬「人民武力省總政治局」，並曾就 Chinyong 派往海外的 IT 工作者接收北韓官員的指示。瀋陽 Geumpungri 派遣團 2021 年以來為 Chinyong 與 Sinjin 賺得逾 100 萬美元。',
      en: 'A North Korean company sanctioned by the US Treasury on 27 August 2025. Treasury describes it as subordinate to the "Ministry of People\'s Armed Forces General Political Bureau" and as receiving directives from DPRK officials about the IT workers Chinyong sends abroad. The Shenyang Geumpungri delegation has earned over US$1 million for Chinyong and Sinjin since 2021.'
    },
    sources: ['ofac-2025-08-27'],
    legal: [
      { kind: 'sanction', title: 'OFAC designation under E.O. 13687 (Treasury Sanctions Fraud Network Funding DPRK Weapons Programs)', date: '2025-08-27', jurisdiction: 'US', sources: ['ofac-2025-08-27'] }
    ],
    related: ['chinyong', 'shenyang-geumpungri', 'mnd'],
    notesRef: '— (external: OFAC sb0230)'
  };

  E['jasper-sleet'] = {
    names: { zh: 'Jasper Sleet（北韓遠端 IT 工作者活動）', en: 'Jasper Sleet (DPRK remote IT worker activity)' },
    short: { zh: 'Jasper Sleet', en: 'Jasper Sleet' },
    aliases: ['Storm-0287', 'DPRK remote IT workers'],
    category: 'it',
    descriptions: {
      zh: 'Microsoft 對北韓遠端 IT 工作者整體活動的命名，舊稱 Storm-0287，至少自 2020 年初開始追蹤。這個名稱指的是橫跨各部會派遣團的行為模式，並非單一機關：冒用或租用身分、假 LinkedIn／GitHub 檔案、AI 換臉與變聲、筆電農場、VPN 與遠端管理工具。\n\n美國司法部的「DPRK RevGen: Domestic Enabler Initiative」針對的正是這類活動與在美協助者，並在 2025-01 與 2025-06 分兩波展開起訴與搜索。',
      en: 'Microsoft\'s name, formerly Storm-0287, for North Korea\'s remote IT-worker activity as a whole, tracked since at least early 2020. It is not one agency but a behaviour pattern shared by delegations across ministries: stolen or rented identities, fake LinkedIn and GitHub profiles, AI face-swapping and voice changing, laptop farms, VPNs and remote-management tools.\n\nThe US Justice Department\'s "DPRK RevGen: Domestic Enabler Initiative" targets exactly this activity and its US-based enablers, with waves of indictments and searches in January and June 2025.'
    },
    sources: ['other-microsoft-2025-jasper-sleet', 'doj-2025-06-30', 'doj-2025-01-23'],
    ttps: [
      { id: 'T1585', name: { zh: '建立假身分帳號', en: 'Establish Accounts' }, note: { zh: '假 LinkedIn、GitHub 檔案，同一假身分跨多份工作重複使用。', en: 'Fake LinkedIn and GitHub profiles, with personas reused across jobs.' }, sources: ['other-microsoft-2025-jasper-sleet', M('pp. 75–78')] },
      { id: 'T1656', name: { zh: '冒用身分', en: 'Impersonation' }, note: { zh: '以 AI 換臉工具將本人照片置入被盜身分證件，面試時則使用變聲軟體。', en: 'AI face-swap tools put workers\' photos into stolen ID documents, and voice changers are used in interviews.' }, sources: ['other-microsoft-2025-jasper-sleet'] },
      { id: 'T1219.003', name: { zh: '遠端存取硬體（筆電農場）', en: 'Remote Access Hardware (laptop farms)' }, note: { zh: '公司筆電寄給在地協助者代管，再以 PiKVM、TinyPilot 等 IP-KVM 遠端操作。', en: 'Company laptops are hosted by local facilitators and driven remotely via IP-KVMs such as PiKVM or TinyPilot.' }, sources: ['other-microsoft-2025-jasper-sleet', 'doj-2025-06-30'] },
      { id: 'T1219.002', name: { zh: '遠端桌面軟體', en: 'Remote Desktop Software' }, note: { zh: 'AnyDesk、TeamViewer、RustDesk，搭配 Astrill VPN 與代理。', en: 'AnyDesk, TeamViewer, RustDesk, combined with Astrill VPN and proxies.' }, sources: ['other-microsoft-2025-jasper-sleet'] },
      { id: 'T1078', name: { zh: '以合法帳號在雇主環境活動', en: 'Valid Accounts' }, sources: [M('pp. 74–81')] }
    ],
    legal: [
      { kind: 'indictment', title: 'Two North Korean Nationals and Three Facilitators Indicted for Multi-Year Fraudulent Remote IT Worker Scheme (Jin Sung-Il, Pak Jin-Song et al.)', date: '2025-01-23', jurisdiction: 'US (S.D. Fla.)', sources: ['doj-2025-01-23'],
        summary: { zh: '至少 64 家美國公司受騙，其中 10 家的付款至少 86.6 萬美元。兩名北韓人另被控違反 IEEPA。', en: 'At least 64 US companies duped, with at least US$866,255 paid by ten of them. The two North Koreans also face IEEPA conspiracy charges.' } },
      { kind: 'indictment', title: 'DPRK RevGen coordinated nationwide actions: indictments in D. Mass. (Zhenxing Wang et al.) and N.D. Ga. (Kim Kwang Jin, Kang Tae Bok, Jong Pong Ju, Chang Nam Il)', date: '2025-06-30', jurisdiction: 'US', sources: ['doj-2025-06-30'],
        summary: { zh: '共搜索 16 州 29 處筆電農場，查扣 29 個金融帳戶與 21 個網站。麻州案冒用 80 多名美國人身分，受僱於 100 多家公司。喬治亞州案中，四名北韓人在亞特蘭大區塊鏈公司竊取逾 90 萬美元虛擬貨幣。', en: 'Searches of 29 laptop farms in 16 states and seizure of 29 financial accounts and 21 websites. The Massachusetts case used 80+ US identities to land jobs at 100+ companies. In the Georgia case four North Koreans stole over US$900,000 in virtual currency from an Atlanta blockchain firm.' } }
    ],
    intel: [
      { date: '2025-06-30', sources: ['other-microsoft-2025-jasper-sleet'], summary: { zh: 'Microsoft：Jasper Sleet 至少自 2020 年初活動。Storm-1877 與 Moonstone Sleet 是另外兩個以類似工具從事詐騙求職的北韓群集。', en: 'Microsoft: Jasper Sleet has been active since at least early 2020. Storm-1877 and Moonstone Sleet are separate DPRK clusters pursuing fraudulent employment with similar tools.' } }
    ],
    related: ['wagemole', 'moonstone-sleet', 'contagious-interview'],
    notesRef: 's2-2 (Jasper Sleet row in glossary); s4-2'
  };

  /* ───────────── ttps / legal / intel（修訂 1） ───────────── */

  var UN_LEGAL = function (ref, date, res, src) {
    return { kind: 'sanction', title: 'UN 1718 Committee designation ' + ref + ' (' + res + ')', date: date, jurisdiction: 'UN', sources: src };
  };

  var X = {
    'rgb': {
      legal: [UN_LEGAL('KPe.031', '2016-03-02', 'UNSCR 2270', ['unsc-res-2270', M('p. 12')])],
      intel: [{ date: '2025-03-12', sources: ['dailynk-2025-03-lab227'], summary: { zh: 'Daily NK：金正恩下令在偵察總局下新設 227 研究所，專門開發攻擊工具。', en: 'Daily NK: Kim Jong Un ordered a new Research Center 227 under the RGB to build offensive hacking tools.' } }]
    },
    'mnd': {
      legal: [UN_LEGAL('KPe.054', '2017-12-22', 'UNSCR 2397, as Ministry of the People\'s Armed Forces', ['unsc-sc13141', M('p. 12')])],
      intel: [{ date: '2025-08-27', sources: ['ofac-2025-08-27'], summary: { zh: '美國財政部：Chinyong 是「與北韓國防省有關」的實體。Korea Sinjin 隸屬人民武力省總政治局，指揮 Chinyong 的海外 IT 工作者。', en: 'US Treasury: Chinyong is "associated with the DPRK defense ministry". Korea Sinjin, under the People\'s Armed Forces General Political Bureau, directs Chinyong\'s overseas IT workers.' } }]
    },
    'maei': { legal: [UN_LEGAL('KPe.027', '2016-03-02', 'UNSCR 2270', ['unsc-res-2270', M('p. 20')])] },
    'mid': {
      legal: [UN_LEGAL('KPe.028', '2016-03-02', 'UNSCR 2270', ['unsc-res-2270', M('p. 20')])],
      intel: [{ date: '2025-07-24', sources: ['ofac-2025-07-24'], summary: { zh: '美國財政部：軍需工業部透過掩護公司 Korea Sobaeksu 將 IT 工作者團隊派往越南等地，並經手核計畫採購。', en: 'US Treasury: the MID uses the front Korea Sobaeksu to send IT-worker teams to Vietnam and elsewhere and to handle nuclear procurement.' } }]
    },
    'office-39': { legal: [UN_LEGAL('KPe.030', '2016-03-02', 'UNSCR 2270', ['unsc-res-2270', M('p. 21')])] },
    'kwp-cc': { legal: [{ kind: 'sanction', title: 'Assets freeze on DPRK government and Workers\' Party entities (UNSCR 2270 OP32)', date: '2016-03-02', jurisdiction: 'UN', sources: ['unsc-res-2270', M('p. 12')],
      summary: { zh: '這並非對勞動黨本身的列名。決議要求各國凍結北韓政府或勞動黨所屬實體的資產，只要該國認定這些實體與受禁計畫有關。', en: 'Not a listing of the party itself. It requires states to freeze the assets of DPRK government or WPK entities that the state determines are linked to prohibited programmes.' } }] },
    'sans': { legal: [UN_LEGAL('KPe.018', '2013-03-07', '1718 Committee', [M('p. 21'), M('p. 8'), 'unsc-1718-list'])] },
    'green-pine': { legal: [UN_LEGAL('KPe.010', '2012-05-02', '1718 Committee', [M('p. 14'), 'unsc-1718-list'])] },

    'chosun-expo': {
      legal: [
        { kind: 'complaint', title: 'United States v. Park Jin Hyok, criminal complaint (Sony Pictures, Bangladesh Bank, WannaCry 2.0)', date: '2018-09-06', jurisdiction: 'US (C.D. Cal.)', sources: ['doj-2018-park', M('p. 17')],
          summary: { zh: '美國檢方指控 Park Jin Hyok 為 Chosun Expo 工作，並參與 2014 Sony、2016 孟加拉央行、2017 WannaCry 的共謀。', en: 'US prosecutors allege Park Jin Hyok worked for Chosun Expo and took part in the conspiracy behind Sony in 2014, Bangladesh Bank in 2016 and WannaCry in 2017.' } }
      ]
    },

    'temp-hermit': {
      ttps: [
        { id: 'T1189', name: { zh: '水坑攻擊（新聞網站）', en: 'Drive-by Compromise (news-site watering hole)' }, note: { zh: '2023–2024 年入侵南韓新聞網站嵌入惡意程式碼，篩選造訪者。', en: 'Compromised South Korean news sites in 2023–2024 and planted code to infect selected visitors.' }, sources: [M('pp. 91–92'), 'other-kisa-2024-01'] },
        { id: 'T1203', name: { zh: '利用認證軟體漏洞', en: 'Exploitation for Client Execution (authentication software)' }, note: { zh: '鎖定南韓電腦上預先安裝的認證軟體漏洞，例如 INISAFE、MagicLine。', en: 'Exploited flaws in authentication software pre-installed on South Korean PCs, such as INISAFE and MagicLine.' }, sources: [M('pp. 91–92')] },
        { id: 'T1072', name: { zh: '濫用 IT 資產管理伺服器', en: 'Software Deployment Tools / IT asset management servers' }, note: { zh: '入侵 IT 資產管理伺服器盤點漏洞，報告評估為預先部署。', en: 'Broke into IT asset-management servers to map vulnerabilities, which the report assesses as pre-positioning.' }, sources: [M('p. 92')] },
        { id: 'T1486', name: { zh: '勒索軟體（WannaCry）', en: 'Data Encrypted for Impact (WannaCry)' }, sources: [M('p. 15'), M('p. 17')] }
      ],
      legal: [
        { kind: 'complaint', title: 'United States v. Park Jin Hyok (Sony, Bangladesh Bank, WannaCry)', date: '2018-09-06', jurisdiction: 'US', sources: ['doj-2018-park'],
          summary: { zh: '美國檢方指控 Park Jin Hyok 為 Chosun Expo 工作，並參與 Sony、孟加拉央行與 WannaCry 的共謀。', en: 'US prosecutors allege Park Jin Hyok worked for Chosun Expo and took part in the Sony, Bangladesh Bank and WannaCry conspiracy.' } }
      ]
    },

    'citrine-sleet': {
      ttps: [
        { id: 'T1566.003', name: { zh: '經通訊軟體的魚叉式釣魚', en: 'Spearphishing via Service' }, note: { zh: '在 Telegram 上冒充可信的前承包商或 OKX 員工，前者見於 2024-10 的 Radiant Capital 案，後者在 2022 年。', en: 'Posed on Telegram as a trusted ex-contractor in the Radiant Capital case of October 2024, or as OKX staff in 2022.' }, sources: [M('pp. 32–33'), 'other-radiant-2024-12'] },
        { id: 'T1204.002', name: { zh: '誘使執行惡意檔案（INLETDRIFT）', en: 'User Execution: Malicious File (INLETDRIFT)' }, note: { zh: '壓縮 PDF 內含 macOS 後門，並顯示 PDF 作為掩護。', en: 'A zipped "PDF" drops a persistent macOS backdoor while showing a decoy document.' }, sources: [M('p. 33'), M('Annex 3')] },
        { id: 'T1059.002', name: { zh: 'AppleScript', en: 'AppleScript' }, sources: [M('Annex 3')] },
        { id: 'T1195.002', name: { zh: '植入木馬的加密貨幣軟體（AppleJeus）', en: 'Trojanized crypto-trading apps (AppleJeus)' }, note: { zh: '例如假的交易程式 Celas Trade Pro。', en: 'E.g. the fake trading app Celas Trade Pro.' }, sources: [M('p. 15'), M('p. 32')] },
        { id: 'T1203', name: { zh: '利用 Chromium 零時差漏洞', en: 'Exploitation for Client Execution (Chromium zero-day)' }, sources: ['other-microsoft-2024-citrine'] }
      ],
      intel: [
        { date: '2024-12-06', sources: ['other-radiant-2024-12'], summary: { zh: 'Radiant Capital 事後報告：3 名開發者裝置遭入侵，簽署畫面顯示正常交易，實際卻簽下惡意交易，損失約 5,000 萬美元。', en: 'Radiant Capital post-mortem: three developers\' devices were compromised. Signers saw normal transactions while malicious ones were signed, and about US$50 million was lost.' } },
        { date: '2024-08-30', sources: ['other-microsoft-2024-citrine'], summary: { zh: 'Microsoft：Citrine Sleet 利用 Chromium 零時差漏洞。其他廠商稱之為 AppleJeus、Labyrinth Chollima、UNC4736。', en: 'Microsoft: Citrine Sleet exploited a Chromium zero-day. Other vendors call it AppleJeus, Labyrinth Chollima, UNC4736.' } }
      ]
    },

    'tradertraitor': {
      ttps: [
        { id: 'T1195.002', name: { zh: '攻擊數位資產託管服務商（供應鏈）', en: 'Supply-chain compromise of custody providers' }, note: { zh: '經 Safe{Wallet}、Ginco、Liminal 入侵 Bybit、DMM Bitcoin、WazirX，至少 20 億美元。', en: 'Through Safe{Wallet}, Ginco and Liminal it hit Bybit, DMM Bitcoin and WazirX for at least US$2 billion.' }, sources: [M('pp. 29–31')] },
        { id: 'T1566.003', name: { zh: '假招募與錄取前測驗', en: 'Fake recruiter with pre-employment test' }, note: { zh: 'Bybit 案以混淆的惡意程式碼包裝成測驗，鎖定 Safe{Wallet} 開發者。', en: 'In the Bybit case, obfuscated malicious code posing as a hiring test targeted a Safe{Wallet} developer.' }, sources: [M('p. 31')] },
        { id: 'T1550.001', name: { zh: '盜用 AWS 工作階段權杖', en: 'Use Alternate Authentication Material: Application Access Token' }, note: { zh: '以仍有效的 AWS session token 進入 Safe{Wallet} 雲端帳號。', en: 'Used still-valid AWS session tokens to enter Safe{Wallet}\'s cloud account.' }, sources: [M('p. 31')] },
        { id: 'T1565.003', name: { zh: '竄改簽署前端（注入 JavaScript）', en: 'Runtime Data Manipulation (malicious JavaScript in signing UI)' }, note: { zh: '簽署者看到例行轉帳，實際簽下冷錢包合約控制權。', en: 'Signers saw a routine transfer but actually signed away control of the cold-wallet contract.' }, sources: [M('p. 31'), 'other-fbi-psa-2025-02-26'] }
      ],
      legal: [
        { kind: 'advisory', title: 'AA22-108A: "TraderTraitor: North Korean State-Sponsored APT Targets Blockchain Companies" (FBI, CISA, Treasury)', date: '2022-04-18', jurisdiction: 'US', sources: ['other-cisa-aa22-108a'] },
        { kind: 'advisory', title: 'FBI PSA I-022625-PSA: "North Korea Responsible for $1.5 Billion Bybit Hack"', date: '2025-02-26', jurisdiction: 'US', sources: ['other-fbi-psa-2025-02-26'],
          summary: { zh: 'FBI 將 2025-02-21 Bybit 約 15 億美元竊案歸於 TraderTraitor，並公布相關以太坊地址供業界封鎖。', en: 'The FBI attributes the ~US$1.5 billion Bybit theft of 21 Feb 2025 to TraderTraitor and lists Ethereum addresses for industry to block.' } }
      ],
      intel: [
        { date: '2025-02-26', sources: ['other-fbi-psa-2025-02-26'], summary: { zh: 'Bybit 贓款迅速換成比特幣等資產並分散到多條鏈上數千個地址。', en: 'Bybit proceeds were rapidly swapped into Bitcoin and other assets and scattered across thousands of addresses on several chains.' } }
      ]
    },

    'cryptocore': {
      ttps: [
        { id: 'T1566.003', name: { zh: '冒充招募人員或商務人士（Slack、LinkedIn）', en: 'Spearphishing via Service (fake recruiters on Slack/LinkedIn)' }, note: { zh: '2024 年接觸十餘國、1,200 多名加密貨幣公司員工。', en: 'In 2024 approached more than 1,200 crypto-company employees in over a dozen countries.' }, sources: [M('p. 32')] },
        { id: 'T1195.001', name: { zh: '惡意 npm 套件', en: 'Compromise Software Dependencies (malicious npm packages)' }, note: { zh: '上傳數十個 npm 套件，夾帶在技能評估測驗中。', en: 'Uploaded dozens of npm packages and slipped them into skill-assessment tests.' }, sources: [M('p. 32')] },
        { id: 'T1098.005', name: { zh: '在被接管信箱登錄攻擊者的 MFA 裝置', en: 'Account Manipulation: Device Registration' }, note: { zh: '2025 年初接管印度加密遊戲公司 CEO 信箱並更改 MFA 設定。', en: 'Early 2025: took over an Indian crypto-gaming CEO\'s mailbox and changed its MFA settings.' }, sources: [M('p. 32')] },
        { id: 'T1534', name: { zh: '以遭接管的帳號發送內部釣魚信', en: 'Internal Spearphishing' }, note: { zh: '冒充該 CEO 一個月內向 250 多人寄釣魚訊息與假視訊會議連結。', en: 'Posed as that CEO for a month, phishing 250+ people with fake video-meeting links.' }, sources: [M('p. 32')] }
      ]
    },

    'kimsuky': {
      ttps: [
        { id: 'T1566.001', name: { zh: '魚叉式釣魚', en: 'Spearphishing Attachment' }, note: { zh: '鎖定南韓與美國官員、記者與政策研究者。', en: 'Against South Korean and US officials, journalists and policy researchers.' }, sources: [M('p. 16')] },
        { id: 'T1195.002', name: { zh: '竄改產業公會網站的安全軟體（TrollAgent）', en: 'Compromise Software Supply Chain (TrollAgent in trade-association security software)' }, sources: [M('pp. 92–93'), 'other-kr-advisory-2024-08-05'] },
        { id: 'T1553.002', name: { zh: '以竊得憑證簽章', en: 'Code Signing with stolen certificates' }, sources: [M('p. 93')] },
        { id: 'T1555.003', name: { zh: '竊取瀏覽器帳密與 cookie', en: 'Credentials from Web Browsers' }, sources: [M('p. 93')] },
        { id: 'T1113', name: { zh: '螢幕擷取', en: 'Screen Capture' }, sources: [M('p. 93')] },
        { name: { zh: '應徵國防與 AI 公司遠端職缺', en: 'Applying for remote jobs at defence and AI firms' }, sources: [M('p. 95')] }
      ],
      legal: [
        { kind: 'advisory', title: 'ROK cyber-security intelligence community joint advisory on DPRK technology theft in the construction and machinery sectors', date: '2024-08-05', jurisdiction: 'ROK', sources: ['other-kr-advisory-2024-08-05'] }
      ]
    },

    'ta408': {
      ttps: [
        { name: { zh: '客製惡意程式攻擊航太、國防、工程、製藥業', en: 'Custom malware against aerospace, defence, engineering and pharma' }, note: { zh: '約 2019 年起，也鎖定美國與南韓軍方。', en: 'Since about 2019, also against the US and South Korean militaries.' }, sources: [M('p. 16')] }
      ]
    },

    'konni': {
      ttps: [
        { id: 'T1566', name: { zh: '針對俄羅斯官員的釣魚攻擊', en: 'Phishing against Russian officials' }, note: { zh: '至少 2012 年起，近五年亦兼營牟利行動。', en: 'Since at least 2012, with profit-driven operations added in the past five years.' }, sources: [M('p. 16')] }
      ]
    },

    'andariel': {
      ttps: [
        { id: 'T1195.002', name: { zh: '入侵 DLP 軟體更新伺服器', en: 'Compromise Software Supply Chain (DLP update server)' }, note: { zh: '2024-05 經資安公司 DLP 更新伺服器，自南韓航太、造船業竊取武器設計。', en: 'May 2024: via a security vendor\'s DLP update server, stole weapons designs from South Korean aerospace and shipbuilding firms.' }, sources: [M('p. 94'), 'other-cisa-aa24-207a'] },
        { id: 'T1486', name: { zh: 'Maui 勒索軟體', en: 'Data Encrypted for Impact (Maui ransomware)' }, note: { zh: '2021–2022 勒索美國醫院，贖金用於租用 VPS 以竊取國防資料。', en: 'Used against US hospitals in 2021–2022, with the ransom paying for VPSs used to steal defence data.' }, sources: [M('p. 94'), 'doj-2024-rim'] },
        { id: 'T1190', name: { zh: '利用對外服務漏洞（Log4Shell）', en: 'Exploit Public-Facing Application (Log4Shell)' }, note: { zh: '起訴書：以 Log4Shell 入侵美國空軍基地。', en: 'Per the indictment, used Log4Shell against US Air Force bases.' }, sources: ['doj-2024-rim'] },
        { id: 'T1583.003', name: { zh: '以贖金購置 VPS', en: 'Acquire Infrastructure: Virtual Private Server' }, sources: [M('p. 94'), 'doj-2024-rim'] }
      ],
      legal: [
        { kind: 'sanction', title: 'OFAC designation of Andariel (with Lazarus Group and Bluenoroff)', date: '2019-09-13', jurisdiction: 'US', sources: ['ofac-2019-09-13'] },
        { kind: 'indictment', title: 'United States v. Rim Jong Hyok (D. Kan.): conspiracy to commit computer hacking and money laundering (filed 2024-07-24, announced 2024-07-25)', date: '2024-07-25', jurisdiction: 'US', sources: ['doj-2024-rim', M('p. 94')] },
        { kind: 'reward', title: 'Rewards for Justice: up to US$10 million for information on Rim Jong Hyok', date: '2024-07-25', jurisdiction: 'US', sources: ['other-rfj-2024-rim', 'other-rfa-2024-07-25'] },
        { kind: 'advisory', title: 'AA24-207A: "North Korea Cyber Group Conducts Global Espionage Campaign to Advance Regime\'s Military and Nuclear Programs"', date: '2024-07-25', jurisdiction: 'US/ROK/UK', sources: ['other-cisa-aa24-207a'] },
        { kind: 'sanction', title: 'OFAC designation of Song Kum Hyok, an Andariel-associated cyber actor running IT workers (E.O. 13694)', date: '2025-07-08', jurisdiction: 'US', sources: ['ofac-2025-07-08'] }
      ],
      intel: [
        { date: '2025-07-08', sources: ['ofac-2025-07-08'], summary: { zh: '美國財政部：與 Andariel 有關的 Song Kum Hyok 在 2022–2023 年冒用美國人身分為外籍 IT 工作者建立化名、分潤其收入。這是駭客與 IT 工作者匯流的例證。', en: 'US Treasury: Andariel-linked Song Kum Hyok used US persons\' identities in 2022–2023 to build aliases for foreign-hired IT workers and split their pay. It is an example of hacker and IT-worker convergence.' } },
        { date: '2024-07-25', sources: ['other-rfa-2024-07-25'], summary: { zh: '美國國務院懸賞最高 1,000 萬美元徵求 Rim Jong Hyok 的情資。受害者包括 5 家醫療業者、4 家國防承包商、2 座空軍基地與 NASA。', en: 'State Department offers up to US$10 million on Rim Jong Hyok. Victims included five healthcare providers, four defence contractors, two Air Force bases and NASA.' } }
      ]
    },

    'apt37': {
      ttps: [
        { id: 'T1195', name: { zh: '入侵廣告公司伺服器（toast 廣告）', en: 'Supply-chain compromise of an ad server (toast ads)' }, sources: [M('p. 95'), 'other-ahnlab-2024-10-16'] },
        { id: 'T1203', name: { zh: '利用 IE 引擎零時差漏洞 CVE-2024-38178', en: 'Exploitation for Client Execution (IE zero-day CVE-2024-38178)' }, sources: [M('p. 95'), 'other-ahnlab-2024-10-16'] },
        { id: 'T1219', name: { zh: 'RokRAT 遠端存取木馬', en: 'RokRAT remote access trojan' }, sources: [M('p. 95')] }
      ]
    },

    'moonstone-sleet': {
      ttps: [
        { id: 'T1204.002', name: { zh: '帶惡意的完整遊戲（DeTankWar）', en: 'Fully functional but malicious game (DeTankWar)' }, note: { zh: '以假公司 C.C. Waterfall 推廣，竊取裝置與帳號憑證。', en: 'Pushed through the fake firm C.C. Waterfall to steal device and account credentials.' }, sources: [M('p. 23')] },
        { id: 'T1486', name: { zh: '自製勒索軟體 FakePenny', en: 'Custom ransomware (FakePenny)' }, sources: ['other-microsoft-2024-moonstone'] }
      ],
      intel: [
        { date: '2025-06-30', sources: ['other-microsoft-2025-jasper-sleet'], summary: { zh: 'Microsoft 將 Moonstone Sleet 列為與 Jasper Sleet 手法相似、也從事詐騙求職的北韓群集之一。', en: 'Microsoft lists Moonstone Sleet among DPRK clusters that, like Jasper Sleet, pursue fraudulent employment with similar tools.' } }
      ]
    },

    'contagious-interview': {
      ttps: [
        { id: 'T1566.003', name: { zh: '假招募人員', en: 'Fake recruiters' }, sources: [M('p. 23'), M('pp. 36–38')] },
        { id: 'T1195.001', name: { zh: '假程式測驗夾帶惡意 npm 套件（BEAVERTAIL、INVISIBLE FERRET）', en: 'Coding tests with malicious npm packages (BEAVERTAIL, INVISIBLE FERRET)' }, sources: [M('p. 23'), M('p. 95')] },
        { id: 'T1204.004', name: { zh: 'ClickFix／ClickFake：誘使貼上執行指令', en: 'User Execution: Malicious Copy and Paste (ClickFix/ClickFake)' }, sources: [M('pp. 37–38')] }
      ]
    },

    'wagemole': {
      ttps: [
        { id: 'T1585', name: { zh: '假職缺廣告與技能測驗頁面', en: 'Fake job ads and skill-test pages' }, sources: [M('p. 23'), M('p. 38')] },
        { id: 'T1656', name: { zh: '以假身分應徵', en: 'Impersonation when applying for jobs' }, sources: [M('p. 38'), M('p. 64')] }
      ]
    },

    'rc-227': {
      intel: [
        { date: '2025-03-12', sources: ['dailynk-2025-03-lab227'], summary: { zh: 'Daily NK：命令於 2025-02 下旬經總參謀部下達，3-09 開始籌建。初期招募約 90 名頂尖大學與博士班電腦人才，全天候運作，研究繞過資安網路、AI 竊資工具、金融資產駭侵與情資自動化。', en: 'Daily NK: ordered in late February 2025 via the General Staff, with set-up beginning on 9 March. About 90 top university and PhD computer experts are to be recruited, and the center is to run around the clock researching security-bypass, AI-based data theft, financial-asset hacking and automated intelligence processing.' } }
      ]
    },

    'bureau-53': {
      legal: [{ kind: 'sanction', title: 'OFAC designation of Department 53 of the MND, Chonsurim and others (E.O. 13722)', date: '2025-01-16', jurisdiction: 'US', sources: ['ofac-2025-01-16'] }]
    },
    'chonsurim': {
      legal: [{ kind: 'sanction', title: 'OFAC designation (Treasury Targets IT Worker Network Generating Revenue for DPRK Weapons Programs)', date: '2025-01-16', jurisdiction: 'US', sources: ['ofac-2025-01-16'] }]
    },
    'chinyong': {
      legal: [
        { kind: 'sanction', title: 'OFAC designation of Chinyong Information Technology Cooperation Company', date: '2023-05-23', jurisdiction: 'US', sources: ['ofac-2023-05-23'] },
        { kind: 'sanction', title: 'OFAC designations of Chinyong subordinates Alis LLC and Pioneer Bencont Star Real Estate and team lead Jon Yon Gun (E.O. 13687)', date: '2024-03-27', jurisdiction: 'US', sources: ['ofac-2024-03-27'] },
        { kind: 'sanction', title: 'OFAC designations of Chinyong payment facilitators and front Shenyang Geumpungri (E.O. 13687)', date: '2025-08-27', jurisdiction: 'US', sources: ['ofac-2025-08-27'] }
      ],
      intel: [
        { date: '2025-08-27', sources: ['ofac-2025-08-27'], summary: { zh: '俄羅斯人 Vitaliy Andreyev 自 2024-12 起協助 Chinyong 將加密貨幣兌換為美元現金，合計近 60 萬美元。', en: 'Russian national Vitaliy Andreyev has helped convert nearly US$600,000 of crypto into US dollar cash for Chinyong since December 2024.' } }
      ]
    },
    'alias-llc': {
      legal: [{ kind: 'sanction', title: 'OFAC designation of Alis LLC (E.O. 13687)', date: '2024-03-27', jurisdiction: 'US', sources: ['ofac-2024-03-27'],
        summary: { zh: '財政部稱其 2021–2022 年向 Chinyong 支付逾 250 萬美元。', en: 'Treasury says it paid Chinyong more than US$2.5 million in 2021–2022.' } }]
    },
    'pioneer-bencont': {
      legal: [{ kind: 'sanction', title: 'OFAC designation of Pioneer Bencont Star Real Estate and team lead Jon Yon Gun (E.O. 13687)', date: '2024-03-27', jurisdiction: 'US', sources: ['ofac-2024-03-27'],
        summary: { zh: '財政部當時描述為設於阿聯、隸屬 Chinyong 的公司。', en: 'Treasury then described it as a UAE-based subordinate of Chinyong.' } }]
    },
    'shenyang-geumpungri': {
      legal: [{ kind: 'sanction', title: 'OFAC designation (E.O. 13687) as a Chinyong front', date: '2025-08-27', jurisdiction: 'US', sources: ['ofac-2025-08-27'] }]
    },
    'kmctc': {
      legal: [{ kind: 'sanction', title: 'OFAC designation of KMCTC and president U Yong Su (E.O. 13810)', date: '2025-11-04', jurisdiction: 'US', sources: ['ofac-2025-11-04'] }]
    }
  };

  // Jasper Sleet (Microsoft's name for the DPRK remote IT-worker activity as a whole) is not an agency and has no
  // single parent, so it is not drawn; its TTPs, legal actions and intel are folded into the IT-worker unit node.
  (function () {
    var J = E['jasper-sleet'], T = E['it-worker-unit-mid'];
    ['ttps', 'legal', 'intel', 'timeline'].forEach(function (k) { if (J[k]) T[k] = (T[k] || []).concat(J[k]); });
    delete E['jasper-sleet'];
  })();

  Object.keys(X).forEach(function (id) {
    if (!E[id]) throw new Error('entities-core enrichment: unknown id ' + id);
    Object.keys(X[id]).forEach(function (k) { E[id][k] = (E[id][k] || []).concat(X[id][k]); });
  });

  DPRK.addEntities(E);
})();

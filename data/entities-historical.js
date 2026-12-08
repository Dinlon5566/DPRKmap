/*
 * data/entities-historical.js — 時代 ①（2009 以前）與 ②（2009–2015）才出現、或只由歷史來源支撐的實體。
 * 擁有者：agent D。核心 id（rgb、gsd、kwp-cc、rc-110 …）由 agent C 擁有，
 * 本檔只用 DPRK.addPatch() 替它們補時間軸／法律行動／情資。
 *
 * 決定：
 * - 「Lab 110／110 號研究室」不另立 lab-110，直接用核心 id `rc-110`（Mandiant 2022 認為 110 研究所即
 *   Lab 110，並可能是 121 局擴編改組而來）；各時代以 label 覆寫名稱並標 disputed。
 * - 新增 _ids.md 沒有的 id：rgb-1st-bureau, rgb-2nd-bureau, rgb-5th-bureau, rgb-6th-bureau,
 *   ew-bureau, enemy-collapse-bureau, unit-31, unit-32, unit-56, computer-tech-research-lab, kcc-overseas。
 */
(function () {
  var HP = 'hp-2014-profiling-an-enigma';
  var CSIS = 'other-csis-2015-nk-cyber-ops';
  var ATP = 'army-atp-7-100-2-2020';
  var DOD12 = 'other-dod-2012-dprk';
  var DOD13 = 'other-dod-2013-dprk';
  var MAND = 'mandiant-2022-not-so-lazarus';
  var CW = 'other-computerworld-2014-12-19';
  var R180 = 'reuters-2017-unit-180';
  var CRS = 'other-crs-r44912-2017';

  DPRK.addEntities({
    // ───────────── 國家機關 ─────────────
    'ndc': {
      names: { zh: '國防委員會', en: 'National Defence Commission', ko: '국방위원회' },
      short: { zh: '國防委員會', en: 'NDC' },
      aliases: ['NDC', 'National Defense Commission'],
      category: 'organ',
      descriptions: {
        zh: '1992 年憲法將軍隊統帥權由主席移交國防委員會，金正日以國防委員長身分直接掌控軍隊。國防委員會名義上監督國家安全保衛部、人民保安省、人民武力部與人民軍，其中人民武力部後來改稱人民武力省。2012 年 4 月金正恩出任新設的「第一委員長」。2016 年 6 月，國防委員會由另一個機構國務委員會取代。',
        en: 'The 1992 constitution moved command of the armed forces from the president to the NDC, through which Kim Jong Il ruled as chairman. The NDC nominally oversaw the State Security Department, the Ministry of People\'s Security, the Ministry of People\'s Armed Forces and the KPA. Kim Jong Un became its newly created "first chairman" in April 2012. In June 2016 it was replaced by a separate body, the State Affairs Commission.'
      },
      dissolved: '2016-06',
      sources: [HP, DOD12, DOD13],
      timeline: [
        { date: '2009-02', zh: '前勞動黨作戰部長吳克烈出任國防委員會副委員長，名義上分管新成立的偵察總局。', en: 'O Kuk-ryol, former director of the KWP Operations Department, becomes NDC vice-chairman, nominally overseeing the new RGB.', sources: [{ id: CSIS, loc: 'p.37' }], confidence: 'reported' },
        { date: '2012-04', zh: '金正日被追封「永遠的委員長」，金正恩出任第一委員長。', en: 'Kim Jong Il is named "eternal chairman", and Kim Jong Un becomes first chairman.', sources: [{ id: DOD12, loc: 'p.19' }], confidence: 'confirmed' }
      ]
    },
    'cabinet': {
      names: { zh: '內閣', en: 'Cabinet', ko: '내각' },
      category: 'organ',
      descriptions: {
        zh: '北韓行政機構，轄下有中央科學技術情報院、電子工業省、郵電省等與資訊基礎建設相關的部門。朝鮮電腦中心（KCC）2003 年升格為內閣直屬的「第 3 工業總局」。',
        en: 'The DPRK executive branch, which runs IT-infrastructure bodies such as the Central Scientific and Technological Information Agency, the Ministry of Electronics Industry and the Ministry of Posts and Telecommunications. In 2003 the Korea Computer Center was raised to the "3rd Industrial General Bureau" directly under the Cabinet.'
      },
      sources: [HP, { id: CSIS, loc: 'p.54' }]
    },

    // ───────────── 2009 年併入偵察總局的前身 ─────────────
    'operations-dept': {
      names: { zh: '勞動黨作戰部', en: 'KWP Operations Department', ko: '작전부' },
      short: { zh: '作戰部', en: 'Operations Dept.' },
      aliases: ['Operations Bureau'],
      category: 'organ',
      descriptions: {
        zh: '勞動黨中央負責對南滲透、突擊作戰與海外人員情報的部門，1989 年起由吳克烈主持近 20 年。414 與 128 聯絡所原是其情報支援單位。2009 年 2 月併入偵察總局，一般認為成為偵察總局的第 1 局，即作戰局。',
        en: 'The KWP Central Committee department in charge of infiltration into the South, commando operations and HUMINT abroad, led by O Kuk-ryol for almost 20 years from 1989. The 414 and 128 Liaison Offices began as its intelligence-support units. Merged into the RGB in February 2009, reportedly becoming its 1st Bureau, the Operations Bureau.'
      },
      dissolved: '2009-02',
      sources: [{ id: CSIS, loc: 'pp.38–39, 43' }, 'ofac-2010-08-30-factsheet'],
      related: ['rgb', 'rgb-1st-bureau', 'liaison-414']
    },
    'office-35': {
      names: { zh: '勞動黨 35 號室', en: 'KWP Office 35', ko: '35호실' },
      short: { zh: '35 號室', en: 'Office 35' },
      aliases: ['Unit 35', 'Central Party Investigative Group', 'External Investigations and Intelligence Department'],
      category: 'organ',
      descriptions: {
        zh: '勞動黨的海外情報機構，被形容為「主要情報機關」，參與綁架與秘密行動。HP 2014 年的報告引述二手資料，稱 35 號室負責網路人員的技術教育訓練。2009 年 2 月併入偵察總局，據報成為第 3 局。',
        en: 'The party\'s foreign-intelligence office, described as "the main intelligence service" and involved in abductions and covert action. HP\'s 2014 report, citing secondary sources, says it trained cyber personnel. Merged into the RGB in February 2009, reportedly as the 3rd Bureau.'
      },
      dissolved: '2009-02',
      sources: [{ id: CSIS, loc: 'p.39' }, { id: HP, loc: 'p.24' }],
      related: ['rgb', 'third-bureau']
    },
    'kpa-recon-bureau': {
      names: { zh: '人民軍偵察局', en: 'KPA Reconnaissance Bureau', ko: '정찰국' },
      short: { zh: '偵察局', en: 'Recon. Bureau' },
      aliases: ['MPAF Reconnaissance Bureau'],
      category: 'organ',
      descriptions: {
        zh: '人民軍的情報與特種作戰機關，常稱「人民武力部偵察局」。1968 年青瓦台襲擊等行動即出自其轄下。偵察局的無線電／技術單位與總參謀部電子戰局、通信局協作。2009 年 2 月偵察局成為偵察總局的核心，據報改為第 2 局，技術單位則成為第 6 局。偵察總局局長金英哲原是偵察局副局長。',
        en: 'The KPA\'s intelligence and special-operations organ, often styled the "MPAF Reconnaissance Bureau". It was behind the 1968 Blue House raid among other operations. Its radio/technical unit worked with the GSD Electronic Warfare and Communications Bureaus. In February 2009 it became the core of the RGB, reportedly as the 2nd Bureau, with its technical unit becoming the 6th. RGB chief Kim Yong Chol had been its deputy director.'
      },
      dissolved: '2009-02',
      sources: [{ id: CSIS, loc: 'pp.35–39' }, ATP],
      related: ['rgb', 'rgb-2nd-bureau', 'rgb-6th-bureau']
    },

    // ───────────── 偵察總局各局（2009 起） ─────────────
    'rgb-1st-bureau': {
      names: { zh: '偵察總局第 1 局（作戰局）', en: 'RGB 1st Bureau (Operations)' },
      short: { zh: '第 1 局', en: '1st Bureau' },
      category: 'organ',
      descriptions: {
        zh: '據 Bermudez（2010）與 CSIS（2015），第 1 局由勞動黨作戰部改編而來，負責滲透與突擊作戰。414、128 聯絡所被列於其下，以網路手段支援對南情報網聯絡。',
        en: 'Per Bermudez (2010) and CSIS (2015), formed from the KWP Operations Department and responsible for infiltration and commando operations. The 414 and 128 Liaison Offices are placed under it, using cyber means to support contact with spy networks in the South.'
      },
      founded: '2009-02',
      sources: [{ id: CSIS, loc: 'pp.38–39, 43' }, MAND]
    },
    'rgb-2nd-bureau': {
      names: { zh: '偵察總局第 2 局（偵察局）', en: 'RGB 2nd Bureau (Reconnaissance)' },
      short: { zh: '第 2 局', en: '2nd Bureau' },
      category: 'organ',
      descriptions: {
        zh: '據報由人民軍偵察局改編，承接其偵察與特種作戰任務。',
        en: 'Reportedly formed from the KPA Reconnaissance Bureau, inheriting its reconnaissance and special-operations missions.'
      },
      founded: '2009-02',
      sources: [{ id: CSIS, loc: 'pp.38–39' }, MAND]
    },
    'rgb-5th-bureau': {
      names: { zh: '偵察總局第 5 局（南北對話）', en: 'RGB 5th Bureau (Inter-Korean Affairs)' },
      short: { zh: '第 5 局', en: '5th Bureau' },
      category: 'organ',
      descriptions: {
        zh: '負責南北對話與對南事務。Mandiant（2022）將 Kimsuky 歸於此局，但此為事後回溯的判斷。2013 年 Kimsuky 首次被披露時，並無任何單位歸屬。',
        en: 'Handles inter-Korean dialogue and South Korea affairs. Mandiant (2022) assigns Kimsuky to this bureau, but that is a retrospective judgement. No unit attribution existed when Kimsuky was first exposed in 2013.'
      },
      founded: '2009-02',
      sources: [{ id: CSIS, loc: 'pp.38–39' }, MAND, DOD13]
    },
    'rgb-6th-bureau': {
      names: { zh: '偵察總局第 6 局（技術局）', en: 'RGB 6th Bureau (Technical)' },
      short: { zh: '第 6 局', en: '6th Bureau' },
      category: 'organ',
      descriptions: {
        zh: 'CSIS 2015 年的報告引述 Bermudez 受訪內容，指出第 6 局由原人民軍偵察局的無線電／技術單位改編。美國國防部 2013 年報告稱偵察總局有一個局負責「技術與網路」。ATP 7-100.2 提到的「偵察總局技術／無線電部」可能即此單位。',
        en: 'Bermudez, interviewed for the 2015 CSIS report, says it was formed from the old KPA Reconnaissance Bureau\'s radio/technical unit. The 2013 DoD report says one RGB bureau handles "technology and cyber". The "RGB Technical/Radio Department" in ATP 7-100.2 is probably this unit.'
      },
      founded: '2009-02',
      sources: [{ id: CSIS, loc: 'pp.38–40' }, DOD13, { id: ATP, loc: 'para. E-3' }, MAND]
    },

    // ───────────── 網路單位（命名混亂區） ─────────────
    'unit-121': {
      names: { zh: '121 局（121 部隊）', en: 'Bureau 121 (Unit 121)' },
      short: { zh: '121 局', en: 'Bureau 121' },
      aliases: ['Unit 121', 'Cyber Warfare Guidance Bureau', 'Cyber Warfare Guidance Unit', 'Technical Reconnaissance Unit'],
      category: 'organ',
      descriptions: {
        zh: '最常被點名的北韓駭客單位，任務涵蓋攻防、網路諜報與網路犯罪。韓國媒體稱其正式名稱為「電子偵察局網路戰指導局」，「指導局」意味由最高司令官親自督導。最早的稱呼是 121 部隊。一個可信度低的部落格稱，121 部隊在 1998 年由軍方成立。2009 年整併後，121 局歸偵察總局管轄，CSIS 稱其為第 7 個局。據報總部在平壤，並以瀋陽七寶山飯店為據點之一。',
        en: 'The most-cited DPRK hacking unit, with missions spanning offence, defence, cyber espionage and cybercrime. South Korean media give its formal name as the "Electronic Reconnaissance Bureau Cyber Warfare Guidance Bureau". The words "guidance bureau" imply personal oversight by the supreme commander. It was originally called Unit 121. A low-reliability blog claims the military created it in 1998. After the 2009 merger it sat under the RGB, and CSIS calls it a seventh bureau. Reportedly headquartered in Pyongyang, with the Chilbosan Hotel in Shenyang among its bases.'
      },
      sources: [{ id: HP, loc: 'pp.22–23' }, { id: CSIS, loc: 'pp.38, 41' }, { id: ATP, loc: 'para. 9-103, E-4' }, CRS, 'other-defensetech-2007-unit-121'],
      timeline: [
        { date: '1998', zh: '據 Defense Tech 部落格，121 部隊由北韓軍方成立，但並無官方佐證。', en: 'Per the Defense Tech blog, the DPRK military creates Unit 121. No official source corroborates this.', sources: ['other-defensetech-2007-unit-121'], confidence: 'disputed' },
        { date: '2006-07', zh: '據報 121 部隊入侵南韓與美軍系統，時間與北韓試射飛彈重疊。', en: 'Unit 121 reportedly breaches South Korean and US military systems, coinciding with DPRK missile tests.', sources: [{ id: HP, loc: 'p.47' }], confidence: 'reported' },
        { date: '2010', zh: 'ATP 7-100.2 稱 121 局 2010 年已有至少 1,000 名精英駭客。', en: 'ATP 7-100.2 says Bureau 121 fielded at least 1,000 elite hackers by 2010.', sources: [{ id: ATP, loc: 'para. 9-103' }], confidence: 'reported' },
        { date: '2013-05', zh: '脫北者團體 NKIS 稱擴編後的 121 局在平壤龍城區新建總部，但衛星影像未能證實。', en: 'Defector group NKIS claims an expanded Bureau 121 gets a new HQ in Ryongsong District, Pyongyang, though satellite imagery has not confirmed it.', sources: [{ id: CSIS, loc: 'p.41' }], confidence: 'disputed' }
      ],
      intel: [
        { date: '2014-08', sources: [{ id: HP, loc: 'pp.22–23' }], summary: { zh: 'HP 將 121 部隊列為偵察總局兩個已知網路單位之一，具情報與攻擊兩部門，並在中國瀋陽設指揮所。', en: 'HP lists Unit 121 as one of two identified RGB cyber units, with intelligence and attack components and a command post in Shenyang, China.' } },
        { date: '2015-12', sources: [{ id: CSIS, loc: 'p.41' }], summary: { zh: 'CSIS：121 局是偵察總局最重要的網路單位。據韓媒報導，金英哲親自下令攻擊 Sony。', en: 'CSIS: Bureau 121 is the RGB\'s most important cyber unit. Korean media report that Kim Yong Chol personally ordered the Sony attack.' } },
        { date: '2020-07', sources: [{ id: ATP, loc: 'para. E-4' }], summary: { zh: '美國陸軍稱 121 局逾 6,000 人，下轄約 1,600 人的 Andariel、約 1,700 人的 Bluenoroff、電子戰干擾團與 Lazarus。', en: 'The US Army says Bureau 121 has over 6,000 members, with Andariel at about 1,600, Bluenoroff at about 1,700, an EW jamming regiment and Lazarus beneath it.' } }
      ],
      related: ['rc-110', 'unit-91', 'unit-180', 'lazarus']
    },
    'unit-91': {
      names: { zh: '91 號室', en: 'No. 91 Office' },
      short: { zh: '91 號室', en: 'Office 91' },
      aliases: ['Unit 91', 'Office 91'],
      category: 'organ',
      descriptions: {
        zh: 'HP 與 Computerworld 2014 年均稱 91 號室是偵察總局的駭客單位，位於平壤萬景台區。Computerworld 更指出該處可能是北韓駭客行動的總部。除此之外幾乎未見獨立佐證，與 121 局的關係不明。',
        en: 'HP and Computerworld, both in 2014, describe it as an RGB hacking unit in Pyongyang\'s Mangyongdae district. Computerworld calls it possibly the headquarters of North Korean hacking. Beyond that there is little independent corroboration, and its relation to Bureau 121 is unclear.'
      },
      sources: [{ id: HP, loc: 'pp.22–23' }, CW]
    },
    'unit-180': {
      names: { zh: '180 部隊', en: 'Unit 180' },
      category: 'organ',
      descriptions: {
        zh: '路透社 2017 年引述 2004 年脫北的前北韓電腦學教授金興光，報導 180 部隊隸屬偵察總局，專門入侵金融機構籌措外匯。這些駭客多以貿易公司或合資企業員工身分在海外活動。美國分析師 Michael Madden 稱 180 部隊是北韓情報體系眾多精英網路單位之一。並無政府或聯合國文件證實此番號，成立時間不詳。',
        en: 'In 2017 Reuters, citing Kim Heung-kwang, a former DPRK computer-science professor who defected in 2004, reported that Unit 180 belongs to the RGB and hacks financial institutions to raise hard currency. Its hackers work abroad as staff of trading firms or joint ventures. US analyst Michael Madden called it one of many elite cyber units in the DPRK intelligence community. No government or UN document confirms the designation, and its founding date is unknown.'
      },
      sources: [R180],
      intel: [
        { date: '2017-05-21', sources: [R180], summary: { zh: '金興光：180 部隊負責駭入金融機構提款。他的部分學生後來進入「戰略網路司令部」。', en: 'Kim Heung-kwang: Unit 180 breaches financial institutions to withdraw money. Some of his former students joined the "Strategic Cyber Command".' } }
      ],
      related: ['unit-121', 'rgb']
    },
    'computer-tech-research-lab': {
      names: { zh: '電腦技術研究所', en: 'Computer Technology Research Lab' },
      category: 'organ',
      descriptions: {
        zh: '2013 年 3 月，南韓國情院長南在俊在國會聽證中點名電腦技術研究所，與 110 研究所（當時稱「110 號研究室」）並列為具有破壞金融機構能力的偵察總局駭客單位。此名稱由 CSIS 從韓文直譯而來。據 New Focus 報導，負責人是一名 1997 年的美林畢業生，曾任職 KCC，團隊源自美林大學的小型研究組。這些說法，包括報導中的負責人姓名，均未經證實。',
        en: 'Named by NIS director Nam Jae-joon at a March 2013 National Assembly hearing, alongside the 110 Research Center (then called "Lab 110"), as an RGB unit capable of destructive attacks on financial institutions. The name is CSIS\'s direct translation of the Korean. New Focus reported that it is led by a 1997 Mirim graduate who had worked at the KCC, and that it grew out of a small research team at Mirim. None of this, including the leader\'s name given by New Focus, has been verified.'
      },
      sources: [{ id: CSIS, loc: 'pp.42–43' }],
      related: ['rc-110', 'mirim-college', 'kcc']
    },

    // ───────────── 總參謀部的網路／電子戰單位 ─────────────
    'command-automation-bureau': {
      names: { zh: '總參謀部指揮自動化局', en: 'GSD Command Automation Bureau' },
      short: { zh: '指揮自動化局', en: 'Command Automation Bureau' },
      category: 'organ',
      descriptions: {
        zh: '1990 年代初北韓領導層分析波斯灣戰爭後在總參謀部成立，負責電腦網路作戰、惡意程式開發與尋找漏洞。據金興光，指揮自動化局督導陸海空軍與輕步兵軍團的「偵察單位與研究所」。韓國統一研究院 2009 年報告列出其下的 31、32、56 部隊。',
        en: 'Set up under the General Staff in the early 1990s after the DPRK leadership studied the Gulf War. It conducts computer network operations, malware development and vulnerability research. According to Kim Heung-kwang it oversees the "reconnaissance units and research labs" of the army, navy, air force and light-infantry corps. A 2009 Korea Institute for National Unification report lists Units 31, 32 and 56 under it.'
      },
      sources: [{ id: CSIS, loc: 'p.47' }, { id: ATP, loc: 'para. E-3' }]
    },
    'unit-31': {
      names: { zh: '31 部隊', en: 'Unit 31' },
      category: 'organ',
      descriptions: {
        zh: 'CSIS 引述韓國統一研究院 2009 年的報告，指出 31 部隊為指揮自動化局下約 50–60 名軍官的單位，負責惡意程式開發。2014 年 NKIS 稱 31 部隊人員被調派支援偵察總局竊取彈頭小型化資料的任務。',
        en: 'A Command Automation Bureau unit of some 50–60 officers responsible for malware development, according to a 2009 KINU report cited by CSIS. NKIS said in 2014 its staff were pulled into an RGB mission to steal warhead-miniaturisation data.'
      },
      sources: [{ id: CSIS, loc: 'p.47' }]
    },
    'unit-32': {
      names: { zh: '32 部隊', en: 'Unit 32' },
      category: 'organ',
      descriptions: {
        zh: '指揮自動化局下負責軍用軟體開發的單位，見於 CSIS 引述的韓國統一研究院 2009 年報告。',
        en: 'A Command Automation Bureau unit that develops military software, according to a 2009 KINU report cited by CSIS.'
      },
      sources: [{ id: CSIS, loc: 'p.47' }]
    },
    'unit-56': {
      names: { zh: '56 部隊', en: 'Unit 56' },
      category: 'organ',
      descriptions: {
        zh: '指揮自動化局下負責軍事指揮管制軟體開發的單位，見於 CSIS 引述的韓國統一研究院 2009 年報告。',
        en: 'A Command Automation Bureau unit that develops military command-and-control software, according to a 2009 KINU report cited by CSIS.'
      },
      sources: [{ id: CSIS, loc: 'p.47' }]
    },
    'ew-bureau': {
      names: { zh: '總參謀部電子戰局', en: 'GSD Electronic Warfare Bureau' },
      short: { zh: '電子戰局', en: 'EW Bureau' },
      category: 'organ',
      descriptions: {
        zh: '1980 年代中期依金正日指示成立，管理並訓練人民軍所有電子戰與信號情報資產，與通信局、指揮自動化局及偵察總局技術部協作。2010–2012 年曾干擾南韓 GPS，並在延坪島砲擊時干擾雷達。美林大學即為培養其軍官而設。',
        en: 'Created in the mid-1980s on Kim Jong Il\'s orders to administer and train all KPA electronic-warfare and SIGINT assets, coordinating with the Communications Bureau, the Command Automation Bureau and the RGB technical department. It jammed South Korean GPS in 2010–2012 and radars during the Yeonpyeong shelling. Mirim College was founded to train its officers.'
      },
      sources: [{ id: CSIS, loc: 'pp.38, 49–51' }, { id: ATP, loc: 'para. E-3' }]
    },
    'enemy-collapse-bureau': {
      names: { zh: '敵軍瓦解工作局', en: 'Enemy Collapse Sabotage Bureau' },
      short: { zh: '敵工局', en: 'Enemy Collapse Bureau' },
      aliases: ['Enemy Attack Bureau', '563rd Army Unit'],
      category: 'organ',
      descriptions: {
        zh: '心理戰與資訊戰機關，約三個旅、共 2,000 人，平時任務是吸收南韓協力者、散布宣傳。敵工局的隸屬有爭議。媒體多將其列於總參謀部之下，也有學者認為該局在 1965 年已移轉至總政治局之下。',
        en: 'A psychological- and information-warfare organ of about three brigades, some 2,000 personnel, whose peacetime mission is recruiting collaborators in the South and spreading propaganda. Its placement is disputed. Media usually place it under the GSD, while some scholars say it was transferred to the General Political Bureau in 1965.'
      },
      sources: [{ id: CSIS, loc: 'pp.47–49' }]
    },
    'unit-204': {
      names: { zh: '204 部隊', en: 'Unit 204' },
      category: 'organ',
      descriptions: {
        zh: '網路心理戰單位，透過網路散布反南韓宣傳。多數韓國來源將 204 部隊列於敵軍瓦解工作局之下。脫北者金興光表示，北韓 1995 年在總參謀部下成立敵工局的 204 部隊，但 CSIS 指出，無法確定其所指為 204 部隊或敵工局本身。韓國《統一政策研究》2023 年刊載的論文指出 204 部隊成立於 1999 年，約 200 人。HP 與 Computerworld 2014 年將 204 部隊列於勞動黨之下，HP 具體寫作「統一局作戰部」。CSIS 認為 204 部隊屬心理戰，而非破壞性網路作戰。',
        en: 'An online psychological-warfare unit that spreads anti-South propaganda. Most South Korean sources place it under the Enemy Collapse Sabotage Bureau. Defector Kim Heung-kwang says the DPRK created the bureau\'s Unit 204 under the General Staff in 1995, though CSIS notes it is unclear whether he meant the unit or the bureau itself. A 2023 paper in KINU\'s journal Unification Policy Studies dates the unit to 1999, with about 200 personnel. HP and Computerworld, both in 2014, place it under the Workers\' Party, which HP specifies as the "Unification Bureau\'s Operations Department". CSIS treats it as psychological rather than disruptive cyber warfare.'
      },
      sources: [{ id: CSIS, loc: 'pp.47–49' }, { id: HP, loc: 'p.24' }, CW, { id: 'other-kinu-2023-cyber-strategy', loc: 'p.330' }]
    },

    // ───────────── IT 機構 ─────────────
    'kcc': {
      names: { zh: '朝鮮電腦中心', en: 'Korea Computer Center' },
      short: { zh: 'KCC', en: 'KCC' },
      aliases: ['KCC', '3rd Industrial General Bureau'],
      category: 'it',
      descriptions: {
        zh: '北韓最主要的國營 IT 研發中心，1990 年 10 月 24 日由金正男主導在平壤創設，產品包括紅星 OS、光明內網與三池淵平板。南韓國情院 2005 年評估，KCC 原是國家安全保衛部指導下蒐集海外戰略情報的「控制塔」。2003 年升格為內閣直屬的第 3 工業總局。人員從 2001 年約 850 人增至 2006 年約 1,200 人，設 11 個地區中心與 8–9 個生產中心，並在中國、德國、敘利亞、阿聯設分支。HP 稱 KCC 也監控外國網站、從事技術偵察與秘密網路行動。2015 年初改組，大部分人員併入 313 總局，本體改名國家資訊技術局。',
        en: 'The DPRK\'s leading state IT R&D centre, founded in Pyongyang on 24 October 1990 at Kim Jong Nam\'s initiative. Its products include Red Star OS, the Kwangmyong intranet and the Samjiyon tablet. South Korea\'s NIS assessed in 2005 that it was originally a "control tower" for collecting strategic foreign intelligence under State Security Department guidance. Raised to the Cabinet\'s 3rd Industrial General Bureau in 2003. Staff grew from about 850 in 2001 to about 1,200 in 2006, with 11 regional and 8–9 production centres and branches in China, Germany, Syria and the UAE. HP says it also monitors foreign websites and conducts technical reconnaissance and clandestine cyber operations. Reorganised in early 2015, when most staff moved to the 313 General Bureau and the core was renamed the State Information Technology Bureau.'
      },
      founded: '1990-10-24',
      sources: [{ id: CSIS, loc: 'pp.53–56' }, { id: HP, loc: 'p.13' }, { id: 'msmt-2025-2', loc: 'pp. 20–21' }],
      timeline: [
        { date: '1990-10-24', zh: 'KCC 成立。', en: 'The KCC is founded.', sources: [{ id: CSIS, loc: 'p.53' }], confidence: 'reported' },
        { date: '2003', zh: '升格為內閣直屬的「第 3 工業總局」。', en: 'Raised to the "3rd Industrial General Bureau" directly under the Cabinet.', sources: [{ id: CSIS, loc: 'p.54' }], confidence: 'reported' },
        { date: '2011-08', zh: '南韓檢方起訴向在中國的北韓駭客購買遊戲外掛的南韓人。這些駭客受金日成、金策大學訓練後，派至 KCC 與 39 號室下的綾羅島資訊中心。', en: 'South Korean prosecutors indict South Koreans who bought game-hacking tools from North Korean hackers in China. The hackers had trained at Kim Il Sung and Kim Chaek universities before being posted to the KCC and Office 39\'s Neungrado Information Center.', sources: [{ id: CSIS, loc: 'pp.54–55' }, { id: HP, loc: 'p.29' }], confidence: 'reported' },
        { date: '2015', zh: 'KCC 一分為三：大部分人員併入 313 總局，部分併入後來成為平壤資訊技術局的平壤資訊中心，本體改名國家資訊技術局。', en: 'The KCC is split three ways: most staff go to the 313 General Bureau, some to the Pyongyang Information Center, later the PITB, and the remainder is renamed the State IT Bureau.', sources: [{ id: 'msmt-2025-2', loc: 'p. 20' }], confidence: 'reported' }
      ],
      intel: [
        { date: '2014-08', sources: [{ id: HP, loc: 'p.13' }], summary: { zh: 'HP：KCC 除研發外也監控外國政府與企業網站、對外國系統做技術偵察，並曾作為秘密網路行動的指揮中心。', en: 'HP: beyond R&D, the KCC monitors foreign government and business websites, performs technical reconnaissance of foreign systems, and has served as a command centre for clandestine cyber operations.' } },
        { date: '2015-12', sources: [{ id: CSIS, loc: 'p.55' }], summary: { zh: 'CSIS：2011 年遊戲外掛案顯示 KCC 若非直接支援攻擊行動，即是被其他網路單位用作海外掩護身分。', en: 'CSIS: the 2011 game-hacking case shows the KCC either supports offensive cyber missions or serves as cover affiliation for other cyber units abroad.' } }
      ],
      related: ['kcc-overseas', 'pic', 'gb-313', 'state-it-bureau', 'pitb', 'office-39']
    },
    'kcc-overseas': {
      names: { zh: 'KCC 海外分支', en: 'KCC overseas branches' },
      aliases: ['KCC Europe', 'Shinheung Trading Company'],
      category: 'it',
      descriptions: {
        zh: 'KCC 在中國、德國、敘利亞、阿聯設有分支或合資企業，德國的 KCC Europe 一度代管 .kp 網域。KCC 也經營對外貿易公司「新興貿易」。在日朝鮮總聯合會成立 Unikotech 在海外銷售 KCC 產品。這些據點是北韓早期海外 IT 與外匯活動的原型。',
        en: 'The KCC kept branches or joint ventures in China, Germany, Syria and the UAE. KCC Europe in Germany once administered the .kp domain. The KCC also ran a foreign-trade company, Shinheung Trading. Chongryon in Japan set up Unikotech to sell KCC products abroad. These outposts were early prototypes of North Korea\'s overseas IT and hard-currency activity.'
      },
      sources: [{ id: HP, loc: 'pp.13, 25' }, { id: CSIS, loc: 'pp.53–54' }],
      related: ['kcc']
    },
    'pic': {
      names: { zh: '平壤資訊中心', en: 'Pyongyang Informatics Center' },
      short: { zh: 'PIC', en: 'PIC' },
      aliases: ['PIC', 'Pyongyang Information Center'],
      category: 'it',
      descriptions: {
        zh: '1986 年 7 月成立於平壤普通江區，仿照大阪經濟法科大學的資訊中心，專攻軟體，代表作有倉德文書處理與檀君語言處理。人員從 7 人擴大到約 520 人，在新加坡與日本設辦事處。2001–2011 年與南韓企業在丹東合營 Hana Program Center。CSIS 未發現其從事惡意活動的證據。2015 年 KCC 改組時吸收部分人員，後成為平壤資訊技術局（PITB）前身。',
        en: 'Founded in July 1986 in Pyongyang\'s Pothonggang district, modelled on the information centre of the Osaka University of Economics and Law, and focused on software such as the Changdok word processor and Dangun language processing. It grew from 7 to about 520 staff, kept offices in Singapore and Japan, and co-ran the Hana Program Center in Dandong with South Korean firms in 2001–2011. CSIS found no evidence of malicious activity. It absorbed part of the KCC in 2015 and became the forerunner of the Pyongyang Information Technology Bureau (PITB).'
      },
      founded: '1986-07',
      sources: [{ id: CSIS, loc: 'p.57' }, 'msmt-2025-2'],
      related: ['kcc', 'pitb']
    },

    // ───────────── 大學 ─────────────
    'mirim-college': {
      names: { zh: '美林大學（金日軍事大學）', en: 'Mirim College (Kim Il Military University)', ko: '미림대학' },
      short: { zh: '美林大學', en: 'Mirim College' },
      aliases: ['Command Automation University', 'Kim Il Military University', 'Kim-il Military College', 'Mirim University'],
      category: 'university',
      descriptions: {
        zh: '1986 年由吳克烈主導成立，為新設的總參謀部電子戰局培養電子戰軍官。美林大學又稱指揮自動化大學，後改名金日軍事大學。課程含指揮自動化、程式設計、自動化偵察與電子戰，每期約 100 名學生五年制。ATP 7-100.2 稱截至 2009 年每年為人民軍培養約 100 名駭客。\n\n成立年份有衝突：CSIS 與 HP 寫 1986 年，OFAC 2023 制裁公告則寫「成立於 1981 年」。上方的成立年份暫採 1986。',
        en: 'Founded in 1986 under O Kuk-ryol\'s lead to train electronic-warfare officers for the newly created GSD Electronic Warfare Bureau. It was also called the Command Automation University and was later renamed Kim Il Military University. Courses cover command automation, programming, automated reconnaissance and EW, with cohorts of about 100 on a five-year course. ATP 7-100.2 says that as of 2009 it graduated about 100 hackers a year for the KPA.\n\nThe founding year is disputed: CSIS and HP give 1986, while OFAC\'s 2023 designation says it was "established 1981". The founding year shown above uses 1986 for now.'
      },
      founded: '1986',
      sources: [{ id: CSIS, loc: 'pp.38, 46' }, { id: HP, loc: 'pp.41–42' }, { id: ATP, loc: 'para. 9-103' }, CRS]
    },
    'kim-chaek-univ': {
      names: { zh: '金策工業綜合大學', en: 'Kim Chaek University of Technology', ko: '김책공업종합대학' },
      short: { zh: '金策工大', en: 'Kim Chaek Univ.' },
      category: 'university',
      descriptions: {
        zh: '1948 年成立，1990 年代末重整電腦課程，2002 年設有電腦科學、資訊科學技術與機械科學三個學院。金策工大開發過用於隱寫的影像處理軟體 SGVision。KCC 在校內設訓練中心，學校也是網路人員的主要來源之一。',
        en: 'Founded in 1948, it restructured its computing courses in the late 1990s and by 2002 had colleges of computer science, information science and technology, and machine science. It developed SGVision, image software used for steganography. The KCC runs a training centre there, and the university is a main source of cyber personnel.'
      },
      founded: '1948',
      sources: [{ id: HP, loc: 'p.41' }, { id: CSIS, loc: 'pp.52–53, 55' }, CRS]
    },
    'kim-il-sung-univ': {
      names: { zh: '金日成綜合大學', en: 'Kim Il Sung University', ko: '김일성종합대학' },
      short: { zh: '金日成大學', en: 'Kim Il Sung Univ.' },
      category: 'university',
      descriptions: {
        zh: '電腦中心成立於 1985 年，電腦科學學院則在「科學之年」1999 年設立。校方開發過防毒與硬碟保護軟體、兵棋程式等。與金策工大同為網路人員的主要來源。',
        en: 'Its computer centre opened in 1985 and a College of Computer Science followed in 1999, the "Year of Science". The university has produced antivirus and disk-protection software and a war-game program. Along with Kim Chaek, a main source of cyber personnel.'
      },
      sources: [{ id: HP, loc: 'p.41' }, { id: CSIS, loc: 'pp.52, 55' }, CRS]
    },

    // ───────────── 黨的機關 ─────────────
    'ufd': {
      names: { zh: '統一戰線部', en: 'United Front Department', ko: '통일전선부' },
      short: { zh: '統戰部', en: 'UFD' },
      aliases: ['UFD'],
      category: 'organ',
      descriptions: {
        zh: '勞動黨中央部門，公開在南韓扶植亞太和平委員會、民族和解協議會等親北團體，並主管南北對話。Mandiant 稱其網路部門經營「網軍」從事線上影響行動，據稱盜用南韓帳號張貼約 6.8 萬則宣傳。',
        en: 'A KWP Central Committee department that overtly fosters pro-North groups in South Korea, such as the Korea Asia-Pacific Peace Committee and the National Reconciliation Council, and manages inter-Korean dialogue. Mandiant says its cyber element runs an "army of cyber trolls" for influence operations, allegedly hijacking South Korean accounts to post some 68,000 propaganda items.'
      },
      sources: [{ id: DOD13, loc: 'p.13' }, { id: HP, loc: 'p.24' }, MAND]
    },
    'bureau-225': {
      names: { zh: '225 局', en: '225th Bureau' },
      aliases: ['Office 225'],
      category: 'organ',
      descriptions: {
        zh: '負責訓練間諜、滲透南韓、建立地下政黨以煽動動亂。這屬於傳統情報與心理戰角色，而非網路單位。HP 將 225 局列於勞動黨「統一局」之下。',
        en: 'Responsible for training agents, infiltrating South Korea and setting up underground parties to foment unrest. This is a traditional intelligence and psy-ops role rather than a cyber unit. HP places it under the party\'s "Unification Bureau".'
      },
      sources: [{ id: DOD13, loc: 'p.13' }, { id: HP, loc: 'pp.24, 26' }]
    },

    // ───────────── 群集 ─────────────
    'lazarus': {
      names: { zh: 'Lazarus Group', en: 'Lazarus Group' },
      aliases: ['HIDDEN COBRA', 'Guardians of Peace', 'DarkSeoul gang'],
      category: 'apt',
      descriptions: {
        zh: '資安業者對 2009 年起一連串北韓攻擊的總稱，名稱來自 Novetta 2016 年的「Operation Blockbuster」報告。這些攻擊包括 2009 年七七 DDoS、Operation Troy、2013 年 3·20 DarkSeoul 抹除攻擊與 2014 年 Sony Pictures 攻擊。至於 Lazarus 隸屬何單位，各來源說法不同。美國司法部 2018 年起訴書稱此團隊經朝鮮博覽會合資公司連結到「110 號研究室（Lab 110）」，即今 110 研究所。ATP 7-100.2 則將 Lazarus 列為 121 局下的子團體。今日多視為傘狀名稱，並非單一單位。',
        en: 'The security industry\'s umbrella label for a string of North Korean attacks since 2009, named by Novetta\'s "Operation Blockbuster" report in 2016. It covers the July 2009 DDoS, Operation Troy, the 20 March 2013 DarkSeoul wiper attack and the 2014 Sony Pictures attack. Sources differ on which unit Lazarus belongs to. The 2018 DOJ complaint ties the team, via Chosun Expo, to "Lab 110", today\'s 110 Research Center. ATP 7-100.2 instead lists Lazarus as a sub-group of Bureau 121. Today it is generally treated as an umbrella term rather than a single unit.'
      },
      sources: ['other-kaspersky-2016-blockbuster', 'other-mitre-g0032', 'doj-2018-park', 'doj-fbi-2014-12-19-sony', MAND, { id: ATP, loc: 'para. E-4' }],
      ttps: [
        { id: 'T1561.002', name: { zh: '磁碟結構抹除（MBR 抹除）', en: 'Disk Structure Wipe (MBR wiper)' }, note: { zh: '2013 年 3·20 攻擊癱瘓南韓銀行與電視台約 3.2 萬台電腦。2014 年 Sony 攻擊同屬 MBR 抹除。', en: 'The 20 March 2013 attack crippled ~32,000 machines at South Korean banks and broadcasters. The 2014 Sony attack was also an MBR wiper.' }, sources: [{ id: CSIS, loc: 'p.79' }, 'other-mitre-g0032'] },
        { id: 'T1485', name: { zh: '資料銷毀', en: 'Data Destruction' }, note: { zh: 'FBI 指 Sony 攻擊所用資料刪除惡意程式與北韓既有惡意程式在程式碼、加密演算法與刪除方式上相似。', en: 'The FBI said the Sony data-deletion malware shared code, encryption algorithms and deletion methods with known North Korean malware.' }, sources: ['doj-fbi-2014-12-19-sony', 'other-mitre-g0032'] },
        { id: 'T1566', name: { zh: '網路釣魚（魚叉式）', en: 'Phishing (spearphishing)' }, note: { zh: '含利用韓文文書處理器（HWP）零時差漏洞的魚叉式釣魚。', en: 'Including spearphishing that exploited a Hangul Word Processor (HWP) zero-day.' }, sources: ['other-kaspersky-2016-blockbuster', 'other-mitre-g0032'] },
        { id: 'T1498', name: { zh: '網路阻斷服務（DDoS）', en: 'Network Denial of Service (DDoS)' }, note: { zh: '2009-07、2011-03 對美韓政府網站的 DDoS 一般歸咎北韓。Kaspersky 將 Lazarus 活動上溯至 2009 年，但兩者的對應屬廠商推論。', en: 'The July 2009 and March 2011 DDoS attacks on US/ROK government sites are commonly blamed on North Korea. Kaspersky traces Lazarus activity back to 2009, but the mapping is a vendor inference.' }, sources: [{ id: CSIS, loc: 'p.79' }, 'other-kaspersky-2016-blockbuster'] },
        { id: 'T1070.004', name: { zh: '檔案刪除（自刪批次檔）', en: 'File Deletion (self-deleting BAT)' }, sources: ['other-kaspersky-2016-blockbuster'] }
      ],
      legal: [
        { kind: 'advisory', title: 'FBI: Update on Sony Investigation', date: '2014-12-19', jurisdiction: 'US', sources: ['doj-fbi-2014-12-19-sony'], summary: { zh: 'FBI 正式認定北韓政府須為 Sony Pictures 攻擊負責，並指工具與 2013 年 3 月南韓銀行／媒體攻擊相似。', en: 'The FBI formally concluded the North Korean government was responsible for the Sony Pictures attack, noting tool similarities with the March 2013 attack on South Korean banks and media.' } },
        { kind: 'sanction', title: 'Treasury sanctions on the RGB, KOMID and Korea Tangun Trading in response to the Sony attack', date: '2015-01-02', jurisdiction: 'US', sources: ['ofac-2015-01-02'], summary: { zh: '美國財政部以 Sony 攻擊等為由，依新行政命令制裁偵察總局等 3 個實體與 10 名個人。', en: 'Treasury, citing the Sony attack among other provocations, sanctioned the RGB and two other entities plus 10 individuals under a new executive order.' } },
        { kind: 'complaint', title: 'United States v. Park Jin Hyok (criminal complaint, unsealed)', date: '2018-09-06', jurisdiction: 'US (C.D. Cal.)', sources: ['doj-2018-park'], summary: { zh: '以 2014 年 Sony 攻擊等案起訴朴振赫。美國檢方指控他是「Lazarus Group」成員，任職與「110 號研究室（Lab 110）」相關的朝鮮博覽會合資公司。', en: 'Charges Park Jin Hyok over attacks including the 2014 Sony attack. US prosecutors allege he is a member of the "Lazarus Group" working for Chosun Expo, which they say is affiliated with "Lab 110".' } }
      ],
      intel: [
        { date: '2013-04-10', sources: ['other-koreaherald-2013-04-10'], summary: { zh: '南韓未來創造科學部聯合調查：3·20 攻擊由偵察總局主導，至少 6 台北韓境內電腦自 2012-06 起入侵金融機構 1,590 次。', en: 'South Korea\'s Ministry of Science, ICT and Future Planning joint probe: the RGB masterminded the 20 March attacks, and at least six computers inside North Korea accessed financial systems 1,590 times from June 2012.' } },
        { date: '2014-08', sources: [{ id: HP, loc: 'p.50' }], summary: { zh: 'HP 引述南韓政府：DarkSeoul 惡意程式出自 110 研究所，該單位曾被命令摧毀南韓通訊網路。', en: 'HP, citing the South Korean government: Lab 110 was behind the DarkSeoul malware and had been ordered to destroy South Korean communications networks.' } },
        { date: '2016-02-24', sources: ['other-kaspersky-2016-blockbuster'], summary: { zh: 'Operation Blockbuster：活動可上溯至 2009 年，2011 年起升溫。約 62% 樣本含韓文資源。Kaspersky 未點名國家。', en: 'Operation Blockbuster: activity dates back to 2009 and spiked from 2011. About 62% of samples carry Korean-language resources. Kaspersky names no state.' } }
      ],
      related: ['rc-110', 'unit-121', 'temp-hermit', 'andariel', 'chosun-expo']
    }
  });

  // ───────────── 對核心 id（agent C 擁有）補資料 ─────────────
  DPRK.addPatch('leader', {
    timeline: [
      { date: '1992', zh: '1992 年憲法將軍隊統帥權由主席移交國防委員會，金正日以國防委員長身分直接掌控軍隊。', en: 'The 1992 constitution moves command of the military from the president to the NDC. Kim Jong Il controls the armed forces directly as NDC chairman.', sources: [{ id: DOD12, loc: 'p.19' }], confidence: 'reported' },
      { date: '2011-12', zh: '金正日去世，金正恩隨即出任人民軍最高司令官。', en: 'Kim Jong Il dies, and Kim Jong Un is soon named supreme commander of the KPA.', sources: [{ id: DOD12, loc: 'p.19' }], confidence: 'confirmed' },
      { date: '2012-04', zh: '金正恩出任勞動黨第一書記與國防委員會第一委員長。', en: 'Kim Jong Un becomes KWP first secretary and NDC first chairman.', sources: [{ id: DOD12, loc: 'p.19' }], confidence: 'confirmed' }
    ]
  });

  DPRK.addPatch('rgb', {
    timeline: [
      { date: '2009-02', zh: '偵察總局成立：整併勞動黨作戰部、35 號室與人民軍偵察局，金英哲任局長。', en: 'The RGB is formed by merging the KWP Operations Department, Office 35 and the KPA Reconnaissance Bureau, with Kim Yong Chol as director.', sources: [{ id: CSIS, loc: 'pp.35–38' }, 'ofac-2010-08-30-factsheet'], confidence: 'confirmed' },
      { date: '2010-08-30', zh: '美國依 E.O. 13551 制裁偵察總局及局長金英哲。', en: 'The US sanctions the RGB and its director Kim Yong Chol under E.O. 13551.', sources: ['ofac-2010-08-30-factsheet', 'ofac-2010-08-30-sdn'], confidence: 'confirmed' },
      { date: '2013-04-10', zh: '南韓政府認定偵察總局主導 2013 年 3·20 網路攻擊。', en: 'Seoul attributes the 20 March 2013 cyberattacks to the RGB.', sources: ['other-koreaherald-2013-04-10'], confidence: 'reported' },
      { date: '2015-01-02', zh: '美國因 Sony 攻擊等再度制裁偵察總局。', en: 'The US sanctions the RGB again, citing the Sony attack among other acts.', sources: ['ofac-2015-01-02'], confidence: 'confirmed' }
    ],
    legal: [
      { kind: 'sanction', title: 'E.O. 13551 designation of the Reconnaissance General Bureau', date: '2010-08-30', jurisdiction: 'US', sources: ['ofac-2010-08-30-factsheet', 'ofac-2010-08-30-sdn'], summary: { zh: '財政部稱偵察總局為「北韓首要情報機構」，2009 年初由勞動黨與人民軍既有情報組織整併而成，並控制 Green Pine。', en: 'Treasury called the RGB "North Korea\'s premiere intelligence organization", created in early 2009 by merging existing KWP and KPA intelligence bodies, and controlling Green Pine.' } },
      { kind: 'sanction', title: 'Treasury designations of 2 January 2015 (response to the Sony Pictures attack)', date: '2015-01-02', jurisdiction: 'US', sources: ['ofac-2015-01-02'], summary: { zh: '以 Sony 攻擊等挑釁為由，制裁偵察總局、KOMID、檀君貿易與 10 名個人。', en: 'Citing the Sony attack among other provocations, sanctions the RGB, KOMID, Korea Tangun Trading and 10 individuals.' } }
    ],
    intel: [
      { date: '2014-08', sources: [{ id: HP, loc: 'pp.21–26' }], summary: { zh: 'HP 組織圖將偵察總局列於國防委員會→人民武力部→總參謀部之下，轄 91 號室、121 部隊與 110 研究所。', en: 'HP\'s chart places the RGB under NDC → MPAF → GSD, with No. 91 Office, Unit 121 and Lab 110 beneath it.' } },
      { date: '2015-12', sources: [{ id: CSIS, loc: 'pp.38–39' }], summary: { zh: 'CSIS：偵察總局形式上直屬國防委員會，至少有作戰、偵察、海外情報、南北對話、技術、後勤六局，外加 121 局。', en: 'CSIS: the RGB formally reports to the NDC. It has at least six bureaus, covering operations, reconnaissance, foreign intelligence, inter-Korean dialogue, technical work and rear services, plus Bureau 121.' } }
    ]
  });

  DPRK.addPatch('rc-110', {
    aliases: ['Lab 110', 'Lab No. 110', 'Technical Reconnaissance Unit Lab No. 110'],
    timeline: [
      { date: '2013-03', zh: '南韓國情院長在國會點名 110 研究所（當時稱「110 號研究室」）與電腦技術研究所具破壞金融機構的能力。', en: 'The NIS director tells the National Assembly that the 110 Research Center (then called "Lab 110") and the Computer Technology Research Lab can carry out destructive attacks on financial institutions.', sources: [{ id: CSIS, loc: 'p.42' }], confidence: 'reported' }
    ],
    intel: [
      { date: '2014-08', sources: [{ id: HP, loc: 'pp.23, 50' }], summary: { zh: 'HP：110 研究所與 121 部隊均設有技術偵察組。南韓政府稱 110 研究所隸屬國防部門，並發動了 DarkSeoul。', en: 'HP: both Lab 110 and Unit 121 maintain technical-reconnaissance teams. Seoul says Lab 110, affiliated with the defence ministry, was behind DarkSeoul.' } },
      { date: '2015-12', sources: [{ id: CSIS, loc: 'p.42 n.36' }], summary: { zh: 'CSIS：無法判定 110 研究所是獨立單位、已併入 121 局的舊單位，或為掩護番號。', en: 'CSIS: cannot determine whether Lab 110 is a separate unit, a historical unit absorbed into Bureau 121, or a cover designation.' } },
      { date: '2022-03-23', sources: [MAND], summary: { zh: 'Mandiant：110 研究所隸屬第 3 局，是 Lazarus 傘狀群集的核心，可能是「121 局」擴編改組而來。', en: 'Mandiant: Lab 110 sits under the 3rd Bureau, is the focal point of the Lazarus umbrella, and is likely an expanded, reorganised "Bureau 121".' } }
    ]
  });

  DPRK.addPatch('kimsuky', {
    timeline: [
      { date: '2013-09-11', zh: 'Kaspersky 首次披露「Kimsuky」行動，鎖定南韓智庫與統一部。', en: 'Kaspersky first exposes the "Kimsuky" operation targeting South Korean think tanks and the Ministry of Unification.', sources: ['other-kaspersky-2013-kimsuky'], confidence: 'reported' }
    ],
    ttps: [
      { id: 'T1219', name: { zh: '遠端存取軟體（改造 TeamViewer）', en: 'Remote Access Software (modified TeamViewer)' }, note: { zh: '2013 年行動以改造的 TeamViewer 5.0 用戶端作為遠端控制元件。', en: 'The 2013 operation used a modified TeamViewer 5.0 client as its remote-control component.' }, sources: ['other-kaspersky-2013-kimsuky'] },
      { id: 'T1562.004', name: { zh: '停用系統防火牆', en: 'Disable or Modify System Firewall' }, note: { zh: '關閉 AhnLab 防火牆產品。', en: 'Disabled AhnLab firewall products.' }, sources: ['other-kaspersky-2013-kimsuky'] },
      { id: 'T1102', name: { zh: '以網路服務作 C2（保加利亞 mail.bg）', en: 'Web Service C2 (Bulgarian mail.bg)' }, note: { zh: '以 mail.bg 網頁郵件收發指令，竊得資料寄往 Hotmail。', en: 'Used mail.bg webmail for command and control and sent stolen data to Hotmail accounts.' }, sources: ['other-kaspersky-2013-kimsuky'] }
    ],
    intel: [
      { date: '2013-09-11', sources: ['other-kaspersky-2013-kimsuky'], summary: { zh: 'Kaspersky 依 Hotmail 註冊名「kimsukyang」與中國吉林、遼寧 IP 推測來自北韓，但承認證據不足以定論。', en: 'Kaspersky suspected a North Korean origin from the "kimsukyang" Hotmail registrations and Jilin/Liaoning IPs, while conceding the evidence was not conclusive.' } }
    ]
  });

  DPRK.addPatch('office-39', {
    legal: [
      { kind: 'sanction', title: 'E.O. 13551 designation of Office 39 of the KWP', date: '2010-08-30', jurisdiction: 'US', sources: ['ofac-2010-08-30-factsheet', 'ofac-2010-08-30-sdn'], summary: { zh: '財政部稱 39 號室從事非法經濟活動，為勞動黨高層賺取外匯。', en: 'Treasury said Office 39 engages in illicit economic activity, earning foreign currency for the KWP senior leadership.' } }
    ],
    intel: [
      { date: '2011-08', sources: [{ id: CSIS, loc: 'pp.54–55' }], summary: { zh: '南韓檢方：約 30 名北韓駭客在中國以「朝鮮綾羅島貿易」為掩護開發遊戲外掛，公司社長為 39 號室室長。', en: 'South Korean prosecutors: about 30 North Korean hackers in China developed game exploits under cover of "Chosun Neungrado Trading", whose president headed Office 39.' } }
    ]
  });

  DPRK.addPatch('mid', {
    legal: [
      { kind: 'sanction', title: 'OFAC designation of the Munitions Industry Department (NPWMD)', date: '2010-08-30', jurisdiction: 'US', sources: ['ofac-2010-08-30-sdn'], summary: { zh: '美國財政部 2010-08-30 依 NPWMD 制裁計畫將軍需工業部列入 SDN 名單。', en: 'Treasury added the Munitions Industry Department to the SDN list under its NPWMD program on 30 August 2010.' } }
    ]
  });

  DPRK.addPatch('chosun-expo', {
    intel: [
      { date: '2018-09-06', sources: ['doj-2018-park'], summary: { zh: '司法部：朴振赫在朝鮮博覽會合資公司工作逾十年。該公司在中國與北韓設辦公室，與 110 研究所相關，其掩護活動因此至少可上溯至 2000 年代後期。', en: 'DOJ: Park Jin Hyok worked for Chosun Expo for over a decade. The company had offices in China and the DPRK and is affiliated with Lab 110, which places its cover activity back to at least the late 2000s.' } }
    ]
  });
})();

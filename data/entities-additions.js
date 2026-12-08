/*
 * data/entities-additions.js — 圖上原本沒有、但公開官方來源把它們和北韓網路或 IT 工作者活動連在一起的單位；
 * 以及替既有單位補上的「活動地點」（locations）與「公開點名人員」（people）。
 * 擁有者：missing-units agent。來源見 data/sources-additions.js 與既有來源檔。
 *
 * 人員只收：被聯合國／各國政府公開制裁、被公開起訴，或官方文件點名的機關首長；
 * 只寫姓名與公開文件中的職務與案由。韓文姓名照南韓政府公告原文，不自行羅馬拼音。
 */
(function () {
  var MSMT = 'msmt-2025-2';
  function M(loc) { return { id: MSMT, loc: loc }; }
  function P(zh, en) { return { zh: zh, en: en }; }
  function loc(zh, en, nzh, nen, sources) {
    var o = { place: P(zh, en), sources: sources };
    if (nzh) o.note = P(nzh, nen);
    return o;
  }
  function person(name, zh, en, status, sources) {
    return { name: name, role: P(zh, en), status: status, sources: sources };
  }

  var ROK23 = 'other-rok-mofa-2023-05-23-it';
  var RFA23 = 'other-rfa-2023-05-24-it-sanctions';
  var ROK2302 = 'other-rok-2023-02-10-cyber-sanctions';
  var ADV22 = 'other-2022-05-16-it-advisory';
  var SEKOIA = 'other-sekoia-2026-beyond-lazarus';

  /* ===================== 新實體 ===================== */

  DPRK.addEntities({
    'dongmyong-tech-trade': {
      names: { zh: 'Dongmyong 技術貿易公司', en: 'Dongmyong Technology Trading Company', ko: '동명기술무역회사' },
      short: { zh: 'Dongmyong', en: 'Dongmyong' },
      category: 'it',
      descriptions: {
        zh: '據南韓政府說法，該公司為勞動黨軍需工業部旗下的 IT 公司，將北韓 IT 工作者派往寮國，並從事加密貨幣平台開發等高收益的外匯工作。\n\n2023-05-23 南韓與美國同日對北韓 IT 工作者網絡採取行動，南韓將該公司與其派遣團團長列入獨自制裁。由此可見，軍需工業部除了 313 總局，還有其他管道派人出國接案。',
        en: 'According to the South Korean government, it is an IT company under the Workers\' Party Munitions Industry Department. It sends North Korean IT workers to Laos and takes on lucrative foreign-currency work such as building cryptocurrency platforms.\n\nOn 23 May 2023, when Seoul and Washington acted against DPRK IT-worker networks on the same day, South Korea put the company and its delegation head on its own sanctions list. It shows that the Munitions Industry Department sends workers abroad through channels other than the 313 General Bureau.'
      },
      sanctions: [{ list: 'ROK', ref: 'ROK MOFA designation (2023-05-23)', date: '2023-05-23' }],
      legal: [
        { kind: 'sanction', title: 'ROK independent sanctions: Dongmyong Technology Trading Company and its delegation head', date: '2023-05-23', jurisdiction: 'ROK',
          sources: [ROK23, RFA23],
          summary: P('南韓外交部列名時指出，該公司隸屬軍需工業部，並派遣 IT 工作者前往寮國。', 'South Korea\'s foreign ministry lists it as a Munitions Industry Department company that sends IT workers to Laos.') }
      ],
      locations: [
        loc('寮國', 'Laos', '南韓政府指出，該公司的 IT 工作者派駐寮國。', 'South Korea says its IT workers are posted in Laos.', [ROK23, RFA23])
      ],
      people: [
        person('김효동 (Kim Hyo Dong)', '派遣團團長，2023 年遭南韓制裁', 'Delegation head, sanctioned by South Korea in 2023', 'sanctioned', [ROK23, RFA23])
      ],
      sources: [ROK23, RFA23],
      related: ['mid', 'gb-313', 'chinyong']
    },

    'kumsong-academy': {
      names: { zh: '金星學院', en: 'Kumsong Academy', ko: '금성학원' },
      short: { zh: '金星學院', en: 'Kumsong Academy' },
      aliases: ['Kumsong School', 'Kumsong Middle Schools'],
      category: 'university',
      descriptions: {
        zh: '平壤的菁英中學，專收資訊與網路方面的資優學生。美國 2022 年的 IT 工作者指引指出，北韓自金星學院、金星第一中學等學校及早選拔優秀學生，再送入金日成綜合大學、金策工業綜合大學等名校的理工科系。\n\n南韓政府 2023-05-23 將金星學院列入制裁，理由是許多北韓 IT 工作者與駭客均為該校校友。該校是少數因「培訓」而非「行動」被制裁的機構，顯示北韓的網路人才自青少年時期即開始培養。',
        en: 'An elite secondary school in Pyongyang for students gifted in computing and cyber skills. The 2022 US guidance on DPRK IT workers says top pupils are picked young from schools such as Kumsong Academy and Kumsong Middle School No. 1. They then move on to elite science programmes at universities like Kim Il Sung University and Kim Chaek University of Technology.\n\nSouth Korea sanctioned it on 23 May 2023, saying many North Korean IT workers and hackers are its alumni. It is one of the few bodies sanctioned for training rather than operations, which shows that the DPRK starts building its cyber workforce in the teenage years.'
      },
      sanctions: [{ list: 'ROK', ref: 'ROK MOFA designation (2023-05-23)', date: '2023-05-23' }],
      legal: [
        { kind: 'sanction', title: 'ROK independent sanctions: Kumsong Academy', date: '2023-05-23', jurisdiction: 'ROK',
          sources: [ROK23, RFA23],
          summary: P('南韓外交部稱該校為 IT 與網路資優教育機構，許多北韓 IT 工作者與駭客出身於此。', 'South Korea\'s foreign ministry calls it a gifted-education school for IT and cyber, attended by many North Korean IT workers and hackers.') }
      ],
      intel: [
        { date: '2022-05-16', sources: [ADV22],
          summary: P('美國國務院、財政部與聯邦調查局的指引：北韓自金星學院與金星第一中學等學校及早招收優秀學生，送入頂尖大學的理工課程。', 'US State, Treasury and FBI guidance: the DPRK recruits top students at a young age from schools such as Kumsong Academy and Kumsong Middle School No. 1 into elite university science programmes.') },
        { date: '2026-09-07', sources: [SEKOIA],
          summary: P('資安廠商 Sekoia 與 Kudelski 的報告指出，平壤的金星中學系統招收 11 至 17 歲的學生，其後升入大學再接受網路訓練。', 'A report by the security firms Sekoia and Kudelski says Pyongyang\'s Kumsong schools take pupils aged 11 to 17, who then move on to university for cyber training.') }
      ],
      locations: [
        loc('平壤', 'Pyongyang', null, null, [SEKOIA])
      ],
      sources: [ROK23, RFA23, ADV22, SEKOIA],
      related: ['kim-il-sung-univ', 'kim-chaek-univ', 'mirim-college']
    },

    'myongan-company': {
      names: { zh: 'Myongan 公司', en: 'Myongan Company', ko: '명안회사' },
      short: { zh: 'Myongan', en: 'Myongan' },
      category: 'it',
      descriptions: {
        zh: '據南韓政府說法，該公司隸屬勞動黨軍需工業部。2024-05-24 南韓制裁其 5 名成員，指出他們非法滯留俄羅斯海參崴，以 IT 接案賺取外匯，資助北韓的核武與飛彈開發。\n\n公司本身並未被列名。英文拼寫依韓文音譯，並非官方寫法。',
        en: 'According to the South Korean government, it belongs to the Workers\' Party Munitions Industry Department. On 24 May 2024 South Korea sanctioned five of its members, saying they were living illegally in Vladivostok, Russia, and earning foreign currency through IT work to fund nuclear and missile development.\n\nThe company itself was not designated. The English spelling is a transliteration of the Korean name, not an official form.'
      },
      legal: [
        { kind: 'sanction', title: 'ROK independent sanctions on five Myongan Company IT workers in Vladivostok', date: '2024-05-24', jurisdiction: 'ROK',
          sources: ['other-rok-mofa-2024-05-24'],
          summary: P('南韓外交部制裁 7 人，其中 5 人為軍需工業部旗下 Myongan 公司在海參崴以 IT 賺取外匯的人員。', 'South Korea\'s foreign ministry sanctioned seven people, five of them IT workers of the Munitions Industry Department\'s Myongan Company earning foreign currency in Vladivostok.') }
      ],
      locations: [
        loc('俄羅斯海參崴', 'Vladivostok, Russia', '南韓政府指出，其成員非法滯留當地從事 IT 工作。', 'South Korea says its members stay there illegally doing IT work.', ['other-rok-mofa-2024-05-24'])
      ],
      people: [
        person('김정길', 'Myongan 公司 IT 人員，2024 年遭南韓制裁', 'Myongan Company IT worker, sanctioned by South Korea in 2024', 'sanctioned', ['other-rok-mofa-2024-05-24']),
        person('장호영', 'Myongan 公司 IT 人員，2024 年遭南韓制裁', 'Myongan Company IT worker, sanctioned by South Korea in 2024', 'sanctioned', ['other-rok-mofa-2024-05-24']),
        person('리경식', 'Myongan 公司 IT 人員，2024 年遭南韓制裁', 'Myongan Company IT worker, sanctioned by South Korea in 2024', 'sanctioned', ['other-rok-mofa-2024-05-24']),
        person('리용민', 'Myongan 公司 IT 人員，2024 年遭南韓制裁', 'Myongan Company IT worker, sanctioned by South Korea in 2024', 'sanctioned', ['other-rok-mofa-2024-05-24']),
        person('박광혁', 'Myongan 公司 IT 人員，2024 年遭南韓制裁', 'Myongan Company IT worker, sanctioned by South Korea in 2024', 'sanctioned', ['other-rok-mofa-2024-05-24'])
      ],
      sources: ['other-rok-mofa-2024-05-24'],
      related: ['mid', 'alias-llc', 'volasys-silverstar']
    },

    'korea-kumjong': {
      names: { zh: '朝鮮 Kumjong 經濟資訊技術交流公司', en: 'Korea Kumjong Economic Information Technology Exchange Company', ko: '조선금정경제정보기술교류사' },
      short: { zh: 'Kumjong', en: 'Kumjong' },
      category: 'it',
      descriptions: {
        zh: '南韓政府 2024-12-26 列入制裁的北韓 IT 公司。南韓指出，該公司將大量北韓 IT 工作者派往海外，並將所得收入作為軍費上繳政權。其駐中國丹東的負責人也一併遭到制裁。\n\n同一次行動制裁了 14 名軍需工業部 313 總局的海外 IT 人員，但公告未指明該公司的上級機關，因此其隸屬 313 總局僅屬推測。英文名稱譯自韓文，並非官方寫法。',
        en: 'A North Korean IT company that South Korea sanctioned on 26 December 2024. Seoul says it sends large numbers of IT workers abroad and hands their earnings to the regime as military funds. Its chief in Dandong, China, was sanctioned too.\n\nThe same action targeted 14 overseas IT operatives of the Munitions Industry Department\'s 313 General Bureau, but the announcement does not name this company\'s parent, so its tie to the 313 General Bureau is only an inference. The English name is translated from the Korean, not an official form.'
      },
      sanctions: [{ list: 'ROK', ref: 'ROK MOFA designation (2024-12-26)', date: '2024-12-26' }],
      legal: [
        { kind: 'sanction', title: 'ROK independent sanctions: Korea Kumjong Economic Information Technology Exchange Company and 15 IT operatives', date: '2024-12-26', jurisdiction: 'ROK',
          sources: ['other-rok-mofa-2024-12-26-it', 'other-rfa-2024-12-26-313'],
          summary: P('南韓外交部制裁該公司與 15 名海外 IT 人員，其中 14 人隸屬 313 總局，制裁自 12-30 生效。', 'South Korea\'s foreign ministry sanctioned the company and 15 overseas IT operatives, 14 of them from the 313 General Bureau. The sanctions took effect on 30 December.') }
      ],
      locations: [
        loc('中國丹東', 'Dandong, China', '南韓指出，該公司的駐丹東負責人也遭到制裁。', 'South Korea says its Dandong chief was also sanctioned.', ['other-rfa-2024-12-26-313', 'other-rok-mofa-2024-12-26-it'])
      ],
      people: [
        person('신정호', '駐丹東負責人，2024 年遭南韓制裁', 'Chief in Dandong, sanctioned by South Korea in 2024', 'sanctioned', ['other-rfa-2024-12-26-313', 'other-rok-mofa-2024-12-26-it'])
      ],
      sources: ['other-rok-mofa-2024-12-26-it', 'other-rfa-2024-12-26-313'],
      related: ['gb-313', 'mid']
    },

    'kpa-gpb': {
      names: { zh: '人民軍總政治局', en: 'KPA General Political Bureau' },
      short: { zh: '總政治局', en: 'General Political Bureau' },
      aliases: ['General Political Bureau', 'Ministry of People\'s Armed Forces General Political Bureau'],
      category: 'organ',
      descriptions: {
        zh: '朝鮮人民軍內負責政治工作的高層機關。美國財政部 2025-08-27 的制裁公告指出，Korea Sinjin 貿易公司隸屬「人民武力省總政治局」，財政部並稱該局已受美國制裁。Korea Sinjin 依政府官員的指示，管理 Chinyong 派往海外的 IT 工作者，並分享其收入。\n\n此為公開文件中少見、將軍隊政治機關與 IT 工作者收入直接連結的說法。',
        en: 'The senior body in charge of political work inside the Korean People\'s Army. The US Treasury\'s designation of 27 August 2025 says Korea Sinjin Trading Corporation is subordinate to the "Ministry of People\'s Armed Forces General Political Bureau", which Treasury describes as US-sanctioned. Sinjin takes direction from officials on the IT workers Chinyong sends abroad and shares in their earnings.\n\nIt is a rare public statement tying the army\'s political apparatus directly to IT-worker revenue.'
      },
      people: [
        person('김수길 (Kim Su Gil)', '前總政治局局長，南韓 2023 年以涉入核武與飛彈計畫為由制裁', 'Former director of the General Political Bureau, sanctioned by South Korea in 2023 over nuclear and missile programmes', 'sanctioned', ['other-rok-2023-03-21-sanctions'])
      ],
      sources: ['ofac-2025-08-27', 'other-rok-2023-03-21-sanctions'],
      related: ['korea-sinjin', 'mnd', 'chinyong']
    }
  });

  /* ===================== 既有單位：地點、人員、制裁補充 ===================== */

  /* ---------- 偵察總局體系 ---------- */

  DPRK.addPatch('third-bureau', {
    sources: [ROK2302],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Technical Reconnaissance Bureau (first ROK cyber designations)', date: '2023-02-10', jurisdiction: 'ROK',
        sources: [ROK2302],
        summary: P('南韓首次因網路活動制裁北韓：4 人、7 個機構，包括技術偵察局、110 研究所、朝鮮博覽會合資公司、Lazarus、Bluenoroff、Andariel 與指揮自動化大學（美林大學）。', 'South Korea\'s first cyber-related designations of North Koreans: four people and seven bodies, including the Technical Reconnaissance Bureau, the 110 Research Center, Chosun Expo, Lazarus, Bluenoroff, Andariel and the Command Automation University (Mirim).') }
    ]
  });

  DPRK.addPatch('rc-110', {
    sources: [ROK2302],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: 110 Research Center', date: '2023-02-10', jurisdiction: 'ROK', sources: [ROK2302] }
    ],
    locations: [
      loc('平壤', 'Pyongyang', '美國財政部公告列出的位址之一。', 'One of the locations listed in the US Treasury notice.', ['ofac-2023-05-23-fr']),
      loc('中國瀋陽', 'Shenyang, China', '美國財政部公告列出的位址之一。', 'One of the locations listed in the US Treasury notice.', ['ofac-2023-05-23-fr'])
    ]
  });

  DPRK.addPatch('chosun-expo', {
    sources: ['ofac-2018-09-06-park', ROK2302],
    legal: [
      { kind: 'sanction', title: 'OFAC designation of Chosun Expo Joint Venture and Park Jin Hyok (E.O. 13722)', date: '2018-09-06', jurisdiction: 'US', sources: ['ofac-2018-09-06-park'] },
      { kind: 'sanction', title: 'ROK independent sanctions: Chosun Expo Joint Venture', date: '2023-02-10', jurisdiction: 'ROK', sources: [ROK2302] }
    ],
    locations: [
      loc('中國', 'China', '美國財政部指出，Park Jin Hyok 等人自北韓、中國等地發動攻擊。', 'US Treasury says Park Jin Hyok and his co-conspirators operated from North Korea, China and elsewhere.', ['ofac-2018-09-06-park'])
    ],
    people: [
      person('Park Jin Hyok (박진혁)', '任職於朝鮮博覽會合資公司的程式設計師。美國 2018 年制裁並起訴，2021 年追加起訴，南韓 2023 年制裁，澳洲 2025 年制裁', 'Programmer who worked for Chosun Expo. Sanctioned and charged by the US in 2018, charged again in 2021, sanctioned by South Korea in 2023 and by Australia in 2025', 'both', ['ofac-2018-09-06-park', 'doj-2018-park', 'doj-2021-02-17', ROK2302, 'other-dfat-2025-11-06-listings'])
    ]
  });

  DPRK.addPatch('lazarus', {
    sources: ['ofac-2023-04-24-jy1435', ROK2302],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Lazarus Group, Bluenoroff and Andariel', date: '2023-02-10', jurisdiction: 'ROK', sources: [ROK2302] },
      { kind: 'sanction', title: 'OFAC designation of OTC traders Wu Huihui and Cheng Hung Man for supporting the Lazarus Group', date: '2023-04-24', jurisdiction: 'US', sources: ['ofac-2023-04-24-jy1435'],
        summary: P('美國財政部指稱，中國的場外交易商 Wu Huihui 為北韓網路行為者將竊得的加密貨幣兌換為法幣，香港的 Cheng Hung Man 則利用掩護公司協助其進入美國金融體系。', 'US Treasury alleges that China-based over-the-counter trader Wu Huihui converted stolen cryptocurrency into cash for DPRK cyber actors, and that Hong Kong-based Cheng Hung Man used front companies to help them reach the US financial system.') }
    ],
    people: [
      person('Park Jin Hyok (박진혁)', '美國起訴書指稱的偵察總局網路單位成員，美國 2018 年、南韓 2023 年、澳洲 2025 年制裁', 'Alleged member of RGB cyber units in US indictments, sanctioned by the US in 2018, South Korea in 2023 and Australia in 2025', 'both', ['doj-2021-02-17', 'ofac-2018-09-06-park', ROK2302, 'other-dfat-2025-11-06-listings']),
      person('Jon Chang Hyok (전창혁)', '美國 2021 年起訴書指稱的偵察總局網路單位成員', 'Alleged member of RGB cyber units, charged by the US in 2021', 'indicted', ['doj-2021-02-17']),
      person('Kim Il (김일)', '美國 2021 年起訴書指稱的偵察總局網路單位成員', 'Alleged member of RGB cyber units, charged by the US in 2021', 'indicted', ['doj-2021-02-17']),
      person('Wu Huihui', '中國的場外加密貨幣交易商，美國 2023 年以支援 Lazarus 為由制裁', 'China-based over-the-counter crypto trader, sanctioned by the US in 2023 for supporting Lazarus', 'sanctioned', ['ofac-2023-04-24-jy1435']),
      person('Cheng Hung Man', '香港的場外交易商，美國 2023 年以協助 Wu Huihui 為由制裁', 'Hong Kong-based over-the-counter trader, sanctioned by the US in 2023 for assisting Wu Huihui', 'sanctioned', ['ofac-2023-04-24-jy1435'])
    ]
  });

  DPRK.addPatch('apt38-bluenoroff', {
    sources: [ROK2302],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Bluenoroff', date: '2023-02-10', jurisdiction: 'ROK', sources: [ROK2302] }
    ]
  });

  DPRK.addPatch('andariel', {
    sources: [ROK2302],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Andariel', date: '2023-02-10', jurisdiction: 'ROK', sources: [ROK2302] }
    ],
    people: [
      person('Rim Jong Hyok', '美國 2024 年起訴書指稱的 Andariel 成員（Maui 勒索軟體案）', 'Alleged Andariel member charged by the US in 2024 (Maui ransomware case)', 'indicted', ['doj-2024-rim']),
      person('Song Kum Hyok', '美國財政部指稱與 Andariel 有關，2022–2023 年利用美國人的身分為海外北韓 IT 工作者建立假身分。2025 年遭美國制裁', 'US Treasury says he is linked to Andariel and in 2022–23 used US persons\' identities to build aliases for overseas DPRK IT workers. Sanctioned in 2025', 'sanctioned', ['ofac-2025-07-08'])
    ]
  });

  DPRK.addPatch('kimsuky', {
    sources: ['other-rok-mofa-2023-06-02-kimsuky'],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Kimsuky (world\'s first designation of the group)', date: '2023-06-02', jurisdiction: 'ROK',
        sources: ['other-rok-mofa-2023-06-02-kimsuky'],
        summary: P('南韓外交部稱 Kimsuky 為偵察總局轄下單位，十多年來竊取外交、安全與國防情報及武器、衛星技術。南韓為全球首個制裁 Kimsuky 的國家，並將其加密貨幣錢包列入識別資料。', 'South Korea\'s foreign ministry calls Kimsuky an RGB unit that has stolen diplomatic, security and defence information and weapons and satellite technology for more than a decade. South Korea was the first country to sanction it and listed its cryptocurrency wallets as identifiers.') }
    ]
  });

  DPRK.addPatch('mirim-college', {
    sources: [ROK2302],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Command Automation University (Mirim College)', date: '2023-02-10', jurisdiction: 'ROK', sources: [ROK2302],
        summary: P('南韓指出，該校涉及培養與派遣網路專業人員。', 'South Korea says it is involved in training and sending out cyber specialists.') }
    ],
    intel: [
      { date: '2026-09-07', sources: [SEKOIA],
        summary: P('Sekoia 與 Kudelski 的報告以中等信心認為，平壤自動化大學內有一個冒充外國人求職的 IT 工作者小組。', 'A Sekoia and Kudelski report assesses with medium confidence that Pyongyang University of Automation houses a fake-IT-worker cell.') }
    ]
  });

  DPRK.addPatch('kim-il-sung-univ', {
    sources: [ADV22, SEKOIA],
    intel: [
      { date: '2022-05-16', sources: [ADV22],
        summary: P('美國 2022 年的 IT 工作者指引指出，金日成綜合大學、金策工業綜合大學與平壤科學技術大學是北韓 IT 教育的重點學校，僅這幾所學校即有約 3 萬名學生就讀資訊通訊相關科系。', 'The 2022 US guidance on IT workers names Kim Il Sung University, Kim Chaek University of Technology and Pyongyang University of Science and Technology as the DPRK\'s leading IT schools, with about 30,000 students in ICT subjects at these universities alone.') },
      { date: '2026-09-07', sources: [SEKOIA],
        summary: P('Sekoia 與 Kudelski 的報告指出，金日成綜合大學與金策工大的頂尖學生會被分派至偵察總局，或軍需工業部、國防省的 IT 單位。', 'A Sekoia and Kudelski report says top students at Kim Il Sung University and Kim Chaek are commissioned into the RGB or placed in IT units under the Munitions Industry Department or the defence ministry.') }
    ]
  });

  DPRK.addPatch('kim-chaek-univ', {
    sources: [ADV22, SEKOIA],
    intel: [
      { date: '2022-05-16', sources: [ADV22],
        summary: P('美國 2022 年的 IT 工作者指引將金策工業綜合大學列為北韓 IT 教育的重點學校之一。', 'The 2022 US guidance on IT workers lists Kim Chaek University of Technology among the DPRK\'s leading IT schools.') },
      { date: '2026-09-07', sources: [SEKOIA],
        summary: P('Sekoia 與 Kudelski 的報告指出，金策工大與金日成綜合大學的頂尖學生會被分派至偵察總局，或軍需工業部、國防省的 IT 單位。', 'A Sekoia and Kudelski report says top students at Kim Chaek and Kim Il Sung University are commissioned into the RGB or placed in IT units under the Munitions Industry Department or the defence ministry.') }
    ]
  });

  /* ---------- 國防省體系（53 局、61 局、Chinyong） ---------- */

  DPRK.addPatch('bureau-53', {
    locations: [
      loc('寮國', 'Laos', '旗下 Chonsurim 與 Osong 船運的 IT 工作者團派駐寮國。', 'IT delegations of its fronts Chonsurim and Osong Shipping work in Laos.', ['ofac-2025-01-16']),
      loc('中國瀋陽', 'Shenyang, China', 'Osong 船運的首席代表駐瀋陽。', 'Osong Shipping\'s chief representative is based in Shenyang.', ['ofac-2025-01-16']),
      loc('坦尚尼亞', 'Tanzania', 'Junggongchon 的 IT 團隊派駐當地。', 'Junggongchon\'s IT team is based there.', [M('p. 22'), SEKOIA]),
      loc('俄羅斯海參崴', 'Vladivostok, Russia', '其可能的掩護公司 KKTC 將 IT 工作者派至當地的俄羅斯公司。', 'Its probable front KKTC placed IT workers with a Russian firm there.', [M('p. 64')])
    ]
  });

  DPRK.addPatch('chonsurim', {
    locations: [
      loc('寮國永珍', 'Vientiane, Laos', '美國財政部指出其 IT 工作者團位於寮國，2025 年的多邊制裁監督報告則指明位於永珍。', 'US Treasury places its IT delegation in Laos, and the 2025 multilateral sanctions-monitoring report specifies Vientiane.', ['ofac-2025-01-16', M('p. 22')])
    ],
    people: [
      person('Jong In Chol', 'Chonsurim 駐寮國 IT 工作者團團長，2025 年遭美國制裁', 'President of Chonsurim\'s IT-worker delegation in Laos, sanctioned by the US in 2025', 'sanctioned', ['ofac-2025-01-16'])
    ]
  });

  DPRK.addPatch('osong-shipping', {
    locations: [
      loc('寮國', 'Laos', '美國財政部指出，Osong 至少自 2022 年起在寮國經營 IT 工作者團。', 'US Treasury says it has run IT-worker delegations in Laos since at least 2022.', ['ofac-2025-01-16']),
      loc('中國瀋陽', 'Shenyang, China', '首席代表駐地。', 'Base of its chief representative.', ['ofac-2025-01-16'])
    ],
    people: [
      person('Son Kyong Sik', '53 局旗下 Osong 船運的駐瀋陽首席代表，2025 年遭美國制裁', 'Shenyang-based chief representative of Bureau 53\'s Osong Shipping, sanctioned by the US in 2025', 'sanctioned', ['ofac-2025-01-16'])
    ]
  });

  DPRK.addPatch('junggongchon', {
    sources: [SEKOIA],
    locations: [
      loc('坦尚尼亞', 'Tanzania', '2025 年的多邊制裁監督報告指出其 IT 團隊派駐當地，並稱可能也派駐其他非洲國家。Sekoia 轉述該報告的這項說法。', 'The 2025 multilateral sanctions-monitoring report places its IT team there and adds that it may also operate in other African countries. Sekoia repeats this from the report.', [M('p. 22'), SEKOIA])
    ]
  });

  DPRK.addPatch('liaoning-cti', {
    locations: [
      loc('中國', 'China', '美國財政部指出，該公司將電腦、顯示卡與網路設備運交 53 局。', 'US Treasury says it shipped computers, graphics cards and network equipment to Bureau 53.', ['ofac-2025-01-16'])
    ]
  });

  DPRK.addPatch('chinyong', {
    sources: [ROK23, 'other-rok-mofa-2024-03-28-it'],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Chinyong and four of its representatives', date: '2023-05-23', jurisdiction: 'ROK', sources: [ROK23, RFA23] }
    ],
    locations: [
      loc('俄羅斯海參崴', 'Vladivostok, Russia', '美國財政部指出，Chinyong 在海參崴設有辦公室。', 'US Treasury says it has an office in Vladivostok.', ['ofac-2023-05-23', M('p. 22')]),
      loc('寮國', 'Laos', '派遣團所在地之一。', 'One of the places where its delegations work.', ['ofac-2023-05-23', ROK23]),
      loc('中國瀋陽', 'Shenyang, China', '掩護公司 Shenyang Geumpungri 所在地。', 'Home of its front company Shenyang Geumpungri.', ['ofac-2025-08-27', M('p. 22')]),
      loc('阿拉伯聯合大公國', 'United Arab Emirates', '美國財政部指出，其旗下 Pioneer Bencont Star 設於阿聯。', 'US Treasury says its subsidiary Pioneer Bencont Star is UAE-based.', ['ofac-2024-03-27'])
    ],
    people: [
      person('Kim Sang Man (김상만)', 'Chinyong 總負責人（南韓）／駐海參崴代表（美國）。美國財政部指稱他收受中俄 IT 團隊逾 200 萬美元加密貨幣，美韓於 2023 年制裁', 'Chinyong chief representative (ROK) / Vladivostok representative (US). US Treasury alleges he received over US$2 million in crypto from IT teams in China and Russia. Sanctioned by the US and South Korea in 2023', 'sanctioned', ['ofac-2023-05-23', ROK23]),
      person('김기혁 (Kim Ki Hyok)', 'Chinyong 駐俄羅斯代表，2023 年遭南韓制裁', 'Chinyong representative in Russia, sanctioned by South Korea in 2023', 'sanctioned', [ROK23]),
      person('김성일 (Kim Song Il)', 'Chinyong 駐中國代表，2023 年遭南韓制裁', 'Chinyong representative in China, sanctioned by South Korea in 2023', 'sanctioned', [ROK23]),
      person('전연근 (Jon Yon Gun)', 'Chinyong 駐寮國代表，2023 年遭南韓制裁', 'Chinyong representative in Laos, sanctioned by South Korea in 2023', 'sanctioned', [ROK23]),
      person('Kim Hyo Dong', '美國財政部指出，他率領 Chinyong 旗下另一個駐俄 IT 工作者團，2026 年遭制裁', 'US Treasury says he leads a separate Chinyong-subordinate IT delegation in Russia. Sanctioned in 2026', 'sanctioned', ['ofac-2026-10-28']),
      person('Vitaliy Sergeyevich Andreyev', '俄羅斯人。美國財政部指稱他與北韓駐俄經貿官員 Kim Ung Sun 將加密貨幣兌換為美元現金，為 Chinyong 轉移近 60 萬美元，2025 年遭制裁', 'Russian national. US Treasury alleges he worked with DPRK trade official Kim Ung Sun to turn crypto into US-dollar cash, moving nearly US$600,000 for Chinyong. Sanctioned in 2025', 'sanctioned', ['ofac-2025-08-27']),
      person('Kim Ung Sun', '北韓駐俄羅斯經貿領事官員，美國 2025 年以協助上述款項為由制裁', 'DPRK economic and trade consular official in Russia, sanctioned by the US in 2025 for facilitating those transfers', 'sanctioned', ['ofac-2025-08-27'])
    ]
  });

  DPRK.addPatch('alias-llc', {
    sources: ['other-rok-mofa-2024-03-28-it'],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Alice LLC (Alias LLC)', date: '2024-03-28', jurisdiction: 'ROK', sources: ['other-rok-mofa-2024-03-28-it'] }
    ],
    locations: [
      loc('俄羅斯海參崴', 'Vladivostok, Russia', null, null, ['ofac-2024-03-27', M('p. 22')])
    ],
    people: [
      person('Kim Ki Hyok', '美國財政部指出，他率領 Alis 在俄羅斯的 IT 工作者團，2024 年起為團隊轉移近 50 萬美元加密貨幣，2026 年遭制裁', 'US Treasury says he leads Alis\'s IT-worker delegation in Russia and has moved nearly US$500,000 in crypto for it since 2024. Sanctioned in 2026', 'sanctioned', ['ofac-2026-10-28']),
      person('Ilya Aleksandrovich Boykov', '俄羅斯人。美國財政部指稱他 2024 年起為 Alis 經手約 350 萬美元的加密貨幣交易，2026 年遭制裁', 'Russian national. US Treasury alleges he has handled about US$3.5 million in crypto transactions for Alis since 2024. Sanctioned in 2026', 'sanctioned', ['ofac-2026-10-28'])
    ]
  });

  DPRK.addPatch('pioneer-bencont', {
    sources: ['other-rok-mofa-2024-03-28-it'],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Pioneer Bencont Star Real Estate', date: '2024-03-28', jurisdiction: 'ROK', sources: ['other-rok-mofa-2024-03-28-it'] }
    ],
    locations: [
      loc('阿拉伯聯合大公國', 'United Arab Emirates', '美國與南韓的制裁公告均載明該公司設於阿聯。', 'Both the US and South Korean designations place it in the UAE.', ['ofac-2024-03-27', 'other-rok-mofa-2024-03-28-it']),
      loc('寮國永珍', 'Vientiane, Laos', '2025 年的多邊制裁監督報告指出，該團隊起初駐於杜拜，其後駐於永珍。', 'The 2025 multilateral sanctions-monitoring report says the team first worked from Dubai and later from Vientiane.', [M('p. 22')])
    ],
    people: [
      person('Jon Yon Gun', '美國財政部指出，他是 Pioneer Bencont Star 團隊負責人，負責協調支付給 Chinyong 的款項。美國 2024 年、南韓 2023 年制裁', 'US Treasury says he is Pioneer Bencont Star\'s team lead and coordinated payments to Chinyong. Sanctioned by the US in 2024 and South Korea in 2023', 'sanctioned', ['ofac-2024-03-27', ROK23])
    ]
  });

  DPRK.addPatch('shenyang-geumpungri', {
    locations: [
      loc('中國瀋陽', 'Shenyang, China', '美國財政部稱該公司為 Chinyong 在中國的掩護公司，2021 年起為 Chinyong 與 Korea Sinjin 賺取逾 100 萬美元。', 'US Treasury calls it Chinyong\'s Chinese front, earning over US$1 million for Chinyong and Korea Sinjin since 2021.', ['ofac-2025-08-27', M('p. 22')])
    ]
  });

  DPRK.addPatch('umnal', {
    locations: [
      loc('俄羅斯海參崴', 'Vladivostok, Russia', '2023 年底自寮國遷至當地。', 'Moved there from Laos in late 2023.', [M('p. 64')])
    ]
  });

  DPRK.addPatch('kktc', {
    locations: [
      loc('俄羅斯海參崴', 'Vladivostok, Russia', '2025 年初起將 IT 工作者派至當地的俄羅斯公司。', 'From early 2025 it placed IT workers with a Russian firm there.', [M('p. 64')])
    ]
  });

  DPRK.addPatch('korea-sinjin', {
    related: ['kpa-gpb']
  });

  /* ---------- 原子能工業省、社會安全省 ---------- */

  DPRK.addPatch('kmctc', {
    locations: [
      loc('中國瀋陽', 'Shenyang, China', 'IT 工作者團所在地。', 'Site of an IT-worker delegation.', ['ofac-2025-11-04', M('p. 20')]),
      loc('中國丹東', 'Dandong, China', 'IT 工作者團所在地。', 'Site of an IT-worker delegation.', ['ofac-2025-11-04', M('p. 20')])
    ],
    people: [
      person('U Yong Su', 'KMCTC 總裁，2025 年遭美國制裁', 'President of KMCTC, sanctioned by the US in 2025', 'sanctioned', ['ofac-2025-11-04'])
    ]
  });

  DPRK.addPatch('amnokgang', {
    locations: [
      loc('俄羅斯海參崴', 'Vladivostok, Russia', '聯合國專家小組 2024 年報告依俄國公司登記資料列出其海參崴代表處，但無法確認是否仍在營運。', 'The Panel of Experts\' 2024 report lists a Vladivostok representative office from Russian company records but could not confirm it was still operating.', [{ id: 'poe-2024-215', loc: 'annex 87' }])
    ],
    people: [
      person('Nguyen Quang Viet', '越南換匯商。美國財政部指稱他 2023 年中至 2025 年中為北韓人將約 250 萬美元兌換為加密貨幣，包括 Amnokgang IT 工作者的收入，2026 年遭制裁', 'Vietnamese money changer. US Treasury alleges he converted about US$2.5 million into crypto for North Koreans from mid-2023 to mid-2025, including Amnokgang IT workers\' earnings. Sanctioned in 2026', 'sanctioned', ['ofac-2026-03-12']),
      person('Vitold Viktorovich Obertas', '俄羅斯人。美國財政部指稱他 2025 年起為北韓官員兌換約 200 萬美元加密貨幣與至少 125 萬美元其他貨幣，包括為 Amnokgang 處理交易，2026 年遭制裁', 'Russian national. US Treasury alleges that since 2025 he has converted about US$2 million in crypto and at least US$1.25 million in other currencies for DPRK officials, including for Amnokgang. Sanctioned in 2026', 'sanctioned', ['ofac-2026-10-28'])
    ]
  });

  /* ---------- 軍需工業部體系 ---------- */

  DPRK.addPatch('gb-313', {
    sources: ['other-rok-mofa-2024-12-26-it', 'other-rfa-2024-12-26-313'],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions on 14 overseas IT operatives of the 313 General Bureau', date: '2024-12-26', jurisdiction: 'ROK',
        sources: ['other-rok-mofa-2024-12-26-it', 'other-rfa-2024-12-26-313'],
        summary: P('南韓外交部指出，這 14 人隸屬「勞動黨軍需工業部下屬的 313 總局」，派駐海外以 IT 賺取外匯。', 'South Korea\'s foreign ministry says the 14 belong to "the 313 General Bureau under the Party\'s Munitions Industry Department" and earn foreign currency through IT work abroad.') }
    ],
    locations: [
      loc('中國瀋陽', 'Shenyang, China', '南韓 2024 年制裁名單上的 IT 代表團駐地之一。', 'One of the IT-delegation bases on South Korea\'s 2024 sanctions list.', ['other-rfa-2024-12-26-313']),
      loc('中國丹東', 'Dandong, China', '南韓 2024 年制裁名單上的 IT 代表團駐地之一。', 'One of the IT-delegation bases on South Korea\'s 2024 sanctions list.', ['other-rfa-2024-12-26-313']),
      loc('中國延吉', 'Yanji, China', '南韓 2024 年制裁名單上的 IT 代表團駐地之一。', 'One of the IT-delegation bases on South Korea\'s 2024 sanctions list.', ['other-rfa-2024-12-26-313']),
      loc('中國長春', 'Changchun, China', '南韓 2024 年制裁名單上的 IT 代表團駐地之一。', 'One of the IT-delegation bases on South Korea\'s 2024 sanctions list.', ['other-rfa-2024-12-26-313']),
      loc('中國大連', 'Dalian, China', '南韓 2024 年制裁名單上的 IT 代表團駐地之一。', 'One of the IT-delegation bases on South Korea\'s 2024 sanctions list.', ['other-rfa-2024-12-26-313']),
      loc('赤道幾內亞', 'Equatorial Guinea', '南韓 2024 年制裁名單上的 IT 代表團駐地之一。', 'One of the IT-delegation bases on South Korea\'s 2024 sanctions list.', ['other-rfa-2024-12-26-313'])
    ],
    people: [
      person('김철민 (Kim Chol Min)', '313 總局駐丹東 IT 代表團團長。南韓指出，他冒充美國、加拿大公司員工，將大筆外匯匯回平壤，2024 年遭制裁', 'Head of the 313 General Bureau\'s Dandong IT delegation. South Korea says he posed as an employee of US and Canadian firms and sent large sums to Pyongyang. Sanctioned in 2024', 'sanctioned', ['other-rok-mofa-2024-12-26-it', 'other-rfa-2024-12-26-313']),
      person('김류성 (Kim Ryu Song)', '313 總局駐延吉 IT 代表團團長（南韓），美國起訴書則稱他是延邊銀星「總裁」。美國 2024 年起訴、南韓 2024 年制裁', 'Head of the 313 General Bureau\'s Yanji IT delegation (ROK), while the US indictment calls him "President" of Yanbian Silverstar. Charged by the US and sanctioned by South Korea in 2024', 'both', ['other-rok-mofa-2024-12-26-it', 'other-rfa-2024-12-26-313', 'doj-2024-12-11-silverstar'])
    ]
  });

  DPRK.addPatch('yanbian-silverstar', {
    sources: ['ofac-2018-09-13', 'doj-2024-12-11-silverstar', 'doj-2024-12-12-silverstar-pr', 'other-rok-2023-03-21-sanctions'],
    legal: [
      { kind: 'indictment', title: 'United States v. Jong Song Hwa et al. (E.D. Mo.): 14 Yanbian Silverstar and Volasys Silverstar personnel', date: '2024-12-11', jurisdiction: 'US (E.D. Mo.)',
        sources: ['doj-2024-12-11-silverstar', 'doj-2024-12-12-silverstar-pr'],
        summary: P('起訴書指稱，2017-04 至 2023-03 間，兩家公司的北韓 IT 工作者冒用美國人身分接案，兩家公司共僱用至少 130 名北韓 IT 工作者。起訴書並指稱，共謀者在約六年間賺取至少 8,800 萬美元，且每人每月須至少為北韓賺取 1 萬美元。美國司法部 2024-12-12 的新聞稿則稱部分共謀者受上級要求每月至少賺取 1 萬美元。', 'The indictment alleges that from April 2017 to March 2023 the two companies\' North Korean IT workers used US persons\' identities to win work, and that the two companies together employed at least 130 North Korean IT workers. It further alleges that the conspirators earned at least US$88 million over about six years and that each was expected to earn at least US$10,000 a month for the DPRK. The Justice Department release of 12 December 2024 says some of the conspirators were required by their superiors to earn at least US$10,000 a month.') },
      { kind: 'sanction', title: 'ROK independent sanctions: Yanbian Silverstar CEO Jong Song Hwa', date: '2023-03-21', jurisdiction: 'ROK', sources: ['other-rok-2023-03-21-sanctions'] }
    ],
    locations: [
      loc('中國吉林', 'Jilin, China', '美國財政部 2018 年的公告載明該公司設於吉林。', 'The 2018 US Treasury release describes it as Jilin-based.', ['ofac-2018-09-13'])
    ],
    people: [
      person('Jong Song Hwa (정성화)', '延邊銀星與 Volasys Silverstar 的「派遣團代表」（領導人）。美國 2018 年制裁、2024 年起訴，南韓 2023 年制裁', '"Mission Representative" (leader) of Yanbian Silverstar and Volasys Silverstar. Sanctioned by the US in 2018, charged in 2024, sanctioned by South Korea in 2023', 'both', ['ofac-2018-09-13', 'doj-2024-12-11-silverstar', 'other-rok-2023-03-21-sanctions']),
      person('Kim Ryu Song (김류성)', '美國起訴書稱他是延邊銀星「總裁」，美國 2024 年起訴，南韓 2024 年制裁', 'Named "President" of Yanbian Silverstar in the US indictment, charged by the US and sanctioned by South Korea in 2024', 'both', ['doj-2024-12-11-silverstar', 'other-rok-mofa-2024-12-26-it']),
      person('Rim Un Chol', '起訴書稱他是延邊銀星的「派遣團長」，管理中國境內至少 50 名 IT 工作者，2024 年遭美國起訴', 'Named in the indictment as a Yanbian Silverstar "Delegation Leader" managing at least 50 IT workers in China. Charged by the US in 2024', 'indicted', ['doj-2024-12-11-silverstar']),
      person('Kim Mu Rim', '起訴書稱他是延邊銀星的「派遣團長」，管理中國境內至少 50 名 IT 工作者，2024 年遭美國起訴', 'Named in the indictment as a Yanbian Silverstar "Delegation Leader" managing at least 50 IT workers in China. Charged by the US in 2024', 'indicted', ['doj-2024-12-11-silverstar'])
    ]
  });

  DPRK.addPatch('volasys-silverstar', {
    sources: ['ofac-2018-09-13', 'doj-2024-12-11-silverstar'],
    legal: [
      { kind: 'indictment', title: 'United States v. Jong Song Hwa et al. (E.D. Mo.): 14 Yanbian Silverstar and Volasys Silverstar personnel', date: '2024-12-11', jurisdiction: 'US (E.D. Mo.)',
        sources: ['doj-2024-12-11-silverstar'] }
    ],
    locations: [
      loc('俄羅斯海參崴', 'Vladivostok, Russia', '美國財政部稱該公司為延邊銀星設於海參崴的姊妹公司。', 'US Treasury calls it Yanbian Silverstar\'s Vladivostok-based sister company.', ['ofac-2018-09-13'])
    ],
    people: [
      person('Ri Kyong Sik', '美國起訴書稱他是 Volasys Silverstar「總裁」，2024 年遭美國起訴', 'Named "President" of Volasys Silverstar in the US indictment, charged by the US in 2024', 'indicted', ['doj-2024-12-11-silverstar']),
      person('Jong Song Hwa (정성화)', '兩家公司共同的「派遣團代表」，詳見延邊銀星', 'Shared "Mission Representative" of both companies. See Yanbian Silverstar', 'both', ['doj-2024-12-11-silverstar', 'ofac-2018-09-13'])
    ]
  });

  DPRK.addPatch('korea-sobaeksu', {
    locations: [
      loc('越南', 'Vietnam', '美國財政部指出，Sobaeksu 將 IT 工作者團派往越南等地，其代表 Kim Se Un 利用越南公司僱用北韓 IT 工作者。', 'US Treasury says it sent IT-worker teams abroad, including to Vietnam, where its representative Kim Se Un used a Vietnam-based company to hire North Korean IT workers.', ['ofac-2025-07-24'])
    ],
    people: [
      person('Kim Se Un', 'Sobaeksu 的北韓代表，2025 年遭美國制裁', 'North Korean representative of Sobaeksu, sanctioned by the US in 2025', 'sanctioned', ['ofac-2025-07-24']),
      person('Jo Kyong Hun', 'Sobaeksu 的 IT 團隊負責人，2025 年遭美國制裁', 'Sobaeksu IT team leader, sanctioned by the US in 2025', 'sanctioned', ['ofac-2025-07-24']),
      person('Myong Chol Min', '多家北韓公司的貿易代表，美國財政部指出他與 Kim Se Un 合作規避制裁，2025 年遭制裁', 'Trade representative of several DPRK companies who, US Treasury says, worked with Kim Se Un to evade sanctions. Sanctioned in 2025', 'sanctioned', ['ofac-2025-07-24']),
      person('Do Phi Khanh', '美國財政部指出，他是 Kim Se Un 的代理人，很可能將自己的身分借予 Kim 開立銀行帳戶，用於轉移北韓 IT 工作者的收入，2026 年遭制裁', 'US Treasury says he acts as a stand-in for Kim Se Un and likely lends him his identity to open bank accounts used to move North Korean IT workers\' earnings. Sanctioned in 2026', 'sanctioned', ['ofac-2026-03-12']),
      person('Hoang Van Nguyen', '美國財政部指稱他為 Kim Se Un 開立銀行帳戶、處理加密貨幣交易，2026 年遭制裁', 'US Treasury alleges he opened bank accounts and enabled crypto transactions for Kim Se Un. Sanctioned in 2026', 'sanctioned', ['ofac-2026-03-12'])
    ]
  });

  /* ---------- 勞動黨其他 ---------- */

  DPRK.addPatch('kyonghung-it', {
    locations: [
      loc('中國丹東', 'Dandong, China', '南韓國家情報院指出，約 15 人住在丹東一家成衣廠的宿舍。', 'South Korea\'s NIS says about 15 staff live in a garment-factory dormitory in Dandong.', ['other-joongang-2024-02-14-kyonghung', 'other-rfa-2024-02-15-kyonghung'])
    ]
  });

  DPRK.addPatch('pitb', {
    locations: [
      loc('寮國', 'Laos', '駐寮國人員 2023 年移轉至國家保衛省。', 'Its staff in Laos were transferred to the Ministry of State Security in 2023.', [M('p. 18')])
    ]
  });
})();

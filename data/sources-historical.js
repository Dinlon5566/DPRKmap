/*
 * data/sources-historical.js — 時代 ①（2009 以前）與 ②（2009–2015）引用的來源。
 * 擁有者：agent D。每一筆都是實際開啟並閱讀過的文件；url 為當時可取得的版本
 * （部分官方網址已下架，改附 Internet Archive 存檔）。
 */
DPRK.addSources({
  'hp-2014-profiling-an-enigma': {
    title: "HP Security Briefing Episode 16 — Profiling an enigma: The mystery of North Korea's cyber threat landscape",
    publisher: 'HP Security Research',
    date: '2014-08',
    url: 'https://web.archive.org/web/2014id_/http://h30499.www3.hp.com/hpeb/attachments/hpeb/off-by-on-software-security-blog/388/2/HPSR%20SecurityBriefing_Episode16_NorthKorea.pdf',
    type: 'vendor',
    note: {
      zh: '75 頁 OSINT 報告；p.21–26 為組織結構與組織圖（Figure 13：國防委員會→人民武力省→總參謀部→偵察總局→91 號室／121 部隊／「110 號研究室（Lab 110）」，即 110 研究所）。',
      en: '75-page OSINT report; pp. 21–26 cover structure, incl. Figure 13 (NDC → MPAF → GSD → RGB → No. 91 Office / Unit 121 / "Lab 110", i.e. the 110 Research Center).'
    }
  },
  'other-csis-2015-nk-cyber-ops': {
    title: "North Korea's Cyber Operations: Strategy and Responses",
    publisher: 'Center for Strategic and International Studies (Jenny Jun, Scott LaFoy, Ethan Sohn)',
    date: '2015-12',
    url: 'https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/publication/151216_Cha_NorthKoreasCyberOperations_Web.pdf',
    type: 'academic',
    note: {
      zh: '第 3 章（pp. 35–58）整理偵察總局、總參謀部各局、KCC／PIC 的組織沿革，大量引用韓文一手報導。',
      en: 'Chapter 3 (pp. 35–58) details the RGB, GSD bureaus and KCC/PIC, drawing heavily on Korean-language reporting.'
    }
  },
  'army-atp-7-100-2-2020': {
    title: 'ATP 7-100.2 North Korean Tactics',
    publisher: 'Headquarters, Department of the Army',
    date: '2020-07-24',
    url: 'https://irp.fas.org/doddir/army/atp7-100-2.pdf',
    type: 'gov'
  },
  'reuters-2017-unit-180': {
    title: "Exclusive: North Korea's Unit 180, the cyber warfare cell that worries the West (Ju-min Park, James Pearson)",
    publisher: 'Reuters (republished by The Star)',
    date: '2017-05-21',
    url: 'https://www.thestar.com.my/news/world/2017/05/21/exclusive--north-koreas-unit-180-the-cyber-warfare-cell-that-worries-the-west',
    type: 'media',
    note: {
      zh: '另一轉載版本（iTnews，2017-05-22）：https://www.itnews.com.au/news/the-north-korean-cyber-warfare-cell-that-worries-the-west-462548',
      en: 'Also republished by iTnews (2017-05-22): https://www.itnews.com.au/news/the-north-korean-cyber-warfare-cell-that-worries-the-west-462548'
    }
  },
  'other-crs-r44912-2017': {
    title: 'North Korean Cyber Capabilities: In Brief (R44912)',
    publisher: 'Congressional Research Service',
    date: '2017-08-03',
    url: 'https://www.everycrsreport.com/reports/R44912.html',
    type: 'gov'
  },
  'other-dod-2012-dprk': {
    title: "Military and Security Developments Involving the Democratic People's Republic of Korea 2012 (Report to Congress)",
    publisher: 'U.S. Department of Defense',
    date: '2012',
    url: 'https://web.archive.org/web/2014id_/http://www.defense.gov/pubs/ReporttoCongressonMilitaryandSecurityDevelopmentsInvolvingtheDPRK.pdf',
    type: 'gov'
  },
  'other-dod-2013-dprk': {
    title: "Military and Security Developments Involving the Democratic People's Republic of Korea 2013 (Report to Congress)",
    publisher: 'U.S. Department of Defense',
    date: '2014-02',
    url: 'https://web.archive.org/web/2014id_/http://www.defense.gov/pubs/North_Korea_Military_Power_Report_2013-2014.pdf',
    type: 'gov',
    note: {
      zh: '雖題為 2013 年報告，實際於 2014-02 發布。',
      en: 'Although titled the 2013 report, it was released in February 2014.'
    }
  },
  'ofac-2010-08-30-factsheet': {
    title: 'Fact Sheet: New Executive Order Targeting Proliferation and Other Illicit Activities Related to North Korea (tg839)',
    publisher: 'U.S. Department of the Treasury',
    date: '2010-08-30',
    url: 'https://home.treasury.gov/news/press-releases/tg839',
    type: 'ofac'
  },
  'ofac-2010-08-30-sdn': {
    title: 'OFAC Recent Actions 08/30/2010 — North Korea designations (E.O. 13551 / E.O. 13382)',
    publisher: 'U.S. Department of the Treasury, Office of Foreign Assets Control',
    date: '2010-08-30',
    url: 'https://ofac.treasury.gov/recent-actions/20100830',
    type: 'ofac'
  },
  'ofac-2015-01-02': {
    title: "Treasury Imposes Sanctions Against the Government of The Democratic People's Republic of Korea (jl9733)",
    publisher: 'U.S. Department of the Treasury',
    date: '2015-01-02',
    url: 'https://home.treasury.gov/news/press-releases/jl9733',
    type: 'ofac'
  },
  'doj-fbi-2014-12-19-sony': {
    title: 'Update on Sony Investigation (FBI press release)',
    publisher: 'Federal Bureau of Investigation, U.S. Department of Justice',
    date: '2014-12-19',
    url: 'https://www.fbi.gov/news/pressrel/press-releases/update-on-sony-investigation',
    type: 'doj'
  },
  'mandiant-2022-not-so-lazarus': {
    title: 'Not So Lazarus: Mapping DPRK Cyber Threat Groups to Government Organizations',
    publisher: 'Mandiant (Google Cloud Threat Intelligence)',
    date: '2022-03-23',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/mapping-dprk-groups-to-government',
    type: 'vendor'
  },
  'other-kaspersky-2013-kimsuky': {
    title: "The 'Kimsuky' Operation: A North Korean APT? (Dmitry Tarakanov)",
    publisher: 'Kaspersky Lab, Securelist',
    date: '2013-09-11',
    url: 'https://securelist.com/the-kimsuky-operation-a-north-korean-apt/57915/',
    type: 'vendor'
  },
  'other-kaspersky-2016-blockbuster': {
    title: 'Operation Blockbuster revealed (Juan Andrés Guerrero-Saade, Costin Raiu, GReAT)',
    publisher: 'Kaspersky Lab, Securelist',
    date: '2016-02-24',
    url: 'https://securelist.com/operation-blockbuster-revealed/73914/',
    type: 'vendor'
  },
  'other-mitre-g0032': {
    title: 'Lazarus Group (G0032)',
    publisher: 'MITRE ATT&CK',
    date: '2025',
    url: 'https://attack.mitre.org/groups/G0032',
    type: 'academic'
  },
  'other-koreaherald-2013-04-10': {
    title: 'Seoul blames Pyongyang for cyber attacks',
    publisher: 'The Korea Herald',
    date: '2013-04-10',
    url: 'https://www.koreaherald.com/article/8250',
    type: 'media'
  },
  'other-computerworld-2014-12-19': {
    title: "Here's what we know about North Korea's cyberarmy (Martyn Williams)",
    publisher: 'Computerworld (IDG News Service)',
    date: '2014-12-19',
    url: 'https://www.computerworld.com/article/1488247/heres-what-we-know-about-north-koreas-cyberarmy.html',
    type: 'media'
  },
  'other-defensetech-2007-unit-121': {
    title: "Inside DPRK's Unit 121",
    publisher: 'Defense Tech (blog)',
    date: '2007-12-24',
    url: 'https://web.archive.org/web/2008/http://defensetech.org/2007/12/24/inside-dprks-unit-121/',
    type: 'media',
    note: {
      zh: '部落格文章，數字（17,000 人等）來自商業威脅評等，可信度低；僅用於「121 部隊 1998 年成立」一說。',
      en: 'Blog post whose figures (e.g. 17,000 staff) come from a commercial threat rating; low reliability, used only for the "Unit 121 created in 1998" claim.'
    }
  },
  'other-csis-2014-nk-cyber-org': {
    title: 'The Organization of Cyber Operations in North Korea (Jenny Jun, Scott LaFoy and Ethan Sohn)',
    publisher: 'Center for Strategic and International Studies (CSIS), Korea Chair Platform',
    date: '2014-12-18',
    type: 'academic'
  },
  'other-kinu-2023-cyber-strategy': {
    title: '북한 사이버 공격 전략의 진화: 대북제재 회피를 위한 외화벌이 수단으로서 사이버 전략 (이승열), 통일정책연구 32(1)',
    publisher: 'Lee Seung-yeol (National Assembly Research Service), in Unification Policy Studies 32(1), published by the Korea Institute for National Unification (KINU)',
    date: '2023',
    url: 'https://doi.org/10.33728/ups.2023.32.1.012',
    type: 'academic'
  },
  'other-etnews-2016-03-03-kim-heung-kwang': {
    title: '[이현덕이 만난 생각의 리더] 컴퓨터공학 교수 출신 탈북자 김흥광 NK지식인연대 대표',
    publisher: 'Electronic Times (etnews)',
    date: '2016-03-03',
    url: 'https://www.etnews.com/20160303000173',
    type: 'media'
  }
});

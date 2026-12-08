/*
 * data/sources-ops.js — 行動（incidents）與攻擊對象（targets）補充檔的新來源。
 * 擁有者：operations & targeting agent。只呼叫 DPRK.addSources；既有來源 id 由 data/ops.js 直接引用，不在此重複宣告。
 * 每個網址都是撰寫時實際開啟過的頁面。
 */
DPRK.addSources({
  /* ---------- 政府與官方 ---------- */
  'other-cisa-aa20-239a': {
    title: "FASTCash 2.0: North Korea's BeagleBoyz Robbing Banks (AA20-239A)",
    publisher: 'CISA, FBI, US Treasury, US Cyber Command',
    date: '2020-08-26',
    url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-239a',
    type: 'gov'
  },
  'other-ic3-csa-2023-06-01-kimsuky': {
    title: 'North Korea Using Social Engineering to Enable Hacking of Think Tanks, Academia, and Media (CSA-20230601-1)',
    publisher: 'FBI, US Department of State, NSA, ROK NIS, ROK National Police Agency, ROK Ministry of Foreign Affairs',
    date: '2023-06-01',
    url: 'https://www.ic3.gov/CSA/2023/230601.pdf',
    type: 'gov'
  },
  'other-ic3-csa-2024-05-02-kimsuky': {
    title: 'North Korean Actors Exploit Weak DMARC Security Policies to Mask Spearphishing Efforts (JCSA-20240502-001)',
    publisher: 'FBI, US Department of State, NSA',
    date: '2024-05-02',
    url: 'https://www.ic3.gov/CSA/2024/240502.pdf',
    type: 'gov'
  },
  'other-npa-jp-2024-12-24-tradertraitor': {
    title: '北朝鮮を背景とするサイバー攻撃グループTraderTraitorによる暗号資産関連事業者を標的としたサイバー攻撃について',
    publisher: 'National Police Agency of Japan (with FBI and DC3)',
    date: '2024-12-24',
    url: 'https://www.npa.go.jp/bureau/cyber/koho/caution/caution20241224.html',
    type: 'gov'
  },
  'other-ukfco-2017-12-19-wannacry': {
    title: 'Foreign Office Minister condemns North Korean actor for WannaCry attacks',
    publisher: 'UK Foreign and Commonwealth Office',
    date: '2017-12-19',
    url: 'https://www.gov.uk/government/news/foreign-office-minister-condemns-north-korean-actor-for-wannacry-attacks',
    type: 'gov'
  },
  'other-mofa-kr-2025-01-14-crypto-joint-statement': {
    title: '북한 암호화폐 탈취 및 민관 협력에 대한 한미일 공동성명(1.14)',
    publisher: 'Ministry of Foreign Affairs, Republic of Korea (joint statement of the ROK, the US and Japan)',
    date: '2025-01-14',
    url: 'https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=375801',
    type: 'gov'
  },
  'other-fsa-jp-2022-10-14-lazarus': {
    title: '北朝鮮当局の下部組織とされるラザルスと呼称されるサイバー攻撃グループによる暗号資産関連事業者等を標的としたサイバー攻撃について（注意喚起）',
    publisher: 'Financial Services Agency, National Police Agency and National center of Incident readiness and Strategy for Cybersecurity (Japan)',
    date: '2022-10-14',
    url: 'https://www.fsa.go.jp/news/r4/sonota/20221014/20221014.pdf',
    type: 'gov'
  },
  'other-mirage-2025-01-15-joint-statement': {
    title: 'US Condemns North Korean Crypto Thefts, Urges Unity (reprint of the US–Japan–ROK joint statement of 14 January 2025)',
    publisher: 'Mirage News (republishing the US Department of State)',
    date: '2025-01-15',
    url: 'https://www.miragenews.com/us-condemns-north-korean-crypto-thefts-urges-1390549/',
    type: 'media'
  },

  /* ---------- 廠商與區塊鏈分析 ---------- */
  'mandiant-2018-apt37': {
    title: 'APT37 (Reaper): The Overlooked North Korean Actor',
    publisher: 'FireEye / Mandiant',
    date: '2018-02-20',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/apt37-overlooked-north-korean-actor',
    type: 'vendor'
  },
  'other-microsoft-2023-11-cyberlink': {
    title: 'Diamond Sleet supply chain compromise distributes a modified CyberLink installer',
    publisher: 'Microsoft Threat Intelligence',
    date: '2023-11-22',
    url: 'https://www.microsoft.com/en-us/security/blog/2023/11/22/diamond-sleet-supply-chain-compromise-distributes-a-modified-cyberlink-installer/',
    type: 'vendor'
  },
  'other-eset-2020-06-17-interception': {
    title: 'Operation In(ter)ception: Starting with a LinkedIn message, threat actors went after both secret information and money',
    publisher: 'ESET',
    date: '2020-06-17',
    url: 'https://www.eset.com/us/about/newsroom/press-releases/operation-interception-starting-with-a-linkedin-message-threat-actors-went-after-both-secret-inf-4/',
    type: 'vendor'
  },
  'other-knowbe4-2024-07-23': {
    title: 'How a North Korean Fake IT Worker Tried to Infiltrate Us',
    publisher: 'KnowBe4',
    date: '2024-07-23',
    url: 'https://blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us',
    type: 'vendor'
  },
  'other-elliptic-2023-09-15-lazarus': {
    title: 'How the Lazarus Group is stepping up crypto hacks and changing its tactics',
    publisher: 'Elliptic',
    date: '2023-09-15',
    url: 'https://www.elliptic.co/insights/how-the-lazarus-group-is-stepping-up-crypto-hacks-and-changing-its-tactics/',
    type: 'vendor'
  },
  'other-elliptic-2024-03-14-tornado': {
    title: 'North Korean hackers return to Tornado Cash despite sanctions',
    publisher: 'Elliptic',
    date: '2024-03-14',
    url: 'https://www.elliptic.co/insights/north-korean-hackers-return-to-tornado-cash-despite-sanctions/',
    type: 'vendor'
  },
  'other-chainalysis-2021-02-09-kucoin': {
    title: "Lazarus Group Pulled Off 2020's Biggest Exchange Hack and Appears to be Exploring New Money Laundering Options",
    publisher: 'Chainalysis',
    date: '2021-02-09',
    url: 'https://www.chainalysis.com/blog/lazarus-group-kucoin-exchange-hack/',
    type: 'vendor'
  },

  /* ---------- 媒體報導（轉述官方歸因） ---------- */
  'other-techradar-2022-04-15-ronin': {
    title: 'FBI says North Korean Lazarus group was behind huge crypto theft',
    publisher: 'TechRadar',
    date: '2022-04-15',
    url: 'https://www.techradar.com/uk/news/fbi-says-north-korean-lazarus-group-was-behind-huge-crypto-theft',
    type: 'media'
  },
  'other-theblock-2023-01-23-harmony': {
    title: 'FBI confirms Lazarus Group and APT38 were responsible for $100 million bridge hack',
    publisher: 'The Block',
    date: '2023-01-23',
    url: 'https://www.theblock.co/news/regulation/2023-01-23-fbi-confirms-lazarus-group-and-apt38-were-responsible-for-100-million-bridge-hack-204928',
    type: 'media'
  },
  'other-techcrunch-2023-08-23-fbi': {
    title: 'FBI says North Korean hackers preparing to cash out after high-profile crypto hacks',
    publisher: 'TechCrunch',
    date: '2023-08-23',
    url: 'https://techcrunch.com/2023/08/23/fbi-north-korea-lazarus-crypto',
    type: 'media'
  },
  'other-securityweek-2024-12-10-radiant': {
    title: '$50 Million Radiant Capital Heist Blamed on North Korean Hackers',
    publisher: 'SecurityWeek',
    date: '2024-12-10',
    url: 'https://www.securityweek.com/radiant-capital-50-million-heist-blamed-on-north-korean-hackers/',
    type: 'media'
  },
  'other-newsis-2024-11-21-upbit': {
    title: '이더리움 580억 탈취, 北 소행…"북한 어휘 \'헐한 일\' 발견" [일문일답]',
    publisher: 'Newsis',
    date: '2024-11-21',
    url: 'https://www.newsis.com/view/NISX20241121_0002967631',
    type: 'media'
  },
  'other-theblock-2025-11-27-upbit': {
    title: "North Korea's Lazarus Group suspected in $30 million Upbit hack: report",
    publisher: 'The Block',
    date: '2025-11-27',
    url: 'https://www.theblock.co/news/business/2025-11-27-lazarus-group-suspected-upbit-hack-380743',
    type: 'media'
  },
  'other-koreatimes-2024-05-11-court': {
    title: 'N. Korean hacking group stole massive amount of personal info from S. Korean court computer network',
    publisher: 'The Korea Times',
    date: '2024-05-11',
    url: 'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20240511/n-korean-hacking-group-stole-massive-amount-of-personal-info-from-s-korean-court-computer-network',
    type: 'media'
  },
  'other-joongang-2024-04-23-defense': {
    title: 'South Korean defense companies hacked by North: Police',
    publisher: 'Korea JoongAng Daily',
    date: '2024-04-23',
    url: 'https://www.koreajoongangdaily.com/news/2024-04-23/national/northKorea/South-Korean-defense-companies-hacked-by-North-Police/2031938',
    type: 'media'
  },
  'other-koreatimes-2015-03-17-khnp': {
    title: 'N. Korea behind nuke power plant data leakage: investigators',
    publisher: 'The Korea Times',
    date: '2015-03-17',
    url: 'https://www.koreatimes.co.kr/southkorea/20150317/n-korea-behind-nuke-power-plant-data-leakage-investigators',
    type: 'media'
  },
  'other-powermag-2015-03-18-khnp': {
    title: 'S. Korea Points to N. Korea for Nuclear Plant Hacking',
    publisher: 'POWER Magazine',
    date: '2015-03-18',
    url: 'https://www.powermag.com/s-korea-points-to-n-korea-for-nuclear-plant-hacking/',
    type: 'media'
  },
  'other-joongang-2017-04-04-oplan': {
    title: 'Hackers in North Korea got access to Oplan 5027',
    publisher: 'Korea JoongAng Daily',
    date: '2017-04-04',
    url: 'https://www.koreajoongangdaily.com/korea/hackers-in-north-korea-got-access-to-oplan-5027/10591530',
    type: 'media'
  },
  'other-koreatimes-2017-10-10-didc': {
    title: 'Classified military data hacked by North Korea',
    publisher: 'The Korea Times',
    date: '2017-10-10',
    url: 'https://www.koreatimes.co.kr/southkorea/defense/20171010/classified-military-data-hacked-by-north-korea',
    type: 'media'
  },
  'other-koreatimes-2011-05-03-nonghyup': {
    title: "Prosecution says NK behind Nonghyup's network breakdown",
    publisher: 'The Korea Times',
    date: '2011-05-03',
    url: 'https://www.koreatimes.co.kr/southkorea/20110503/prosecution-says-nk-behind-nonghyups-network-breakdown',
    type: 'media'
  },
  'other-koreatimes-2009-10-30-ddos': {
    title: 'NK Ministry Behind July Cyber Attacks: Spy Chief',
    publisher: 'The Korea Times',
    date: '2009-10-30',
    url: 'https://www.koreatimes.co.kr/southkorea/20091030/nk-ministry-behind-july-cyber-attacks-spy-chief',
    type: 'media'
  },
  'other-physorg-2011-07-05-mcafee': {
    title: 'Cyberattacks on South Korea-US a test run: McAfee (AFP)',
    publisher: 'Phys.org (AFP)',
    date: '2011-07-05',
    url: 'https://phys.org/news/2011-07-cyber-south-korea-us-mcafee.html',
    type: 'media'
  },
  'other-bleepingcomputer-2025-06-laptop-farms': {
    title: 'US disrupts North Korean IT worker "laptop farm" scheme in 16 states',
    publisher: 'BleepingComputer',
    date: '2025-07-01',
    url: 'https://www.bleepingcomputer.com/news/security/us-disrupts-north-korean-it-worker-laptop-farm-scheme-in-16-states/',
    type: 'media'
  },

  /* ---------- FBI 原始聲明（2026-12-08 以瀏覽器開啟核對） ---------- */
  'other-fbi-2023-01-23-harmony': {
    title: 'FBI Confirms Lazarus Group Cyber Actors Responsible for Harmony\'s Horizon Bridge Currency Theft',
    publisher: 'FBI National Press Office',
    date: '2023-01-23',
    url: 'https://www.fbi.gov/news/press-releases/fbi-confirms-lazarus-group-cyber-actors-responsible-for-harmonys-horizon-bridge-currency-theft',
    type: 'gov'
  },
  'other-fbi-2023-08-22-tradertraitor-funds': {
    title: 'FBI Identifies Cryptocurrency Funds Stolen by DPRK',
    publisher: 'Federal Bureau of Investigation',
    date: '2023-08-22',
    url: 'https://www.fbi.gov/news/press-releases/fbi-identifies-cryptocurrency-funds-stolen-by-dprk',
    type: 'gov'
  },
  'other-fbi-2023-09-06-stake': {
    title: 'FBI Identifies Lazarus Group Cyber Actors as Responsible for Theft of $41 Million from Stake.com',
    publisher: 'Federal Bureau of Investigation',
    date: '2023-09-06',
    url: 'https://www.fbi.gov/news/press-releases/fbi-identifies-lazarus-group-cyber-actors-as-responsible-for-theft-of-41-million-from-stakecom',
    type: 'gov'
  }
});

/*
 * data/sources-ops-history.js — data/ops-history.js 新引用的來源。
 * 只宣告新的來源 id；已在別檔宣告過的 id 直接引用（poe-2019-691、poe-2024-215、doj-2021-02-17、other-cisa-aa20-239a）。
 * 每個網址都是撰寫時實際開啟過的頁面。
 */
DPRK.addSources({
  /* ---------- 南韓事件（官方認定經媒體轉述） ---------- */
  'other-koreatimes-2013-01-16-joongang': {
    title: "'NK behind cyber attack on newspaper'",
    publisher: 'The Korea Times',
    date: '2013-01-16',
    url: 'https://www.koreatimes.co.kr/southkorea/20130116/nk-behind-cyber-attack-on-newspaper',
    type: 'media'
  },
  'other-korea-kr-2013-07-16-june25': {
    title: '미래부 "6·25 사이버공격도 북한 소행 추정"',
    publisher: 'Korea.kr (Ministry of Science, ICT and Future Planning, Republic of Korea)',
    date: '2013-07-16',
    url: 'https://www.korea.kr/policy/mainView.do?newsId=148764541',
    type: 'gov'
  },
  'other-upi-2013-07-16-june25': {
    title: 'South Korea blames North for cyberattacks',
    publisher: 'UPI',
    date: '2013-07-16',
    url: 'https://www.upi.com/Top_News/World-News/2013/07/16/South-Korea-blames-North-for-cyberattacks/95621373981359/',
    type: 'media'
  },
  'other-securityweek-2015-10-05-seoul-metro': {
    title: 'North Korea Suspected of Hacking Seoul Subway Operator: MP',
    publisher: 'SecurityWeek (AFP)',
    date: '2015-10-05',
    url: 'https://www.securityweek.com/north-korea-suspected-hacking-seoul-subway-operator-mp/',
    type: 'media'
  },
  'other-koreaherald-2015-10-06-seoul-metro': {
    title: '[Editorial] Vigilance against cyber terror',
    publisher: 'The Korea Herald',
    date: '2015-10-06',
    url: 'https://www.koreaherald.com/article/689001',
    type: 'media'
  },
  'other-bdn-2016-06-13-140k': {
    title: 'South Korea accuses North of hacking computer networks',
    publisher: 'Bangor Daily News (Reuters)',
    date: '2016-06-13',
    url: 'https://www.bangordailynews.com/2016/06/13/news/south-korea-accuses-north-of-hacking-computer-networks/',
    type: 'media'
  },
  'other-theregister-2016-06-14-140k': {
    title: 'North Korea hacks 140k computers in planned mass attacks on Seoul',
    publisher: 'The Register',
    date: '2016-06-14',
    url: 'https://www.theregister.com/2016/06/14/north_korea_hacks_140k_computers_in_planned_mass_attacks_on_seoul/',
    type: 'media'
  },
  'other-koreatimes-2016-07-28-interpark': {
    title: "[BREAKING] N. Korea behind Interpark's massive customer data leak: police",
    publisher: 'The Korea Times (Yonhap)',
    date: '2016-07-28',
    url: 'https://www.koreatimes.co.kr/southkorea/20160728/breaking-n-korea-behind-interparks-massive-customer-data-leak-police',
    type: 'media'
  },
  'other-securityaffairs-2016-07-29-interpark': {
    title: 'South accuses North Korea for massive data breach affecting 10 million online shoppers',
    publisher: 'Security Affairs',
    date: '2016-07-29',
    url: 'https://securityaffairs.com/49821/cyber-warfare-2/north-korea-hacked-interpark.html',
    type: 'media'
  },
  'other-foxbusiness-2017-10-31-dsme': {
    title: 'North Korean Hackers Stole Submarine Secrets From Daewoo, Lawmaker Says',
    publisher: 'Dow Jones Newswires (Fox Business)',
    date: '2017-10-31',
    url: 'https://www.foxbusiness.com/features/north-korean-hackers-stole-submarine-secrets-from-daewoo-lawmaker-says',
    type: 'media'
  },
  'other-maritime-executive-2017-11-01-dsme': {
    title: 'North Korean Hackers Steal Warship Plans from DSME',
    publisher: 'The Maritime Executive',
    date: '2017-11-01',
    url: 'https://maritime-executive.com/article/north-korean-hackers-steal-warship-plans-from-dsme',
    type: 'media'
  },
  'other-rfa-2023-03-30-inisafe': {
    title: '국정원, 보안인증 프로그램 취약점 활용한 북 해킹 포착',
    publisher: 'Radio Free Asia (Korean service)',
    date: '2023-03-30',
    url: 'https://www.rfa.org/korean/in_focus/food_international_org/cyberattack-03302023084738.html',
    type: 'media'
  },
  'other-asiae-2023-06-28-magicline': {
    title: "Famous Domestic 'Gongdong Injeungseo Login' Program Breached by North Korea's Reconnaissance General Bureau",
    publisher: 'The Asia Business Daily',
    date: '2023-06-28',
    url: 'https://view.asiae.co.kr/en/article/2023062815300552918',
    type: 'media'
  },

  /* ---------- 廠商研究原文 ---------- */
  'other-bae-2017-02-12-watering-hole': {
    title: 'Lazarus & Watering-hole attacks',
    publisher: 'BAE Systems Threat Research',
    date: '2017-02-12',
    url: 'https://baesystemsai.blogspot.com/2017/02/lazarus-watering-hole-attacks.html',
    type: 'vendor'
  },
  'other-symantec-2017-02-12-ratankba': {
    title: 'Attackers target dozens of global banks with new malware',
    publisher: 'Symantec',
    date: '2017-02-12',
    url: 'https://community.broadcom.com/symantecenterprise/viewdocument/attackers-target-dozens-of-global-b',
    type: 'vendor'
  },
  'other-kaspersky-2019-09-23-dtrack': {
    title: 'Hello! My name is Dtrack',
    publisher: 'Kaspersky (Securelist)',
    date: '2019-09-23',
    url: 'https://securelist.com/my-name-is-dtrack/93338/',
    type: 'vendor'
  },
  'other-eset-2020-11-16-veraport': {
    title: 'Lazarus supply-chain attack in South Korea',
    publisher: 'ESET Research',
    date: '2020-11-16',
    url: 'https://www.eset.com/blog/en/research/lazarus-supply-chain-attack-south-korea',
    type: 'vendor'
  },
  'other-chainalysis-2023-05-03-qubit': {
    title: 'The $80 Million Qubit Hack Likely the Work of North Korea-linked Cybercriminals',
    publisher: 'Chainalysis',
    date: '2023-05-03',
    url: 'https://www.chainalysis.com/blog/qubit-hack-north-korea/',
    type: 'vendor'
  },
  'other-nicehash-2021-06-09': {
    title: 'North Korean hacker group indicted for 2017 NiceHash attack',
    publisher: 'NiceHash',
    date: '2021-06-09',
    url: 'https://www.nicehash.com/blog/post/north-korean-hacker-group-indicted-for-2017-nicehash-attack',
    type: 'vendor'
  },

  /* ---------- 媒體報導（無原始頁或補充細節） ---------- */
  'other-securityweek-2019-01-15-redbanc': {
    title: 'Researchers Link Chilean Interbank Attack to North Korea',
    publisher: 'SecurityWeek',
    date: '2019-01-15',
    url: 'https://www.securityweek.com/researchers-link-chilean-interbank-attack-north-korea/',
    type: 'media'
  },
  'other-securityweek-2019-10-30-kudankulam': {
    title: 'Nuclear Power Plant in India Hit by North Korean Malware: Report',
    publisher: 'SecurityWeek',
    date: '2019-10-30',
    url: 'https://www.securityweek.com/nuclear-power-plant-india-hit-north-korean-malware-report/',
    type: 'media'
  },
  'other-securityaffairs-2019-10-30-kudankulam': {
    title: "It's official, administrative network at Kudankulam Nuclear Power Plant was infected with DTrack",
    publisher: 'Security Affairs',
    date: '2019-10-30',
    url: 'https://securityaffairs.com/93183/security/kudankulam-nuclear-power-plant-infection.html',
    type: 'media'
  },
  'other-rekt-2022-08-02-nomad': {
    title: 'Nomad Bridge',
    publisher: 'rekt.news',
    date: '2022-08-02',
    url: 'https://rekt.news/nomad-rekt/',
    type: 'media'
  },
  'other-rekt-2022-04-19-big-phish': {
    title: 'Big Phish',
    publisher: 'rekt.news',
    date: '2022-04-19',
    url: 'https://rekt.news/big-phish/',
    type: 'media'
  },
  'other-theregister-2023-09-25-mixin': {
    title: 'Mixin suspends deposits and withdrawals after $200m cryptocurrency heist',
    publisher: 'The Register',
    date: '2023-09-25',
    url: 'https://www.theregister.com/2023/09/25/mixin_200m_heist/',
    type: 'media'
  },
  'other-koreatimes-2023-10-07-mixin': {
    title: 'NK suspected in Sept. hack of decentralized finance project: report',
    publisher: 'The Korea Times (Yonhap)',
    date: '2023-10-07',
    url: 'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20231007/nk-suspected-in-sept-hack-of-decentralized-finance-project-report',
    type: 'media'
  }
});

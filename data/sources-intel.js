/*
 * data/sources-intel.js — 威脅情資補充（data/intel-apt.js）引用的來源。
 * 每一筆都在 2026-12-06 實際開啟過。MITRE ATT&CK、Malpedia、ETDA 是持續更新的「活頁面」：
 * date 採頁面上的 Last Modified／last change 日期；頁面沒有日期時用存取日 2026-12-06，並在 note 註明。
 * 既有的 other-mitre-g0032（Lazarus Group）定義在 data/sources-historical.js，這裡不重複定義。
 */
DPRK.addSources({

  // ---------- MITRE ATT&CK（活頁面；ATT&CK content v20.1） ----------
  'other-mitre-g0082': {
    title: 'APT38 (G0082)',
    publisher: 'MITRE ATT&CK',
    date: '2026-10-09',
    url: 'https://attack.mitre.org/groups/G0082/',
    type: 'academic',
    note: { zh: '活頁面，日期為頁面所載最後修改日（v4.0）。', en: 'Living page; date is the page\'s Last Modified date (v4.0).' }
  },
  'other-mitre-g0094': {
    title: 'Kimsuky (G0094)',
    publisher: 'MITRE ATT&CK',
    date: '2026-07-31',
    url: 'https://attack.mitre.org/groups/G0094/',
    type: 'academic',
    note: { zh: '活頁面，日期為頁面所載最後修改日（v5.2）。', en: 'Living page; date is the page\'s Last Modified date (v5.2).' }
  },
  'other-mitre-g0138': {
    title: 'Andariel (G0138)',
    publisher: 'MITRE ATT&CK',
    date: '2026-07-31',
    url: 'https://attack.mitre.org/groups/G0138/',
    type: 'academic',
    note: { zh: '活頁面，日期為頁面所載最後修改日（v2.0）。', en: 'Living page; date is the page\'s Last Modified date (v2.0).' }
  },
  'other-mitre-g0067': {
    title: 'APT37 (G0067)',
    publisher: 'MITRE ATT&CK',
    date: '2026-07-31',
    url: 'https://attack.mitre.org/groups/G0067/',
    type: 'academic',
    note: { zh: '活頁面，日期為頁面所載最後修改日（v2.0）。', en: 'Living page; date is the page\'s Last Modified date (v2.0).' }
  },
  'other-mitre-g1049': {
    title: 'AppleJeus (G1049)',
    publisher: 'MITRE ATT&CK',
    date: '2026-07-31',
    url: 'https://attack.mitre.org/groups/G1049/',
    type: 'academic',
    note: { zh: '活頁面，日期為頁面所載最後修改日（v1.0）。', en: 'Living page; date is the page\'s Last Modified date (v1.0).' }
  },
  'other-mitre-g1052': {
    title: 'Contagious Interview (G1052)',
    publisher: 'MITRE ATT&CK',
    date: '2026-07-31',
    url: 'https://attack.mitre.org/groups/G1052/',
    type: 'academic',
    note: { zh: '活頁面，日期為頁面所載最後修改日（v1.0）。', en: 'Living page; date is the page\'s Last Modified date (v1.0).' }
  },
  'other-mitre-g1036': {
    title: 'Moonstone Sleet (G1036)',
    publisher: 'MITRE ATT&CK',
    date: '2026-07-31',
    url: 'https://attack.mitre.org/groups/G1036/',
    type: 'academic',
    note: { zh: '活頁面，日期為頁面所載最後修改日（v1.0）。', en: 'Living page; date is the page\'s Last Modified date (v1.0).' }
  },
  'other-mitre-s0356': {
    title: 'KONNI (S0356)',
    publisher: 'MITRE ATT&CK',
    date: '2025-10-21',
    url: 'https://attack.mitre.org/software/S0356/',
    type: 'academic',
    note: { zh: '惡意程式（軟體）頁面，不是組織頁面；日期為最後修改日（v2.2）。', en: 'A software page, not a group page; date is the Last Modified date (v2.2).' }
  },

  // ---------- Malpedia（Fraunhofer FKIE；頁面無修改日期，以存取日記錄） ----------
  'other-malpedia-lazarus-group': {
    title: 'Lazarus Group (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/lazarus_group',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。/actor/andariel 與 /actor/moonstone_sleet 也導向此頁。', en: 'Living page with no modified date; date is the access date. /actor/andariel and /actor/moonstone_sleet also resolve to this page.' }
  },
  'other-malpedia-kimsuky': {
    title: 'Kimsuky (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/kimsuky',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'other-malpedia-apt37': {
    title: 'APT37 (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/apt37',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'other-malpedia-silent-chollima': {
    title: 'Silent Chollima (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/silent_chollima',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'other-malpedia-tradertraitor': {
    title: 'TraderTraitor (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/tradertraitor',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'other-malpedia-contagious-interview': {
    title: 'Contagious Interview (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/contagious_interview',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'other-malpedia-wagemole': {
    title: 'WageMole (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/wagemole',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'other-malpedia-opal-sleet': {
    title: 'Opal Sleet (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/osmium',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。網址代號為 osmium，頁面名稱為 Opal Sleet（別名 Konni、OSMIUM、Vedalia）。', en: 'Living page with no modified date; date is the access date. The URL slug is "osmium"; the page is titled Opal Sleet (aka Konni, OSMIUM, Vedalia).' }
  },
  'other-malpedia-ruby-sleet': {
    title: 'Ruby Sleet (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/ruby_sleet',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },

  // ---------- ETDA Threat Group Cards（泰國 ETDA；date 為卡片 last change） ----------
  'other-etda-lazarus': {
    title: 'Threat Group Card: Lazarus Group, Hidden Cobra, Labyrinth Chollima',
    publisher: 'ETDA (Electronic Transactions Development Agency, Thailand)',
    date: '2025-08-16',
    url: 'https://apt.etda.or.th/cgi-bin/showcard.cgi?g=Lazarus%20Group%2C%20Hidden%20Cobra%2C%20Labyrinth%20Chollima',
    type: 'academic',
    note: { zh: '活頁面，日期為卡片最後修改日。', en: 'Living page; date is the card\'s last change date.' }
  },
  'other-etda-kimsuky': {
    title: 'Threat Group Card: Kimsuky, Velvet Chollima',
    publisher: 'ETDA (Electronic Transactions Development Agency, Thailand)',
    date: '2025-08-16',
    url: 'https://apt.etda.or.th/cgi-bin/showcard.cgi?g=Kimsuky%2C%20Velvet%20Chollima',
    type: 'academic',
    note: { zh: '活頁面，日期為卡片最後修改日。', en: 'Living page; date is the card\'s last change date.' }
  },
  'other-etda-andariel': {
    title: 'Threat Group Card: Subgroup: Andariel, Silent Chollima',
    publisher: 'ETDA (Electronic Transactions Development Agency, Thailand)',
    date: '2025-08-16',
    url: 'https://apt.etda.or.th/cgi-bin/showcard.cgi?g=Subgroup%3A%20Andariel%2C%20Silent%20Chollima',
    type: 'academic',
    note: { zh: '活頁面，日期為卡片最後修改日。', en: 'Living page; date is the card\'s last change date.' }
  },
  'other-etda-apt37': {
    title: 'Threat Group Card: Reaper, APT 37, Ricochet Chollima, ScarCruft',
    publisher: 'ETDA (Electronic Transactions Development Agency, Thailand)',
    date: '2025-08-16',
    url: 'https://apt.etda.or.th/cgi-bin/showcard.cgi?g=Reaper%2C%20APT%2037%2C%20Ricochet%20Chollima%2C%20ScarCruft',
    type: 'academic',
    note: { zh: '活頁面，日期為卡片最後修改日。', en: 'Living page; date is the card\'s last change date.' }
  },
  'other-etda-bluenoroff': {
    title: 'Threat Group Card: Subgroup: Bluenoroff, APT 38, Stardust Chollima',
    publisher: 'ETDA (Electronic Transactions Development Agency, Thailand)',
    date: '2025-08-16',
    url: 'https://apt.etda.or.th/cgi-bin/showcard.cgi?g=Subgroup%3A%20Bluenoroff%2C%20APT%2038%2C%20Stardust%20Chollima',
    type: 'academic',
    note: { zh: '活頁面，日期為卡片最後修改日。', en: 'Living page; date is the card\'s last change date.' }
  },
  'other-etda-contagious-interview': {
    title: 'Threat Group Card: Subgroup: Operation Contagious Interview',
    publisher: 'ETDA (Electronic Transactions Development Agency, Thailand)',
    date: '2025-08-16',
    url: 'https://apt.etda.or.th/cgi-bin/showcard.cgi?g=Subgroup%3A%20Operation%20Contagious%20Interview',
    type: 'academic',
    note: { zh: '活頁面，日期為卡片最後修改日。', en: 'Living page; date is the card\'s last change date.' }
  },
  'other-etda-moonstone-sleet': {
    title: 'Threat Group Card: Moonstone Sleet',
    publisher: 'ETDA (Electronic Transactions Development Agency, Thailand)',
    date: '2025-04-21',
    url: 'https://apt.etda.or.th/cgi-bin/showcard.cgi?g=Moonstone%20Sleet',
    type: 'academic',
    note: { zh: '活頁面，日期為卡片最後修改日。', en: 'Living page; date is the card\'s last change date.' }
  },

  // ---------- 廠商報告 ----------
  'mandiant-2024-apt45': {
    title: "APT45: North Korea's Digital Military Machine",
    publisher: 'Mandiant (Google Cloud Threat Intelligence)',
    date: '2024-07-26',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/apt45-north-korea-digital-military-machine',
    type: 'vendor'
  },
  'mandiant-2023-jumpcloud': {
    title: 'North Korea Leverages SaaS Provider in a Targeted Supply Chain Attack',
    publisher: 'Mandiant (Google Cloud Threat Intelligence)',
    date: '2023-07-24',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/north-korea-supply-chain/',
    type: 'vendor'
  },
  'mandiant-2023-3cx': {
    title: '3CX Software Supply Chain Compromise Initiated by a Prior Software Supply Chain Compromise; Suspected North Korean Actor Responsible',
    publisher: 'Mandiant (Google Cloud Threat Intelligence)',
    date: '2023-04-20',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/3cx-software-supply-chain-compromise',
    type: 'vendor'
  },
  'mandiant-2024-unc5267': {
    title: 'Staying a Step Ahead: Mitigating the DPRK IT Worker Threat',
    publisher: 'Mandiant (Google Cloud Threat Intelligence)',
    date: '2024-09-24',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/mitigating-dprk-it-worker-threat',
    type: 'vendor'
  },
  'other-gtig-2025-04-it-workers': {
    title: 'DPRK IT Workers Expanding in Scope and Scale',
    publisher: 'Google Threat Intelligence Group',
    date: '2025-04-02',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/dprk-it-workers-expanding-scope-scale',
    type: 'vendor'
  },
  'other-microsoft-2020-11-cerium': {
    title: 'Cyberattacks targeting health care must stop',
    publisher: 'Microsoft (On the Issues blog)',
    date: '2020-11-13',
    url: 'https://blogs.microsoft.com/on-the-issues/2020/11/13/health-care-cyberattacks-covid-19-paris-peace-forum/',
    type: 'vendor'
  },
  'other-microsoft-2022-09-zinc': {
    title: 'ZINC weaponizing open-source software',
    publisher: 'Microsoft Threat Intelligence / LinkedIn',
    date: '2022-09-29',
    url: 'https://www.microsoft.com/en-us/security/blog/2022/09/29/zinc-weaponizing-open-source-software/',
    type: 'vendor'
  },
  'other-microsoft-2024-02-ai-threat-actors': {
    title: 'Staying ahead of threat actors in the age of AI',
    publisher: 'Microsoft Threat Intelligence',
    date: '2024-02-14',
    url: 'https://www.microsoft.com/en-us/security/blog/2024/02/14/staying-ahead-of-threat-actors-in-the-age-of-ai/',
    type: 'vendor'
  },
  'other-microsoft-2024-07-onyx-sleet': {
    title: 'Onyx Sleet uses array of malware to gather intelligence for North Korea',
    publisher: 'Microsoft Threat Intelligence',
    date: '2024-07-25',
    url: 'https://www.microsoft.com/en-us/security/blog/2024/07/25/onyx-sleet-uses-array-of-malware-to-gather-intelligence-for-north-korea/',
    type: 'vendor'
  },
  'other-microsoft-2024-11-cyberwarcon': {
    title: 'Microsoft shares latest intelligence on North Korean and Chinese threat actors at CYBERWARCON',
    publisher: 'Microsoft Threat Intelligence',
    date: '2024-11-22',
    url: 'https://www.microsoft.com/en-us/security/blog/2024/11/22/microsoft-shares-latest-intelligence-on-north-korean-and-chinese-threat-actors-at-cyberwarcon/',
    type: 'vendor'
  },
  'other-proofpoint-2021-ta406': {
    title: 'Triple Threat: North Korea-Aligned TA406 Scams, Spies, and Steals',
    publisher: 'Proofpoint',
    date: '2021-11-15',
    url: 'https://www.proofpoint.com/us/blog/threat-insight/triple-threat-north-korea-aligned-ta406-scams-spies-and-steals',
    type: 'vendor'
  },
  'other-unit42-2018-nokki': {
    title: 'New KONNI Malware attacking Eurasia and Southeast Asia',
    publisher: 'Palo Alto Networks Unit 42',
    date: '2018-09-27',
    url: 'https://unit42.paloaltonetworks.com/unit42-new-konni-malware-attacking-eurasia-southeast-asia/',
    type: 'vendor',
    note: { zh: '標題雖寫 KONNI，內文介紹的是新家族 NOKKI。', en: 'Despite the title, the article introduces the new NOKKI family.' }
  },
  'other-unit42-2024-10-contagious-interview': {
    title: 'Contagious Interview: DPRK Threat Actors Lure Tech Industry Job Seekers to Install New Variants of BeaverTail and InvisibleFerret Malware',
    publisher: 'Palo Alto Networks Unit 42',
    date: '2024-10-09',
    url: 'https://unit42.paloaltonetworks.com/north-korean-threat-actors-lure-tech-job-seekers-as-fake-recruiters/',
    type: 'vendor'
  },
  'other-unit42-2025-slow-pisces': {
    title: 'Slow Pisces Targets Developers With Coding Challenges and Introduces New Customized Python Malware',
    publisher: 'Palo Alto Networks Unit 42',
    date: '2025-04-14',
    url: 'https://unit42.paloaltonetworks.com/slow-pisces-new-custom-malware/',
    type: 'vendor'
  },
  'other-eset-2023-lightlesscan': {
    title: 'Lazarus luring employees with trojanized coding challenges: The case of a Spanish aerospace company',
    publisher: 'ESET Research',
    date: '2023-09-29',
    url: 'https://www.eset.com/blog/en/research/lazarus-luring-employees-trojanized-coding-challenges-case-spanish-aerospace-company',
    type: 'vendor'
  },
  'other-eset-2022-dolphin': {
    title: "Who's swimming in South Korean waters? Meet ScarCruft's Dolphin",
    publisher: 'ESET Research',
    date: '2022-11-30',
    url: 'https://www.eset.com/blog/en/research/whos-swimming-south-korean-waters-meet-scarcrufts-dolphin',
    type: 'vendor'
  },
  'other-eset-2025-deceptivedevelopment': {
    title: 'DeceptiveDevelopment targets freelance developers',
    publisher: 'ESET Research',
    date: '2025-02-20',
    url: 'https://www.eset.com/blog/en/research/deceptivedevelopment-targets-freelance-developers',
    type: 'vendor'
  },
  'other-kaspersky-2021-chinotto': {
    title: 'ScarCruft surveilling North Korean defectors and human rights activists',
    publisher: 'Kaspersky GReAT (Securelist)',
    date: '2021-11-29',
    url: 'https://securelist.com/scarcruft-surveilling-north-korean-defectors-and-human-rights-activists/105074/',
    type: 'vendor'
  },
  'other-kaspersky-2022-snatchcrypto': {
    title: 'The BlueNoroff cryptocurrency hunt is still on',
    publisher: 'Kaspersky GReAT (Securelist)',
    date: '2022-01-13',
    url: 'https://securelist.com/the-bluenoroff-cryptocurrency-hunt-is-still-on/105488/',
    type: 'vendor'
  },
  'other-jpcert-2023-dangerouspassword': {
    title: 'Attack Trends Related to DangerousPassword',
    publisher: 'JPCERT/CC',
    date: '2023-05-12',
    url: 'https://blogs.jpcert.or.jp/en/2023/05/dangerouspassword.html',
    type: 'vendor'
  },
  'other-elastic-2023-kandykorn': {
    title: 'Elastic catches DPRK passing out KANDYKORN',
    publisher: 'Elastic Security Labs',
    date: '2023-11-01',
    url: 'https://www.elastic.co/security-labs/elastic-catches-dprk-passing-out-kandykorn',
    type: 'vendor'
  },
  'other-symantec-2024-gomir': {
    title: 'Springtail: New Linux Backdoor Added to Toolkit',
    publisher: 'Symantec Threat Hunter Team (Broadcom)',
    date: '2024-05-16',
    url: 'https://www.security.com/threat-intelligence/springtail-kimsuky-backdoor-espionage',
    type: 'vendor'
  },
  'other-sekoia-2025-clickfake': {
    title: 'From Contagious to ClickFake Interview: Lazarus leveraging the ClickFix tactic',
    publisher: 'Sekoia TDR',
    date: '2025-03-31',
    url: 'https://www.sekoia.com/blog/clickfake-interview-campaign-by-lazarus',
    type: 'vendor'
  },
  'other-sekoia-2026-beyond-lazarus': {
    title: 'Beyond Lazarus: Organization of DPRK cyber capabilities',
    publisher: 'Sekoia TDR & Kudelski Security',
    date: '2026-09-07',
    url: 'https://www.sekoia.com/blog/beyond-lazarus-organization-of-dprk-cyber-capabilities',
    type: 'vendor'
  },
  'other-wiz-2025-tradertraitor': {
    title: 'TraderTraitor: Deep Dive',
    publisher: 'Wiz Research',
    date: '2025-07-28',
    url: 'https://www.wiz.io/blog/north-korean-tradertraitor-crypto-heist',
    type: 'vendor'
  },
  'other-bleepingcomputer-2025-03-qilin': {
    title: 'Microsoft: North Korean hackers join Qilin ransomware gang',
    publisher: 'BleepingComputer',
    date: '2025-03-07',
    url: 'https://www.bleepingcomputer.com/news/security/microsoft-north-korean-hackers-now-deploying-qilin-ransomware/',
    type: 'media'
  },
  'other-gtig-2025-02-cybercrime': {
    title: 'Cybercrime: A Multifaceted National Security Threat',
    publisher: 'Google Threat Intelligence Group',
    date: '2025-02-12',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/cybercrime-multifaceted-national-security-threat',
    type: 'vendor'
  }
});

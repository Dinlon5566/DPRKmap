/*
 * data/sources-clusters.js — 「威脅群集」補充（data/entities-clusters.js）新引用的來源。
 * 擁有者：threat clusters agent。每一筆都在 2026-12-06 實際開啟過。
 * 活頁面（Malpedia、Microsoft 威脅行為者頁、Recorded Future 研究頁）若頁面上沒有日期，date 用存取日並在 note 註明。
 * 既有來源（other-microsoft-2024-moonstone、other-microsoft-2025-jasper-sleet、other-microsoft-naming、
 * other-microsoft-2024-07-onyx-sleet、mandiant-2023-structure、other-malpedia-wagemole、other-sekoia-2026-beyond-lazarus 等）
 * 定義在別的 sources-*.js，這裡不重複宣告。
 */
DPRK.addSources({

  // ---------- H0lyGh0st（DEV-0530／Storm-0530） ----------
  'other-microsoft-2022-07-14-h0lygh0st': {
    title: 'North Korean threat actor targets small and midsize businesses with H0lyGh0st ransomware',
    publisher: 'Microsoft Threat Intelligence',
    date: '2022-07-14',
    url: 'https://www.microsoft.com/en-us/security/blog/2022/07/14/north-korean-threat-actor-targets-small-and-midsize-businesses-with-h0lygh0st-ransomware/',
    type: 'vendor'
  },
  'other-microsoft-si-storm-0530': {
    title: 'Storm-0530 (threat actor profile)',
    publisher: 'Microsoft Security Insider',
    date: '2024-01-25',
    url: 'https://www.microsoft.com/en-sg/security/security-insider/storm-0530',
    type: 'vendor',
    note: { zh: '活頁面，日期為頁面所載日期。', en: 'Living page; date is the date shown on the page.' }
  },
  'other-malpedia-storm-0530': {
    title: 'Storm-0530 (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/storm-0530',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'other-cisa-aa23-040a': {
    title: '#StopRansomware: Ransomware Attacks on Critical Infrastructure Fund DPRK Malicious Cyber Activities (AA23-040A)',
    publisher: 'NSA, FBI, CISA, HHS, ROK National Intelligence Service and ROK Defense Security Agency',
    date: '2023-02-09',
    url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-040a',
    type: 'gov'
  },

  // ---------- Coral Sleet（Storm-1877）／Pearl Sleet ----------
  'other-microsoft-2026-10-29-dprk-ai': {
    title: 'Tracking AI adoption in North Korean threat actor tradecraft',
    publisher: 'Microsoft Threat Intelligence',
    date: '2026-10-29',
    url: 'https://www.microsoft.com/en-us/security/blog/2026/10/29/tracking-ai-adoption-in-north-korean-threat-actor-tradecraft/',
    type: 'vendor'
  },
  'other-malpedia-pearl-sleet': {
    title: 'Pearl Sleet (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/pearl_sleet',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日；描述引自 Microsoft 2023-12 的 Defender 月報。', en: 'Living page with no modified date; date is the access date. Its description cites Microsoft\'s Defender monthly news of December 2023.' }
  },

  // ---------- UNC2970（Operation Dream Job） ----------
  'mandiant-2023-03-09-unc2970-part1': {
    title: 'Stealing the LIGHTSHOW (Part One) — North Korea\'s UNC2970',
    publisher: 'Mandiant Intelligence and Consulting (Google Cloud)',
    date: '2023-03-09',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/lightshow-north-korea-unc2970',
    type: 'vendor'
  },
  'mandiant-2023-03-09-unc2970-part2': {
    title: 'Stealing the LIGHTSHOW (Part Two) — LIGHTSHIFT and LIGHTSHOW',
    publisher: 'Mandiant Intelligence and Consulting (Google Cloud)',
    date: '2023-03-09',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/lightshift-and-lightshow',
    type: 'vendor'
  },
  'mandiant-2024-09-18-unc2970': {
    title: 'An Offer You Can Refuse: UNC2970 Backdoor Deployment Using Trojanized PDF Reader',
    publisher: 'Mandiant (Google Cloud)',
    date: '2024-09-18',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/unc2970-backdoor-trojanized-pdf-reader',
    type: 'vendor'
  },
  'other-gtig-2026-02-13-ai-tracker': {
    title: 'GTIG AI Threat Tracker: Distillation, Experimentation, and (Continued) Integration of AI for Adversarial Use',
    publisher: 'Google Threat Intelligence Group',
    date: '2026-02-13',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/distillation-experimentation-integration-ai-adversarial-use',
    type: 'vendor'
  },
  'other-malpedia-unc2970': {
    title: 'UNC2970 (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/unc2970',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'other-crowdstrike-2026-01-29-labyrinth': {
    title: 'LABYRINTH CHOLLIMA Evolves into Three Adversaries',
    publisher: 'CrowdStrike Intelligence',
    date: '2026-01-29',
    url: 'https://www.crowdstrike.com/en-us/blog/labyrinth-chollima-evolves-into-three-adversaries/',
    type: 'vendor'
  },

  // ---------- UNC3782 ----------
  'mandiant-2025-04-m-trends': {
    title: 'M-Trends 2025 Report',
    publisher: 'Mandiant (Google Cloud)',
    date: '2025-04-24',
    url: 'https://services.google.com/fh/files/misc/m-trends-2025-en.pdf',
    type: 'vendor'
  },

  // ---------- 別名對照：UNC1069、UNC5342、TAG-71、PurpleDelta ----------
  'mandiant-2026-02-10-unc1069': {
    title: 'UNC1069 Targets Cryptocurrency Sector with New Tooling and AI-Enabled Social Engineering',
    publisher: 'Mandiant (Google Cloud)',
    date: '2026-02-10',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/unc1069-targets-cryptocurrency-ai-social-engineering',
    type: 'vendor'
  },
  'other-malpedia-unc1069': {
    title: 'UNC1069 (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/unc1069',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'other-gtig-2025-10-17-etherhiding': {
    title: 'DPRK Adopts EtherHiding: Nation-State Malware Hiding on Blockchains',
    publisher: 'Google Threat Intelligence Group',
    date: '2025-10-17',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/dprk-adopts-etherhiding',
    type: 'vendor'
  },
  'other-malpedia-unc5342': {
    title: 'UNC5342 (threat actor)',
    publisher: 'Malpedia, Fraunhofer FKIE',
    date: '2026-12-06',
    url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/unc5342',
    type: 'academic',
    note: { zh: '活頁面，無修改日期，日期為存取日。', en: 'Living page with no modified date; date is the access date.' }
  },
  'rf-2023-06-tag-71': {
    title: 'North Korea-Aligned TAG-71 Spoofs Financial Institutions in Asia and US',
    publisher: 'Recorded Future (Insikt Group)',
    date: '2023-06',
    url: 'https://www.recordedfuture.com/research/north-korea-aligned-tag-71-spoofs-financial-institutions',
    type: 'vendor',
    note: { zh: '頁面沒有標示發布日期；The Record 於 2023-06-06 報導這份研究，故記為 2023-06。', en: 'The page shows no publication date; The Record reported the research on 6 June 2023, so it is dated June 2023.' }
  },
  'other-therecord-2023-06-06-tag71': {
    title: 'North Korean hackers spoof venture capital firms in Japan, Vietnam and US',
    publisher: 'The Record (Recorded Future News)',
    date: '2023-06-06',
    url: 'https://therecord.media/north-korean-hacking-group-spoofs-venture-capital-firms-finance-japan-vietnam',
    type: 'media'
  },
  'rf-purpledelta': {
    title: 'PurpleDelta\'s Fraudulent Employment Operations',
    publisher: 'Recorded Future (Insikt Group)',
    date: '2026-12-06',
    url: 'https://www.recordedfuture.com/research/purpledelta-fraudulent-employment-operations',
    type: 'vendor',
    note: { zh: '頁面沒有標示發布日期，日期為存取日；文中最晚的日期是 2025-11。', en: 'The page shows no publication date, so the access date is used; the latest date in the text is November 2025.' }
  }
});

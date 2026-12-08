/*
 * data/sources-codenames.js — data/codenames.js 新引用的來源。
 * 只宣告新的來源 id；已在別檔宣告過的 id 直接引用。
 * 每一筆都在 2026-12-08 實際開啟過。活頁面（廠商的威脅行為者頁面）若頁面上沒有日期，date 用存取日並在 note 註明。
 * 直接引用、未在此重複宣告的既有 id：other-microsoft-naming、other-microsoft-2024-moonstone、other-microsoft-2025-jasper-sleet、
 * other-microsoft-2022-07-14-h0lygh0st、mandiant-2018-apt37、mandiant-2018-apt38、mandiant-2023-apt43、mandiant-2024-apt45、
 * mandiant-2022-not-so-lazarus、mandiant-2023-structure、mandiant-2023-3cx、mandiant-2023-jumpcloud、mandiant-2024-unc5267、
 * mandiant-2023-03-09-unc2970-part1、other-gtig-2025-10-17-etherhiding、other-kaspersky-2013-kimsuky、other-proofpoint-2021-ta406、
 * other-proofpoint-2025-05-ta406、other-sophos-nickel-kimball、other-sophos-nickel-gladstone、other-unit42-2023-11、
 * other-elastic-2023-kandykorn、other-symantec-2024-gomir、rf-2023-06-tag-71、rf-purpledelta、rf-2026-01-purplebravo、
 * other-crowdstrike-2026-01-29-labyrinth、other-cisa-aa20-239a、other-cisa-aa22-108a、other-ahnlab-2024-10-16、
 * other-eset-2025-deceptivedevelopment、other-sekoia-2025-clickfake、other-microsoft-2022-09-zinc、
 * other-microsoft-2024-02-ai-threat-actors、other-microsoft-2020-11-cerium、other-trendmicro-2025-04-23-void-dokkaebi、
 * other-trendmicro-2026-04-21-void-dokkaebi。
 */
DPRK.addSources({

  // ---------- Microsoft ----------
  'other-microsoft-2023-04-18-naming-taxonomy': {
    title: 'Microsoft shifts to a new threat actor naming taxonomy',
    publisher: 'Microsoft Threat Intelligence',
    date: '2023-04-18',
    url: 'https://www.microsoft.com/en-us/security/blog/2023/04/18/microsoft-shifts-to-a-new-threat-actor-naming-taxonomy/',
    type: 'vendor'
  },
  'other-microsoft-2022-12-06-dev-0139': {
    title: 'DEV-0139 launches targeted attacks against the cryptocurrency industry',
    publisher: 'Microsoft Threat Intelligence',
    date: '2022-12-06',
    url: 'https://www.microsoft.com/en-us/security/blog/2022/12/06/dev-0139-launches-targeted-attacks-against-the-cryptocurrency-industry/',
    type: 'vendor'
  },

  // ---------- CrowdStrike（敵手檔案，活頁面） ----------
  'other-crowdstrike-velvet-chollima': {
    title: 'Velvet Chollima Adversary Profile',
    publisher: 'CrowdStrike',
    date: '2026-12-08',
    url: 'https://www.crowdstrike.com/adversaries/velvet-chollima/',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },
  'other-crowdstrike-labyrinth-chollima': {
    title: 'Labyrinth Chollima Adversary Profile',
    publisher: 'CrowdStrike',
    date: '2026-12-08',
    url: 'https://www.crowdstrike.com/adversaries/labyrinth-chollima/',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },
  'other-crowdstrike-silent-chollima': {
    title: 'Silent Chollima Adversary Profile',
    publisher: 'CrowdStrike',
    date: '2026-12-08',
    url: 'https://www.crowdstrike.com/adversaries/silent-chollima/',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },
  'other-crowdstrike-stardust-chollima': {
    title: 'Stardust Chollima Adversary Profile',
    publisher: 'CrowdStrike',
    date: '2026-12-08',
    url: 'https://www.crowdstrike.com/adversaries/stardust-chollima/',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },
  'other-crowdstrike-ricochet-chollima': {
    title: 'Ricochet Chollima Adversary Profile',
    publisher: 'CrowdStrike',
    date: '2026-12-08',
    url: 'https://www.crowdstrike.com/adversaries/ricochet-chollima/',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },
  'other-crowdstrike-famous-chollima': {
    title: 'Famous Chollima Adversary Profile',
    publisher: 'CrowdStrike',
    date: '2026-12-08',
    url: 'https://www.crowdstrike.com/adversaries/famous-chollima/',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },
  'other-crowdstrike-pressure-chollima': {
    title: 'Pressure Chollima Adversary Profile',
    publisher: 'CrowdStrike',
    date: '2026-12-08',
    url: 'https://www.crowdstrike.com/adversaries/pressure-chollima/',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },
  'other-crowdstrike-golden-chollima': {
    title: 'Golden Chollima Adversary Profile',
    publisher: 'CrowdStrike',
    date: '2026-12-08',
    url: 'https://www.crowdstrike.com/adversaries/golden-chollima/',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },

  // ---------- Mandiant／Google ----------
  'mandiant-2018-02-03-temp-reaper': {
    title: 'Attacks Leveraging Adobe Zero-Day (CVE-2018-4878) – Threat Attribution, Attack Scenario and Recommendations',
    publisher: 'FireEye (Mandiant)',
    date: '2018-02-03',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/attacks-leveraging-adobe-zero-day',
    type: 'vendor'
  },
  'mandiant-2023-apt43-report': {
    title: 'APT43: North Korean Group Uses Cybercrime to Fund Espionage Operations (full report)',
    publisher: 'Mandiant',
    date: '2023-03-28',
    url: 'https://services.google.com/fh/files/misc/apt43-report-en.pdf',
    type: 'vendor'
  },
  'other-google-tag-2023-04-05-archipelago': {
    title: 'How we’re protecting users from government-backed attacks from North Korea',
    publisher: 'Google Threat Analysis Group',
    date: '2023-04-05',
    url: 'https://blog.google/threat-analysis-group/how-were-protecting-users-from-government-backed-attacks-from-north-korea/',
    type: 'vendor'
  },
  'other-google-2024-06-13-brazil': {
    title: 'Insights on Cyber Threats Targeting Users and Enterprises in Brazil',
    publisher: 'Google Threat Analysis Group and Mandiant',
    date: '2024-06-13',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/cyber-threats-targeting-brazil',
    type: 'vendor'
  },

  // ---------- Secureworks（Sophos CTU 威脅檔案，活頁面） ----------
  'other-sophos-nickel-academy': {
    title: 'NICKEL ACADEMY | Threat Profile Detail',
    publisher: 'Sophos Counter Threat Unit',
    date: '2026-12-08',
    url: 'https://www.sophos.com/en-us/threat-profiles/nickel-academy',
    type: 'vendor',
    note: { zh: '原 Secureworks 威脅檔案，現由 Sophos 刊載。活頁面，未標日期，日期為存取日。', en: 'Former Secureworks threat profile, now published by Sophos. Living page with no date; date is the access date.' }
  },
  'other-sophos-nickel-hyatt': {
    title: 'NICKEL HYATT | Threat Profile Detail',
    publisher: 'Sophos Counter Threat Unit',
    date: '2026-12-08',
    url: 'https://www.sophos.com/en-us/threat-profiles/nickel-hyatt',
    type: 'vendor',
    note: { zh: '原 Secureworks 威脅檔案，現由 Sophos 刊載。活頁面，未標日期，日期為存取日。', en: 'Former Secureworks threat profile, now published by Sophos. Living page with no date; date is the access date.' }
  },
  'other-sophos-nickel-foxcroft': {
    title: 'NICKEL FOXCROFT | Threat Profile Detail',
    publisher: 'Sophos Counter Threat Unit',
    date: '2026-12-08',
    url: 'https://www.sophos.com/en-us/threat-profiles/nickel-foxcroft',
    type: 'vendor',
    note: { zh: '原 Secureworks 威脅檔案，現由 Sophos 刊載。活頁面，未標日期，日期為存取日。', en: 'Former Secureworks threat profile, now published by Sophos. Living page with no date; date is the access date.' }
  },
  'other-sophos-nickel-tapestry': {
    title: 'NICKEL TAPESTRY | Threat Profile Detail',
    publisher: 'Sophos Counter Threat Unit',
    date: '2026-12-08',
    url: 'https://www.sophos.com/en-us/threat-profiles/nickel-tapestry',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },

  // ---------- Palo Alto Networks Unit 42 ----------
  'other-unit42-2024-09-09-nk-threat-assessment': {
    title: 'Threat Assessment: North Korean Threat Groups',
    publisher: 'Palo Alto Networks Unit 42',
    date: '2024-09-09',
    url: 'https://unit42.paloaltonetworks.com/threat-assessment-north-korean-threat-groups-2024/',
    type: 'vendor'
  },
  'other-unit42-threat-actor-groups': {
    title: 'Threat Actor Groups Tracked by Palo Alto Networks Unit 42',
    publisher: 'Palo Alto Networks Unit 42',
    date: '2025-08-01',
    url: 'https://unit42.paloaltonetworks.com/threat-actor-groups-tracked-by-palo-alto-networks-unit-42/',
    type: 'vendor',
    note: { zh: '活頁面，日期為頁面所載的更新日期。', en: 'Living page; date is the update date shown on the page.' }
  },
  'other-unit42-2022-09-26-unsigned-dlls': {
    title: 'Hunting for Unsigned DLLs to Find APTs',
    publisher: 'Palo Alto Networks Unit 42',
    date: '2022-09-26',
    url: 'https://unit42.paloaltonetworks.com/unsigned-dlls/',
    type: 'vendor'
  },

  // ---------- Proofpoint ----------
  'other-proofpoint-2022-07-11-ta404': {
    title: 'Above the Fold and in Your Inbox: Tracing State-Aligned Activity Targeting Journalists, Media',
    publisher: 'Proofpoint',
    date: '2022-07-11',
    url: 'https://www.proofpoint.com/us/blog/threat-insight/above-fold-and-your-inbox-tracing-state-aligned-activity-targeting-journalists',
    type: 'vendor'
  },
  'other-proofpoint-2023-01-ta444': {
    title: 'TA444: The APT Startup Aimed at Acquisition (of Your Funds)',
    publisher: 'Proofpoint',
    date: '2023-01',
    url: 'https://www.proofpoint.com/us/blog/threat-insight/ta444-apt-startup-aimed-at-your-funds',
    type: 'vendor'
  },
  'other-proofpoint-2024-04-11-ta427': {
    title: 'From Social Engineering to DMARC Abuse: TA427’s Art of Information Gathering',
    publisher: 'Proofpoint',
    date: '2024-04-11',
    url: 'https://www.proofpoint.com/us/blog/threat-insight/social-engineering-dmarc-abuse-ta427s-art-information-gathering',
    type: 'vendor'
  },

  // ---------- Kaspersky ----------
  'other-kaspersky-2016-06-17-daybreak': {
    title: 'Operation Daybreak',
    publisher: 'Kaspersky (Securelist)',
    date: '2016-06-17',
    url: 'https://securelist.com/operation-daybreak/75100/',
    type: 'vendor'
  },
  'other-kaspersky-2017-04-03-lazarus-under-the-hood': {
    title: 'Lazarus Under The Hood',
    publisher: 'Kaspersky (Securelist)',
    date: '2017-04-03',
    url: 'https://securelist.com/lazarus-under-the-hood/77908/',
    type: 'vendor'
  },

  // ---------- Symantec ----------
  'other-symantec-2024-10-02-stonefly': {
    title: 'Stonefly: Extortion Attacks Continue Against U.S. Targets',
    publisher: 'Symantec Threat Hunter Team',
    date: '2024-10-02',
    url: 'https://www.security.com/threat-intelligence/stonefly-north-korea-extortion',
    type: 'vendor'
  },
  'other-symantec-2021-02-18-appleworm': {
    title: 'Lazarus: Three North Koreans Charged for Financially Motivated Attacks',
    publisher: 'Symantec Threat Hunter Team',
    date: '2021-02-18',
    url: 'https://www.security.com/threat-intelligence/lazarus-north-korea-indictment',
    type: 'vendor'
  },

  // ---------- IBM X-Force ----------
  'other-ibm-2023-itg10': {
    title: 'ITG10 likely targeting South Korean entities of interest to the Democratic People’s Republic of Korea (DPRK)',
    publisher: 'IBM X-Force',
    date: '2023',
    url: 'https://www.ibm.com/think/x-force/itg10-targeting-south-korean-entities',
    type: 'vendor',
    note: { zh: '頁面未標日期，依內文所述 2023 年 4 至 5 月的事件僅寫到年。', en: 'The page shows no date. The date is given to the year only, based on the April to May 2023 events it describes.' }
  },

  // ---------- Volexity ----------
  'other-volexity-2021-08-17-inkysquid': {
    title: 'North Korean APT InkySquid Infects Victims Using Browser Exploits',
    publisher: 'Volexity',
    date: '2021-08-17',
    url: 'https://www.volexity.com/blog/2021/08/17/north-korean-apt-inkysquid-infects-victims-using-browser-exploits/',
    type: 'vendor'
  },
  'other-volexity-2022-07-28-sharptongue': {
    title: 'SharpTongue Deploys Clever Mail-Stealing Browser Extension "SHARPEXT"',
    publisher: 'Volexity',
    date: '2022-07-28',
    url: 'https://www.volexity.com/blog/2022/07/28/sharptongue-deploys-clever-mail-stealing-browser-extension-sharpext/',
    type: 'vendor'
  },
  'other-volexity-2023-03-30-uta0040': {
    title: '3CX Supply Chain Compromise Leads to ICONIC Incident',
    publisher: 'Volexity',
    date: '2023-03-30',
    url: 'https://www.volexity.com/blog/2023/03/30/3cx-supply-chain-compromise-leads-to-iconic-incident/',
    type: 'vendor'
  },

  // ---------- 其他廠商 ----------
  'other-dragos-wassonite': {
    title: 'WASSONITE Threat Group: OT Adversary Profile',
    publisher: 'Dragos',
    date: '2026-12-08',
    url: 'https://www.dragos.com/threat/wassonite/',
    type: 'vendor',
    note: { zh: '活頁面，未標日期，日期為存取日。', en: 'Living page with no date; date is the access date.' }
  },
  'other-elastic-2023-07-14-rustbucket': {
    title: 'The DPRK strikes using a new variant of RUSTBUCKET',
    publisher: 'Elastic Security Labs',
    date: '2023-07-14',
    url: 'https://www.elastic.co/security-labs/DPRK-strikes-using-a-new-variant-of-rustbucket',
    type: 'vendor'
  },
  'other-talos-2018-01-16-group123': {
    title: 'Korea In The Crosshairs',
    publisher: 'Cisco Talos',
    date: '2018-01-16',
    url: 'https://blog.talosintelligence.com/korea-in-crosshairs/',
    type: 'vendor'
  },
  'other-talos-2016-02-24-blockbuster': {
    title: 'Operation Blockbuster: Coverage for the Lazarus Group',
    publisher: 'Cisco Talos',
    date: '2016-02-24',
    url: 'https://blogs.cisco.com/security/talos/operation-blockbuster',
    type: 'vendor'
  },
  'other-360-2023-01-apt-annual-2022': {
    title: '360 APT Annual Research Report 2022',
    publisher: '360 Advanced Threat Research Institute (Qihoo 360)',
    date: '2023-01',
    url: 'https://cdn.isc.360.com/iscvideo-bucket/360_APT_Annual_Research_Report_2022.pdf',
    type: 'vendor',
    note: { zh: '中文報告，英文標題取自檔名。日期取自檔案的修改時間。', en: 'Chinese-language report; the English title follows the file name. Date taken from the file’s modification time.' }
  },
  'other-ahnlab-2023-06-12-redeyes': {
    title: 'RedEyes Group Wiretapping Individuals (APT37)',
    publisher: 'AhnLab Security Emergency Response Center (ASEC)',
    date: '2023-06-12',
    url: 'https://asec.ahnlab.com/en/54349/',
    type: 'vendor'
  },
  'other-datadog-2024-10-24-tenacious-pungsan': {
    title: 'Tenacious Pungsan: A DPRK threat actor linked to Contagious Interview',
    publisher: 'Datadog Security Labs',
    date: '2024-10-24',
    url: 'https://securitylabs.datadoghq.com/articles/tenacious-pungsan-dprk-threat-actor-contagious-interview/',
    type: 'vendor'
  },
  'other-datadog-2024-07-31-stressed-pungsan': {
    title: 'Stressed Pungsan: DPRK-aligned threat actor leverages npm for initial access',
    publisher: 'Datadog Security Labs',
    date: '2024-07-31',
    url: 'https://securitylabs.datadoghq.com/articles/stressed-pungsan-dprk-aligned-threat-actor-leverages-npm-for-initial-access/',
    type: 'vendor'
  },
  'other-securonix-2024-04-24-devpopper': {
    title: 'Analysis of DEV#POPPER: New Attack Campaign Targeting Software Developers Likely Associated With North Korean Threat Actors',
    publisher: 'Securonix Threat Research',
    date: '2024-04-24',
    url: 'https://securonix.com/blog/analysis-of-devpopper-new-attack-campaign-targeting-software-developers-likely-associated-with-north-korean-threat-actors/',
    type: 'vendor'
  },
  'other-cisa-ta17-164a': {
    title: 'HIDDEN COBRA – North Korea’s DDoS Botnet Infrastructure (TA17-164A)',
    publisher: 'US-CERT (DHS) and FBI',
    date: '2017-06-13',
    url: 'https://www.cisa.gov/news-events/alerts/2017/06/13/hidden-cobra-north-koreas-ddos-botnet-infrastructure',
    type: 'gov'
  },

  // ---------- 2026-12-08 複核時補入 ----------
  'other-gtig-2026-07-25-naming': {
    title: 'Updated Cyber Threat Actor Naming System',
    publisher: 'Google Threat Intelligence Group',
    date: '2026-07-25',
    url: 'https://cloud.google.com/blog/topics/threat-intelligence/updated-cyber-threat-actor-naming-system',
    type: 'vendor'
  },
  'other-pwc-2022-08-talent-need-not-apply': {
    title: 'Talent Need Not Apply (Black Hat USA 2022)',
    publisher: 'PwC Global Threat Intelligence',
    date: '2022-08',
    url: 'https://i.blackhat.com/USA-22/Thursday/US-22-Wikoff-Talent-Need-Not-Apply.pdf',
    type: 'vendor',
    note: { zh: 'PwC 威脅情報團隊於 Black Hat USA 2022 的簡報。', en: 'Slides presented by PwC Global Threat Intelligence at Black Hat USA 2022.' }
  },
  'other-ntt-2025-05-08-waterplum-ottercookie': {
    title: 'Additional Features of OtterCookie Malware Used by WaterPlum',
    publisher: 'NTT Security Japan',
    date: '2025-05-08',
    url: 'https://jp.security.ntt/tech_blog/en-waterplum-ottercookie',
    type: 'vendor'
  },
  'other-fbi-2026-09-18-waterplum': {
    title: 'North Korean "WaterPlum," commonly referred to as "Contagious Interview," Cyber Actor Group Targeting IT Professionals; Activities of North Korean IT Workers in Japan, the United States and Europe',
    publisher: 'National Police Agency of Japan, National Cybersecurity Office of Japan, FBI, DC3, ASD\'s ACSC, BND and BfV',
    date: '2026-09-18',
    url: 'https://www.ic3.gov/CSA/2026/260918.pdf',
    type: 'gov'
  },
  'other-trendmicro-2026-annual-apt-2025': {
    title: 'Nation-Aligned APTs in 2025: AI-Fueled Threats and the Shifting Global Cyber Balance',
    publisher: 'Trend Micro',
    date: '2026-04',
    url: 'https://documents.trendmicro.com/assets/pdf/Annual-APT-Report-2025.pdf',
    type: 'vendor'
  }
});

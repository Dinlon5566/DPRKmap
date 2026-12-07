/*
 * data/sources-msmt.js — 2025 時代（MSMT 快照）使用的來源。
 * 擁有者：agent C。只收錄 MSMT/2025/2 報告本身引用的來源；
 * 網址只放報告中出現過或可確定的，其餘省略 url。
 */
DPRK.addSources({
  'msmt-2025-2': {
    title: "The DPRK's Violation and Evasion of UN Sanctions through Cyber and Information Technology Worker Activities (MSMT/2025/2)",
    publisher: 'Multilateral Sanctions Monitoring Team (MSMT)',
    date: '2025-10-22',
    type: 'gov',
    url: 'https://msmt.info/Publications/detail/MSMT%20Report/4221',
    note: {
      zh: '多邊制裁監督小組第 2 份報告，138 頁；報告期間 2024-01～2025-09。Figure 1（p. 13）為本圖 2025 年架構的主要依據。報告頁碼＝PDF 頁碼 − 2。',
      en: 'Second report of the 11-state Multilateral Sanctions Monitoring Team, 138 pages, covering 2024-01 to 2025-09. Figure 1 (p. 13) is the main basis for this chart\'s 2025 structure. Report page = PDF page − 2.'
    }
  },
  'unsc-res-2270': {
    title: 'UN Security Council Resolution 2270 (2016)',
    publisher: 'United Nations Security Council',
    date: '2016-03-02',
    type: 'un',
    url: 'https://undocs.org/S/RES/2270(2016)'
  },
  'unsc-res-2397': {
    title: 'UN Security Council Resolution 2397 (2017)',
    publisher: 'United Nations Security Council',
    date: '2017-12-22',
    type: 'un',
    url: 'https://undocs.org/S/RES/2397(2017)'
  },
  'unsc-sc13141': {
    title: 'Security Council Tightens Sanctions on Democratic People\'s Republic of Korea, Unanimously Adopting Resolution 2397 (2017) (press release SC/13141)',
    publisher: 'United Nations',
    date: '2017-12-22',
    url: 'https://press.un.org/en/2017/sc13141.doc.htm',
    type: 'un'
  },
  'poe-2023-171': {
    title: 'Final report of the Panel of Experts submitted pursuant to resolution 2627 (2022) (S/2023/171)',
    publisher: 'UN Security Council 1718 Committee Panel of Experts',
    date: '2023-03-07',
    type: 'un',
    url: 'https://undocs.org/S/2023/171'
  },
  'doj-2018-park': {
    title: 'North Korean Regime-Backed Programmer Charged With Conspiracy to Conduct Multiple Cyber Attacks and Intrusions',
    publisher: 'U.S. Department of Justice',
    date: '2018-09-06',
    type: 'doj',
    url: 'https://www.justice.gov/archives/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and'
  },
  'doj-2024-rim': {
    title: 'United States v. Rim Jong Hyok — indictment (Andariel / Maui ransomware)',
    publisher: 'U.S. Department of Justice',
    date: '2024-07-25',
    url: 'https://www.justice.gov/d9/2024-07/hyok_filed_indictment.pdf',
    type: 'doj'
  },
  'ofac-2024-03-27': {
    title: 'Treasury press release jy2215 (Chinyong Information Technology Cooperation Company and overseas IT worker delegations)',
    publisher: 'U.S. Department of the Treasury',
    date: '2024-03-27',
    url: 'https://home.treasury.gov/news/press-releases/jy2215',
    type: 'ofac'
  },
  'ofac-2025-01-16': {
    title: 'Treasury Targets IT Worker Network Generating Revenue for DPRK Weapons Programs (jy2790)',
    publisher: 'U.S. Department of the Treasury',
    date: '2025-01-16',
    url: 'https://home.treasury.gov/news/press-releases/jy2790',
    type: 'ofac'
  },
  'ofac-2025-08-27': {
    title: 'Treasury Sanctions Fraud Network Funding DPRK Weapons Programs (sb0230)',
    publisher: 'U.S. Department of the Treasury',
    date: '2025-08-27',
    url: 'https://home.treasury.gov/news/press-releases/sb0230',
    type: 'ofac'
  },
  'ofac-2025-11-04': {
    title: 'Treasury Sanctions DPRK Bankers and Institutions Involved in Laundering Cybercrime Proceeds and IT Worker Funds (sb0302)',
    publisher: 'U.S. Department of the Treasury',
    date: '2025-11-04',
    url: 'https://home.treasury.gov/news/press-releases/sb0302',
    type: 'ofac'
  },
  'dailynk-2025-03-lab227': {
    title: 'N. Korea ramps up cyber offensive: New research center to focus on AI-powered hacking (cited as MSMT/2025/2 fn. 36)',
    publisher: 'Daily NK (Jeong Tae Joo)',
    date: '2025-03-12',
    url: 'https://www.dailynk.com/english/n-korea-ramps-up-cyber-offensive-new-research-center-to-focus-on-ai-powered-hacking/',
    type: 'media'
  },
  'other-trendmicro-2017': {
    title: "A Closer Look at North Korea's Internet",
    publisher: 'Trend Micro',
    date: '2017',
    type: 'vendor',
    url: 'https://www.trendmicro.com/en/research/17/j/a-closer-look-at-north-koreas-internet.html'
  },
  'other-microsoft-2024-moonstone': {
    title: 'Moonstone Sleet emerges as new North Korean threat actor with new bag of tricks',
    publisher: 'Microsoft Threat Intelligence',
    date: '2024-05-28',
    type: 'vendor',
    url: 'https://www.microsoft.com/en-us/security/blog/2024/05/28/moonstone-sleet-emerges-as-new-north-korean-threat-actor-with-new-bag-of-tricks/'
  },
  'other-unit42-2023-11': {
    title: 'Hacking Employers and Seeking Employment: Two Job-Related Campaigns Bear Hallmarks of North Korean Threat Actors',
    publisher: 'Palo Alto Networks Unit 42',
    date: '2023-11',
    type: 'vendor',
    url: 'https://unit42.paloaltonetworks.com/two-campaigns-by-north-korea-bad-actors-target-job-hunters/'
  },
  'ofac-2025-07-08': {
    title: 'Sanctions Imposed on DPRK IT Workers Generating Revenue for the Kim Regime (sb0190)',
    publisher: 'U.S. Department of the Treasury',
    date: '2025-07-08',
    url: 'https://home.treasury.gov/news/press-releases/sb0190',
    type: 'ofac'
  },
  'ofac-2025-07-24': {
    title: 'Treasury Sanctions Clandestine IT Worker Network Funding the DPRK\'s Weapons Programs (sb0205)',
    publisher: 'U.S. Department of the Treasury',
    date: '2025-07-24',
    url: 'https://home.treasury.gov/news/press-releases/sb0205',
    type: 'ofac'
  },
  'doj-2025-01-23': {
    title: 'Two North Korean Nationals and Three Facilitators Indicted for Multi-Year Fraudulent Remote Information Technology Worker Scheme that Generated Revenue for the DPRK',
    publisher: 'U.S. Department of Justice',
    date: '2025-01-23',
    url: 'https://www.justice.gov/opa/pr/two-north-korean-nationals-and-three-facilitators-indicted-multi-year-fraudulent-remote',
    type: 'doj'
  },
  'doj-2025-06-30': {
    title: 'Justice Department Announces Coordinated, Nationwide Actions to Combat North Korean Remote Information Technology Workers\' Illicit Revenue Generation Schemes (25-680)',
    publisher: 'U.S. Department of Justice',
    date: '2025-06-30',
    url: 'https://www.justice.gov/opa/pr/justice-department-announces-coordinated-nationwide-actions-combat-north-korean-remote',
    type: 'doj'
  },
  'other-fbi-psa-2025-02-26': {
    title: 'North Korea Responsible for $1.5 Billion Bybit Hack (PSA I-022625-PSA)',
    publisher: 'FBI Internet Crime Complaint Center (IC3)',
    date: '2025-02-26',
    url: 'https://www.ic3.gov/PSA/2025/PSA250226',
    type: 'gov'
  },
  'other-cisa-aa22-108a': {
    title: 'TraderTraitor: North Korean State-Sponsored APT Targets Blockchain Companies (AA22-108A)',
    publisher: 'FBI, CISA, U.S. Treasury',
    date: '2022-04-18',
    url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-108a',
    type: 'gov'
  },
  'other-cisa-aa24-207a': {
    title: "North Korea Cyber Group Conducts Global Espionage Campaign to Advance Regime's Military and Nuclear Programs (AA24-207A)",
    publisher: 'FBI, CNMF, CISA, DC3, NSA, ROK NIS, ROK NPA, UK NCSC',
    date: '2024-07-25',
    url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-207a',
    type: 'gov'
  },
  'other-rfa-2024-07-25': {
    title: 'US offers $10M reward for info on North Korean hacker',
    publisher: 'Radio Free Asia',
    date: '2024-07-25',
    url: 'https://www.rfa.org/english/news/korea/hacker-reward-hospital-ransomware-07252024143325.html',
    type: 'media'
  },
  'other-rfj-2024-rim': {
    title: 'Rim Jong Hyok (림종혁) – Rewards For Justice',
    publisher: 'U.S. Department of State, Rewards for Justice',
    date: '2024-07-25',
    url: 'https://rewardsforjustice.net/rewards/rim-jong-hyok/',
    type: 'gov'
  },
  'other-microsoft-2025-jasper-sleet': {
    title: "Jasper Sleet: North Korean remote IT workers' evolving tactics to infiltrate organizations",
    publisher: 'Microsoft Threat Intelligence',
    date: '2025-06-30',
    url: 'https://www.microsoft.com/en-us/security/blog/2025/06/30/jasper-sleet-north-korean-remote-it-workers-evolving-tactics-to-infiltrate-organizations/',
    type: 'vendor'
  },
  'other-microsoft-2024-citrine': {
    title: 'North Korean threat actor Citrine Sleet exploiting Chromium zero-day',
    publisher: 'Microsoft Threat Intelligence',
    date: '2024-08-30',
    type: 'vendor',
    url: 'https://www.microsoft.com/en-us/security/blog/2024/08/30/north-korean-threat-actor-citrine-sleet-exploiting-chromium-zero-day/'
  },
  'other-radiant-2024-12': {
    title: 'Radiant Capital Incident Update',
    publisher: 'Radiant Capital',
    date: '2024-12-06',
    url: 'https://medium.com/@RadiantCapital/radiant-capital-incident-update-e56d8c23829e',
    type: 'media'
  },
  'other-kisa-2024-01': {
    title: 'Cyber Threat Trend Report (January 2024)',
    publisher: 'Korea Internet & Security Agency (KISA)',
    date: '2024-01',
    type: 'gov',
    url: 'https://www.kisa.or.kr/20205/form?postSeq=1025'
  },
  'other-kr-advisory-2024-08-05': {
    title: "Joint Cyber Security Advisory: DPRK State-Sponsored Hacking Group's Technology Theft in the Construction and Machinery Sectors",
    publisher: 'ROK cyber-security intelligence community (NIS et al.)',
    date: '2024-08-05',
    type: 'gov'
  },
  'other-ahnlab-2024-10-16': {
    title: 'Operation Code on Toast (TA-RedAnt / APT37, CVE-2024-38178)',
    publisher: 'AhnLab ASEC and ROK National Cyber Security Center',
    date: '2024-10-16',
    type: 'vendor',
    url: 'https://asec.ahnlab.com/en/83877/'
  }
});

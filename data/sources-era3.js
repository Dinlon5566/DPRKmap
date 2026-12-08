/*
 * data/sources-era3.js — 時代③（2016–2023）使用的來源。
 * 擁有者：agent E。只收錄實際開啟過的來源。
 * 另外引用（不在此宣告，由 agent C 在 sources-msmt.js 宣告）：
 *   msmt-2025-2、unsc-res-2270、unsc-res-2397、doj-2018-park、doj-2024-rim、other-cisa-aa22-108a（C）；mandiant-2022-not-so-lazarus（D）
 */
DPRK.addSources({
  /* ---------- UN ---------- */
  "unsc-1718-list": {
    title: "Security Council Consolidated List — Democratic People's Republic of Korea (1718 Committee) entries, incl. KPe.027, KPe.028, KPe.030, KPe.031, KPe.054",
    publisher: "United Nations Security Council",
    date: "2024-03-07",
    url: "https://main.un.org/securitycouncil/en/sanctions/1718/materials",
    type: "un"
  },
  "poe-2019-691": {
    title: "Midterm report of the Panel of Experts submitted pursuant to resolution 2464 (2019) (S/2019/691)",
    publisher: "UN Security Council 1718 Committee Panel of Experts",
    date: "2019-08-30",
    url: "https://documents.un.org/doc/undoc/gen/n19/243/04/pdf/n1924304.pdf",
    type: "un"
  },

  /* ---------- US DOJ ---------- */
  "doj-2021-02-17": {
    title: "3 North Korean Military Hackers Indicted in Wide-Ranging Scheme to Commit Cyberattacks and Financial Crimes Across the Globe (Jon Chang Hyok, Kim Il, Park Jin Hyok)",
    publisher: "U.S. Attorney's Office, Central District of California (republished by U.S. Secret Service)",
    date: "2021-02-17",
    url: "https://www.secretservice.gov/newsroom/releases/2021/02/3-north-korean-military-hackers-indicted-wide-ranging-scheme-commit",
    type: "doj"
  },

  /* ---------- US Treasury / OFAC ---------- */
  "ofac-2018-09-13": {
    title: "Treasury Targets North Korea-Controlled Information Technology Companies in China and Russia (sm481)",
    publisher: "U.S. Department of the Treasury",
    date: "2018-09-13",
    url: "https://home.treasury.gov/news/press-releases/sm481",
    type: "ofac"
  },
  "ofac-2019-09-13": {
    title: "Treasury Sanctions North Korean State-Sponsored Malicious Cyber Groups (sm774)",
    publisher: "U.S. Department of the Treasury",
    date: "2019-09-13",
    url: "https://home.treasury.gov/news/press-releases/sm774",
    type: "ofac"
  },
  "ofac-2023-05-23": {
    title: "Treasury Targets DPRK Malicious Cyber and Illicit IT Worker Activities (jy1498)",
    publisher: "U.S. Department of the Treasury",
    date: "2023-05-23",
    url: "https://home.treasury.gov/news/press-releases/jy1498",
    type: "ofac"
  },
  "ofac-2023-05-23-fr": {
    title: "Notice of OFAC Sanctions Actions (FR Doc. 2023-11352): Pyongyang University of Automation, Technical Reconnaissance Bureau, 110th Research Center, Chinyong Information Technology Cooperation Company",
    publisher: "U.S. Department of the Treasury, Office of Foreign Assets Control (Federal Register)",
    date: "2023-05-30",
    url: "https://public-inspection.federalregister.gov/2023-11352.pdf",
    type: "ofac"
  },

  /* ---------- US government advisories ---------- */
  "other-2022-05-16-it-advisory": {
    title: "Guidance on the Democratic People's Republic of Korea Information Technology Workers",
    publisher: "U.S. Department of State, U.S. Department of the Treasury, Federal Bureau of Investigation",
    date: "2022-05-16",
    url: "https://ofac.treasury.gov/media/923126/download",
    type: "gov"
  },
  "other-cisa-aa20-301a": {
    title: "North Korean Advanced Persistent Threat Focus: Kimsuky (AA20-301A)",
    publisher: "CISA, FBI, U.S. Cyber Command Cyber National Mission Force",
    date: "2020-10-27",
    url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-301a",
    type: "gov"
  },
  "other-cisa-aa21-048a": {
    title: "AppleJeus: Analysis of North Korea's Cryptocurrency Malware (AA21-048A)",
    publisher: "FBI, CISA, U.S. Department of the Treasury",
    date: "2021-02-17",
    url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-048a",
    type: "gov"
  },
  /* other-cisa-aa22-108a（2022-04-18）由 agent C 在 sources-msmt.js 宣告，本檔直接引用。 */
  "other-cisa-aa22-187a": {
    title: "North Korean State-Sponsored Cyber Actors Use Maui Ransomware to Target the Healthcare and Public Health Sector (AA22-187A)",
    publisher: "FBI, CISA, U.S. Department of the Treasury",
    date: "2022-07-06",
    url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-187a",
    type: "gov"
  },

  /* ---------- Vendors ---------- */
  "mandiant-2018-apt38": {
    title: "APT38: Details on New North Korean Regime-Backed Threat Group",
    publisher: "FireEye / Mandiant",
    date: "2018-10-03",
    url: "https://cloud.google.com/blog/topics/threat-intelligence/apt38-details-on-new-north-korean-regime-backed-threat-group",
    type: "vendor"
  },
  /* mandiant-2022-not-so-lazarus（2022-03-23）由 agent D 在 sources-historical.js 宣告，本檔直接引用。 */
  "mandiant-2023-apt43": {
    title: "APT43: North Korean Group Uses Cybercrime to Fund Espionage Operations",
    publisher: "Mandiant (Google Cloud)",
    date: "2023-03-28",
    url: "https://cloud.google.com/blog/topics/threat-intelligence/apt43-north-korea-cybercrime-espionage/",
    type: "vendor"
  },
  "mandiant-2023-structure": {
    title: "Assessed Cyber Structure and Alignments of North Korea in 2023",
    publisher: "Mandiant (Google Cloud)",
    date: "2023-10-10",
    url: "https://cloud.google.com/blog/topics/threat-intelligence/north-korea-cyber-structure-alignment-2023/",
    type: "vendor"
  },
  "other-microsoft-naming": {
    title: "How Microsoft names threat actors (threat actor name table)",
    publisher: "Microsoft Learn (Microsoft Defender XDR documentation)",
    date: "2026-11-18",
    url: "https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming",
    type: "vendor"
  },

  /* ---------- Media / academic ---------- */
  "dailynk-2020-06-16-mps-rename": {
    title: "Behind the Ministry of People's Security's recent name change (Ha Yuna)",
    publisher: "Daily NK",
    date: "2020-06-16",
    url: "https://www.dailynk.com/english/behind-the-ministry-of-peoples-securitys-recent-name-change/",
    type: "media"
  },
  "other-columbia-kls-sac": {
    title: "2016 Revision: The Rise of the State Affairs Commission (SAC)",
    publisher: "Center for Korean Legal Studies, Columbia Law School",
    date: "2016",
    url: "https://kls.law.columbia.edu/content/2016-revision-rise-state-affairs-commission-sac",
    type: "academic"
  },
  "other-ap-2022-12-nis": {
    title: "North Korea Hackers Stole $1.2B in Virtual Assets Over 5 Years: Spy Agency (Hyung-Jin Kim, AP; reports ROK NIS estimate)",
    publisher: "Associated Press (via Insurance Journal)",
    date: "2022-12-28",
    url: "https://www.insurancejournal.com/news/international/2022/12/28/700852.htm",
    type: "media"
  },
  "other-register-2024-07-26": {
    title: "US indicts alleged North Korean Andariel operative Rim Jong Hyok",
    publisher: "The Register",
    date: "2024-07-26",
    url: "https://www.theregister.com/2024/07/26/andariel_indictment_north_korea",
    type: "media"
  },
  "ofac-2023-11-30": {
    title: "Treasury Targets DPRK's International Agents and Illicit Cyber Intrusion Group (jy1938)",
    publisher: "U.S. Department of the Treasury",
    date: "2023-11-30",
    url: "https://home.treasury.gov/news/press-releases/jy1938",
    type: "ofac"
  },
  "other-dtex-2025-05-14-cyber-syndicate": {
    title: "Exposing DPRK's Cyber Syndicate and Hidden IT Workforce",
    publisher: "DTEX Systems",
    date: "2025-05-14",
    url: "https://reports.dtex.ai/DTEX-Exposing+DPRK+Cyber+Syndicate+and+Hidden+IT+Workforce.pdf",
    type: "vendor"
  }
});

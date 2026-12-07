/*
 * data/sources-groups.js — 獨立區塊（金融管道、上級不明的單位、洗錢與變現服務、境外協力者、合作的犯罪集團）所用的新來源。
 * 擁有者：independent-blocks agent。配套實體見 data/entities-groups.js。
 * 只放新 id；每筆都在 2026-12-06 實際開啟過。既有來源（如 ofac-2025-11-04、ofac-2023-04-24-jy1435、ofac-2025-07-08）不在此重複宣告。
 */
(function () {
  DPRK.addSources({
    'ofac-2017-09-26-sm0165': {
      title: 'Treasury Sanctions Banks and Representatives Linked to North Korean Financial Networks (sm0165)',
      publisher: 'U.S. Department of the Treasury',
      date: '2017-09-26',
      url: 'https://home.treasury.gov/news/press-releases/sm0165',
      type: 'ofac'
    },
    'ofac-2020-03-02-sm924': {
      title: 'Treasury Sanctions Individuals Laundering Cryptocurrency for Lazarus Group (sm924)',
      publisher: 'U.S. Department of the Treasury',
      date: '2020-03-02',
      url: 'https://home.treasury.gov/news/press-releases/sm924',
      type: 'ofac'
    },
    'ofac-2022-05-06-blender': {
      title: 'U.S. Treasury Issues First-Ever Sanctions on a Virtual Currency Mixer, Targets DPRK Cyber Threats (jy0768)',
      publisher: 'U.S. Department of the Treasury',
      date: '2022-05-06',
      url: 'https://home.treasury.gov/news/press-releases/jy0768',
      type: 'ofac'
    },
    'ofac-2022-08-08-tornado': {
      title: 'U.S. Treasury Sanctions Notorious Virtual Currency Mixer Tornado Cash (jy0916)',
      publisher: 'U.S. Department of the Treasury',
      date: '2022-08-08',
      url: 'https://home.treasury.gov/news/press-releases/jy0916',
      type: 'ofac'
    },
    'ofac-2023-11-29-sinbad': {
      title: 'Treasury Sanctions Mixer Used by the DPRK to Launder Stolen Virtual Currency (jy1933)',
      publisher: 'U.S. Department of the Treasury',
      date: '2023-11-29',
      url: 'https://home.treasury.gov/news/press-releases/jy1933',
      type: 'ofac'
    },
    'ofac-2025-03-21-tornado-delisting': {
      title: 'Tornado Cash Delisting (sb0057)',
      publisher: 'U.S. Department of the Treasury',
      date: '2025-03-21',
      url: 'https://home.treasury.gov/news/press-releases/sb0057',
      type: 'ofac'
    },
    'ofac-2025-09-25-sb0264': {
      title: 'Treasury Targets Arms Trafficking Network and Financial Facilitators for DPRK Weapons Programs (sb0264)',
      publisher: 'U.S. Department of the Treasury',
      date: '2025-09-25',
      url: 'https://home.treasury.gov/news/press-releases/sb0264',
      type: 'ofac'
    },
    'ofac-2025-11-04-recent-actions': {
      title: 'OFAC Recent Actions 2025-11-04 — North Korea designations and SDN updates (Cheil Credit Bank a.k.a. First Credit Bank; Ryujong Credit Bank; KMCTC)',
      publisher: 'Office of Foreign Assets Control, U.S. Department of the Treasury',
      date: '2025-11-04',
      url: 'https://ofac.treasury.gov/recent-actions/20251104',
      type: 'ofac'
    },
    'other-fincen-2025-05-01-huione': {
      title: 'FinCEN Finds Cambodia-Based Huione Group to be of Primary Money Laundering Concern, Proposes Rule to Combat Cyber Scams and Heists',
      publisher: 'Financial Crimes Enforcement Network (FinCEN), U.S. Department of the Treasury',
      date: '2025-05-01',
      url: 'https://www.fincen.gov/news/news-releases/fincen-finds-cambodia-based-huione-group-be-primary-money-laundering-concern',
      type: 'gov'
    },
    'other-fincen-2025-10-14-huione': {
      title: 'FinCEN Issues Final Rule Severing Huione Group from the U.S. Financial System',
      publisher: 'Financial Crimes Enforcement Network (FinCEN), U.S. Department of the Treasury',
      date: '2025-10-14',
      url: 'https://www.fincen.gov/news/news-releases/fincen-issues-final-rule-severing-huione-group-us-financial-system',
      type: 'gov'
    },
    'doj-2025-03-07-garantex': {
      title: 'Garantex Cryptocurrency Exchange Disrupted in International Operation',
      publisher: 'U.S. Department of Justice',
      date: '2025-03-07',
      url: 'https://www.justice.gov/opa/pr/garantex-cryptocurrency-exchange-disrupted-international-operation',
      type: 'doj',
      note: {
        zh: '司法部新聞稿本身沒有提到北韓；與 Lazarus 的關聯見 TechCrunch 對起訴書的報導。',
        en: 'The DOJ press release itself does not mention North Korea; the Lazarus link comes from TechCrunch\'s reporting on the indictment.'
      }
    },
    'other-techcrunch-2025-03-07-garantex': {
      title: 'US charges admins of Garantex for allegedly facilitating crypto money laundering for terrorists and hackers',
      publisher: 'TechCrunch',
      date: '2025-03-07',
      url: 'https://techcrunch.com/2025/03/07/us-charges-admins-of-garantex-for-allegedly-facilitating-crypto-money-laundering-for-terrorists-and-hackers',
      type: 'media'
    },
    'doj-2025-07-24-chapman': {
      title: 'Arizona Woman Sentenced for $17M Information Technology Worker Fraud Scheme that Generated Revenue for North Korea',
      publisher: 'U.S. Department of Justice',
      date: '2025-07-24',
      url: 'https://www.justice.gov/opa/pr/arizona-woman-sentenced-17m-information-technology-worker-fraud-scheme-generated-revenue',
      type: 'doj'
    },
    'doj-2026-04-15-wang': {
      title: 'Two U.S. Nationals Sentenced for Facilitating Fraudulent Remote Information Technology Worker Scheme that Generated $5M in Revenue for the Democratic People\'s Republic of Korea',
      publisher: 'U.S. Department of Justice',
      date: '2026-04-15',
      url: 'https://www.justice.gov/opa/pr/two-us-nationals-sentenced-facilitating-fraudulent-remote-information-technology-worker',
      type: 'doj'
    },
    'doj-2026-05-06-knoot-prince': {
      title: 'Two U.S. Nationals Sentenced for Facilitating Fraudulent Remote Information Technology Worker Schemes to Generate Revenue for the Democratic People\'s Republic of Korea',
      publisher: 'U.S. Department of Justice',
      date: '2026-05-06',
      url: 'https://www.justice.gov/opa/pr/two-us-nationals-sentenced-facilitating-fraudulent-remote-information-technology-worker-0',
      type: 'doj'
    },
    'other-bleepingcomputer-2026-05-laptop-farms': {
      title: 'Americans sentenced for running "laptop farms" for North Korea',
      publisher: 'BleepingComputer',
      date: '2026-05-07',
      url: 'https://www.bleepingcomputer.com/news/security/americans-sentenced-for-running-laptop-farms-for-north-korea/',
      type: 'media',
      note: {
        zh: '轉述美國司法部對 Matthew Knoot 與 Erick Ntekereze Prince 的判刑公告。',
        en: 'Relays the US Justice Department\'s sentencing announcement for Matthew Knoot and Erick Ntekereze Prince.'
      }
    },
    'other-unit42-2024-10-30-play': {
      title: 'Jumpy Pisces Engages in Play Ransomware',
      publisher: 'Palo Alto Networks Unit 42',
      date: '2024-10-30',
      url: 'https://unit42.paloaltonetworks.com/north-korean-threat-group-play-ransomware/',
      type: 'vendor'
    },
    'other-koreaherald-2025-10-22-msmt': {
      title: 'N. Korea has stolen $2.84b in crypto since 2024 as China aids cash-out: report',
      publisher: 'The Korea Herald',
      date: '2025-10-22',
      url: 'https://www.koreaherald.com/article/10599201',
      type: 'media',
      note: {
        zh: '報導 2025 年的多邊制裁監督報告關於柬埔寨 Huione 與海外仲介的發現。',
        en: 'Reports the findings of the 2025 multilateral sanctions-monitoring report on Cambodia\'s Huione and overseas brokers.'
      }
    },
    'other-protos-2025-10-23-msmt': {
      title: 'Crypto has become Kim Jong-Un\'s lifeline — and Russia\'s secret weapon',
      publisher: 'Protos',
      date: '2025-10-23',
      url: 'https://protos.com/crypto-has-become-kim-jong-uns-lifeline-and-russias-secret-weapon',
      type: 'media',
      note: {
        zh: '轉述 2025 年的多邊制裁監督報告：221 總局等北韓官員把加密貨幣用到採購交易，包括以 USDT 付款。',
        en: 'Relays the 2025 multilateral sanctions-monitoring report: the 221 General Bureau and other DPRK officials extended crypto use to procurement deals, including payment in USDT.'
      }
    }
  });
})();

/*
 * data/sources-history-apt.js — 2009–2015 back-fill：Temp.Hermit、APT38、Andariel、APT37、Konni 早期活動的新來源。
 * 只呼叫 DPRK.addSources（只有新 id）；其餘引用 sources-msmt / sources-historical / sources-era3 / sources-intel / sources-ops 的既有 id。
 * 每個網址都在 2026-12-06 實際開啟過。
 */
DPRK.addSources({
  'other-securityweek-2018-02-20-apt37': {
    title: 'North Korean Hacking Group APT37 Expands Targets',
    publisher: 'SecurityWeek',
    date: '2018-02-20',
    url: 'https://www.securityweek.com/north-korean-hacking-group-apt37-expands-targets/',
    type: 'media',
    note: {
      zh: '轉述 FireEye 2018 年的 APT37 完整報告（該 PDF 無法自動開啟）：至少自 2012 年起活動、主要鎖定南韓，以及 FireEye 認定其為北韓政府工作的依據。',
      en: 'Relays FireEye\'s full 2018 APT37 report (the PDF could not be opened automatically): active since at least 2012, mainly against South Korea, and the evidence FireEye gives for tying it to the North Korean government.'
    }
  },
  'other-securityweek-2018-10-03-apt38': {
    title: 'North Korean Attacks on Banks Attributed to ‘APT38’ Group',
    publisher: 'SecurityWeek',
    date: '2018-10-03',
    url: 'https://www.securityweek.com/north-korean-attacks-banks-attributed-apt38-group/',
    type: 'media',
    note: {
      zh: '轉述 FireEye 2018 年的 APT38 完整報告：2014 年 2 月首次發現，並把 2015 年越南 TP Bank 案列為其行動之一。',
      en: 'Relays FireEye\'s full 2018 APT38 report: first spotted in February 2014, with the 2015 attempt on Vietnam\'s TP Bank counted among its operations.'
    }
  },
  'other-cnbc-2016-05-15-tpbank': {
    title: 'Vietnam\'s Tien Phong Bank says it was second bank hit by SWIFT cyber attack',
    publisher: 'CNBC (Reuters reporting)',
    date: '2016-05-15',
    url: 'https://www.cnbc.com/2016/05/15/vietnams-tien-phong-bank-says-it-was-second-bank-hit-by-swift-cyber-attack.html',
    type: 'media'
  },
  'other-talos-2017-05-03-konni': {
    title: 'KONNI: A Malware Under The Radar For Years',
    publisher: 'Cisco Talos',
    date: '2017-05-03',
    url: 'https://blog.talosintelligence.com/konni-malware-under-radar-for-years/',
    type: 'vendor'
  },
  'other-ahnlab-2018-07-andariel': {
    title: 'アンダリエルの攻撃パターン変化 (Changes in Andariel\'s attack patterns), Press Ahn Vol. 55',
    publisher: 'AhnLab (Japan)',
    date: '2018-07',
    url: 'https://www.ahnlab.com/jp/contents/content-center/pdf/34883',
    type: 'vendor',
    note: {
      zh: '日文版摘要，內容取自 AhnLab 2018 年的韓文 Andariel 分析報告。',
      en: 'Japanese-language summary of AhnLab\'s 2018 Korean-language Andariel report.'
    }
  }
});

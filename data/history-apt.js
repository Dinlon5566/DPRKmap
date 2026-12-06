/*
 * data/history-apt.js — 2009–2015 back-fill：替 Temp.Hermit、APT38、Andariel、APT37、Konni 補上本時代的時間軸、
 * 行動、外部情資與手法。只呼叫 DPRK.addPatch，不定義實體。
 * 新來源宣告在 data/sources-history-apt.js；其餘引用既有 id（msmt-2025-2、mandiant-*、doj-*、other-mitre-* 等）。
 * 每個實體的 sources 會自動補上本檔用到的來源 id（取聯集），讓參考文獻清單顯示。
 */
(function () {
  function T(zh, en) { return { zh: zh, en: en }; }
  function tl(date, zh, en, confidence, sources) { return { date: date, zh: zh, en: en, sources: sources, confidence: confidence }; }
  function inc(date, name, summary, confidence, sources, loss) {
    var x = { date: date, name: name, summary: summary, confidence: confidence, sources: sources };
    if (loss) x.loss = loss;
    return x;
  }
  function intel(date, summary, sources) { return { date: date, summary: summary, sources: sources }; }
  // addPatch that also adds every source id used in the patch to the entity's own source list
  function P(id, patch) {
    var seen = {}, ids = [];
    Object.keys(patch).forEach(function (k) {
      (patch[k] || []).forEach(function (item) {
        (item && item.sources || []).forEach(function (s) {
          var sid = typeof s === 'string' ? s : s.id;
          if (!seen[sid]) { seen[sid] = true; ids.push(sid); }
        });
      });
    });
    patch.sources = ids;
    DPRK.addPatch(id, patch);
  }

  var M25 = function (p) { return { id: 'msmt-2025-2', loc: p }; };
  var SW37 = 'other-securityweek-2018-02-20-apt37';
  var SW38 = 'other-securityweek-2018-10-03-apt38';
  var TPB = 'other-cnbc-2016-05-15-tpbank';
  var TALOS = 'other-talos-2017-05-03-konni';
  var AHN = 'other-ahnlab-2018-07-andariel';

  /* ---------- Temp.Hermit ---------- */
  P('temp-hermit', {
    timeline: [
      tl('2013', 'Mandiant 說 TEMP.Hermit 至少自 2013 年起活動，替平壤蒐集戰略情報，目標包括全球的政府、國防、電信與金融機構。業界所說的「Lazarus Group」，最常指的就是 TEMP.Hermit。',
        'Mandiant says TEMP.Hermit has been active since at least 2013, collecting strategic intelligence for Pyongyang from government, defence, telecoms and financial targets worldwide. It is the cluster most often meant by "Lazarus Group".',
        'reported', ['mandiant-2022-not-so-lazarus'])
    ],
    incidents: [
      inc('2014-11',
        T('Sony Pictures 破壞性攻擊', 'Sony Pictures destructive attack'),
        T('2014 年 11 月，為報復電影《名嘴出任務》（The Interview），駭客對 Sony Pictures Entertainment 發動破壞性攻擊，竊取並公開機密資料。12 月駭客又鎖定預定上映該片的 AMC 戲院。FBI 2014 年 12 月認定北韓政府應負責。美國 2021 年起訴三名偵察總局駭客時，把此案列為他們的共謀行動之一。2025 年的多邊制裁監督報告則把此案記在 Temp.Hermit 名下。',
          'In November 2014, in retaliation for the film The Interview, hackers launched a destructive attack on Sony Pictures Entertainment and stole and leaked confidential data. In December they targeted the AMC Theatres chain that planned to screen it. The FBI held the North Korean government responsible in December 2014. The 2021 US indictment of three RGB hackers lists the attack among their conspiracy\'s acts, and the 2025 multilateral sanctions-monitoring report credits it to Temp.Hermit.'),
        'confirmed', [M25('pp. 15, 17'), 'doj-2021-02-17', 'doj-fbi-2014-12-19-sony'])
    ]
  });

  /* ---------- APT38 / Bluenoroff ---------- */
  P('apt38-bluenoroff', {
    incidents: [
      inc('2015',
        T('越南先鋒銀行（TPBank）SWIFT 詐欺轉帳未遂', 'Attempted SWIFT fraud at Vietnam\'s Tien Phong Bank (TPBank)'),
        T('2015 年第四季，有人利用越南先鋒銀行委外連接 SWIFT 的廠商基礎設施，發出可疑轉帳要求，想轉走逾 100 萬歐元。銀行及時聯絡相關各方，攔下了這筆資金。BAE Systems 指出所用惡意程式的運作方式與 2016 年孟加拉央行竊案相似。FireEye 2018 年把此案列為 APT38 的行動之一。美國 2021 年的起訴書也把 2015 年起對越南等地銀行的竊取企圖算在偵察總局駭客名下。',
          'In the fourth quarter of 2015 someone used the infrastructure of the outside vendor that connected Vietnam\'s Tien Phong Bank to SWIFT. Through it they sent suspicious transfer requests for more than 1 million euros, but the bank contacted the parties involved in time and stopped the money moving. BAE Systems said the malware worked like that used in the 2016 Bangladesh Bank heist. FireEye counted the attempt among APT38\'s operations in 2018. A 2021 US indictment also includes attempted bank thefts in Vietnam and elsewhere from 2015 onwards among the RGB hackers\' crimes.'),
        'reported', [TPB, SW38, 'doj-2021-02-17'],
        T('未遂：逾 100 萬歐元（約 110 萬美元）', 'attempted: over 1 million euros (about US$1.1 million)'))
    ],
    intel: [
      intel('2018-10-03',
        T('SecurityWeek 轉述 FireEye 的完整報告指出，APT38 在 2014 年 2 月首次被發現，大約是聯合國禁止北韓大額現金轉移一年後。FireEye 認為 2015 年越南 TP Bank 案也是 APT38 所為。',
          'SecurityWeek, relaying FireEye\'s full report, says APT38 was first spotted in February 2014, roughly a year after the UN barred North Korea from bulk cash transfers. FireEye counts the 2015 attempt on Vietnam\'s TP Bank among its operations.'),
        [SW38])
    ]
  });

  /* ---------- Andariel ---------- */
  P('andariel', {
    timeline: [
      tl('2009', 'Mandiant 依惡意程式樣本判斷，APT45（即 Andariel）最早在 2009 年就進行間諜行動。MITRE ATT&CK 也寫 Andariel 至少自 2009 年起活動。',
        'Mandiant judges from malware samples that APT45 (Andariel) was carrying out espionage as early as 2009. MITRE ATT&CK likewise says it has been active since at least 2009.',
        'reported', ['mandiant-2024-apt45', 'other-mitre-g0138'])
    ],
    incidents: [
      inc('2015',
        T('鎖定首爾國際航太暨國防展參展企業', 'Phishing of Seoul ADEX exhibitors'),
        T('AhnLab 指出，Andariel 早期鎖定軍方機關與國防產業。2015 年，Andariel 把偽裝成展覽相關內容、內含巨集的文件，寄給參加首爾國際航太暨國防展（ADEX）的企業，誘使收件者下載 Rifdoor 後門的變種。這是 AhnLab 單一廠商的歸因。',
          'AhnLab says Andariel first went after military bodies and the defence industry. In 2015 it emailed companies attending the Seoul International Aerospace & Defense Exhibition (ADEX) documents dressed up as event material, with macros that downloaded a variant of the Rifdoor backdoor. The attribution is AhnLab\'s alone.'),
        'reported', [AHN])
    ],
    intel: [
      intel('2018-07',
        T('AhnLab：Andariel 是 Lazarus 的子群，2015 年起確認其活動。Andariel 與 2014–2015 年的「Operation Black Mine」攻擊有關。Black Mine 曾被懷疑涉及 2008 年南韓軍方機關遭駭，以及 2013 年 3·20 網路癱瘓（DarkSeoul）。2015 年起，Andariel 也利用南韓企業常用的集中式 IT 管理軟體的漏洞散布惡意程式。',
          'AhnLab: Andariel, a Lazarus subgroup, has been confirmed active since 2015. It is linked to the 2014–2015 "Operation Black Mine" attacks, which were suspected of involvement in a 2008 hack of South Korean military bodies and the 20 March 2013 network disruption (DarkSeoul). From 2015 it also abused flaws in centralised IT-management software widely used by South Korean companies to spread malware.'),
        [AHN])
    ],
    ttps: [
      { id: 'T1072', name: T('軟體部署工具（集中式 IT 管理軟體）', 'Software Deployment Tools (centralised IT-management software)'),
        note: T('AhnLab：2015 年起盜用企業集中管理系統的管理員帳號，或利用其用戶端代理程式的漏洞，把惡意程式推送到內網電腦。', 'AhnLab: from 2015 it hijacked administrator accounts on companies\' central management systems, or exploited flaws in their client agents, to push malware to internal PCs.'),
        sources: [AHN] }
    ],
    malware: [
      { name: 'Rifdoor', kind: 'backdoor',
        note: T('AhnLab：2015 年攻擊首爾國際航太暨國防展參展企業時，以巨集文件下載 Rifdoor 的變種。', 'AhnLab: in the 2015 attacks on Seoul ADEX exhibitors, macro documents downloaded a Rifdoor variant.'),
        sources: [AHN] }
    ]
  });

  /* ---------- Konni ---------- */
  P('konni', {
    timeline: [
      tl('2014-09', 'Cisco Talos 所知最早的 KONNI 惡意程式行動，依編譯時間推定約在 2014 年 9 月。這次行動以名為 beauty.scr 的螢幕保護程式檔投放，畫面顯示一張緬甸寺廟照片當掩護。Talos 當時沒有把這次行動歸給任何國家。',
        'The earliest KONNI malware campaign known to Cisco Talos dates, from compile times, to about September 2014. It used a screensaver file named beauty.scr that showed a photo of a temple in Myanmar as a decoy. Talos did not attribute it to any country at the time.',
        'reported', [TALOS])
    ],
    intel: [
      intel('2017-05-03',
        T('Cisco Talos：KONNI 遠端存取木馬已使用三年多而少被注意，已知行動分別在 2014、2016 與 2017 年。四次行動中有三次的誘餌與北韓有關，但 Talos 沒有做國家歸因。',
          'Cisco Talos: the KONNI remote-access trojan had been in use for more than three years with little notice, in campaigns in 2014, 2016 and 2017. Three of the four campaigns used North Korea-related lures, but Talos made no state attribution.'),
        [TALOS])
    ]
  });

  /* ---------- APT37 ---------- */
  P('apt37', {
    timeline: [
      tl('2012', 'FireEye（Mandiant）與 MITRE ATT&CK 都說 APT37 至少自 2012 年起活動。其目標主要是南韓的公私部門，包括政府、國防、軍方與媒體，之後才擴及日本、越南與中東。',
        'FireEye (Mandiant) and MITRE ATT&CK both say APT37 has been active since at least 2012. It mainly targeted South Korean public and private bodies, including government, defence, military and media organisations, before expanding to Japan, Vietnam and the Middle East.',
        'reported', [SW37, 'other-mitre-g0067', 'mandiant-2018-apt37'])
    ],
    intel: [
      intel('2018-02-20',
        T('FireEye 以高度信心判斷 APT37 替北韓政府工作。依據包括惡意程式的編譯時間符合北韓的上班時段、曾使用北韓 IP 位址，以及符合北韓利益的攻擊目標。Kaspersky 與 Cisco 追蹤同一批活動（ScarCruft、Group123）時，則未明確歸因北韓。',
          'FireEye judged with high confidence that APT37 works for the North Korean government. It cited malware compile times that fit a North Korean working day, use of a North Korean IP address and targeting that serves North Korean interests. Kaspersky and Cisco, tracking the same activity (ScarCruft, Group123), had not explicitly attributed it to North Korea.'),
        [SW37, 'mandiant-2018-apt37'])
    ]
  });
})();

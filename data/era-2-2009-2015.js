/*
 * data/era-2-2009-2015.js — 時代 ②：2009-02 偵察總局成立 → 2015 年底（金正日 → 金正恩）。
 * 擁有者：agent D。121 局／110 號研究室／91 號室／180 部隊的命名混亂各自成節點並標 disputed。
 */
(function () {
  var HP = 'hp-2014-profiling-an-enigma';
  var CSIS = 'other-csis-2015-nk-cyber-ops';
  var ATP = 'army-atp-7-100-2-2020';
  var DOD12 = 'other-dod-2012-dprk';
  var DOD13 = 'other-dod-2013-dprk';
  var MAND = 'mandiant-2022-not-so-lazarus';
  var CW = 'other-computerworld-2014-12-19';
  var R180 = 'reuters-2017-unit-180';
  var CRS = 'other-crs-r44912-2017';
  var TG839 = 'ofac-2010-08-30-factsheet';
  var SDN10 = 'ofac-2010-08-30-sdn';
  var KH = 'other-koreaherald-2013-04-10';
  // 2009–2015 back-fill：後來才命名、但活動回溯到本時代的群集（Temp.Hermit、APT38、Andariel、APT37、Konni）
  var M25 = function (p) { return { id: 'msmt-2025-2', loc: p }; };
  var APT38 = 'mandiant-2018-apt38';
  var APT45 = 'mandiant-2024-apt45';
  var OFAC19 = 'ofac-2019-09-13';
  var SW37 = 'other-securityweek-2018-02-20-apt37';
  var SW38 = 'other-securityweek-2018-10-03-apt38';
  var TPB = 'other-cnbc-2016-05-15-tpbank';
  var TALOS = 'other-talos-2017-05-03-konni';
  var AHN = 'other-ahnlab-2018-07-andariel';
  var POE23 = { id: 'poe-2023-171', loc: 'p. 69' };
  var FEAKIN = 'other-feakin-2013-ijkus';
  var KINU23 = 'other-kinu-2023-cyber-strategy';
  var CSIS14 = 'other-csis-2014-nk-cyber-org';
  var HRNK = 'other-hrnk-2026-rgb';
  var C = 'confirmed', R = 'reported', D = 'disputed', I = 'inferred';

  DPRK.addEra({
    id: '2009-2015',
    order: 2,
    label: { zh: '2009–2015', en: '2009–2015' },
    dateRange: { from: '2009-02', to: '2015-12' },
    summary: {
      zh: '2009 年 2 月，勞動黨作戰部、35 號室與人民軍偵察局整併為偵察總局（RGB）。北韓大部分具破壞性的網路能力從此集中到這個兼管情報、特種作戰與非法貿易的機關。總參謀部仍保留指揮自動化局、電子戰局等軍事網路單位。2011 年 12 月金正恩繼位。這段期間發生 2009 年七七 DDoS、2013 年 3·20 DarkSeoul 抹除攻擊與 2014 年 Sony 攻擊。「121 局」「110 號研究室（Lab 110）」「Lazarus」等名稱，也在這段期間開始出現在公開報告中。韓國《統一政策研究》2023 年刊載的論文認為，這段期間北韓網路攻擊的戰略目標是癱瘓南韓的國家基礎網路，並竊取國家機密與國防技術。KCC 持續運作，至 2015 年初改組。',
      en: 'In February 2009 the KWP Operations Department, Office 35 and the KPA Reconnaissance Bureau were merged into the Reconnaissance General Bureau (RGB). This concentrated most of North Korea\'s disruptive cyber capability in a single organ that mixes intelligence, special operations and illicit trade. The General Staff kept military cyber units such as the Command Automation and Electronic Warfare Bureaus. Kim Jong Un succeeded in December 2011. This period saw the July 2009 DDoS, the 20 March 2013 DarkSeoul wiper attack and the 2014 Sony attack, and names such as "Bureau 121", "Lab 110" and "Lazarus" entered public reporting. A 2023 paper in KINU\'s journal Unification Policy Studies argues that North Korea\'s strategic aim in this period was to paralyse South Korea\'s national backbone networks and to steal state secrets and defence technology. The KCC kept operating until its reorganisation in early 2015.'
    },
    root: 'leader',
    branches: ['kpa-supreme-command', 'ndc', 'cabinet', 'kwp-cc'],
    groups: [
      { id: 'unplaced', label: { zh: '上級不明的單位', en: 'Units with no known parent' },
        note: { zh: '官方制裁點名、但公開來源未說明上級單位的北韓機構。', en: 'North Korean bodies named in official sanctions whose parent unit public sources do not state.' } }
    ],
    nodes: [
      { id: 'leader', label: { zh: '金正日 → 金正恩', en: 'Kim Jong Il → Kim Jong Un', ko: '김정일 → 김정은' }, sources: [{ id: DOD12, loc: 'p.19' }], confidence: C,
        note: { zh: '金正日 2011 年 12 月去世，金正恩隨即任最高司令官，2012 年 4 月任國防委員會第一委員長。', en: 'Kim Jong Il died in December 2011. Kim Jong Un became supreme commander soon after and NDC first chairman in April 2012.' } },

      // ── 人民軍（左） ──
      { id: 'kpa-supreme-command', label: { zh: '人民軍最高司令部', en: 'Korean People\'s Army Supreme Command' }, sources: [{ id: DOD12, loc: 'p.19' }], confidence: C },
      { id: 'gsd', sources: [{ id: DOD13, loc: 'p.13' }, { id: CSIS, loc: 'p.45' }], confidence: C },
      { id: 'rgb', sources: [TG839, { id: CSIS, loc: 'pp.35–39' }, SDN10, { id: 'other-csis-2014-nk-cyber-org', loc: 'p.1' }], confidence: C,
        note: { zh: '2009 年 2 月成立，局長金英哲。各來源對偵察總局的上級說法不一。HP 2014 與 Computerworld 將偵察總局列於總參謀部之下。CSIS 2015 年的報告指出，偵察總局至少在形式上直屬國防委員會，由副委員長吳克烈分管。CSIS 2014 年的短評則指出，偵察總局實際上直接向國防委員會與金正恩負責。', en: 'Formed in February 2009 under Kim Yong Chol. Sources disagree on its parent. HP 2014 and Computerworld place it under the GSD. CSIS\'s 2015 report says it at least formally reports to the NDC, overseen by vice-chairman O Kuk-ryol. CSIS\'s 2014 commentary says that in practice it answers directly to the NDC and Kim Jong Un.' } },
      { id: 'rgb-1st-bureau', sources: [{ id: CSIS, loc: 'pp.38, 43' }, MAND], confidence: R },
      { id: 'rgb-2nd-bureau', sources: [{ id: CSIS, loc: 'p.38' }, MAND], confidence: R },
      { id: 'third-bureau', label: { zh: '第 3 局（海外情報）', en: 'Third Bureau (Foreign Intelligence)' }, sources: [{ id: CSIS, loc: 'pp.38–39' }, MAND], confidence: D,
        note: { zh: 'CSIS 與 Mandiant 稱第 3 局為「海外情報局」，據報由 35 號室改編。2025 年的報告則稱第 3 局為「技術偵察局」。名稱與職能的演變不明。', en: 'CSIS and Mandiant call the 3rd Bureau "Foreign Intelligence", reportedly formed from Office 35. The 2025 report calls it the "Technical Reconnaissance Bureau". How its name and function evolved is unclear.' } },
      { id: 'rgb-5th-bureau', sources: [{ id: CSIS, loc: 'pp.38–39' }, MAND], confidence: R },
      { id: 'rgb-6th-bureau', sources: [{ id: CSIS, loc: 'pp.38–40' }, DOD13], confidence: R },
      { id: 'rgb-7th-bureau', sources: [{ id: CSIS, loc: 'pp.38–39' }, { id: KINU23, loc: 'p.331' }], confidence: R,
        note: { zh: 'CSIS 2015 年的報告與韓國《統一政策研究》2023 年刊載的論文均將第 7 局列為後方支援局。兩者均未說明其與網路行動的關係。', en: 'CSIS\'s 2015 report and a 2023 paper in KINU\'s journal Unification Policy Studies both list the 7th Bureau as the rear-support bureau. Neither links it to cyber operations.' } },
      { id: 'liaison-128', sources: [{ id: CSIS, loc: 'pp.43–44' }, { id: HRNK, loc: 'pp.15, 34' }], confidence: D,
        note: { zh: 'CSIS 2015 年的報告指出，128 聯絡所與 414 聯絡所均早於偵察總局成立，原為勞動黨作戰部的情報支援單位，並認為南韓媒體將兩者稱為主要網路單位是言過其實。HRNK 2026 年的報告則將 128 聯絡所列於第 6 局之下，稱其負責無線電干擾、攔截外國情報通訊與駭客攻擊。', en: 'CSIS\'s 2015 report says the 128 and 414 Liaison Offices both predate the RGB as intelligence-support units of the KWP Operations Department, and that South Korean media overstate them as major cyber units. HRNK\'s 2026 report places the 128 Liaison Station under the 6th Bureau and says it handles radio jamming, intercepting foreign intelligence traffic and hacking.' } },
      { id: 'unit-121', sources: [{ id: CSIS, loc: 'pp.38, 41' }, { id: HP, loc: 'pp.22–23' }, CRS, { id: ATP, loc: 'para. E-4' }], confidence: D,
        note: { zh: '名稱：121 部隊／121 局／電子偵察局網路戰指導局。各來源對 121 局的定位說法不一。CSIS 稱 121 局為偵察總局新設的第 7 個局。HP 與 Computerworld 僅指出 121 局是偵察總局下的單位。Mandiant 2022 認為 110 研究所（Lab 110）可能即由 121 局擴編改組而成。ATP 7-100.2 則將 Andariel、Bluenoroff、Lazarus 均列於 121 局之下。', en: 'Names: Unit 121 / Bureau 121 / Electronic Reconnaissance Bureau Cyber Warfare Guidance Bureau. Sources describe it differently. CSIS calls it a new seventh RGB bureau. HP and Computerworld state only that it is an RGB unit. Mandiant 2022 thinks Lab 110 is probably an expanded, reorganised version of it. ATP 7-100.2 places Andariel, Bluenoroff and Lazarus all under Bureau 121.' } },
      { id: 'rc-110', label: { zh: '110 研究所（Lab 110）', en: '110 Research Center (Lab 110)' }, sources: [{ id: HP, loc: 'pp.23, 26, 50' }, { id: CSIS, loc: 'p.42' }, 'doj-2018-park', MAND], confidence: D,
        note: { zh: 'HP 組織圖列為偵察總局單位。南韓政府稱 110 研究所隸屬國防部門，並為 DarkSeoul 攻擊的發動者。美國司法部 2018 年稱其為「軍事情報的一部分」。CSIS 無法判定 110 研究所與 121 局是否為同一單位。Mandiant 2022 則將其列於第 3 局之下。', en: 'HP\'s chart lists it as an RGB unit. Seoul said it was defence-ministry-affiliated and behind DarkSeoul. DOJ (2018) calls it "a component of DPRK military intelligence". CSIS cannot tell whether it is the same as Bureau 121. Mandiant (2022) places it under the 3rd Bureau.' } },
      { id: 'unit-91', sources: [{ id: HP, loc: 'pp.22–23' }, CW], confidence: D,
        note: { zh: '僅見於 HP 2014 與 Computerworld 2014，後者可能僅是轉述前者，並無官方佐證。', en: 'Appears only in HP 2014 and Computerworld 2014, and the latter may simply relay the former. There is no official corroboration.' } },
      { id: 'unit-180', sources: [R180], confidence: D,
        note: { zh: '僅路透社 2017 年依脫北者金興光的說法報導。成立時間不詳，因此本時代是否已存在未經證實，180 部隊也可能是其他單位的別稱。', en: 'Reported only by Reuters (2017), citing defector Kim Heung-kwang. Its founding date is unknown, so its existence in this era is unconfirmed, and it may be another unit\'s alias.' } },
      { id: 'computer-tech-research-lab', sources: [{ id: CSIS, loc: 'pp.42–43' }], confidence: R },
      { id: 'lazarus', sources: ['doj-fbi-2014-12-19-sony', 'other-kaspersky-2016-blockbuster', 'doj-2018-park', KH], confidence: R,
        note: { zh: '群集名稱，由 Novetta 於 2016 年命名，涵蓋 2013 年的 DarkSeoul 與 2014 年的 Sony 攻擊。FBI 2014 年認定 Sony 攻擊為北韓政府所為。南韓 2013 年認定 3·20 攻擊由偵察總局主導。', en: 'A cluster label, coined by Novetta only in 2016, covering the 2013 DarkSeoul and 2014 Sony attacks. The FBI attributed Sony to the North Korean government in 2014. Seoul attributed the 20 March 2013 attack to the RGB.' } },
      { id: 'chosun-expo', sources: ['doj-2018-park'], confidence: R,
        note: { zh: '美國司法部 2018 年的刑事告訴指出，朴振赫在該公司工作逾十年，因此其掩護活動在本時代已存在。', en: 'DOJ 2018: Park Jin Hyok worked there for over a decade, so its cover activity already existed in this era.' } },
      { id: 'kimsuky', sources: ['other-kaspersky-2013-kimsuky', MAND], confidence: R,
        note: { zh: 'Kaspersky 2013 年 9 月首次披露，當時僅推測來自北韓。歸屬第 5 局是 Mandiant 2022 年的事後判斷。', en: 'First exposed by Kaspersky in September 2013, then only suspected to be North Korean. Assignment to the 5th Bureau is Mandiant\'s 2022 retrospective judgement.' } },

      // ── 名稱較晚才公開、但活動回溯到本時代的群集（見 caveats） ──
      { id: 'temp-hermit', sources: ['doj-fbi-2014-12-19-sony', 'doj-2018-park', MAND, M25('p.15')], confidence: R,
        note: { zh: 'Mandiant 的群集名稱，於較晚期的公開報告中出現。Mandiant 2022 指出 Temp.Hermit 至少自 2013 年起活動，「Lazarus Group」最常指的即為這個群集。三份來源在不同層級上歸屬 Sony 案。FBI 2014 年認定 Sony 攻擊是北韓政府所為。美國司法部 2018 年的刑事告訴將 Sony 案的操作者連結至朝鮮博覽會與 110 研究所（Lab 110）。2025 年的多邊制裁監督報告則將 Sony 案記於 Temp.Hermit 名下。', en: 'A Mandiant cluster name that appeared in public reports only later. Mandiant (2022) says it has been active since at least 2013 and is what "Lazarus Group" most often means. Three sources attribute the Sony attack at different levels. The FBI blamed the North Korean government in 2014. The 2018 DOJ complaint ties the Sony operators to Chosun Expo and Lab 110. The 2025 multilateral sanctions-monitoring report credits the attack to Temp.Hermit.' } },
      { id: 'apt38-bluenoroff', sources: [APT38, SW38, OFAC19], confidence: R,
        note: { zh: 'FireEye／Mandiant 於 2018 年 10 月命名 APT38，但指出這個群集至少自 2014 年起活動，2014 年 2 月首次被發現。2015 年越南先鋒銀行（TPBank）的 SWIFT 詐欺轉帳未遂案，也歸於 APT38 名下。2016 年孟加拉央行竊案等較大的行動見 ③。', en: 'FireEye/Mandiant named APT38 only in October 2018 but says it has operated since at least 2014 and was first spotted in February 2014. Mandiant also counts the attempted SWIFT fraud at Vietnam\'s Tien Phong Bank (TPBank) in 2015 among its operations. Larger heists such as the 2016 Bangladesh Bank theft are in era ③.' } },
      { id: 'andariel', sources: [APT45, 'other-mitre-g0138', AHN, M25('p.16'), { id: HP, loc: 'p.50' }], confidence: D,
        note: { zh: 'Mandiant 與 MITRE ATT&CK 認為其活動最早可追溯至 2009 年。AhnLab 則指出，Andariel 的活動是在 2015 年獲得確認，最初鎖定軍方與國防產業。AhnLab 並將 Andariel 連結至 2014–2015 年的「Operation Black Mine」。2013 年 3·20 DarkSeoul 攻擊的歸因也有爭議。2025 年的多邊制裁監督報告歸於 Andariel，南韓政府與 HP 當年則歸於 110 研究所／Lazarus。AhnLab 也提到 Black Mine 曾被懷疑涉及 DarkSeoul。', en: 'Mandiant and MITRE ATT&CK date its activity to as early as 2009. AhnLab says it confirmed the group\'s activity only from 2015, first against the military and the defence industry, and links it to the 2014–2015 "Operation Black Mine". Attribution of the 20 March 2013 DarkSeoul attack is also disputed. The 2025 multilateral sanctions-monitoring report credits Andariel, while Seoul and HP attributed it to Lab 110/Lazarus at the time. AhnLab adds that Black Mine was also suspected of involvement in DarkSeoul.' } },
      { id: 'liaison-414', sources: [{ id: CSIS, loc: 'pp.43–44' }, M25('pp.16–17'), POE23], confidence: D,
        note: { zh: '414 聯絡所早於偵察總局成立。CSIS（2015）指出 414 聯絡所原為勞動黨作戰部的情報支援單位，作戰部即今偵察總局第 1 局。這個單位負責與南韓境內的間諜網聯絡，並監視南韓執法與安全機關。南韓媒體常稱之為主要網路單位，CSIS 認為言過其實。2025 年的多邊制裁監督報告則指出 63 研究所在 2015 年以前隸屬 414 聯絡所。', en: 'It predates the RGB. CSIS (2015) says it began as an intelligence-support unit of the KWP Operations Department, now the RGB 1st Bureau. It keeps contact with spy networks in South Korea and watches South Korean law-enforcement and security agencies. South Korean media often call it a major cyber unit, which CSIS considers an overstatement. The 2025 multilateral sanctions-monitoring report says the 63 Research Center belonged to it until 2015.' } },
      { id: 'rc-63', sources: [M25('p.16')], confidence: R,
        note: { zh: '本時代唯一的來源是 2025 年的多邊制裁監督報告中的一段話：63 研究所在 2015 年以前隸屬 414 聯絡所，之後改為偵察總局直屬。同一份報告也將 Kimsuky 列於 63 研究所之下，Mandiant 2022 則將 Kimsuky 列於第 5 局之下。', en: 'The only source for this era is one passage of the 2025 multilateral sanctions-monitoring report: the 63 Research Center belonged to the 414 Liaison Office until 2015 and then came directly under the RGB. The same report also places Kimsuky under it, while Mandiant (2022) places Kimsuky under the 5th Bureau.' } },
      { id: 'konni', sources: [M25('p.16'), TALOS], confidence: R,
        note: { zh: '2025 年的多邊制裁監督報告指出 Konni 至少自 2012 年起鎖定俄羅斯官員。Cisco Talos 所知最早的 KONNI 惡意程式行動約在 2014 年 9 月，當時 Talos 並未將這次行動歸於任何國家。這個群集以 KONNI 惡意程式命名，該程式由 Talos 在 2017 年公開描述。', en: 'The 2025 multilateral sanctions-monitoring report says Konni has targeted Russian officials since at least 2012. The earliest KONNI malware campaign known to Cisco Talos dates to about September 2014, and Talos attributed it to no country. The cluster is named after the KONNI malware, which Talos described publicly in 2017.' } },
      { id: 'command-automation-bureau', sources: [{ id: CSIS, loc: 'p.47' }, { id: ATP, loc: 'para. E-3' }], confidence: R },
      { id: 'gsd-operations-bureau', sources: [{ id: CSIS, loc: 'pp.45–46' }, { id: CSIS14, loc: 'p.2' }], confidence: R,
        note: { zh: 'CSIS 2014 年的短評指出，作戰局曾被指稱從事網路行動，但相關資訊甚少。CSIS 2015 年的報告認為，作戰局可能負責將網路行動納入常規作戰計畫。', en: 'CSIS\'s 2014 commentary says the bureau has been credited with cyber operations, though little is known about them. CSIS\'s 2015 report suggests it may fold cyber operations into conventional operational planning.' } },
      { id: 'unit-31', sources: [{ id: CSIS, loc: 'p.47' }], confidence: R },
      { id: 'unit-32', sources: [{ id: CSIS, loc: 'p.47' }], confidence: R },
      { id: 'unit-56', sources: [{ id: CSIS, loc: 'p.47' }], confidence: R },
      { id: 'ew-bureau', sources: [{ id: CSIS, loc: 'pp.49–51' }, { id: ATP, loc: 'para. E-3' }], confidence: R },
      { id: 'enemy-collapse-bureau', sources: [{ id: CSIS, loc: 'pp.47–49' }], confidence: D,
        note: { zh: '隸屬總參謀部或總政治局有爭議。2013 年國情院長將敵軍瓦解工作局與宣傳煽動部視為不同機關。', en: 'Placement under the GSD or the General Political Bureau is disputed. In 2013 the NIS director treated it as distinct from the Propaganda and Agitation Department.' } },
      { id: 'unit-204', sources: [{ id: CSIS, loc: 'pp.47–49' }, { id: HP, loc: 'p.24' }, CW, { id: 'other-kinu-2023-cyber-strategy', loc: 'p.330' }], confidence: D,
        note: { zh: '多數韓國來源將 204 部隊列於敵軍瓦解工作局之下，例如脫北者金興光與韓國《統一政策研究》2023 年刊載的論文。HP 2014 與 Computerworld 2014 則列於勞動黨之下。CSIS 2015 年的報告認為 204 部隊從事宣傳與心理戰，不屬於破壞性的網路作戰單位。', en: 'Most South Korean sources, such as defector Kim Heung-kwang and a 2023 paper in KINU\'s journal Unification Policy Studies, place Unit 204 under the Enemy Collapse Sabotage Bureau. HP 2014 and Computerworld 2014 place it under the Workers\' Party. CSIS\'s 2015 report treats it as a propaganda and psychological-warfare unit rather than a disruptive cyber unit.' } },
      { id: 'mirim-college', label: { zh: '美林大學（金日軍事大學）', en: 'Mirim College (Kim Il Military University)' }, sources: [{ id: CSIS, loc: 'pp.38, 42, 46' }, { id: ATP, loc: 'para. 9-103' }], confidence: R,
        note: { zh: 'CSIS 2015 已稱其為金日軍事大學，改名日期不詳。', en: 'CSIS (2015) already calls it Kim Il Military University, but the renaming date is unknown.' } },

      // ── 國防委員會（中） ──
      { id: 'ndc', sources: [{ id: DOD12, loc: 'p.19' }, { id: DOD13, loc: 'p.13' }], confidence: C },
      { id: 'mnd', label: { zh: '人民武力部', en: 'Ministry of People\'s Armed Forces' }, sources: [{ id: DOD13, loc: 'p.13' }, { id: HP, loc: 'p.22' }], confidence: C,
        note: { zh: '當時稱人民武力部（MPAF），2016 年改稱人民武力省，2020 年改名為國防省。', en: 'Then the Ministry of People\'s Armed Forces (MPAF). Its Korean title changed from "bu" (department) to "seong" (ministry) in 2016, and it was renamed Ministry of National Defence in 2020.' } },
      { id: 'mps', label: { zh: '人民保安省→人民保安部（2010）', en: 'People\'s Security: ministry → department (2010)' }, sources: [{ id: HP, loc: 'p.22' }, 'other-encykorea-mps'], confidence: R,
        note: { zh: 'HP 2014 年的報告將人民保安部列於國防委員會之下。《韓國民族文化大百科事典》指出，該機關形式上屬內閣，實際上與人民武力部、國家安全保衛部同受國防委員會指揮，並於 2010 年 4 月由人民保安省改稱人民保安部。', en: 'HP\'s 2014 report places it under the NDC. The Encyclopedia of Korean Culture says it formally belonged to the Cabinet but in practice took orders from the NDC, alongside the Ministry of People\'s Armed Forces and the State Security Department, and that it was renamed from a ministry to a department in April 2010.' } },
      { id: 'mss', label: { zh: '國家安全保衛部', en: 'State Security Department' }, sources: [{ id: DOD13, loc: 'p.13' }, { id: HP, loc: 'p.22' }], confidence: C,
        note: { zh: '國防部 2013 年的報告稱其為主要反情報機關，直接向金正恩負責。HP 指出其下設通訊監控與駭客組。', en: 'DoD 2013: the primary counter-intelligence service, reporting directly to Kim Jong Un. HP: it has a communications-monitoring and hacking group.' } },
      { id: 'apt37', sources: [SW37, 'other-mitre-g0067', 'mandiant-2018-apt37'], confidence: R,
        note: { zh: 'FireEye 於 2018 年命名 APT37（Kaspersky 稱 ScarCruft），但指出這個群集至少自 2012 年起活動。APT37 主要鎖定南韓政府、國防、軍方與媒體。FireEye 以高度信心判斷 APT37 為北韓政府工作，但未指明所屬機關。', en: 'FireEye named APT37 only in 2018 (Kaspersky calls it ScarCruft) but says it has been active since at least 2012, mainly against South Korean government, defence, military and media targets. FireEye judged with high confidence that it works for the North Korean government but did not say which agency.' } },

      // ── 內閣（中右） ──
      { id: 'cabinet', sources: [{ id: HP, loc: 'p.25' }, { id: CSIS, loc: 'p.54' }], confidence: R },
      { id: 'kcc', sources: [{ id: CSIS, loc: 'pp.53–56' }, { id: HP, loc: 'pp.13, 29' }, M25('p. 20')], confidence: C,
        note: { zh: '本時代仍存在。2011 年與 39 號室合作的遊戲外掛案，顯示 KCC 涉入網路犯罪。2015 年初改組，詳見 ③。', en: 'Still in existence in this era. The 2011 game-hacking case with Office 39 shows involvement in cybercrime. It was reorganised in early 2015, as era ③ describes.' } },
      { id: 'kcc-overseas', sources: [{ id: HP, loc: 'p.13' }, { id: CSIS, loc: 'p.54' }], confidence: R },
      { id: 'pic', sources: [{ id: CSIS, loc: 'p.57' }], confidence: R },
      { id: 'kim-chaek-univ', sources: [{ id: CSIS, loc: 'pp.52–53, 55' }, CRS], confidence: R },
      { id: 'kim-il-sung-univ', sources: [{ id: CSIS, loc: 'pp.52, 55' }, CRS], confidence: R },
      { id: 'kumsong-academy', sources: [{ id: FEAKIN, loc: 'p.72' }], confidence: R,
        note: { zh: 'Feakin 2013 年的文獻回顧指出，1990 年代中期起北韓設立多所菁英中學，成績頂尖的學生進入平壤第一、第二金星高級中學接受六年教育，其中最優秀者再升入金日成綜合大學、金策工業綜合大學或指揮自動化大學（舊稱美林大學）。這份文獻回顧所依據的是 Duk-Ki Kim 2012 年的論文與 Al Jazeera 2011 年的報導。', en: 'Feakin\'s 2013 literature review says North Korea has set up elite middle schools since the mid-1990s. Top pupils enter the First and Second Kumsong Senior Middle Schools in Pyongyang for six years, and the best then go on to Kim Il Sung University, Kim Chaek University of Technology or the Command Automation University (formerly Mirim). The review relies on a 2012 article by Duk-Ki Kim and a 2011 Al Jazeera report.' } },

      // ── 勞動黨（右） ──
      { id: 'kwp-cc', sources: [{ id: HP, loc: 'p.24' }, { id: DOD12, loc: 'p.19' }], confidence: C },
      { id: 'ufd', sources: [{ id: DOD13, loc: 'p.13' }, MAND], confidence: C },
      { id: 'office-39', sources: [TG839, SDN10], confidence: C },
      { id: 'mid', sources: [SDN10], confidence: C,
        note: { zh: '美國 2010-08-30 將其列入 SDN（NPWMD）。本時代與 IT 工作者的關聯尚未見公開來源。', en: 'Added to the US SDN list (NPWMD) on 2010-08-30. No public source yet links it to IT workers in this era.' } },
      { id: 'bureau-225', sources: [{ id: DOD13, loc: 'p.13' }, { id: HP, loc: 'p.24' }], confidence: R },

      // ── 獨立區塊（_schema.md §12） ──
      { id: 'komid', group: 'unplaced', sources: ['ofac-2015-01-02', 'unsc-1718-list'], confidence: C,
        note: { zh: '美國 2015-01-02 以 Sony 網路攻擊等挑釁為由發布新行政命令，KOMID 是第一批被制裁者之一，但美方並未指稱 KOMID 參與攻擊。聯合國名單指出 KOMID 受第二經濟委員會指揮。', en: 'On 2 January 2015 the US issued a new executive order citing provocations including the Sony cyber attack, and KOMID was among the first designated under it. Washington did not say it took part in the attack. The UN list says it is directed by the Second Economic Committee.' } }
    ],
    edges: [
      { from: 'leader', to: 'kpa-supreme-command', kind: 'confirmed', sources: [{ id: DOD12, loc: 'p.19' }], confidence: C },
      { from: 'leader', to: 'ndc', kind: 'confirmed', sources: [{ id: DOD12, loc: 'p.19' }, { id: DOD13, loc: 'p.13' }], confidence: C },
      { from: 'leader', to: 'cabinet', kind: 'confirmed', sources: [{ id: HP, loc: 'pp.21, 26' }], confidence: R },
      { from: 'leader', to: 'kwp-cc', kind: 'confirmed', sources: [{ id: DOD12, loc: 'p.19' }, { id: DOD13, loc: 'p.13' }], confidence: C },

      { from: 'kpa-supreme-command', to: 'gsd', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.45' }, { id: DOD13, loc: 'p.13' }], confidence: C },
      { from: 'leader', to: 'rgb', kind: 'control', sources: [{ id: 'other-csis-2014-nk-cyber-org', loc: 'p.1' }, { id: CSIS, loc: 'pp.38, 51' }, { id: 'other-hrnk-2026-rgb', loc: 'p.7' }], confidence: R,
        label: { zh: '直接指揮', en: 'direct command' },
        note: { zh: 'CSIS 2014 年的短評指出，無論偵察總局名義上隸屬何處，實際上都直接向國防委員會與最高司令官金正恩負責。CSIS 2015 年的報告指出偵察總局有直通最高層的管道，並提到金正恩直接指導 121 局的傳聞，但這項傳聞未獲證實。HRNK 2026 年的報告指出，這種直接報告的安排自金正日時期即已存在。', en: 'CSIS\'s 2014 commentary says that regardless of its formal placement, the RGB in practice answers directly to the NDC and to Kim Jong Un as supreme commander. CSIS\'s 2015 report says the RGB has its own line to the top leadership and mentions unconfirmed rumours that Kim Jong Un guides Bureau 121 himself. HRNK\'s 2026 report says this direct reporting arrangement dates back to Kim Jong Il\'s time.' } },
      { from: 'gsd', to: 'rgb', kind: 'confirmed', sources: [{ id: HP, loc: 'pp.22, 26' }, CW, { id: 'other-hrnk-2026-rgb', loc: 'p.7' }, { id: CSIS, loc: 'pp.38, 51' }], confidence: D,
        note: { zh: 'HP 與 Computerworld 將偵察總局列於總參謀部之下。HRNK 2026 年的報告也指出偵察總局編制上隸屬總參謀部，但直接向最高領導人報告。CSIS 2015 年的報告指出偵察總局至少在形式上直屬國防委員會，並認為偵察總局不在總參謀部的指揮體系內。', en: 'HP and Computerworld place the RGB under the GSD. HRNK\'s 2026 report also says the RGB is organised under the GSD but reports directly to the top leader. CSIS\'s 2015 report says the RGB at least formally reports to the NDC and sits outside the GSD\'s chain of command.' } },
      { from: 'rgb', to: 'rgb-1st-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.38' }, MAND], confidence: R },
      { from: 'rgb', to: 'rgb-2nd-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.38' }, MAND], confidence: R },
      { from: 'rgb', to: 'third-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.38' }, MAND], confidence: R },
      { from: 'rgb', to: 'rgb-5th-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.38' }, MAND], confidence: R },
      { from: 'rgb', to: 'rgb-6th-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.38' }, DOD13], confidence: R },
      { from: 'rgb', to: 'rgb-7th-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'pp.38–39' }, { id: KINU23, loc: 'p.331' }], confidence: R },
      { from: 'rgb-1st-bureau', to: 'liaison-128', kind: 'confirmed', sources: [{ id: CSIS, loc: 'pp.43–44' }, { id: HRNK, loc: 'pp.15, 34' }], confidence: D,
        note: { zh: 'CSIS 2015 年的報告將 128 聯絡所列於第 1 局（作戰局）之下。HRNK 2026 年的報告一處將其列於第 6 局之下，另一處在介紹技術偵察局與 110 研究所時，則稱其亦在該體系下運作。', en: 'CSIS\'s 2015 report places the 128 Liaison Office under the 1st (Operations) Bureau. HRNK\'s 2026 report places it under the 6th Bureau in one passage and, in another passage on the Technical Reconnaissance Bureau and the 110th Research Institute, within that broader structure.' } },
      { from: 'rgb', to: 'unit-121', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.38' }, { id: HP, loc: 'p.22' }, CRS], confidence: R,
        note: { zh: 'HP、CSIS、CRS、Computerworld 等多數來源均認為 121 局隸屬偵察總局，ATP 7-100.2 則未載明上級。', en: 'Most sources, including HP, CSIS, CRS and Computerworld, agree Bureau 121 sits in the RGB. ATP 7-100.2 names no parent.' } },
      { from: 'rgb', to: 'rc-110', kind: 'confirmed', sources: [{ id: HP, loc: 'p.26' }, 'doj-2018-park'], confidence: D,
        note: { zh: 'HP 指出 110 研究所直屬偵察總局，Mandiant 2022 將其列於第 3 局之下，南韓政府在 2009 與 2013 年則稱其隸屬國防部門。', en: 'HP places it directly under the RGB and Mandiant 2022 under the 3rd Bureau. Seoul, in 2009 and 2013, called it defence-ministry-affiliated.' } },
      { from: 'rgb', to: 'unit-91', kind: 'confirmed', sources: [{ id: HP, loc: 'pp.22, 26' }, CW], confidence: D,
        note: { zh: '僅 HP／Computerworld 載明。', en: 'Stated only by HP / Computerworld.' } },
      { from: 'rgb', to: 'unit-180', kind: 'inferred', sources: [R180], confidence: D,
        note: { zh: '金興光稱 180 部隊屬偵察總局，但時間點與隸屬皆未獲官方證實。', en: 'Kim Heung-kwang says it belongs to the RGB, but neither timing nor placement is officially confirmed.' } },
      { from: 'rgb', to: 'computer-tech-research-lab', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.42' }], confidence: R },
      { from: 'rc-110', to: 'lazarus', kind: 'inferred', sources: ['doj-2018-park', { id: HP, loc: 'p.50' }, MAND], confidence: D,
        note: { zh: '多數來源將 Lazarus 連結至 110 研究所。司法部 2018 年經由朝鮮博覽會將其連結至「110 號研究室（Lab 110）」。HP 引述南韓政府的說法，稱 DarkSeoul 出自 110 研究所。Mandiant 2022 也持此說。ATP 7-100.2 則將 Lazarus 列於 121 局之下。', en: 'Most sources point to Lab 110. DOJ 2018 links it to Lab 110 via Chosun Expo. HP cites the South Korean government as saying DarkSeoul came from Lab 110. Mandiant 2022 agrees. ATP 7-100.2 instead lists Lazarus under Bureau 121.' } },
      { from: 'rc-110', to: 'chosun-expo', kind: 'confirmed', sources: ['doj-2018-park'], confidence: C,
        label: { zh: '掩護公司', en: 'front' } },
      { from: 'rgb-5th-bureau', to: 'kimsuky', kind: 'inferred', sources: [MAND, 'other-kaspersky-2013-kimsuky'], confidence: I,
        note: { zh: '歸屬依 Mandiant 2022 年的回溯判斷，2013 年的 Kaspersky 報告並未指出單位。', en: 'Placement follows Mandiant\'s 2022 retrospective. The 2013 Kaspersky report named no unit.' } },
      { from: 'lazarus', to: 'temp-hermit', kind: 'inferred', sources: [MAND, 'doj-2018-park', M25('p.15')], confidence: R,
        note: { zh: 'TEMP.Hermit 屬於 Lazarus 這個總稱。Mandiant 2022 指出「Lazarus Group」最常指 TEMP.Hermit，並認為這個群集可能隸屬 110 研究所（Lab 110）。2025 年的報告則直接將其列於 110 研究所之下。', en: 'Part of the Lazarus umbrella. Mandiant (2022) says "Lazarus Group" most often means TEMP.Hermit and that it is likely subordinate to Lab 110. The 2025 report places it directly under the 110 Research Center.' } },
      { from: 'lazarus', to: 'apt38-bluenoroff', kind: 'inferred', sources: [OFAC19, APT38, MAND], confidence: R,
        note: { zh: '各來源對 APT38 與 Lazarus 的關係描述不同。美國財政部 2019 年將 Bluenoroff 列為 Lazarus Group 的子群，並指出 Lazarus Group 隸屬 110 研究所。Mandiant 2018 強調 APT38 與 TEMP.Hermit 是各自獨立的行動，僅共用惡意程式開發資源。Mandiant 2022 認為 APT38 可能隸屬 Lab 110。套用到 2014–2015 年是事後回推。', en: 'Sources describe its link to Lazarus differently. In 2019 the US Treasury listed Bluenoroff as a Lazarus Group sub-group and placed the Lazarus Group under the 110th Research Center. Mandiant (2018) stresses that APT38 and TEMP.Hermit run separate operations and share only malware-development resources. Mandiant (2022) thinks APT38 is likely subordinate to Lab 110. Applying this to 2014–2015 is a backward projection.' } },
      { from: 'rc-110', to: 'andariel', kind: 'inferred', sources: [MAND, OFAC19, { id: ATP, loc: 'para. E-4' }, M25('p.16'), POE23], confidence: D,
        note: { zh: 'Mandiant 2022 認為 Andariel 可能隸屬 Lab 110。美國財政部 2019 年將 Andariel 列為 Lazarus Group 的子群，並將 Lazarus Group 列於 110 研究所之下。美國陸軍 ATP 7-100.2 將其列於 121 局之下。2025 年的報告與聯合國專家小組 2023 年的組織圖，則將其列於第 3 局的 970 所之下。並無來源指出 970 所在 2016 年以前已存在。', en:'Mandiant (2022) thinks it is likely subordinate to Lab 110. The US Treasury (2019) lists it as a sub-group of the Lazarus Group, which it places under the 110th Research Center. The US Army\'s ATP 7-100.2 places it under Bureau 121. The 2025 report and the UN Panel of Experts\' 2023 chart place it under Office 970 in the 3rd Bureau. No source places Office 970 before 2016.' } },
      { from: 'rgb-1st-bureau', to: 'liaison-414', kind: 'confirmed', sources: [{ id: CSIS, loc: 'pp.43–44' }, M25('p.17'), POE23], confidence: D,
        note: { zh: 'CSIS（2015）將其列於第 1 局（即作戰局）之下。2025 年的報告與聯合國專家小組 2023 年的組織圖則將其列於第 3 局之下。', en: 'CSIS (2015) places it in the 1st (Operations) Bureau. The 2025 report and the UN Panel of Experts\' 2023 chart place it under the 3rd Bureau.' } },
      { from: 'liaison-414', to: 'rc-63', kind: 'confirmed', sources: [M25('p.16')], confidence: R,
        note: { zh: '依 2025 年報告其中一段的說法，此隸屬關係至 2015 年為止。同一份報告另一處與其組織圖將 63 研究所列於第 3 局之下，反映的是較晚的安排。', en: 'Until 2015, per one passage of the 2025 report. Another passage of the same report and its chart place the centre under the 3rd Bureau, reflecting a later arrangement.' } },
      { from: 'rc-63', to: 'konni', kind: 'inferred', sources: [M25('p.16')], confidence: R,
        note: { zh: '依 2025 年的報告回推。該報告將 Konni 列於 63 研究所之下，但未說明 2012–2015 年時 Konni 是否已隸屬該所。', en: 'Projected back from the 2025 report, which places Konni under the 63 Research Center but does not say whether it was already there in 2012–2015.' } },
      { from: 'mirim-college', to: 'unit-121', kind: 'inferred', layoutReverse: true, sources: [{ id: ATP, loc: 'para. 9-103' }, { id: CSIS, loc: 'p.42' }], confidence: R,
        label: { zh: '輸送駭客', en: 'feeds hackers' },
        note: { zh: 'ATP 稱至 2009 年每年約有 100 名畢業生成為人民軍駭客。CSIS 記載一名美林畢業生主持偵察總局研究所。', en: 'ATP: as of 2009, about 100 graduates a year became KPA hackers. CSIS records a Mirim graduate leading an RGB lab.' } },

      { from: 'gsd', to: 'command-automation-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.47' }, { id: ATP, loc: 'para. E-3' }], confidence: R },
      { from: 'gsd', to: 'gsd-operations-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'pp.45–46' }, { id: CSIS14, loc: 'p.2' }], confidence: R },
      { from: 'command-automation-bureau', to: 'unit-31', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.47' }], confidence: R },
      { from: 'command-automation-bureau', to: 'unit-32', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.47' }], confidence: R },
      { from: 'command-automation-bureau', to: 'unit-56', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.47' }], confidence: R },
      { from: 'gsd', to: 'ew-bureau', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.49' }, { id: ATP, loc: 'para. E-3' }], confidence: R },
      { from: 'gsd', to: 'enemy-collapse-bureau', kind: 'inferred', sources: [{ id: CSIS, loc: 'pp.47–49' }, { id: 'other-etnews-2016-03-03-kim-heung-kwang' }], confidence: D,
        note: { zh: '敵軍瓦解工作局隸屬總參謀部或總政治局有爭議。金興光表示敵軍瓦解工作局屬總參謀部。CSIS 引述 2006 年的南韓報導，指出敵軍瓦解工作局 1965 年已由人民軍移至總政治局，並說明將該局列於總參謀部之下，僅因媒體慣用此說。', en: 'Whether the bureau sits under the GSD or the General Political Bureau is disputed. Kim Heung-kwang says it belongs to the GSD. CSIS cites a 2006 South Korean report that it moved from the KPA to the General Political Bureau in 1965, and explains that its own placement of the bureau under the GSD simply follows common media usage.' } },
      { from: 'enemy-collapse-bureau', to: 'unit-204', kind: 'confirmed', sources: [{ id: CSIS, loc: 'p.49' }, { id: 'other-kinu-2023-cyber-strategy', loc: 'p.330' }, { id: HP, loc: 'p.24' }, CW], confidence: D,
        note: { zh: '金興光與韓國《統一政策研究》2023 年刊載的論文都將 204 部隊列於敵軍瓦解工作局之下。HP 與 Computerworld 則列於勞動黨之下。', en: 'Kim Heung-kwang and a 2023 paper in KINU\'s journal Unification Policy Studies both place Unit 204 under the Enemy Collapse Sabotage Bureau. HP and Computerworld place it under the Party instead.' } },

      { from: 'ndc', to: 'mnd', kind: 'confirmed', sources: [{ id: DOD13, loc: 'p.13' }, { id: HP, loc: 'p.22' }], confidence: C },
      { from: 'mnd', to: 'gsd', kind: 'inferred', sources: [{ id: DOD13, loc: 'p.13' }, { id: CSIS, loc: 'p.45' }], confidence: R,
        label: { zh: '行政', en: 'admin.' },
        note: { zh: '人民武力部為行政上級，但 CSIS 稱總參謀部實際上直屬最高司令官。', en: 'The MPAF is the administrative superior, but CSIS says the GSD de facto answers directly to the supreme commander.' } },
      { from: 'ndc', to: 'rgb', kind: 'inferred', sources: [{ id: CSIS, loc: 'pp.37–38' }], confidence: D,
        label: { zh: '形式隸屬', en: 'formal' },
        note: { zh: 'CSIS 2015 年的報告指出，偵察總局至少在形式上直屬國防委員會，由副委員長吳克烈分管。CSIS 同時表示，國防委員會實際督導偵察總局的程度並不明確，吳克烈的分管其後也可能淡化。HP 2014 年的報告則將偵察總局列於人民武力部與總參謀部之下。', en: 'CSIS\'s 2015 report says the RGB at least formally reports to the NDC, overseen by vice-chairman O Kuk-ryol. CSIS adds that it is unclear how far the NDC actually supervises the RGB, and that O\'s oversight may have faded. HP\'s 2014 report instead places the RGB under the MPAF and the GSD.' } },
      { from: 'ndc', to: 'mss', kind: 'confirmed', sources: [{ id: HP, loc: 'p.22' }, { id: DOD13, loc: 'p.13' }], confidence: D,
        note: { zh: 'HP 將國家安全保衛部列於國防委員會之下，國防部 2013 年的報告則稱國家安全保衛部直接向金正恩負責。', en: 'HP draws the State Security Department under the NDC, while DoD 2013 says the State Security Department reports directly to Kim Jong Un.' } },
      { from: 'ndc', to: 'mps', kind: 'confirmed', sources: [{ id: HP, loc: 'p.22' }, 'other-encykorea-mps'], confidence: R },
      { from: 'mss', to: 'apt37', kind: 'inferred', sources: [MAND, M25('p.18')], confidence: I,
        note: { zh: '此為推測。將 APT37 連結至國家安全保衛部（今國家保衛省）是較晚的說法。Mandiant 2022 認為 APT37 的活動最符合該機關的需要，2025 年的報告則指出國家保衛省轄有 Scarcruft（APT37）。2012–2015 年當時並無來源如此記載。', en: 'Inferred. Linking APT37 to the State Security Department (today\'s Ministry of State Security) comes from later reporting. Mandiant (2022) says its activity best fits that ministry\'s agenda, and the 2025 report says the ministry controls Scarcruft (APT37). No source from 2012–2015 says so.' } },

      { from: 'cabinet', to: 'kcc', kind: 'confirmed', sources: [{ id: CSIS, loc: 'pp.53–54' }], confidence: R },
      { from: 'kcc', to: 'kcc-overseas', kind: 'confirmed', sources: [{ id: HP, loc: 'p.13' }, { id: CSIS, loc: 'p.54' }], confidence: R },
      { from: 'cabinet', to: 'pic', kind: 'inferred', sources: [{ id: CSIS, loc: 'p.57' }], confidence: I,
        note: { zh: '來源未說明 PIC 的上級機關。', en: 'Sources do not state the PIC\'s parent body.' } },
      { from: 'kim-chaek-univ', to: 'kcc', kind: 'inferred', layoutReverse: true, sources: [{ id: CSIS, loc: 'pp.53, 55' }], confidence: R,
        label: { zh: '輸送人才', en: 'feeds graduates' } },
      { from: 'kim-il-sung-univ', to: 'kcc', kind: 'inferred', layoutReverse: true, sources: [{ id: CSIS, loc: 'p.55' }], confidence: R,
        label: { zh: '輸送人才', en: 'feeds graduates' } },
      { from: 'kumsong-academy', to: 'kim-il-sung-univ', kind: 'inferred', layoutReverse: true, sources: [{ id: FEAKIN, loc: 'p.72' }], confidence: R,
        label: { zh: '升學', en: 'students move on to' } },
      { from: 'kumsong-academy', to: 'kim-chaek-univ', kind: 'inferred', layoutReverse: true, sources: [{ id: FEAKIN, loc: 'p.72' }], confidence: R,
        label: { zh: '升學', en: 'students move on to' } },
      { from: 'kumsong-academy', to: 'mirim-college', kind: 'inferred', layoutReverse: true, sources: [{ id: FEAKIN, loc: 'p.72' }], confidence: R,
        label: { zh: '升學', en: 'students move on to' },
        note: { zh: 'Feakin 2013 年的文獻回顧指出，金星高級中學的頂尖學生可升入指揮自動化大學（舊稱美林大學），畢業後派往偵察總局或總參謀部的部隊，或出國受訓。', en: 'Feakin\'s 2013 literature review says top pupils from the Kumsong senior middle schools may go on to the Command Automation University (formerly Mirim) and are then posted to RGB or General Staff units or sent abroad for training.' } },

      { from: 'kwp-cc', to: 'ufd', kind: 'confirmed', sources: [MAND, { id: DOD13, loc: 'p.13' }], confidence: C },
      { from: 'kwp-cc', to: 'office-39', kind: 'confirmed', sources: [TG839], confidence: C },
      { from: 'office-39', to: 'kcc', kind: 'inferred', sources: [{ id: CSIS, loc: 'pp.54–55' }], confidence: R,
        label: { zh: '2011 年合作', en: '2011 joint ops' },
        note: { zh: '在 2011 年的遊戲外掛案中，KCC 人員在中國與 39 號室合作開發並販售外掛。', en: '2011 game-hacking case: KCC staff in China worked with Office 39 to build and sell game exploits.' } },
      { from: 'kwp-cc', to: 'mid', kind: 'inferred', sources: ['msmt-2025-2', SDN10], confidence: I,
        note: { zh: '軍需工業部屬勞動黨中央一事，是依 2025 年的報告回推，2010 年的 OFAC 名單並未載明上級。', en: 'MID as a KWP Central Committee department is projected back from the 2025 report. The 2010 OFAC listing gives no parent.' } },
      { from: 'kwp-cc', to: 'bureau-225', kind: 'inferred', sources: [{ id: HP, loc: 'p.24' }, { id: DOD13, loc: 'p.13' }], confidence: R,
        note: { zh: 'HP 置於勞動黨下，國防部 2013 年的報告僅描述其職能。', en: 'HP places it under the Party, while DoD 2013 only describes its role.' } }
    ],
    changesFromPrevious: [
      { zh: '2009 年 2 月：勞動黨與人民軍既有的情報機關（勞動黨作戰部、35 號室與人民軍偵察局）整併為偵察總局，金英哲任局長。美國財政部 2010 年稱偵察總局是「2009 年初由勞動黨與人民軍既有情報組織整併而成」，2015 年再以 Sony 攻擊等為由制裁。', en: 'February 2009: existing KWP and KPA intelligence bodies (the KWP Operations Department, Office 35 and the KPA Reconnaissance Bureau) merged into the RGB, with Kim Yong Chol as director. Treasury described the RGB in 2010 as "created in early 2009 by the merger of existing intelligence organizations" of the KWP and KPA. It sanctioned the RGB again in 2015, citing the Sony attack among other acts.', entities: ['rgb', 'operations-dept', 'office-35', 'kpa-recon-bureau'], sources: [TG839, 'ofac-2015-01-02', { id: CSIS, loc: 'pp.35–39' }], confidence: C },
      { zh: '局的對應：據報勞動黨作戰部、35 號室與人民軍偵察局分別成為偵察總局第 1、3、2 局，偵察局的無線電／技術單位則成為第 6 局。此為 CSIS 引述 Bermudez 的說法，並非官方來源。', en: 'Bureau mapping: the KWP Operations Department, Office 35 and the KPA Reconnaissance Bureau reportedly became the RGB\'s 1st, 3rd and 2nd Bureaus, with the Recon. Bureau\'s radio/technical unit becoming the 6th. This is CSIS citing Bermudez, not an official source.', entities: ['rgb-1st-bureau', 'rgb-2nd-bureau', 'third-bureau', 'rgb-6th-bureau', 'operations-dept', 'office-35', 'kpa-recon-bureau'], sources: [{ id: CSIS, loc: 'p.39' }], confidence: R },
      { zh: '121 部隊隨偵察局併入偵察總局，升為「121 局」（電子偵察局網路戰指導局）。HP 2014 另將 91 號室與「110 號研究室（Lab 110）」列為偵察總局網路單位，後者即 110 研究所。總參謀部仍保留指揮自動化局、電子戰局等軍事網路單位。', en: 'Unit 121 moved with the Recon. Bureau into the RGB and became "Bureau 121" (Electronic Reconnaissance Bureau Cyber Warfare Guidance Bureau). HP 2014 also lists the No. 91 Office and Lab 110 as RGB cyber units. The GSD kept military cyber units such as the Command Automation and EW Bureaus.', entities: ['unit-121', 'unit-91', 'rc-110', 'command-automation-bureau', 'ew-bureau'], sources: [{ id: CSIS, loc: 'pp.38–42' }, { id: HP, loc: 'pp.22–23' }], confidence: R },
      { zh: '2009 年 2 月，吳克烈由作戰部長轉任國防委員會副委員長。CSIS 2015 年的報告指出，偵察總局至少在形式上直屬國防委員會，由吳克烈分管。HP 等其他來源則將偵察總局列於總參謀部之下。', en: 'February 2009: O Kuk-ryol moved from Operations Department director to NDC vice-chairman. CSIS\'s 2015 report says the RGB at least formally reported to the NDC under his oversight. HP and other sources place the RGB under the GSD.', entities: ['ndc', 'rgb', 'gsd'], sources: [{ id: CSIS, loc: 'pp.37–38' }, { id: HP, loc: 'p.26' }], confidence: D },
      { zh: '2010 年 4 月，人民保安省改稱人民保安部，仍受國防委員會指揮。', en: 'April 2010: the Ministry of People\'s Security was renamed as a department and stayed under NDC command.',
        entities: ['mps', 'ndc'], sources: ['other-encykorea-mps'], confidence: R },
      { zh: '2011 年 12 月金正日去世，金正恩繼任最高司令官，2012 年 4 月任國防委員會第一委員長與勞動黨第一書記。組織框架（國防委員會、人民武力部）維持不變。', en: 'December 2011: Kim Jong Il died and Kim Jong Un became supreme commander, then NDC first chairman and KWP first secretary in April 2012. The institutional framework (NDC, MPAF) stayed the same.', entities: ['leader', 'ndc', 'kpa-supreme-command'], sources: [{ id: DOD12, loc: 'p.19' }], confidence: C },
      { zh: '網路攻擊開始被公開歸因，包括 2009 年七七 DDoS、2013 年 3·20 DarkSeoul 與 2014 年 Sony 攻擊。南韓認定 DarkSeoul 是偵察總局所為。FBI 認定 Sony 攻擊是北韓政府所為，美國並在 2015 年 1 月 2 日再次制裁偵察總局。資安業者以「Lazarus」「Kimsuky」等群集名稱追蹤。', en: 'Cyberattacks entered public attribution: the July 2009 DDoS, the 20 March 2013 DarkSeoul attack and the 2014 Sony attack. Seoul attributed DarkSeoul to the RGB. The FBI attributed Sony to the North Korean government, and the US imposed new sanctions on the RGB on 2 January 2015. Vendors began tracking clusters such as "Lazarus" and "Kimsuky".', entities: ['lazarus', 'kimsuky', 'rgb'], sources: [KH, 'doj-fbi-2014-12-19-sony', 'ofac-2015-01-02', 'other-kaspersky-2013-kimsuky'], confidence: C },
      { zh: '2010-08-30 美國依 E.O. 13551 制裁偵察總局與 39 號室，並將軍需工業部列入 SDN。', en: '30 August 2010: the US sanctioned the RGB and Office 39 under E.O. 13551 and added the Munitions Industry Department to the SDN list.', entities: ['rgb', 'office-39', 'mid'], sources: [TG839, SDN10], confidence: C },
      { zh: 'KCC 在本時代仍運作，並在 2011 年遊戲外掛案中與 39 號室合作。2015 年初改組，相關變化見 ③。', en: 'The KCC still operated in this era and worked with Office 39 in the 2011 game-hacking case. It was reorganised in early 2015, and era ③ covers the change.', entities: ['kcc', 'office-39'], sources: [{ id: CSIS, loc: 'pp.54–55' }, M25('p. 20')], confidence: R },
      { zh: '根據資安業者事後回溯，數個較晚命名的北韓網路群集在本時代即已開始活動。Andariel 可能早至 2009 年，APT37 與 Konni 自 2012 年起，Temp.Hermit 自 2013 年起，APT38 則自 2014 年起。APT38 在 2015 年曾企圖以 SWIFT 詐欺轉帳竊取越南一家銀行的資金。', en: 'Looking back, security companies date the start of several later-named North Korean cyber groups to this era. Andariel may date from 2009, APT37 and Konni from 2012, Temp.Hermit from 2013 and APT38 from 2014. In 2015 APT38 attempted a SWIFT fraud against a Vietnamese bank.', entities: ['andariel', 'apt37', 'konni', 'temp-hermit', 'apt38-bluenoroff'], sources: [APT45, 'other-mitre-g0067', SW37, M25('p.16'), MAND, APT38, SW38, TPB], confidence: R }
    ],
    caveats: [
      { zh: '121 局、110 研究所（Lab 110）、91 號室、180 部隊可能是同一單位的不同番號、掩護名稱或前後身，公開來源無法分辨其異同。', en: 'Bureau 121, Lab 110, the No. 91 Office and Unit 180 may be different designations, cover names or predecessors of the same unit. Public sources cannot tell them apart.' },
      { zh: '偵察總局各局的編號與職能取自 Bermudez 2010、CSIS 2015 與 Mandiant 2022，彼此不盡一致，第 3 局的職能即為一例。韓國《統一政策研究》2023 年刊載的論文另有一說：偵察總局共 6 個局，即作戰局（第 1 局）、偵察局（第 2 局）、海外情報局（第 3 局）、對南調整局（第 5 局）、技術局（第 6 局）與後方支援局（第 7 局），並稱第 3 局即 121 局。CSIS 2015 年的報告則將 121 局列為第 3 局以外、新增的第七個局。', en: 'RGB bureau numbers and functions come from Bermudez 2010, CSIS 2015 and Mandiant 2022 and do not fully agree, for example on the 3rd Bureau\'s function. A 2023 paper in KINU\'s journal Unification Policy Studies gives another account: six bureaus, namely Operations (1st), Reconnaissance (2nd), Foreign Intelligence (3rd), Inter-Korean Coordination (5th), Technical (6th) and Rear Support (7th), with the 3rd Bureau being Bureau 121. CSIS\'s 2015 report instead treats Bureau 121 as a new seventh bureau, separate from the 3rd.' },
      { zh: 'Lazarus、Kimsuky 是資安業者的群集名稱，不是北韓的單位名。這些名稱與單位的對應多為事後推論。', en: 'Lazarus and Kimsuky are vendor cluster names, not DPRK unit names. Their mapping onto units is largely retrospective inference.' },
      { zh: '國防委員會（NDC）與 2016 年 6 月成立的國務委員會（SAC）是不同機關。人民武力部 2016 年改稱人民武力省，2020 年改名為國防省。', en: 'The NDC is not the State Affairs Commission, which was established in June 2016. The MPAF was renamed Ministry of National Defence only in 2020.' },
      { zh: 'Temp.Hermit、APT38、Andariel、APT37、Konni 均為資安業者較晚公開的名稱，大多在 2016–2018 年間。本時代當年的報告並未使用這些名稱。資安業者的報告將這些群集的活動回溯至 2009–2015 年，Konni 的回溯則來自 2025 年的多邊制裁監督報告。Andariel 可能早至 2009 年，APT37 與 Konni 自 2012 年起，Temp.Hermit 自 2013 年起，APT38 自 2014 年起。這些群集的上級單位均見於較晚的報告，當年的來源並未記載。', en: 'Temp.Hermit, APT38, Andariel, APT37 and Konni are names that security companies published only later, mostly in 2016–2018, and reports from this period do not use them. The companies\' reports date their activity back to 2009–2015. For Konni, the dating comes from the 2025 multilateral sanctions-monitoring report. Andariel may date from 2009, APT37 and Konni from 2012, Temp.Hermit from 2013 and APT38 from 2014. Their parent units appear only in later reporting, not in sources from the time.' }
    ]
  });
})();

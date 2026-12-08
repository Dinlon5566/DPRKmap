/*
 * data/ops-history.js — 2009–2024 年尚未收錄的重大事件。
 * 只用 DPRK.addSources 以外的補充 API（addPatch、addFacts、addEntities、addCodenames、setKo），不改別人的檔。
 * 新來源宣告在 data/sources-ops-history.js；另引用既有的 poe-2019-691、poe-2024-215、doj-2021-02-17、other-cisa-aa20-239a。
 * 歸因原則同 data/ops.js：掛在來源點名的最具體單位；來源只說「北韓」或「Lazarus」時掛在 lazarus（業界總稱），並在 summary 說明未點名單位。
 * 線索取自 Lyu (2024) 的 Mendeley 事件資料集，但資料集只當索引，每起事件都另行開啟原始來源。
 */
(function () {
  function inc(date, name, summary, sources, confidence, loss) {
    var x = { date: date, name: name, summary: summary, sources: sources };
    if (loss) x.loss = loss;
    if (confidence) x.confidence = confidence;
    return x;
  }
  function T(zh, en) { return { zh: zh, en: en }; }
  function sec(zh, en, sources) { return { kind: 'sector', name: { zh: zh, en: en }, sources: sources }; }
  function reg(zh, en, sources) { return { kind: 'region', name: { zh: zh, en: en }, sources: sources }; }

  function patch(id, p) {
    var seen = {}, ids = [];
    ['incidents', 'targets'].forEach(function (k) {
      (p[k] || []).forEach(function (x) {
        (x.sources || []).forEach(function (s) {
          var sid = typeof s === 'string' ? s : s.id;
          if (!seen[sid]) { seen[sid] = true; ids.push(sid); }
        });
      });
    });
    var out = {};
    if (p.incidents) out.incidents = p.incidents;
    if (p.targets) out.targets = p.targets;
    out.sources = ids;
    DPRK.addPatch(id, out);
  }

  var DOJ21 = 'doj-2021-02-17';
  var FASTCASH = 'other-cisa-aa20-239a';
  function P19(loc) { return { id: 'poe-2019-691', loc: loc }; }
  function P24(loc) { return { id: 'poe-2024-215', loc: loc }; }

  /* =====================================================================
   * Lazarus（業界總稱）— 來源只說「北韓」或「Lazarus」的事件
   * ===================================================================== */
  patch('lazarus', {
    incidents: [
      inc('2012-06',
        T('《中央日報》破壞性攻擊', 'JoongAng Ilbo destructive attack'),
        T('2012-06-09，南韓《中央日報》的網站遭竄改，部分資料庫與報紙製作系統被破壞。南韓警察廳網路恐怖應對中心 2013-01-16 認定為北韓所為。警方指出，攻擊使用的 IP 位址位於中國，由北韓郵電省下屬的公司租用，其中一個與 2011 年 3 月及 4 月兩起攻擊使用的位址相同。來源未點名駭客單位。',
          'On 9 June 2012 the website of the South Korean daily JoongAng Ilbo was defaced and parts of its database and newspaper production systems were destroyed. On 16 January 2013 the Cyber Terror Response Center of the National Police Agency concluded that North Korea was responsible. Police said the IP addresses used were in China but rented by a company affiliated with North Korea\'s Ministry of Post and Telecommunications, and that one of them matched an address used in two attacks in March and April 2011. No hacking unit was named.'),
        ['other-koreatimes-2013-01-16-joongang'], 'reported'),
      inc('2013-06',
        T('「6.25」網路攻擊', '25 June 2013 cyberattacks'),
        T('韓戰爆發紀念日 2013-06-25 當天，南韓總統府與國務調整室的網站遭竄改，多家電視台與報社的伺服器被破壞，報導統計共 69 個網站癱瘓。南韓未來創造科學部 2013-07-16 表示，分析 82 個惡意程式樣本、存取紀錄與 IP 位址後，推定為北韓所為。依據是北韓用過的 IP 位址出現在攻擊的中繼點，硬碟破壞等手法與惡意程式亦與同年「3.20」攻擊相似。該部指出攻擊者刻意使用 Anonymous 的圖像混淆視聽，並經過至少數月的準備。來源未點名駭客單位。',
          'On 25 June 2013, the anniversary of the start of the Korean War, the websites of the South Korean presidential office and the Office for Government Policy Coordination were defaced and servers at broadcasters and newspapers were destroyed, with press reports counting 69 websites paralysed. On 16 July 2013 South Korea\'s Science Ministry, after analysing 82 malware samples, access logs and IP addresses, said North Korea was presumed responsible. It cited IP addresses previously used by North Korea at relay points in the attack, and disk-wiping techniques and malware similar to those of the 20 March attacks that year. The ministry said the attackers used Anonymous imagery to mislead and had prepared for at least several months. No hacking unit was named.'),
        ['other-korea-kr-2013-07-16-june25', 'other-upi-2013-07-16-june25'], 'confirmed',
        T('69 個網站', '69 websites')),
      inc('2014-03',
        T('首爾地鐵公司伺服器遭入侵', 'Seoul Metro server intrusion'),
        T('2014-03 至 08 月，營運首爾地鐵 1 至 4 號線的首爾地鐵公司有數台伺服器遭入侵，近 60 台員工電腦感染惡意程式。執政黨議員河泰慶 2015-10-05 引述國家情報院的調查指出，惡意程式與北韓駭客過去使用的程式碼相似，因此懷疑是北韓所為。公司表示直接控制列車運行的電腦未受影響，並稱仍不知攻擊者是誰。',
          'From March to August 2014 several servers of Seoul Metro, which runs subway lines 1 to 4 in the capital, were breached and nearly 60 employee computers were infected with malware. On 5 October 2015 ruling-party lawmaker Ha Tae-keung, citing a National Intelligence Service review, said the malware resembled code North Korean hackers had used before and that North Korea was suspected. The company said the computers that directly run the trains were not compromised and that it still did not know who was behind the attack.'),
        ['other-securityweek-2015-10-05-seoul-metro', 'other-koreaherald-2015-10-06-seoul-metro'], 'reported',
        T('近 60 台電腦感染', 'nearly 60 computers infected')),
      inc('2016-02',
        T('南韓企業 14 萬台電腦遭控制', 'Takeover of 140,000 computers at South Korean firms'),
        T('南韓警方 2016-06-13 公布，北韓自 2014 年起入侵約 160 家南韓企業與政府機關的逾 14 萬台電腦，2016-02 才被發現。被入侵的電腦未立即遭破壞，警方評估是為日後大規模攻擊預作準備。南韓媒體報導受害的兩大集團為 SK 與韓進，一名警官表示被竊文件包括 F-15 戰機機翼的設計圖。警方指出攻擊 IP 位址追溯至平壤，且與 2013 年攻擊南韓銀行與電視台所用的位址相同。來源未點名駭客單位。',
          'On 13 June 2016 South Korean police said North Korea had, since 2014, breached more than 140,000 computers at 160 South Korean firms and government agencies, which was detected only in February 2016. The machines were not wiped at once, and police judged they were being prepared for a later large-scale attack. South Korean media named the SK and Hanjin groups as the two conglomerates whose data was taken, and a police official said the stolen documents included wing blueprints for F-15 fighters. Police traced the attack to a Pyongyang IP address identical to one used in the 2013 attacks on South Korean banks and broadcasters. No hacking unit was named.'),
        ['other-bdn-2016-06-13-140k', 'other-theregister-2016-06-14-140k'], 'reported',
        T('逾 14 萬台電腦、約 4.2 萬份文件', 'over 140,000 computers; about 42,000 documents')),
      inc('2016-05',
        T('南非 Standard Bank 偽卡 ATM 盜領（日本）', 'Standard Bank forged-card ATM cash-out (Japan)'),
        T('2016-05，有人以從南非 Standard Bank 竊得的約 3,000 筆客戶資料偽造信用卡，在東京與另外 16 個都府縣的約 1,700 台 ATM 提領現金，總額約 18.6 億日圓。日本政府 2019 年向聯合國專家小組表示已逮捕約 260 名嫌犯，包括組織犯罪成員。專家小組將此案列為疑似北韓攻擊，但日本政府的答覆並未提及北韓。',
          'In May 2016 forged cards made with about 3,000 customer records stolen from South Africa\'s Standard Bank were used to withdraw cash from about 1,700 ATMs in Tokyo and 16 other prefectures, about ¥1.86 billion in total. In 2019 the Japanese government told the UN Panel of Experts that about 260 suspects, including organised-crime members, had been arrested. The Panel lists the case as a suspected DPRK attack, but Japan\'s reply does not mention North Korea.'),
        [P19('annex 21, p. 109')], 'reported',
        T('約 1,800 萬美元（約 18.6 億日圓）', 'about US$18 million (about ¥1.86 billion)')),
      inc('2016',
        T('大宇造船海洋（DSME）軍艦資料外洩', 'Daewoo Shipbuilding & Marine Engineering (DSME) warship data theft'),
        T('國會國防委員會議員慶大秀 2017-10-31 表示，南韓軍方調查人員認定北韓駭客入侵大宇造船海洋，竊取約 4 萬份資料，其中約 60 份為軍事機密，包括潛艦與配備神盾系統之驅逐艦的藍圖、武器系統與測試資料。他稱依據是攻擊手法、IP 位址與網路紀錄的分析，並表示「幾乎 100% 確定」為北韓所為。軍方未正式公布調查結果，來源亦未點名駭客單位。',
          'On 31 October 2017 Kyeong Dae-soo, a member of the National Assembly\'s defence committee, said South Korean military investigators had concluded that North Korean hackers broke into Daewoo Shipbuilding & Marine Engineering and took about 40,000 files, about 60 of them classified military documents including blueprints, weapons systems and test data for submarines and Aegis-equipped destroyers. He cited analysis of the hacking technique, IP addresses and network logs and said he was "almost 100 percent certain" North Korea was responsible. The military did not publish its findings, and no hacking unit was named.'),
        ['other-foxbusiness-2017-10-31-dsme', 'other-maritime-executive-2017-11-01-dsme'], 'reported',
        T('約 4 萬份資料（約 60 份軍事機密）', 'about 40,000 files (about 60 classified)')),
      inc('2016-10',
        T('波蘭金融監理機關網站水坑攻擊', 'Watering-hole attack via the Polish financial regulator\'s website'),
        T('至少自 2016-10-07 至 2017-01 下旬，波蘭金融監理機關（KNF）的網站被植入惡意 JavaScript，將特定訪客導向攻擊套件，墨西哥銀行與證券委員會的網站在 2016-11 亦出現同樣情形。攻擊套件內建約 255 組 IP 位址片段，多屬全球金融機構，波蘭有多家銀行中毒。BAE Systems 2017-02 指出部分樣本屬於 Lazarus 的工具，但認為兩者之間的技術證據並不明確。Symantec 統計 31 國的 104 個組織遭鎖定，2017-03 評估「有合理可能」為與 Lazarus 有關的攻擊者所為。',
          'From at least 7 October 2016 to late January 2017 the website of Poland\'s Financial Supervision Authority (KNF) served malicious JavaScript that sent selected visitors to an exploit kit, and the site of Mexico\'s National Banking and Securities Commission did the same in November 2016. The exploit kit held a whitelist of about 255 IP address prefixes, mostly of financial institutions worldwide, and several Polish banks were infected. In February 2017 BAE Systems said some samples belonged to the Lazarus toolkit but that the technical evidence linking the two was unclear. Symantec counted 104 targeted organisations in 31 countries and in March 2017 judged there was "a reasonable possibility" that attackers linked to Lazarus were responsible.'),
        ['other-bae-2017-02-12-watering-hole', 'other-symantec-2017-02-12-ratankba'], 'reported',
        T('31 國 104 個組織遭鎖定', '104 organisations in 31 countries targeted')),
      inc('2017',
        T('Marine Chain 代幣募資計畫', 'Marine Chain token scheme'),
        T('美國 2021-02 的起訴書指控，北韓偵察總局駭客在 2017 至 2018 年開發並推銷名為 Marine Chain 的代幣，宣稱讓投資人以區塊鏈持有船舶的部分所有權，實際目的是暗中為北韓募資並規避美國制裁。',
          'A US indictment unsealed in February 2021 alleges that RGB hackers developed and marketed the Marine Chain token in 2017 and 2018, offering investors blockchain-backed fractional ownership of ships, in order to raise funds secretly for North Korea and evade US sanctions.'),
        [DOJ21], 'confirmed'),
      inc('2017-12',
        T('NiceHash 挖礦平台竊案', 'NiceHash theft'),
        T('美國 2021-02 起訴三名北韓偵察總局駭客，指控其在 2017-12 從一家斯洛維尼亞加密貨幣公司竊走 7,500 萬美元。斯洛維尼亞的挖礦平台 NiceHash 2021-06 表示自己即為 2017 年這起竊案的受害者，並稱已用自身盈餘分數年償還被竊的比特幣。聯合國專家小組 2019 年報告亦將此案列入調查。',
          'The February 2021 US indictment of three RGB hackers alleges they stole US$75 million from a Slovenian cryptocurrency company in December 2017. In June 2021 the Slovenian mining marketplace NiceHash said it was the victim of that 2017 theft and that it had repaid the stolen bitcoin over several years from its own profits. The UN Panel of Experts also listed the case in 2019.'),
        [DOJ21, 'other-nicehash-2021-06-09', P19('annex 21, p. 111')], 'confirmed',
        T('約 7,500 萬美元', 'about US$75 million')),
      inc('2018-09',
        T('印尼加密貨幣公司竊案（2018）', 'Theft from an Indonesian cryptocurrency company (2018)'),
        T('美國 2021-02 的起訴書指控北韓偵察總局駭客在 2018-09 從一家印尼加密貨幣公司竊走 2,490 萬美元，但未點名該公司。聯合國專家小組 2024 年報告的附件以同一金額與時間，將印尼交易所 Indodax 列為疑似北韓竊案的受害者，因此受害者可能即為 Indodax。此一對應僅依金額與時間推得，兩份官方文件均未將兩者明確連結。',
          'The February 2021 US indictment alleges that RGB hackers stole US$24.9 million from an Indonesian cryptocurrency company in September 2018, without naming the company. An annex to the UN Panel of Experts\' 2024 report lists the Indonesian exchange Indodax as the victim of a suspected DPRK theft of the same amount and date, so the victim may well be Indodax. That match rests only on the amount and date, and neither official document links the two explicitly.'),
        [DOJ21, P24('annex 95, p. 557')], 'confirmed',
        T('約 2,490 萬美元', 'about US$24.9 million')),
      inc('2018-12',
        T('智利 Redbanc 跨行網路入侵', 'Redbanc interbank network intrusion (Chile)'),
        T('2018-12，營運智利 ATM 跨行網路的 Redbanc 有一名 IT 人員應徵社群網站上的職缺，經過以西班牙語舉行的 Skype 面試後，被要求執行一份「應徵表格」檔案，因而植入 PowerRatankba 惡意程式。資安公司 Flashpoint 2019-01 指出此案看來與 Lazarus 有關。聯合國專家小組 2019 年報告引述一個會員國的說法，將此案列為北韓駭客運用社交工程的例子。',
          'In December 2018 an IT employee of Redbanc, which runs Chile\'s interbank ATM network, applied for a job advertised on social media and, after a Skype interview held in Spanish, was asked to run an "application form" file that installed PowerRatankba malware. In January 2019 the security firm Flashpoint said the intrusion appeared linked to Lazarus. The UN Panel of Experts\' 2019 report, citing a member state, gives it as an example of DPRK hackers\' social engineering.'),
        ['other-securityweek-2019-01-15-redbanc', P19('para. 61; annex 21, p. 110')], 'reported'),
      inc('2019-01',
        T('紐西蘭 Cryptopia 交易所竊案', 'Cryptopia exchange theft (New Zealand)'),
        T('紐西蘭交易所 Cryptopia 在 2019-01-14 被竊。聯合國專家小組 2024 年報告的附件將其列為疑似北韓的加密貨幣竊案，金額約 1,600 萬美元，未點名執行單位。',
          'The New Zealand exchange Cryptopia was robbed on 14 January 2019. An annex to the UN Panel of Experts\' 2024 report lists it as a suspected DPRK cryptocurrency theft of about US$16 million, without naming a unit.'),
        [P24('annex 95, p. 557')], 'reported',
        T('約 1,600 萬美元', 'about US$16 million')),
      inc('2019-09',
        T('印度庫丹庫拉姆核電廠惡意程式入侵', 'Kudankulam nuclear power plant malware intrusion (India)'),
        T('印度核電公司（NPCIL）2019-10-30 證實庫丹庫拉姆核電廠的行政網路感染惡意程式，是在 2019-09-04 接獲印度電腦緊急應變小組（CERT-In）通報後發現。該公司表示電廠控制系統與行政網路隔離，並未受影響。網路上公開的樣本被辨識為 Dtrack，其中寫入了該電廠內部網路的帳號密碼，顯示為針對性攻擊。Kaspersky 2019-09 依程式碼與 2013 年 DarkSeoul 行動的相似性將 Dtrack 歸於 Lazarus。印度官方未公開點名攻擊者。',
          'On 30 October 2019 the Nuclear Power Corporation of India (NPCIL) confirmed that malware had infected the administrative network of the Kudankulam nuclear power plant, found after a notice from India\'s CERT-In on 4 September 2019. The company said the plant\'s control systems were isolated from that network and were not affected. A sample posted online was identified as Dtrack and contained hard-coded credentials for the plant\'s internal network, pointing to a targeted attack. In September 2019 Kaspersky had attributed Dtrack to Lazarus on the basis of code similarities with the 2013 DarkSeoul campaign. Indian officials did not publicly name the attacker.'),
        ['other-securityaffairs-2019-10-30-kudankulam', 'other-securityweek-2019-10-30-kudankulam', 'other-kaspersky-2019-09-23-dtrack'], 'reported'),
      inc('2020',
        T('WIZVERA VeraPort 供應鏈攻擊', 'WIZVERA VeraPort supply-chain attack'),
        T('ESET 2020-11 揭露，攻擊者入侵支援 WIZVERA VeraPort 的南韓網站，竄改這些網站派送的軟體套件。VeraPort 是南韓政府與銀行網站要求安裝的安全軟體整合程式，該程式僅檢查數位簽章是否有效而不核對簽發者，攻擊者因此以兩家公司遭竊的有效憑證簽署惡意程式，其中一張屬於一家南韓資安公司的美國分公司。ESET 依工具、程式碼與基礎設施的相似性「強烈歸因」於 Lazarus，並將活動時間定在 2020 年第二至第三季。',
          'In November 2020 ESET disclosed that attackers had compromised South Korean websites that support WIZVERA VeraPort and altered the software bundles they delivered. VeraPort is a security-software integration program that South Korean government and banking sites require users to install. It checks that a digital signature is valid but not who issued it, so the attackers signed their malware with valid certificates stolen from two companies, one of them the US branch of a South Korean security firm. ESET "strongly attribute[s]" the attack to Lazarus on the basis of tool, code and infrastructure similarities, and places the activity in the second and third quarters of 2020.'),
        ['other-eset-2020-11-16-veraport'], 'reported'),
      inc('2022-01',
        T('Qubit Finance 跨鏈橋竊案', 'Qubit Finance bridge theft'),
        T('南韓的 DeFi 借貸協定 Qubit 在 2022-01 遭攻擊者利用其跨鏈橋 QBridge 的程式漏洞，憑空鑄造代幣作為抵押，借走協定內幾乎所有資產，約 8,000 萬美元。Chainalysis 2023-05 指出此案「可能」為與北韓有關的駭客所為，贓款經 Tornado Cash 混幣，並表示曾與包括國家情報院在內的南韓當局共同追查資金。聯合國專家小組 2024 年報告亦將此案列為疑似北韓竊案。',
          'In January 2022 attackers exploited a flaw in QBridge, the bridge of the South Korean DeFi lending protocol Qubit, to mint unbacked tokens as collateral and borrow almost all of the protocol\'s assets, about US$80 million. In May 2023 Chainalysis said the hack was "likely" the work of North Korea-linked hackers, that the proceeds went through the Tornado Cash mixer, and that it had traced the funds with South Korean authorities including the NIS. The UN Panel of Experts\' 2024 report also lists it as a suspected DPRK theft.'),
        ['other-chainalysis-2023-05-03-qubit', P24('annex 95, p. 558')], 'reported',
        T('約 8,000 萬美元', 'about US$80 million')),
      inc('2022-03',
        T('DeFiance Capital NFT 竊案', 'DeFiance Capital NFT theft'),
        T('新加坡加密貨幣創投 DeFiance Capital 的創辦人在 2022-03-22 被竊約 170 萬美元的 NFT 與加密資產。聯合國專家小組 2024 年報告的附件將其列為疑似北韓竊案，未點名執行單位。',
          'On 22 March 2022 the founder of the Singapore crypto venture fund DeFiance Capital lost about US$1.7 million in NFTs and crypto assets. An annex to the UN Panel of Experts\' 2024 report lists it as a suspected DPRK theft, without naming a unit.'),
        [P24('annex 95, p. 558'), 'other-rekt-2022-04-19-big-phish'], 'reported',
        T('約 170 萬美元', 'about US$1.7 million')),
      inc('2022-08',
        T('Nomad 跨鏈橋竊案', 'Nomad bridge theft'),
        T('跨鏈橋 Nomad 在 2022-08 初因同年 6 月一次升級留下的驗證漏洞，約兩個半小時內被提走約 1.9 億美元。由於攻擊交易可被任何人直接複製，眾多地址跟進提款。聯合國專家小組 2024 年報告的附件將此案列為疑似北韓竊案，但未說明北韓取走的金額。',
          'In early August 2022 a validation flaw left by a June upgrade let about US$190 million be drained from the Nomad bridge in roughly two and a half hours. Because anyone could copy the attack transaction, many addresses joined in. An annex to the UN Panel of Experts\' 2024 report lists the case as a suspected DPRK theft but does not say how much North Korea took.'),
        ['other-rekt-2022-08-02-nomad', P24('annex 95, p. 558')], 'reported',
        T('總損失約 1.9 億美元', 'about US$190 million in total losses')),
      inc('2023-03',
        T('INISAFE 金融安全軟體漏洞攻擊', 'INISAFE financial-security software exploitation'),
        T('南韓國家情報院 2023-03-30 與警方、韓國網際網路振興院等機關聯合公布，北韓駭客利用 INITECH 公司的金融安全軟體 INISAFE 的漏洞散布惡意程式，國內外約 60 個主要機關的約 210 台電腦遭入侵。國情院 2022 年底察覺，2023-01 啟動緊急應變，並與廠商開發修補程式。報導未點名執行單位。',
          'On 30 March 2023 South Korea\'s National Intelligence Service, with the police, the Korea Internet & Security Agency and others, announced that North Korean hackers had exploited a flaw in INISAFE, a financial-security program made by INITECH, to spread malware, compromising about 210 computers at some 60 major institutions in Korea and abroad. The NIS detected it in late 2022, began an emergency response in January 2023 and developed a patch with the vendor. The report names no unit.'),
        ['other-rfa-2023-03-30-inisafe'], 'reported',
        T('約 60 個機關、210 台電腦', 'about 210 computers at some 60 institutions')),
      inc('2023-09',
        T('Mixin Network 竊案', 'Mixin Network theft'),
        T('香港的 Mixin Network 在 2023-09-23 凌晨遭駭，攻擊者入侵其雲端服務商的資料庫。Mixin 初步估計損失約 2 億美元，並暫停存提款。美國白宮網路與新興科技副國家安全顧問紐伯格（Anne Neuberger）2023-10 表示，此案有「過去北韓攻擊的一些特徵」，執法單位仍在調查。截至該報導，美國尚未正式歸因。',
          'Early on 23 September 2023 Mixin Network, based in Hong Kong, was hacked through the database of its cloud service provider. Mixin put its initial loss at about US$200 million and suspended deposits and withdrawals. In October 2023 Anne Neuberger, the White House deputy national security adviser for cyber and emerging technology, said the hack had "some of the same attributes of past North Korean attacks" and that law enforcement was still investigating. At the time of reporting the US had made no formal attribution.'),
        ['other-theregister-2023-09-25-mixin', 'other-koreatimes-2023-10-07-mixin'], 'reported',
        T('約 2 億美元（Mixin 估計）', 'about US$200 million (Mixin estimate)')),
      inc('2023-10',
        T('Fantom 基金會錢包竊案', 'Fantom Foundation wallet theft'),
        T('聯合國專家小組 2024 年報告指出，攻擊者在 Telegram 上假扮投資基金創辦人接觸 Fantom 基金會員工，以視訊會議連結無法使用為由送出「疑難排解」連結，誘使對方執行 AppleScript 腳本，從而竊走其 Chrome 資料與 MetaMask 錢包。2023-10-17 攻擊者從 11 個錢包竊走 47 種加密貨幣，約 750 萬美元，再經 Tornado Cash 洗錢。專家小組評估「Lazarus Group 可能為主使」，並將此案列為 Lazarus 在 Telegram 上針對加密貨幣業的魚叉式釣魚行動的一環。',
          'The UN Panel of Experts\' 2024 report says the attacker, posing on Telegram as the founder of an investment fund, approached a Fantom Foundation employee, sent a "troubleshooting" link when a video-call link failed, and got the victim to run an AppleScript file that stole the victim\'s Chrome data and MetaMask wallets. On 17 October 2023 the attacker took 47 cryptocurrencies, about US$7.5 million, from 11 wallets and laundered them through Tornado Cash. The Panel says the Lazarus Group was "likely responsible" and places the case within a broader Lazarus spear-phishing campaign on Telegram against the crypto industry.'),
        [P24('annex 94, pp. 550–552')], 'reported',
        T('約 750 萬美元', 'about US$7.5 million'))
    ],
    targets: [
      sec('新聞媒體', 'News media', ['other-koreatimes-2013-01-16-joongang']),
      sec('金融監理機關（水坑跳板）', 'Financial regulators (watering-hole staging)', ['other-bae-2017-02-12-watering-hole', 'other-symantec-2017-02-12-ratankba']),
      sec('核電廠', 'Nuclear power plants', ['other-securityaffairs-2019-10-30-kudankulam']),
      sec('造船業', 'Shipbuilding', ['other-foxbusiness-2017-10-31-dsme']),
      sec('大眾運輸營運商', 'Public-transport operators', ['other-securityweek-2015-10-05-seoul-metro']),
      sec('安全認證與金融安全軟體（供應鏈）', 'Authentication and financial-security software (supply chain)', ['other-eset-2020-11-16-veraport', 'other-rfa-2023-03-30-inisafe']),
      sec('DeFi 協定與跨鏈橋', 'DeFi protocols and cross-chain bridges', ['other-chainalysis-2023-05-03-qubit', P24('annex 95, p. 558')]),
      reg('波蘭', 'Poland', ['other-symantec-2017-02-12-ratankba']),
      reg('智利', 'Chile', ['other-securityweek-2019-01-15-redbanc']),
      reg('印度', 'India', ['other-securityaffairs-2019-10-30-kudankulam', 'other-kaspersky-2019-09-23-dtrack']),
      reg('斯洛維尼亞', 'Slovenia', [DOJ21]),
      reg('印尼', 'Indonesia', [DOJ21]),
      reg('紐西蘭', 'New Zealand', [P24('annex 95, p. 557')]),
      reg('香港', 'Hong Kong', ['other-theregister-2023-09-25-mixin'])
    ]
  });

  /* =====================================================================
   * 偵察總局 — 南韓官方點名偵察總局的事件
   * ===================================================================== */
  patch('rgb', {
    incidents: [
      inc('2016-05',
        T('Interpark 網購平台客戶資料外洩', 'Interpark customer data breach'),
        T('2016-05，南韓網購業者 Interpark 的伺服器遭入侵，約 1,000 萬名客戶的個資外洩，駭客隨後以電子郵件向公司高層勒索價值 30 億韓元的比特幣。南韓警察廳 2016-07-28 指出此案為北韓偵察總局所為，依據是攻擊 IP 位址與過去北韓攻擊所用者相同、惡意程式相似，勒索信亦使用北韓特有的用語。公司表示並未付款。',
          'In May 2016 the servers of the South Korean online retailer Interpark were breached and personal data of about 10 million customers was stolen, after which the hackers emailed company executives demanding 3 billion won in bitcoin. On 28 July 2016 South Korea\'s National Police Agency said North Korea\'s RGB was responsible, citing IP addresses used in earlier North Korean attacks, similar malware and vocabulary used only in North Korea in a ransom email. The company said it did not pay.'),
        ['other-koreatimes-2016-07-28-interpark', 'other-securityaffairs-2016-07-29-interpark'], 'reported',
        T('約 1,000 萬名客戶個資', 'personal data of about 10 million customers')),
      inc('2023-06',
        T('MagicLine4NX 認證軟體漏洞攻擊', 'MagicLine4NX authentication-software exploitation'),
        T('南韓國家情報院 2023-06-28 表示，北韓偵察總局自 2022 年底起利用 MagicLine4NX 的漏洞入侵。這套軟體是民眾以公共認證憑證登入政府、公共與金融網站時安裝的安全程式，已有逾 50 個公共機關、國防與 IT 企業及媒體的電腦感染惡意程式。廠商 2023-03 已發布修補程式，但電腦的更新率偏低，國情院呼籲盡速更新或刪除。',
          'On 28 June 2023 South Korea\'s National Intelligence Service said North Korea\'s RGB had been exploiting flaws in MagicLine4NX since late 2022. The program is installed on PCs to log in with joint certificates to government, public and financial websites, and computers at more than 50 public bodies, defence and IT companies and media outlets had been infected. The developer released a patch in March 2023 but update rates stayed low, and the NIS urged users to update or delete the software.'),
        ['other-asiae-2023-06-28-magicline'], 'reported',
        T('逾 50 個機關', 'more than 50 organisations'))
    ],
    targets: [
      sec('電子商務業者', 'E-commerce companies', ['other-koreatimes-2016-07-28-interpark']),
      sec('安全認證軟體（供應鏈）', 'Authentication software (supply chain)', ['other-asiae-2023-06-28-magicline'])
    ]
  });

  /* =====================================================================
   * APT38 / Bluenoroff — 銀行與 ATM
   * ===================================================================== */
  patch('apt38-bluenoroff', {
    incidents: [
      inc('2018-10',
        T('巴基斯坦 BankIslami ATM 盜領', 'BankIslami ATM cash-out (Pakistan)'),
        T('美國 2021-02 的起訴書指控，北韓偵察總局駭客在 2018-10 以美國政府稱為「FASTCash」的 ATM 盜領手法，從巴基斯坦的 BankIslami 竊走 610 萬美元。起訴書未指明個別案件由何群集執行，僅稱這些偵察總局單位在資安界有 Lazarus Group、APT38 等名稱。此案列於 APT38 之下，依據是美國 CISA 等機關 2020 年的聯合警示將 FASTCash 行動歸於 BeagleBoyz（業界稱 APT38）。',
          'The February 2021 US indictment alleges that RGB hackers stole US$6.1 million from BankIslami Pakistan in October 2018 through the ATM cash-out scheme the US government calls "FASTCash". The indictment does not say which cluster carried out individual cases, saying only that these RGB units are known in the security community by names including Lazarus Group and APT38. The case is filed under APT38 because a 2020 joint advisory by CISA and other agencies attributes FASTCash operations to the BeagleBoyz (industry: APT38).'),
        [DOJ21, FASTCASH], 'confirmed',
        T('約 610 萬美元', 'about US$6.1 million')),
      inc('2019-02',
        T('馬爾他 Bank of Valletta 竊案（未遂）', 'Bank of Valletta theft attempt (Malta)'),
        T('2019-02-13，駭客企圖從馬爾他的 Bank of Valletta 轉走約 1,450 萬美元，款項匯往英國、美國、捷克與香港的銀行後被撤回。聯合國專家小組 2019 年報告將此案列為疑似北韓攻擊，並指出自 2018-10 起已偵測到帶有相同特徵的網路釣魚活動。美國司法部 2021-02 公布的起訴書指控偵察總局駭客在 2015 至 2019 年間企圖從包括馬爾他在內多國的銀行竊取資金，同一新聞稿並稱一名來自加拿大的洗錢者曾協助清洗 2019-02 一起由北韓發動、針對一家馬爾他銀行的網路竊案的資金，但均未點名銀行，亦未指明執行的群集。此案列於 APT38 之下，僅依案件類型（SWIFT 銀行竊案）歸類。',
          'On 13 February 2019 hackers tried to move about US$14.5 million out of Malta\'s Bank of Valletta. Transfers to banks in the UK, the US, the Czech Republic and Hong Kong were reversed. The UN Panel of Experts\' 2019 report lists it as a suspected DPRK attack and notes that phishing with the same digital fingerprint had been seen since October 2018. The US Justice Department release of February 2021 says the indictment charges RGB hackers with trying to steal from banks in several countries including Malta between 2015 and 2019, and that a money launderer from Canada helped launder funds from a North Korean-perpetrated cyber heist from a Maltese bank in February 2019. Neither names the bank or the cluster responsible. It is filed under APT38 only by type of case (a SWIFT bank heist).'),
        [P19('annex 21, p. 110'), DOJ21], 'reported',
        T('企圖約 1,450 萬美元', 'about US$14.5 million attempted')),
      inc('2020-02',
        T('銀行與 ATM 竊盜行動再起（FASTCash 2.0）', 'Renewed bank and ATM theft campaign (FASTCash 2.0)'),
        T('美國 CISA、財政部、FBI 與網戰司令部 2020-08-26 發布聯合警示，指出北韓在 2019 年底沉寂一段時間後，自 2020-02 起恢復攻擊銀行。警示將執行者稱為 BeagleBoyz，認定其屬於偵察總局，並與業界所稱的 APT38、Lazarus、Bluenoroff、Stardust Chollima 有不同程度的重疊。新的手法包括 Windows 版的 FASTCash 惡意程式，以及入侵跨行支付處理商。警示引述公開估計，指 BeagleBoyz 自 2015 年起企圖竊取近 20 億美元。',
          'On 26 August 2020 CISA, the Treasury, the FBI and US Cyber Command issued a joint advisory saying North Korea had resumed targeting banks in February 2020 after a lull from late 2019. It calls the actors the BeagleBoyz, places them in the RGB and says they overlap to varying degrees with the industry\'s APT38, Lazarus, Bluenoroff and Stardust Chollima. New techniques included a Windows version of the FASTCash malware and intrusions into interbank payment processors. Citing public estimates, the advisory says the BeagleBoyz have attempted to steal nearly US$2 billion since 2015.'),
        [FASTCASH], 'confirmed',
        T('自 2015 年起企圖竊取近 20 億美元', 'nearly US$2 billion attempted since 2015'))
    ],
    targets: [
      reg('巴基斯坦', 'Pakistan', [DOJ21])
    ]
  });

  /* =====================================================================
   * 北韓 IT 工作者 — 專家小組認為可能由誤聘的 IT 工作者所為
   * ===================================================================== */
  patch('it-worker-unit-mid', {
    incidents: [
      inc('2023-04',
        T('Merlin DEX 流動性池遭抽乾', 'Merlin DEX liquidity pools drained'),
        T('去中心化交易所 Merlin DEX 在 2023-04-26 代幣上線期間，流動性池被一個權限過大的部署地址抽乾，損失約 180 萬美元。Merlin 指控其後端開發人員惡意竄改智慧合約。聯合國專家小組 2024 年報告認為這些開發人員可能是該平台不知情而雇用的北韓 IT 工作者。',
          'On 26 April 2023, during a token launch, the liquidity pools of the decentralised exchange Merlin DEX were drained through an over-privileged deployment address, with losses of about US$1.8 million. Merlin blamed members of its back-end development team for maliciously manipulating the smart contracts. The UN Panel of Experts\' 2024 report says they were possibly DPRK IT workers the platform had hired unknowingly.'),
        [P24('annex 94, p. 531')], 'reported',
        T('約 180 萬美元', 'about US$1.8 million'))
    ]
  });
})();

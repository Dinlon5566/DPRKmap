/*
 * data/ops.js — 重大行動（incidents）與攻擊對象（targets）補充檔。
 * 擁有者：operations & targeting agent。只呼叫 DPRK.addPatch，不定義新實體。
 * 新來源宣告在 data/sources-ops.js；其餘引用 sources-msmt / sources-era3 / sources-historical / sources-intel 的既有 id。
 * 歸因原則：每件事掛在來源所點名最具體的單位；來源只說「北韓」時，在 summary 說明沒有點名單位。
 * 每個實體的 sources 會自動補上本檔用到的來源 id（取聯集），讓參考文獻清單顯示。
 */
(function () {
  function inc(date, name, summary, sources, confidence, loss) {
    var x = { date: date, name: name, summary: summary, sources: sources };
    if (loss) x.loss = loss;
    if (confidence) x.confidence = confidence;
    return x;
  }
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

  // 常用來源 id
  var POE19 = 'poe-2019-691';
  var FASTCASH = 'other-cisa-aa20-239a';
  var DOJ21 = 'doj-2021-02-17';
  var AA24 = 'other-cisa-aa24-207a';
  var K23 = 'other-ic3-csa-2023-06-01-kimsuky';
  var K24 = 'other-ic3-csa-2024-05-02-kimsuky';
  var TT = 'other-cisa-aa22-108a';
  var JOINT25 = 'other-mirage-2025-01-15-joint-statement';
  var DEF24 = 'other-joongang-2024-04-23-defense';
  var CERIUM = 'other-microsoft-2020-11-cerium';
  var CYBERLINK = 'other-microsoft-2023-11-cyberlink';
  var ELL23 = 'other-elliptic-2023-09-15-lazarus';

  /* =====================================================================
   * APT38 / Bluenoroff — 2014–2019 銀行 SWIFT 與 ATM 竊案
   * ===================================================================== */
  patch('apt38-bluenoroff', {
    incidents: [
      inc('2016-02',
        { zh: '孟加拉央行竊案', en: 'Bangladesh Bank heist' },
        { zh: '駭客以偽造的 SWIFT 轉帳指令竊走孟加拉央行約 8,100 萬美元，紐約聯邦準備銀行攔下了其餘總額近 10 億美元的轉帳企圖。執行的子群集為何，各來源說法不一。美國 CISA、FBI 等機關 2020 年的聯合警示將此案列為 BeagleBoyz（業界稱 APT38）的行動。美國 2021 年的起訴書將 2015–2019 年孟加拉等地的銀行竊案歸於偵察總局的駭客。2025 年多邊制裁監督報告則將此案記於 Temp.Hermit 名下。',
          en: 'Using forged SWIFT payment orders, hackers stole about US$81 million from Bangladesh Bank. The Federal Reserve Bank of New York stopped the rest of an attempted theft of nearly US$1 billion. Sources disagree on which sub-group carried it out. A 2020 joint advisory by CISA, the FBI and others lists it as an operation of the BeagleBoyz (industry: APT38). A 2021 US indictment attributes the 2015–2019 bank heists in Bangladesh and elsewhere to RGB hackers. The 2025 multilateral sanctions-monitoring report instead credits Temp.Hermit.' },
        [FASTCASH, DOJ21, 'msmt-2025-2'], 'disputed',
        { zh: '約 8,100 萬美元', en: 'about US$81 million' }),
      inc('2017-10',
        { zh: '台灣遠東國際商業銀行 SWIFT 竊案（未遂）', en: 'Far Eastern International Bank SWIFT theft attempt (Taiwan)' },
        { zh: '駭客企圖從遠東商銀轉走約 6,000 萬美元，銀行事後追回除約 50 萬美元以外的款項。聯合國安理會北韓制裁專家小組 2019 年報告將此案列入北韓對金融機構的網路攻擊，但未點名執行單位。美國的警示則將 SWIFT 銀行竊案歸於 APT38。',
          en: 'Hackers tried to move about US$60 million out of Far Eastern International Bank. The bank recovered all but about US$500,000. The UN Panel of Experts listed it in 2019 among DPRK cyberattacks on financial institutions without naming a unit, while US advisories assign SWIFT bank heists to APT38.' },
        [POE19, FASTCASH], 'reported',
        { zh: '企圖 6,000 萬美元，損失約 50 萬美元', en: 'US$60 million attempted; about US$500,000 lost' }),
      inc('2018-01',
        { zh: '墨西哥外貿銀行（Bancomext）竊案（未遂）', en: 'Bancomext theft attempt (Mexico)' },
        { zh: '聯合國專家小組 2019 年報告列出：駭客企圖從墨西哥國營的外貿銀行 Bancomext 竊取約 1.1 億美元。報告僅指出為北韓所為，未點名單位。',
          en: 'The UN Panel of Experts listed in 2019 an attempt to steal about US$110 million from Bancomext, the Mexican state export bank. The Panel attributes it to the DPRK without naming a unit.' },
        [POE19], 'reported',
        { zh: '企圖約 1.1 億美元', en: 'about US$110 million attempted' }),
      inc('2018-05',
        { zh: '智利銀行（Banco de Chile）竊案', en: 'Banco de Chile heist' },
        { zh: '駭客以惡意程式使銀行約 9,000 台電腦無法開機、分散員工注意，同時以 SWIFT 交易將約 1,000 萬美元轉往香港。聯合國專家小組 2019 年報告列為北韓所為。美國 2020 年 FASTCash 2.0 聯合警示也描述了這起「以清除型惡意程式掩護 SWIFT 詐騙」的智利銀行案。',
          en: 'Malware rendered about 9,000 bank computers unusable to distract staff while about US$10 million was sent, mainly to Hong Kong, through SWIFT transactions. The UN Panel of Experts listed it in 2019 as a DPRK attack, and the 2020 US FASTCash 2.0 advisory describes this Chilean bank case of wiper malware covering SWIFT fraud.' },
        [POE19, FASTCASH], 'reported',
        { zh: '約 1,000 萬美元', en: 'about US$10 million' }),
      inc('2018-08',
        { zh: '印度 Cosmos 銀行 ATM 盜領', en: 'Cosmos Bank ATM cash-out (India)' },
        { zh: '駭客在五小時內於 23 國同時從 ATM 盜領，另以三筆未授權的 SWIFT 交易將 1.39 億盧比匯至香港一家公司的帳戶。聯合國專家小組 2019 年報告列為北韓所為，並指出美國 2018 年的「FASTCash」警示涵蓋了這類攻擊。',
          en: 'Hackers made simultaneous ATM withdrawals in 23 countries within five hours and sent 139 million rupees to a Hong Kong company through three unauthorised SWIFT transfers. The UN Panel of Experts listed it in 2019 as a DPRK attack and noted that the 2018 US "FASTCash" alert covered such attacks.' },
        [POE19], 'reported',
        { zh: '約 1,300 萬美元', en: 'about US$13 million' })
    ],
    targets: [
      sec('銀行（SWIFT 跨行轉帳系統）', 'Banks (SWIFT interbank transfer systems)', [FASTCASH, 'mandiant-2018-apt38']),
      sec('ATM 與刷卡（POS）系統', 'ATM and point-of-sale systems', [FASTCASH]),
      sec('跨行支付處理商', 'Interbank payment processors', [FASTCASH]),
      sec('加密貨幣交易所', 'Cryptocurrency exchanges', [FASTCASH]),
      reg('孟加拉', 'Bangladesh', [FASTCASH]),
      reg('台灣', 'Taiwan', [FASTCASH, POE19]),
      reg('越南', 'Vietnam', [FASTCASH]),
      reg('印度', 'India', [FASTCASH, POE19]),
      reg('墨西哥', 'Mexico', [FASTCASH, POE19]),
      reg('智利', 'Chile', [FASTCASH, POE19]),
      reg('南韓', 'South Korea', [FASTCASH]),
      reg('馬爾他', 'Malta', [FASTCASH, POE19])
    ]
  });

  /* =====================================================================
   * TraderTraitor — 加密貨幣竊案主力
   * ===================================================================== */
  patch('tradertraitor', {
    incidents: [
      inc('2022-06',
        { zh: 'Harmony Horizon 跨鏈橋竊案', en: 'Harmony Horizon bridge theft' },
        { zh: '區塊鏈專案 Harmony 的 Horizon 跨鏈橋遭竊約 1 億美元的虛擬貨幣。FBI 2023-01-23 發布聲明，確認又稱 APT38 的北韓 Lazarus Group 須為此案負責。據 The Block 報導，FBI 並將此案與 FBI 及 CISA 稱為 TraderTraitor 的惡意程式行動相連。FBI 探員 2023-03 在 ChipMixer 案的宣誓書中亦指出，FBI 調查後認定此案為 Lazarus Group／APT38 所為。美國財政部 2023-11 制裁混幣器 Sinbad 時，亦將此案列為 Lazarus Group 的竊案之一。',
          en: 'About US$100 million in virtual currency was stolen from Harmony\'s Horizon bridge. In a statement on 23 January 2023 the FBI confirmed that North Korea\'s Lazarus Group, also known as APT38, was responsible. According to The Block, the FBI also linked the theft to the malware campaign the FBI and CISA call TraderTraitor. In a March 2023 affidavit in the ChipMixer case, an FBI agent also states that the FBI investigated the theft and determined that the Lazarus Group/APT38 was responsible. When it sanctioned the Sinbad mixer in November 2023, the US Treasury likewise listed it among the Lazarus Group\'s heists.' },
        ['other-fbi-2023-01-23-harmony', 'other-theblock-2023-01-23-harmony', { id: 'doj-2023-03-14-chipmixer-complaint', loc: 'affidavit ¶26(b)' }, 'ofac-2023-11-29-sinbad'], 'confirmed',
        { zh: '約 1 億美元', en: 'about US$100 million' }),
      inc('2023-06',
        { zh: 'JumpCloud 供應鏈入侵', en: 'JumpCloud supply-chain intrusion' },
        { zh: '駭客先以魚叉式網路釣魚入侵美國身分管理服務商 JumpCloud，再將惡意程式碼植入其指令派送功能，波及不到 5 個客戶、不到 10 台裝置。Mandiant 歸因於 UNC4899，評估這是偵察總局專攻加密貨幣的單位，可能即為 TraderTraitor。',
          en: 'Attackers spear-phished the US identity-management provider JumpCloud, then inserted malicious code into its command framework, reaching fewer than five customers and fewer than ten devices. Mandiant attributes it to UNC4899, which it assesses is a cryptocurrency-focused RGB element that probably corresponds to TraderTraitor.' },
        ['mandiant-2023-jumpcloud'], 'reported',
        { zh: '少於 5 個客戶受害', en: 'fewer than five customers affected' }),
      inc('2023-06',
        { zh: 'Atomic Wallet 錢包竊案', en: 'Atomic Wallet theft' },
        { zh: '約 5,500 個 Atomic Wallet 使用者錢包被盜，損失逾 1 億美元。區塊鏈分析公司 Elliptic 先歸因於 Lazarus。FBI 2023-08-22 的聲明指出，與 TraderTraitor 有關、又稱 Lazarus Group 與 APT38 的北韓行為者須為數起竊案負責，其中包括 2023-06-02 Atomic Wallet 的 1 億美元竊案。美國財政部 2023-11 制裁混幣器 Sinbad 時，在說明 Sinbad 為北韓網路行為者偏好的混幣服務的段落中指出，2023-06-03 自 Atomic Wallet 客戶竊取的約 1 億美元中，相當部分經 Sinbad 洗錢。',
          en: 'About 5,500 Atomic Wallet customer wallets were drained, with losses above US$100 million. The blockchain-analytics firm Elliptic first attributed it to Lazarus. In a statement on 22 August 2023 the FBI said North Korean actors associated with TraderTraitor, also known as Lazarus Group and APT38, were responsible for several thefts, including the US$100 million theft from Atomic Wallet on 2 June 2023. When it sanctioned the Sinbad mixer in November 2023, the US Treasury, in a passage describing Sinbad as a preferred mixer of DPRK cyber actors, said a significant portion of the US$100 million stolen from Atomic Wallet customers on 3 June 2023 was laundered through Sinbad.' },
        ['other-fbi-2023-08-22-tradertraitor-funds', ELL23, 'other-techcrunch-2023-08-23-fbi', 'ofac-2023-11-29-sinbad'], 'confirmed',
        { zh: '逾 1 億美元', en: 'over US$100 million' }),
      inc('2023-07',
        { zh: 'CoinsPaid 支付平台竊案', en: 'CoinsPaid theft' },
        { zh: '加密貨幣支付商 CoinsPaid 被竊約 3,730 萬美元。該公司表示攻擊者以 LinkedIn 假工作機會誘騙員工下載惡意程式。FBI 2023-08-22 的聲明將此案列為與 TraderTraitor 有關、又稱 Lazarus Group 與 APT38 的北韓行為者所犯的竊案之一，金額記為 3,700 萬美元。FBI 的聲明將事發日期記為 2023-06-22。',
          en: 'The crypto payment processor CoinsPaid lost about US$37.3 million. The firm said attackers used fake LinkedIn job offers to get staff to download malware. In a statement on 22 August 2023 the FBI listed it, at US$37 million, among the thefts carried out by North Korean actors associated with TraderTraitor, also known as Lazarus Group and APT38. The FBI statement dates the theft to 22 June 2023.' },
        ['other-fbi-2023-08-22-tradertraitor-funds', ELL23, 'other-techcrunch-2023-08-23-fbi'], 'confirmed',
        { zh: '約 3,730 萬美元', en: 'about US$37.3 million' }),
      inc('2023-07',
        { zh: 'Alphapo 支付平台竊案', en: 'Alphapo theft' },
        { zh: '加密貨幣支付商 Alphapo 與 CoinsPaid 同日被竊，損失約 6,000 萬美元。FBI 2023-08-22 的聲明將此案列為與 TraderTraitor 有關、又稱 Lazarus Group 與 APT38 的北韓行為者所犯的竊案之一。FBI 的聲明將事發日期記為 2023-06-22。',
          en: 'The crypto payment processor Alphapo was hit the same day as CoinsPaid, losing about US$60 million. In a statement on 22 August 2023 the FBI listed it among the thefts carried out by North Korean actors associated with TraderTraitor, also known as Lazarus Group and APT38. The FBI statement dates the theft to 22 June 2023.' },
        ['other-fbi-2023-08-22-tradertraitor-funds', ELL23, 'other-techcrunch-2023-08-23-fbi'], 'confirmed',
        { zh: '約 6,000 萬美元', en: 'about US$60 million' }),
      inc('2024-05',
        { zh: 'DMM Bitcoin 竊案', en: 'DMM Bitcoin theft' },
        { zh: '日本交易所 DMM Bitcoin 被竊約 482 億日圓的加密貨幣，約合 3.08 億美元。日本警察廳與 FBI、美國國防部網路犯罪中心（DC3）2024-12 聯合指認為北韓的 TraderTraitor 所為。DMM Bitcoin 其後結束營業。',
          en: 'About ¥48.2 billion, roughly US$308 million, in cryptocurrency was stolen from the Japanese exchange DMM Bitcoin. In December 2024 Japan\'s National Police Agency, the FBI and the US DoD Cyber Crime Center (DC3) jointly identified North Korea\'s TraderTraitor as the culprit. DMM Bitcoin later closed down.' },
        ['other-npa-jp-2024-12-24-tradertraitor', JOINT25], 'confirmed',
        { zh: '約 482 億日圓（約 3.08 億美元）', en: 'about ¥48.2 billion (about US$308 million)' }),
      inc('2025-02',
        { zh: 'Bybit 交易所竊案', en: 'Bybit theft' },
        { zh: '加密貨幣交易所 Bybit 在 2025-02-21 前後被竊約 15 億美元。FBI 2025-02-26 公開歸因於北韓的 TraderTraitor。',
          en: 'Around 21 February 2025 about US$1.5 billion was stolen from the cryptocurrency exchange Bybit. On 26 February 2025 the FBI publicly attributed it to North Korea\'s TraderTraitor.' },
        ['other-fbi-psa-2025-02-26'], 'confirmed',
        { zh: '約 15 億美元', en: 'about US$1.5 billion' })
    ],
    targets: [
      sec('加密貨幣交易所', 'Cryptocurrency exchanges', [TT, 'other-npa-jp-2024-12-24-tradertraitor', 'other-fbi-psa-2025-02-26']),
      sec('去中心化金融（DeFi）協定與跨鏈橋', 'DeFi protocols and cross-chain bridges', [TT, 'other-theblock-2023-01-23-harmony']),
      sec('邊玩邊賺區塊鏈遊戲', 'Play-to-earn blockchain games', [TT]),
      sec('加密貨幣交易公司與創投基金', 'Crypto trading firms and venture funds', [TT]),
      sec('加密貨幣錢包與支付服務', 'Crypto wallet and payment services', [ELL23]),
      sec('軟體與身分管理服務商（供應鏈）', 'Software and identity-management providers (supply chain)', ['mandiant-2023-jumpcloud', 'other-npa-jp-2024-12-24-tradertraitor']),
      reg('日本', 'Japan', ['other-npa-jp-2024-12-24-tradertraitor']),
      reg('美國', 'United States', ['mandiant-2023-jumpcloud'])
    ]
  });

  /* =====================================================================
   * Citrine Sleet（AppleJeus / UNC4736）
   * ===================================================================== */
  patch('citrine-sleet', {
    incidents: [
      inc('2023-03',
        { zh: '3CX 軟體供應鏈攻擊', en: '3CX software supply-chain compromise' },
        { zh: '網路電話軟體 3CX 的桌面版被植入木馬後散布給用戶。Mandiant 查出入口為 3CX 員工安裝了遭竄改的 Trading Technologies 交易軟體 X_TRADER，為首次觀察到「一起供應鏈攻擊引發另一起」。Mandiant 歸因於 UNC4736，並以中度信心認為該群集與 AppleJeus 行動有關。',
          en: 'A trojanised build of the 3CX desktop VoIP app was pushed to users. Mandiant traced the entry point to a tampered copy of Trading Technologies\' X_TRADER trading software installed at 3CX. It was the first software supply-chain attack seen to lead to another. Mandiant attributes it to UNC4736 and links that cluster to the AppleJeus operation with moderate confidence.' },
        ['mandiant-2023-3cx'], 'reported'),
      inc('2024-08',
        { zh: 'Chromium 零時差漏洞攻擊（CVE-2024-7971）', en: 'Chromium zero-day exploitation (CVE-2024-7971)' },
        { zh: 'Microsoft 2024-08-19 發現 Citrine Sleet 利用 Chromium V8 引擎的零時差漏洞 CVE-2024-7971，再搭配 Windows 核心漏洞跳出沙箱。攻擊主要鎖定加密貨幣業者與管理加密資產的個人。Microsoft 對歸因於 Citrine Sleet 為中度信心、對北韓所為為高度信心。',
          en: 'On 19 August 2024 Microsoft found Citrine Sleet exploiting CVE-2024-7971, a zero-day in Chromium\'s V8 engine, chained with a Windows kernel flaw to escape the sandbox. The attacks chiefly targeted the cryptocurrency sector and people managing crypto assets. Microsoft has medium confidence it was Citrine Sleet and high confidence it was a North Korean actor.' },
        ['other-microsoft-2024-citrine'], 'reported'),
      inc('2024-10',
        { zh: 'Radiant Capital 竊案', en: 'Radiant Capital theft' },
        { zh: '攻擊者在 Telegram 上假扮前合作承包商，傳給開發人員一個夾帶後門的 PDF 壓縮檔。受感染的電腦在多重簽章流程中簽下詐騙交易，借貸平台 Radiant Capital 因此在 2024-10-16 損失約 5,000 萬美元。Mandiant 以高度信心歸因於 UNC4736（Citrine Sleet）。在 2025-01-14 美日韓的聯合聲明中，南韓與美國依業界的詳細分析，正式將此案歸於北韓，但未點名執行的群集。',
          en: 'Posing on Telegram as a former contractor, attackers sent a developer a zipped PDF carrying a backdoor. Infected machines then signed fraudulent transactions during a multi-signature process, and on 16 October 2024 the lending platform Radiant Capital lost about US$50 million. Mandiant attributes it with high confidence to UNC4736 (Citrine Sleet). In the joint US–Japan–ROK statement of 14 January 2025, South Korea and the US, citing detailed industry analysis, formally attributed it to the DPRK without naming the group responsible.' },
        ['other-securityweek-2024-12-10-radiant', 'other-mofa-kr-2025-01-14-crypto-joint-statement', JOINT25], 'confirmed',
        { zh: '約 5,000 萬美元', en: 'about US$50 million' })
    ],
    targets: [
      sec('加密貨幣業', 'Cryptocurrency sector', ['other-microsoft-2024-citrine', 'mandiant-2023-3cx']),
      sec('金融機構', 'Financial institutions', ['other-microsoft-2024-citrine']),
      sec('金融科技與交易軟體業者', 'Fintech and trading-software firms', ['mandiant-2023-3cx']),
      sec('去中心化金融（DeFi）平台', 'DeFi platforms', ['other-securityweek-2024-12-10-radiant'])
    ]
  });

  /* =====================================================================
   * CryptoCore（Sapphire Sleet / BlueNoroff SnatchCrypto）
   * ===================================================================== */
  patch('cryptocore', {
    incidents: [
      inc('2022-01',
        { zh: 'SnatchCrypto 行動', en: 'SnatchCrypto campaign' },
        { zh: 'Kaspersky 2022-01 揭露 BlueNoroff 的 SnatchCrypto 行動。攻擊者先研究加密貨幣新創公司的人際關係，再假冒同事或創投寄出誘餌。最後竄改受害者瀏覽器裡的 MetaMask 擴充套件，在轉帳時暗中更換收款人與金額，即使使用硬體錢包也無法防範。',
          en: 'In January 2022 Kaspersky exposed BlueNoroff\'s SnatchCrypto campaign. The group mapped relationships inside crypto start-ups and sent lures posing as colleagues or venture capitalists. It then tampered with victims\' MetaMask browser extension to swap the recipient and amount during transfers, even when a hardware wallet was used.' },
        ['other-kaspersky-2022-snatchcrypto'], 'reported'),
      inc('2024',
        { zh: '半年內竊取逾 1,000 萬美元', en: 'Over US$10 million stolen in six months' },
        { zh: 'Microsoft 2024-11 指出 Sapphire Sleet 在六個月內從多家公司竊取逾 1,000 萬美元的加密貨幣，手法為假扮創投邀約假會議，或在 LinkedIn 假扮招募人員送出夾帶惡意程式的技能測驗。',
          en: 'In November 2024 Microsoft said Sapphire Sleet stole more than US$10 million in cryptocurrency from several companies over six months, posing as venture capitalists offering fake meetings or as LinkedIn recruiters handing out malware-laced skills tests.' },
        ['other-microsoft-2024-11-cyberwarcon'], 'reported',
        { zh: '逾 1,000 萬美元', en: 'over US$10 million' })
    ],
    targets: [
      sec('加密貨幣新創公司', 'Cryptocurrency start-ups', ['other-kaspersky-2022-snatchcrypto']),
      sec('區塊鏈、DeFi 與金融科技業', 'Blockchain, DeFi and fintech firms', ['other-kaspersky-2022-snatchcrypto']),
      sec('創投公司（被冒名）', 'Venture-capital firms (impersonated)', ['other-kaspersky-2022-snatchcrypto', 'other-microsoft-2024-11-cyberwarcon']),
      sec('持有加密貨幣的個人', 'Individual cryptocurrency holders', ['other-microsoft-2024-11-cyberwarcon']),
      reg('俄羅斯', 'Russia', ['other-kaspersky-2022-snatchcrypto']),
      reg('波蘭', 'Poland', ['other-kaspersky-2022-snatchcrypto']),
      reg('斯洛維尼亞', 'Slovenia', ['other-kaspersky-2022-snatchcrypto']),
      reg('烏克蘭', 'Ukraine', ['other-kaspersky-2022-snatchcrypto']),
      reg('美國', 'United States', ['other-kaspersky-2022-snatchcrypto']),
      reg('中國', 'China', ['other-kaspersky-2022-snatchcrypto']),
      reg('印度', 'India', ['other-kaspersky-2022-snatchcrypto']),
      reg('新加坡', 'Singapore', ['other-kaspersky-2022-snatchcrypto'])
    ]
  });

  /* =====================================================================
   * Lazarus（業界總稱）— 來源只點名「Lazarus」或只說「北韓」的事件
   * ===================================================================== */
  patch('lazarus', {
    incidents: [
      inc('2009-07',
        { zh: '7.7 DDoS 攻擊', en: 'July 2009 DDoS attacks' },
        { zh: '分散式阻斷服務（DDoS）攻擊癱瘓南韓與美國 26 個網站，包括兩國總統府網站。南韓國家情報院院長 2009-10 向國會表示，攻擊流量追溯至北韓郵電省向中國租用的 IP 位址。來源未點名駭客單位，業界慣例將這波早期攻擊歸於 Lazarus 總稱之下。',
          en: 'Distributed denial-of-service (DDoS) attacks hit 26 websites in South Korea and the United States, including both presidential offices. In October 2009 the head of South Korea\'s NIS told lawmakers the traffic was traced to an IP address North Korea\'s Ministry of Post and Telecommunications rented from China. No hacking unit was named, and industry practice files these early attacks under the Lazarus umbrella.' },
        ['other-koreatimes-2009-10-30-ddos'], 'reported',
        { zh: '26 個網站', en: '26 websites' }),
      inc('2011-03',
        { zh: '「十日之雨」DDoS 攻擊', en: '"Ten Days of Rain" DDoS attacks' },
        { zh: '2011-03-04 起，南韓銀行、軍方、政府網站及駐韓美軍網站遭 DDoS 攻擊。殭屍電腦設定僅攻擊十天，之後刪改檔案使電腦無法開機。McAfee 認為有 95% 可能與 2009 年 7 月攻擊出自同一批人，並稱這可能是北韓或其同情者的測試。首爾指責平壤，北韓否認。',
          en: 'From 4 March 2011 South Korean banking, military and government websites and sites of US forces in Korea were hit by DDoS. The bots were set to attack for ten days, then wipe files so the machines could not boot. McAfee judged it 95 per cent likely the same actors were behind the July 2009 attacks and called it a possible test by North Korea or its sympathisers. Seoul blamed Pyongyang, which denied it.' },
        ['other-physorg-2011-07-05-mcafee'], 'reported'),
      inc('2011-04',
        { zh: '農協銀行（Nonghyup）系統癱瘓', en: 'Nonghyup bank network breakdown' },
        { zh: '2011-04-12 的攻擊使南韓農協銀行的系統癱瘓數週。首爾中央地檢署 2011-05 表示北韓涉案：外包維護商員工的筆電 2010-09 下載偽裝更新檔後被控制，駭客監看約七個月後發動攻擊。來源未點名單位。',
          en: 'An attack on 12 April 2011 paralysed Nonghyup bank\'s systems for weeks. In May 2011 Seoul prosecutors said North Korea was involved: a maintenance contractor\'s laptop had been hijacked in September 2010 through a disguised update file, and the hackers watched the system for about seven months before striking. No unit was named.' },
        ['other-koreatimes-2011-05-03-nonghyup'], 'reported'),
      inc('2014-11',
        { zh: 'Sony Pictures 破壞性攻擊', en: 'Sony Pictures destructive attack' },
        { zh: '為報復電影《名嘴出任務》（The Interview），駭客對 Sony Pictures Entertainment 發動破壞性網路攻擊，同年 12 月也鎖定預定上映該片的 AMC 戲院。FBI 2014 年 12 月認定北韓政府應負責。美國 2021 年起訴三名偵察總局駭客時，將此案列為其共謀行動之一，並稱這批人為 Lazarus Group。2025 年的多邊制裁監督報告則將此案記於 Temp.Hermit 名下。',
          en: 'In retaliation for the film The Interview, hackers launched a destructive cyberattack on Sony Pictures Entertainment and, in December, targeted the AMC Theatres chain that planned to screen it. The FBI held the North Korean government responsible in December 2014. The 2021 US indictment of three RGB hackers lists it among their conspiracy\'s acts and identifies them with the Lazarus Group. The 2025 multilateral sanctions-monitoring report instead credits it to Temp.Hermit.' },
        [DOJ21, 'doj-fbi-2014-12-19-sony', 'msmt-2025-2'], 'confirmed'),
      inc('2017-05',
        { zh: 'WannaCry 勒索軟體', en: 'WannaCry ransomware' },
        { zh: 'WannaCry 在約 150 國感染約 30 萬台電腦，英國有 48 個國民保健署（NHS）信託機構受害。英國國家網路安全中心評估「極可能」是北韓的 Lazarus Group 所為，英美 2017-12 先後公開歸因。美國 2021 年的起訴書也指控偵察總局駭客製作 WannaCry 2.0。',
          en: 'WannaCry hit about 300,000 computers in some 150 countries, including 48 NHS trusts in the UK. The UK\'s National Cyber Security Centre judged it "highly likely" that North Korea\'s Lazarus Group was responsible, and the UK and US attributed it publicly in December 2017. The 2021 US indictment also charges RGB hackers with creating WannaCry 2.0.' },
        ['other-ukfco-2017-12-19-wannacry', DOJ21], 'confirmed',
        { zh: '約 150 國、30 萬台電腦', en: 'about 300,000 computers in 150 countries' }),
      inc('2019-09',
        { zh: 'In(ter)ception 行動（假求職誘餌）', en: 'Operation In(ter)ception (fake job lures)' },
        { zh: '2019-09 至 12 月，攻擊者在 LinkedIn 冒充美國軍工大廠的人資，以職缺與薪資文件為餌，入侵歐洲航太與軍事公司，並試圖以假發票向另一家公司的客戶詐財。ESET 指出有數項跡象顯示可能與 Lazarus 有關，但未確認。',
          en: 'From September to December 2019, attackers posing on LinkedIn as HR staff of major US defence firms used job offers and salary documents to break into European aerospace and military companies, and tried to extract money from another company\'s customer with a fake invoice. ESET saw several hints of a possible Lazarus link but did not confirm it.' },
        ['other-eset-2020-06-17-interception'], 'reported'),
      inc('2020',
        { zh: 'KuCoin 交易所竊案', en: 'KuCoin exchange theft' },
        { zh: '駭客取得 KuCoin 熱錢包私鑰，竊走約 2.75 億美元的加密貨幣，是 2020 年最大的交易所竊案。區塊鏈分析公司 Chainalysis 依洗錢手法及未公開的證據歸因於 Lazarus Group。',
          en: 'Hackers obtained the private keys of KuCoin\'s hot wallets and stole about US$275 million in cryptocurrency, the largest exchange theft of 2020. The blockchain-analytics firm Chainalysis attributed it to the Lazarus Group from its laundering pattern and other undisclosed evidence.' },
        ['other-chainalysis-2021-02-09-kucoin'], 'reported',
        { zh: '約 2.75 億美元', en: 'about US$275 million' }),
      inc('2021-01',
        { zh: '南韓法院電腦網路資料外洩', en: 'South Korean court network data theft' },
        { zh: '2021-01 至 2023-02，南韓法院電腦網路被竊走 1,014 GB 資料，含大量個人資料，已確認的僅約 4.7 GB。警方、檢方與國家情報院 2024-05 依惡意程式、租用伺服器的加密貨幣付款紀錄與 IP 位址認定為北韓所為，並推定為 Lazarus。',
          en: 'Between January 2021 and February 2023, 1,014 GB of data, much of it personal information, was taken from South Korea\'s court computer network. Only about 4.7 GB has been identified. In May 2024 police, prosecutors and the NIS concluded from the malware, crypto payments for leased servers and IP addresses that North Korea was behind it, presuming the Lazarus group.' },
        ['other-koreatimes-2024-05-11-court'], 'reported',
        { zh: '1,014 GB 資料', en: '1,014 GB of data' }),
      inc('2022',
        { zh: '西班牙航太公司遭「夢幻工作」誘餌入侵', en: 'Dream Job intrusion at a Spanish aerospace firm' },
        { zh: '攻擊者在 LinkedIn 冒充 Meta 的招募人員，要求西班牙一家航太公司的員工執行兩個「程式測驗」，實為植入新後門 LightlessCan 的木馬。ESET 以高度信心歸因於 Lazarus 的「夢幻工作（Dream Job）」系列行動。',
          en: 'Posing on LinkedIn as a Meta recruiter, the attackers asked employees of a Spanish aerospace company to run two "coding challenges" that were really trojans installing a new backdoor, LightlessCan. ESET attributes it with high confidence to Lazarus\'s Operation Dream Job.' },
        ['other-eset-2023-lightlesscan'], 'reported'),
      inc('2022-03',
        { zh: 'Ronin 跨鏈橋（Axie Infinity）竊案', en: 'Ronin bridge (Axie Infinity) theft' },
        { zh: '遊戲 Axie Infinity 使用的 Ronin 跨鏈橋在 2022-03-23 被竊 173,600 枚以太幣與 2,550 萬 USDC，約 6.25 億美元。FBI 2022-04 表示為北韓的 Lazarus Group 所為。美國財政部 2022-05 制裁混幣器 Blender 時重申，其已於 2022-04-14 認定北韓的 Lazarus Group 為此案的行為者，並稱竊得金額近 6.2 億美元。FBI 探員 2023-03 在 ChipMixer 案的宣誓書中亦指出，FBI 調查後認定此案為 Lazarus Group／APT38 所為。',
          en: 'On 23 March 2022 the Ronin bridge used by the game Axie Infinity lost 173,600 ether and 25.5 million USDC, about US$625 million. In April 2022 the FBI said North Korea\'s Lazarus Group was responsible. When it sanctioned the Blender mixer in May 2022, the US Treasury restated that on 14 April 2022 it had identified North Korea\'s Lazarus Group as the perpetrator, and put the theft at almost US$620 million. In a March 2023 affidavit in the ChipMixer case, an FBI agent also states that the FBI investigated the theft and determined that the Lazarus Group/APT38 was responsible.' },
        ['other-techradar-2022-04-15-ronin', 'ofac-2022-05-06-blender', { id: 'doj-2023-03-14-chipmixer-complaint', loc: 'affidavit ¶26(b)' }], 'confirmed',
        { zh: '約 6.25 億美元', en: 'about US$625 million' }),
      inc('2022-11',
        { zh: '南韓國防企業入侵（Lazarus）', en: 'South Korean defence-firm breaches (Lazarus)' },
        { zh: '南韓警察廳與國家情報院 2024-04 公布：北韓三個駭客群在約 18 個月內入侵 10 家南韓國防企業並竊取技術資料。其中 Lazarus 自 2022-11 起在一家公司的對外網路植入惡意程式，趁網路測試時防火牆暫時關閉，擴散至內部網路。',
          en: 'In April 2024 South Korean police and the NIS said three North Korean hacking groups had breached ten South Korean defence companies over about 18 months and stolen technical data. Lazarus planted malware on one company\'s external network from November 2022, and it spread to the internal network when a firewall was briefly switched off for a network test.' },
        [DEF24], 'reported',
        { zh: '10 家國防企業（三個群集合計）', en: 'ten defence companies (all three groups)' }),
      inc('2023-09',
        { zh: 'Stake.com 竊案', en: 'Stake.com theft' },
        { zh: '線上博弈平台 Stake.com 在 2023-09-04 前後被竊約 4,100 萬美元的虛擬貨幣。FBI 2023-09-06 發布聲明，將此案歸於由北韓網路行為者組成、又稱 APT38 的 Lazarus Group。',
          en: 'The online gambling platform Stake.com lost about US$41 million in virtual currency on or about 4 September 2023. In a statement on 6 September 2023 the FBI attributed the theft to the Lazarus Group, also known as APT38, which it describes as made up of North Korean cyber actors.' },
        ['other-fbi-2023-09-06-stake', ELL23], 'confirmed',
        { zh: '約 4,100 萬美元', en: 'about US$41 million' }),
      inc('2023-09',
        { zh: 'CoinEx 交易所竊案', en: 'CoinEx exchange theft' },
        { zh: 'CoinEx 在 2023-09-12 被竊約 5,400 萬美元。Elliptic 發現部分贓款流向先前為 Stake.com 竊案洗錢的地址，在無其他嫌疑者的情況下研判為 Lazarus。官方未公開歸因。',
          en: 'CoinEx lost about US$54 million on 12 September 2023. Elliptic found some funds went to an address previously used to launder the Stake.com proceeds and, absent any other suspect, assessed Lazarus was behind it. There is no public official attribution.' },
        [ELL23], 'reported',
        { zh: '約 5,400 萬美元', en: 'about US$54 million' }),
      inc('2023-11',
        { zh: 'HTX 交易所與 HECO 跨鏈橋竊案', en: 'HTX and HECO Bridge theft' },
        { zh: '交易所 HTX 與其 HECO 跨鏈橋共損失約 1.125 億美元。Elliptic 等依攻擊特徵與其後的資金流向歸因於 Lazarus。2024-03 起逾 1 億美元贓款經 Tornado Cash 混幣洗錢。',
          en: 'The exchange HTX and its HECO Bridge lost about US$112.5 million. Elliptic and others attributed it to Lazarus from the attack\'s features and later fund flows. From March 2024 more than US$100 million was laundered through the Tornado Cash mixer.' },
        ['other-elliptic-2024-03-14-tornado'], 'reported',
        { zh: '約 1.125 億美元', en: 'about US$112.5 million' }),
      inc('2024-07',
        { zh: 'WazirX 交易所竊案', en: 'WazirX exchange theft' },
        { zh: '印度交易所 WazirX 被竊約 2.35 億美元。在 2025-01-14 美日韓的聯合聲明中，南韓與美國依業界的詳細分析，正式將此案歸於北韓。同一份聲明點名 Lazarus Group 等北韓駭客群，但未說明此案由何群集執行。',
          en: 'About US$235 million was stolen from the Indian exchange WazirX. In the joint US–Japan–ROK statement of 14 January 2025, South Korea and the US, citing detailed industry analysis, formally attributed it to the DPRK. The same statement names the Lazarus Group among DPRK hacking groups but does not say which group carried out this theft.' },
        ['other-mofa-kr-2025-01-14-crypto-joint-statement', JOINT25], 'confirmed',
        { zh: '約 2.35 億美元', en: 'about US$235 million' }),
      inc('2025-11',
        { zh: 'Upbit 交易所 Solana 熱錢包竊案', en: 'Upbit Solana hot-wallet theft' },
        { zh: '南韓最大交易所 Upbit 在 2025-11-27 被竊約 445 億韓元，約合 3,000 萬美元，以 Solana 鏈上的代幣為主。韓聯社引述不具名的政府與業界人士指出，當局因手法與 2019 年同日的 Upbit 竊案相似而懷疑是 Lazarus。截至報導時尚未正式歸因。',
          en: 'On 27 November 2025 South Korea\'s largest exchange, Upbit, lost about 44.5 billion won, roughly US$30 million, mostly Solana-based tokens. Yonhap, citing unnamed government and industry sources, reported that authorities suspect Lazarus because the methods resemble the Upbit theft on the same date in 2019. There was no formal attribution at the time of reporting.' },
        ['other-theblock-2025-11-27-upbit'], 'reported',
        { zh: '約 445 億韓元（約 3,000 萬美元）', en: 'about 44.5 billion won (about US$30 million)' })
    ],
    targets: [
      sec('銀行', 'Banks', [DOJ21]),
      sec('加密貨幣交易所與平台', 'Cryptocurrency exchanges and platforms', [DOJ21, ELL23]),
      sec('國防承包商', 'Defence contractors', [DOJ21, DEF24]),
      sec('航太業', 'Aerospace', [DOJ21, 'other-eset-2023-lightlesscan', 'other-eset-2020-06-17-interception']),
      sec('能源與科技公司', 'Energy and technology companies', [DOJ21]),
      sec('影視娛樂業', 'Film and entertainment', [DOJ21]),
      sec('政府與司法機關', 'Government and judiciary', [DOJ21, 'other-koreatimes-2024-05-11-court']),
      sec('醫療院所（WannaCry 波及）', 'Healthcare (hit by WannaCry)', ['other-ukfco-2017-12-19-wannacry']),
      reg('美國', 'United States', [DOJ21]),
      reg('南韓', 'South Korea', ['other-koreatimes-2024-05-11-court', DEF24, 'other-koreatimes-2009-10-30-ddos']),
      reg('英國', 'United Kingdom', ['other-ukfco-2017-12-19-wannacry']),
      reg('歐洲', 'Europe', ['other-eset-2020-06-17-interception']),
      reg('孟加拉', 'Bangladesh', [DOJ21]),
      reg('越南', 'Vietnam', [DOJ21]),
      reg('台灣', 'Taiwan', [DOJ21]),
      reg('墨西哥', 'Mexico', [DOJ21])
    ]
  });

  /* =====================================================================
   * Temp.Hermit（Diamond Sleet / ZINC）
   * ===================================================================== */
  patch('temp-hermit', {
    incidents: [
      inc('2020',
        { zh: '鎖定新冠疫苗研發公司（ZINC）', en: 'Targeting COVID-19 vaccine developers (ZINC)' },
        { zh: 'Microsoft 2020-11 揭露，北韓的 ZINC（即 Diamond Sleet）以假職缺說明假扮招募人員，騙取新冠疫苗與治療研發人員的帳密。同期被鎖定的七家公司分布在加拿大、法國、印度、南韓與美國，參與攻擊的還有北韓的 Cerium 與俄羅斯的 Strontium。',
          en: 'In November 2020 Microsoft disclosed that North Korea\'s ZINC (Diamond Sleet) posed as recruiters with fake job descriptions to steal credentials from people working on COVID-19 vaccines and treatments. The seven companies targeted at the time were in Canada, France, India, South Korea and the US, and North Korea\'s Cerium and Russia\'s Strontium were also involved.' },
        [CERIUM], 'reported'),
      inc('2023-10',
        { zh: 'CyberLink 安裝程式供應鏈攻擊', en: 'CyberLink installer supply-chain compromise' },
        { zh: 'Microsoft 2023-10 發現台灣軟體公司訊連科技（CyberLink）的合法安裝程式被加入惡意程式碼。此安裝程式以該公司的有效憑證簽章，並存放於其更新伺服器，波及日本、台灣、加拿大與美國逾 100 台裝置。Microsoft 以高度信心歸因於 Diamond Sleet（即 Temp.Hermit）。',
          en: 'In October 2023 Microsoft found that a legitimate installer from the Taiwanese software firm CyberLink had been modified with malicious code. Signed with a valid CyberLink certificate and hosted on its update servers, it reached more than 100 devices in Japan, Taiwan, Canada and the US. Microsoft attributes it with high confidence to Diamond Sleet (Temp.Hermit).' },
        [CYBERLINK], 'reported',
        { zh: '逾 100 台裝置', en: 'over 100 devices' })
    ],
    targets: [
      sec('媒體', 'Media', [CYBERLINK]),
      sec('國防工業', 'Defence industry', [CYBERLINK]),
      sec('資訊科技業', 'Information technology', [CYBERLINK]),
      sec('製藥與疫苗研發', 'Pharmaceutical and vaccine research', [CERIUM]),
      reg('日本', 'Japan', [CYBERLINK]),
      reg('台灣', 'Taiwan', [CYBERLINK]),
      reg('加拿大', 'Canada', [CYBERLINK]),
      reg('美國', 'United States', [CYBERLINK])
    ]
  });

  /* =====================================================================
   * Kimsuky
   * ===================================================================== */
  patch('kimsuky', {
    incidents: [
      inc('2014-12',
        { zh: '韓國水力原子力（KHNP）資料外洩', en: 'Korea Hydro & Nuclear Power data leak' },
        { zh: '2014-12，自稱反核人士的駭客分批公開南韓核電營運商 KHNP 的資料，包括反應爐藍圖，並要求關閉核電廠、勒索金錢。檢方 2015-03 的期中調查指出，惡意程式在組成與運作上與北韓駭客使用的「kimsuky」相同，部分 IP 位於北韓。外洩的 94 項資料多為訓練教材，不影響安全。',
          en: 'In December 2014 a hacker posing as an anti-nuclear activist leaked files from the South Korean nuclear operator KHNP, including reactor blueprints, demanding plant shutdowns and later money. In March 2015 prosecutors\' interim findings said the malware was the same in composition and working as the "kimsuky" code used by North Korean hackers, and that several IP addresses were in North Korea. The 94 leaked items were mostly training material and did not affect safety.' },
        ['other-koreatimes-2015-03-17-khnp', 'other-powermag-2015-03-18-khnp'], 'reported',
        { zh: '94 項內部資料', en: '94 internal documents' }),
      inc('2023-06',
        { zh: '冒充記者與學者滲透智庫', en: 'Impersonating journalists and academics to target think tanks' },
        { zh: '美國 FBI、國務院、NSA 與南韓國家情報院、警察廳、外交部 2023-06 發布聯合警示。警示指出 Kimsuky 冒充真實記者、學者或與北韓政策圈有關的人，以魚叉式網路釣魚入侵智庫、學術機構與新聞媒體人員的信箱，竊取地緣政治與外交政策情報。',
          en: 'A June 2023 joint advisory by the FBI, State Department and NSA with South Korea\'s NIS, National Police Agency and Foreign Ministry warned that Kimsuky poses as real journalists, academics or people linked to North Korea policy circles. It spear-phishes staff at think tanks, universities and news media to steal geopolitical and foreign-policy intelligence.' },
        [K23], 'confirmed'),
      inc('2024-05',
        { zh: '利用 DMARC 設定漏洞偽造寄件人', en: 'Exploiting weak DMARC policies to spoof senders' },
        { zh: 'FBI、國務院與 NSA 2024-05 警示，Kimsuky 利用組織郵件網域 DMARC 設定不當，讓偽造成記者、學者或東亞專家的釣魚信看似來自正牌網域。目的是蒐集外交政策與地緣政治情報。',
          en: 'In May 2024 the FBI, State Department and NSA warned that Kimsuky abuses poorly configured DMARC email policies so that phishing mails posing as journalists, academics or East Asia experts appear to come from legitimate domains, to gather foreign-policy and geopolitical intelligence.' },
        [K24], 'confirmed'),
      inc('2024-04',
        { zh: '南韓國防企業入侵（Kimsuky）', en: 'South Korean defence-firm breaches (Kimsuky)' },
        { zh: '南韓警察廳與國家情報院 2024-04 公布，約 18 個月內入侵 10 家南韓國防企業的主要是 Lazarus、Andariel 與 Kimsuky 三個北韓駭客群。報導未細述 Kimsuky 個別的手法。',
          en: 'In April 2024 South Korean police and the NIS said the breaches of ten South Korean defence companies over about 18 months were mostly the work of three North Korean groups: Lazarus, Andariel and Kimsuky. Reporting gave no detail of Kimsuky\'s own part.' },
        [DEF24], 'reported')
    ],
    targets: [
      sec('政府機關', 'Government agencies', ['other-mitre-g0094']),
      sec('智庫與研究機構', 'Think tanks and research centres', [K23, 'other-mitre-g0094']),
      sec('大學與學術機構', 'Universities and academia', [K23, K24]),
      sec('新聞媒體', 'News media', [K23]),
      sec('核能業', 'Nuclear energy', ['other-koreatimes-2015-03-17-khnp']),
      sec('國防工業', 'Defence industry', [DEF24]),
      sec('製造業與商業服務', 'Manufacturing and business services', ['other-mitre-g0094']),
      reg('南韓', 'South Korea', ['other-mitre-g0094', K23]),
      reg('美國', 'United States', ['other-mitre-g0094', K23]),
      reg('日本', 'Japan', ['other-mitre-g0094']),
      reg('俄羅斯', 'Russia', ['other-mitre-g0094']),
      reg('歐洲', 'Europe', ['other-mitre-g0094'])
    ]
  });

  /* =====================================================================
   * TA408（Cerium / Ruby Sleet）
   * ===================================================================== */
  patch('ta408', {
    incidents: [
      inc('2020',
        { zh: '假冒世界衛生組織鎖定疫苗研發公司（Cerium）', en: 'Posing as WHO to target vaccine developers (Cerium)' },
        { zh: 'Microsoft 2020-11 揭露，北韓的 Cerium 以新冠疫情為主題、假冒世界衛生組織人員寄出魚叉式網路釣魚信，鎖定新冠疫苗與治療研發公司。',
          en: 'In November 2020 Microsoft disclosed that North Korea\'s Cerium sent COVID-themed spear-phishing emails posing as World Health Organization staff to companies researching COVID-19 vaccines and treatments.' },
        [CERIUM], 'reported'),
      inc('2023-12',
        { zh: '南韓營造公司軟體供應鏈攻擊', en: 'Supply-chain attack via a South Korean construction company' },
        { zh: 'Microsoft 2024-11 指出，Ruby Sleet 在 2023-12 入侵一家南韓營造公司，將其網站使用的 VeraPort 軟體替換為會連回 Ruby Sleet 伺服器的版本。Ruby Sleet 也以遭竊的合法憑證簽署惡意程式，並成功入侵航太與國防相關組織。',
          en: 'In November 2024 Microsoft said Ruby Sleet compromised a South Korean construction company in December 2023 and replaced the VeraPort software it used with a version that called back to Ruby Sleet servers. The group also signs malware with stolen legitimate certificates and has successfully breached aerospace and defence organisations.' },
        ['other-microsoft-2024-11-cyberwarcon'], 'reported')
    ],
    targets: [
      sec('航太業', 'Aerospace', ['other-microsoft-2024-11-cyberwarcon']),
      sec('國防工業', 'Defence industry', ['other-microsoft-2024-11-cyberwarcon']),
      sec('衛星與武器系統相關單位', 'Satellite and weapons-systems organisations', ['other-microsoft-2024-11-cyberwarcon']),
      sec('營造業（供應鏈跳板）', 'Construction (supply-chain stepping stone)', ['other-microsoft-2024-11-cyberwarcon']),
      sec('製藥與疫苗研發', 'Pharmaceutical and vaccine research', [CERIUM]),
      reg('南韓', 'South Korea', ['other-microsoft-2024-11-cyberwarcon'])
    ]
  });

  /* =====================================================================
   * Konni（TA406 / Opal Sleet）
   * ===================================================================== */
  patch('konni', {
    incidents: [
      inc('2018-01',
        { zh: 'NOKKI 惡意程式行動', en: 'NOKKI malware campaign' },
        { zh: 'Palo Alto Networks Unit 42 觀察到 2018-01 至 07 月的一波攻擊，誘餌文件以柬埔寨文或俄文談政治議題，其中一份與烏茲別克有關。攻擊植入新家族 NOKKI，與 KONNI 的程式碼和基礎設施重疊，Unit 42 評估極可能為同一批操作者。',
          en: 'Palo Alto Networks Unit 42 tracked attacks from January to July 2018 using Cambodian- or Russian-language decoys on political topics, one of them about Uzbekistan. They dropped NOKKI, a new family sharing code and infrastructure with KONNI and very likely run by the same operators.' },
        ['other-unit42-2018-nokki'], 'reported'),
      inc('2024-02',
        { zh: '俄羅斯外交部軟體安裝檔遭植入後門', en: 'Backdoored Russian Foreign Ministry software installer' },
        { zh: '德國資安公司 DCSO 2024-02 發現，KONNI 惡意程式藏在名為「Statistika KZU」的安裝程式裡。這套軟體被包裝成俄羅斯外交部內部安全傳送文件的工具。',
          en: 'In February 2024 the German security firm DCSO found KONNI malware hidden in an installer for "Statistika KZU", software presented as an internal tool for the Russian Foreign Ministry to transmit documents securely.' },
        ['other-rfa-2024-02-22-konni'], 'reported')
    ],
    targets: [
      sec('政府與外交機關', 'Government and diplomatic bodies', ['other-rfa-2024-02-22-konni', 'other-proofpoint-2021-ta406']),
      sec('政治議題相關人士', 'People following political affairs', ['other-unit42-2018-nokki']),
      sec('研究、教育與媒體機構', 'Research, education and media organisations', ['other-proofpoint-2021-ta406']),
      sec('外交政策專家、記者與 NGO', 'Foreign-policy experts, journalists and NGOs', ['other-proofpoint-2021-ta406']),
      sec('加密貨幣（營利行動）', 'Cryptocurrency (profit-driven operations)', ['other-proofpoint-2021-ta406']),
      reg('俄羅斯', 'Russia', ['other-rfa-2024-02-22-konni', 'other-unit42-2018-nokki']),
      reg('歐亞地區', 'Eurasia', ['other-unit42-2018-nokki']),
      reg('東南亞（柬埔寨）', 'Southeast Asia (Cambodia)', ['other-unit42-2018-nokki'])
    ]
  });

  /* =====================================================================
   * Andariel（Onyx Sleet / APT45）
   * ===================================================================== */
  patch('andariel', {
    incidents: [
      inc('2017-05',
        { zh: '挾持南韓企業伺服器挖礦', en: 'Hijacking a South Korean company server to mine cryptocurrency' },
        { zh: '2017-05 至 09 月，駭客非法控制一家南韓公司的伺服器挖 Monero 幣，獲利 70 枚 Monero，約合 2.5 萬美元。聯合國專家小組 2019 年報告引述南韓金融安全院分析師的評估，歸因於 Andariel。',
          en: 'From May to September 2017 hackers seized a South Korean company\'s server to mine Monero, earning 70 Monero, about US$25,000. The UN Panel of Experts\' 2019 report cites an analyst at South Korea\'s Financial Security Institute attributing it to Andariel.' },
        [POE19], 'reported',
        { zh: '約 2.5 萬美元', en: 'about US$25,000' }),
      inc('2019-11',
        { zh: 'Upbit 以太幣竊案', en: 'Upbit Ethereum theft' },
        { zh: '2019-11，南韓交易所 Upbit 保管的 34.2 萬枚以太幣被竊，當時約值 580 億韓元。南韓警察廳國家搜查本部 2024-11-21 依北韓 IP、資金流向、北韓用語及與 FBI 合作取得的資料，認定是偵察總局轄下的 Lazarus 與 Andariel 所為。這是南韓首次確認交易所竊案出自北韓。2025-01-14 美日韓的聯合聲明亦將 Upbit 被竊的 5,000 萬美元列入三國政府 2024 年歸於北韓的竊案。',
          en: 'In November 2019, 342,000 ether held by the South Korean exchange Upbit, then worth about 58 billion won, was stolen. On 21 November 2024 the National Investigation Headquarters of South Korea\'s police named the RGB\'s Lazarus and Andariel as the culprits, citing North Korean IP addresses, fund flows, North Korean vocabulary and data obtained with the FBI. It was the first confirmed DPRK theft from a South Korean exchange. The joint US–Japan–ROK statement of 14 January 2025 also lists the US$50 million stolen from Upbit among the thefts the three governments attributed to the DPRK in 2024.' },
        ['other-newsis-2024-11-21-upbit', 'other-mofa-kr-2025-01-14-crypto-joint-statement', JOINT25], 'confirmed',
        { zh: '34.2 萬枚以太幣（當時約 580 億韓元）', en: '342,000 ether (about 58 billion won at the time)' }),
      inc('2021',
        { zh: 'Maui 勒索軟體攻擊美國醫院', en: 'Maui ransomware attacks on US hospitals' },
        { zh: '美國 2024-07 公開的起訴書指控一名偵察總局成員共謀以勒索軟體攻擊 8 家美國醫療機構，首位受害者是堪薩斯州一家醫院。贓款在中國洗錢後，再用於購買攻擊用的基礎設施，當局攔截約 11.4 萬美元。美國並懸賞 1,000 萬美元徵求線索。',
          en: 'A US indictment unsealed in July 2024 charges an RGB operative with conspiring to hit eight US healthcare organisations with ransomware, the first named victim being a Kansas hospital. The ransoms were laundered in China to buy infrastructure for further attacks, and authorities interdicted about US$114,000. The US offers a US$10 million reward for information.' },
        ['other-register-2024-07-26', 'other-cisa-aa22-187a'], 'confirmed',
        { zh: '8 家醫療機構受害', en: 'eight healthcare organisations hit' }),
      inc('2022-10',
        { zh: '南韓國防企業入侵（Andariel）', en: 'South Korean defence-firm breaches (Andariel)' },
        { zh: '南韓警察廳與國家情報院 2024-04 公布，Andariel 利用 2022-10 從一家外包商竊得的資料登入國防企業內部伺服器，植入竊取技術資料的程式。Andariel 也鎖定在個人與工作信箱重複使用密碼的外包商員工。',
          en: 'In April 2024 South Korean police and the NIS said Andariel used data stolen from a subcontractor in October 2022 to log into a defence company\'s internal server and plant code to steal technical data. It also targeted subcontractor staff who reused passwords across personal and work email.' },
        [DEF24], 'reported'),
      inc('2024-07',
        { zh: '竊取美國與南韓國防及航太資料', en: 'Theft from US and South Korean defence and aerospace targets' },
        { zh: '同一份 2024-07 起訴書指控該組織竊取 NASA 監察長辦公室、4 家美國國防公司與 2 個美國空軍基地的資料，也鎖定 2 家南韓國防公司、1 家南韓製造商與 1 家中國能源公司。美英韓同日的聯合警示說明，偵察總局第三局這個群集主要鎖定國防、航太、核能與工程業。',
          en: 'The same July 2024 indictment alleges the group stole data from the NASA Office of Inspector General, four US defence companies and two US Air Force bases, and targeted two South Korean defence firms, a South Korean manufacturer and a Chinese energy company. A joint US–UK–ROK advisory the same day says this RGB 3rd Bureau cluster mainly targets defence, aerospace, nuclear and engineering.' },
        ['other-register-2024-07-26', AA24], 'confirmed')
    ],
    targets: [
      sec('國防工業', 'Defence industry', [AA24, DEF24]),
      sec('航太業', 'Aerospace', [AA24]),
      sec('核能業', 'Nuclear', [AA24]),
      sec('工程業', 'Engineering', [AA24]),
      sec('醫療院所（勒索軟體）', 'Healthcare (ransomware)', [AA24, 'other-register-2024-07-26']),
      sec('能源業', 'Energy', [AA24, 'other-register-2024-07-26']),
      sec('加密貨幣交易所', 'Cryptocurrency exchanges', ['other-newsis-2024-11-21-upbit']),
      reg('美國', 'United States', [AA24, 'other-register-2024-07-26']),
      reg('南韓', 'South Korea', [AA24, DEF24]),
      reg('日本', 'Japan', [AA24]),
      reg('印度', 'India', [AA24]),
      reg('中國', 'China', ['other-register-2024-07-26'])
    ]
  });

  /* =====================================================================
   * Moonstone Sleet
   * ===================================================================== */
  patch('moonstone-sleet', {
    incidents: [
      inc('2023-08',
        { zh: '木馬化 PuTTY 誘餌', en: 'Trojanised PuTTY lures' },
        { zh: 'Microsoft 指出，Moonstone Sleet 自 2023-08 初起透過 LinkedIn、Telegram 與程式接案平台，寄給目標一個含木馬版 PuTTY 的壓縮檔，最終植入木馬載入器。',
          en: 'Microsoft says that from early August 2023 Moonstone Sleet sent targets, via LinkedIn, Telegram and freelance developer platforms, a zip file containing a trojanised PuTTY that ended in a trojan loader.' },
        ['other-microsoft-2024-moonstone'], 'reported'),
      inc('2024-02',
        { zh: '惡意坦克遊戲 DeTankWar', en: 'Malicious tank game DeTankWar' },
        { zh: '自 2024-02 起，Moonstone Sleet 以 C.C. Waterfall 等假公司名義透過訊息軟體或電子郵件推廣一款區塊鏈坦克遊戲 DeTankWar，安裝後載入自製惡意程式 YouieLoad。',
          en: 'From February 2024 the group used fake firms such as C.C. Waterfall to promote, by messaging app or email, a blockchain tank game called DeTankWar that loaded its custom malware YouieLoad.' },
        ['other-microsoft-2024-moonstone'], 'reported'),
      inc('2024-04',
        { zh: 'FakePenny 勒索軟體', en: 'FakePenny ransomware' },
        { zh: '2024-04，Moonstone Sleet 對一家先前入侵的國防科技公司部署自製勒索軟體 FakePenny，要求 660 萬美元的比特幣贖金。Microsoft 評估動機為牟利。',
          en: 'In April 2024 Moonstone Sleet deployed its own FakePenny ransomware at a defence-technology company it had already compromised, demanding US$6.6 million in bitcoin. Microsoft assesses the motive was financial.' },
        ['other-microsoft-2024-moonstone', 'other-bleepingcomputer-2025-03-qilin'], 'reported',
        { zh: '索價 660 萬美元', en: 'US$6.6 million demanded' }),
      inc('2025-02',
        { zh: '改用 Qilin 勒索軟體', en: 'Switch to Qilin ransomware' },
        { zh: 'Microsoft 2025-03 指出，Moonstone Sleet 從 2025-02 下旬起在少數組織部署 Qilin 勒索軟體。此為該組織首次改用「勒索軟體即服務」業者的產品，而非自製工具。',
          en: 'In March 2025 Microsoft said Moonstone Sleet had, from late February 2025, deployed Qilin ransomware at a small number of organisations. It was the group\'s first use of a ransomware-as-a-service operator\'s product instead of its own tools.' },
        ['other-bleepingcomputer-2025-03-qilin'], 'reported')
    ],
    targets: [
      sec('軟體與資訊科技業', 'Software and IT', ['other-microsoft-2024-moonstone']),
      sec('教育機構', 'Education', ['other-microsoft-2024-moonstone']),
      sec('國防工業（含無人機與航太零件）', 'Defence industry (incl. drones and aircraft parts)', ['other-microsoft-2024-moonstone']),
      sec('金融機構', 'Financial organisations', ['other-bleepingcomputer-2025-03-qilin']),
      sec('求職中的軟體開發人員', 'Software developers seeking work', ['other-microsoft-2024-moonstone'])
    ]
  });

  /* =====================================================================
   * APT37（Scarcruft）
   * ===================================================================== */
  patch('apt37', {
    incidents: [
      inc('2018-02',
        { zh: 'Adobe Flash 零時差漏洞（CVE-2018-4878）', en: 'Adobe Flash zero-day (CVE-2018-4878)' },
        { zh: 'FireEye（Mandiant）2018-02 報告指出，利用 Adobe Flash 零時差漏洞 CVE-2018-4878 的北韓疑似間諜群，即為 FireEye 後來命名的 APT37。APT37 主要鎖定南韓，也延伸到日本、越南與中東。',
          en: 'FireEye (Mandiant) reported in February 2018 that the suspected North Korean espionage group exploiting the Adobe Flash zero-day CVE-2018-4878 was the one it now tracks as APT37. The group mainly targets South Korea and has expanded to Japan, Vietnam and the Middle East.' },
        ['mandiant-2018-apt37'], 'reported'),
      inc('2021-03',
        { zh: '監控北韓議題新聞工作者', en: 'Surveillance of a North Korea-focused news organisation' },
        { zh: 'Kaspersky 協助一家新聞機構調查時發現，對方電腦約在 2021-03 遭入侵。攻擊者監看數月後植入 Chinotto 後門，並用竊得的 Facebook 與電子郵件帳號向受害者的聯絡人發送釣魚信。Kaspersky 以中度信心歸因於 ScarCruft（APT37）。',
          en: 'Helping a news organisation investigate, Kaspersky found its host had probably been compromised in March 2021. The attacker watched it for months, then installed the Chinotto backdoor and used stolen Facebook and email accounts to phish the victim\'s contacts. Kaspersky attributes it with medium confidence to ScarCruft (APT37).' },
        ['other-kaspersky-2021-chinotto'], 'reported'),
      inc('2024',
        { zh: '「Code on Toast」IE 零時差攻擊', en: '"Code on Toast" Internet Explorer zero-day' },
        { zh: '攻擊者入侵一家南韓網路廣告商的伺服器，在彈出式「toast」廣告程式的廣告內容中植入 IE 零時差漏洞 CVE-2024-38178 的攻擊碼。使用者無須點擊即會中毒。AhnLab 與南韓國家網路安全中心共同發現此事、通報 Microsoft，並歸因於 TA-RedAnt（APT37）。漏洞已於 2024-08-13 修補。',
          en: 'The attackers compromised a South Korean online-advertising agency\'s server and planted an exploit for the Internet Explorer zero-day CVE-2024-38178 in ads shown by a pop-up "toast" ad program. It infected users without a click. AhnLab and South Korea\'s National Cyber Security Center found it together, reported it to Microsoft and attributed it to TA-RedAnt (APT37). The flaw was patched on 13 August 2024.' },
        ['other-ahnlab-2024-10-16'], 'reported')
    ],
    targets: [
      sec('脫北者與人權運動人士', 'Defectors and human-rights activists', ['other-kaspersky-2021-chinotto', 'other-ahnlab-2024-10-16']),
      sec('北韓議題新聞工作者', 'Journalists covering North Korea', ['other-kaspersky-2021-chinotto']),
      sec('與朝鮮半島有關的政府機關', 'Government bodies dealing with the Korean Peninsula', ['other-kaspersky-2021-chinotto']),
      sec('化學、電子與製造業', 'Chemicals, electronics and manufacturing', ['mandiant-2018-apt37']),
      sec('航太與汽車業', 'Aerospace and automotive', ['mandiant-2018-apt37']),
      sec('醫療業', 'Healthcare', ['mandiant-2018-apt37']),
      reg('南韓', 'South Korea', ['mandiant-2018-apt37', 'other-mitre-g0067', 'other-kaspersky-2021-chinotto']),
      reg('日本', 'Japan', ['mandiant-2018-apt37', 'other-mitre-g0067']),
      reg('越南', 'Vietnam', ['mandiant-2018-apt37', 'other-mitre-g0067']),
      reg('中東', 'Middle East', ['mandiant-2018-apt37', 'other-mitre-g0067']),
      reg('俄羅斯', 'Russia', ['other-mitre-g0067']),
      reg('中國', 'China', ['other-mitre-g0067']),
      reg('印度', 'India', ['other-mitre-g0067']),
      reg('尼泊爾', 'Nepal', ['other-mitre-g0067'])
    ]
  });

  /* =====================================================================
   * Contagious Interview / WageMole / IT 工作者
   * ===================================================================== */
  patch('contagious-interview', {
    incidents: [
      inc('2023-03',
        { zh: '假面試散布 BeaverTail 與 InvisibleFerret', en: 'Fake interviews spreading BeaverTail and InvisibleFerret' },
        { zh: 'Unit 42 自 2023-03 起觀察到，攻擊者假扮 AI、加密貨幣或 NFT 公司的招募人員，邀軟體開發人員線上面試。面試中要求對方安裝放在 GitHub 上的 npm 套件「審查程式碼」，藉此植入竊資程式 BeaverTail 與後門 InvisibleFerret，目標包括加密貨幣錢包。相關基礎設施最早可追溯到 2022-12。',
          en: 'From March 2023 Unit 42 saw attackers posing as recruiters for AI, crypto or NFT firms invite software developers to online interviews. They had the developers install a GitHub-hosted npm package "to review", which delivered the BeaverTail stealer and InvisibleFerret backdoor and targeted crypto wallets among other things. The infrastructure dates back to December 2022.' },
        ['other-unit42-2023-11'], 'reported')
    ],
    targets: [
      sec('軟體開發人員', 'Software developers', ['other-unit42-2023-11', 'other-mitre-g1052']),
      sec('加密貨幣相關從業者', 'People working in cryptocurrency', ['other-mitre-g1052', 'other-unit42-2023-11'])
    ]
  });

  patch('wagemole', {
    incidents: [
      inc('2022-08',
        { zh: '假求職者檔案外洩', en: 'Leaked fake-job-seeker files' },
        { zh: 'Unit 42 取得一批時間戳為 2022-08 至 12 月的檔案。檔案顯示北韓人員以多國假身分、各式技術履歷、美國網路電話號碼與經營良好的 GitHub 帳號，應徵美國公司的遠端 IT 職缺與自由接案平台工作，並備有面試腳本。部分文件也瞄準非洲等其他市場。',
          en: 'Unit 42 obtained files time-stamped August to December 2022. They show North Korean operatives using fake identities of various nationalities, résumés for many tech skills, US VoIP numbers and well-kept GitHub accounts to apply for remote IT jobs at US companies and on freelance platforms, complete with interview scripts. Some documents also aimed at markets such as Africa.' },
        ['other-unit42-2023-11'], 'reported')
    ],
    targets: [
      sec('招聘遠端 IT 人員的企業', 'Companies hiring remote IT staff', ['other-unit42-2023-11']),
      sec('自由接案平台', 'Freelance job platforms', ['other-unit42-2023-11']),
      reg('美國', 'United States', ['other-unit42-2023-11']),
      reg('非洲', 'Africa', ['other-unit42-2023-11'])
    ]
  });

  patch('it-worker-unit-mid', {
    incidents: [
      inc('2022-03',
        { zh: '亞特蘭大區塊鏈公司內部竊案', en: 'Insider theft at an Atlanta blockchain firm' },
        { zh: '美國司法部 2025-06 公布喬治亞州北區對四名北韓人的起訴書。起訴書指稱，其中 Kim Kwang Jin 以盜用或偽造的身分，自 2020-12 前後受雇於亞特蘭大一家區塊鏈研發公司，2022-03 竄改雇主的兩份智慧合約，竊走當時約 74 萬美元的虛擬貨幣。同案另一人 2022-02 自一家塞爾維亞公司竊走約 17.5 萬美元，贓款經 Tornado Cash 混幣洗錢。四名被告均在逃。',
          en: 'In June 2025 the US Justice Department announced an indictment of four North Korean nationals in the Northern District of Georgia. It alleges that one of them, Kim Kwang Jin, was hired around December 2020 by an Atlanta blockchain research and development company using stolen or fraudulent identity information, and in March 2022 modified two of his employer\'s smart contracts to steal virtual currency then worth about US$740,000. Another defendant allegedly stole about US$175,000 from a Serbian company in February 2022, and the proceeds were laundered through Tornado Cash. All four remain at large.' },
        ['doj-2025-06-30', 'other-bleepingcomputer-2025-06-laptop-farms'], 'confirmed',
        { zh: '約 74 萬美元', en: 'about US$740,000' }),
      inc('2024-07',
        { zh: 'KnowBe4 誤聘北韓 IT 工作者', en: 'KnowBe4 hires a North Korean IT worker' },
        { zh: '資安公司 KnowBe4 透過四次視訊面試與背景查核，雇用了一名冒用美國人身分、照片經 AI 修飾的軟體工程師。2024-07-15 新電腦送達後即開始載入惡意程式，端點偵測系統約 25 分鐘內隔離該裝置。公司表示並無資料外洩，並在與 Mandiant 及 FBI 比對後確認對方是北韓假 IT 工作者。',
          en: 'The security firm KnowBe4 hired a software engineer who passed four video interviews and background checks using a stolen US identity and an AI-enhanced photo. On 15 July 2024 the new laptop began loading malware and endpoint detection isolated it within about 25 minutes. The company says no data was lost and, after comparing notes with Mandiant and the FBI, concluded it was a North Korean fake IT worker.' },
        ['other-knowbe4-2024-07-23'], 'reported'),
      inc('2025-06',
        { zh: '美國司法部全國掃蕩「筆電農場」', en: 'US nationwide crackdown on laptop farms' },
        { zh: '2025-06 美國司法部宣布，當局搜索 16 州 29 處已知或疑似的「筆電農場」，查扣 29 個金融帳戶、21 個假網站與約 200 台電腦。司法部指出北韓 IT 工作者已進入 100 多家美國公司。其中麻州一案的起訴書指控，協助者盜用 80 多名美國人的身分，為北韓賺取逾 500 萬美元，並造成公司至少 300 萬美元損失。同案的海外共犯還取得一家國防承包商受美國國際武器貿易條例（ITAR）管制的技術資料。',
          en: 'In June 2025 the US Justice Department announced searches of 29 known or suspected laptop farms in 16 states and the seizure of 29 financial accounts, 21 fake websites and about 200 computers. The DOJ says North Korean IT workers had obtained jobs at more than 100 US companies. In one of the cases, in Massachusetts, the indictment alleges that facilitators used the identities of more than 80 Americans, earning more than US$5 million for the DPRK and causing at least US$3 million in losses. An overseas co-conspirator in that case also accessed a defence contractor\'s technical data controlled under ITAR.' },
        ['other-bleepingcomputer-2025-06-laptop-farms', 'doj-2025-06-30'], 'confirmed',
        { zh: '逾 500 萬美元收入、100 多家公司', en: 'over US$5 million; 100+ companies' })
    ],
    targets: [
      sec('科技業', 'Technology', ['other-microsoft-2025-jasper-sleet']),
      sec('關鍵製造業', 'Critical manufacturing', ['other-microsoft-2025-jasper-sleet']),
      sec('運輸業', 'Transportation', ['other-microsoft-2025-jasper-sleet']),
      sec('國防工業與政府機關', 'Defence industrial base and government', ['other-gtig-2025-04-it-workers', 'other-bleepingcomputer-2025-06-laptop-farms']),
      sec('區塊鏈業', 'Blockchain', ['other-gtig-2025-04-it-workers', 'other-bleepingcomputer-2025-06-laptop-farms']),
      reg('美國', 'United States', ['other-microsoft-2025-jasper-sleet', 'other-gtig-2025-04-it-workers']),
      reg('英國', 'United Kingdom', ['other-gtig-2025-04-it-workers']),
      reg('德國', 'Germany', ['other-gtig-2025-04-it-workers']),
      reg('葡萄牙', 'Portugal', ['other-gtig-2025-04-it-workers']),
      reg('塞爾維亞', 'Serbia', ['other-gtig-2025-04-it-workers'])
    ]
  });

  /* =====================================================================
   * 上層機關：偵察總局、110 研究所、63 研究所、970 室、國家保衛省
   * ===================================================================== */
  patch('rgb', {
    incidents: [
      inc('2013-03',
        { zh: '3.20 網路攻擊（DarkSeoul）', en: '20 March 2013 cyberattacks (DarkSeoul)' },
        { zh: '2013-03-20，南韓電視台 KBS、MBC、YTN 與新韓銀行、農協等金融機構的網站與內部網路遭惡意程式癱瘓。各方均指向北韓，但對執行的子單位說法不一。南韓未來創造科學部的政府、軍方、民間聯合調查團 2013-04-10 歸因於北韓偵察總局。當年首爾與業界多指向 110 研究所／Lazarus。2025 年多邊制裁監督報告則記於 Andariel 名下。',
          en: 'On 20 March 2013 malware disrupted the websites and internal networks of South Korean broadcasters KBS, MBC and YTN and of financial institutions including Shinhan Bank and Nonghyup. Sources agree North Korea was behind it but disagree on the sub-unit. On 10 April 2013 a joint government-military-civilian team under South Korea\'s science and ICT ministry attributed the attacks to North Korea\'s RGB. Seoul and industry at the time mostly pointed to Lab 110/Lazarus. The 2025 multilateral sanctions-monitoring report credits Andariel.' },
        ['other-koreaherald-2013-04-10', 'msmt-2025-2'], 'disputed'),
      inc('2016-09',
        { zh: '國防整合資料中心遭入侵', en: 'Defense Integrated Data Center breach' },
        { zh: '2016-09，存放南韓軍方數位資料的國防整合資料中心遭入侵，軍方歸咎北韓，稱有 3,200 台電腦中毒。軍檢、國軍機務司令部與國家情報院的聯合調查結論指作戰計畫 5027 外洩。一名國會議員 2017-10 引述國防部資料，指出共被竊 235 GB，包括韓美聯合作戰計畫 5015。來源未點名北韓單位。',
          en: 'In September 2016 the Defense Integrated Data Center, which holds South Korea\'s digital military data, was breached. The military blamed North Korea and said 3,200 computers were infected. A joint inquiry by military prosecutors, the Defense Security Command and the NIS concluded OPLAN 5027 had been compromised. In October 2017 a lawmaker citing defence ministry data said 235 GB was taken, including the joint US–ROK OPLAN 5015. No North Korean unit was named.' },
        ['other-joongang-2017-04-04-oplan', 'other-koreatimes-2017-10-10-didc'], 'reported',
        { zh: '235 GB 軍事資料', en: '235 GB of military data' })
    ],
    targets: [
      sec('國防與航太工業', 'Defence and aerospace industry', [AA24]),
      sec('核能與工程業', 'Nuclear and engineering', [AA24]),
      sec('銀行與金融機構', 'Banks and financial institutions', [FASTCASH]),
      sec('加密貨幣交易所', 'Cryptocurrency exchanges', [FASTCASH]),
      sec('智庫與學術機構', 'Think tanks and academia', [K23]),
      sec('新聞媒體', 'News media', [K23, 'other-koreaherald-2013-04-10']),
      sec('軍事機關', 'Military institutions', ['other-joongang-2017-04-04-oplan']),
      reg('南韓', 'South Korea', [K23, AA24, 'other-koreaherald-2013-04-10']),
      reg('美國', 'United States', [K23, AA24]),
      reg('英國', 'United Kingdom', [AA24]),
      reg('日本', 'Japan', [AA24]),
      reg('印度', 'India', [AA24])
    ]
  });

  patch('rc-110', {
    targets: [
      sec('加密貨幣交易所與 DeFi', 'Cryptocurrency exchanges and DeFi', [TT, 'other-fbi-psa-2025-02-26']),
      sec('邊玩邊賺遊戲與加密貨幣交易公司', 'Play-to-earn games and crypto trading firms', [TT]),
      sec('媒體', 'Media', [CYBERLINK]),
      sec('國防工業', 'Defence industry', [CYBERLINK]),
      sec('資訊科技與軟體供應鏈', 'IT and software supply chains', [CYBERLINK, 'mandiant-2023-3cx', 'mandiant-2023-jumpcloud']),
      reg('日本', 'Japan', [CYBERLINK, 'other-npa-jp-2024-12-24-tradertraitor']),
      reg('台灣', 'Taiwan', [CYBERLINK]),
      reg('美國', 'United States', [CYBERLINK, 'mandiant-2023-jumpcloud']),
      reg('加拿大', 'Canada', [CYBERLINK])
    ]
  });

  patch('rc-63', {
    targets: [
      sec('智庫與研究機構', 'Think tanks and research centres', [K23]),
      sec('大學與學術機構', 'Universities and academia', [K23]),
      sec('新聞媒體', 'News media', [K23]),
      sec('政府與外交機關', 'Government and diplomatic bodies', ['other-rfa-2024-02-22-konni', 'other-mitre-g0094']),
      sec('航太與國防工業', 'Aerospace and defence industry', ['other-microsoft-2024-11-cyberwarcon']),
      sec('製藥與疫苗研發', 'Pharmaceutical and vaccine research', [CERIUM]),
      reg('南韓', 'South Korea', [K23]),
      reg('美國', 'United States', [K23]),
      reg('俄羅斯', 'Russia', ['other-rfa-2024-02-22-konni', 'other-mitre-g0094']),
      reg('日本', 'Japan', ['other-mitre-g0094'])
    ]
  });

  patch('office-970', {
    targets: [
      sec('國防工業', 'Defence industry', [AA24]),
      sec('航太業', 'Aerospace', [AA24]),
      sec('核能業', 'Nuclear', [AA24]),
      sec('工程業', 'Engineering', [AA24]),
      sec('醫療院所（勒索軟體籌資）', 'Healthcare (ransomware for funding)', [AA24]),
      reg('美國', 'United States', [AA24]),
      reg('南韓', 'South Korea', [AA24]),
      reg('日本', 'Japan', [AA24]),
      reg('印度', 'India', [AA24])
    ]
  });

  patch('mss', {
    targets: [
      sec('脫北者與人權運動人士', 'Defectors and human-rights activists', ['other-kaspersky-2021-chinotto']),
      sec('北韓議題新聞工作者', 'Journalists covering North Korea', ['other-kaspersky-2021-chinotto']),
      sec('與朝鮮半島有關的政府機關', 'Government bodies dealing with the Korean Peninsula', ['other-kaspersky-2021-chinotto']),
      sec('製造業與航太業', 'Manufacturing and aerospace', ['mandiant-2018-apt37']),
      reg('南韓', 'South Korea', ['other-kaspersky-2021-chinotto', 'mandiant-2018-apt37']),
      reg('日本', 'Japan', ['mandiant-2018-apt37']),
      reg('越南', 'Vietnam', ['mandiant-2018-apt37'])
    ]
  });
})();

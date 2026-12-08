/*
 * data/crypto-2026.js — 2025–2026 年的加密貨幣竊案、洗錢服務與各家統計。
 * 只用 DPRK.addSources 以外的補充 API（addPatch、addFacts、addEntities、addCodenames、setKo），不改別人的檔。
 * 來源見 data/sources-crypto-2026.js 與既有來源檔。
 * 歸因原則：政府未歸因的竊案一律標 reported，並寫明是哪家業者或受害方的判斷。
 */
(function () {
  function T(zh, en) { return { zh: zh, en: en }; }
  function inc(date, name, summary, sources, confidence, loss) {
    var x = { date: date, name: name, summary: summary, sources: sources, confidence: confidence };
    if (loss) x.loss = loss;
    return x;
  }
  function lg(kind, title, date, jurisdiction, sources, summary) {
    var x = { kind: kind, title: title, date: date, jurisdiction: jurisdiction, sources: sources };
    if (summary) x.summary = summary;
    return x;
  }
  function intel(date, sources, summary, see) {
    var x = { date: date, sources: sources, summary: summary };
    if (see) x.see = see;
    return x;
  }

  var DOJ1112 = 'doj-2026-11-12-crypto-theft';
  var DOJ1123 = 'doj-2026-11-23-binance-forfeiture';
  var REC = 'other-therecord-2026-11-02-binance';
  var ELL_BN = 'other-elliptic-2026-10-30-binance';
  var ELL_BNL = 'other-elliptic-2026-11-binance-laundering';
  var TRM_BN = 'other-trm-2026-11-03-binance';
  var CHA_BN = 'other-chainalysis-2026-10-30-binance';
  var TRM_APR = 'other-trm-2026-04-30-nk-two-attacks';
  var TRM_OCT = 'other-trm-2026-10-30-nk-total';
  var ELL_BYBIT = 'other-elliptic-2025-08-21-bybit';
  var CHA_25 = 'other-chainalysis-2025-12-18-annual';

  /* =====================================================================
   * 洗錢服務：新實體（laundering 區塊，北韓以外）
   * ===================================================================== */
  DPRK.addEntities({
    'chipmixer': {
      names: { zh: 'ChipMixer', en: 'ChipMixer' },
      category: 'foreign',
      descriptions: {
        zh: '比特幣混幣器，自 2017-08 起營運，主要透過 Tor 網路提供服務。2023-03 德國與美國執法機關在歐洲刑警組織支援下關閉其基礎設施，查扣最多約 4,000 萬歐元的加密貨幣。美國同時以刑事告訴指控越南籍經營者 Minh Quoc Nguyen 洗錢、經營未登記的匯兌業務等罪名。\n\nFBI 探員在刑事告訴所附的宣誓書中指稱，ChipMixer 自 2017 年起經手約 30 億美元的比特幣，其中相當比例來自勒索軟體、竊盜、暗網市集與國家級行為者。宣誓書指出，北韓的 Lazarus Group／APT38 曾以 ChipMixer 洗白 2020-08 自紐約一名受害者竊取的 1,180 萬美元中的部分贓款，也曾用來洗白 Axie Infinity 的 Ronin 跨鏈橋與 Harmony 跨鏈橋兩起竊案的資金。宣誓書另指出俄羅斯軍事情報總局（GRU）亦曾使用 ChipMixer。',
        en: 'A Bitcoin mixer that operated from August 2017, mainly as a Tor service. In March 2023 German and US authorities, supported by Europol, took down its infrastructure and seized up to about EUR 40 million in cryptocurrency. The US also filed a criminal complaint charging its Vietnamese operator, Minh Quoc Nguyen, with money laundering, operating an unlicensed money transmitting business and other offences.\n\nIn the affidavit attached to the complaint, an FBI agent alleges that ChipMixer handled about US$3 billion in bitcoin from 2017, a large share of it from ransomware, thefts, darknet markets and nation-state actors. The affidavit says North Korea\'s Lazarus Group/APT38 used ChipMixer to launder part of the US$11.8 million stolen from a New York victim in August 2020, and to launder funds from the thefts at Axie Infinity\'s Ronin bridge and the Harmony bridge. It adds that Russia\'s military intelligence agency, the GRU, also used ChipMixer.'
      },
      legal: [
        lg('complaint', 'United States v. Minh Quoc Nguyen (criminal complaint and FBI affidavit concerning ChipMixer)', '2023-03-14', 'US (E.D. Pa.)',
          [{ id: 'doj-2023-03-14-chipmixer-complaint', loc: 'pp.2–3, 23–24' }],
          T('FBI 宣誓書指稱 Lazarus Group／APT38 曾用 ChipMixer 洗白 Axie Infinity、Harmony 等竊案的資金。', 'The FBI affidavit alleges the Lazarus Group/APT38 used ChipMixer to launder funds from the Axie Infinity and Harmony thefts, among others.')),
        lg('court', 'Takedown of ChipMixer infrastructure by German and US authorities with Europol support', '2023-03', 'Germany / US',
          ['other-europol-2023-03-chipmixer'],
          T('德美執法機關關閉 ChipMixer 的基礎設施，查扣最多約 4,000 萬歐元的加密貨幣。', 'German and US authorities took down ChipMixer\'s infrastructure and seized up to about EUR 40 million in cryptocurrency.'))
      ],
      sources: [{ id: 'doj-2023-03-14-chipmixer-complaint', loc: 'pp.2–3, 23–24' }, 'other-europol-2023-03-chipmixer'],
      related: ['lazarus', 'apt38-bluenoroff']
    },

    'railgun': {
      names: { zh: 'Railgun', en: 'Railgun' },
      category: 'foreign',
      descriptions: {
        zh: '以太坊等區塊鏈上的隱私協定，可隱藏資金的來源與去向，作用類似混幣器。FBI 2023-01-23 的聲明確認，又稱 APT38 的北韓 Lazarus Group 須為 2022-06 的 Harmony Horizon 跨鏈橋竊案負責。聲明指出，北韓網路行為者於 2023-01-13 以 RAILGUN 清洗該案逾 6,000 萬美元的以太幣，其中一部分其後送往數家虛擬資產服務商並換成比特幣，部分資金在服務商配合下遭凍結。\n\n區塊鏈分析公司 Elliptic 2023 年指出，Lazarus 自 2023-01 起將 Harmony 竊案的資金拆分後多次存入 Railgun。Elliptic 自行估計，當時流經 Railgun 的資金約七成來自 Harmony 竊案，並認為北韓在 Tornado Cash 遭美國制裁後轉向這類替代服務。由於北韓資金占其流量的比例過高，Elliptic 認為混幣效果並不理想。',
        en: 'A privacy protocol on Ethereum and other blockchains that hides where funds come from and go to, working much like a mixer. In a statement on 23 January 2023 the FBI confirmed that North Korea\'s Lazarus Group, also known as APT38, was responsible for the June 2022 Harmony Horizon bridge theft. The statement says that on 13 January 2023 North Korean cyber actors used RAILGUN to launder more than US$60 million in ether from the theft. Part of it was later sent to several virtual-asset service providers and converted to bitcoin, and some of the funds were frozen with the providers\' cooperation.\n\nThe blockchain-analysis firm Elliptic reported in 2023 that from January 2023 Lazarus split the Harmony proceeds and deposited them into Railgun many times. By Elliptic\'s own estimate, about 70% of the funds that had passed through Railgun by then came from the Harmony theft. Elliptic also judged that North Korea had turned to such alternatives after the US sanctioned Tornado Cash. Because North Korean funds made up so much of its volume, Elliptic considered the mixing ineffective.'
      },
      legal: [
        lg('advisory', 'FBI Confirms Lazarus Group Cyber Actors Responsible for Harmony\'s Horizon Bridge Currency Theft', '2023-01-23', 'US',
          ['other-fbi-2023-01-23-harmony'],
          T('FBI 指出北韓網路行為者於 2023-01-13 以 RAILGUN 清洗 Harmony Horizon 跨鏈橋竊案逾 6,000 萬美元的以太幣。', 'The FBI said North Korean cyber actors used RAILGUN on 13 January 2023 to launder more than US$60 million in ether from the Harmony Horizon bridge theft.'))
      ],
      intel: [
        intel('2023', ['other-elliptic-2023-harmony-railgun'],
          T('Elliptic：Lazarus 自 2023-01 起將 Harmony 竊案資金存入 Railgun，當時流經 Railgun 的資金約七成來自該案。', 'Elliptic: from January 2023 Lazarus deposited Harmony proceeds into Railgun, and about 70% of the funds that had passed through Railgun by then came from that theft.'))
      ],
      sources: ['other-fbi-2023-01-23-harmony', 'other-theblock-2023-01-23-harmony', 'other-elliptic-2023-harmony-railgun'],
      related: ['lazarus', 'tradertraitor', 'tornado-cash']
    }
  });

  /* =====================================================================
   * TraderTraitor：Binance、KelpDAO、Bitget
   * ===================================================================== */
  DPRK.addPatch('tradertraitor', {
    incidents: [
      inc('2026-10',
        T('Binance 交易所竊案', 'Binance theft'),
        T('2026-10-29 前後，駭客在數小時內清空交易所 Binance 多條區塊鏈上的熱錢包。美國司法部 2026-11-12 指出，FBI 稱為 TraderTraitor 的北韓軍方成員自 Binance 竊取價值逾 60 億美元的虛擬資產。FBI 2026-10-31 發布網路警示，表示北韓須為此案負責，並將這項活動稱為 TraderTraitor。業者的估計各不相同：Elliptic 估約 64.3 億美元，TRM Labs 估約 63.6 億美元，Elliptic 引述 Binance 的估計則約 63 億美元。Elliptic 指出攻擊者並未竊取私鑰，而是設法讓 Binance 自己的系統替其簽署交易。司法部稱政府與民間合計已凍結逾 27 億美元。',
          'Around 29 October 2026 hackers emptied Binance\'s hot wallets on several blockchains within hours. On 12 November 2026 the US Justice Department said members of the North Korean military, referred to by the FBI as TraderTraitor, stole more than US$6 billion worth of virtual assets from Binance. On 31 October 2026 the FBI issued a cyber alert saying North Korea was responsible and referring to the activity as TraderTraitor. Industry estimates differ: Elliptic puts the loss at about US$6.43 billion, TRM Labs at about US$6.36 billion, and Binance, as cited by Elliptic, at about US$6.3 billion. Elliptic says the attackers did not steal private keys but got Binance\'s own systems to sign transactions for them. The Justice Department says government and private-sector efforts have frozen more than US$2.7 billion.'),
        ['other-fbi-2026-10-31-binance', DOJ1112, REC, ELL_BN, TRM_BN], 'confirmed',
        T('逾 60 億美元（美國司法部）', 'over US$6 billion (US Justice Department)')),
      inc('2026-04',
        T('KelpDAO 跨鏈橋竊案', 'KelpDAO bridge theft'),
        T('2026-04-18，流動性再質押協定 KelpDAO 以 LayerZero 建置的 rsETH 跨鏈橋被提走約 11.65 萬枚 rsETH，約值 2.92 億美元。據 LayerZero 說明，攻擊者攻陷其驗證者所依賴的兩個 RPC 節點，再以 DDoS 攻擊迫使驗證者改用遭竄改的節點。由於 KelpDAO 僅設單一驗證者，偽造的跨鏈訊息因此獲准。LayerZero 稱初步跡象指向北韓的 Lazarus Group，更具體而言是 TraderTraitor。TRM Labs 依鏈上分析將此案歸於北韓，並將執行者稱為 TraderTraitor。截至上述報告發布時，政府並未公開歸因。',
          'On 18 April 2026 about 116,500 rsETH, worth about US$292 million, was drained from the rsETH bridge that the liquid-restaking protocol KelpDAO had built on LayerZero. According to LayerZero, the attackers compromised two RPC nodes its verifier relied on, then used a DDoS attack to force the verifier onto the tampered nodes. Because KelpDAO used a single verifier, the forged cross-chain message was accepted. LayerZero said preliminary indicators pointed to North Korea\'s Lazarus Group, more specifically TraderTraitor. TRM Labs attributed the theft to North Korea on the basis of on-chain analysis and refers to the perpetrators as TraderTraitor. No government had publicly attributed it when these reports were published.'),
        ['other-theblock-2026-04-20-kelpdao', TRM_APR], 'reported',
        T('約 2.92 億美元', 'about US$292 million')),
      inc('2026-09',
        T('Bitget 交易所竊案', 'Bitget theft'),
        T('2026-09-24，交易所 Bitget 的熱錢包與溫錢包遭轉出約 3.52 億美元。Bitget 表示攻擊者入侵與錢包基礎設施相連的後端系統，竄改送交授權流程的交易資料，私鑰與冷錢包未受影響。Bitget 執行長表示，初步調查發現的 IP 位址連到與北韓駭客群有關的 VPN 服務，因此極可能為北韓所為，但 Bitget 未公布技術依據。Elliptic 依洗錢基礎設施與 2025 年 Bybit 案重疊等跡象，認為此案很可能與北韓有關。TRM Labs 指出洗錢網絡與 TraderTraitor 近期竊案所用者相同，但當時尚未明確歸因。Chainalysis 其後發現 Binance 竊案的贓款與 Bitget 的贓款在鏈上混合。政府並未就此案單獨公開歸因。',
          'On 24 September 2026 about US$351.6 million was moved out of the hot and warm wallets of the exchange Bitget. Bitget said the attacker breached a backend system connected to its wallet infrastructure and altered the transaction data shown to its approval process, and that its private keys and cold wallets were not affected. Bitget\'s chief executive said IP addresses found in the preliminary investigation led to VPN services associated with a North Korean hacking group, making North Korea very likely, but Bitget has not published the technical basis. Elliptic judged the theft very likely linked to North Korea, citing laundering infrastructure shared with the 2025 Bybit theft among other indicators. TRM Labs said the laundering network matched the one TraderTraitor used in recent thefts but had not yet made a definitive attribution. Chainalysis later found funds from the Binance theft mixed on-chain with the Bitget proceeds. No government has publicly attributed this theft on its own.'),
        ['other-trm-2026-09-bitget', 'other-elliptic-2026-09-25-bitget', CHA_BN], 'reported',
        T('約 3.52 億美元（Bitget）', 'about US$351.6 million (Bitget)'))
    ],
    legal: [
      lg('advisory', 'FBI Cyber Alert: North Korea Responsible for $6 Billion+ Binance Attack', '2026-10-31', 'US',
        ['other-fbi-2026-10-31-binance', DOJ1112, REC],
        T('FBI 2026-10-31 發布網路警示，表示北韓須為 2026-10-29 前後自 Binance 竊取逾 60 億美元虛擬資產一案負責，並將這項活動稱為 TraderTraitor。FBI 會同特勤局與國稅局刑事調查處觀察到，行為者將贓款主要換成以太幣，預期將再經去中心化金融服務與即時兌換服務清洗。三機關呼籲 THORChain 節點營運者、RPC 節點營運者、即時兌換服務、去中心化金融服務、區塊鏈分析公司與其他虛擬資產服務商封鎖相關位址。', 'On 31 October 2026 the FBI issued a cyber alert saying North Korea was responsible for the theft of more than US$6 billion in virtual assets from Binance on or about 29 October 2026, and referring to the activity as TraderTraitor. The FBI, together with the US Secret Service and IRS Criminal Investigation, observed that the actors had converted the proceeds mainly into ether and expected them to be laundered further through decentralised-finance services and instant exchangers. The three agencies urged THORChain node operators, RPC node operators, instant exchangers, decentralised-finance services, blockchain-analysis firms and other virtual-asset service providers to block the related addresses.')),
      lg('court', 'Court authorisation to seize or restrain over US$1.2 billion of assets stolen from Binance', '2026-11-12', 'US',
        [DOJ1112],
        T('美國司法部表示已取得法院授權，扣押或限制逾 12 億美元的 Binance 贓款，並指出 TraderTraitor 仍透過跨鏈橋、混幣器與交易所洗錢。', 'The Justice Department said it had obtained court authorisation to seize or restrain over US$1.2 billion of the Binance proceeds, and that TraderTraitor was still laundering through bridges, mixers and exchanges.')),
      lg('complaint', 'Civil forfeiture action for over US$1.1 billion in USDC stolen from Binance', '2026-11-23', 'US',
        [DOJ1123],
        T('美國司法部提起民事沒收訴訟，請求沒收逾 11 億美元、先前已遭限制的 USDC 穩定幣，指出這些資產由北韓駭客自 Binance 竊得。司法部稱案發以來已協助凍結、扣押或返還逾 29 億美元的加密貨幣。', 'The Justice Department filed a civil forfeiture action for over US$1.1 billion in USDC stablecoin, previously restrained, which it says North Korean hackers stole from Binance. It says it has helped freeze, seize or return over US$2.9 billion in cryptocurrency since the theft.'))
    ],
    intel: [
      intel('2026-11', [ELL_BNL, TRM_BN],
        T('Elliptic 與 TRM Labs：Binance 贓款被拆到逾 2 萬個錢包，經去中心化交易所換成以太幣與 TRX，以穩定幣作抵押在借貸平台借出以太幣，並經 THORChain 等跨鏈服務換成比特幣。TRM 指出攻擊者在 TRON 上自行發行僅其自身能鑄造的代幣，並以借貸平台的收據代幣轉手，切斷可追蹤的轉帳關聯。Elliptic 另觀察到少量比特幣經 Wasabi 等錢包採用的 WabiSabi 協定進行混幣，並指出截至 2026-11-06 實際兌換成法幣的金額微不足道。', 'Elliptic and TRM Labs: the Binance proceeds were split across more than 20,000 wallets, swapped for ether and TRX on decentralised exchanges, pledged as collateral to borrow ether on a lending platform, and converted to bitcoin through cross-chain services such as THORChain. TRM says the attackers minted a token on TRON that only they could create and passed lending-receipt tokens between wallets to break traceable transfer links. Elliptic also saw a small amount of bitcoin mixed through the WabiSabi coinjoin protocol used by Wasabi and similar wallets, and said that as of 6 November 2026 the amount actually cashed out to fiat was negligible.')),
      intel('2026-10-30', [CHA_BN, ELL_BN],
        T('Chainalysis 與 Elliptic 將 Binance 竊案歸於 TraderTraitor，主要依據是 Binance 贓款與 Bitget 贓款在鏈上混合。Elliptic 另指出洗錢所用的服務與 TraderTraitor 先前在 BigONE、WOO X、AFX 的竊案重疊。', 'Chainalysis and Elliptic attributed the Binance theft to TraderTraitor, mainly because the Binance proceeds were mixed on-chain with the Bitget proceeds. Elliptic adds that the laundering services overlap with those used after TraderTraitor\'s earlier thefts at BigONE, WOO X and AFX.')),
      intel('2025-08-21', [ELL_BYBIT],
        T('Elliptic：Bybit 竊案半年後，逾 10 億美元已完成洗錢。早期可能雇用了專業洗錢服務。經隱私錢包 Wasabi 的 CoinJoin 混幣的比例，高於以往任何一起歸於北韓的竊案。攻擊者利用跨鏈服務的退款功能將資金退至全新錢包，以切斷追蹤。最後在 TRON 上換成 USDT，經疑似中國的場外交易服務兌現，其中許多服務與匯旺集團有往來。', 'Elliptic: six months after the Bybit theft more than US$1 billion had been laundered, possibly with professional laundering services hired early on. The share mixed through CoinJoin in the Wasabi privacy wallet was higher than in any earlier theft attributed to North Korea. The attackers used the refund feature of cross-chain services to bounce funds to brand-new wallets and break the trail. Funds were finally swapped to USDT on TRON and cashed out through suspected Chinese over-the-counter services, many of them with exposure to Huione Group entities.'))
    ],
    sources: ['other-fbi-2026-10-31-binance', DOJ1112, DOJ1123, REC, ELL_BN, ELL_BNL, TRM_BN, CHA_BN, TRM_APR, 'other-theblock-2026-04-20-kelpdao', 'other-trm-2026-09-bitget', 'other-elliptic-2026-09-25-bitget', ELL_BYBIT],
    related: ['railgun']
  });

  /* =====================================================================
   * CryptoCore：FaceStealer（美國司法部 2026-11-12）
   * ===================================================================== */
  DPRK.addPatch('cryptocore', {
    aliases: ['FaceStealer'],
    incidents: [
      inc('2025',
        T('FaceStealer 視訊會議社交工程行動', 'FaceStealer video-call social-engineering campaign'),
        T('美國司法部 2026-11-12 公布 FaceStealer 行動。駭客以先前盜得的帳號發出會議邀請並偷錄目標的視訊畫面，再於會議中播放過去受害者的錄影與知名業界人士的深偽影片，假扮成可信的與會者。接著謊稱技術故障，誘使目標安裝所謂的修復程式，實為惡意程式，之後竊取加密貨幣或劫持通訊帳號，再藉由聯絡人擴大目標。司法部稱此行動在過去 18 個月內造成逾 4 億美元被竊，且越來越鎖定維護開源軟體的開發者，似以軟體供應鏈攻擊為目的。司法部列出的行為者名稱為 Sapphire Sleet、UNC1069、Dangerous Password、CryptoCore、APT38、BlueNoroff 與 Stardust Chollima。',
          'On 12 November 2026 the US Justice Department disclosed the FaceStealer campaign. The hackers send meeting invitations from previously stolen accounts and secretly record the target\'s webcam, then play recordings of earlier victims and deepfake videos of well-known industry figures to pose as trusted participants. They then claim a technical fault and get the target to install a supposed fix, which is malware, before stealing cryptocurrency or hijacking messaging accounts and using the contacts to reach more targets. The department says the campaign caused more than US$400 million in thefts over the previous 18 months and increasingly targets developers who maintain open-source software, apparently with software supply-chain attacks in mind. It lists the actors as Sapphire Sleet, UNC1069, Dangerous Password, CryptoCore, APT38, BlueNoroff and Stardust Chollima.'),
        [DOJ1112, 'other-fbi-flash-2026-11-12-facestealer'], 'confirmed',
        T('逾 4 億美元（18 個月累計）', 'over US$400 million (over 18 months)'))
    ],
    legal: [
      lg('court', 'Disruption of FaceStealer cloud infrastructure and seizure of victim videos under federal warrant', '2026-11-12', 'US (C.D. Cal.)',
        [DOJ1112],
        T('加州中區聯邦檢察官辦公室宣布瓦解 FaceStealer 使用的雲端基礎設施。FBI 依聯邦搜索令查扣逾 900 段受害者的視訊錄影。', 'The US Attorney\'s Office for the Central District of California announced the disruption of cloud infrastructure used by FaceStealer. Under a federal warrant the FBI seized more than 900 videos of victims.'))
    ],
    intel: [
      intel('2026-11-12', [DOJ1112],
        T('美國司法部將 FaceStealer 的行為者同時稱為 Sapphire Sleet、UNC1069、Dangerous Password、CryptoCore，以及 APT38、BlueNoroff、Stardust Chollima。FBI 同日的 FLASH 警示（AC-111226-MS）使用同一組名稱。前四個名稱均為 CryptoCore 的常見別名，後三者則是涵蓋範圍較廣的舊名稱，現多分屬 CryptoCore 與 TraderTraitor。', 'The US Justice Department refers to the FaceStealer actors as Sapphire Sleet, UNC1069, Dangerous Password and CryptoCore, and also as APT38, BlueNoroff and Stardust Chollima. The FBI FLASH alert of the same day (AC-111226-MS) uses the same set of names. The first four are common aliases of CryptoCore, while the last three are older, broader names whose activity is now mostly split between CryptoCore and TraderTraitor.'))
    ],
    sources: [DOJ1112, 'other-fbi-flash-2026-11-12-facestealer']
  });

  DPRK.addPatch('apt38-bluenoroff', {
    intel: [
      intel('2026-11-12', [DOJ1112],
        T('美國司法部 2026-11-12 公布 FaceStealer 行動時，將 APT38、BlueNoroff、Stardust Chollima 與 CryptoCore 等名稱並列為同一批行為者。', 'When it disclosed the FaceStealer campaign on 12 November 2026, the US Justice Department listed APT38, BlueNoroff and Stardust Chollima alongside CryptoCore and other names for the same actors.'),
        'cryptocore')
    ],
    sources: [DOJ1112]
  });

  /* =====================================================================
   * Citrine Sleet：Drift Protocol（業者與受害方判斷，政府未歸因）
   * ===================================================================== */
  DPRK.addPatch('citrine-sleet', {
    incidents: [
      inc('2026-04',
        T('Drift Protocol 竊案', 'Drift Protocol theft'),
        T('2026-04-01，Solana 上的交易平台 Drift Protocol 在約 12 分鐘內被提走約 2.8 億美元。攻擊者自 2025 年秋起假扮量化交易公司，在多國的業界活動中接觸 Drift 的貢獻者，經營約半年後，誘使安全委員會的多簽成員預先簽署看似例行、實則夾帶管理權限的交易，再利用 Solana 的 durable nonce 功能延後執行。Drift 與資安團隊 SEAL 911 以中高信心評估此案與 2024 年 Radiant Capital 竊案出自同一批北韓行為者，Mandiant 將後者歸於 UNC4736，即 Citrine Sleet。TRM Labs 認為執行者是有別於 TraderTraitor 的北韓子群，具體為何子群仍在調查。Elliptic 認為此案與北韓有關，但未指明子群。據 The Block 報導，Mandiant 尚未正式歸因，亦無政府公開歸因。',
          'On 1 April 2026 about US$280 million was drained from Drift Protocol, a trading platform on Solana, in about 12 minutes. From autumn 2025 the attackers posed as a quantitative trading firm and met Drift contributors at industry events in several countries. After about six months they got Security Council multisig members to pre-sign transactions that looked routine but carried hidden admin authorisations, then used Solana\'s durable-nonce feature to execute them later. Drift and the security team SEAL 911 assessed with medium-high confidence that the same North Korean actors behind the 2024 Radiant Capital theft were responsible, a case Mandiant attributes to UNC4736, also known as Citrine Sleet. TRM Labs assessed the perpetrators as a North Korean subgroup distinct from TraderTraitor, with the specific subgroup still under investigation. Elliptic linked the theft to North Korea without naming a subgroup. According to The Block, Mandiant had not made a formal attribution, and no government has publicly attributed it.'),
        ['other-theblock-2026-04-05-drift', 'other-trm-2026-04-drift', TRM_APR, 'other-elliptic-2026-04-02-drift'], 'reported',
        T('約 2.8 億至 2.86 億美元（各方估計不一）', 'about US$280–286 million (estimates vary)'))
    ],
    sources: ['other-theblock-2026-04-05-drift', 'other-trm-2026-04-drift', TRM_APR, 'other-elliptic-2026-04-02-drift']
  });

  /* =====================================================================
   * 年度統計：北韓竊取加密貨幣的各家估計（掛在偵察總局，比照國情院 2022 年的估計）
   * ===================================================================== */
  DPRK.addPatch('rgb', {
    intel: [
      intel('2025-10-06', ['other-elliptic-2025-10-06-2025-total'],
        T('Elliptic 估計北韓相關駭客 2025 年至 10 月初已竊取逾 20 億美元的加密資產，為歷年最高，其中約 14.6 億美元來自 Bybit 案，歷年累計逾 60 億美元。Elliptic 表示實際數字可能更高。', 'Elliptic estimated that North Korea-linked hackers had stolen over US$2 billion in cryptoassets in 2025 by early October, a record, including about US$1.46 billion from Bybit, for a known cumulative total of over US$6 billion. It said the real figure may be higher.')),
      intel('2025-12-18', [CHA_25],
        T('Chainalysis 估計北韓 2025 年至少竊取 20.2 億美元，較 2024 年增加 51%。同期全球加密貨幣竊案總額逾 34 億美元，統計至 2025-12 上旬。北韓歷年累計的下限估計為 67.5 億美元。各家對北韓案件的認定標準與統計期間不同，金額不宜直接比較。', 'Chainalysis estimated that North Korea stole at least US$2.02 billion in 2025, up 51% on 2024, out of more than US$3.4 billion stolen worldwide from January to early December 2025. Its lower-bound cumulative estimate for North Korea is US$6.75 billion. Firms use different attribution criteria and time windows, so their totals should not be compared directly.')),
      intel('2026-04-30', [TRM_APR],
        T('TRM Labs 統計 2026 年 1 至 4 月北韓相關竊案約 5.77 億美元，占全球駭客損失的 76%，幾乎全部來自 Drift 與 KelpDAO 兩案。TRM 估計北韓占全球駭客損失的比例為 2022 年 22%、2023 年 37%、2024 年 39%、2025 年 64%。', 'TRM Labs counted about US$577 million in North Korea-linked thefts from January to April 2026, 76% of global hack losses, almost all from the Drift and KelpDAO cases. TRM puts North Korea\'s share of global hack losses at 22% in 2022, 37% in 2023, 39% in 2024 and 64% in 2025.')),
      intel('2026-05-12', ['other-certik-2026-05-12-dprk'],
        T('CertiK 統計 2025 年北韓相關案件 79 起、約 20.6 億美元，約占全年 34 億美元損失的 60%。2026 年至報告發布時約 6.209 億美元，占 55%。2016 年至 2026 年初累計 263 起、約 67.5 億美元。', 'CertiK counted 79 North Korea-linked incidents worth about US$2.06 billion in 2025, about 60% of that year\'s US$3.4 billion in losses, and about US$620.9 million, or 55%, in 2026 up to the report. From 2016 to early 2026 it counts 263 incidents worth about US$6.75 billion.')),
      intel('2026-09-25', ['other-elliptic-2026-09-25-bitget'],
        T('Elliptic 指出 Bitget 案使其追蹤到的 2026 年北韓相關加密資產竊案總額超過 10 億美元，全年已逾 51 起。此數字早於 Binance 案。', 'Elliptic said the Bitget theft pushed the 2026 total of North Korea-linked crypto thefts it tracks past US$1 billion, across more than 51 incidents. This figure predates the Binance theft.')),
      intel('2026-10-30', [TRM_OCT],
        T('TRM Labs 統計至 2026-10-29，北韓 2026 年已竊取約 74 億美元，其中約 63.6 億來自 Binance 案，占全球駭客損失的 85%，不計 Binance 則為 45%。TRM 估計北韓自 2017 年累計約 128 億美元，並指 2025 年北韓占全球的 63%，與其 4 月所稱的 64% 略有出入。TRM 歸於北韓的 100 起案件中僅 13 起利用程式碼漏洞，其餘多以掌握金鑰的人員為目標。', 'TRM Labs counted about US$7.4 billion stolen by North Korea in 2026 up to 29 October, including about US$6.36 billion from Binance: 85% of global hack losses, or 45% excluding Binance. TRM puts North Korea\'s cumulative total since 2017 at about US$12.8 billion and its 2025 share at 63%, slightly different from the 64% it gave in April. Only 13 of the 100 incidents TRM attributes to North Korea exploited code flaws; most targeted the people who control keys.'))
    ],
    sources: ['other-elliptic-2025-10-06-2025-total', CHA_25, TRM_APR, 'other-certik-2026-05-12-dprk', 'other-elliptic-2026-09-25-bitget', TRM_OCT]
  });

  /* =====================================================================
   * 既有洗錢實體的補充
   * ===================================================================== */
  DPRK.addPatch('tornado-cash', {
    intel: [
      intel('2023', ['other-elliptic-2023-harmony-railgun'],
        T('Elliptic 2023 年估計，Lazarus 累計經 Tornado Cash 轉移約 5.55 億美元，主要來自 Ronin 與 Harmony 兩起跨鏈橋竊案。', 'Elliptic estimated in 2023 that Lazarus had moved about US$555 million through Tornado Cash in total, mainly from the Ronin and Harmony bridge thefts.')),
      intel('2025-08-21', [ELL_BYBIT],
        T('Elliptic：Bybit 竊案的洗錢使用 Tornado Cash 的比例，低於許多先前的北韓案件。', 'Elliptic: Tornado Cash played a smaller part in laundering the Bybit proceeds than in many earlier North Korean cases.')),
      intel('2026-10-30', [CHA_BN],
        T('Chainalysis：Binance 竊案在以太坊上的部分，涉及一個經 Tornado Cash 注資的操作錢包。', 'Chainalysis: the Ethereum side of the Binance theft involved an operational wallet funded through Tornado Cash.'))
    ],
    sources: ['other-elliptic-2023-harmony-railgun', ELL_BYBIT, CHA_BN],
    related: ['railgun']
  });

  DPRK.addPatch('sinbad-io', {
    intel: [
      intel('2023', ['other-elliptic-2023-sinbad'],
        T('Elliptic 2023 年指出，Sinbad 於 2022-10 上旬上線，極可能是 Blender 更名後重啟，由同一人或同一團體經營。依據包括 Sinbad 上線前其服務地址收到疑似 Blender 經營者錢包的比特幣，以及兩者的鏈上行為與運作方式高度相似。Elliptic 估計 Sinbad 已洗白近 1 億美元被歸於 Lazarus 竊案的比特幣。', 'Elliptic reported in 2023 that Sinbad, launched in early October 2022, was very likely a rebrand of Blender run by the same person or group. Its evidence included bitcoin sent to Sinbad\'s service addresses before launch from wallets suspected to belong to Blender\'s operator, and closely matching on-chain behaviour and mechanics. Elliptic estimated Sinbad had laundered nearly US$100 million in bitcoin from thefts attributed to Lazarus.'))
    ],
    sources: ['other-elliptic-2023-sinbad']
  });

  DPRK.addPatch('blender-io', {
    intel: [
      intel('2023', ['other-elliptic-2023-sinbad'],
        T('Elliptic 認為後繼的 Sinbad 極可能是 Blender 更名重啟。', 'Elliptic judged that its successor Sinbad was very likely a rebrand of Blender.'),
        'sinbad-io')
    ],
    sources: ['other-elliptic-2023-sinbad']
  });

  DPRK.addPatch('huione-group', {
    aliases: ['H-Pay Service PLC'],
    legal: [
      lg('court', 'Seizure of the cloud account hosting backend infrastructure of Huione Group subsidiaries', '2026-06-23', 'US (N.D. Cal.)',
        ['doj-2026-06-23-huione'],
        T('美國司法部查扣匯旺集團子公司使用的雲端運算帳戶，該帳戶承載匯旺擔保（Haowang Guarantee）等子公司的後端系統。新聞稿重申 FinCEN 先前認定匯旺為北韓網路竊案等犯罪所得洗錢。', 'The US Justice Department seized a cloud computing account that hosted backend systems for Huione subsidiaries including Huione (Haowang) Guarantee. The release restates FinCEN\'s earlier finding that Huione laundered proceeds of North Korean cyber heists among other crimes.')),
      lg('sanction', 'FinCEN proposed rule adding H-Pay Service PLC and Huione Group successor entities to the section 311 rule', '2026-06-23', 'US',
        ['other-fincen-2026-06-23-hpay', 'doj-2026-06-23-huione'],
        T('FinCEN 提議修訂 2025-10 的最終規則，將柬埔寨的 H-Pay Service PLC 及匯旺的任何後繼實體納入，以防匯旺規避與美國金融體系的切斷措施。', 'FinCEN proposed amending its October 2025 final rule to cover the Cambodian firm H-Pay Service PLC and any Huione successor entity, to stop Huione from evading its cutoff from the US financial system.'))
    ],
    intel: [
      intel('2025-08-21', [ELL_BYBIT],
        T('Elliptic：Bybit 贓款在 TRON 上換成 USDT 後，經疑似中國的場外交易服務兌現，其中許多服務與匯旺集團旗下實體有往來。', 'Elliptic: after the Bybit proceeds were swapped to USDT on TRON, they were cashed out through suspected Chinese over-the-counter services, many with exposure to Huione Group entities.'),
        'tradertraitor')
    ],
    sources: ['doj-2026-06-23-huione', 'other-fincen-2026-06-23-hpay', ELL_BYBIT]
  });

  DPRK.addPatch('otc-traders-china', {
    intel: [
      intel('2025-12-18', [CHA_25],
        T('Chainalysis：與其他犯罪者相比，北韓最偏好使用中文的資金轉移與擔保服務。北韓的洗錢通常分三波、約 45 天完成，最後一波經免實名的交易所、擔保服務與即時兌換服務兌現。', 'Chainalysis: compared with other criminals, North Korea shows the strongest preference for Chinese-language money-movement and guarantee services. Its laundering typically runs in three waves over about 45 days, with the last wave cashing out through no-KYC exchanges, guarantee services and instant exchangers.'))
    ],
    sources: [CHA_25]
  });
})();

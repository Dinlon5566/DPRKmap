/*
 * data/enrich.js — (1) disputed or weakly attributed incidents, included and labelled rather than dropped;
 * (2) background for organs whose side panel is thin. Only DPRK.addPatch / DPRK.addFacts; no new entities.
 * Sources: data/sources-enrich.js plus existing ids from the other sources-*.js files.
 */
(function () {
  function T(zh, en) { return { zh: zh, en: en }; }
  function inc(date, name, summary, confidence, sources, loss) {
    var x = { date: date, name: name, summary: summary, confidence: confidence, sources: sources };
    if (loss) x.loss = loss;
    return x;
  }
  function tl(date, zh, en, confidence, sources) { return { date: date, zh: zh, en: en, sources: sources, confidence: confidence }; }
  function lg(kind, title, date, jurisdiction, sources, summary) {
    var x = { kind: kind, title: title, date: date, jurisdiction: jurisdiction, sources: sources };
    if (summary) x.summary = summary;
    return x;
  }
  function intel(date, summary, sources) { return { date: date, summary: summary, sources: sources }; }
  function loc(place, sources, note) { var x = { place: place, sources: sources }; if (note) x.note = note; return x; }
  function person(name, role, status, sources) { return { name: name, role: role, status: status, sources: sources }; }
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

  /* =====================================================================
   * Part 1 — disputed or weakly attributed incidents
   * ===================================================================== */

  P('lazarus', {
    incidents: [
      inc('2017-12',
        T('Youbit（前身 Yapizon）交易所兩度遭竊後破產', 'Youbit (formerly Yapizon) exchange robbed twice, then bankrupt'),
        T('南韓交易所 Youbit 於 2017-04 仍名為 Yapizon 時遭竊近 4,000 枚比特幣，2017-12 熱錢包又被掏空，損失約 17% 資產，隨即停止交易並申請破產。《華爾街日報》引述不具名消息稱，調查人員認為是北韓駭客團隊所為。南韓網路振興院（KISA）院長也表示北韓確實持續攻擊虛擬貨幣交易所。然而警方與 KISA 當時仍在初步調查，政府並未正式公布歸因。資安公司 Group-IB 2018 年將 Yapizon／Youbit 列為 Lazarus 的攻擊對象。',
          'South Korea\'s Youbit exchange, then called Yapizon, lost nearly 4,000 bitcoin in April 2017. In December 2017 its hot wallet was emptied again, costing about 17% of its assets, and it stopped trading and filed for bankruptcy. The Wall Street Journal, citing unnamed sources, said investigators believed a North Korean hacking team was responsible. The head of the Korea Internet & Security Agency (KISA) said North Korea "has been attacking virtual currency exchanges". But police and KISA were only in the early stages of their inquiry, and no formal government attribution was published. In 2018 the security firm Group-IB listed Yapizon/Youbit among Lazarus\'s targets.'),
        'reported',
        ['other-fortune-2017-12-22-youbit', 'other-bankinfosec-2017-12-21-youbit', 'other-groupib-2018-10-17-crypto'],
        T('近 4,000 枚比特幣，另約 17% 資產', 'nearly 4,000 bitcoin, then about 17% of assets')),
      inc('2017-02',
        T('Bithumb 交易所多次遭竊（2017–2019）', 'Repeated thefts from the Bithumb exchange (2017–2019)'),
        T('據美聯社轉述聯合國專家小組 2019-08 的報告，南韓大型交易所 Bithumb 至少被攻擊四次。2017-02 與 2017-07 各損失約 700 萬美元，2018-06 損失 3,100 萬美元，2019-03 損失 2,000 萬美元。專家小組將這些案件列為北韓可能違反制裁的調查對象。區塊鏈分析公司 Elliptic 稱 2018-06 的竊案「被指向」Lazarus。其依據是另一家資安公司描述的惡意程式與 Lazarus 過去手法相似，屬間接證據。Group-IB 也將 Bithumb 列為 Lazarus 目標。美國與南韓政府均未就個別竊案公開正式歸因。',
          'According to an Associated Press summary of the UN Panel of Experts\' August 2019 report, the large South Korean exchange Bithumb was attacked at least four times. About US$7 million was lost in each of February and July 2017, US$31 million in June 2018 and US$20 million in March 2019. The Panel was investigating these as possible sanctions violations by North Korea. The blockchain-analysis firm Elliptic said the June 2018 theft "was pointed to" Lazarus. Its circumstantial basis was that malware described by another security firm resembled Lazarus\'s earlier methods. Group-IB also lists Bithumb as a Lazarus target. Neither the US nor the South Korean government has publicly attributed the individual thefts.'),
        'reported',
        ['other-securityweek-2019-08-13-un-panel', 'other-elliptic-2018-10-03-bithumb', 'other-groupib-2018-10-17-crypto'],
        T('四次合計約 6,500 萬美元', 'about US$65 million across four thefts')),
      inc('2018-01',
        T('Coincheck 交易所 NEM 竊案（歸因有爭議）', 'Coincheck exchange NEM theft (attribution disputed)'),
        T('2018-01，日本交易所 Coincheck 被盜走約 5.23 億枚 NEM 代幣，當時約值 5.3 億美元，是當時史上最大的加密貨幣竊案。資安公司 Group-IB 2018-10 的年度報告將此案列為北韓 Lazarus 的攻擊之一。但《朝日新聞》2019-06 報導，Coincheck 員工電腦上找到的惡意程式 Mokes 與 Netwire 曾在俄語駭客論壇流通。這暗示可能是俄羅斯或東歐駭客所為。日本政府未公開歸因，兩種說法均無定論。',
          'In January 2018 the Japanese exchange Coincheck lost about 523 million NEM tokens, then worth about US$530 million and at the time the largest cryptocurrency theft on record. The security firm Group-IB\'s October 2018 annual report counted it among attacks by North Korea\'s Lazarus. But in June 2019 the Asahi Shimbun reported that the malware found on Coincheck staff computers, Mokes and Netwire, had circulated on Russian-language hacker forums, suggesting Russian or Eastern European hackers. The Japanese government has made no public attribution, and neither account is settled.'),
        'disputed',
        ['other-groupib-2018-10-17-crypto', 'other-tnw-2019-06-17-coincheck'],
        T('約 5.3 億美元', 'about US$530 million')),
      inc('2018-02',
        T('平昌冬奧「Olympic Destroyer」攻擊（偽旗，非北韓）', 'Pyeongchang Olympics "Olympic Destroyer" attack (false flag, not North Korea)'),
        T('2018-02-09 平昌冬奧開幕式期間，惡意程式癱瘓了賽會的顯示螢幕、Wi-Fi 與官方網站。最初包括卡巴斯基在內的研究人員根據程式檔裡的開發環境「指紋」，將這次攻擊連結至北韓 Lazarus。卡巴斯基 2018-03 重新檢視後，發現這些指紋是刻意偽造來嫁禍 Lazarus 的「偽旗」，但未指明真正的攻擊者。美國司法部 2020-10 起訴六名俄羅斯軍事情報局（GRU）軍官，英國外交部亦指出這次攻擊被偽裝成中國或北韓駭客所為。這次攻擊常被誤記為北韓行動。',
          'During the opening ceremony of the Pyeongchang Winter Olympics on 9 February 2018, malware knocked out the Games\' display screens, Wi-Fi and official website. Researchers, Kaspersky among them, first linked it to North Korea\'s Lazarus because of a development-environment "fingerprint" in the files. On re-examination in March 2018 Kaspersky found that the fingerprint had been forged to frame Lazarus, a false flag, but did not name the real attacker. In October 2020 the US Justice Department charged six officers of Russia\'s GRU military intelligence. The UK Foreign Office said the attack had been made to look like the work of Chinese or North Korean hackers. The attack is often wrongly remembered as a North Korean operation.'),
        'disputed',
        ['other-kaspersky-2018-03-09-olympic', 'other-aljazeera-2020-10-19-gru']),
      inc('2018-08',
        T('AppleJeus 行動：偽造加密貨幣交易軟體', 'Operation AppleJeus: fake cryptocurrency trading software'),
        T('卡巴斯基 2018-08 揭露，一家亞洲加密貨幣交易所的員工安裝了經電子郵件推薦的交易軟體「Celas Trade Pro」。軟體的更新程式在 Windows 與 macOS 上植入 Lazarus 過去用過的 Fallchill 後門，這是 Lazarus 首次被發現攻擊 Mac。卡巴斯基的歸因根據是與舊樣本相同的金鑰、指揮伺服器與程式路徑。卡巴斯基也表示，無法完全確定開發這套軟體的公司是遭入侵，或由駭客自行成立。美國 CISA 2021-02 的警示將 AppleJeus 系列歸於北韓政府駭客。',
          'In August 2018 Kaspersky reported that an employee of an Asian cryptocurrency exchange had installed a trading program, "Celas Trade Pro", recommended by email. Its updater planted the Fallchill backdoor, previously used by Lazarus, on both Windows and macOS. It was the first time Lazarus was seen targeting Macs. Kaspersky based the attribution on keys, command servers and code paths shared with older samples. It said it could not be fully certain whether the software company had been compromised or was set up by the attackers. A February 2021 CISA advisory attributed the AppleJeus malware family to North Korean government hackers.'),
        'reported',
        ['other-kaspersky-2018-08-23-applejeus', 'other-cisa-aa21-048a']),
      inc('2021-02',
        T('據稱企圖竊取輝瑞新冠疫苗技術', 'Alleged attempt to steal Pfizer COVID-19 vaccine technology'),
        T('南韓國會情報委員會議員河泰慶 2021-02-16 轉述國家情報院的閉門簡報。他表示北韓試圖以網路攻擊取得輝瑞（Pfizer）的新冠疫苗與治療技術，也曾企圖入侵南韓疫苗研發公司。國情院未公開說明攻擊時間、是否成功或由何單位執行，輝瑞也未回應。這是單一議員轉述的說法，暫歸於 Lazarus 這個統稱之下。',
          'On 16 February 2021 Ha Tae-keung, a member of the South Korean National Assembly\'s intelligence committee, relayed a closed-door National Intelligence Service briefing. He said North Korea had tried to obtain Pfizer\'s COVID-19 vaccine and treatment technology through cyberattacks, and had also tried to hack South Korean vaccine developers. The NIS gave no public detail on when, whether it succeeded or which unit was involved, and Pfizer did not comment. It rests on one lawmaker\'s account and is provisionally filed under the Lazarus umbrella.'),
        'reported',
        ['other-koreatimes-2021-02-16-pfizer', 'other-aljazeera-2021-02-17-pfizer']),
      inc('2021-08',
        T('日本 Liquid 交易所竊案', 'Theft from the Japanese exchange Liquid'),
        T('2021-08-19，總部位於日本的交易所 Liquid 的錢包遭入侵，被盜約 9,000 多萬美元的多種加密貨幣。區塊鏈分析公司 Chainalysis 2022-01 的報告指出，洗錢的第一步是在去中心化交易所將代幣換成以太幣，並將這段洗錢過程視為北韓駭客的典型手法，等同將此案歸於北韓。日本政府未就此案公開歸因。',
          'On 19 August 2021 wallets at the Japan-based exchange Liquid were breached and over US$90 million in various cryptocurrencies was stolen. According to a January 2022 report by the blockchain-analysis firm Chainalysis, the first laundering step was to swap the tokens for Ether on decentralised exchanges. Chainalysis used this laundering as a typical example of North Korean hackers\' methods, in effect attributing the theft to North Korea. The Japanese government has made no public attribution of this case.'),
        'reported',
        ['other-securityweek-2022-01-14-chainalysis'],
        T('約 9,100 萬美元（Chainalysis）', 'about US$91 million (Chainalysis)')),
      inc('2022-10',
        T('日本金融廳與警察廳點名 Lazarus 攻擊日本加密資產業者', 'Japan\'s police name Lazarus over attacks on Japanese crypto firms'),
        T('日本金融廳、警察廳與內閣網路安全中心 2022-10-14 聯合發布警示，指出一個被稱為 Lazarus、據稱為北韓當局下屬組織的網路攻擊團體，以加密資產業者為目標。警示指出同類攻擊亦針對日本的加密資產交換業者，並稱「強烈推斷」日本相關業者多年來已成為該團體的攻擊目標。手法包括冒充目標企業高層寄送釣魚信，或以假帳號透過社群網站接觸員工，誘使對方下載惡意程式後入侵網路。警示未公布受害公司與金額。',
          'On 14 October 2022 Japan\'s Financial Services Agency, National Police Agency and National center of Incident readiness and Strategy for Cybersecurity issued a joint alert about a cyberattack group called Lazarus, said to be under North Korean authorities, that targets crypto-asset businesses. The alert said similar attacks had been made on Japanese crypto-asset exchanges and that it was "strongly inferred" that Japanese businesses had been the group\'s targets for several years. The methods include phishing emails posing as executives of the target company and approaches to staff through fake social-media accounts, to get them to download malware and then break into the network. The alert named no victims or amounts.'),
        'confirmed',
        ['other-fsa-jp-2022-10-14-lazarus', 'other-cointelegraph-2022-10-17-npa']),
      inc('2023-11',
        T('Poloniex 交易所熱錢包竊案', 'Poloniex exchange hot-wallet theft'),
        T('2023-11，加密貨幣交易所 Poloniex 的熱錢包私鑰外洩，被盜約 1.26 億美元。區塊鏈研究者與資安公司 Halborn 認為此案像 Lazarus 所為，依據是竊取私鑰掏空熱錢包的手法，以及每種代幣各用一個地址的鏈上行為。這僅是業界分析，並無政府公開歸因。',
          'In November 2023 private keys for the Poloniex exchange\'s hot wallets were compromised and about US$126 million was stolen. Blockchain researchers and the security firm Halborn said it looked like Lazarus, pointing to the method of stealing keys to drain hot wallets and the on-chain habit of using one address per token type. This is industry analysis only, and no government has publicly attributed it.'),
        'reported',
        ['other-halborn-2023-11-17-poloniex'],
        T('約 1.26 億美元', 'about US$126 million')),
      inc('2023-12',
        T('Orbit Chain 跨鏈橋竊案', 'Orbit Chain bridge theft'),
        T('2023-12-31，南韓公司營運的 Orbit Chain 跨鏈橋以太坊金庫被盜約 8,200 萬美元，原因推測是多簽錢包私鑰外洩。營運商已向南韓網路振興院與警方報案。資安公司 Halborn 等業界人士認為手法像 Lazarus，但僅稱「可能」，至今並無政府正式歸因。',
          'On 31 December 2023 the Ethereum vault of the Orbit Chain bridge, run by a South Korean company, was drained of about US$82 million, apparently through compromised multisig keys. The operator reported it to KISA and the police. The security firm Halborn and others said the method resembled Lazarus but only called it a possibility, and no government has made a formal attribution.'),
        'reported',
        ['other-halborn-2024-01-08-orbit'],
        T('約 8,200 萬美元', 'about US$82 million')),
      inc('2023-12',
        T('南韓半導體設備公司遭入侵', 'Breaches of South Korean chip-equipment makers'),
        T('南韓國家情報院 2024-03-04 表示，北韓駭客在 2023-12 與 2024-02 入侵至少兩家南韓半導體設備公司，竊取產品設計圖與廠房照片。駭客利用伺服器上既有的合法工具避開防毒軟體，這種手法稱為「就地取材」。國情院認為北韓可能因制裁無法購得晶片而準備自行生產。國情院未指明為何駭客單位，因此此案暫歸於 Lazarus 這個統稱之下。',
          'On 4 March 2024 South Korea\'s National Intelligence Service said North Korean hackers had broken into at least two South Korean semiconductor-equipment makers in December 2023 and February 2024. They stole product design drawings and photos of facilities. To avoid detection they used legitimate tools already on the servers, a technique known as "living off the land". The NIS believes the North may be preparing to make its own chips because sanctions make them hard to buy. It did not name the unit responsible, so the case is provisionally filed under the Lazarus umbrella.'),
        'reported',
        ['other-therecord-2024-03-04-chips']),
      inc('2025-01',
        T('Phemex 交易所竊案', 'Phemex exchange theft'),
        T('2025-01-23，總部位於新加坡的交易所 Phemex 多條鏈上的熱錢包同時被掏空，損失超過 7,000 萬美元。一名化名的鏈上調查者認為手法與北韓駭客過去的攻擊相似，另一名不具名研究者則聯想到 FBI 歸於 TraderTraitor 的 DMM 竊案。但報導本身僅稱「可能」，另有研究者僅稱是「慣犯」所為，並未指向北韓。目前並無政府公開歸因。',
          'On 23 January 2025 hot wallets on several blockchains at the Singapore-based exchange Phemex were drained at once, with losses above US$70 million. A pseudonymous on-chain investigator said the method resembled earlier North Korean attacks. An unnamed researcher compared it to the DMM theft the FBI attributes to TraderTraitor. But the reporting itself says only "possibly", and another researcher would say only that it was a group that had done this before, without naming North Korea. No government has publicly attributed it.'),
        'reported',
        ['other-theblock-2025-01-23-phemex'],
        T('超過 7,000 萬美元', 'over US$70 million'))
    ],
    legal: [
      lg('advisory', 'Japan FSA / NPA / NISC joint alert on Lazarus attacks against crypto-asset businesses', '2022-10-14', 'Japan',
        ['other-fsa-jp-2022-10-14-lazarus', 'other-cointelegraph-2022-10-17-npa'],
        T('日本金融廳、警察廳與內閣網路安全中心公開點名 Lazarus 攻擊日本加密資產業者，呼籲離線保管私鑰、勿隨意開啟附件。', 'Japan\'s Financial Services Agency, National Police Agency and National center of Incident readiness and Strategy for Cybersecurity publicly named Lazarus as attacking Japanese crypto-asset firms and urged them to keep private keys offline and not open attachments carelessly.'))
    ]
  });

  P('apt38-bluenoroff', {
    incidents: [
      inc('2021-11',
        T('bZx 去中心化金融平台竊案', 'bZx DeFi platform theft'),
        T('2021-11-05，bZx 一名開發者收到夾帶惡意巨集的 Word 釣魚信，錢包助記詞與兩把私鑰因此被竊。攻擊者藉此掏空 bZx 在 Polygon 與 BNB 鏈上的資金，損失約 5,500 萬美元。資安公司卡巴斯基 2021-11-12 將此案歸於 BlueNoroff。這是單一廠商的判斷，並無政府公開歸因。',
          'On 5 November 2021 a bZx developer received a phishing email with a malicious macro in a Word file. His wallet recovery phrase and two private keys were stolen and used to drain bZx\'s funds on Polygon and BNB Chain, a loss of about US$55 million. The security firm Kaspersky attributed the theft to BlueNoroff on 12 November 2021. This is one vendor\'s judgement, with no public government attribution.'),
        'reported',
        ['other-therecord-2021-11-06-bzx'],
        T('約 5,500 萬美元', 'about US$55 million'))
    ]
  });

  P('kimsuky', {
    incidents: [
      inc('2021-05',
        T('韓國原子力研究院（KAERI）遭入侵', 'Breach of the Korea Atomic Energy Research Institute (KAERI)'),
        T('2021-05-14 起，攻擊者利用 VPN 伺服器漏洞進入南韓國營的韓國原子力研究院內網，約 12 天後遭封鎖。國會情報委員會議員河泰慶公開此事，並引用南韓資安公司 IssueMakersLab 的分析，指入侵使用的 13 個 IP 中有一個連到 Kimsuky 的基礎設施。國情院向議員簡報時也認為是北韓所為，並稱技術資料未外洩。研究院起初否認遭駭，受到批評。',
          'From 14 May 2021 attackers used a VPN-server flaw to get into the internal network of the state-run Korea Atomic Energy Research Institute and were blocked about 12 days later. Lawmaker Ha Tae-keung of the intelligence committee made it public. He cited analysis by the South Korean security firm IssueMakersLab that one of 13 IP addresses used was linked to Kimsuky infrastructure. The NIS also told lawmakers it believed North Korea was behind it and that no technical data had leaked. The institute was criticised for first denying it had been hacked.'),
        'reported',
        ['other-therecord-2021-06-19-kaeri', 'other-joongang-2021-07-08-kaeri']),
      inc('2021-06',
        T('韓國航空宇宙產業（KAI）遭入侵', 'Breach of Korea Aerospace Industries (KAI)'),
        T('2021-06-30，南韓軍機製造商韓國航空宇宙產業證實系統遭駭並報警。國防部防衛事業廳也確認有入侵企圖，但未說明攻擊者與是否外洩。議員河泰慶指稱是北韓 Kimsuky 所為，目標可能是 KF-21 戰機資料。同一時期大宇造船海洋也遭入侵企圖，他與部分官員懷疑與北韓想取得核動力潛艦技術有關。歸於 Kimsuky 的說法主要來自這位議員。',
          'On 30 June 2021 the South Korean military-aircraft maker KAI confirmed its systems had been hacked and asked police to investigate. The Defense Acquisition Program Administration confirmed a hacking attempt but did not name the attacker or say whether data leaked. Lawmaker Ha Tae-keung said North Korea\'s Kimsuky was responsible and was probably after KF-21 fighter data. Around the same time the shipbuilder DSME also faced intrusion attempts, which he and some officials linked to North Korea\'s interest in nuclear-submarine technology. The Kimsuky attribution rests mainly on this lawmaker.'),
        'reported',
        ['other-joongang-2021-06-30-kai', 'other-joongang-2021-07-08-kaeri']),
      inc('2021-05',
        T('首爾大學醫院病患資料外洩', 'Seoul National University Hospital data theft'),
        T('2021-05 至 06 月，首爾大學醫院內網被入侵，約 83 萬名病患與 1.7 萬名現任及前任員工的個資外洩。南韓警察廳 2023-05 調查近兩年後宣布是北韓所為，依據是入侵手法、與北韓駭客相關的 IP、網站註冊資料與北韓用語。媒體普遍報為 Kimsuky，但一名警官表示分析由民間資安公司進行，「無法確定 Kimsuky 就是幕後主使」。',
          'From May to June 2021 the internal network of Seoul National University Hospital was breached and personal data of about 830,000 patients and 17,000 current and former staff was stolen. In May 2023, after nearly two years of investigation, South Korea\'s National Police Agency said North Korea was responsible. It cited intrusion techniques, IP addresses tied to North Korean hackers, website registration details and North Korean vocabulary. The media widely named Kimsuky, but one officer said the analysis was done by a private security firm and "it cannot be said with certainty that Kimsuky is the real mastermind".'),
        'reported',
        ['dailynk-2023-05-15-snuh'],
        T('約 83 萬名病患個資', 'personal data of about 830,000 patients'))
    ]
  });

  /* =====================================================================
   * Part 2 — background for thin organs
   * ===================================================================== */

  /* ---------- State Affairs Commission ---------- */
  DPRK.addFacts('sac', {
    founded: '2016-06',
    more: T('國務委員會是 2016-06-29 最高人民會議修憲後設立的最高國家指導機關。它取代原本以軍事為主的國防委員會，管轄範圍擴及所有國務。金正恩任委員長，下設分管軍事、黨務與政府的副委員長。聯合國制裁名單形容國務委員會指導軍事、國防與安全事務，包括採購。委員會本身不直接進行網路行動，但國家保衛省、國防省等派出 IT 工作者或駭客的機關隸屬其下。2025 年的多邊制裁監督報告的組織圖亦將原子能工業省列於其下，南韓統一部 2026 年的北韓權力機構圖則將原子能工業省列於內閣之下。美國財政部 2017-06 將國務委員會認定為北韓政府的一部分。',
      'The State Affairs Commission is the supreme state guidance body created by the Supreme People\'s Assembly on 29 June 2016. It replaced the military-centred National Defence Commission and covers all state affairs. Kim Jong Un chairs it, with vice-chairmen for military, party and government business. The UN sanctions list describes it as directing military, defence and security affairs, including procurement. It does not run cyber operations itself. But ministries under it, among them State Security and National Defence, send out IT workers or hackers. The organisation chart in the 2025 multilateral sanctions-monitoring report also places the Ministry of Atomic Energy Industry under it, while South Korea\'s Unification Ministry chart of North Korean power structures for 2026 places that ministry under the Cabinet. In June 2017 the US Treasury identified it as part of the North Korean government.'),
    sources: ['other-spacewar-2016-06-30-sac', 'other-columbia-kls-sac', 'unsc-1718-list', 'ofac-2017-06-01-sm0099', 'msmt-2025-2', 'other-unikorea-2026-power-chart']
  });
  P('sac', {
    timeline: [
      tl('2026-03', '第 15 屆最高人民會議第 1 次會議將國務委員會由 7 人擴編為 11 人，金正恩續任委員長，趙甬元任第一副委員長，金與正不再列名。',
        'The first session of the 15th Supreme People\'s Assembly enlarges the commission from 7 to 11 members. Kim Jong Un stays chairman, Jo Yong Won becomes first vice-chairman and Kim Yo Jong is dropped.',
        'reported', ['dailynk-2026-03-26-sac', 'other-newsis-2026-03-24-spa'])
    ],
    legal: [
      lg('sanction', 'OFAC identification of the State Affairs Commission as part of the Government of North Korea (E.O. 13722)', '2017-06-01', 'US',
        ['ofac-2017-06-01-sm0099'],
        T('美國財政部依第 13722 號行政命令，認定這個由金正恩主持的最高政策指導機關屬北韓政府，其在美資產一律凍結。', 'The US Treasury identified the commission, "a supreme policy guidance organ chaired by Kim Jong Un", as part of the North Korean government under E.O. 13722, blocking its property in US jurisdiction.'))
    ],
    people: [
      person('Ri Yong Mu', T('國務委員會副委員長（聯合國名單註記 2022-01 死亡）', 'Vice-chairman of the State Affairs Commission (UN list notes his death in January 2022)'), 'sanctioned', ['unsc-1718-list', 'ofac-2016-03-02-jl0372']),
      person('Pak To Chun', T('前國務委員會委員、前勞動黨軍需工業部書記（聯合國名單註記 2022-07 死亡）', 'Former State Affairs Commission member and former Munitions Industry Department secretary (UN list notes his death in July 2022)'), 'sanctioned', ['unsc-1718-list'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['other-newsis-2026-03-24-spa'])]
  });

  /* ---------- Ministry of Public / Social Security ---------- */
  DPRK.addFacts('mps', {
    founded: '1945-10',
    more: T('社會安全省為北韓的警察機關，負責維持社會秩序、監控居民與外國訪客。前身是 1945-10-29 成立的保安局。之後多次在獨立部會與內務機關之間改隸、改名：1972 年稱社會安全部、2000 年人民保安省、2010 年人民保安部，2020 年改回社會安全省。美國財政部 2016-07 以人權侵害為由制裁社會安全省，指其經營警察署與審訊拘留設施。派出 IT 工作者的鴨綠江技術開發公司也由社會安全省經營。',
      'This is North Korea\'s police ministry, responsible for public order and watching residents and foreign visitors. It began as a security bureau founded on 29 October 1945. Since then it has moved repeatedly between independent-ministry and interior-ministry status under changing names. It was the Ministry of Social Safety in 1972, People\'s Security in 2000 (as a ministry) and 2010 (as a department), and from 2020 Social Security again. The US Treasury sanctioned it in July 2016 over human-rights abuses, saying it runs police stations and interrogation detention centres. It runs the Amnokgang Technology Development Corporation, which sends out IT workers.'),
    sources: ['other-encykorea-mps', 'ofac-2016-07-06-jl0506']
  });
  P('mps', {
    timeline: [
      tl('2020-05-28', '朝鮮中央電視台首次出現「社會安全省」新名稱。Daily NK 認為改名是為了與國家保衛省分工：前者監視一般居民，後者負責反間諜。',
        'The new name "Ministry of Social Security" is first seen on North Korean state TV. Daily NK reads it as separating roles from the Ministry of State Security: watching the general population versus counter-espionage.',
        'reported', ['other-nknews-2020-06-03-mps', 'dailynk-2020-06-16-mps-rename']),
      tl('2026-03-22', '第 15 屆最高人民會議第 1 次會議首日，將社會安全省由國務委員會直屬改為內閣機關。金正恩在施政演說中表示將導入「警察制度」，並將社會安全省轄下的社會安全軍改編為警察武力。南韓統一部 2026 年的北韓權力機構圖已將社會安全省列於內閣之下。',
        'On the first day of the first session of the 15th Supreme People\'s Assembly, the Ministry of Social Security is moved from direct subordination to the State Affairs Commission into the Cabinet. In his policy speech Kim Jong Un says a "police system" will be introduced and the ministry\'s Social Security Forces will be turned into a police force. South Korea\'s Unification Ministry chart of North Korean power structures for 2026 lists the ministry under the Cabinet.',
        'confirmed', ['other-newsis-2026-03-24-spa', 'other-unikorea-2026-power-chart'])
    ],
    legal: [
      lg('sanction', 'OFAC designation of the Ministry of People\'s Security and its Correctional Bureau (E.O. 13722, human rights)', '2016-07-06', 'US',
        ['ofac-2016-07-06-jl0506'],
        T('美國財政部以人權侵害為由制裁人民保安省及其教化局與部長。', 'The US Treasury sanctioned the ministry, its Correctional Bureau and its minister over human-rights abuses.'))
    ],
    people: [
      person('Choe Pu Il', T('人民保安相（部長）', 'Minister of People\'s Security'), 'sanctioned', ['ofac-2016-07-06-jl0506']),
      person('Choe Chang Pong', T('人民保安省偵查局長', 'Director, Investigations Bureau, Ministry of People\'s Security'), 'sanctioned', ['ofac-2016-07-06-jl0506']),
      person('Kang Pil Hun', T('人民保安省政治局長', 'Director, General Political Bureau of the Ministry of People\'s Security'), 'sanctioned', ['ofac-2017-01-11-jl0699']),
      person('Ri Yong Gil', T('社會安全相（部長），歐盟 2021-03 依全球人權制裁機制列名', 'Minister of Social Security, listed by the EU under its global human-rights sanctions regime in March 2021'), 'sanctioned', ['other-euronews-2021-03-24-eu'])
    ]
  });

  /* ---------- Ministry of State Security ---------- */
  DPRK.addFacts('mss', {
    founded: '1973',
    more: T('國家保衛省是北韓的秘密警察與反間諜機關。職責包括調查政治犯、管理政治犯收容所、反間諜、管控邊境與港口、在海外蒐集情報，並負責保衛領導人。1973 年從社會安全部分出成立，1982 年起直屬最高領導人。名稱多次更動，先後稱國家保衛部、國家安全保衛部，2016 年起稱國家保衛省，2026 年初再改名為「國家情報局」。美國財政部 2016-07 以酷刑與非人道對待被拘留者為由制裁國家保衛省，並稱金正恩直接領導此省。',
      'The Ministry of State Security is North Korea\'s secret police and counter-intelligence service. It investigates political crimes, runs the political prison camps, hunts spies, controls borders and ports, gathers intelligence abroad and guards the leadership. It was split off from the public-security ministry in 1973 and answered directly to the top leader from 1982. Its name changed several times, from State Political Security Department to State Security Department and, from 2016, Ministry of State Security. In early 2026 it was renamed again as a "national intelligence" agency. In July 2016 the US Treasury sanctioned it for torture and inhumane treatment of detainees and said Kim Jong Un leads it directly.'),
    sources: ['other-encykorea-mss', 'ofac-2016-07-06-jl0506']
  });
  P('mss', {
    timeline: [
      tl('2016-07-06', '美國財政部以人權侵害為由制裁國家保衛省及其監獄局。', 'The US Treasury sanctions the ministry and its Prisons Bureau over human-rights abuses.', 'confirmed', ['ofac-2016-07-06-jl0506']),
      tl('2026-03', '國家保衛省改名為「國家情報局」（국가정보국），英文譯名不一。南韓統一部的北韓權力機構圖將國家情報局列於國務委員會之下，局長為李昌大，圖上已無國家保衛省。該圖註明反映 2026-03-22～23 最高人民會議與 2026-06 勞動黨中央全體會議的結果，但未載改名日期。日本 2026 年版防衛白書亦提及「国家情報局」，同樣未註明改名的日期。改名的時點有兩種說法。YTN 2026-03-24 與 Daily NK 2026-03-31 的報導指出，改名是在 2026-03 的第 15 屆最高人民會議第 1 次會議期間。Daily NK 2026-04-06 的另一篇報導則稱是在 2026-02 的第 9 次黨代會。該篇報導另引述咸鏡北道的匿名消息來源指出，各道、市、郡的「保衛部」亦改稱「情報部」。',
        'The Ministry of State Security is renamed as a "national intelligence" agency (국가정보국), though English renderings vary. South Korea\'s Unification Ministry chart of North Korean power structures lists the National Intelligence Agency under the State Affairs Commission, with Ri Chang Dae as its head, and no longer shows the Ministry of State Security. The chart says it reflects the Supreme People\'s Assembly session of 22–23 March 2026 and the party Central Committee plenary meeting of June 2026, but gives no date for the change. Japan\'s 2026 defence white paper also refers to the agency by its new name, likewise without a date. There are two accounts of when it was made. YTN on 24 March 2026 and a Daily NK report of 31 March 2026 say it came during the first session of the 15th Supreme People\'s Assembly in March 2026. Another Daily NK report, of 6 April 2026, says it came at the 9th Party Congress in February 2026. That report also cites an anonymous source in North Hamgyong province as saying the provincial, city and county security departments have been renamed information departments.',
        'confirmed', ['other-unikorea-2026-power-chart', { id: 'other-mod-japan-2026-dwp', loc: 'p. 217' }, 'other-ytn-2026-03-24-nia', 'dailynk-2026-03-31-nia', 'dailynk-2026-04-06-nia', 'other-newsis-2026-03-24-spa', 'other-koreaherald-2026-07-22-nia'])
    ],
    legal: [
      lg('sanction', 'OFAC designation of the Ministry of State Security and its Prisons Bureau (E.O. 13722, human rights)', '2016-07-06', 'US',
        ['ofac-2016-07-06-jl0506'],
        T('美國財政部指國家保衛省對被拘留者施以酷刑與非人道對待，依人權理由制裁。', 'The US Treasury said the ministry tortures and mistreats detainees and sanctioned it on human-rights grounds.'))
    ],
    people: [
      person('Kim Won Hong', T('國家保衛相（部長）；美國 2017-01、歐盟 2016-05 制裁', 'Minister of State Security; sanctioned by the US (January 2017) and the EU (May 2016)'), 'sanctioned', ['ofac-2017-01-11-jl0699', 'other-eu-2016-849-annex-ii']),
      person('Jong Kyong Thaek', T('國家保衛相（部長）；美國 2018-12、歐盟 2021-03 制裁', 'Minister of State Security; sanctioned by the US (December 2018) and the EU (March 2021)'), 'sanctioned', ['ofac-2018-12-10-sm568', 'other-euronews-2021-03-24-eu']),
      person('Kang Song Nam', T('國家保衛省局長', 'Bureau director, Ministry of State Security'), 'sanctioned', ['ofac-2016-07-06-jl0506']),
      person('Ri Won Ho', T('國家保衛省官員（聯合國 KPi.033）', 'Ministry of State Security official (UN KPi.033)'), 'sanctioned', ['unsc-1718-list']),
      person('Jo Yong Chol', T('國家保衛省官員（聯合國 KPi.034）', 'Ministry of State Security official (UN KPi.034)'), 'sanctioned', ['unsc-1718-list'])
    ],
    intel: [
      { date: '2026-07', sources: ['other-koreaherald-2026-07-22-nia'], see: 'rgb',
        summary: T('據《韓國先驅報》轉述，KINU 研究員洪珉的報告指出，改名後的國家情報局負責反間諜與國內情報等防禦性情報，攻勢情報則由偵察情報總局負責。', 'According to the Korea Herald, a report by KINU researcher Hong Min says the renamed agency handles defensive intelligence such as counter-intelligence and domestic intelligence, while offensive intelligence falls to the General Reconnaissance Information Bureau.') }
    ]
  });

  /* ---------- Cabinet ---------- */
  DPRK.addFacts('cabinet', {
    more: T('內閣是北韓的行政機關，由總理領導，負責經濟與一般行政，1998 年以前稱「政務院」。軍隊與國家安全機關不屬內閣管轄：人民武力部與公安部門早在 1982-04 即從政務院分出，直接對最高領導人負責。在網路與資訊領域，內閣主管基礎建設與研發，例如電子工業省、郵電省與中央科學技術通報社。2026-03，警察機關社會安全省改隸內閣。',
      'The Cabinet is North Korea\'s administrative branch, running the economy and general government under the premier. Before 1998 it was called the State Administration Council. The armed forces and security services are outside it: the armed-forces and public-security ministries were separated from it as early as April 1982 and answer directly to the top leader. In the cyber and IT field the Cabinet handles infrastructure and research, through the electronics and posts-and-telecommunications ministries and the Central Scientific and Technological Information Agency. In March 2026 the police ministry, the Ministry of Social Security, was moved under it.'),
    sources: ['other-fas-ndc', 'other-newsis-2026-03-24-spa', 'other-csis-2015-nk-cyber-ops']
  });
  P('cabinet', {
    timeline: [
      tl('1982-04', '人民武力部與公安部門從內閣的前身政務院分出，僅對國家主席負責。', 'The armed-forces and public-security ministries are separated from the State Administration Council, the Cabinet\'s predecessor, and answer to the President alone.', 'reported', ['other-fas-ndc']),
      tl('2026-03-22', '社會安全省從國務委員會直屬改為內閣機關。', 'The Ministry of Social Security is moved from the State Affairs Commission to the Cabinet.', 'reported', ['other-newsis-2026-03-24-spa'])
    ]
  });

  /* ---------- National Defence Commission ---------- */
  DPRK.addFacts('ndc', {
    founded: '1972',
    more: T('國防委員會原是 1972 年憲法下中央人民委員會內的國防部門，1992-04 修憲後獨立，1993-04 起由金正日任委員長。1998-09 的憲法廢除國家主席，將國防委員會提升為「國家最高機關」，金正日藉此統治。美國財政部 2016-03-02 制裁國防委員會，稱其為北韓最高政策決定機關，並指金正恩以第一委員長身分下令 2016-01-06 的核試。國防委員會 2016-06 由國務委員會取代，當年監督的國家安全保衛部與人民保安部均設有網路相關單位。',
      'The National Defence Commission began as a defence body inside the Central People\'s Committee under the 1972 constitution. It became independent in the April 1992 revision and was chaired by Kim Jong Il from April 1993. The September 1998 constitution abolished the presidency and made the commission the "highest" state organ, through which Kim Jong Il ruled. The US Treasury sanctioned it on 2 March 2016, calling it the country\'s supreme policy-making organisation and saying Kim Jong Un ordered the 6 January 2016 nuclear test as its first chairman. It was replaced by the State Affairs Commission in June 2016. The security ministries it oversaw had cyber-related units.'),
    sources: ['other-fas-ndc', 'other-columbia-kls-1998', 'ofac-2016-03-02-jl0372']
  });
  P('ndc', {
    timeline: [
      tl('1992-04', '修憲使國防委員會成為獨立機關。', 'A constitutional revision makes the commission an independent body.', 'reported', ['other-fas-ndc']),
      tl('1998-09-05', '第 10 屆最高人民會議修憲，將國防委員會提升為國家最高機關。', 'The 10th Supreme People\'s Assembly raises the commission to the top organ of the state.', 'reported', ['other-fas-ndc', 'other-columbia-kls-1998'])
    ],
    legal: [
      lg('sanction', 'OFAC designation of the National Defence Commission (E.O. 13687)', '2016-03-02', 'US', ['ofac-2016-03-02-jl0372'],
        T('美國財政部制裁國防委員會及三名副委員長。', 'The US Treasury designated the commission and three of its vice-chairmen.'))
    ],
    people: [
      person('Hwang Pyong So', T('國防委員會副委員長、人民軍總政治局長', 'NDC vice-chairman and director of the KPA General Political Bureau'), 'sanctioned', ['ofac-2016-03-02-jl0372']),
      person('O Kuk Ryol', T('國防委員會副委員長（前勞動黨作戰部長）', 'NDC vice-chairman (former director of the KWP Operations Department)'), 'sanctioned', ['ofac-2016-03-02-jl0372', 'other-eu-2010-329-annex-v']),
      person('Ri Yong Mu', T('國防委員會副委員長', 'NDC vice-chairman'), 'sanctioned', ['ofac-2016-03-02-jl0372']),
      person('Paek Se Bong', T('前國防委員會委員、前第二經濟委員會委員長', 'Former NDC member and former chairman of the Second Economic Committee'), 'sanctioned', ['unsc-1718-list'])
    ]
  });

  /* ---------- KWP Operations Department / Office 35 / KPA Reconnaissance Bureau ---------- */
  DPRK.addFacts('operations-dept', {
    more: T('作戰部是勞動黨對南工作部門之一，負責派遣間諜與特工潛入南韓、訓練滲透人員與執行海外人力情報。2009-02 作戰部與 35 號室、人民軍偵察局合併為偵察總局，原有人員成為偵察總局第 1 局。作戰部本身並非網路單位，但其下的聯絡所後來被描述為以網路手段支援與南韓間諜網的聯繫。培養駭客的牡丹峰大學也曾由作戰部直接管理。長年擔任部長的吳克烈後來任國防委員會副委員長，受美國與歐盟制裁。',
      'The Operations Department was one of the Workers\' Party\'s departments for work against the South: sending spies and agents into South Korea, training infiltrators and running human intelligence abroad. In February 2009 it was merged with Office 35 and the KPA Reconnaissance Bureau into the RGB, its staff becoming the RGB\'s 1st Bureau. It was not a cyber unit itself. But its liaison offices were later described as using cyber means to keep contact with spy networks in the South, and it reportedly ran Moranbong University directly to train hackers. O Kuk-ryol, its long-time director, later became NDC vice-chairman and is sanctioned by the US and EU.'),
    sources: ['unsc-1718-list', 'dailynk-2009-07-13-moranbong']
  });
  P('operations-dept', {
    people: [
      person('O Kuk Ryol', T('前勞動黨作戰部長（1989–2009），後任國防委員會副委員長', 'Former director of the KWP Operations Department (1989–2009), later NDC vice-chairman'), 'sanctioned', ['ofac-2016-03-02-jl0372', 'other-eu-2010-329-annex-v'])
    ]
  });
  DPRK.addFacts('office-35', {
    more: T('35 號室（又稱對外情報調查部）是勞動黨負責海外情報的部門，以綁架、暗殺與秘密行動聞名。2009 年併入偵察總局後改編為何局，各方說法不同。南韓統一研究院（KINU）2015 年的研究指出，35 號室成為負責海外偵察的第 5 局，並將 1987 年大韓航空 858 號班機爆炸案歸於這條系譜。CSIS 與 HRNK 則認為它成了第 3 局。編號的爭議見各局的說明。',
      'Office 35 (also called the Foreign Intelligence Investigation Department) was the Workers\' Party\'s overseas-intelligence department, known for abductions, assassinations and covert action. Sources differ on which bureau it became after its 2009 merger into the RGB. A 2015 study by the Korea Institute for National Unification (KINU) says it became the 5th Bureau, responsible for overseas reconnaissance, and traces the 1987 bombing of Korean Air Flight 858 to this lineage. CSIS and HRNK instead say it became the 3rd Bureau. For the numbering dispute, see the individual bureaus.'),
    sources: ['other-kinu-2015-co15-04', 'other-hrnk-2026-rgb']
  });
  DPRK.addFacts('kpa-recon-bureau', {
    more: T('人民軍偵察局是軍方的偵察與特種作戰機關，1968 年青瓦台突襲與 1983 年仰光爆炸案均出自該局。2009-02 併入偵察總局後的去向有兩種說法：KINU 認為原有功能分散到第 1 局與第 5 局，其他研究者則認為偵察局成了第 2 局。後來的偵察總局總長金英哲曾任其副局長，2010 年起受美國制裁。',
      'The KPA Reconnaissance Bureau was the army\'s reconnaissance and special-operations organ, behind the 1968 Blue House raid and the 1983 Rangoon bombing. It was folded into the RGB in February 2009. KINU says its functions were split between the 1st and 5th Bureaus, while other researchers say it became the 2nd Bureau. Kim Yong Chol, its former deputy director and later RGB chief, has been sanctioned by the US since 2010.'),
    sources: ['other-kinu-2015-co15-04', 'ofac-2010-08-30-sdn']
  });
  P('kpa-recon-bureau', {
    people: [
      person('Kim Yong Chol', T('前人民軍偵察局副局長，2009 年起任偵察總局總長；美國 2010-08 依第 13551 號行政命令制裁', 'Former deputy director, later RGB chief from 2009; designated by the US under E.O. 13551 in August 2010'), 'sanctioned', ['ofac-2010-08-30-sdn', 'ofac-2010-08-30-factsheet'])
    ]
  });

  /* ---------- RGB bureaus ---------- */
  var RGB_NUMBERING = T('各來源對偵察總局各局的編號說法不一。KINU（2015）與 2025 年的多邊制裁監督報告均將技術偵察局列為第 3 局。HRNK（2026）則稱技術偵察局是第 5 局，第 3 局是前 35 號室。Mandiant（2022）將第 3 局標為「對外情報」。KINU 甚至指出偵察總局僅有 4–5 個局。',
    'Sources disagree on how the RGB\'s bureaus are numbered. KINU (2015) and the 2025 multilateral sanctions-monitoring report both make the Technical Reconnaissance Bureau the 3rd Bureau. HRNK (2026) calls the Technical Reconnaissance Bureau the 5th and says the 3rd is the former Office 35. Mandiant (2022) labels the 3rd "Foreign Intelligence". KINU even says the RGB has only four or five bureaus.');
  // the full comparison sits on the 3rd Bureau; the 5th and 6th Bureau panels point to it instead of repeating it
  function RGB_NUMBERING_SEE() {
    var x = intel('2026', T('各來源對偵察總局各局的編號互相矛盾，該局的範圍也因此不確定。各家說法整理於',
      'Sources number the RGB\'s bureaus differently, so the scope of this bureau is uncertain too. Who says what is set out under'),
      ['other-kinu-2015-co15-04', 'other-hrnk-2026-rgb']);
    x.see = 'third-bureau';
    return x;
  }

  DPRK.addFacts('rgb-1st-bureau', {
    more: T('第 1 局由勞動黨作戰部改編，主要任務是滲透南韓。KINU 稱之為「戰鬥偵察局」。HRNK 稱之為「陸海偵察局」，估計約 5,000 人，以「聯絡所」編組，例如負責後勤與偽鈔的 314 聯絡所，以及 414 聯絡所。HRNK 引述一項資料指出 414 聯絡所也訓練駭客，但此點並無其他佐證。局長吳正國 2016-07 遭美國制裁，美國財政部指出他負責對南滲透行動。',
      'The 1st Bureau grew out of the KWP Operations Department, and its main task is infiltrating South Korea. KINU calls it the "Combat Reconnaissance Bureau". HRNK calls it the "Land-Sea Reconnaissance Bureau", with some 5,000 personnel organised into "liaison stations" such as Station 314, which handles logistics and counterfeit dollars, and Station 414. HRNK cites one source saying the 414 also trains hackers, which is not otherwise corroborated. Its director O Chong Kuk was sanctioned by the US in July 2016. Treasury said he was in charge of infiltration operations into the South.'),
    sources: ['other-kinu-2015-co15-04', 'other-hrnk-2026-rgb', 'ofac-2016-07-06-jl0506']
  });
  P('rgb-1st-bureau', {
    legal: [
      lg('sanction', 'OFAC designation of O Chong Kuk, Director of the RGB First Bureau (E.O. 13687)', '2016-07-06', 'US', ['ofac-2016-07-06-jl0506'],
        T('美國制裁的是局長個人，而非第 1 局本身。', 'The US designated the bureau\'s director personally, not the bureau itself.'))
    ],
    people: [
      person('O Chong Kuk', T('偵察總局第 1 局局長，負責對南滲透行動', 'Director of the RGB First Bureau, in charge of infiltration operations into South Korea'), 'sanctioned', ['ofac-2016-07-06-jl0506'])
    ],
    locations: [
      loc(T('開城、海州、南浦、清津（滲透基地）', 'Kaesong, Haeju, Nampo and Chongjin (infiltration bases)'), ['other-hrnk-2026-rgb'], T('依 HRNK 2026 年報告。', 'Per HRNK\'s 2026 report.'))
    ],
    intel: [
      intel('2015', T('KINU 將 1996 年江陵潛艇滲透案歸於第 1 局，HRNK 則歸於第 2 局。', 'KINU credits the 1996 Gangneung submarine infiltration to the 1st Bureau, while HRNK credits it to the 2nd.'), ['other-kinu-2015-co15-04', 'other-hrnk-2026-rgb'])
    ]
  });

  DPRK.addFacts('rgb-2nd-bureau', {
    more: T('第 2 局一般認為承接人民軍偵察局的偵察與特種作戰任務。HRNK 估計約 4,500 人，下轄七個偵察營，任務之一是蒐集南韓通訊與反情報體系的弱點。也有資料稱第 2 局是戰時破壞南韓核電與化學設施的單位。本局與網路行動的直接關聯並無公開證據。',
      'The 2nd Bureau is generally said to have inherited the KPA Reconnaissance Bureau\'s reconnaissance and special-operations missions. HRNK estimates about 4,500 personnel in seven reconnaissance battalions. One of their tasks is gathering information on weaknesses in South Korea\'s communications and counter-intelligence. Other accounts describe it as the unit that would sabotage South Korean nuclear and chemical plants in wartime. There is no public evidence of a direct cyber role.'),
    sources: ['other-hrnk-2026-rgb', 'other-kinu-2015-co15-04']
  });
  P('rgb-2nd-bureau', {
    locations: [loc(T('清津、元山、海州、南浦（海上單位）', 'Chongjin, Wonsan, Haeju and Nampo (seaborne units)'), ['other-hrnk-2026-rgb'])]
  });

  DPRK.addFacts('rgb-5th-bureau', {
    more: T('第 5 局的職能有爭議。聯合國、美國與歐盟制裁名單均將局長趙日宇描述為負責海外諜報與對外情報蒐集。KINU 也稱第 5 局為由 35 號室改編的「海外偵察局」。Mandiant 則將第 5 局標為「南北事務」，並將 Kimsuky 歸於此局。HRNK 則指出第 5 局即為技術偵察局。第 5 局的名稱沿用 Mandiant 的「南北事務」，與官方制裁文件的描述不同。',
      'The 5th Bureau\'s role is disputed. UN, US and EU sanctions listings all describe its director Cho Il U as in charge of overseas espionage and foreign intelligence collection. KINU likewise calls it the "Overseas Reconnaissance Bureau" descended from Office 35. Mandiant, however, labels it "Inter-Korean Affairs" and places Kimsuky there. HRNK says the 5th Bureau is the Technical Reconnaissance Bureau. The bureau\'s name follows Mandiant\'s "inter-Korean affairs" label, which differs from how the official sanctions documents describe it.'),
    sources: ['unsc-1718-list', 'other-kinu-2015-co15-04', 'other-hrnk-2026-rgb']
  });
  P('rgb-5th-bureau', {
    legal: [
      lg('sanction', 'OFAC designation of Cho Il U, Director of the RGB Fifth Bureau (E.O. 13687)', '2016-07-06', 'US', ['ofac-2016-07-06-jl0506'],
        T('美國財政部稱他協助監視在中國的脫北者藏身處。', 'Treasury said he helped monitor defectors\' hiding places in China.')),
      lg('sanction', 'UN 1718 Committee listing of Cho Il U (KPi.040)', '2017-06-02', 'UN', ['unsc-1718-list'],
        T('聯合國名單稱他是第 5 局局長，被認為負責海外諜報與對外情報蒐集。', 'The UN list calls him Director of the Fifth Bureau, believed to be in charge of overseas espionage and foreign intelligence collection.')),
      lg('sanction', 'EU listing of Cho Il U (Council Implementing Decision (CFSP) 2017/975)', '2017-06-08', 'EU', ['other-eu-2017-975'])
    ],
    people: [
      person('Cho Il U', T('偵察總局第 5 局局長（聯合國 KPi.040；美國、歐盟亦制裁）', 'Director of the RGB Fifth Bureau (UN KPi.040; also sanctioned by the US and EU)'), 'sanctioned', ['unsc-1718-list', 'ofac-2016-07-06-jl0506', 'other-eu-2017-975'])
    ],
    intel: [
      RGB_NUMBERING_SEE()
    ]
  });

  DPRK.addFacts('rgb-6th-bureau', {
    more: T('HRNK 2026 年的報告將第 6 局描述為支援局，下轄多個聯絡所。128 聯絡所負責無線電干擾、攔截解密外國情報通訊與駭客攻擊。772 聯絡所即「91 偵察駭客部隊」。121 聯絡所負責沿軍事分界線干擾 GPS。這與 CSIS 引述的「技術局」說法相近但不完全一致。',
      'HRNK\'s 2026 report describes the 6th Bureau as a support bureau with several liaison stations. Station 128 handles radio jamming, intercepting and decrypting foreign intelligence traffic, and hacking. Station 772 is the "91st Reconnaissance Hacking Unit". Station 121 jams GPS along the Military Demarcation Line. This is close to, but not the same as, the "technical bureau" description CSIS cites.'),
    sources: ['other-hrnk-2026-rgb']
  });
  P('rgb-6th-bureau', {
    locations: [loc(T('南浦（121 聯絡所總部）、海州、開城', 'Nampo (Station 121 headquarters), Haeju, Kaesong'), ['other-hrnk-2026-rgb'])],
    intel: [RGB_NUMBERING_SEE()]
  });

  DPRK.addFacts('third-bureau', {
    more: T('KINU（2015）稱第 3 局為「技術偵察局」，集中了北韓最頂尖的網路攻擊人員。這些人多出身金星中學，在總參謀部指揮自動化大學（美林）或偵察總局的牡丹峰大學受訓。派駐海外的人員從北京、瀋陽發動攻擊，也從事電話詐騙以賺取外匯。美國財政部 2023 年指出第 3 局主導北韓攻擊性網路戰術與工具的開發，下設多個與 Lazarus 有關的部門。HRNK 指出第 3 局舊稱「電子偵察局」，Daily NK 則稱該局又名「網路指導局」或 121 局。',
      'KINU (2015) calls the 3rd Bureau the "Technical Reconnaissance Bureau", home to North Korea\'s top cyber-attack specialists. Many come from Kumsong middle school and train at the General Staff\'s Command Automation University (Mirim) or the RGB\'s Moranbong University. Staff posted abroad attack from Beijing and Shenyang and run phone scams for foreign currency. The US Treasury said in 2023 that the bureau leads the development of offensive cyber tactics and tools and runs several departments linked to Lazarus. HRNK says it was once called the "Electronic Reconnaissance Bureau". Daily NK says it is also known as the "cyber guidance bureau" or Bureau 121.'),
    sources: ['other-kinu-2015-co15-04', 'ofac-2023-05-23', 'other-hrnk-2026-rgb', 'dailynk-2020-09-23-rgb']
  });
  P('third-bureau', {
    locations: [
      loc(T('北京', 'Beijing'), ['other-kinu-2015-co15-04'], T('KINU 稱海外人員從此地發動攻擊。', 'KINU says staff abroad operate from here.')),
      loc(T('瀋陽', 'Shenyang'), ['other-kinu-2015-co15-04'], T('KINU 稱海外人員從此地發動攻擊。', 'KINU says staff abroad operate from here.'))
    ],
    intel: [intel('2026', RGB_NUMBERING, ['other-kinu-2015-co15-04', 'other-hrnk-2026-rgb', 'mandiant-2022-not-so-lazarus', 'msmt-2025-2'])]
  });

  /* ---------- Liaison offices ---------- */
  DPRK.addFacts('liaison-414', {
    more: T('414 聯絡所在偵察總局成立前即為勞動黨作戰部的情報支援單位。CSIS 指出 414 聯絡所負責與南韓境內間諜網通訊、監視南韓執法與安全機關，並認為將其視為主要網路單位是誇大。HRNK 則指出該所提供偽鈔、身分證件、通訊器材與武器，並引述一項資料稱其訓練駭客。各方對其隸屬也看法不同：2025 年的多邊制裁監督報告將其列於第 3 局之下，CSIS 與 HRNK 則列於第 1 局之下。',
      'The 414 Liaison Office was an intelligence-support unit of the KWP Operations Department before the RGB existed. CSIS says it handled communications with spy networks in South Korea and surveillance of South Korean law-enforcement and security agencies. CSIS calls it an overstatement to treat it as a major cyber unit. HRNK says it supplies counterfeit dollars, identity papers, communications equipment and weapons, and cites one source saying it trains hackers. Sources also differ on where it sits: the 2025 multilateral sanctions-monitoring report places it under the 3rd Bureau, while CSIS and HRNK place it under the 1st.'),
    sources: ['other-csis-2015-nk-cyber-ops', 'other-hrnk-2026-rgb']
  });
  P('liaison-414', {
    intel: [intel('2017-11', T('RFA 引述金興光，列出約 2013 年前後新設的偵察總局網路支援單位「413 聯絡所」。這是否即為 414 聯絡所，或僅為筆誤，無法確認。', 'RFA, citing Kim Heung-kwang, lists a "413 Liaison Office" among RGB cyber-support units created around 2013. Whether this is the 414 or a typo cannot be confirmed.'), ['other-rfa-2017-11-22-units'])]
  });
  DPRK.addFacts('liaison-722', {
    more: T('722 聯絡所的公開資料幾乎僅來自 2025 年的多邊制裁監督報告，其他公開來源查無此番號。HRNK 提到的 91 偵察駭客部隊是「772 聯絡所」，番號不同，不應混為一談。722 聯絡所的意義在於顯示「接案 IT 工作」與「駭客行動」在同一單位裡結合。',
      'Almost everything public about the 722 Liaison Office comes from the 2025 multilateral sanctions-monitoring report, and no other open source found uses this number. The 91st reconnaissance hacking unit that HRNK describes is "Liaison Station 772", a different number, and should not be conflated with it. The 722\'s significance is that it shows freelance IT work and hacking combined in one unit.'),
    sources: ['msmt-2025-2', 'other-hrnk-2026-rgb']
  });

  /* ---------- No. 91 Office ---------- */
  DPRK.addFacts('unit-91', {
    more: T('91 號室的來源互相矛盾。RFA 引述前北韓電腦教授金興光向南韓國會國防委員會提交的報告，指出「91 所」約 2013 年在金正恩時代成立。報告稱其任務是攻擊韓國水力原子力、國防部等封閉網路，並竊取大規模殺傷性武器與先進國防技術。東亞論壇的文章則指出，91 號室 2014 年起向先進國家竊取核武與長程飛彈所需技術。上級單位也說法不一。Daily NK 引述瑞典斯德哥爾摩國際和平研究所（SIPRI），將 91 號室列於技術偵察局即 121 局之下。HRNK 則認為該室即為第 6 局的 772 聯絡所。',
      'Sources on the No. 91 Office conflict. RFA cites a report by former North Korean computer professor Kim Heung-kwang to the South Korean National Assembly\'s defence committee. It says "Office 91" was created around 2013 under Kim Jong Un. Its mission was to attack closed networks such as Korea Hydro & Nuclear Power and the Ministry of National Defense, and to steal weapons-of-mass-destruction and advanced defence technology. An East Asia Forum article says it has been acquiring technology for nuclear and long-range missile development from advanced countries since 2014. Its parent is also disputed. Daily NK, citing SIPRI, places it under Bureau 121, the Technical Reconnaissance Bureau, while HRNK says it is Liaison Station 772 of the 6th Bureau.'),
    sources: ['other-rfa-2017-11-22-units', 'other-eaf-2020-09-24-raska', 'dailynk-2020-09-23-rgb', 'other-hrnk-2026-rgb']
  });
  P('unit-91', {
    timeline: [
      tl('2013', '成立時間說法不一。RFA 轉述金興光的說法，91 所約在此時成立，但 HP 2014 年的報告已將其列為偵察總局單位。', 'The founding date is disputed. Kim Heung-kwang, as relayed by RFA, says Office 91 is set up around now, but HP\'s 2014 report already lists it as an RGB unit.', 'disputed', ['other-rfa-2017-11-22-units', 'hp-2014-profiling-an-enigma'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['hp-2014-profiling-an-enigma'])]
  });

  /* ---------- Computer Technology Research Lab ---------- */
  DPRK.addFacts('computer-tech-research-lab', {
    more: T('電腦技術研究所最後一次在公開場合被提到，是 2013-03-20 國情院院長的國會人事聽證會，正值 3·20 網路攻擊當天。CSIS 指出無法得知該所是否仍存在、是否已遭合併，或僅為某單位的掩護名稱。CSIS 引述 New Focus 未經查證的說法，指研究所位於平壤大同江區朝鮮中央通訊社總部後方。',
      'Its last public mention was the NIS director\'s confirmation hearing on 20 March 2013, the day of the DarkSeoul attacks. CSIS says it is unknown whether it still exists, was merged or is a cover name. CSIS cites an unverified New Focus claim that it sits behind the KCNA headquarters in Pyongyang\'s Taedonggang district.'),
    sources: ['other-csis-2015-nk-cyber-ops']
  });
  P('computer-tech-research-lab', {
    locations: [loc(T('平壤', 'Pyongyang'), ['other-csis-2015-nk-cyber-ops'], T('New Focus 的說法，未經查證。', 'New Focus\'s claim, unverified.'))]
  });

  /* ---------- GSD cyber bodies ---------- */
  DPRK.addFacts('command-automation-bureau', {
    more: T('指揮自動化局是總參謀部負責軍事資訊化與網路作戰的部門，負責開發網路作戰程式，並將網路能力整合至一般戰爭計畫。HRNK 將指揮自動化局與偵察總局、統一戰線部並列為監督北韓網路行動的三個機關。美林大學（指揮自動化大學）為本局與偵察總局培訓人才。CSIS 引述北韓情報網（NKIS）指出，總參謀部 2014-02-21 至 03-04 舉行首次全軍網路指揮控制整合演習。東亞論壇則稱總參謀部 2016 年新設 C4I 部門。這兩件事與本局的關係都未經證實。',
      'The Command Automation Bureau is the General Staff\'s department for military computerisation and cyber operations. It develops cyber-warfare programs and builds cyber capabilities into general war plans. HRNK names it alongside the RGB and the United Front Department as one of three bodies overseeing North Korean cyber operations. Mirim (the Command Automation University) trains personnel for it and for the RGB. CSIS, citing North Korea Intellectual Solidarity (NKIS), says the General Staff held its first army-wide exercise integrating cyber command and control from 21 February to 4 March 2014. East Asia Forum says the General Staff set up a new C4I department in 2016. How either relates to this bureau is unconfirmed.'),
    sources: ['other-hrnk-2026-rgb', 'other-kinu-2015-co15-04', 'other-csis-2015-nk-cyber-ops', 'other-eaf-2020-09-24-raska']
  });
  var HRNK_UNITS = function (n, zhTask, enTask, size) {
    return intel('2026', T('隸屬有爭議。HRNK 稱之為「第 ' + n + ' 技術偵察站」，負責' + zhTask + '，約 ' + size + ' 名軍官，隸屬偵察總局技術偵察局／110 研究所。CSIS 引述 KINU 2009 年的報告，則將其列於總參謀部指揮自動化局之下。',
      'Its parent is disputed. HRNK calls it the "' + n + 'th Technical Reconnaissance Station", handling ' + enTask + ' with about ' + size + ' officers, under the RGB\'s Technical Reconnaissance Bureau / 110 Research Center. CSIS, citing a 2009 KINU report, places it under the General Staff\'s Command Automation Bureau.'), ['other-hrnk-2026-rgb', 'other-csis-2015-nk-cyber-ops']);
  };
  P('unit-31', { intel: [HRNK_UNITS(31, '開發駭客程式', 'hacking-program development', '50–60')] });
  P('unit-32', { intel: [HRNK_UNITS(32, '開發軍事相關程式', 'military-related program development', '50–60')] });
  P('unit-56', { intel: [HRNK_UNITS(56, '開發指揮通訊程式', 'command-and-communications program development', '60–70')] });
  ['unit-31', 'unit-32', 'unit-56'].forEach(function (id) {
    DPRK.addFacts(id, {
      more: T('該部隊為指揮自動化系統下的程式開發單位，屬於軍方而非偵察總局的網路能力。然而其隸屬總參謀部或偵察總局，來源說法不同，詳見外部情資。公開資料僅有人數與任務，並無可歸於該單位的具體攻擊事件。',
        'This is a software-development unit in the command-automation system, part of the military\'s cyber capability rather than the RGB\'s. Sources disagree, though, on whether it belongs to the General Staff or the RGB, as the intelligence notes show. Public sources give only its size and mission, and no specific attack has been attributed to it.'),
      sources: ['other-hrnk-2026-rgb']
    });
  });

  DPRK.addFacts('ew-bureau', {
    founded: '1986',
    more: T('電子戰局負責人民軍的無線電干擾與訊號情報。CSIS 引述南韓國防部 2005 年的簡報，指出其下轄一個電子戰團、每個前線軍團各一個營，以及平壤–元山線以南的數十個電子戰哨所。電子戰局最廣為人知的行動是干擾南韓的 GPS 與雷達。這屬於電子戰而非網路入侵，但電子戰局與網路單位同在總參謀部下，並互相配合。',
      'The Electronic Warfare Bureau runs the KPA\'s jamming and signals intelligence. CSIS, citing a 2005 South Korean defence-ministry briefing, says it has one EW regiment, a battalion for each forward corps and dozens of EW posts south of the Pyongyang–Wonsan line. Its best-known actions, jamming South Korean GPS and radar, are electronic warfare rather than computer intrusion. But it sits with the cyber units under the General Staff and works alongside them.'),
    sources: ['other-csis-2015-nk-cyber-ops']
  });
  P('ew-bureau', {
    timeline: [
      tl('2010-08', '南韓西部出現 GPS 干擾。', 'GPS disruption is reported in western South Korea.', 'reported', ['other-csis-2015-nk-cyber-ops']),
      tl('2010-11-23', '延坪島砲擊時，南韓的反砲兵雷達遭干擾，50 發反擊砲彈中 35 發落海。', 'During the Yeonpyeong shelling a South Korean counter-battery radar is jammed, and 35 of 50 return rounds fall into the sea.', 'reported', ['other-csis-2015-nk-cyber-ops']),
      tl('2011-03', 'GPS 干擾，時間與美韓聯合演習重疊。', 'GPS jamming coincides with a joint US–South Korean exercise.', 'reported', ['other-csis-2015-nk-cyber-ops', 'hp-2014-profiling-an-enigma']),
      tl('2012-04-28', '持續至 2012-05-14 的 GPS 干擾。', 'GPS jamming that lasts until 14 May 2012.', 'reported', ['other-csis-2015-nk-cyber-ops'])
    ],
    locations: [
      loc(T('平壤', 'Pyongyang'), ['army-atp-7-100-2-2020'], T('美軍 ATP 7-100.2 稱電子戰干擾團在平壤，但將其列於 121 局之下。', 'ATP 7-100.2 places the EW jamming regiment in Pyongyang, though it lists it under Bureau 121.')),
      loc(T('南浦', 'Nampo'), ['other-csis-2015-nk-cyber-ops'], T('CSIS 引述一名脫北者的說法，人民軍在祥原與南浦各有一個電子戰旅。', 'CSIS cites a defector who said the KPA has EW brigades at Sangwon and Nampo.'))
    ]
  });

  DPRK.addFacts('enemy-collapse-bureau', {
    more: T('敵軍瓦解工作局又稱 563 軍部隊，規模不大，卻據說由中將或上將領導。戰時任務是假扮南韓軍人滲透南方、擾亂作戰。國情院院長在 2013-11 的國會聽證中將敵工局與總政治局宣傳鼓動部分開討論。網路心理戰單位 204 部隊傳統上被列於敵工局之下。',
      'It is also known as Army Unit 563 and, though small, is reportedly headed by a lieutenant general or general. Its wartime task is infiltrating the South disguised as South Korean troops to disrupt operations. At a November 2013 National Assembly hearing the NIS director treated it as separate from the General Political Bureau\'s Propaganda and Agitation Department. The online psychological-warfare Unit 204 is traditionally placed under it.'),
    sources: ['other-csis-2015-nk-cyber-ops']
  });

  /* ---------- Research Center 227 / Bureau 325 ---------- */
  P('rc-227', {
    timeline: [
      tl('2025-03-09', '據 Daily NK 匿名消息，「最高司令官」2025-02 下旬下令，命令經作戰局轉至偵察總局參謀部，正式籌建工作於此日開始。初期招募約 90 名主要大學頂尖畢業生與博士。',
        'According to an anonymous Daily NK source, the "Supreme Commander" gave the order in late February 2025, and it passed via the Operations Bureau to the RGB staff department. Formal set-up work began on this day, starting with about 90 top graduates and doctoral holders from leading universities.',
        'reported', ['dailynk-2025-03-lab227'])
    ],
    intel: [intel('2025-03', T('Daily NK 稱 227 研究所全天候運作，即時處理偵察總局海外駭客團隊傳回的資訊。所內人員是自行開發攻擊工具的研發者，而非實際執行攻擊的駭客，與既有研究所分開。僅有單一匿名來源。', 'Daily NK says it runs around the clock to process information from RGB hacking teams abroad in real time. Its staff are in-house developers of attack tools rather than field operators, separate from existing institutes. Single anonymous source.'), ['dailynk-2025-03-lab227'])],
    locations: [loc(T('平壤', 'Pyongyang'), ['dailynk-2025-03-lab227'])]
  });
  DPRK.addFacts('bureau-325', {
    founded: '2021-01',
    more: T('Daily NK 2021-02 報導，325 局在第 8 次黨代會前夕的 2021-01-03 成立。325 局名義上屬偵察總局，實際直接向金正恩報告，任務是竊取新冠病毒與疫苗資料，以及主要國家的科技與金融資訊。據稱有五個研究室：兩個在國內，約 800 人，負責處理竊得資料；三個在海外，負責實際入侵。Mandiant 認為 325 局對應業界追蹤的「CERIUM」活動，並懷疑 TEMP.Hermit 與 Kimsuky 成員被調入。這些說法僅有單一匿名媒體來源，Mandiant 2023 年也稱之為「據稱的」偵察總局單位。',
      'Daily NK reported in February 2021 that Bureau 325 was set up on 3 January 2021, just before the 8th Party Congress. Nominally under the RGB, it reports directly to Kim Jong Un. Its mission is stealing COVID-19 and vaccine data plus science, technology and financial information from major countries. It reportedly has five labs: two in North Korea, with about 800 staff processing stolen data, and three abroad doing the actual intrusions. Mandiant links it to activity tracked as "CERIUM" and suspects members of TEMP.Hermit and Kimsuky were drafted in. These claims rest on a single anonymous media source, and Mandiant in 2023 calls it an "alleged" RGB bureau.'),
    sources: ['dailynk-2021-02-05-bureau-325', 'mandiant-2022-not-so-lazarus', 'mandiant-2023-structure']
  });

  /* ---------- Party bodies ---------- */
  DPRK.addFacts('kwp-cc', {
    more: T('勞動黨中央委員會是執政黨的中樞，下設組織指導部、宣傳鼓動部、軍需工業部、科學教育部、39 號室等部門，以及負責軍事政策、指導國防工業的中央軍事委員會。美國 2016-03 的第 13722 號行政命令直接以「北韓政府與朝鮮勞動黨」為制裁對象。聯合國 2017-09 將中央軍事委員會、組織指導部與宣傳鼓動部列入制裁名單。黨的軍需工業部透過 313 總局等單位、科學教育部透過平壤資訊技術局，均派出 IT 工作者。2026-02 舉行第 9 次黨代會。',
      'The Central Committee is the core of the ruling party. Its departments include Organisation and Guidance, Propaganda and Agitation, Munitions Industry, Science and Education and Office 39, and it has a Central Military Commission that sets military policy and directs the defence industry. The US Executive Order 13722 of March 2016 targets "the Government of North Korea and the Workers\' Party of Korea" outright. In September 2017 the UN listed the Central Military Commission, the Organisation and Guidance Department and the Propaganda and Agitation Department. Two party departments send out IT workers: Munitions Industry, through the 313 General Bureau and others, and Science and Education, through the Pyongyang IT Bureau. The 9th Party Congress was held in February 2026.'),
    sources: ['ofac-2016-03-16-recent', 'unsc-1718-list', 'dailynk-2026-03-26-sac']
  });
  P('kwp-cc', {
    legal: [
      lg('sanction', 'E.O. 13722 "Blocking Property of the Government of North Korea and the Workers\' Party of Korea"', '2016-03-16', 'US', ['ofac-2016-03-16-recent'],
        T('美國行政命令凍結北韓政府與勞動黨在美資產，同日也將宣傳鼓動部列入制裁。', 'A US executive order blocks the property of the North Korean government and the Workers\' Party. The Propaganda and Agitation Department was listed the same day.')),
      lg('sanction', 'OFAC designation of the Organisation and Guidance Department (E.O. 13687)', '2016-07-06', 'US', ['ofac-2016-07-06-jl0506']),
      lg('sanction', 'UN 1718 Committee listing of the Central Military Commission (KPe.051), Organisation and Guidance Department (KPe.052) and Propaganda and Agitation Department (KPe.053)', '2017-09-11', 'UN', ['unsc-1718-list'],
        T('聯合國名單稱中央軍事委員會與國務委員會協同指導國防工業。', 'The UN list says the Central Military Commission directs the defence industry together with the State Affairs Commission.'))
    ],
    people: [
      person('Choe Ryong Hae', T('勞動黨組織指導部長（美國 2018-12 制裁時的職務）', 'Director of the Organisation and Guidance Department (at the time of US designation, December 2018)'), 'sanctioned', ['ofac-2018-12-10-sm568']),
      person('Jo Yong Won', T('組織指導部副部長，後任黨書記（聯合國 KPi.043）', 'Vice-director, later secretary and chief, Organisation and Guidance Department (UN KPi.043)'), 'sanctioned', ['unsc-1718-list', 'ofac-2017-01-11-jl0699']),
      person('Choe Hwi', T('宣傳鼓動部第一副部長（聯合國 KPi.042）', 'First vice-director, Propaganda and Agitation Department (UN KPi.042)'), 'sanctioned', ['unsc-1718-list'])
    ]
  });

  DPRK.addFacts('ufd', {
    dissolved: '2024',
    more: T('統一戰線部負責對南統戰、扶植親北團體與管理南北對話。南韓統一部 2024-05-21 表示，統戰部已在 2024 年初被撤銷，功能降格移入「黨中央委員會第 10 局」，但對南心理戰「沒有改變」。這是北韓 2023 年底提出「敵對兩國論」之後的調整。2026-04-07 北韓公布前統戰部長張今哲任外務省第一副相兼「第 10 局」局長，韓聯社解讀為對南業務已併入外務省。前部長金英哲也曾任偵察總局總長，受美國與歐盟制裁。',
      'The United Front Department ran united-front work toward the South, fostering pro-North groups and managing inter-Korean dialogue. South Korea\'s Unification Ministry said on 21 May 2024 that it had been abolished in early 2024 and its functions downgraded into the "10th Bureau of the Party Central Committee". Psychological warfare against the South, it said, continues "without change". The change followed the "two hostile states" line adopted in late 2023. On 7 April 2026 North Korea named former department head Jang Kum Chol first vice foreign minister and head of the ministry\'s "Tenth Department". Yonhap reads this as confirming the inter-Korean functions were folded into the Foreign Ministry. A former director, Kim Yong Chol, who was also once RGB chief, is sanctioned by the US and EU.'),
    sources: ['other-asiae-2024-05-21-ufd', 'other-koreatimes-2026-04-08-ufd']
  });
  P('ufd', {
    timeline: [
      tl('2024-05-21', '南韓統一部表示統一戰線部已撤銷，功能移入黨中央委員會第 10 局。', 'South Korea\'s Unification Ministry says the department has been abolished and its functions moved to the Party Central Committee\'s 10th Bureau.', 'reported', ['other-asiae-2024-05-21-ufd']),
      tl('2026-04-07', '前統戰部長張今哲被任命為外務省第一副相兼第 10 局長。', 'Former department head Jang Kum Chol is named first vice foreign minister and head of the ministry\'s Tenth Department.', 'reported', ['other-koreatimes-2026-04-08-ufd'])
    ],
    people: [
      person('Kim Yong Chol', T('前統一戰線部長、前偵察總局總長；美國 2010-08、歐盟 2011-12 制裁', 'Former UFD director and former RGB chief; sanctioned by the US (August 2010) and the EU (December 2011)'), 'sanctioned', ['ofac-2010-08-30-sdn', 'other-eu-2016-849-annex-ii'])
    ]
  });

  DPRK.addFacts('bureau-225', {
    more: T('225 局的系譜是「對外聯絡部 → 社會文化部 → 225 局」，現稱「文化交流局」。Daily NK 指出 225 局 2009 年改隸內閣並更名，負責在南韓吸收親北組織、將人員滲透至政黨與公民團體。NewDaily 則形容它是勞動黨下的機關。2023 年南韓調查機關指出，文化交流局的工作人員曾指揮昌原與濟州的地下組織。225 局是傳統間諜機關，而非網路單位。',
      'Bureau 225\'s lineage runs from the International Liaison Department through the Social and Cultural Department to Bureau 225, and it is now called the Cultural Exchange Bureau. Daily NK says it was placed under the Cabinet and renamed Bureau 225 in 2009, recruiting pro-North groups in South Korea and planting people in political parties and civic groups. NewDaily describes it as a party body. In 2023 South Korean investigators said a Cultural Exchange Bureau operative had directed underground cells in Changwon and Jeju. It is a traditional espionage body, not a cyber unit.'),
    sources: ['dailynk-2025-03-20-covert', 'other-newdaily-2023-01-16-225']
  });
  P('bureau-225', {
    timeline: [tl('2009', '據 Daily NK，對外聯絡部改隸內閣並更名為 225 局。另有來源稱 225 局屬於黨。', 'Per Daily NK, the International Liaison Department is placed under the Cabinet and renamed Bureau 225. Another source describes it as a party body.', 'disputed', ['dailynk-2025-03-20-covert', 'other-newdaily-2023-01-16-225'])]
  });

  DPRK.addFacts('office-39', {
    founded: '1974',
    more: T('39 號室是勞動黨為最高領導人管理私人金庫、賺取外匯的部門。RFA 報導，39 號室 1974 年為鞏固金正日的權力基礎而設立，隸屬中央委員會財政經理部，掌管大成銀行與旗下約 120 家貿易公司的大成總貿易會社。美國財政部 2010 年指出 39 號室透過非法經濟活動支持北韓領導層。聯合國將大成銀行、大成總貿易會社、高麗銀行等相關機構列入制裁。',
      'Office 39 is the party department that manages the top leader\'s private funds and earns foreign currency. RFA reports it was set up in 1974 to build Kim Jong Il\'s power base. It controls Daesong Bank and the Korea Daesong General Trading Corporation, which has about 120 trading companies, and sits under the Central Committee\'s Finance and Accounting Department. The US Treasury said in 2010 that it supports the leadership partly through illicit economic activity. The UN has listed related bodies such as Korea Daesong Bank, Korea Daesong General Trading Corporation and Koryo Bank.'),
    sources: ['other-rfa-2010-02-08-office39', 'ofac-2010-08-30-factsheet', 'unsc-1718-list']
  });
  P('office-39', {
    legal: [
      lg('sanction', 'UN 1718 Committee listing of Korea Daesong Bank (KPe.035) and Korea Daesong General Trading Corporation (KPe.042)', '2016-11-30', 'UN', ['unsc-1718-list'],
        T('聯合國稱大成銀行由 39 號室擁有與控制。', 'The UN says Korea Daesong Bank is owned and controlled by Office 39.'))
    ],
    people: [
      person('Kim Tong Un', T('前 39 號室室長（2010-02 去職），歐盟制裁', 'Former director of Office 39 (removed February 2010), EU-sanctioned'), 'sanctioned', ['other-eu-2010-329-annex-v']),
      person('Jon Il Chun', T('2010-02 起任 39 號室室長，歐盟制裁', 'Director of Office 39 from February 2010, EU-sanctioned'), 'sanctioned', ['other-eu-2010-329-annex-v', 'other-rfa-2010-02-08-office39'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['unsc-1718-list'])]
  });

  DPRK.addFacts('mid', {
    more: T('軍需工業部（舊稱機械工業部）是勞動黨主管軍工的部門。聯合國名單指出軍需工業部監督大浦洞 2 號飛彈開發、武器生產與研發以及核計畫，第二經濟委員會與第二自然科學院均隸屬其下。美國 2010 年依防擴散命令制裁軍需工業部，財政部 2016 年並指出海外勞工的部分收入流向該部。軍需工業部與網路的關聯在於 IT 工作者：313 總局、75 指導局均為其下屬單位。',
      'The Munitions Industry Department (formerly the Machine Industry Department) is the party department in charge of arms industries. The UN list says it oversees Taepodong-2 development, weapons production and R&D and the nuclear programme, with the Second Economic Committee and the Second Academy of Natural Sciences beneath it. The US sanctioned it under its non-proliferation order in 2010. Treasury said in 2016 that some revenue from overseas labourers goes to it. Its cyber link is IT workers: the 313 General Bureau and 75 Guidance Bureau sit under it.'),
    sources: ['unsc-1718-list', 'ofac-2016-12-02-jl0677']
  });
  P('mid', {
    people: [
      person('Ri Man Gon', T('前軍需工業部長（聯合國 KPi.026）', 'Former director of the Munitions Industry Department (UN KPi.026)'), 'sanctioned', ['unsc-1718-list', 'ofac-2016-03-02-jl0372']),
      person('Ri Pyong Chol', T('前軍需工業部第一副部長、黨中央軍事委員會副委員長（聯合國 KPi.076）', 'Former first vice-director of the department and vice-chairman of the Central Military Commission (UN KPi.076)'), 'sanctioned', ['unsc-1718-list', 'ofac-2017-12-26-recent']),
      person('Kim Jong Sik', T('軍需工業部副部長（聯合國 KPi.066）', 'Deputy director of the department (UN KPi.066)'), 'sanctioned', ['unsc-1718-list', 'ofac-2017-12-26-recent']),
      person('Pak To Chun', T('前軍需工業部書記（聯合國 KPi.050）', 'Former secretary for the department (UN KPi.050)'), 'sanctioned', ['unsc-1718-list']),
      person('Yu Jin', T('前軍需工業部長；美國 2022-12、歐盟 2022-04 制裁', 'Former director of the department; sanctioned by the US (December 2022) and the EU (April 2022)'), 'sanctioned', ['ofac-2022-12-01-jy1134']),
      person('Jon Il Ho', T('前軍需工業部副部長；美國 2022-12、歐盟 2022-04 制裁', 'Former vice-director; sanctioned by the US (December 2022) and the EU (April 2022)'), 'sanctioned', ['ofac-2022-12-01-jy1134'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['unsc-1718-list'])]
  });

  DPRK.addFacts('maei', {
    founded: '2013',
    more: T('原子能工業省 2013 年由原子能總局改組而成，負責核武計畫的日常運作並主管寧邊核子研究中心，李濟善 2014-04 起任首長。美國 2016-03 依防擴散命令制裁原子能工業省。美國 2022 年的 IT 工作者指引與 2024 年的起訴書，均將原子能工業省列為派遣 IT 工作者的機關之一。',
      'The Ministry of Atomic Energy Industry was created in 2013 out of the General Bureau of Atomic Energy. It runs the nuclear weapons programme day to day and directs the Yongbyon nuclear research centre, and Ri Je-son became its head in April 2014. The US sanctioned it under its non-proliferation order in March 2016. The 2022 US IT-worker guidance and a 2024 US indictment both list it among the bodies that send out IT workers.'),
    sources: ['unsc-1718-list', 'ofac-2016-03-02-jl0372', 'other-2022-05-16-it-advisory', 'doj-2024-12-11-silverstar']
  });
  P('maei', {
    people: [
      person('Ri Je-son', T('前原子能工業相、前原子能總局長（聯合國 KPi.002）', 'Former Minister of Atomic Energy Industry and former director of the General Bureau of Atomic Energy (UN KPi.002)'), 'sanctioned', ['unsc-1718-list', 'ofac-2010-08-30-sdn']),
      person('Kim Se Gon', T('代表原子能工業省行事（聯合國 KPi.032）', 'Acts on behalf of the ministry (UN KPi.032)'), 'sanctioned', ['unsc-1718-list', 'ofac-2016-12-02-jl0677'])
    ],
    locations: [
      loc(T('平壤', 'Pyongyang'), ['unsc-1718-list']),
      loc(T('寧邊', 'Yongbyon'), ['unsc-1718-list'], T('核子研究中心所在地。', 'Site of the nuclear research centre.'))
    ]
  });

  DPRK.addFacts('mnd', {
    more: T('國防省（2020 年前稱人民武力省）負責人民軍的一般行政與後勤，1982-04 從政務院分出，直接對最高領導人負責。美國財政部 2017-06 認定國防省屬北韓政府、對人民軍有行政權。在網路與 IT 方面，國防省下屬的 53 局與 61 局等單位經營掩護公司、派出 IT 工作者。2026-08 原總政治局長金成基接任國防相。',
      'The Ministry of National Defence (the Ministry of People\'s Armed Forces before 2020) handles the KPA\'s general administration and logistics. It was separated from the State Administration Council in April 1982 to answer directly to the top leader. In June 2017 the US Treasury identified it as part of the government with administrative authority over the KPA. On the cyber and IT side, subordinate bodies such as Bureaus 53 and 61 run front companies and send out IT workers. In August 2026 Kim Song-gi, previously head of the army\'s political bureau, became defence minister.'),
    sources: ['unsc-1718-list', 'other-fas-ndc', 'ofac-2017-06-01-sm0099', 'reuters-2026-08-30-defence-minister']
  });
  P('mnd', {
    legal: [
      lg('sanction', 'OFAC identification of the Ministry of People\'s Armed Forces as part of the Government of North Korea (E.O. 13722)', '2017-06-01', 'US', ['ofac-2017-06-01-sm0099'])
    ],
    timeline: [
      tl('2026-08-29', '第 9 屆黨中央軍事委員會第 2 次擴大會議任命金成基為國防相。', 'The 2nd plenary meeting of the 9th Central Military Commission names Kim Song-gi defence minister.', 'reported', ['reuters-2026-08-30-defence-minister'])
    ],
    people: [
      person('Pak Yong Sik', T('人民武力相（美國 2016-03 制裁；聯合國 KPi.063）', 'Minister of People\'s Armed Forces (US-designated March 2016; UN KPi.063)'), 'sanctioned', ['ofac-2016-03-02-jl0372', 'unsc-1718-list']),
      person('Ro Kwang Chol', T('國防相（2024-10 起）；美國 2024-12 制裁', 'Minister of National Defence from October 2024; US-designated December 2024'), 'sanctioned', ['ofac-2024-12-16-jy2751']),
      person('Kim Yong Chun', T('前人民武力相、國防委員會副委員長，歐盟制裁', 'Former Minister of People\'s Armed Forces and NDC vice-chairman, EU-sanctioned'), 'sanctioned', ['other-eu-2010-329-annex-v'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['unsc-1718-list'])]
  });

  DPRK.addFacts('sans', {
    more: T('第二自然科學院（又稱國防科學院）是北韓研發飛彈與可能核武等先進武器的國家級機構，利用檀君貿易等下屬公司從海外取得技術。聯合國名單指出第二自然科學院隸屬軍需工業部。美國 2010 年、聯合國 2013 年先後制裁第二自然科學院。聯合國另將「國防科學院」單獨列名，並註明兩者互為別名。學院的外事局在寮國派駐 IT 工作者。',
      'The Second Academy of Natural Sciences (also called the Academy of National Defence Science) is the national body that develops advanced weapons, including missiles and probably nuclear weapons. It uses subordinate firms such as Tangun Trading to acquire technology abroad. The UN list says it sits under the Munitions Industry Department. The US sanctioned it in 2010 and the UN in 2013. The UN also lists the "Academy of National Defence Science" separately, cross-referenced as an alias. Its Foreign Affairs Bureau posts IT workers in Laos.'),
    sources: ['unsc-1718-list', 'ofac-2010-08-30-sdn']
  });
  P('sans', {
    legal: [
      lg('sanction', 'OFAC / State Department designation of the Second Academy of Natural Sciences (E.O. 13382)', '2010-08-30', 'US', ['ofac-2010-08-30-sdn']),
      lg('sanction', 'UN 1718 Committee listing of the Academy of National Defense Science (KPe.021)', '2016-03-02', 'UN', ['unsc-1718-list', 'ofac-2016-03-02-jl0372'],
        T('聯合國將國防科學院另列一筆，並註明第二自然科學院（KPe.018）為其別名。', 'The UN lists the Academy of National Defence Science separately and gives the Second Academy of Natural Sciences (KPe.018) as an alias.'))
    ],
    people: [
      person('Choe Chun Sik', T('前第二自然科學院院長、前長程飛彈計畫負責人（聯合國 KPi.013）', 'Former director of the academy and former head of the long-range missile programme (UN KPi.013)'), 'sanctioned', ['unsc-1718-list', 'ofac-2016-03-02-jl0372']),
      person('Jang Chang Ha', T('第二自然科學院院長（聯合國 KPi.037）', 'President of the academy (UN KPi.037)'), 'sanctioned', ['unsc-1718-list', 'ofac-2016-12-02-jl0677'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['unsc-1718-list'])]
  });

  DPRK.addFacts('kpa-gpb', {
    more: T('總政治局是人民軍內負責政治工作與思想監督的機關，控制各級軍官的政治教育與人事。美國財政部稱總政治局為「美國已制裁」的機關。多任局長受美國制裁，例如 2016-03 的黃炳瑞與 2022-12 的金秀吉。2026-08 局長金成基轉任國防相。總政治局不應與人民保安省內同名的「政治局」混淆。',
      'The General Political Bureau is the KPA\'s organ for political work and ideological supervision, controlling officers\' political education and appointments. The US Treasury calls it "U.S.-designated". Several of its directors are sanctioned by the US, such as Hwang Pyong So in March 2016 and Kim Su Gil in December 2022. In August 2026 its director Kim Song-gi became defence minister. It should not be confused with the "General Political Bureau" inside the Ministry of People\'s Security.'),
    sources: ['ofac-2022-12-01-jy1134', 'ofac-2016-03-02-jl0372', 'reuters-2026-08-30-defence-minister']
  });
  P('kpa-gpb', {
    people: [
      person('Hwang Pyong So', T('總政治局長、國防委員會副委員長（美國 2016-03 制裁）', 'Director of the General Political Bureau and NDC vice-chairman (US-designated March 2016)'), 'sanctioned', ['ofac-2016-03-02-jl0372'])
    ]
  });

  DPRK.addFacts('gsd', {
    more: T('總參謀部是人民軍的作戰指揮機關，負責兵力運用與作戰計畫，在最高司令部之下、國防省之外運作。在網路領域，總參謀部直轄指揮自動化局、電子戰局等軍事網路與電子戰單位。偵察總局與總參謀部的關係，在編制上與實際運作上並不相同。HRNK 2026 年的報告指出，偵察總局編制上隸屬總參謀部，局長兼任副總參謀長，但直接向金正恩報告。CSIS 2015 年的報告則認為偵察總局不在總參謀部的指揮體系內，有直通最高層的管道與獨立預算，不受總參謀部的作戰計畫約束。美林大學（指揮自動化大學）負責為總參謀部培訓人才。',
      'The General Staff Department is the KPA\'s operational command, responsible for employing forces and war planning. It works under the Supreme Command and apart from the defence ministry. In the cyber field it directly controls military cyber and electronic-warfare units such as the Command Automation Bureau and the Electronic Warfare Bureau. Its tie to the RGB differs on paper and in practice. HRNK\'s 2026 report says the RGB is organised under the General Staff, with its director serving as a vice-chief of the General Staff, yet reports directly to Kim Jong Un. CSIS\'s 2015 report places the RGB outside the General Staff\'s chain of command, with its own line to the top leadership and its own budget, and free of General Staff war planning. Mirim (the Command Automation University) trains the General Staff\'s personnel.'),
    sources: [{ id: 'other-csis-2015-nk-cyber-ops', loc: 'pp.45, 51' }, 'other-kinu-2015-co15-04', { id: 'other-hrnk-2026-rgb', loc: 'pp.7–8' }]
  });

  DPRK.addFacts('kpa-supreme-command', {
    more: T('最高司令部是金正恩以最高司令官身分統帥人民軍的機關。美國財政部 2017-06 將人民軍認定為受國務委員會與金正恩控制的北韓政府機關，歐盟 2017-10 也以涉及戰略火箭軍為由，將人民軍整體列入制裁。',
      'The Supreme Command is the body through which Kim Jong Un, as Supreme Commander, commands the KPA. In June 2017 the US Treasury identified the KPA as a government body controlled by the State Affairs Commission and Kim Jong Un. In October 2017 the EU listed the KPA as a whole, citing the Strategic Rocket Force.'),
    sources: ['ofac-2017-06-01-sm0099', 'other-eu-2016-849-annex-ii']
  });
  P('kpa-supreme-command', {
    legal: [
      lg('sanction', 'OFAC identification of the Korean People\'s Army as part of the Government of North Korea (E.O. 13722)', '2017-06-01', 'US', ['ofac-2017-06-01-sm0099']),
      lg('sanction', 'EU listing of the Korean People\'s Army', '2017-10-16', 'EU', ['other-eu-2016-849-annex-ii'])
    ]
  });

  DPRK.addFacts('sed', {
    more: T('科學教育部是勞動黨中央委員會負責科技與教育政策的部門，管理大學與研究機構的方向。公開來源甚少直接提及科學教育部，但美國 2022 年的 IT 工作者指引明載「中央委員會科學教育部平壤資訊技術局」派出 IT 工作者。',
      'The Science and Education Department is the Central Committee department for science, technology and education policy, steering universities and research institutes. Open sources say little about it directly, but the 2022 US IT-worker guidance names "the Pyongyang Information Technology Bureau of the Central Committee\'s Science and Education Department" as sending out IT workers.'),
    sources: ['other-2022-05-16-it-advisory']
  });

  /* ---------- IT bodies ---------- */
  P('kcc', {
    legal: [
      lg('sanction', 'OFAC designation of the Korea Computer Center', '2017-06-01', 'US', ['ofac-2017-06-01-sm0099'],
        T('美國財政部稱朝鮮電腦中心是國營 IT 研發中心，以軟體開發賺取外匯，且「截至 2014 年」據稱為軍需工業部賺取外匯。朝鮮電腦中心在德國、中國、敘利亞、印度與中東均設有據點。', 'The US Treasury called the KCC a state-run IT R&D centre earning money through software development, which "as of 2014" allegedly earned foreign currency for the Munitions Industry Department. It has locations in Germany, China, Syria, India and the Middle East.'))
    ],
    timeline: [
      tl('2007-09-11', 'ICANN 將北韓國家頂級網域 .kp 委派給朝鮮電腦中心，技術營運由德國的 KCC Europe 負責。', 'ICANN delegates North Korea\'s .kp country domain to the KCC, with KCC Europe in Germany running it technically.', 'confirmed', ['other-iana-2007-kp']),
      tl('2011', '.kp 名稱伺服器 2010 年失效後，朝鮮電腦中心終止 KCC Europe 的協議，.kp 改委派給 Star 合營公司。', 'After .kp\'s name servers failed in 2010, the KCC ends KCC Europe\'s agreement and .kp is redelegated to the Star Joint Venture.', 'confirmed', ['other-iana-2011-kp'])
    ],
    intel: [
      intel('2025-10', T('2025 年的多邊制裁監督報告指出，朝鮮電腦中心在 2015 年初改組。大部分人員併入軍需工業部的 313 總局，一部分移至平壤資訊中心，其餘本體改名為國家資訊技術局。美國財政部 2017 年 6 月仍以朝鮮電腦中心的名義制裁這個機關，2023 年也仍稱之為「美國已制裁」的單位。改組後本體仍然存在，僅更改名稱，美方沿用舊名與此並無牴觸。',
        'The 2025 multilateral sanctions-monitoring report says the KCC was reorganised in early 2015. Most of its staff went to the Munitions Industry Department\'s 313 General Bureau, some moved to the Pyongyang Informatics Center, and the remaining core was renamed the State Information Technology Bureau. The US Treasury still sanctioned the body under the KCC name in June 2017 and still called it "U.S.-designated" in 2023. Since the core survived under a new name, Washington\'s continued use of the old one is consistent with this.'),
        [{ id: 'msmt-2025-2', loc: 'pp. 20–21' }, 'ofac-2017-06-01-sm0099', 'ofac-2023-05-23'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['other-etnews-2009-07-13-it'], T('1990 年設於萬景台區。', 'Set up in Mangyongdae district in 1990.'))]
  });
  DPRK.addFacts('kcc-overseas', {
    more: T('海外分支既是銷售管道，也是對外窗口。柏林的 KCC Europe 在 2007 年 .kp 網域委派時擔任朝鮮電腦中心的代表與技術聯絡人，2010–2011 年協議被終止。美國反情報執行辦公室 2003 年的報告指出，朝鮮電腦中心自 2000-03 起與三星電子在北京的研究中心合作開發軟體，並與在日朝鮮人經營的日本公司合作商業軟體。同一報告將 Unikotech 描述為南韓周邊設備廠商與一家朝鮮總聯系統的東京軟體公司在 2000-07 成立的合資企業，並未提及朝鮮電腦中心。這與「朝鮮總聯為銷售 KCC 產品而設」的說法略有出入。',
      'The overseas branches were both sales channels and points of contact abroad. KCC Europe in Berlin acted as the KCC\'s representative and technical contact when .kp was delegated in 2007, and its agreement was ended in 2010–2011. A 2003 US National Counterintelligence Executive report says the KCC had been developing software with Samsung Electronics at a Samsung research centre in Beijing since March 2000. It also worked on commercial software with a Japan-based company run by a Korean resident. The same report describes Unikotech as a joint venture set up in July 2000 by a South Korean peripherals maker and a Chongryon-affiliated Tokyo software firm, without mentioning the KCC. That differs slightly from the account that Chongryon set it up to sell KCC products.'),
    sources: ['other-iana-2007-kp', 'other-iana-2011-kp', 'other-ncix-2003-nk-it']
  });
  P('kcc-overseas', {
    locations: [
      loc(T('德國柏林', 'Berlin, Germany'), ['other-iana-2007-kp'], T('KCC Europe。', 'KCC Europe.')),
      loc(T('中國北京', 'Beijing, China'), ['other-ncix-2003-nk-it'], T('與三星合作開發軟體。', 'Joint software development with Samsung.')),
      loc(T('印度', 'India'), ['ofac-2017-06-01-sm0099'], T('美國財政部 2017 年列出的據點之一。', 'One of the locations listed by the US Treasury in 2017.'))
    ]
  });
  P('pic', {
    timeline: [
      tl('2001-08', '平壤資訊中心與南韓 Hanabiz.com 在丹東成立 Hana 程式中心，合作開發軟體並訓練北韓程式設計師。', 'The PIC and South Korea\'s Hanabiz.com launch the Hana Program Center in Dandong for joint software development and training North Korean programmers.', 'reported', ['other-ncix-2003-nk-it']),
      tl('2002-04', '與朝鮮電腦中心、金日成綜合大學一同參加在北京舉行的北韓首次海外軟體展。', 'Exhibits with the KCC and Kim Il Sung University at North Korea\'s first overseas software exhibition, in Beijing.', 'reported', ['other-ncix-2003-nk-it'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['other-csis-2015-nk-cyber-ops']), loc(T('中國丹東', 'Dandong, China'), ['other-ncix-2003-nk-it'])]
  });
  DPRK.addFacts('state-it-bureau', {
    more: T('除了 2025 年的多邊制裁監督報告，查無其他公開來源提及「國家資訊技術局」或「國家資訊化局」這個名稱。該局的上級、規模與活動都無法獨立查證。',
      'Apart from the 2025 multilateral sanctions-monitoring report, no open source found mentions the "State Information Technology Bureau" or "State Informatization Bureau" by name, so its parent, size and activity cannot be independently checked.'),
    sources: ['msmt-2025-2']
  });
  DPRK.addFacts('pitb', {
    more: T('平壤資訊技術局是黨科學教育部下的 IT 工作者組織，由平壤資訊中心演變而來。美國 2022 年的 IT 工作者指引是第一份點名平壤資訊技術局的政府文件。目前查無該局遭單獨制裁的紀錄。',
      'The Pyongyang Information Technology Bureau is an IT-worker organisation under the party\'s Science and Education Department, grown out of the Pyongyang Informatics Center. The 2022 US IT-worker guidance was the first government document to name it. No record has been found of it being sanctioned in its own right.'),
    sources: ['other-2022-05-16-it-advisory']
  });

  /* ---------- Universities ---------- */
  P('kim-chaek-univ', {
    intel: [
      intel('2017-02', T('一個聯合國會員國向專家小組表示，金日成綜合大學、金策工業綜合大學、平城理科大學與國防大學是供應核武與彈道飛彈計畫人才的主要機構。', 'A UN member state told the Panel of Experts that Kim Il Sung University, Kim Chaek University of Technology, Pyongsong College of Science and the National Defence University are the main institutions feeding the nuclear and ballistic-missile programmes.'), ['poe-2017-150']),
      intel('2021-03', T('聯合國專家小組發現金策工業綜合大學與金日成綜合大學近期的論文包含核相關研究。', 'The UN Panel of Experts found nuclear-related research in recent publications of Kim Chaek University and Kim Il Sung University.'), ['poe-2021-211']),
      intel('2024-03', T('專家小組指出，俄羅斯海參崴的遠東聯邦大學將金策工業綜合大學、金日成綜合大學列為合作大學，有 43 名北韓學生就讀。', 'The Panel noted that Russia\'s Far Eastern Federal University in Vladivostok lists Kim Chaek and Kim Il Sung universities as partners, with 43 North Korean students enrolled.'), ['poe-2024-215'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['other-2022-05-16-it-advisory'])]
  });
  DPRK.addFacts('kim-il-sung-univ', {
    founded: '1946-10-01',
    more: T('金日成綜合大學 1946-10-01 創立，是北韓第一所高等教育機構，2026 年金正恩出席 80 週年活動。美國 2022 年的 IT 工作者指引將其與金策工業綜合大學、平壤科技大學並列為最強的 IT 學程，指出這些頂尖大學約有 3 萬名學生攻讀資通訊相關科系。聯合國專家小組 2019 年引述資安分析，提到一款門羅幣挖礦惡意程式將挖到的門羅幣送往位於金日成綜合大學的伺服器。',
      'Kim Il Sung University was founded on 1 October 1946 as North Korea\'s first institution of higher education, and Kim Jong Un attended its 80th-anniversary events in 2026. The 2022 US IT-worker guidance names it, with Kim Chaek University and Pyongyang University of Science and Technology, among the strongest IT programmes. It notes about 30,000 students in ICT subjects at these top universities. A 2019 UN Panel of Experts report, citing security research, mentions Monero-mining malware that sent mined coins to servers at Kim Il Sung University.'),
    sources: ['other-yonhap-2026-10-01-kisu', 'other-2022-05-16-it-advisory', 'poe-2019-691']
  });
  P('kim-il-sung-univ', {
    intel: [
      intel('2017-02', T('一個聯合國會員國將金日成綜合大學列為供應核武與飛彈計畫人才的主要機構之一。', 'A UN member state names Kim Il Sung University among the main institutions feeding the nuclear and missile programmes.'), ['poe-2017-150']),
      intel('2021-03', T('聯合國專家小組發現金日成綜合大學近期論文包含核相關研究。', 'The UN Panel of Experts found nuclear-related research in recent Kim Il Sung University publications.'), ['poe-2021-211'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['poe-2019-691'])]
  });
  DPRK.addFacts('moranbong', {
    founded: '1997',
    more: T('Daily NK 2009 年根據單一匿名消息報導，牡丹峰大學 1997 年創立，當時由勞動黨作戰部直接管理，培養資料處理、解碼與駭客專才。學制五年，每年約 30 名新生，入學即授軍銜中尉。2003 年起已有 200 多名畢業生進入作戰部或留校任教，部分被派往中國。該報導稱牡丹峰大學已超越美林大學，成為主要的駭客培訓機構。2025 年的多邊制裁監督報告指出該大學長期向偵察總局輸送人才。作戰部 2009 年併入偵察總局，與此相符，但兩者的關聯是推論。',
      'Daily NK reported in 2009, from one anonymous source, that Moranbong University was founded in 1997 and was then run directly by the KWP Operations Department to train data-processing, code-breaking and hacking specialists. The course lasted five years and took about 30 new students a year, each commissioned as a military first lieutenant. Since 2003 more than 200 graduates had gone to the Operations Department or stayed as teachers, and some had been sent to China. The report said the university had overtaken Mirim as the main hacker-training school. The 2025 multilateral sanctions-monitoring report says the university has long fed the RGB. That fits the Operations Department\'s merger into the RGB in 2009, though the link between the two is an inference.'),
    sources: ['dailynk-2009-07-13-moranbong']
  });
  P('moranbong', {
    locations: [loc(T('平壤', 'Pyongyang'), ['dailynk-2009-07-13-moranbong'], T('中區。', 'Central district.'))]
  });
  P('mirim-college', {
    intel: [
      intel('2023-05', T('美國財政部稱美林大學是北韓首要的網路教學機構之一，畢業生多進入偵察總局轄下的網路單位。制裁名單列出的別名包括指揮自動化大學、金一軍事大學、144 軍營等。', 'The US Treasury calls it one of the DPRK\'s premier cyber-instruction institutions whose graduates go on to RGB cyber units. Aliases on the sanctions list include Command Automation College, Kim Il Military University and Military Camp 144.'), ['ofac-2023-05-23', 'ofac-2023-05-23-fr']),
      intel('2009-07', T('Daily NK 2009 年稱美林大學是「以前的」主要駭客培訓機構，已被牡丹峰大學超越。這與美國 2023 年的描述不同。', 'Daily NK in 2009 called Mirim the "former" main hacker-training school, overtaken by Moranbong University. The US description in 2023 differs.'), ['dailynk-2009-07-13-moranbong'])
    ],
    locations: [loc(T('平壤', 'Pyongyang'), ['ofac-2023-05-23-fr'])]
  });

  /* ---------- MID / MND / MAEI bureaus ---------- */
  P('gb-313', {
    legal: [
      lg('indictment', 'United States v. Jong Song Hwa et al. (E.D. Mo.) — Yanbian Silverstar and Volasys Silverstar', '2024-12-11', 'US (E.D. Mo.)', ['doj-2024-12-11-silverstar'],
        T('起訴書指兩家公司在 2017–2023 年間雇用至少 130 名北韓 IT 工作者，每人每月須賺取至少 1 萬美元。起訴書本身未載明 313 總局，兩家公司與 313 總局的關聯來自 2024-12 的南韓政府與 2025 年的多邊制裁監督報告。', 'The indictment says the two companies employed at least 130 North Korean IT workers between 2017 and 2023, each expected to earn at least US$10,000 a month. It does not itself name the 313 General Bureau. The companies\' link to the bureau comes from South Korea in December 2024 and from the 2025 multilateral sanctions-monitoring report.'))
    ],
    people: [
      person('Jong Song Hwa', T('控制延邊銀星與 Volasys 銀星的負責人；美國 2018-09 制裁、2024-12 起訴', 'Controlled Yanbian Silverstar and Volasys Silverstar; US-sanctioned September 2018, indicted December 2024'), 'both', ['ofac-2018-09-13', 'doj-2024-12-11-silverstar']),
      person('Ri Kyong Sik', T('Volasys 銀星「總裁」；美國 2024-12 起訴', '"President" of Volasys Silverstar; indicted in the US in December 2024'), 'indicted', ['doj-2024-12-11-silverstar'])
    ],
    locations: [loc(T('俄羅斯海參崴', 'Vladivostok, Russia'), ['ofac-2018-09-13'], T('Volasys 銀星 2017 年初在此成立。', 'Volasys Silver Star was set up here in early 2017.'))],
    intel: [
      intel('2018-09', T('美國財政部 2018 年將銀星公司連結至軍需工業部與九龍江貿易，未提及 313 總局。', 'The US Treasury in 2018 linked the Silverstar companies to the Munitions Industry Department and Kuryonggang Trading, without mentioning the 313 General Bureau.'), ['ofac-2018-09-13'])
    ]
  });
  P('gb-75', {
    intel: [
      intel('2023-09', T('南韓 2023-09-01 制裁「柳京程式開發會社」及其在瀋陽、錦州、丹東的五名代表，指其參與無人武器開發並派出 IT 工作者。南韓公告未載明上級機關，該公司與 75 指導局的關聯僅來自 2025 年的多邊制裁監督報告。', 'On 1 September 2023 South Korea sanctioned the Ryugyong Program Development Company and five of its representatives in Shenyang, Jinzhou and Dandong for developing unmanned weapons and sending out IT workers. The notice names no parent body, and the link to the 75 Guidance Bureau rests only on the 2025 multilateral sanctions-monitoring report.'), ['other-rok-mofa-2023-09-01', 'msmt-2025-2'])
    ],
    locations: [
      loc(T('中國瀋陽', 'Shenyang, China'), ['other-rok-mofa-2023-09-01']),
      loc(T('中國錦州', 'Jinzhou, China'), ['other-rok-mofa-2023-09-01']),
      loc(T('中國丹東', 'Dandong, China'), ['other-rok-mofa-2023-09-01'])
    ]
  });
  DPRK.addFacts('sans-fab', {
    more: T('除了 2025 年的多邊制裁監督報告，並無其他公開來源將「第二自然科學院外事局」與 IT 工作者連結。美國制裁名單將檀君貿易會社的別名之一列為「第二自然科學院外事局」，可見外事局是該院對外採購與交易的窗口。',
      'Apart from the 2025 multilateral sanctions-monitoring report, no open source links the Second Academy of Natural Sciences Foreign Affairs Bureau to IT workers. The US sanctions list gives "Second Academy of Natural Sciences Foreign Affairs Bureau" as one alias of Korea Tangun Trading Corporation, which shows the bureau is the academy\'s channel for buying and trading abroad.'),
    sources: ['msmt-2025-2', 'unsc-1718-list']
  });
  P('bureau-53', {
    people: [
      person('Jong In Chol', T('千樹林貿易會社駐寮國 IT 工作者代表團團長；美國 2025-01 制裁', 'Head of Chonsurim Trading\'s IT-worker delegation in Laos; US-sanctioned January 2025'), 'sanctioned', ['ofac-2025-01-16']),
      person('Son Kyong Sik', T('53 局所屬朝鮮五星船舶會社駐瀋陽首席代表；美國 2025-01 制裁', 'Shenyang-based chief representative of Bureau 53\'s Korea Osong Shipping; US-sanctioned January 2025'), 'sanctioned', ['ofac-2025-01-16'])
    ],
    intel: [
      intel('2024-03', T('聯合國專家小組表示持續調查 53 局。一個會員國稱 53 局隸屬人民武力省，透過中國的銀行帳戶將收入匯回總部，其中包括為第三國軍隊工作的所得。中國表示查無違反決議的證據。', 'The UN Panel of Experts said it continued investigating Bureau 53. A member state said the bureau is subordinate to the Ministry of People\'s Armed Forces and used bank accounts in China to send earnings back to headquarters, including money from work for a third country\'s armed forces. China said it found no evidence the accounts violated the resolutions.'), ['poe-2024-215']),
      intel('2025-01', T('美國財政部稱五星船舶至少自 2022 年、千樹林至少自 2021 年在寮國維持 IT 工作者團隊。遼寧中國貿易工業公司則向 53 局運送筆電、桌機、顯示卡與網路設備。', 'The US Treasury said Osong Shipping has kept IT-worker teams in Laos since at least 2022 and Chonsurim since at least 2021. Liaoning China Trade Industry shipped laptops, desktops, graphics cards and network equipment to Bureau 53.'), ['ofac-2025-01-16'])
    ]
  });
  P('bureau-61', {
    intel: [
      intel('2023-05', T('61 局本身未出現於任何公開制裁文件中，但其控制的振英資訊技術合作會社在 2023-05-23 被美國與南韓同日制裁。美國指出振英「與」人民武力省有關，南韓與聯合國專家小組則稱振英「隸屬」國防省。三者均未提及 61 局，這層關聯僅來自 2025 年的多邊制裁監督報告。', 'Bureau 61 itself appears in no public sanctions document. Chinyong, which it controls, was sanctioned by the US and South Korea on the same day, 23 May 2023. The US says Chinyong is "associated with" the armed-forces ministry, and South Korea and the UN Panel say it is subordinate to the defence ministry. None of them names Bureau 61, and that link rests on the 2025 multilateral sanctions-monitoring report alone.'), ['ofac-2023-05-23', 'other-rok-mofa-2023-05-23-it', 'msmt-2025-2'])
    ]
  });
  P('office-607', {
    legal: [
      lg('sanction', 'OFAC designation of Korea Mangyongdae Computer Technology Corporation (E.O. 13810)', '2025-11-04', 'US', ['ofac-2025-11-04'],
        T('美國制裁的是 607 管理所經營的萬景台電腦技術公司及其總裁。財政部文件未提及 607 管理所或原子能工業省，這層關聯來自 2025 年的多邊制裁監督報告。', 'The US sanctioned the Korea Mangyongdae Computer Technology Corporation, which the 607 Management Office runs, and its president. Treasury does not mention the office or the Ministry of Atomic Energy Industry. That link comes from the 2025 multilateral sanctions-monitoring report.'))
    ],
    locations: [
      loc(T('中國瀋陽', 'Shenyang, China'), ['ofac-2025-11-04'], T('萬景台電腦技術公司的 IT 工作者代表團所在地。', 'Where KMCTC\'s IT-worker delegations are based.')),
      loc(T('中國丹東', 'Dandong, China'), ['ofac-2025-11-04'], T('萬景台電腦技術公司的 IT 工作者代表團所在地。', 'Where KMCTC\'s IT-worker delegations are based.'))
    ]
  });
})();

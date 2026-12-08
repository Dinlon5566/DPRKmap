/*
 * data/entities-era3.js — 時代③（2016–2023）專屬實體＋對他人實體的補丁。
 * 擁有者：agent E。
 * 本檔只定義 apt38-bluenoroff；其他實體由 C（entities-core.js）或 D（entities-historical.js）擁有，
 * 這裡只用 DPRK.addPatch 補上 2016–2023 的時間軸、法律行動、TTPs 與外部情資。
 */
(function () {
  "use strict";

  DPRK.addEntities({
    "apt38-bluenoroff": {
      names: { zh: "APT38 / Bluenoroff", en: "APT38 / Bluenoroff" },
      short: { zh: "APT38", en: "APT38" },
      aliases: ["APT38", "Bluenoroff", "BlueNoroff", "Stardust Chollima", "COPERNICIUM"],
      category: "apt",
      descriptions: {
        zh: "以金融機構為主要目標、以牟利為目的的北韓國家支持駭客群集。FireEye／Mandiant 於 2018-10 正式命名 APT38，指出該群集至少自 2014 年起入侵 13 國 16 個以上組織，多為銀行與 SWIFT 相關系統。業界另稱 Bluenoroff，Microsoft 則將 BlueNoroff 歸入 Sapphire Sleet，即 Microsoft 對 CryptoCore 的稱呼。\n\n美國財政部 OFAC 於 2019-09-13 將 Bluenoroff 列為 Lazarus Group 的子群並制裁，Lazarus Group 則隸屬偵察總局第 3 局 110 研究所。偵察總局在 2016–2017 年另組加密貨幣竊取團隊。2025 年的多邊制裁監督報告認為，過去統稱 APT38／Bluenoroff 的活動，實為 TraderTraitor 與 CryptoCore 兩個 APT。",
        en: "A financially motivated, North Korean state-sponsored cluster that mainly targets financial institutions. FireEye/Mandiant named it APT38 in October 2018, saying it had hit more than 16 organisations in at least 13 countries since at least 2014, largely banks and their SWIFT-connected systems. Other vendors call it Bluenoroff, and Microsoft folds BlueNoroff into Sapphire Sleet, its name for CryptoCore.\n\nOn 13 September 2019 Treasury's OFAC designated Bluenoroff as a sub-group of the Lazarus Group, which it placed under the 110th Research Center of the RGB's 3rd Bureau. In 2016–17 the RGB stood up dedicated cryptocurrency-theft teams. The 2025 multilateral sanctions-monitoring report concludes that activity once grouped together as APT38/Bluenoroff is better understood as two APTs: TraderTraitor and CryptoCore."
      },
      sanctions: [
        { list: "OFAC", ref: "SDN (Bluenoroff)", date: "2019-09-13", basis: "Designated with Lazarus Group and Andariel as RGB-controlled malicious cyber groups (Treasury sm774)" }
      ],
      founded: "2014",
      sources: ["mandiant-2018-apt38", "ofac-2019-09-13", "mandiant-2022-not-so-lazarus", { id: "msmt-2025-2", loc: "p.15" }],
      related: ["lazarus", "rc-110", "tradertraitor", "cryptocore", "temp-hermit"],
      timeline: [
        { date: "2014", zh: "依 Mandiant，APT38 行動至少自 2014 年開始。", en: "According to Mandiant, APT38 operations began no later than 2014.", sources: ["mandiant-2018-apt38"], confidence: "reported" },
        { date: "2016", zh: "2016–2017 年偵察總局另組專責竊取加密貨幣的團隊（後稱 TraderTraitor、CryptoCore）。", en: "In 2016–17 the RGB set up dedicated cryptocurrency-theft teams (later tracked as TraderTraitor and CryptoCore).", sources: [{ id: "msmt-2025-2", loc: "p.15" }], confidence: "confirmed" },
        { date: "2018-10-03", zh: "FireEye／Mandiant 公開命名 APT38，區分於 TEMP.Hermit。", en: "FireEye/Mandiant publicly names APT38 and separates it from TEMP.Hermit.", sources: ["mandiant-2018-apt38"], confidence: "reported" },
        { date: "2019-09-13", zh: "OFAC 以 Lazarus 子群的身分制裁 Bluenoroff。", en: "OFAC designates Bluenoroff as a Lazarus sub-group.", sources: ["ofac-2019-09-13"], confidence: "confirmed" },
        { date: "2021-02-17", zh: "美國起訴書指被告所屬偵察總局單位即業界所稱 Lazarus Group 與 APT38。", en: "A US indictment says the defendants' RGB units are known as Lazarus Group and APT38.", sources: ["doj-2021-02-17"], confidence: "confirmed" },
        { date: "2022-04-18", zh: "CISA AA22-108A：TraderTraitor 活動即業界所稱 Lazarus Group、APT38、BlueNoroff、Stardust Chollima。", en: "CISA AA22-108A ties TraderTraitor activity to the actor tracked as Lazarus Group, APT38, BlueNoroff and Stardust Chollima.", sources: ["other-cisa-aa22-108a"], confidence: "confirmed" }
      ],
      legal: [
        { kind: "sanction", title: "Treasury Sanctions North Korean State-Sponsored Malicious Cyber Groups", date: "2019-09-13", jurisdiction: "US", sources: ["ofac-2019-09-13"],
          summary: { zh: "OFAC 將 Bluenoroff 列為 Lazarus Group 兩個子群之一並凍結資產。", en: "OFAC designated Bluenoroff as one of two Lazarus Group sub-groups and blocked its property." } },
        { kind: "indictment", title: "United States v. Jon Chang Hyok, Kim Il, Park Jin Hyok (C.D. Cal.)", date: "2021-02-17", jurisdiction: "US", sources: ["doj-2021-02-17"],
          summary: { zh: "起訴書於 2020-12-08 提出，2021-02-17 解封。三名偵察總局人員被控涉及銀行竊盜、加密貨幣竊取與勒索，總額逾 13 億美元，所屬單位即 Lazarus Group／APT38。", en: "The indictment, filed on 2020-12-08 and unsealed on 2021-02-17, charges three RGB members over bank heists, cryptocurrency theft and extortion worth over $1.3 billion. Their units are known as Lazarus Group/APT38." } },
        { kind: "advisory", title: "TraderTraitor: North Korean State-Sponsored APT Targets Blockchain Companies (AA22-108A)", date: "2022-04-18", jurisdiction: "US", sources: ["other-cisa-aa22-108a"],
          summary: { zh: "FBI／CISA／財政部聯合警示：同一行為者以魚叉式釣魚與木馬化加密貨幣程式攻擊區塊鏈公司。", en: "Joint FBI/CISA/Treasury advisory: the same actor attacks blockchain firms with spearphishing and trojanised crypto apps." } }
      ],
      ttps: [
        { name: { zh: "入侵銀行並發動詐欺性跨行轉帳（SWIFT）", en: "Bank intrusions leading to fraudulent interbank (SWIFT) transfers" }, sources: ["mandiant-2018-apt38", "poe-2019-691"] },
        { name: { zh: "魚叉式網路釣魚（偽裝招募訊息）", en: "Spearphishing, including fake recruitment lures" }, sources: ["other-cisa-aa22-108a"] },
        { name: { zh: "木馬化跨平台加密貨幣應用程式（TraderTraitor）", en: "Trojanised cross-platform cryptocurrency apps (TraderTraitor)" }, sources: ["other-cisa-aa22-108a"] },
        { name: { zh: "攻擊加密貨幣交易所並經交易所洗錢", en: "Attacks on cryptocurrency exchanges and laundering through exchanges" }, sources: ["poe-2019-691"] }
      ],
      intel: [
        { date: "2018-10-03", sources: ["mandiant-2018-apt38"], summary: { zh: "Mandiant：APT38 自 2014 年起入侵 13 國 16 個以上組織，與 TEMP.Hermit 工具重疊但行動分開。", en: "Mandiant: APT38 has hit 16+ organisations in 13+ countries since 2014. It shares tooling with TEMP.Hermit but runs separate operations." } },
        { date: "2022-03-23", sources: ["mandiant-2022-not-so-lazarus"], summary: { zh: "Mandiant：APT38 可能隸屬 Lab 110，CryptoCore 則可能是 APT38 的子群。", en: "Mandiant: APT38 is likely subordinate to Lab 110, and CryptoCore is likely an APT38 sub-group." } },
        { date: "2023-10-10", sources: ["mandiant-2023-structure"], summary: { zh: "Mandiant：TraderTraitor（UNC4899）可能由過去負責 APT38 的操作人員執行。", en: "Mandiant: TraderTraitor (UNC4899) may be run by operators previously responsible for APT38." } },
        { sources: ["other-microsoft-naming"], summary: { zh: "Microsoft 將 BlueNoroff、CryptoCore、Stardust Chollima 歸入 Sapphire Sleet。", en: "Microsoft lists BlueNoroff, CryptoCore and Stardust Chollima under Sapphire Sleet." } },
        { sources: [{ id: "msmt-2025-2", loc: "p.15" }], summary: { zh: "報告指出：過去稱 APT38／Bluenoroff 的活動，今視為 TraderTraitor 與 CryptoCore。", en: "The report says activity formerly called APT38/Bluenoroff is now understood as TraderTraitor and CryptoCore." } }
      ]
    }
  });

  /* ======================= 補丁：他人擁有的實體 ======================= */

  DPRK.addPatch("rgb", {
    aliases: ["KPA Unit 586", "KPe.031"],
    timeline: [
      { date: "2016-03-02", zh: "UNSCR 2270 將偵察總局列入 1718 制裁名單（KPe.031）。", en: "UNSCR 2270 adds the RGB to the 1718 sanctions list (KPe.031).", sources: ["unsc-res-2270", "unsc-1718-list"], confidence: "confirmed" },
      { date: "2019-08-30", zh: "專家小組：北韓網路行為者多在偵察總局指揮下，累計可能獲利達 20 億美元。", en: "Panel of Experts: many DPRK cyber actors operate under RGB direction, with proceeds estimated at up to $2 billion.", sources: [{ id: "poe-2019-691", loc: "summary; ¶60" }], confidence: "confirmed" },
      { date: "2019-09-13", zh: "OFAC 制裁受偵察總局控制的 Lazarus Group、Bluenoroff、Andariel。", en: "OFAC designates the RGB-controlled Lazarus Group, Bluenoroff and Andariel.", sources: ["ofac-2019-09-13"], confidence: "confirmed" },
      { date: "2023-05-23", zh: "OFAC 制裁偵察總局轄下技術偵察局（第 3 局）與 110 研究所。", en: "OFAC designates the RGB's Technical Reconnaissance Bureau (3rd Bureau) and the 110th Research Center.", sources: ["ofac-2023-05-23", "ofac-2023-05-23-fr"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "sanction", title: "UNSCR 2270 / 1718 Committee listing KPe.031", date: "2016-03-02", jurisdiction: "UN", sources: ["unsc-res-2270", "unsc-1718-list"],
        summary: { zh: "名單說明：偵察總局從事常規武器貿易並控制 Green Pine。", en: "List entry: the RGB trades in conventional arms and controls Green Pine Associated Corporation." } },
      { kind: "complaint", title: "United States v. Park Jin Hyok (C.D. Cal.)", date: "2018-09-06", jurisdiction: "US", sources: ["doj-2018-park"],
        summary: { zh: "刑事告訴於 2018-06-08 提出，指 Park 任職於 Chosun Expo，參與 Sony、孟加拉央行、WannaCry 等行動。", en: "The criminal complaint, filed on 2018-06-08, alleges Park worked for Chosun Expo and took part in the Sony, Bangladesh Bank and WannaCry operations." } },
      { kind: "indictment", title: "United States v. Jon Chang Hyok, Kim Il, Park Jin Hyok (C.D. Cal.)", date: "2021-02-17", jurisdiction: "US", sources: ["doj-2021-02-17"],
        summary: { zh: "三名被告為偵察總局「各單位」成員，涉及 13 億美元以上的竊取與勒索。", en: "The three defendants were members of 'units of the RGB', accused of stealing or extorting over $1.3 billion." } },
      { kind: "sanction", title: "Treasury Sanctions North Korean State-Sponsored Malicious Cyber Groups", date: "2019-09-13", jurisdiction: "US", sources: ["ofac-2019-09-13"],
        summary: { zh: "三個網路群組均受偵察總局控制。", en: "All three cyber groups are controlled by the RGB." } }
    ],
    intel: [
      { date: "2022-03-23", sources: ["mandiant-2022-not-so-lazarus"], summary: { zh: "Mandiant：Lab 110 隸屬偵察總局負責對外情報的第 3 局，是 Lazarus 傘狀群集的核心。Kimsuky 則屬負責對南事務的第 5 局。", en: "Mandiant: Lab 110, under the RGB's 3rd Bureau for foreign intelligence, is the hub of the Lazarus umbrella. Kimsuky sits in the 5th Bureau, which handles inter-Korean affairs." } },
      { date: "2023-10-10", sources: ["mandiant-2023-structure"], summary: { zh: "Mandiant 2023 新組織圖取消「局」層級對應，理由是單位重組頻繁、資源共用。", en: "Mandiant's 2023 chart drops bureau-level alignment because units reorganise often and share resources." } },
      { date: "2022-12-28", sources: ["other-ap-2022-12-nis"], summary: { zh: "南韓國情院估計北韓 2017 年以來竊取約 1.5 兆韓元（12 億美元）虛擬資產，2022 年約 8,000 億韓元。", en: "ROK NIS estimated North Korea had stolen about 1.5 trillion won ($1.2bn) in virtual assets since 2017, about 800 billion won in 2022 alone." } }
    ]
  });

  DPRK.addPatch("third-bureau", {
    aliases: ["Technical Reconnaissance Bureau", "3rd Bureau of the RGB", "3rd Department Signal Intelligence", "3rd Technical Surveillance Bureau", "Technical Reconnaissance Team"],
    timeline: [
      { date: "2023-05-23", zh: "OFAC 制裁技術偵察局（又稱偵察總局第 3 局）。", en: "OFAC designates the Technical Reconnaissance Bureau (a.k.a. 3rd Bureau of the RGB).", sources: ["ofac-2023-05-23", "ofac-2023-05-23-fr"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "sanction", title: "OFAC SDN designation: Technical Reconnaissance Bureau (E.O. 13687)", date: "2023-05-23", jurisdiction: "US", sources: ["ofac-2023-05-23", "ofac-2023-05-23-fr"],
        summary: { zh: "財政部：受偵察總局控制，主導北韓攻擊性網路戰術與工具的開發。", en: "Treasury: it is RGB-controlled and leads the DPRK's development of offensive cyber tactics and tools." } }
    ]
  });

  DPRK.addPatch("rc-110", {
    aliases: ["110th Research Center", "Lab 110", "Unit 110"],
    timeline: [
      { date: "2019-09-13", zh: "OFAC 指 Lazarus Group 隸屬偵察總局第 3 局 110 研究所。", en: "OFAC states the Lazarus Group is subordinate to the 110th Research Center, 3rd Bureau of the RGB.", sources: ["ofac-2019-09-13"], confidence: "confirmed" },
      { date: "2023-05-23", zh: "OFAC 制裁 110 研究所（又稱 Lab 110、Unit 110），位址平壤與中國瀋陽。", en: "OFAC designates the 110th Research Center (a.k.a. Lab 110, Unit 110), located in Pyongyang and Shenyang, China.", sources: ["ofac-2023-05-23-fr"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "sanction", title: "OFAC SDN designation: 110th Research Center (E.O. 13687)", date: "2023-05-23", jurisdiction: "US", sources: ["ofac-2023-05-23", "ofac-2023-05-23-fr"],
        summary: { zh: "技術偵察局轄下網路單位，曾對全球網路發動行動。", en: "Cyber unit subordinate to the Technical Reconnaissance Bureau that has conducted operations against networks worldwide." } }
    ],
    intel: [
      { date: "2022-03-23", sources: ["mandiant-2022-not-so-lazarus"], summary: { zh: "Mandiant：Lab 110 可能是「121 局」擴編重組後的單位，TEMP.Hermit、APT38、Andariel 可能均隸屬其下。", en: "Mandiant: Lab 110 is likely an expanded, reorganised 'Bureau 121', and TEMP.Hermit, APT38 and Andariel are likely subordinate to it." } }
    ]
  });

  DPRK.addPatch("chosun-expo", {
    aliases: ["Korea Expo Joint Venture", "KEJV"],
    legal: [
      { kind: "complaint", title: "United States v. Park Jin Hyok (C.D. Cal.)", date: "2018-09-06", jurisdiction: "US", sources: ["doj-2018-park"],
        summary: { zh: "司法部指 Chosun Expo 在中國與北韓設點，與北韓軍事情報單位 Lab 110 有關。Park 以該公司程式設計師身分支援網路行動。", en: "DOJ says Chosun Expo had offices in China and the DPRK and is affiliated with Lab 110, a DPRK military intelligence component. Park worked there as a programmer while supporting cyber operations." } }
    ],
    timeline: [
      { date: "2018-09-06", zh: "美國司法部公布對 Chosun Expo 程式設計師 Park Jin Hyok 的刑事告訴。", en: "DOJ announces the criminal complaint against Chosun Expo programmer Park Jin Hyok.", sources: ["doj-2018-park"], confidence: "confirmed" }
    ]
  });

  DPRK.addPatch("andariel", {
    aliases: ["Onyx Sleet", "PLUTONIUM", "Silent Chollima", "APT45", "UNC614"],
    timeline: [
      { date: "2019-09-13", zh: "OFAC 以 Lazarus 第二個子群身分制裁 Andariel。", en: "OFAC designates Andariel as the second Lazarus sub-group.", sources: ["ofac-2019-09-13"], confidence: "confirmed" },
      { date: "2022-07-06", zh: "美國聯合警示：北韓國家支持行為者自 2021-05 起以 Maui 勒索軟體攻擊醫療機構。", en: "US joint advisory: North Korean state-sponsored actors have used Maui ransomware against healthcare since May 2021.", sources: ["other-cisa-aa22-187a"], confidence: "confirmed" },
      { date: "2024-07-25", zh: "美國起訴偵察總局 Andariel 成員 Rim Jong Hyok，涉醫院勒索與洗錢。", en: "US indicts Rim Jong Hyok, an RGB operative in Andariel, over hospital ransomware and laundering.", sources: ["doj-2024-rim", "other-register-2024-07-26"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "sanction", title: "Treasury Sanctions North Korean State-Sponsored Malicious Cyber Groups", date: "2019-09-13", jurisdiction: "US", sources: ["ofac-2019-09-13"],
        summary: { zh: "Andariel 被列為 Lazarus Group 的第二個子群。", en: "Andariel designated as the second Lazarus Group sub-group." } },
      { kind: "advisory", title: "Maui ransomware against the Healthcare and Public Health Sector (AA22-187A)", date: "2022-07-06", jurisdiction: "US", sources: ["other-cisa-aa22-187a"],
        summary: { zh: "警示僅稱「北韓國家支持的網路行為者」。其後 2024 年起訴書將 Maui 攻擊連結至 Andariel 成員 Rim Jong Hyok。", en: "The advisory says only 'North Korean state-sponsored cyber actors'. The 2024 indictment later tied the Maui attacks to Andariel member Rim Jong Hyok." } },
      { kind: "indictment", title: "United States v. Rim Jong Hyok (D. Kan.)", date: "2024-07-25", jurisdiction: "US", sources: ["doj-2024-rim", "other-register-2024-07-26"],
        summary: { zh: "起訴書稱偵察總局經營的網路單位即 Andariel／Onyx Sleet／Silent Chollima，Mandiant 則稱之為 APT45。", en: "The indictment describes the RGB cyber unit as Andariel / Onyx Sleet / Silent Chollima, which Mandiant calls APT45." } }
    ],
    ttps: [
      { id: "T1486", name: { zh: "加密資料以造成衝擊（Maui 勒索軟體）", en: "Data Encrypted for Impact (Maui ransomware)" }, sources: ["other-cisa-aa22-187a"] },
      { name: { zh: "遠端操作者手動執行加密程式", en: "Manual execution of the encryptor by a remote operator" }, sources: ["other-cisa-aa22-187a"] },
      { name: { zh: "竊取國防、航太、核能技術資料", en: "Theft of defence, aerospace and nuclear technical data" }, sources: ["mandiant-2023-structure"] }
    ],
    intel: [
      { date: "2022-03-23", sources: ["mandiant-2022-not-so-lazarus"], summary: { zh: "Mandiant：Andariel 可能隸屬 Lab 110，主要鎖定軍方與政府人員。", en: "Mandiant: Andariel is likely subordinate to Lab 110 and mainly targets military and government personnel." } },
      { date: "2023-10-10", sources: ["mandiant-2023-structure"], summary: { zh: "Mandiant 以 UNC614 追蹤，歸於偵察總局。目標為國防、航太、核能，自籌經費時則攻擊醫療業。", en: "Mandiant tracks it as UNC614 and places it in the RGB. It targets defence, aerospace and nuclear, and healthcare when self-funding." } }
    ]
  });

  DPRK.addPatch("kimsuky", {
    aliases: ["APT43", "Emerald Sleet", "THALLIUM", "Velvet Chollima"],
    timeline: [
      { date: "2020-10-27", zh: "CISA／FBI／CNMF 發布 Kimsuky 專題警示（AA20-301A）。", en: "CISA/FBI/CNMF publish the Kimsuky advisory AA20-301A.", sources: ["other-cisa-aa20-301a"], confidence: "confirmed" },
      { date: "2023-03-28", zh: "Mandiant 將相關活動命名為 APT43。", en: "Mandiant designates the cluster APT43.", sources: ["mandiant-2023-apt43"], confidence: "reported" }
    ],
    legal: [
      { kind: "advisory", title: "North Korean Advanced Persistent Threat Focus: Kimsuky (AA20-301A)", date: "2020-10-27", jurisdiction: "US", sources: ["other-cisa-aa20-301a"],
        summary: { zh: "Kimsuky 可能自 2012 年起活動，受政權指派負責全球情報蒐集，目標為南韓、日本、美國的外交與核政策專家。", en: "Kimsuky has likely operated since 2012 and is tasked with global intelligence collection against foreign-policy and nuclear experts in South Korea, Japan and the US." } }
    ],
    ttps: [
      { id: "T1566.001", name: { zh: "魚叉式釣魚：附件", en: "Phishing: Spearphishing Attachment" }, sources: ["other-cisa-aa20-301a"] },
      { id: "T1566.002", name: { zh: "魚叉式釣魚：連結", en: "Phishing: Spearphishing Link" }, sources: ["other-cisa-aa20-301a"] },
      { id: "T1059.001", name: { zh: "命令與腳本直譯器：PowerShell", en: "Command and Scripting Interpreter: PowerShell" }, sources: ["other-cisa-aa20-301a"] },
      { id: "T1218.005", name: { zh: "簽章二進位代理執行：Mshta", en: "Signed Binary Proxy Execution: Mshta" }, sources: ["other-cisa-aa20-301a"] },
      { id: "T1547.001", name: { zh: "開機自動執行：登錄 Run 機碼／啟動資料夾", en: "Boot or Logon Autostart Execution: Registry Run Keys / Startup Folder" }, sources: ["other-cisa-aa20-301a"] },
      { id: "T1055", name: { zh: "行程注入", en: "Process Injection" }, sources: ["other-cisa-aa20-301a"] }
    ],
    intel: [
      { date: "2022-03-23", sources: ["mandiant-2022-not-so-lazarus"], summary: { zh: "Mandiant 2022 年將 Kimsuky 列於偵察總局負責對南事務的第 5 局之下。2025 年的報告則將其列於 63 研究所之下。", en: "Mandiant (2022) places Kimsuky under the RGB's 5th Bureau, which handles inter-Korean affairs. The 2025 report instead places it under the 63 Research Center." } },
      { date: "2023-03-28", sources: ["mandiant-2023-apt43"], summary: { zh: "Mandiant：APT43 蒐集重點符合偵察總局任務，並竊取加密貨幣、透過雲端挖礦洗錢，以支應基礎設施。", en: "Mandiant: APT43's collection priorities align with the RGB's mission. It steals crypto and launders it through cloud mining to fund its infrastructure." } }
    ]
  });

  DPRK.addPatch("tradertraitor", {
    aliases: ["UNC4899", "Jade Sleet"],
    timeline: [
      { date: "2022-04-18", zh: "CISA AA22-108A 首度以 TraderTraitor 命名此類木馬化加密貨幣程式。", en: "CISA AA22-108A names the TraderTraitor family of trojanised cryptocurrency apps.", sources: ["other-cisa-aa22-108a"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "advisory", title: "TraderTraitor: North Korean State-Sponsored APT Targets Blockchain Companies (AA22-108A)", date: "2022-04-18", jurisdiction: "US", sources: ["other-cisa-aa22-108a"],
        summary: { zh: "至少自 2020 年起鎖定交易所、DeFi、邊玩邊賺遊戲與交易公司。", en: "Since at least 2020, targets exchanges, DeFi protocols, play-to-earn games and trading firms." } }
    ],
    ttps: [
      { name: { zh: "魚叉式釣魚（假職缺訊息）", en: "Spearphishing (fake job lures)" }, sources: ["other-cisa-aa22-108a"] },
      { name: { zh: "以跨平台 JavaScript 撰寫的木馬化加密貨幣應用程式", en: "Trojanised cryptocurrency applications written in cross-platform JavaScript" }, sources: ["other-cisa-aa22-108a"] },
      { name: { zh: "以遭入侵的合法網站作為 C2", en: "Compromised legitimate websites used as C2" }, sources: ["other-cisa-aa22-108a"] }
    ],
    intel: [
      { date: "2023-10-10", sources: ["mandiant-2023-structure"], summary: { zh: "Mandiant：UNC4899 即 TraderTraitor，可能由過去 APT38 的操作人員執行。", en: "Mandiant: UNC4899 corresponds to TraderTraitor and may be run by former APT38 operators." } }
    ]
  });

  DPRK.addPatch("cryptocore", {
    intel: [
      { date: "2022-03-23", sources: ["mandiant-2022-not-so-lazarus"], summary: { zh: "Mandiant：CryptoCore（Dangerous Password）可能是 APT38 的子群。", en: "Mandiant: CryptoCore (Dangerous Password) is likely an APT38 sub-group." } }
    ]
  });

  DPRK.addPatch("citrine-sleet", {
    aliases: ["AppleJeus", "UNC4736"],
    timeline: [
      { date: "2021-02-17", zh: "美國發布 AppleJeus 分析（AA21-048A），列出 2018–2020 年 7 個變種。", en: "US publishes the AppleJeus analysis (AA21-048A) listing seven variants from 2018–2020.", sources: ["other-cisa-aa21-048a"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "advisory", title: "AppleJeus: Analysis of North Korea's Cryptocurrency Malware (AA21-048A)", date: "2021-02-17", jurisdiction: "US", sources: ["other-cisa-aa21-048a"],
        summary: { zh: "歸因於 Lazarus Group。變種包括 Celas Trade Pro（2018-08）、JMT Trading、Union Crypto、Kupay Wallet、CoinGoTrade、Dorusio、Ants2Whale。", en: "Attributed to Lazarus Group. Variants include Celas Trade Pro (Aug 2018), JMT Trading, Union Crypto, Kupay Wallet, CoinGoTrade, Dorusio and Ants2Whale." } }
    ],
    ttps: [
      { id: "T1566.002", name: { zh: "魚叉式釣魚：連結", en: "Phishing: Spearphishing Link" }, sources: ["other-cisa-aa21-048a"] },
      { id: "T1027", name: { zh: "混淆檔案或資訊", en: "Obfuscated Files or Information" }, sources: ["other-cisa-aa21-048a"] },
      { id: "T1033", name: { zh: "系統擁有者／使用者探查", en: "System Owner/User Discovery" }, sources: ["other-cisa-aa21-048a"] },
      { id: "T1041", name: { zh: "經 C2 通道外洩", en: "Exfiltration Over C2 Channel" }, sources: ["other-cisa-aa21-048a"] },
      { id: "T1543.004", name: { zh: "建立或修改系統行程：Launch Daemon", en: "Create or Modify System Process: Launch Daemon" }, sources: ["other-cisa-aa21-048a"] }
    ],
    intel: [
      { sources: ["other-microsoft-naming"], summary: { zh: "Microsoft 將 AppleJeus、UNC4736、Labyrinth Chollima 對應至 Citrine Sleet。", en: "Microsoft maps AppleJeus, UNC4736 and Labyrinth Chollima to Citrine Sleet." } }
    ]
  });

  DPRK.addPatch("temp-hermit", {
    intel: [
      { date: "2018-10-03", sources: ["mandiant-2018-apt38"], summary: { zh: "Mandiant：TEMP.Hermit 與 APT38 目標與手法不同，但共用惡意程式開發資源。", en: "Mandiant: TEMP.Hermit and APT38 differ in targets and TTPs but share malware-development resources." } },
      { date: "2022-03-23", sources: ["mandiant-2022-not-so-lazarus"], summary: { zh: "Mandiant：「Lazarus Group」最常指的即為 TEMP.Hermit，可能隸屬 Lab 110。", en: "Mandiant: 'Lazarus Group' most often refers to TEMP.Hermit, likely subordinate to Lab 110." } }
    ]
  });

  DPRK.addPatch("apt37", {
    intel: [
      { date: "2023-10-10", sources: ["mandiant-2022-not-so-lazarus", "mandiant-2023-structure"], summary: { zh: "Mandiant：APT37 的活動最接近國家保衛省的需求，鎖定脫北者與政府。", en: "Mandiant: APT37's activity aligns most closely with the MSS agenda, targeting defectors and governments." } }
    ]
  });

  DPRK.addPatch("mss", {
    intel: [
      { date: "2023-10-10", sources: ["mandiant-2023-structure"], summary: { zh: "Mandiant：國家保衛省很可能參與監督派駐海外的 IT 工作者。", en: "Mandiant: the MSS likely has some role in supervising forward-deployed IT workers." } }
    ],
    timeline: [
      { date: "2023", zh: "前平壤資訊技術局駐寮國人員移轉至國家保衛省。", en: "Former PITB staff in Laos are transferred to the MSS.", sources: [{ id: "msmt-2025-2", loc: "p.18" }], confidence: "confirmed" }
    ]
  });

  DPRK.addPatch("sac", {
    timeline: [
      { date: "2016-06", zh: "2016 年修憲廢除國防委員會，改設國務委員會。", en: "The 2016 constitutional revision abolishes the National Defence Commission and creates the State Affairs Commission.", sources: ["other-columbia-kls-sac"], confidence: "reported" }
    ]
  });

  DPRK.addPatch("mnd", {
    aliases: ["Ministry of the People's Armed Forces", "MPAF", "KPe.054"],
    timeline: [
      { date: "2017-12-22", zh: "UNSCR 2397 將人民武力省列入 1718 制裁名單（KPe.054）。", en: "UNSCR 2397 adds the Ministry of the People's Armed Forces to the 1718 list (KPe.054).", sources: ["unsc-res-2397", "unsc-1718-list"], confidence: "confirmed" },
      { date: "2020", zh: "人民武力省改名國防省。UN 名單目前以國防省為正名，人民武力省為舊名。", en: "The MPAF is renamed Ministry of National Defence. The UN list now uses MND, with MPAF as the former name.", sources: ["unsc-1718-list"], confidence: "reported" }
    ],
    legal: [
      { kind: "sanction", title: "UNSCR 2397 / 1718 Committee listing KPe.054", date: "2017-12-22", jurisdiction: "UN", sources: ["unsc-res-2397", "unsc-1718-list"],
        summary: { zh: "名單說明：負責朝鮮人民軍一般行政與後勤需求。", en: "List entry: manages the general administrative and logistical needs of the Korean People's Army." } }
    ],
    intel: [
      { date: "2022-05-16", sources: ["other-2022-05-16-it-advisory"], summary: { zh: "美國 IT 工作者指引：國防省與人民軍下屬軍事單位派遣 IT 工作者。", en: "US IT-worker guidance: military entities under the Ministry of Defense and the KPA dispatch IT workers." } }
    ]
  });

  DPRK.addPatch("mps", {
    aliases: ["Ministry of People's Security", "Ministry of Social Security"],
    timeline: [
      { date: "2020", zh: "人民保安省改名社會安全省。Daily NK 在 2020-06 報導了改名背景。", en: "The Ministry of People's Security is renamed Ministry of Social Security. Daily NK reported the background in June 2020.", sources: ["dailynk-2020-06-16-mps-rename"], confidence: "reported" }
    ]
  });

  DPRK.addPatch("maei", {
    timeline: [
      { date: "2016-03-02", zh: "UNSCR 2270 列名原子能工業省（KPe.027）。", en: "UNSCR 2270 lists the Ministry of Atomic Energy Industry (KPe.027).", sources: ["unsc-res-2270", "unsc-1718-list"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "advisory", title: "Guidance on the DPRK Information Technology Workers", date: "2022-05-16", jurisdiction: "US", sources: ["other-2022-05-16-it-advisory"],
        summary: { zh: "原子能工業省列為派遣 IT 工作者的實體之一。", en: "Lists the Ministry of Atomic Energy Industry among entities dispatching IT workers." } }
    ]
  });

  DPRK.addPatch("mid", {
    timeline: [
      { date: "2016-03-02", zh: "UNSCR 2270 列名軍需工業部（KPe.028）。", en: "UNSCR 2270 lists the Munitions Industry Department (KPe.028).", sources: ["unsc-res-2270", "unsc-1718-list"], confidence: "confirmed" }
    ],
    intel: [
      { date: "2019-08-30", sources: [{ id: "poe-2019-691", loc: "¶41–42" }], summary: { zh: "專家小組：軍需工業部透過下屬貿易公司在歐、亞、非、中東派駐數百名 IT 工作者，月收入 3,000–5,000 美元。", en: "Panel of Experts: the MID uses subordinate trading firms to station hundreds of IT workers in Europe, Asia, Africa and the Middle East, earning $3,000–5,000 a month." } }
    ]
  });

  DPRK.addPatch("office-39", {
    timeline: [
      { date: "2016-03-02", zh: "UNSCR 2270 列名 39 號室（KPe.030）。", en: "UNSCR 2270 lists Office 39 (KPe.030).", sources: ["unsc-res-2270", "unsc-1718-list"], confidence: "confirmed" }
    ]
  });

  DPRK.addPatch("gb-313", {
    timeline: [
      { date: "2018-09-13", zh: "OFAC 制裁 313 總局體系的掩護公司延邊銀星與 Volasys Silver Star。", en: "OFAC designates Yanbian Silverstar and Volasys Silver Star, fronts later placed under the 313 General Bureau.", sources: ["ofac-2018-09-13", { id: "msmt-2025-2", loc: "p.21" }], confidence: "confirmed" },
      { date: "2022-05-16", zh: "美國指引指 313 總局派遣北韓大多數海外 IT 工作者。", en: "US guidance says the 313 General Bureau deploys most of the DPRK's overseas IT workforce.", sources: ["other-2022-05-16-it-advisory"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "advisory", title: "Guidance on the DPRK Information Technology Workers", date: "2022-05-16", jurisdiction: "US", sources: ["other-2022-05-16-it-advisory"],
        summary: { zh: "軍需工業部 313 總局控制武器研發生產，並派遣北韓大多數海外 IT 工作者。", en: "The MID's 313 General Bureau controls weapons R&D and production and deploys a majority of the DPRK's IT workforce overseas." } }
    ]
  });

  // one designation covers both companies; each panel gets its own summary so the two do not show the same paragraph
  function ofac2018(zh, en) {
    return { kind: "sanction", title: "Treasury Targets North Korea-Controlled Information Technology Companies in China and Russia", date: "2018-09-13", jurisdiction: "US", sources: ["ofac-2018-09-13"],
      summary: { zh: zh, en: en } };
  }
  DPRK.addPatch("yanbian-silverstar", {
    aliases: ["China Silver Star"],
    legal: [ofac2018("美國財政部指出，延邊銀星名義上為中國 IT 公司，實際由北韓人管理，並與軍需工業部有關。執行長 Jong Song Hwa 同日遭到制裁。",
      "Treasury said Yanbian Silverstar is nominally Chinese but managed by North Koreans and associated with the MID. Its CEO, Jong Song Hwa, was designated the same day.")],
    timeline: [{ date: "2018-09-13", zh: "OFAC 制裁。", en: "Designated by OFAC.", sources: ["ofac-2018-09-13"], confidence: "confirmed" }]
  });
  DPRK.addPatch("volasys-silverstar", {
    legal: [ofac2018("美國財政部指出，Volasys Silver Star 為延邊銀星設於俄羅斯的掩護公司，兩者同日遭到制裁。",
      "Treasury said Volasys Silver Star is Yanbian Silverstar's front company in Russia. The two were designated the same day.")],
    timeline: [{ date: "2018-09-13", zh: "OFAC 以延邊銀星的俄羅斯掩護公司身分制裁。", en: "Designated by OFAC as Yanbian Silverstar's Russia-based front.", sources: ["ofac-2018-09-13"], confidence: "confirmed" }]
  });

  DPRK.addPatch("chinyong", {
    aliases: ["Jinyong IT Cooperation Company"],
    timeline: [
      { date: "2023-05-23", zh: "OFAC 制裁 Chinyong，稱其與人民武力省有關，派遣 IT 工作者團至俄羅斯與寮國。", en: "OFAC designates Chinyong, associating it with the MPAF and its IT-worker delegations in Russia and Laos.", sources: ["ofac-2023-05-23", "ofac-2023-05-23-fr"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "sanction", title: "OFAC SDN designation: Chinyong Information Technology Cooperation Company (E.O. 13687)", date: "2023-05-23", jurisdiction: "US", sources: ["ofac-2023-05-23", "ofac-2023-05-23-fr"],
        summary: { zh: "財政部指出 Chinyong 與人民武力省有關，透過所控公司在俄羅斯、寮國僱用北韓 IT 工作者團。其海參崴代表 Kim Sang Man 同時遭到制裁。", en: "Treasury says Chinyong is associated with the MPAF and employs DPRK IT-worker delegations in Russia and Laos via companies it controls. Its Vladivostok representative Kim Sang Man was also designated." } }
    ]
  });

  DPRK.addPatch("bureau-61", {
    intel: [
      { date: "2023-05-23", sources: ["ofac-2023-05-23", { id: "msmt-2025-2", loc: "p.22" }], summary: { zh: "OFAC 2023 年的公告僅指出 Chinyong 與人民武力省有關，未提及 61 局。2025 年的報告則指出 61 局至少自 2021 年起經營 Chinyong 派遣團。", en: "OFAC's 2023 action only links Chinyong to the MPAF and does not name Bureau 61. The 2025 report says Bureau 61 has run Chinyong's delegations since at least 2021." } }
    ]
  });

  DPRK.addPatch("sed", {
    intel: [
      { date: "2022-05-16", sources: ["other-2022-05-16-it-advisory"], summary: { zh: "美國指引：平壤資訊技術局隸屬勞動黨中央委員會科學教育部，是派遣 IT 工作者的實體之一。", en: "US guidance: the Pyongyang Information Technology Bureau belongs to the Central Committee's Science and Education Department and dispatches IT workers." } }
    ]
  });

  DPRK.addPatch("pitb", {
    timeline: [
      { date: "2022-05-16", zh: "美國 IT 工作者指引點名「中央委員會科學教育部平壤資訊技術局」。", en: "US IT-worker guidance names the 'Pyongyang Information Technology Bureau of the Central Committee's Science and Education Department'.", sources: ["other-2022-05-16-it-advisory"], confidence: "confirmed" },
      { date: "2023", zh: "駐寮國的前 PITB 人員移轉至國家保衛省。", en: "Former PITB staff in Laos are transferred to the MSS.", sources: [{ id: "msmt-2025-2", loc: "p.18" }], confidence: "confirmed" }
    ],
    legal: [
      { kind: "advisory", title: "Guidance on the DPRK Information Technology Workers", date: "2022-05-16", jurisdiction: "US", sources: ["other-2022-05-16-it-advisory"],
        summary: { zh: "列為「較不知名」的 IT 工作者派遣實體。", en: "Listed among 'lesser-known' entities dispatching IT workers." } }
    ]
  });

  DPRK.addPatch("it-worker-unit-mid", {
    intel: [
      { date: "2022-05-16", sources: ["other-2022-05-16-it-advisory"], summary: { zh: "美國指引：數千名北韓 IT 工作者主要在中國與俄羅斯，個人年收入可逾 30 萬美元，團隊逾 300 萬美元。", en: "US guidance: thousands of DPRK IT workers, mainly in China and Russia. Individuals can earn over $300,000 a year and teams over $3 million." } }
    ]
  });

  /* 下列為 D 擁有的歷史 id（若 D 移除該 id，validator 會報 E14） */
  DPRK.addPatch("lazarus", {
    aliases: ["Hidden Cobra"],
    timeline: [
      { date: "2018-09-06", zh: "美國對 Park Jin Hyok 的刑事告訴稱其所屬駭客團隊即私部門所稱 Lazarus Group。", en: "The US complaint against Park Jin Hyok calls his team the 'Lazarus Group' known to the private sector.", sources: ["doj-2018-park"], confidence: "confirmed" },
      { date: "2019-09-13", zh: "OFAC 制裁 Lazarus Group，稱其隸屬偵察總局第 3 局 110 研究所。", en: "OFAC designates the Lazarus Group as subordinate to the 110th Research Center, 3rd Bureau of the RGB.", sources: ["ofac-2019-09-13"], confidence: "confirmed" },
      { date: "2021-02-17", zh: "美國起訴 Jon Chang Hyok、Kim Il、Park Jin Hyok。", en: "US indicts Jon Chang Hyok, Kim Il and Park Jin Hyok.", sources: ["doj-2021-02-17"], confidence: "confirmed" }
    ],
    legal: [
      { kind: "sanction", title: "Treasury Sanctions North Korean State-Sponsored Malicious Cyber Groups", date: "2019-09-13", jurisdiction: "US", sources: ["ofac-2019-09-13"],
        summary: { zh: "Lazarus Group 隸屬偵察總局第 3 局 110 研究所，Bluenoroff 與 Andariel 為其子群。", en: "Lazarus Group is subordinate to the 110th Research Center, 3rd Bureau of the RGB, and Bluenoroff and Andariel are its sub-groups." } },
      { kind: "indictment", title: "United States v. Jon Chang Hyok, Kim Il, Park Jin Hyok (C.D. Cal.)", date: "2021-02-17", jurisdiction: "US", sources: ["doj-2021-02-17"],
        summary: { zh: "涵蓋 2014 年的 Sony 案、銀行竊盜、2017 年的 WannaCry 2.0、AppleJeus 加密貨幣程式等。", en: "Covers the 2014 Sony hack, bank heists, WannaCry 2.0 in 2017 and the AppleJeus crypto apps, among others." } }
    ],
    intel: [
      { date: "2018-10-03", sources: ["mandiant-2018-apt38"], summary: { zh: "Mandiant：「Lazarus」是多個行動群組的總稱，藉由共用惡意程式開發資源與國家支持相互連結。", en: "Mandiant: 'Lazarus' covers multiple operational groups linked mainly by shared malware development and state sponsorship." } },
      { date: "2019-08-30", sources: [{ id: "poe-2019-691", loc: "¶60, fn.31" }], summary: { zh: "專家小組指出各國與廠商命名不一，列舉 Lazarus、APT37、APT38、Kimsuky、Lab 110、121 局等。", en: "Panel of Experts notes differing naming conventions, listing Lazarus, APT37, APT38, Kimsuky, Lab 110 and Bureau 121 among others." } }
    ]
  });

  DPRK.addPatch("mirim-college", {
    aliases: ["Pyongyang University of Automation", "Command Automation College of the Chosun People's Army", "Kim Il Military University", "Mirim University", "Military Camp 144 of the Korean People's Army"],
    timeline: [
      { date: "2023-05-23", zh: "OFAC 以「平壤自動化大學」之名制裁，列出的別名包括美林大學、金日軍事大學。OFAC 載明「成立於 1981 年」，與 CSIS、HP 所稱的 1986 年不一致。", en: "OFAC designates it as 'Pyongyang University of Automation', with aliases including Mirim College and Kim Il Military University. OFAC gives 'established 1981', which conflicts with the 1986 given by CSIS and HP.", sources: ["ofac-2023-05-23", "ofac-2023-05-23-fr"], confidence: "disputed" }
    ],
    legal: [
      { kind: "sanction", title: "OFAC SDN designation: Pyongyang University of Automation (E.O. 13687)", date: "2023-05-23", jurisdiction: "US", sources: ["ofac-2023-05-23", "ofac-2023-05-23-fr"],
        summary: { zh: "北韓首要的網路教育機構之一，畢業生多進入偵察總局所屬單位。", en: "One of the DPRK's premier cyber instruction institutions, and many graduates go on to RGB units." } }
    ]
  });

  DPRK.addPatch("unit-180", {
    intel: [
      { date: "2017-05-21", sources: ["reuters-2017-unit-180"], summary: { zh: "路透社引述脫北者金興光：偵察總局 180 部隊負責駭入金融機構牟利。文中坦言並無確證，也未有起訴。", en: "Reuters, citing defector Kim Heung-kwang: RGB Unit 180 hacks financial institutions for cash. The article notes no conclusive proof or charges." } }
    ]
  });
})();

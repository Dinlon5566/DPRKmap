/*
 * data/corroboration.js — 替原本只有 MSMT/2025/2 一個來源的實體補上獨立佐證。
 * 擁有者：corroboration agent。只用 DPRK.addPatch，不定義新實體。
 * 來源宣告在 data/sources-corroboration.js（另引用 sources-msmt / sources-era3 / sources-historical / sources-intel 既有 id）。
 * 找不到獨立來源的單位，加一則 intel 明說「僅見於 MSMT 報告」，讓讀者看得到證據基礎。
 */
(function () {
  var M = 'msmt-2025-2';
  var CSIS = 'other-csis-2015-nk-cyber-ops';
  var POE23_FIG = { id: 'poe-2023-171', loc: 'p. 69, figure XXXVII' };

  function onlyMsmt() {
    // kind 'single-source': the panel shows this as one status line under the description, not as an intel entry
    return {
      kind: 'single-source',
      date: '2026-12',
      sources: [M],
      summary: {
        zh: '目前僅找到一份公開來源：2025 年多邊制裁監督報告。',
        en: 'Only one public source has been found so far: the 2025 multilateral sanctions-monitoring report.'
      }
    };
  }

  /* ---------- 軍方指揮鏈 ---------- */

  DPRK.addPatch('kpa-supreme-command', {
    sources: [{ id: CSIS, loc: 'p. 45' }],
    intel: [
      { date: '2015-12', sources: [{ id: CSIS, loc: 'p. 45' }],
        summary: {
          zh: '美國智庫 CSIS 2015 年報告指出：總參謀部名義上隸屬人民武力部，實際上直接受人民軍最高司令官金正恩指揮。',
          en: "A 2015 CSIS study says the General Staff Department, though nominally under the Ministry of the People's Armed Forces, is in practice directly controlled by the KPA supreme commander, Kim Jong Un."
        } }
    ]
  });

  DPRK.addPatch('gsd', {
    sources: [{ id: CSIS, loc: 'pp. 5–6, 45' }],
    intel: [
      { date: '2015-12', sources: [{ id: CSIS, loc: 'pp. 5–6, 45' }],
        summary: {
          zh: 'CSIS 2015 年報告將總參謀部與偵察總局並列為掌握北韓大部分網路能力的兩個機關：總參謀部負責作戰規劃與戰時的軍事網路部隊，偵察總局負責平時的挑釁行動。報告指出總參謀部直接向最高司令官負責，但未明確指出偵察總局隸屬總參謀部。',
          en: "A 2015 CSIS study names the GSD and the RGB as the two bodies that control most of North Korea's known cyber capability. The GSD handles operational planning and wartime military cyber units, and the RGB handles peacetime provocations. It says the GSD answers directly to the supreme commander, but does not state outright that the RGB sits under the GSD."
        } }
    ]
  });

  DPRK.addPatch('moranbong', { intel: [onlyMsmt()] });

  /* ---------- 偵察總局第 3 局下的網路單位（2023 年聯合國專家小組圖） ---------- */

  DPRK.addPatch('rc-63', {
    sources: [POE23_FIG],
    intel: [
      { date: '2023-03-07', sources: [POE23_FIG],
        summary: {
          zh: '聯合國 1718 委員會專家小組 2023 年報告（S/2023/171）依會員國資料，畫出偵察總局第 3 局（技術偵察局）下的網路單位，其中「63 研究中心」標注對應駭客組織 Kimsuky。這與 2025 年制裁監督報告組織圖的畫法一致，但與該報告正文另一處「2015 年起直屬偵察總局」的說法不同。',
          en: "The UN 1718 Committee Panel of Experts' 2023 report (S/2023/171) uses Member State information to chart the cyber units under the RGB's Third Bureau (Technical Surveillance Bureau). It annotates the \"63 Research Center\" as Kimsuky. This matches the 2025 sanctions-monitoring report's organisation chart, but not another passage of that report's text, which says the centre has reported directly to the RGB since 2015."
        } }
    ]
  });

  DPRK.addPatch('office-970', {
    sources: [POE23_FIG],
    intel: [
      { date: '2023-03-07', sources: [POE23_FIG],
        summary: {
          zh: '聯合國專家小組 2023 年報告（S/2023/171）的組織圖將「970 辦公室（Office 970）」列於偵察總局第 3 局之下，並標注對應駭客組織 Andariel。2025 年報告所稱專家小組「早先已指出」的關聯，即指這張圖。',
          en: "The Panel of Experts' 2023 report (S/2023/171) draws \"Office 970\" under the RGB's Third Bureau and annotates it as Andariel. This is the earlier Panel link that the 2025 report refers to."
        } }
    ],
    related: ['andariel']
  });

  DPRK.addPatch('liaison-414', {
    sources: [POE23_FIG, { id: CSIS, loc: 'pp. 43–44' }],
    intel: [
      { date: '2023-03-07', sources: [POE23_FIG],
        summary: {
          zh: '聯合國專家小組 2023 年報告（S/2023/171）的組織圖將「414 聯絡所」列為偵察總局第 3 局下的正式網路單位之一，但未標注對應的駭客組織。',
          en: "The Panel of Experts' 2023 report (S/2023/171) lists the \"414 Liaison Office\" as one of the official cyber units under the RGB's Third Bureau, but annotates no hacking group to it."
        } },
      { date: '2015-12', sources: [{ id: CSIS, loc: 'pp. 43–44' }],
        summary: {
          zh: 'CSIS 2015 年報告指出，南韓媒體常將 414 與 128 聯絡所稱為偵察總局的主要網路單位。但依公開資料，兩個聯絡所原本負責與在南韓的間諜網聯絡、監視南韓執法與安全機關，網路僅是手段之一。當時 CSIS 將兩者列於偵察總局第 1 局（作戰局）之下，與專家小組 2023 年組織圖所繪的第 3 局不同。',
          en: 'A 2015 CSIS study notes that South Korean media often call the 414 and 128 Liaison Offices major RGB cyber units. Open sources, however, describe their job as keeping contact with spy networks in South Korea and watching its police and security agencies, with hacking as one tool among many. CSIS then placed them in the RGB 1st (Operations) Bureau, not the Third Bureau shown in the Panel’s 2023 chart.'
        } }
    ]
  });

  /* ---------- APT ---------- */

  DPRK.addPatch('ta408', {
    sources: ['other-microsoft-2020-11-cerium', 'other-microsoft-naming', 'mandiant-2022-not-so-lazarus', 'other-proofpoint-2021-ta406'],
    aliases: ['Ruby Sleet'],
    intel: [
      { date: '2020-11-13', sources: ['other-microsoft-2020-11-cerium'],
        summary: {
          zh: 'Microsoft 首次公開點名 Cerium，指為源自北韓的行動者。Cerium 冒充世界衛生組織人員，以 COVID-19 為主題寄送魚叉式釣魚信，鎖定研發疫苗與療法的公司。',
          en: 'Microsoft first named Cerium publicly as an actor originating from North Korea. Cerium sent COVID-19-themed spear-phishing emails posing as World Health Organization staff, aimed at companies researching vaccines and treatments.'
        } },
      { date: '2026-11', sources: ['other-microsoft-naming'],
        summary: {
          zh: 'Microsoft 的威脅行動者命名表將舊名 CERIUM 改稱 Ruby Sleet，來源國標為北韓。',
          en: "Microsoft's threat-actor naming table renames CERIUM as Ruby Sleet and lists its origin as North Korea."
        } },
      { date: '2021-11', sources: ['other-proofpoint-2021-ta406'],
        summary: {
          zh: 'Proofpoint 將外界統稱為 Kimsuky 的活動分為 TA406、TA408、TA427 三個行動者，證實 TA408 是獨立追蹤的群集。',
          en: 'Proofpoint splits the activity others call Kimsuky into three actors: TA406, TA408 and TA427. This confirms that TA408 is tracked as a separate cluster.'
        } },
      { date: '2022-03-23', sources: ['mandiant-2022-not-so-lazarus'],
        summary: {
          zh: 'Mandiant 認為開源報告中的「CERIUM」活動，對應 2021 年新設、專攻 COVID-19 情報的 325 局。2025 年報告則將 TA408（Cerium）列於 63 研究中心之下，兩說並存。',
          en: 'Mandiant assesses that the activity tracked in open sources as "CERIUM" corresponds to Bureau 325, set up in 2021 to target COVID-19 information. The 2025 report instead places TA408 (Cerium) under the 63 Research Center. Both views stand.'
        } }
    ],
    timeline: [
      { date: '2020-11-13', zh: 'Microsoft 公開 Cerium 以冒充世衛人員的釣魚信攻擊疫苗研發公司。',
        en: 'Microsoft discloses Cerium phishing vaccine developers while posing as WHO staff.',
        sources: ['other-microsoft-2020-11-cerium'], confidence: 'reported' }
    ],
    related: ['bureau-325']
  });

  DPRK.addPatch('konni', {
    sources: ['poe-2021-211', 'poe-2022-132', 'other-rfa-2024-02-22-konni', 'other-microsoft-naming', 'other-proofpoint-2021-ta406'],
    aliases: ['Opal Sleet'],
    intel: [
      { date: '2021-03-04', sources: [{ id: 'poe-2021-211', loc: 'para. 128, fn. 113, p. 49' }],
        summary: {
          zh: '聯合國專家小組報告：2020 年 10 月寄給小組專家的偽冒釣魚信，所用 IP 位址先前曾被 Kimsuky 與 Konni 使用。另有會員國向小組指認 Konni 是北韓的威脅行動者。',
          en: 'UN Panel of Experts: a spoofed phishing email sent to a Panel expert in October 2020 came from an IP address previously used by Kimsuky and Konni. A Member State told the Panel that Konni is a DPRK threat actor.'
        } },
      { date: '2022-03-01', sources: [{ id: 'poe-2022-132', loc: 'para. 159, pp. 75–76' }],
        summary: {
          zh: '聯合國專家小組報告引用資安業者：Konni 以新年賀詞為誘餌，對俄羅斯外交部門發動魚叉式網路釣魚。',
          en: 'UN Panel of Experts, citing a security firm: Konni targeted the Russian diplomatic sector with New Year-greeting spear-phishing lures.'
        } },
      { date: '2024-02-22', sources: ['other-rfa-2024-02-22-konni'],
        summary: {
          zh: '德國資安機構 DCSO 發現，KONNI 惡意程式藏在俄羅斯外交部內部文件傳輸軟體「Statistika KZU」的植入後門安裝檔中。顯示兩國靠攏後，北韓對俄羅斯政府的網路諜報仍在持續。',
          en: 'German security firm DCSO found KONNI malware inside a backdoored installer for "Statistika KZU", software for the Russian Foreign Ministry\'s internal document transfers. This is evidence that DPRK cyber-espionage against Russia continues despite closer ties.'
        } },
      { date: '2026-11', sources: ['other-microsoft-naming', 'other-proofpoint-2021-ta406'],
        summary: {
          zh: '廠商命名對照：Microsoft 將 Konni 歸入 Opal Sleet，同一列也列出 APT43、Velvet Chollima。Proofpoint 則指出 TA406 為外界稱為 Kimsuky、Thallium 與 Konni Group 的活動之一，並同時從事加密貨幣詐騙與性勒索等牟利行動。',
          en: 'Vendor naming: Microsoft groups Konni under Opal Sleet, in a row that also lists APT43 and Velvet Chollima. Proofpoint says TA406 is one of the actors behind activity tracked as Kimsuky, Thallium and Konni Group, and that it also runs profit-driven cryptocurrency and sextortion scams.'
        } }
    ],
    timeline: [
      { date: '2020-10', zh: '聯合國專家小組成員收到釣魚信，寄件 IP 曾被 Konni 使用。',
        en: 'A Panel of Experts member receives a phishing email from an IP address previously used by Konni.',
        sources: [{ id: 'poe-2021-211', loc: 'para. 128' }], confidence: 'reported' },
      { date: '2022-01', zh: '資安業者公開 Konni 以新年賀詞釣魚攻擊俄羅斯外交部門。',
        en: 'A security firm publishes Konni’s New Year-themed phishing of the Russian diplomatic sector.',
        sources: [{ id: 'poe-2022-132', loc: 'para. 159' }], confidence: 'reported' },
      { date: '2024-02', zh: 'DCSO 公開 KONNI 藏在俄羅斯外交部軟體的後門安裝檔中。',
        en: 'DCSO discloses KONNI hidden in a backdoored installer for Russian Foreign Ministry software.',
        sources: ['other-rfa-2024-02-22-konni'], confidence: 'reported' }
    ]
  });

  DPRK.addPatch('bureau-325', {
    sources: ['dailynk-2021-02-05-bureau-325', 'mandiant-2022-not-so-lazarus', 'mandiant-2023-structure'],
    aliases: ['Bureau 325', 'Group 325'],
    intel: [
      { date: '2021-02-05', sources: ['dailynk-2021-02-05-bureau-325'],
        summary: {
          zh: 'Daily NK 引述北韓內部消息：325 局於第八次黨大會前的 2021-01-03 成立，名義上屬偵察總局，實際直接向金正恩報告。任務是竊取 COVID-19 疫苗技術，以及主要國家的科技與金融情報。325 局分五個隊，國內兩個研究所約 800 人，成員來自既有駭客組織與頂尖 IT 大學畢業生。',
          en: 'Daily NK, citing sources inside North Korea: Bureau 325 was created on 3 January 2021, just before the Eighth Party Congress. Nominally under the RGB, it reports directly to Kim Jong Un. Its job is to steal COVID-19 vaccine technology and science, technology and financial information from major countries. It has five teams, about 800 staff in two domestic labs, drawn from existing hacking groups and top IT graduates.'
        } },
      { date: '2022-03-23', sources: ['mandiant-2022-not-so-lazarus'],
        summary: {
          zh: 'Mandiant 評估 325 局隸屬偵察總局，對應開源報告中的「CERIUM」活動，人員可能從 TEMP.Hermit、Kimsuky 等群集抽調。325 局的目標後來由 COVID-19 擴大到脫北者、國防、政府、媒體與加密貨幣服務。',
          en: 'Mandiant assesses Bureau 325 sits in the RGB and corresponds to activity tracked as "CERIUM", probably staffed with people drafted from clusters such as TEMP.Hermit and Kimsuky. Its targeting later widened from COVID-19 to defectors, defence, governments, media and cryptocurrency services.'
        } },
      { date: '2023-10-10', sources: ['mandiant-2023-structure'],
        summary: {
          zh: 'Mandiant 2023 年組織評估重申，325 局於 2021 年 1 月公開，整合多個團隊專攻 COVID-19 情報。評估並認為 UNC2226 是支援此任務的活動群集之一。',
          en: "Mandiant's 2023 structure assessment repeats that Bureau 325 surfaced in January 2021 as a joint COVID-19 intelligence effort, and identifies UNC2226 as one activity cluster supporting that mission."
        } }
    ],
    timeline: [
      { date: '2021-01-03', zh: '據 Daily NK，325 局成立，直接向金正恩報告。',
        en: 'According to Daily NK, Bureau 325 is set up, reporting directly to Kim Jong Un.',
        sources: ['dailynk-2021-02-05-bureau-325'], confidence: 'reported' }
    ],
    related: ['rgb', 'ta408', 'kimsuky']
  });

  /* ---------- 國防省 53 局的掩護公司 ---------- */

  DPRK.addPatch('osong-shipping', {
    sources: ['ofac-2025-01-16'],
    aliases: ['Korea Osong Shipping Co'],
    legal: [
      { kind: 'sanction', title: 'OFAC designation of Korea Osong Shipping Co (E.O. 13722)', date: '2025-01-16', jurisdiction: 'US (OFAC)',
        sources: ['ofac-2025-01-16'],
        summary: {
          zh: '美國財政部以 53 局掩護公司為由制裁，同時制裁其駐瀋陽首席代表孫京植（Son Kyong Sik）。',
          en: 'Sanctioned by the US Treasury as a Department 53 front. Its Shenyang-based chief representative, Son Kyong Sik, was designated at the same time.'
        } }
    ],
    intel: [
      { date: '2025-01-16', sources: ['ofac-2025-01-16'],
        summary: {
          zh: '美國財政部：Osong 至少自 2022 年起在寮國維持 IT 工作者代表團，成員以化名承接加密貨幣交易所、網站與手機 App 等專案。',
          en: 'US Treasury: Osong has kept DPRK IT-worker delegations in Laos since at least 2022, whose members used aliases on projects such as cryptocurrency exchanges, websites and mobile apps.'
        } }
    ],
    related: ['liaoning-cti']
  });

  DPRK.addPatch('liaoning-cti', {
    sources: ['ofac-2025-01-16'],
    aliases: ['Liaoning China Trade Industry Co., Ltd', 'Liaoning China Trade'],
    legal: [
      { kind: 'sanction', title: 'OFAC designation of Liaoning China Trade Industry Co., Ltd (E.O. 13687)', date: '2025-01-16', jurisdiction: 'US (OFAC)',
        sources: ['ofac-2025-01-16'],
        summary: {
          zh: '美國財政部以實質支援 53 局為由制裁該中國公司。',
          en: 'The US Treasury sanctioned this China-based company for materially supporting Department 53.'
        } }
    ],
    intel: [
      { date: '2025-01-16', sources: ['ofac-2025-01-16'],
        summary: {
          zh: '美國財政部：該公司將電腦、顯示卡、HDMI 線與網路設備運往 53 局，支援其海外 IT 工作者活動。',
          en: 'US Treasury: the company shipped computers, graphics cards, HDMI cables and network equipment to Department 53 to support its overseas IT-worker activity.'
        } }
    ],
    related: ['osong-shipping']
  });

  DPRK.addPatch('junggongchon', { intel: [onlyMsmt()] });
  DPRK.addPatch('kktc', { intel: [onlyMsmt()] });

  /* ---------- 原子能工業省、社會安全省 ---------- */

  DPRK.addPatch('office-607', {
    intel: [
      onlyMsmt(),
      { date: '2020-03-02', sources: [{ id: 'poe-2020-151', loc: 'para. 127, p. 53' }],
        summary: {
          zh: '對照：聯合國專家小組 2020 年報告指出萬景台電腦技術公司（KMCTC）與勞動黨軍需工業部有關，未提及 607 管理所或原子能工業省。「607 管理所經營 KMCTC」目前僅有 2025 年的制裁監督報告一個來源。',
          en: 'For comparison: the Panel of Experts’ 2020 report links the Korea Mangyongdae Computer Technology Corporation (KMCTC) to the WPK Munitions Industry Department and mentions neither the 607 Management Office nor the atomic-energy ministry. The claim that the 607 office runs KMCTC still rests on the 2025 sanctions-monitoring report alone.'
        } }
    ]
  });

  DPRK.addPatch('amnokgang', {
    sources: ['ofac-2026-03-12', 'ofac-sdn-amnokgang', 'ofac-2026-10-28', { id: 'poe-2024-215', loc: 'annex 87, p. 493' }],
    aliases: ['Amnokgang Technology Development Company', 'Korea Amnokgang Technology Development Company', 'Korea Aprokgang Technology Company'],
    legal: [
      { kind: 'sanction', title: 'OFAC designation of Amnokgang Technology Development Company (E.O. 13810)', date: '2026-03-12', jurisdiction: 'US (OFAC)',
        sources: ['ofac-2026-03-12', 'ofac-sdn-amnokgang'],
        summary: {
          zh: '美國財政部以「在北韓資訊科技產業營運」為由制裁，指 Amnokgang 管理海外 IT 工作者代表團，並非法採購、轉賣軍用與商用技術。同案也制裁越南換匯商 Nguyen Quang Viet 及其公司。財政部指稱他在 2023 年中至 2025 年中為北韓人將約 250 萬美元兌換為加密貨幣，其中包括 Amnokgang IT 工作者的收入。',
          en: "Sanctioned by the US Treasury for operating in North Korea's IT industry. Treasury says it manages overseas IT-worker delegations and illicitly procures and resells military and commercial technology. The same action targeted Vietnamese money-changer Nguyen Quang Viet and his company. Treasury alleges he converted about US$2.5 million into cryptocurrency for North Koreans between mid-2023 and mid-2025, including earnings of Amnokgang-linked IT workers."
        } }
    ],
    intel: [
      { date: '2024-03-07', sources: [{ id: 'poe-2024-215', loc: 'annex 87, p. 493' }],
        summary: {
          zh: '聯合國專家小組 2024 年報告依俄羅斯公司登記資料，將「Amnokgang Technology Development Corporation 海參崴代表處」列為可能僱用北韓人的在俄北韓企業。俄方答覆後，小組仍無法確認該代表處是否仍在營運。',
          en: 'The Panel of Experts’ 2024 report, using Russian company-registry records, lists an "Amnokgang Technology Development Corporation Vladivostok Representative Office" among DPRK-linked firms in Russia that may employ North Korean nationals. After Russia’s reply the Panel could not tell whether it was still operating.'
        } },
      { date: '2026-03-12', sources: ['ofac-2026-03-12', 'ofac-sdn-amnokgang'],
        summary: {
          zh: '美國的制裁公告與 SDN 名單均未載明 Amnokgang 的上級機關。「隸屬社會安全省」目前仍僅見於 2025 年的制裁監督報告。',
          en: "Neither the US press release nor the SDN entry names Amnokgang's parent body. Its placement under the Ministry of Public Security still rests on the 2025 sanctions-monitoring report."
        } }
    ],
    timeline: [
      { date: '2026-10-28', zh: '美國制裁俄羅斯中間人 Vitold Obertas，指其為包括 Amnokgang 在內的北韓方處理非法金流。',
        en: 'The US sanctions Russian intermediary Vitold Obertas for handling illicit DPRK financial transactions, including for Amnokgang.',
        sources: ['ofac-2026-10-28'], confidence: 'confirmed' }
    ]
  });

  /* ---------- 39 號室：Kyonghung ---------- */

  var KH = ['other-joongang-2024-02-14-kyonghung', 'other-segye-2024-02-14-kyonghung', 'other-rfa-2024-02-15-kyonghung'];

  DPRK.addPatch('kyonghung-it', {
    sources: KH,
    aliases: ['Gyonghung Information Technology Co.', '경흥정보기술교류사'],
    intel: [
      { date: '2024-02-14', sources: KH,
        summary: {
          zh: '南韓國家情報院公布，該組織約 15 人，住在丹東一家成衣廠宿舍。他們為南韓犯罪集團製作數千個非法賭博網站，每個收費 5,000 美元，維護費每月 3,000 美元。成員冒用中國人身分接案，並在網站植入惡意程式，蒐集約 1,100 名南韓人的個資。Kyonghung 隸屬為金正恩管理私人資金的勞動黨機關（RFA 稱 39 號室），負責人是偵察總局出身的官員。',
          en: "South Korea's National Intelligence Service disclosed that this group of about 15 people, housed in a garment-factory dormitory in Dandong, built thousands of illegal gambling sites for South Korean crime rings. It charged US$5,000 per site plus US$3,000 a month for upkeep. Its members posed as Chinese developers to win work and planted malicious code to harvest personal data on about 1,100 South Koreans. The group belongs to the party body that manages Kim Jong Un's private funds (RFA: Bureau 39), and its head is a former RGB official."
        } }
    ],
    timeline: [
      { date: '2024-02-14', zh: '南韓國家情報院公開 Kyonghung 為南韓犯罪集團製作賭博網站的實況。',
        en: "South Korea's NIS publicly exposes Kyonghung's gambling-site work for South Korean crime rings.",
        sources: KH, confidence: 'reported' }
    ]
  });

  DPRK.addPatch('kyonghung-trading-bureau', {
    sources: ['other-joongang-2024-02-14-kyonghung', 'other-rfa-2024-02-15-kyonghung'],
    intel: [
      { date: '2024-02-15', sources: ['other-joongang-2024-02-14-kyonghung', 'other-rfa-2024-02-15-kyonghung'],
        summary: {
          zh: '部分佐證：南韓國家情報院 2024 年公布時，僅指出 Kyonghung IT 隸屬為金正恩管理資金的勞動黨機關（39 號室），並每月上繳收入。公布內容未提及「Kyonghung 貿易局」這個中間層。截至 2026-12，此貿易局本身仍僅見於 2025 年的制裁監督報告。',
          en: "Partial corroboration: when South Korea's NIS went public in 2024 it said only that Kyonghung IT belongs to the party body that manages Kim Jong Un's funds (Office 39) and remits earnings monthly. It did not mention a \"Kyonghung Trading Bureau\" in between. As of 2026-12 the trading bureau itself appears only in the 2025 sanctions-monitoring report."
        } }
    ]
  });

  /* ---------- 軍需工業部體系 ---------- */

  DPRK.addPatch('sinhung-it', {
    sources: [{ id: 'poe-2019-691', loc: 'annex 13, p. 80' }, { id: 'poe-2020-151', loc: 'para. 99, p. 46; annex 30, p. 158' }],
    aliases: ['Sinhung IT Trading Co.'],
    intel: [
      { date: '2019-08-30', sources: [{ id: 'poe-2019-691', loc: 'annex 13, p. 80' }],
        summary: {
          zh: '聯合國專家小組 2019 年期中報告的附件依會員國資料，將「Sinhung IT Trading Corporation」列為軍需工業部下屬的貿易公司之一。因此這個名稱並非 2025 年報告所稱「首度公開」，該報告僅是首次將其與 313 總局連結。',
          en: 'An annex to the Panel of Experts’ 2019 mid-term report, based on Member State information, lists "Sinhung IT Trading Corporation" among the trading corporations under the Munitions Industry Department. The name was therefore public before the 2025 report. What that report adds is the link to the 313 General Bureau.'
        } },
      { date: '2020-03-02', sources: [{ id: 'poe-2020-151', loc: 'para. 99, p. 46' }],
        summary: {
          zh: '專家小組 2020 年報告：Sinhung IT Trading Co. 等軍需工業部下屬公司自 2019 年 5 月起參加平壤國際商品展覽會。',
          en: 'The Panel’s 2020 report says Sinhung IT Trading Co. and other Munitions Industry Department companies have taken part in the Pyongyang International Trade Fair since at least May 2019.'
        } }
    ],
    related: ['mid']
  });

  DPRK.addPatch('ryugyong', {
    sources: ['other-rok-mofa-2023-09-01'],
    aliases: ['Ryugyong Program Development Company', '류경프로그램개발회사'],
    legal: [
      { kind: 'sanction', title: 'ROK independent sanctions: Ryugyong Program Development Company and five officials', date: '2023-09-01', jurisdiction: 'ROK',
        sources: ['other-rok-mofa-2023-09-01'],
        summary: {
          zh: '南韓外交部依《外匯交易法》等法規，制裁「류경（Ryugyong）程式開發公司」及其社長與駐瀋陽、錦州、丹東代表等 5 人。該公司參與北韓無人武裝裝備開發與派遣 IT 人力。這是南韓首次指定這些對象。',
          en: "South Korea's foreign ministry, under the Foreign Exchange Transactions Act and related law, sanctioned Ryugyong Program Development Company and five officials, including its president and its representatives in Shenyang, Jinzhou and Dandong. The company is involved in developing unmanned armed equipment and dispatching IT workers. It was the first time Seoul had designated them."
        } }
    ],
    intel: [
      { date: '2023-09-01', sources: ['other-rok-mofa-2023-09-01'],
        summary: {
          zh: '南韓的制裁說明與 2025 年制裁監督報告的描述一致：同一家公司既派遣 IT 工作者赴中國，又涉及無人機等武器開發。但南韓公告未提及 75 指導局。',
          en: 'The South Korean designation matches the 2025 sanctions-monitoring report\'s picture of one company that both sends IT workers to China and is involved in drone and other weapons development. The South Korean notice does not, however, mention the 75 Guidance Bureau.'
        } }
    ],
    timeline: [
      { date: '2023-09-01', zh: '南韓將 Ryugyong 程式開發公司與 5 名幹部列入獨自制裁。',
        en: 'South Korea adds Ryugyong Program Development Company and five officials to its independent sanctions list.',
        sources: ['other-rok-mofa-2023-09-01'], confidence: 'confirmed' }
    ]
  });

  DPRK.addPatch('gb-75', { intel: [onlyMsmt()] });
  DPRK.addPatch('sans-fab', { intel: [onlyMsmt()] });
  DPRK.addPatch('sangsin', { intel: [onlyMsmt()] });

  /* ---------- 其他 ---------- */

  DPRK.addPatch('umnal', {
    intel: [
      onlyMsmt(),
      { date: '2026-10-28', sources: ['ofac-2024-03-27', 'ofac-2026-10-28'],
        summary: {
          zh: '以下背景資料未直接提及 Umnal。美國 2024-03-27 制裁海參崴的 Alis 有限公司，指其隸屬 Chinyong。2026-10-28 美方又指出，Alis 在俄羅斯的 IT 工作者代表團由一名北韓人率領。這佐證 Chinyong 在海參崴有合資夥伴，但 Umnal 這個名稱仍僅見於 2025 年的制裁監督報告。',
          en: 'This related context does not name Umnal. The US sanctioned Vladivostok-based Limited Liability Company Alis as a Chinyong subsidiary on 27 March 2024. On 28 October 2026 it said a North Korean leads Alis\'s IT-worker delegation in Russia. This supports Chinyong having a Vladivostok partner company, but the name Umnal still appears only in the 2025 sanctions-monitoring report.'
        } }
    ]
  });

  DPRK.addPatch('state-it-bureau', { intel: [onlyMsmt()] });
})();

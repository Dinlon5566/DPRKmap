/*
 * data/codenames.js — 廠商代號對照：每個代號由哪一家廠商命名。
 * 只用 DPRK.addSources 以外的補充 API（addPatch、addFacts、addEntities、addCodenames、setKo），不改別人的檔。
 *
 * 原則：
 * - 每個代號都引用命名廠商自己的頁面（威脅行為者頁、命名對照表或首次使用該名稱的報告），2026-12-08 開啟。
 * - 掛在哪個實體依命名廠商自己的說法。廠商的範圍與單位不一致時在 note 說明。
 * - 泛稱（Chollima、Sleet、SectorA）與機關番號（Bureau 121、Unit 180、Office 91）不是廠商代號，不登錄。
 * - 每個實體只呼叫一次 addCodenames，條目依廠商名稱排序。
 * - by 的寫法全站一致，與 content/codename-vendors.json 的鍵相同。Mandiant 與 Google TAG 今同屬 Google Threat
 *   Intelligence Group，一律寫作 'Google / Mandiant'。原 Secureworks 反威脅小組的 NICKEL 名稱寫作 'Secureworks'。
 * 來源宣告見 data/sources-codenames.js（其餘引用既有 id）。
 */
(function () {
  function T(zh, en) { return { zh: zh, en: en }; }

  // 共用的短註
  var FORMER = T('Microsoft 2023 年 4 月改用天氣命名法前使用的元素名稱。', 'An element name Microsoft used before its April 2023 switch to weather-based names.');
  var STORM = T('Microsoft 對尚在發展中之群集的暫用編號，命名對照表列於其他名稱欄。', 'A temporary Microsoft number for a developing cluster, given in the other-names column of its naming table.');
  var NEPTUNE = T('Google 威脅情報小組 2026 年 7 月起使用的新名稱，NEPTUNE 表示北韓。', 'The name used by Google Threat Intelligence Group since July 2026. NEPTUNE denotes North Korea.');

  var GM = 'Google / Mandiant';

  // 來源 id
  var MS = 'other-microsoft-naming';
  var MS_TAX = 'other-microsoft-2023-04-18-naming-taxonomy';
  var MS_HOLY = 'other-microsoft-2022-07-14-h0lygh0st';
  var MS_MOON = 'other-microsoft-2024-moonstone';
  var MS_JASPER = 'other-microsoft-2025-jasper-sleet';
  var MS_DEV0139 = 'other-microsoft-2022-12-06-dev-0139';
  var MS_ZINC = 'other-microsoft-2022-09-zinc';
  var MS_AI = 'other-microsoft-2024-02-ai-threat-actors';
  var MS_CERIUM = 'other-microsoft-2020-11-cerium';
  var CS_VELVET = 'other-crowdstrike-velvet-chollima';
  var CS_LAB = 'other-crowdstrike-labyrinth-chollima';
  var CS_LAB26 = 'other-crowdstrike-2026-01-29-labyrinth';
  var CS_SILENT = 'other-crowdstrike-silent-chollima';
  var CS_STAR = 'other-crowdstrike-stardust-chollima';
  var CS_RICO = 'other-crowdstrike-ricochet-chollima';
  var CS_FAMOUS = 'other-crowdstrike-famous-chollima';
  var CS_PRESS = 'other-crowdstrike-pressure-chollima';
  var CS_GOLD = 'other-crowdstrike-golden-chollima';
  var M_APT37 = 'mandiant-2018-apt37';
  var M_REAPER = 'mandiant-2018-02-03-temp-reaper';
  var M_APT38 = 'mandiant-2018-apt38';
  var M_APT43 = 'mandiant-2023-apt43';
  var M_APT43R = 'mandiant-2023-apt43-report';
  var M_APT45 = 'mandiant-2024-apt45';
  var M_2022 = 'mandiant-2022-not-so-lazarus';
  var M_2023 = 'mandiant-2023-structure';
  var M_3CX = 'mandiant-2023-3cx';
  var M_JC = 'mandiant-2023-jumpcloud';
  var M_5267 = 'mandiant-2024-unc5267';
  var M_2970 = 'mandiant-2023-03-09-unc2970-part1';
  var G_ETHER = 'other-gtig-2025-10-17-etherhiding';
  var G_ARCH = 'other-google-tag-2023-04-05-archipelago';
  var G_BRAZIL = 'other-google-2024-06-13-brazil';
  var G_2026 = 'other-gtig-2026-07-25-naming';
  var SW_ACAD = 'other-sophos-nickel-academy';
  var SW_GLAD = 'other-sophos-nickel-gladstone';
  var SW_KIMB = 'other-sophos-nickel-kimball';
  var SW_HYATT = 'other-sophos-nickel-hyatt';
  var SW_FOX = 'other-sophos-nickel-foxcroft';
  var SW_TAP = 'other-sophos-nickel-tapestry';
  var U42_NK = 'other-unit42-2024-09-09-nk-threat-assessment';
  var U42_LIST = 'other-unit42-threat-actor-groups';
  var U42_DLL = 'other-unit42-2022-09-26-unsigned-dlls';
  var U42_JOBS = 'other-unit42-2023-11';
  var PP_404 = 'other-proofpoint-2022-07-11-ta404';
  var PP_406 = 'other-proofpoint-2021-ta406';
  var PP_406B = 'other-proofpoint-2025-05-ta406';
  var PP_427 = 'other-proofpoint-2024-04-11-ta427';
  var PP_444 = 'other-proofpoint-2023-01-ta444';
  var KL_KIM = 'other-kaspersky-2013-kimsuky';
  var KL_DAY = 'other-kaspersky-2016-06-17-daybreak';
  var KL_BLUE = 'other-kaspersky-2017-04-03-lazarus-under-the-hood';
  var SYM_SPRING = 'other-symantec-2024-gomir';
  var SYM_STONE = 'other-symantec-2024-10-02-stonefly';
  var SYM_APPLE = 'other-symantec-2021-02-18-appleworm';
  var IBM_10 = 'other-ibm-2023-itg10';
  var VX_INKY = 'other-volexity-2021-08-17-inkysquid';
  var VX_SHARP = 'other-volexity-2022-07-28-sharptongue';
  var VX_3CX = 'other-volexity-2023-03-30-uta0040';
  var RF_71 = 'rf-2023-06-tag-71';
  var RF_DELTA = 'rf-purpledelta';
  var RF_BRAVO = 'rf-2026-01-purplebravo';
  var DRAGOS = 'other-dragos-wassonite';
  var EL_KANDY = 'other-elastic-2023-kandykorn';
  var EL_RUST = 'other-elastic-2023-07-14-rustbucket';
  var TALOS_123 = 'other-talos-2018-01-16-group123';
  var TALOS_77 = 'other-talos-2016-02-24-blockbuster';
  var Q360 = 'other-360-2023-01-apt-annual-2022';
  var AHN_RED = 'other-ahnlab-2023-06-12-redeyes';
  var AHN_ANT = 'other-ahnlab-2024-10-16';
  var DD_TEN = 'other-datadog-2024-10-24-tenacious-pungsan';
  var DD_STR = 'other-datadog-2024-07-31-stressed-pungsan';
  var SECURONIX = 'other-securonix-2024-04-24-devpopper';
  var ESET_DD = 'other-eset-2025-deceptivedevelopment';
  var SEKOIA = 'other-sekoia-2025-clickfake';
  var TM25 = 'other-trendmicro-2025-04-23-void-dokkaebi';
  var TM26 = 'other-trendmicro-2026-04-21-void-dokkaebi';
  var NTT = 'other-ntt-2025-05-08-waterplum-ottercookie';
  var JOINT_WP = 'other-fbi-2026-09-18-waterplum';
  var PWC_22 = 'other-pwc-2022-08-talent-need-not-apply';
  var US_HC = 'other-cisa-ta17-164a';
  var US_BB = 'other-cisa-aa20-239a';
  var US_TT = 'other-cisa-aa22-108a';

  // ---------- Lazarus Group（泛稱） ----------
  DPRK.addCodenames('lazarus', [
    { name: 'Group 77', by: 'Cisco Talos',
      note: T('Talos 2016 年將 Novetta 所稱的 Lazarus Group 寫作 Group 77。', 'In 2016 Talos referred to the group Novetta dubbed the Lazarus Group as Group 77.'),
      sources: [TALOS_77] },
    { name: 'REF7001', by: 'Elastic',
      note: T('Elastic 對 2023 年 KANDYKORN 入侵活動的入侵集編號。Elastic 將其歸於北韓，並指出與 Lazarus Group 重疊。', 'Elastic\'s intrusion-set number for the 2023 KANDYKORN activity. Elastic attributes it to North Korea and notes overlaps with the Lazarus Group.'),
      sources: [EL_KANDY] },
    { name: 'REF9135', by: 'Elastic',
      note: T('Elastic 對 RUSTBUCKET 入侵活動的編號，以高度信心歸於 Lazarus Group。Jamf 先前將 RUSTBUCKET 歸於 BlueNoroff，Elastic 則稱 BlueNoroff 為北韓網路攻擊組織的下屬單位。', 'Elastic\'s number for RUSTBUCKET intrusions, attributed with high confidence to the Lazarus Group. Jamf had earlier attributed RUSTBUCKET to BlueNoroff, which Elastic describes as a sub-unit of the wider North Korean cyber attack organization.'),
      sources: [EL_RUST] },
    { name: 'TA404', by: 'Proofpoint',
      note: T('Proofpoint 稱其一般較廣泛地稱為 Lazarus。', 'Proofpoint says it is known more broadly as Lazarus.'),
      sources: [PP_404] },
    { name: 'APT-C-26', by: 'Qihoo 360',
      note: T('360 寫作 APT-C-26（Lazarus）。Unit 42 將此名列為 Selective Pisces 的別名，CrowdStrike 則列為 Labyrinth Chollima 的對應名稱，兩者的範圍皆較窄。', '360 writes APT-C-26 (Lazarus). Unit 42 lists the name as an alias of Selective Pisces and CrowdStrike as an equivalent of Labyrinth Chollima, both of which are narrower.'),
      sources: [Q360, U42_DLL, CS_LAB] },
    { name: 'CTG-2460', by: 'Secureworks',
      note: T('Secureworks 對 NICKEL ACADEMY 的內部編號。', 'Secureworks\' internal number for NICKEL ACADEMY.'),
      sources: [SW_ACAD] },
    { name: 'NICKEL ACADEMY', by: 'Secureworks',
      note: T('Secureworks 用以指偵察總局未歸入特定子群組的行動，對應名稱包括 Diamond Sleet、Citrine Sleet、TEMP.Hermit。', 'Secureworks uses it for Reconnaissance General Bureau operations not attributed to a subgroup. Its equivalents include Diamond Sleet, Citrine Sleet and TEMP.Hermit.'),
      sources: [SW_ACAD] },
    { name: 'Appleworm', by: 'Symantec',
      note: T('Symantec 寫作 Lazarus（亦稱 Appleworm）。', 'Symantec writes Lazarus (aka Appleworm).'),
      sources: [SYM_APPLE] },
    { name: 'HIDDEN COBRA', by: 'US Government',
      note: T('美國政府對北韓政府惡意網路活動的總稱，並非單一群組。', 'The US Government\'s collective name for malicious cyber activity by the North Korean government, not a single group.'),
      sources: [US_HC] }
  ]);

  // ---------- TEMP.Hermit ----------
  DPRK.addCodenames('temp-hermit', [
    { name: 'Labyrinth Chollima', by: 'CrowdStrike',
      note: T('CrowdStrike 2026 年表示此群組已分化為三個敵手，Golden Chollima 與 Pressure Chollima 可能已與核心分開運作。其對應名稱亦含 Moonstone Sleet 與 UNC2970。', 'CrowdStrike said in 2026 that the group had evolved into three adversaries, with Golden Chollima and Pressure Chollima likely operating apart from the core. Its equivalents also include Moonstone Sleet and UNC2970.'),
      sources: [CS_LAB, CS_LAB26] },
    { name: 'HERMIT NEPTUNE', by: GM, note: NEPTUNE,
      sources: [G_2026] },
    { name: 'TEMP.Hermit', by: GM,
      note: T('Mandiant 指出「Lazarus Group」一詞最常指這個群集。', 'Mandiant notes that the term "Lazarus Group" most often refers to this cluster.'),
      sources: [M_APT38, M_2022] },
    { name: 'UNC1758', by: GM,
      note: T('Mandiant 的 APT43 報告舉 UNC1758 為 TEMP.Hermit 的群集之一。', 'Mandiant\'s APT43 report cites UNC1758 as one of the TEMP.Hermit clusters.'),
      sources: [M_APT43R] },
    { name: 'UNC577', by: GM,
      note: T('Mandiant 稱 UNC577 亦即 Temp.Hermit。', 'Mandiant says UNC577 is also known as Temp.Hermit.'),
      sources: [M_2970] },
    { name: 'Diamond Sleet', by: 'Microsoft',
      sources: [MS] },
    { name: 'ZINC', by: 'Microsoft', note: FORMER,
      sources: [MS, MS_ZINC, MS_TAX] },
    { name: 'Selective Pisces', by: 'Palo Alto Unit 42',
      note: T('Unit 42 在 2022 年稱其即 Lazarus Group，2024 年列其對應名稱為 Diamond Sleet、TEMP.Hermit、ZINC。', 'Unit 42 called it the Lazarus Group in 2022 and in 2024 listed Diamond Sleet, TEMP.Hermit and ZINC as its equivalents.'),
      sources: [U42_DLL, U42_NK] },
    { name: 'Black Artemis', by: 'PwC',
      note: T('PwC 2022 年的簡報列其別名為 HIDDEN COBRA 與 Lazarus Group，並將 Black Artemis 與 TEMP.Hermit 並列。', 'PwC\'s 2022 slides list HIDDEN COBRA and Lazarus Group as its aliases and pair Black Artemis with TEMP.Hermit.'),
      sources: [PWC_22, MS] }
  ]);

  // ---------- Citrine Sleet（AppleJeus） ----------
  DPRK.addCodenames('citrine-sleet', [
    { name: 'Golden Chollima', by: 'CrowdStrike',
      note: T('CrowdStrike 稱其由 Labyrinth Chollima 分出。', 'CrowdStrike says it grew out of Labyrinth Chollima.'),
      sources: [CS_GOLD] },
    { name: 'UNC1720', by: GM,
      note: T('Mandiant 2023 年寫作 UNC1720（AppleJeus），並指出其工具與 TEMP.Hermit 重疊。', 'Mandiant wrote UNC1720 (AppleJeus) in 2023 and noted that its tools overlap with TEMP.Hermit.'),
      sources: [M_2023] },
    { name: 'UNC4736', by: GM,
      note: T('Mandiant 以中度信心評估其與 AppleJeus 活動有關。3CX 與 Trading Technologies 的供應鏈入侵即歸於此群集。', 'Mandiant assesses with moderate confidence that it is related to AppleJeus activity. The 3CX and Trading Technologies supply-chain compromises are attributed to it.'),
      sources: [M_3CX, M_2023] },
    { name: 'Citrine Sleet', by: 'Microsoft',
      sources: [MS] },
    { name: 'DEV-0139', by: 'Microsoft',
      note: T('Microsoft 2022 年的暫名，2023 年 4 月起改稱 Citrine Sleet。', 'Microsoft\'s 2022 provisional name, tracked as Citrine Sleet since April 2023.'),
      sources: [MS_DEV0139] },
    { name: 'Storm-0139', by: 'Microsoft', note: STORM,
      sources: [MS] },
    { name: 'Storm-1222', by: 'Microsoft', note: STORM,
      sources: [MS] },
    { name: 'Gleaming Pisces', by: 'Palo Alto Unit 42',
      sources: [U42_NK] },
    { name: 'UTA0040', by: 'Volexity',
      note: T('Volexity 對 2023 年 3CX 供應鏈入侵行為者的暫名，其後更新為歸於 Lazarus。', 'Volexity\'s provisional name for the actor behind the 2023 3CX supply-chain compromise, later updated to an attribution to Lazarus.'),
      sources: [VX_3CX] }
  ]);

  // ---------- TraderTraitor ----------
  DPRK.addCodenames('tradertraitor', [
    { name: 'Pressure Chollima', by: 'CrowdStrike',
      note: T('CrowdStrike 稱其約於 2019 年自 Labyrinth Chollima 與 Stardust Chollima 分出。', 'CrowdStrike says it split off from Labyrinth Chollima and Stardust Chollima around 2019.'),
      sources: [CS_PRESS] },
    { name: 'PUKCHONG', by: GM,
      note: T('Google TAG 與 Mandiant 2024 年的聯合報告寫作 PUKCHONG（UNC4899）。', 'A 2024 joint report by Google TAG and Mandiant writes PUKCHONG (UNC4899).'),
      sources: [G_BRAZIL] },
    { name: 'UNC4899', by: GM,
      note: T('Mandiant 稱其可能即公開報告中的 TraderTraitor。', 'Mandiant says it likely corresponds to the publicly reported TraderTraitor.'),
      sources: [M_JC, M_2023] },
    { name: 'Jade Sleet', by: 'Microsoft',
      sources: [MS] },
    { name: 'Storm-0954', by: 'Microsoft', note: STORM,
      sources: [MS] },
    { name: 'Slow Pisces', by: 'Palo Alto Unit 42',
      sources: [U42_NK, U42_LIST] },
    { name: 'TraderTraitor', by: 'US Government',
      note: T('美國政府 2022 年的公告以此稱一系列木馬化的加密貨幣應用程式。Unit 42 等廠商其後亦以此名指其背後的行為者。', 'A 2022 US Government advisory used the term for a series of trojanized cryptocurrency applications. Unit 42 and other vendors have since also used the name for the actor behind them.'),
      sources: [US_TT, U42_LIST] }
  ]);

  // ---------- CryptoCore ----------
  DPRK.addCodenames('cryptocore', [
    { name: 'MASAN', by: GM,
      note: T('Google 威脅情報小組 2026 年將 UNC1069 與 MASAN 列為 MIDNIGHT NEPTUNE 先前使用的名稱。', 'In 2026 Google Threat Intelligence Group listed UNC1069 and MASAN as names previously used for MIDNIGHT NEPTUNE.'),
      sources: [G_2026] },
    { name: 'MIDNIGHT NEPTUNE', by: GM, note: NEPTUNE,
      sources: [G_2026] },
    { name: 'UNC1069', by: GM,
      note: T('Mandiant 2023 年寫作 UNC1069（CryptoCore），認為其中可能包括先前歸為 APT38 的人員。', 'Mandiant wrote UNC1069 (CryptoCore) in 2023 and said it may include individuals previously tracked as APT38.'),
      sources: [M_2023, G_2026] },
    { name: 'COPERNICIUM', by: 'Microsoft',
      note: T('Microsoft 改用天氣命名法前使用的元素名稱，命名對照表列於 Sapphire Sleet 之下。Proofpoint 與 CrowdStrike 則將其與 APT38 並列為重疊的名稱。', 'An element name Microsoft used before its switch to weather-based names. Its naming table lists it under Sapphire Sleet. Proofpoint and CrowdStrike list it alongside APT38 as an overlapping name.'),
      sources: [MS, MS_TAX, PP_444, CS_STAR] },
    { name: 'Sapphire Sleet', by: 'Microsoft',
      note: T('Microsoft 命名對照表將 COPERNICIUM、UNC1069、STARDUST CHOLLIMA、BlueNoroff、CryptoCore 等列為其他名稱。', 'Microsoft\'s naming table gives COPERNICIUM, UNC1069, STARDUST CHOLLIMA, BlueNoroff and CryptoCore among its other names.'),
      sources: [MS] },
    { name: 'Alluring Pisces', by: 'Palo Alto Unit 42',
      note: T('Unit 42 列其對應名稱為 APT38、Bluenoroff、Sapphire Sleet。', 'Unit 42 lists APT38, Bluenoroff and Sapphire Sleet as its equivalents.'),
      sources: [U42_NK] },
    { name: 'TAG-71', by: 'Recorded Future',
      note: T('Recorded Future 稱其與 APT38 大幅重疊，其 2022 年的基礎設施亦與 CryptoCore 行動相連。', 'Recorded Future says it overlaps significantly with APT38 and that its 2022 infrastructure was also linked to the CryptoCore campaign.'),
      sources: [RF_71] }
  ]);

  // ---------- APT38／Bluenoroff ----------
  DPRK.addCodenames('apt38-bluenoroff', [
    { name: 'Stardust Chollima', by: 'CrowdStrike',
      note: T('CrowdStrike 的範圍較寬，對應名稱另含 Sapphire Sleet、CryptoCore、TA444、TAG-71、UNC1069。', 'CrowdStrike\'s scope is wider. Its equivalents also include Sapphire Sleet, CryptoCore, TA444, TAG-71 and UNC1069.'),
      sources: [CS_STAR] },
    { name: 'APT38', by: GM,
      sources: [M_APT38] },
    { name: 'Bluenoroff', by: 'Kaspersky',
      note: T('Kaspersky 2017 年稱其為 Lazarus 中專注於金融攻擊的子群組。', 'Kaspersky described it in 2017 as the Lazarus subgroup that focuses on financial attacks.'),
      sources: [KL_BLUE] },
    { name: 'TA444', by: 'Proofpoint',
      note: T('Proofpoint 稱其與 APT38、Bluenoroff、BlackAlicanto、Stardust Chollima、COPERNICIUM 重疊，並指其行動常被稱為 DangerousPassword、CryptoCore 或 SnatchCrypto。', 'Proofpoint says it overlaps with APT38, Bluenoroff, BlackAlicanto, Stardust Chollima and COPERNICIUM, and that its campaigns were typically referred to as DangerousPassword, CryptoCore or SnatchCrypto.'),
      sources: [PP_444] },
    { name: 'CTG-6459', by: 'Secureworks',
      note: T('Secureworks 對 NICKEL GLADSTONE 的內部編號。', 'Secureworks\' internal number for NICKEL GLADSTONE.'),
      sources: [SW_GLAD] },
    { name: 'NICKEL GLADSTONE', by: 'Secureworks',
      note: T('Secureworks 視其為 NICKEL ACADEMY 的子群組，以金融機構為目標。', 'Secureworks treats it as a subgroup of NICKEL ACADEMY that targets financial institutions.'),
      sources: [SW_GLAD] },
    { name: 'BeagleBoyz', by: 'US Government',
      note: T('美國政府稱其為 HIDDEN COBRA 活動的一個子集，業界以 Lazarus、APT38、Bluenoroff、Stardust Chollima 等名稱追蹤重疊的活動。', 'The US Government describes it as a subset of HIDDEN COBRA activity. Industry tracks overlapping activity as Lazarus, APT38, Bluenoroff and Stardust Chollima.'),
      sources: [US_BB] }
  ]);

  // ---------- Kimsuky ----------
  DPRK.addCodenames('kimsuky', [
    { name: 'Earth Kumiho', by: 'Trend Micro',
      note: T('Trend Micro 2025 年度 APT 報告將 Earth Kumiho 標為與 Kimsuky 相關的群集。', 'Trend Micro\'s annual APT report for 2025 labels Earth Kumiho as associated with Kimsuky.'),
      sources: ['other-trendmicro-2026-annual-apt-2025'] },
    { name: 'Velvet Chollima', by: 'CrowdStrike',
      note: T('CrowdStrike 的範圍較寬，對應名稱另含 Konni、TA406、Opal Sleet、Ruby Sleet、TA408、Cerium。', 'CrowdStrike\'s scope is wider. Its equivalents also include Konni, TA406, Opal Sleet, Ruby Sleet, TA408 and Cerium.'),
      sources: [CS_VELVET] },
    { name: 'APT43', by: GM,
      note: T('Mandiant 指出公開報告中常以 Kimsuky 或 Thallium 稱 APT43 的活動，但其將使用 KONNI 等工具的群集另行追蹤。', 'Mandiant notes that APT43 activity is often reported publicly as Kimsuky or Thallium, but it tracks clusters using KONNI and related tools separately.'),
      sources: [M_APT43, M_APT43R] },
    { name: 'ARCHIPELAGO', by: GM,
      note: T('Google TAG 以此名追蹤 APT43 活動的一部分。', 'Google TAG uses the name to track a subset of APT43 activity.'),
      sources: [G_ARCH] },
    { name: 'UNC4469', by: GM,
      note: T('Mandiant 稱其為疑似 APT43 活動的群集之一。', 'Mandiant describes it as one of the clusters of suspected APT43 activity.'),
      sources: [M_3CX] },
    { name: 'Kimsuky', by: 'Kaspersky',
      note: T('源自 Kaspersky 2013 年報告中的行動名稱，其後成為業界廣泛使用的群組名稱。', 'From the operation name in Kaspersky\'s 2013 report. It later became a group name in wide industry use.'),
      sources: [KL_KIM, PP_406] },
    { name: 'Emerald Sleet', by: 'Microsoft',
      sources: [MS] },
    { name: 'THALLIUM', by: 'Microsoft', note: FORMER,
      sources: [MS, MS_AI, MS_TAX] },
    { name: 'Sparkling Pisces', by: 'Palo Alto Unit 42',
      sources: [U42_NK] },
    { name: 'TA427', by: 'Proofpoint',
      note: T('Proofpoint 將一般稱為 Kimsuky 的活動分為 TA406、TA408、TA427 三個行為者追蹤。其 2024 年報告列 TA427 的其他名稱為 Emerald Sleet、APT43、THALLIUM、Kimsuky。', 'Proofpoint tracks the activity generally called Kimsuky as three actors: TA406, TA408 and TA427. Its 2024 report gives Emerald Sleet, APT43, THALLIUM and Kimsuky as other names for TA427.'),
      sources: [PP_406, PP_427] },
    { name: 'APT-C-55', by: 'Qihoo 360',
      note: T('360 寫作 APT-C-55（Kimsuky）。', '360 writes APT-C-55 (Kimsuky).'),
      sources: [Q360] },
    { name: 'NICKEL KIMBALL', by: 'Secureworks',
      note: T('Secureworks 的範圍較寬，對應名稱另含 Opal Sleet、Ruby Sleet、TA406。', 'Secureworks\' scope is wider. Its equivalents also include Opal Sleet, Ruby Sleet and TA406.'),
      sources: [SW_KIMB] },
    { name: 'Springtail', by: 'Symantec',
      note: T('Symantec 寫作 Springtail（亦稱 Kimsuky）。', 'Symantec writes Springtail (aka Kimsuky).'),
      sources: [SYM_SPRING] },
    { name: 'SharpTongue', by: 'Volexity',
      note: T('Volexity 稱此行為者常被公開稱為 Kimsuky，但並未將所有稱為 Kimsuky 的北韓活動歸於 SharpTongue。', 'Volexity says the actor is often publicly called Kimsuky, but it does not link all North Korean activity labeled Kimsuky to SharpTongue.'),
      sources: [VX_SHARP] }
  ]);

  // ---------- TA408 ----------
  DPRK.addCodenames('ta408', [
    { name: 'Cerium', by: 'Microsoft', note: FORMER,
      sources: [MS, MS_CERIUM, MS_TAX] },
    { name: 'Ruby Sleet', by: 'Microsoft',
      note: T('Microsoft 命名對照表另列 VELVET CHOLLIMA 為其他名稱。', 'Microsoft\'s naming table also lists VELVET CHOLLIMA as another name.'),
      sources: [MS] },
    { name: 'TA408', by: 'Proofpoint',
      note: T('Proofpoint 將一般稱為 Kimsuky 的活動分為 TA406、TA408、TA427 三個行為者追蹤，TA408 為其一。', 'Proofpoint tracks the activity generally called Kimsuky as three actors, TA406, TA408 and TA427. TA408 is one of them.'),
      sources: [PP_406] }
  ]);

  // ---------- Konni ----------
  DPRK.addCodenames('konni', [
    { name: 'OSMIUM', by: 'Microsoft', note: FORMER,
      sources: [MS, MS_TAX] },
    { name: 'Opal Sleet', by: 'Microsoft',
      note: T('Microsoft 命名對照表另列 Konni、VELVET CHOLLIMA、APT43 為其他名稱。', 'Microsoft\'s naming table also lists Konni, VELVET CHOLLIMA and APT43 as other names.'),
      sources: [MS] },
    { name: 'TA406', by: 'Proofpoint',
      note: T('Proofpoint 2021 年稱其為構成 Kimsuky、Thallium、Konni Group 等公開名稱的數個行為者之一。2025 年則稱其與 Opal Sleet、Konni 重疊。', 'In 2021 Proofpoint described it as one of several actors behind the activity publicly called Kimsuky, Thallium and Konni Group. In 2025 it said TA406 overlaps with Opal Sleet and Konni.'),
      sources: [PP_406, PP_406B] }
  ]);

  // ---------- Andariel ----------
  DPRK.addCodenames('andariel', [
    { name: 'Silent Chollima', by: 'CrowdStrike',
      sources: [CS_SILENT] },
    { name: 'WASSONITE', by: 'Dragos',
      note: T('Dragos 不做政治歸因，僅指出第三方廠商將此群組使用的 DTrack 惡意程式與 Lazarus Group 相連。將其對應至 Andariel 者為 CrowdStrike，其將 WASSONITE 列為 Silent Chollima 的對應名稱。', 'Dragos does not make political attributions and notes only that third-party firms link the DTrack malware the group uses to the Lazarus Group. The link to Andariel comes from CrowdStrike, which lists WASSONITE as an equivalent of Silent Chollima.'),
      sources: [DRAGOS, CS_SILENT] },
    { name: 'APT45', by: GM,
      note: T('Mandiant 稱 APT45 的活動在公開報告中稱為 Andariel、Onyx Sleet、Stonefly、Silent Chollima。', 'Mandiant says APT45 activity has been publicly reported as Andariel, Onyx Sleet, Stonefly and Silent Chollima.'),
      sources: [M_APT45] },
    { name: 'GRASS NEPTUNE', by: GM, note: NEPTUNE,
      sources: [G_2026] },
    { name: 'UNC614', by: GM,
      note: T('Mandiant 2023 年寫作 UNC614（Andariel）。', 'Mandiant wrote UNC614 (Andariel) in 2023.'),
      sources: [M_2023] },
    { name: 'Onyx Sleet', by: 'Microsoft',
      sources: [MS] },
    { name: 'PLUTONIUM', by: 'Microsoft', note: FORMER,
      sources: [MS, MS_HOLY] },
    { name: 'Jumpy Pisces', by: 'Palo Alto Unit 42',
      sources: [U42_NK, U42_LIST] },
    { name: 'NICKEL HYATT', by: 'Secureworks',
      note: T('Secureworks 視其為 NICKEL ACADEMY 的子群組。', 'Secureworks treats it as a subgroup of NICKEL ACADEMY.'),
      sources: [SW_HYATT] },
    { name: 'Stonefly', by: 'Symantec',
      sources: [SYM_STONE] }
  ]);

  // ---------- APT37 ----------
  DPRK.addCodenames('apt37', [
    { name: 'RedEyes', by: 'AhnLab',
      note: T('AhnLab 2023 年報告使用的名稱，其中列 APT37、ScarCruft、Reaper 為其他名稱。', 'The name used in AhnLab\'s 2023 report, which lists APT37, ScarCruft and Reaper as other names.'),
      sources: [AHN_RED, AHN_ANT] },
    { name: 'TA-RedAnt', by: 'AhnLab',
      note: T('AhnLab 2024 年報告使用的名稱，其中列 RedEyes、ScarCruft、Group123、APT37 為其他名稱。', 'The name used in AhnLab\'s 2024 report, which lists RedEyes, ScarCruft, Group123 and APT37 as other names.'),
      sources: [AHN_ANT] },
    { name: 'Group123', by: 'Cisco Talos',
      note: T('Talos 2018 年的報告並未將其歸於北韓。Mandiant 同年評估 APT37 與公開報告中的 Group123 一致。', 'Talos\'s 2018 report did not attribute it to North Korea. Mandiant assessed the same year that APT37 aligns with the activity reported as Group123.'),
      sources: [TALOS_123, M_APT37] },
    { name: 'Ricochet Chollima', by: 'CrowdStrike',
      note: T('CrowdStrike 列出的對應名稱另含 Microsoft 的 Pearl Sleet。', 'CrowdStrike\'s equivalents also include Microsoft\'s Pearl Sleet.'),
      sources: [CS_RICO] },
    { name: 'APT37', by: GM,
      sources: [M_APT37] },
    { name: 'PLAIN NEPTUNE', by: GM, note: NEPTUNE,
      sources: [G_2026] },
    { name: 'Reaper', by: GM,
      note: T('Mandiant 2018 年以「APT37 (Reaper)」並稱。', 'Mandiant wrote "APT37 (Reaper)" in 2018.'),
      sources: [M_APT37] },
    { name: 'TEMP.Reaper', by: GM,
      note: T('2018 年 2 月 Mandiant 正式命名為 APT37 前使用的暫名。', 'Mandiant\'s provisional name before it named the group APT37 in February 2018.'),
      sources: [M_REAPER, M_APT37] },
    { name: 'ITG10', by: 'IBM X-Force',
      note: T('IBM 稱其手法與 APT37、ScarCruft 重疊。', 'IBM says its tactics, techniques and procedures overlap with APT37 and ScarCruft.'),
      sources: [IBM_10] },
    { name: 'ScarCruft', by: 'Kaspersky',
      sources: [KL_DAY] },
    { name: 'APT-C-28', by: 'Qihoo 360',
      note: T('360 寫作 APT-C-28（ScarCruft）。', '360 writes APT-C-28 (ScarCruft).'),
      sources: [Q360] },
    { name: 'NICKEL FOXCROFT', by: 'Secureworks',
      sources: [SW_FOX] },
    { name: 'InkySquid', by: 'Volexity',
      note: T('Volexity 稱其大致對應 ScarCruft 與 APT37。', 'Volexity says it broadly corresponds to ScarCruft and APT37.'),
      sources: [VX_INKY] }
  ]);

  // ---------- Moonstone Sleet ----------
  DPRK.addCodenames('moonstone-sleet', [
    { name: 'Stressed Pungsan', by: 'Datadog',
      note: T('Datadog 評估此群集最接近 Microsoft 所稱的 Moonstone Sleet。', 'Datadog assesses that the cluster aligns most closely with what Microsoft calls Moonstone Sleet.'),
      sources: [DD_STR] },
    { name: 'Moonstone Sleet', by: 'Microsoft',
      note: T('Microsoft 指出其初期與 Diamond Sleet 大量重疊，其後轉用自有的基礎設施。CrowdStrike 將其列為 Labyrinth Chollima 的對應名稱。', 'Microsoft notes strong early overlaps with Diamond Sleet before the actor moved to its own infrastructure. CrowdStrike lists it as an equivalent of Labyrinth Chollima.'),
      sources: [MS_MOON, MS, CS_LAB] },
    { name: 'Storm-1789', by: 'Microsoft',
      note: T('Microsoft 2024 年命名為 Moonstone Sleet 前的暫名。', 'Microsoft\'s provisional name before it named the actor Moonstone Sleet in 2024.'),
      sources: [MS_MOON] }
  ]);

  // ---------- 北韓 IT 工作者單位 ----------
  DPRK.addCodenames('it-worker-unit-mid', [
    { name: 'UNC5267', by: GM,
      note: T('Mandiant 指出 UNC5267 並非傳統的集中式威脅群組，而是北韓政府派往海外的 IT 工作者。', 'Mandiant notes that UNC5267 is not a traditional centralized threat group but IT workers sent abroad by the North Korean government.'),
      sources: [M_5267] },
    { name: 'Jasper Sleet', by: 'Microsoft',
      sources: [MS_JASPER, MS] },
    { name: 'Storm-0287', by: 'Microsoft', note: STORM,
      sources: [MS_JASPER, MS] },
    { name: 'PurpleDelta', by: 'Recorded Future',
      note: T('Recorded Future 稱其與 Jasper Sleet、UNC5267、Wagemole、Famous Chollima 重疊。', 'Recorded Future says it overlaps with Jasper Sleet, UNC5267, Wagemole and Famous Chollima.'),
      sources: [RF_DELTA] }
  ]);

  // ---------- Contagious Interview ----------
  DPRK.addCodenames('contagious-interview', [
    { name: 'Famous Chollima', by: 'CrowdStrike',
      note: T('CrowdStrike 的範圍較寬，其對應名稱同時包括 Contagious Interview 與 IT 工作者的名稱（Jasper Sleet、UNC5267、Wagemole、PurpleDelta、NICKEL TAPESTRY）。', 'CrowdStrike\'s scope is wider. Its equivalents include both Contagious Interview and IT-worker names (Jasper Sleet, UNC5267, Wagemole, PurpleDelta and NICKEL TAPESTRY).'),
      sources: [CS_FAMOUS] },
    { name: 'Tenacious Pungsan', by: 'Datadog',
      note: T('Datadog 將與 Contagious Interview 相連的樣本歸於此單一行為者。', 'Datadog attributes the samples it links to Contagious Interview to this single actor.'),
      sources: [DD_TEN] },
    { name: 'DeceptiveDevelopment', by: 'ESET',
      note: T('ESET 指出此活動已部分以 Contagious Interview 與 DEV#POPPER 之名記載。', 'ESET notes that the activity had already been partly documented as Contagious Interview and DEV#POPPER.'),
      sources: [ESET_DD] },
    { name: 'UNC5342', by: GM,
      note: T('Google 威脅情報小組 2025 年稱 UNC5342 將 EtherHiding 用於 Palo Alto Networks 所稱的 Contagious Interview 行動。CrowdStrike 亦將 UNC5342 列為 Famous Chollima 的對應名稱。', 'Google Threat Intelligence Group said in 2025 that UNC5342 uses EtherHiding in the campaign Palo Alto Networks calls Contagious Interview. CrowdStrike also lists UNC5342 as an equivalent of Famous Chollima.'),
      sources: [G_ETHER, CS_FAMOUS] },
    { name: 'WaterPlum', by: 'NTT Security',
      note: T('NTT Security Japan 稱 WaterPlum 亦稱 Famous Chollima 或 PurpleBravo，自 2023 年前後於 Contagious Interview 行動中使用 BeaverTail 等惡意程式。2026 年 9 月日本警察廳、FBI 等機關的聯合通報亦以此名指稱一般稱為 Contagious Interview 的行為者。', 'NTT Security Japan says WaterPlum, also called Famous Chollima or PurpleBravo, has used BeaverTail and other malware in the Contagious Interview campaign since around 2023. A September 2026 joint advisory by Japan\'s National Police Agency, the FBI and other agencies also uses the name for the actor commonly referred to as Contagious Interview.'),
      sources: [NTT, JOINT_WP] },
    { name: 'CL-STA-0240', by: 'Palo Alto Unit 42',
      note: T('Unit 42 以此編號追蹤 Contagious Interview 行動。', 'Unit 42 tracks the Contagious Interview campaign under this number.'),
      sources: [U42_JOBS] },
    { name: 'PurpleBravo', by: 'Recorded Future',
      note: T('Recorded Future 將 PurpleBravo（Contagious Interview）與 PurpleDelta（北韓 IT 工作者）分開追蹤，但指出兩者有交集。', 'Recorded Future tracks PurpleBravo (Contagious Interview) separately from PurpleDelta (North Korean IT workers) but notes points of intersection.'),
      sources: [RF_BRAVO] },
    { name: 'DEV#POPPER', by: 'Securonix',
      note: T('Securonix 稱此行動可能與以假面試鎖定開發者的北韓行為者有關。', 'Securonix says the campaign is likely associated with North Korean actors who target developers through fake interviews.'),
      sources: [SECURONIX] },
    { name: 'ClickFake Interview', by: 'Sekoia',
      note: T('Sekoia 以高度信心評估此 2025 年的行動延續 Contagious Interview，並稱其為新的子行動。', 'Sekoia assesses with high confidence that this 2025 operation continues Contagious Interview and calls it a new sub-campaign.'),
      sources: [SEKOIA] },
    { name: 'Void Dokkaebi', by: 'Trend Micro',
      note: T('Trend Micro 稱 Void Dokkaebi 亦稱 Famous Chollima，並以此名指稱以假面試與惡意程式庫散布 BeaverTail 等惡意程式的群集。', 'Trend Micro says Void Dokkaebi is also tracked as Famous Chollima and uses the name for the cluster that spreads BeaverTail and other malware through fake job interviews and malicious code repositories.'),
      sources: [TM25, TM26] }
  ]);

  // ---------- Wagemole ----------
  DPRK.addCodenames('wagemole', [
    { name: 'Famous Chollima', by: 'CrowdStrike',
      note: T('CrowdStrike 以此名涵蓋 Contagious Interview 與 IT 工作者兩類活動，詳見 Contagious Interview。', 'CrowdStrike uses the name for both Contagious Interview and IT-worker activity. See Contagious Interview.'),
      sources: [CS_FAMOUS] },
    { name: 'CL-STA-0241', by: 'Palo Alto Unit 42',
      note: T('Unit 42 以此編號追蹤其命名為 Wagemole 的行動。', 'Unit 42 tracks the campaign it named Wagemole under this number.'),
      sources: [U42_JOBS] },
    { name: 'NICKEL TAPESTRY', by: 'Secureworks',
      note: T('Secureworks 以此名指北韓 IT 工作者，對應名稱含 Jasper Sleet、UNC5267、Wagemole、PurpleDelta、CL-STA-0241。', 'Secureworks uses the name for North Korean IT workers. Its equivalents include Jasper Sleet, UNC5267, Wagemole, PurpleDelta and CL-STA-0241.'),
      sources: [SW_TAP] }
  ]);

  // ---------- H0lyGh0st ----------
  DPRK.addCodenames('holyghost', [
    { name: 'DEV-0530', by: 'Microsoft',
      note: T('Microsoft 2022 年的暫名，2023 年 4 月改稱 Storm-0530。', 'Microsoft\'s 2022 provisional name, tracked as Storm-0530 since April 2023.'),
      sources: [MS_HOLY] },
    { name: 'Storm-0530', by: 'Microsoft',
      note: T('Microsoft 評估其與 PLUTONIUM（今 Onyx Sleet）有所重疊，但兩者為不同群組。', 'Microsoft assesses some overlap with PLUTONIUM (now Onyx Sleet) but treats them as distinct groups.'),
      sources: [MS_HOLY] }
  ]);

  // ---------- UNC2970 ----------
  DPRK.addCodenames('unc2970', [
    { name: 'UNC2970', by: GM,
      note: T('Mandiant 以高度信心懷疑其即 UNC577（Temp.Hermit）。', 'Mandiant suspects with high confidence that it is UNC577 (Temp.Hermit).'),
      sources: [M_2970] },
    { name: 'UNC4034', by: GM,
      note: T('Mandiant 原先另列的群集，其後併入 UNC2970。', 'A cluster Mandiant first tracked separately and later merged into UNC2970.'),
      sources: [M_2970] }
  ]);

  // ---------- UNC3782 ----------
  DPRK.addCodenames('unc3782', [
    { name: 'UNC3782', by: GM,
      note: T('Mandiant 稱其為疑似 APT43 活動的群集之一，以竊取加密貨幣為主。', 'Mandiant describes it as one of the clusters of suspected APT43 activity, focused on cryptocurrency theft.'),
      sources: [M_3CX, M_2023] }
  ]);

  // ---------- Coral Sleet ----------
  DPRK.addCodenames('coral-sleet', [
    { name: 'Coral Sleet', by: 'Microsoft',
      sources: [MS] },
    { name: 'Storm-1877', by: 'Microsoft', note: STORM,
      sources: [MS] }
  ]);
})();

/*
 * data/vendor-2026.js — 2025–2026 年的資安廠商研究：惡意程式、行動與群集歸屬的分歧。
 * 只用 DPRK.addSources 以外的補充 API（addPatch、addFacts、addEntities、addCodenames、setKo），不改別人的檔。
 * 歸屬分歧的完整說明只寫在一個實體，其他實體用短句加 see 指過去：
 *   Storm-1877 → coral-sleet；Ruby Sleet → ta408；Void Dokkaebi／WaterPlum → contagious-interview（wagemole 僅留短句與 see）；
 *   BlueNoroff 與 Sapphire Sleet → apt38-bluenoroff；axios → cryptocore（incident）；Medusa → lazarus（incident）；
 *   Find Hub → konni（incident）；「APT Down」外洩 → kimsuky（intel）。
 */
(function () {
  function T(zh, en) { return { zh: zh, en: en }; }
  function inc(date, name, summary, sources, confidence, loss) {
    var o = { date: date, name: name, summary: summary, sources: sources };
    if (confidence) o.confidence = confidence;
    if (loss) o.loss = loss;
    return o;
  }
  function mw(name, kind, extra, zh, en, sources) {
    var o = { name: name, kind: kind, note: T(zh, en), sources: sources };
    Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
    return o;
  }
  function sec(zh, en, sources) { return { kind: 'sector', name: T(zh, en), sources: sources }; }
  function reg(zh, en, sources) { return { kind: 'region', name: T(zh, en), sources: sources }; }
  function intel(date, zh, en, sources, see) {
    var o = { date: date, summary: T(zh, en), sources: sources };
    if (see) o.see = see;
    return o;
  }
  function tl(date, zh, en, sources, confidence) {
    return { date: date, zh: zh, en: en, sources: sources, confidence: confidence || 'reported' };
  }
  function ttp(id, name, note, sources) {
    var o = { name: name, sources: sources };
    if (id) o.id = id;
    if (note) o.note = note;
    return o;
  }

  // ---------------------------------------------------------------- 來源 id
  var AXIOS_G = 'other-gtig-2026-04-01-axios';
  var AXIOS_M = 'other-microsoft-2026-04-01-axios';
  var SAPPHIRE = 'other-microsoft-2026-04-16-sapphire-sleet';
  var ESET_APT = 'other-eset-2026-05-28-apt-report';
  var GHOST = 'other-kaspersky-2025-10-28-ghostcall';
  var HUNTRESS = 'other-huntress-2025-06-18-bluenoroff';
  var ARCTIC = 'other-arcticwolf-2026-04-27-bluenoroff';
  var MEDUSA = 'other-symantec-2026-02-24-medusa';
  var SYNC = 'other-kaspersky-2025-04-24-synchole';
  var FLASH = 'other-kaspersky-2026-10-21-flashhole';
  var UAV = 'other-eset-2025-10-23-uav';
  var KIM_K = 'other-kaspersky-2026-05-14-kimsuky';
  var DIB = 'other-gtig-2026-02-11-dib';
  var DD = 'other-eset-2025-09-25-deceptivedevelopment';
  var TM25 = 'other-trendmicro-2025-04-23-void-dokkaebi';
  var TM26 = 'other-trendmicro-2026-04-21-void-dokkaebi';
  var PB = 'rf-2026-01-purplebravo';
  var ALLEY = 'other-sophos-nickel-alley';
  var KIMBALL = 'other-sophos-nickel-kimball';
  var GLAD = 'other-sophos-nickel-gladstone';
  var SOPHOS = 'other-sophos-2026-11-fake-coding-test';
  var WS = 'other-withsecure-2026-01-22-andariel';
  var SQ = 'other-eset-2026-05-05-scarcruft';
  var RUST = 'other-zscaler-2025-09-08-rustonotto';
  var RJ = 'other-zscaler-2026-02-26-ruby-jumper';
  var TA406 = 'other-proofpoint-2025-05-ta406';
  var CLICK = 'other-proofpoint-2025-04-16-clickfix';
  var FIND = 'other-genians-2025-11-10-findhub';
  var FIND_BC = 'other-bleepingcomputer-2025-11-10-findhub';
  var KONNI26 = 'other-genians-2026-03-16-konni';
  var GITPOWER = 'other-genians-2026-08-10-kimsuky-ai';
  var LARVA4 = 'other-ahnlab-2025-04-14-larva-24005';
  var LARVA25 = 'other-ahnlab-2025-10-02-larva-25010';
  var PHRACK = 'other-phrack-2025-08-19-apt-down';
  var I471 = 'other-intel471-2025-09-04-phrack';
  var CS_GTR = 'other-crowdstrike-2026-02-24-gtr';
  var CS_FS = 'other-crowdstrike-2026-05-14-finserv';
  var MTR = 'mandiant-2026-03-24-m-trends';

  // ================================================================ CryptoCore（Sapphire Sleet／UNC1069）
  DPRK.addPatch('cryptocore', {
    incidents: [
      inc('2026-03',
        T('axios npm 套件供應鏈入侵', 'axios npm package supply-chain compromise'),
        T('2026-03-31，攻擊者奪取廣泛使用的 JavaScript 套件 axios 維護者的帳號，發布兩個加入惡意相依套件的版本，安裝時會自動執行下載器，依作業系統投遞 Windows、macOS 或 Linux 版的後門。惡意版本約三小時後下架。Google 威脅情報小組歸因於 UNC1069，依據為後門由 UNC1069 先前使用的 WAVESHAPER 演化而來，以及兩者共用的基礎設施。Microsoft 歸因於 Sapphire Sleet，並稱建立惡意相依套件的帳號與 Sapphire Sleet 的基礎設施相關。ESET 則稱此事件源自 Lazarus 的 DangerousPassword 行動。三家使用的名稱皆列於 CryptoCore 之下。',
          'On 31 March 2026 attackers took over the account of a maintainer of axios, a widely used JavaScript package, and published two versions carrying a malicious dependency. Installing them ran a downloader that delivered a Windows, macOS or Linux backdoor depending on the system. The malicious versions were removed after about three hours. Google Threat Intelligence Group attributes the compromise to UNC1069, because the backdoor evolved from the WAVESHAPER malware UNC1069 used before and because the two share infrastructure. Microsoft attributes it to Sapphire Sleet and says the account that created the malicious dependency is tied to Sapphire Sleet infrastructure. ESET says it stemmed from the Lazarus operation DangerousPassword. All three names are filed under CryptoCore.'),
        [AXIOS_G, AXIOS_M, ESET_APT], 'reported'),
      inc('2023',
        T('GhostCall 行動', 'GhostCall campaign'),
        T('Kaspersky 2025-10 揭露：行為者至少自 2023 年中起以 Telegram 冒充投資人，接觸科技公司與創投的高層，邀請對方進入仿冒 Zoom 或 Teams 的會議頁面，播放先前受害者遭偷錄的網路攝影機影像充當與會者，再以「SDK 更新」為由誘使對方執行惡意腳本。主要針對 macOS。Kaspersky 將其列為 BlueNoroff 的 SnatchCrypto 行動之一。',
          'Kaspersky disclosed in October 2025 that since at least mid-2023 the actor has approached technology and venture-capital executives on Telegram while posing as investors. It invites them to pages imitating Zoom or Teams, plays webcam footage secretly recorded from earlier victims as the other participants, and then asks them to run a malicious "SDK update" script. The campaign mainly targets macOS. Kaspersky files it under BlueNoroff\'s SnatchCrypto operation.'),
        [GHOST], 'reported'),
      inc('2023',
        T('GhostHire 行動', 'GhostHire campaign'),
        T('Kaspersky 指出，行為者冒充招募人員，經 Telegram 機器人傳送 GitHub 專案或壓縮檔作為 30 分鐘的「技能測驗」，鎖定 Web3 開發者與工程師。此行動與 GhostCall 共用基礎設施，同樣自 2023 年中前後開始。',
          'Kaspersky says the actor poses as a recruiter and uses a Telegram bot to send a GitHub project or archive as a 30-minute "skills test", targeting Web3 developers and engineers. The campaign shares infrastructure with GhostCall and also began around mid-2023.'),
        [GHOST], 'reported'),
      inc('2025-06',
        T('加密貨幣基金會員工遭假 Zoom 會議入侵', 'Fake Zoom meeting intrusion at a cryptocurrency foundation'),
        T('Huntress 於 2025-06-11 接獲通報後指出，攻擊者以 Telegram 聯繫一家加密貨幣基金會的員工，經 Calendly 連結導向假 Zoom 網域。會議中出現該公司高層的深偽影像，並要求受害者安裝「Zoom 擴充功能」，實為 AppleScript，之後植入多個 macOS 後門、鍵盤側錄程式與竊取加密錢包資料的程式。Huntress 以高度信心歸因於 TA444（BlueNoroff）。',
          'Huntress, called in on 11 June 2025, says the attackers contacted an employee of a cryptocurrency foundation on Telegram and sent a Calendly link that led to a fake Zoom domain. The meeting showed deepfakes of the company\'s senior leaders, who asked the victim to install a "Zoom extension". It was an AppleScript that went on to install several macOS backdoors, a keylogger and a crypto-wallet stealer. Huntress attributes the intrusion with high confidence to TA444 (BlueNoroff).'),
        [HUNTRESS], 'reported'),
      inc('2026-01',
        T('北美 Web3 公司遭假視訊會議入侵', 'Fake video-meeting intrusion at a North American Web3 company'),
        T('Arctic Wolf 指出，2026-01-23 攻擊者冒充一家國際顧問與法律事務所的法務主管寄送 Calendly 邀請，再以仿冒 Zoom 或 Teams 的頁面播放偷錄的網路攝影機影像、AI 生成的大頭照與深偽合成影片充當與會者，並以 ClickFix 手法誘使 Windows 使用者執行 PowerShell 指令。攻擊者在受害公司內維持存取 66 天。另有 100 名人士的影像被用作誘餌，多為加密貨幣與金融業的高層。Arctic Wolf 以高度信心歸因於 BlueNoroff。',
          'Arctic Wolf says that on 23 January 2026 the attackers posed as the head of legal at an international consulting and legal firm and sent a Calendly invitation. A page imitating Zoom or Teams then showed stolen webcam footage, AI-generated headshots and deepfake composite videos as participants and used the ClickFix technique to get Windows users to run a PowerShell command. The attackers kept access to the company for 66 days. The likenesses of 100 other people, mostly senior figures in crypto and finance, were used as lures. Arctic Wolf attributes the intrusion with high confidence to BlueNoroff.'),
        [ARCTIC], 'reported')
    ],
    malware: [
      mw('SILKBELL', 'downloader', {},
        'axios 事件中由惡意相依套件安裝時執行的 JavaScript 投放器，依作業系統下載後續酬載，執行後自我刪除並還原設定檔以掩蓋痕跡。名稱為 Google 威脅情報小組所取。',
        'The JavaScript dropper run by the malicious dependency in the axios incident. It downloads a payload for the victim\'s system, then deletes itself and restores the package file to hide its traces. Named by Google Threat Intelligence Group.',
        [AXIOS_G]),
      mw('WAVESHAPER.V2', 'backdoor', {},
        'WAVESHAPER 後門的新版，macOS 版以 C++ 寫成，另有 PowerShell 與 Python 版本，可蒐集系統資訊、列舉目錄並執行後續酬載。名稱為 Google 威脅情報小組所取。',
        'A new version of the WAVESHAPER backdoor. The macOS version is written in C++, with further PowerShell and Python variants. It collects system information, lists directories and runs further payloads. Named by Google Threat Intelligence Group.',
        [AXIOS_G]),
      mw('ZoomClutch', 'stealer', { aliases: ['TeamsClutch'] },
        '偽裝成 Zoom 或 Teams 的 Swift 程式，騙取 macOS 使用者密碼。用於 GhostCall 行動。',
        'A Swift program disguised as Zoom or Teams that captures macOS passwords. Used in the GhostCall campaign.',
        [GHOST]),
      mw('DownTroy', 'downloader', {},
        'AppleScript 寫成的下載器，自指揮伺服器取得後續腳本。Kaspersky 命名，有 v1、v2 兩版。',
        'An AppleScript downloader that fetches further scripts from command servers. Named by Kaspersky, in versions 1 and 2.',
        [GHOST]),
      mw('CosmicDoor', 'backdoor', {},
        '有 Nim、Rust、Python、Go 等版本的後門，經 WebSocket 接收指令。',
        'A backdoor with Nim, Rust, Python and Go versions that takes commands over WebSocket.',
        [GHOST]),
      mw('RooTroy', 'backdoor', { aliases: ['Root Troy'] },
        'Go 語言後門，可執行指令並部署鍵盤側錄、竊密等後續工具。Huntress 2025-06 的事件中亦出現其第 4 版。',
        'A Go backdoor that runs commands and deploys further tools such as a keylogger and an infostealer. Version 4 also appeared in the June 2025 incident Huntress investigated.',
        [GHOST, HUNTRESS]),
      mw('RealTimeTroy', 'backdoor', {},
        'Go 語言後門，經 WebSocket 通訊，可注入酬載。',
        'A Go backdoor that communicates over WebSocket and can inject payloads.',
        [GHOST]),
      mw('SneakMain', 'backdoor', {},
        'Nim（早期為 Rust）寫成的後門，回報指揮伺服器並執行 AppleScript 指令。',
        'A backdoor written in Nim (earlier in Rust) that reports to its server and runs AppleScript commands.',
        [GHOST]),
      mw('SilentSiphon', 'stealer', {},
        '以 Bash 寫成的竊密套件，蒐集瀏覽器資料、鑰匙圈、各類密鑰與 Telegram 資料。',
        'A Bash-based stealer suite that collects browser data, keychains, secrets and Telegram data.',
        [GHOST]),
      mw('SysPhon', 'downloader', {},
        'C++ 下載器（另有 Go 版本），為 RustBucket 的輕量變種，會回傳系統偵察資料。Kaspersky 僅以中低信心將其連結至同一行動。',
        'A C++ downloader (with a Go version), a lightweight RustBucket variant that sends back system reconnaissance data. Kaspersky links it to the same campaign with only medium-low confidence.',
        [GHOST])
    ],
    targets: [
      sec('科技公司與創投的高層', 'Technology-company and venture-capital executives', [GHOST, ARCTIC]),
      sec('Web3 開發者與工程師', 'Web3 developers and engineers', [GHOST]),
      sec('使用開源 JavaScript 套件的開發者與企業（軟體供應鏈）', 'Developers and companies using open-source JavaScript packages (software supply chain)', [AXIOS_G, AXIOS_M])
    ],
    ttps: [
      ttp(null, T('奪取 npm 套件維護者帳號，發布含惡意相依套件的版本', 'Hijacking an npm maintainer account to publish versions with a malicious dependency'),
        null, [AXIOS_G, AXIOS_M]),
      ttp(null, T('假視訊會議與假軟體更新腳本', 'Fake video meetings followed by a fake software-update script'),
        T('Kaspersky、Microsoft、Huntress 與 Arctic Wolf 均描述此手法。', 'Described by Kaspersky, Microsoft, Huntress and Arctic Wolf.'),
        [GHOST, SAPPHIRE, HUNTRESS, ARCTIC])
    ],
    intel: [
      intel('2026-04-16',
        'Microsoft：Sapphire Sleet 至少自 2020 年起活躍，鎖定加密貨幣、創投與區塊鏈機構。2026 年的 macOS 行動以假冒 Zoom SDK 更新的 AppleScript 為誘餌，後續植入多個後門、以假密碼視窗騙取密碼，並竊取瀏覽器資料、鑰匙圈與加密錢包。Microsoft 通報後，Apple 以 XProtect 簽章與 Safari 安全瀏覽封鎖相關惡意程式與基礎設施。',
        'Microsoft: Sapphire Sleet has been active since at least 2020 and targets cryptocurrency, venture-capital and blockchain organisations. Its 2026 macOS campaign used an AppleScript posing as a Zoom SDK update, then installed several backdoors, captured passwords through a fake password prompt and stole browser data, keychains and crypto wallets. After Microsoft reported it, Apple blocked the malware and infrastructure with XProtect signatures and Safari Safe Browsing.',
        [SAPPHIRE]),
      intel('2025-10-28',
        '假視訊會議中的「與會者」為何，各家說法不同。Huntress（2025-06）稱為受害公司高層的深偽影像。Kaspersky（2025-10）指出 GhostCall 播放的是先前受害者遭偷錄的真實影像，許多受害者誤以為是深偽，並以中高信心認為攻擊者以 GPT-4o 修飾假與會者的大頭照。Arctic Wolf（2026-04）稱攻擊者同時使用偷錄的影像、AI 生成的大頭照與深偽合成影片。',
        'Vendors differ on what the "participants" in these fake video meetings are. Huntress (June 2025) describes deepfakes of the victim company\'s senior leaders. Kaspersky (October 2025) says GhostCall plays real footage secretly recorded from earlier victims, which many victims took for deepfakes, and assesses with medium-high confidence that the actor enhanced the fake participants\' profile photos with GPT-4o. Arctic Wolf (April 2026) says the attackers used stolen footage, AI-generated headshots and deepfake composite videos together.',
        [HUNTRESS, GHOST, ARCTIC]),
      intel('2026-04-01',
        '各家對 BlueNoroff 與 Sapphire Sleet 關係的對應不同。',
        'Vendors map BlueNoroff and Sapphire Sleet to each other differently.',
        [GHOST, AXIOS_M], 'apt38-bluenoroff')
    ],
    timeline: [
      tl('2025-10-28', 'Kaspersky 揭露 BlueNoroff 的 GhostCall 與 GhostHire 行動。', 'Kaspersky discloses BlueNoroff\'s GhostCall and GhostHire campaigns.', [GHOST]),
      tl('2026-03-31', 'axios npm 套件遭植入惡意相依套件，Google 與 Microsoft 分別歸因於 UNC1069 與 Sapphire Sleet。', 'The axios npm package is seeded with a malicious dependency. Google and Microsoft attribute it to UNC1069 and Sapphire Sleet respectively.', [AXIOS_G, AXIOS_M]),
      tl('2026-04-16', 'Microsoft 發表 Sapphire Sleet 的 macOS 入侵分析。', 'Microsoft publishes an analysis of a Sapphire Sleet macOS intrusion.', [SAPPHIRE])
    ]
  });

  // ================================================================ APT38／Bluenoroff
  DPRK.addPatch('apt38-bluenoroff', {
    intel: [
      intel('2025-10-28',
        'BlueNoroff 與 Sapphire Sleet 是否為同一群集，各家的對應不同。Kaspersky（2025-10）將 BlueNoroff 等同 Sapphire Sleet、APT38、Alluring Pisces、Stardust Chollima 與 TA444。Microsoft（2026-04）將 UNC1069、STARDUST CHOLLIMA、BlueNoroff 與 CryptoCore 列為與 Sapphire Sleet 重疊的名稱。Sophos 的 NICKEL GLADSTONE 威脅檔案則將 Bluenoroff、APT38、Sapphire Sleet 與 Citrine Sleet 列為同一個以金融犯罪為主的子群的對應名稱，並在該子群的介紹中提及 2016 年孟加拉央行竊案與 2022 年的 TraderTraitor 行動。APT38 時期的銀行竊案列於 APT38／Bluenoroff。',
        'Vendors disagree on whether BlueNoroff and Sapphire Sleet are the same cluster. Kaspersky (October 2025) equates BlueNoroff with Sapphire Sleet, APT38, Alluring Pisces, Stardust Chollima and TA444. Microsoft (April 2026) lists UNC1069, STARDUST CHOLLIMA, BlueNoroff and CryptoCore as names overlapping with Sapphire Sleet. Sophos\'s NICKEL GLADSTONE profile gives Bluenoroff, APT38, Sapphire Sleet and Citrine Sleet as equivalents of a single sub-group focused on financial crime, and its description of that sub-group mentions both the 2016 Bangladesh Bank heist and the 2022 TraderTraitor campaign. Bank thefts of the APT38 period stay under APT38 / Bluenoroff.',
        [GHOST, AXIOS_M, GLAD]),
      intel('2026-05-14',
        'CrowdStrike：STARDUST CHOLLIMA 於 2025 年加快行動節奏。其 2026 年金融業報告稱該群節奏增為三倍，以 AI 生成的招募人設與合成的視訊會議環境，鎖定北美、歐洲與亞洲的金融科技公司。',
        'CrowdStrike: STARDUST CHOLLIMA stepped up its tempo in 2025. CrowdStrike\'s 2026 financial-services report says the group tripled its pace and used AI-generated recruiter personas and synthetic video-conferencing environments against fintech firms in North America, Europe and Asia.',
        [CS_GTR, CS_FS]),
      intel('2025-10-28',
        '2023 年以後以 BlueNoroff、Sapphire Sleet 或 UNC1069 名義發表的研究，包括假視訊會議與假求職行動（GhostCall、GhostHire 等），列於 CryptoCore。',
        'Research published since 2023 under the names BlueNoroff, Sapphire Sleet or UNC1069, including the fake video-meeting and fake recruitment campaigns GhostCall and GhostHire, is filed under CryptoCore.',
        [GHOST, HUNTRESS, ARCTIC], 'cryptocore')
    ]
  });

  // ================================================================ Lazarus（統稱）
  DPRK.addPatch('lazarus', {
    incidents: [
      inc('2025-11',
        T('Medusa 勒索軟體攻擊', 'Medusa ransomware attacks'),
        T('Symantec 與 Carbon Black 2026-02 指出，北韓行為者對中東一個目標部署 Medusa 勒索軟體，並曾試圖攻擊美國一家醫療機構但未成功。Medusa 為犯罪集團 Spearwing 經營、供加盟者分潤使用的勒索軟體服務。2025-11 起有四家美國醫療與非營利機構列於 Medusa 的外洩網站，Symantec 表示無法確定是否全數為北韓行為者所為，或部分出自其他加盟者。Symantec 認定攻擊出自 Lazarus 這個統稱，但未判定子群：勒索手法與 Stonefly（Andariel）過去的行動相似，所用的 Comebacker 後門則曾與 Pompilus（Diamond Sleet）有關。',
          'Symantec and Carbon Black said in February 2026 that North Korean actors deployed Medusa ransomware against a target in the Middle East and made an unsuccessful attempt on a US healthcare organisation. Medusa is a ransomware service run by the criminal group Spearwing and used by affiliates for a share of ransoms. From November 2025 four US healthcare and non-profit organisations appeared on Medusa\'s leak site, and Symantec says it cannot tell whether North Korean actors were behind all of them or whether other affiliates carried out some. Symantec attributes the attacks to the Lazarus umbrella but does not name the sub-group: the extortion pattern resembles past Stonefly (Andariel) activity, while the Comebacker backdoor used has previously been associated with Pompilus (Diamond Sleet).'),
        [MEDUSA], 'reported'),
      inc('2024-11',
        T('Operation SyncHole：南韓企業水坑攻擊', 'Operation SyncHole: watering-hole attacks on South Korean firms'),
        T('Kaspersky 指出，2024-11 至 2025-02 間，Lazarus 入侵南韓線上媒體網站，篩選訪客後導向攻擊者網站，可能利用南韓資安軟體 Cross EX 的漏洞入侵，再利用檔案傳輸軟體 Innorix Agent 的漏洞橫向移動。至少六家南韓軟體、資訊、金融、半導體製造與電信公司受害，Kaspersky 認為實際受害者更多。',
          'Kaspersky says that between November 2024 and February 2025 Lazarus compromised South Korean online media sites, filtered visitors and redirected them to attacker sites, probably exploiting a flaw in the South Korean security software Cross EX, and then abused a flaw in the file-transfer software Innorix Agent to move laterally. At least six South Korean software, IT, financial, semiconductor-manufacturing and telecommunications companies were hit, and Kaspersky believes there were many more.'),
        [SYNC], 'reported'),
      inc('2025-07',
        T('Operation FlashHole', 'Operation FlashHole'),
        T('Kaspersky 2026-10 指出，此為 SyncHole 的新一波行動，至少自 2025-07 起以魚叉式釣魚郵件連到為各目標量身打造的假作品集與履歷網站，感染鏈可能利用南韓資安外掛 CrossWeb EX 的漏洞，入侵至少三家南韓營建、軟體與有線通訊設備製造公司，誘餌與 DreamJob 行動一致。Kaspersky 認為攻擊者以 AI 調整這些網站以配合目標。更新後的 LPEClient 以後量子加密演算法 ML-KEM-1024 與伺服器建立加密連線。',
          'Kaspersky said in October 2026 that this new wave of SyncHole has, since at least July 2025, used spear-phishing emails linking to fake portfolio and CV sites tailored to each target, with an infection chain that may have exploited a flaw in the South Korean security plug-in CrossWeb EX. It compromised at least three South Korean construction, software and wire-communication equipment makers. The lure matches the DreamJob campaign. Kaspersky believes the attackers used AI to tailor the sites to their targets. The updated LPEClient uses the post-quantum algorithm ML-KEM-1024 to set up an encrypted channel with its server.'),
        [FLASH], 'reported'),
      inc('2025-03',
        T('Dream Job 行動攻擊歐洲無人機相關國防公司', 'Dream Job attacks on European UAV-related defence firms'),
        T('ESET 指出，其遙測自 2025-03 底起觀察到 Lazarus 以高薪職缺為誘餌，附上被植入木馬的 PDF 閱讀器，入侵三家中歐與東南歐的國防相關公司，其中至少兩家從事無人機零件或軟體。ESET 以高度信心歸因於 Lazarus 的 Operation DreamJob，評估目的可能至少部分在於竊取無人機相關的專有資訊與製造技術，並將此與北韓據報的無人機發展連結。',
          'ESET says its telemetry showed Lazarus, from late March 2025, using lucrative job offers sent with a trojanised PDF reader to break into three defence-related companies in Central and Southeastern Europe, at least two of which work on drone components or software. ESET attributes the campaign with high confidence to Lazarus\'s Operation DreamJob and assesses that it was likely at least partly aimed at proprietary drone information and manufacturing know-how, linking this to North Korea\'s reported drone development.'),
        [UAV, ESET_APT], 'reported')
    ],
    malware: [
      mw('Medusa', 'ransomware', { malpedia: 'win.medusa' },
        '犯罪集團 Spearwing 經營、2023 年推出的勒索軟體服務，並非北韓所開發。Symantec 2026-02 指出北韓行為者以其加盟者身分部署。',
        'A ransomware service launched in 2023 and run by the criminal group Spearwing, not a North Korean tool. Symantec said in February 2026 that North Korean actors deployed it as affiliates.',
        [MEDUSA]),
      mw('Infohook', 'stealer', {},
        'Medusa 攻擊中使用的竊密程式。',
        'An infostealer used in the Medusa attacks.',
        [MEDUSA]),
      mw('RP_Proxy', 'tool', {},
        'Medusa 攻擊中使用的自製代理工具。',
        'A custom proxy tool used in the Medusa attacks.',
        [MEDUSA]),
      mw('ThreatNeedle', 'backdoor', {},
        '模組化後門，分為載入器與核心元件。SyncHole 行動使用新的變種。',
        'A modular backdoor with separate loader and core components. A new variant was used in Operation SyncHole.',
        [SYNC]),
      mw('LPEClient', 'downloader', { aliases: ['LPEClientTea'], malpedia: 'win.lpeclient' },
        '長期使用的受害主機側寫與酬載投遞工具。FlashHole 行動中的新版改用後量子加密演算法與伺服器通訊。',
        'A long-standing tool for profiling victims and delivering payloads. The version used in Operation FlashHole uses a post-quantum algorithm to talk to its server.',
        [SYNC, FLASH]),
      mw('SIGNBT', 'downloader', {},
        '下載並執行後續酬載的植入程式，SyncHole 行動中出現 0.0.1 與 1.2 兩版。',
        'An implant that fetches and runs further payloads. Versions 0.0.1 and 1.2 appeared in Operation SyncHole.',
        [SYNC]),
      mw('COPPERHEDGE', 'backdoor', {},
        'Manuscrypt 家族的後門，主要用於內部偵察。',
        'A backdoor of the Manuscrypt family, used mainly for internal reconnaissance.',
        [SYNC]),
      mw('TouchHub', 'backdoor', {},
        'FlashHole 行動中首次發現的工具，可安裝其他惡意程式、執行指令並與操作者通訊。',
        'A tool first seen in Operation FlashHole that installs further malware, runs commands and talks to the operators.',
        [FLASH]),
      mw('ClientHub', 'backdoor', {},
        'FlashHole 行動中首次發現的工具，功能與 TouchHub 相近，其中一個變種以 Dropbox 通訊。',
        'A tool first seen in Operation FlashHole, similar in function to TouchHub. One variant communicates through Dropbox.',
        [FLASH]),
      mw('ScoringMathTea', 'rat', { aliases: ['ForestTiger'], malpedia: 'win.scoring_math_tea' },
        '約有 40 個指令的遠端存取木馬，以被入侵的伺服器（通常藏於 WordPress 佈景主題或外掛資料夾）為指揮伺服器。2025 年攻擊歐洲無人機相關公司的主要酬載，最早可追溯至 2022-10。Microsoft 稱之為 ForestTiger。',
        'A remote-access trojan with about 40 commands that uses compromised servers, usually hidden in WordPress theme or plug-in folders, for command and control. It was the main payload in the 2025 attacks on European drone-related firms and dates back to October 2022. Microsoft calls it ForestTiger.',
        [UAV])
    ],
    targets: [
      sec('半導體製造', 'Semiconductor manufacturing', [SYNC]),
      sec('電信與通訊設備製造', 'Telecommunications and communications-equipment manufacturing', [SYNC, FLASH]),
      sec('營建業', 'Construction', [FLASH]),
      sec('無人機（UAV）零件與軟體業者', 'Drone (UAV) component and software makers', [UAV, ESET_APT])
    ],
    ttps: [
      ttp(null, T('入侵南韓新聞網站設置水坑，結合南韓本地資安軟體的漏洞', 'Watering holes on South Korean news sites combined with flaws in local South Korean security software'),
        null, [SYNC])
    ],
    intel: [
      intel('2026-02-24',
        'CrowdStrike 2026 年全球威脅報告：與北韓相關的事件比前一年增加 130%。',
        'CrowdStrike\'s 2026 Global Threat Report: North Korea-nexus incidents rose 130% year on year.',
        [CS_GTR])
    ],
    timeline: [
      tl('2025-04-24', 'Kaspersky 揭露 Operation SyncHole。', 'Kaspersky discloses Operation SyncHole.', [SYNC]),
      tl('2025-10-23', 'ESET 揭露 Dream Job 行動對歐洲無人機相關國防公司的攻擊。', 'ESET discloses Dream Job attacks on European drone-related defence firms.', [UAV]),
      tl('2026-02-24', 'Symantec 指出北韓行為者以加盟者身分使用 Medusa 勒索軟體。', 'Symantec reports North Korean actors using Medusa ransomware as affiliates.', [MEDUSA]),
      tl('2026-10-21', 'Kaspersky 揭露 Operation FlashHole。', 'Kaspersky discloses Operation FlashHole.', [FLASH])
    ]
  });

  DPRK.addPatch('andariel', {
    malware: [
      mw('StarshellRAT', 'rat', {},
        'WithSecure 2026-01 揭露的新遠端存取木馬。',
        'A new remote-access trojan disclosed by WithSecure in January 2026.',
        [WS]),
      mw('JelusRAT', 'rat', {},
        'WithSecure 2026-01 揭露的新遠端存取木馬。',
        'A new remote-access trojan disclosed by WithSecure in January 2026.',
        [WS]),
      mw('GopherRAT', 'rat', {},
        'WithSecure 2026-01 揭露的新遠端存取木馬。',
        'A new remote-access trojan disclosed by WithSecure in January 2026.',
        [WS]),
      mw('Rook', 'ransomware', {},
        'ESET 指出 Andariel 曾試圖在一家南韓工程公司內散布此勒索軟體。',
        'Ransomware that ESET says Andariel tried to spread inside a South Korean engineering company.',
        [ESET_APT])
    ],
    incidents: [
      inc('2025',
        T('南韓 ERP 軟體環境遭入侵', 'Intrusion into a South Korean ERP software environment'),
        T('WithSecure 指出，Andariel 於 2025 年攻擊一套南韓的企業資源規劃（ERP）軟體環境。同一套軟體曾於 2017 年遭 Andariel 鎖定，WithSecure 評估其 2024 年幾可確定再遭攻擊。',
          'WithSecure says Andariel attacked a South Korean enterprise resource planning (ERP) software environment in 2025. The same software was targeted by Andariel in 2017, and WithSecure assesses that it was almost certainly targeted again in 2024.'),
        [WS], 'reported')
    ],
    targets: [
      sec('半導體與汽車製造', 'Semiconductor and automotive manufacturing', [DIB]),
      sec('企業資源規劃（ERP）軟體', 'Enterprise resource planning (ERP) software', [WS]),
      sec('公共與法律部門', 'Public and legal sector', [WS]),
      sec('液態氫與核能設備製造', 'Liquid-hydrogen and nuclear equipment manufacturing', [ESET_APT]),
      reg('歐洲', 'Europe', [WS])
    ],
    intel: [
      intel('2026-01-22',
        'WithSecure：Andariel 入侵一個歐洲公共與法律部門組織，存取反洗錢相關文件，評估目的為間諜活動。攻擊者使用三種新的遠端存取木馬，並以自帶有漏洞驅動程式的手法停用防毒軟體。WithSecure 以高度信心歸因於 Andariel，並稱該群與偵察總局第 3 局有關。',
        'WithSecure: Andariel broke into a European public- and legal-sector organisation and accessed anti-money-laundering documents, which WithSecure assesses as espionage. The attackers used three new remote-access trojans and brought their own vulnerable driver to disable security software. WithSecure attributes the activity with high confidence to Andariel and links the group to the RGB\'s 3rd Bureau.',
        [WS]),
      intel('2026-05-28',
        'ESET：Andariel 在一家南韓工程公司部署 TigerRAT，並試圖散布 Rook 勒索軟體。該公司似乎製造液態氫處理與核能產業相關的設備，ESET 將此與北韓的彈道飛彈與核計畫利益連結。',
        'ESET: Andariel deployed TigerRAT at a South Korean engineering company and tried to spread Rook ransomware there. The company appears to make equipment for liquid-hydrogen handling and the nuclear industry, which ESET links to North Korea\'s ballistic-missile and nuclear interests.',
        [ESET_APT]),
      intel('2026-02-11',
        'Google 威脅情報小組：疑似 APT45 的行動以 SMALLTIGER 攻擊南韓國防、半導體與汽車製造業者，可能意在取得供北韓研發使用的智慧財產。',
        'Google Threat Intelligence Group: a suspected APT45 operation used SMALLTIGER against South Korean defence, semiconductor and automotive manufacturers, probably to obtain intellectual property for North Korean research and development.',
        [DIB]),
      intel('2026-02-24',
        'Symantec 認為 Medusa 勒索軟體攻擊的勒索手法與 Stonefly（Andariel）相似，但未確定由哪一個子群執行。',
        'Symantec says the extortion pattern of the Medusa ransomware attacks resembles Stonefly (Andariel), but it has not determined which sub-group carried them out.',
        [MEDUSA], 'lazarus')
    ],
    timeline: [
      tl('2026-01-22', 'WithSecure 揭露 Andariel 對歐洲公共與法律部門及南韓 ERP 軟體的攻擊。', 'WithSecure discloses Andariel attacks on a European public- and legal-sector body and South Korean ERP software.', [WS])
    ]
  });

  DPRK.addPatch('temp-hermit', {
    intel: [
      intel('2026-02-24',
        'Symantec 指出 Medusa 攻擊中使用的 Comebacker 後門過去與 Pompilus（Diamond Sleet）有關，但並未將攻擊歸於該群集。',
        'Symantec notes that the Comebacker backdoor used in the Medusa attacks has previously been associated with Pompilus (Diamond Sleet), but it does not attribute the attacks to that cluster.',
        [MEDUSA], 'lazarus')
    ]
  });

  DPRK.addPatch('unc2970', {
    intel: [
      intel('2025-10-23',
        'ESET 2025-10 與 2026-05 的報告指出 Operation DreamJob 持續鎖定歐洲無人機相關國防公司。ESET 將其歸於 Lazarus，並未使用 UNC2970 的名稱。',
        'ESET reports of October 2025 and May 2026 say Operation DreamJob continues to target European drone-related defence firms. ESET attributes it to Lazarus and does not use the name UNC2970.',
        [UAV, ESET_APT], 'lazarus'),
      intel('2026-02-11',
        'Google 威脅情報小組：UNC2970 持續鎖定國防領域並冒充企業招募人員，曾以 Gemini 整理公開資訊、側寫高價值目標，包括蒐集大型資安與國防公司的資訊及特定技術職缺的薪資。',
        'Google Threat Intelligence Group: UNC2970 consistently targets the defence sector while posing as corporate recruiters, and has used Gemini to synthesise open-source information and profile high-value targets, including searching for information on major cybersecurity and defence companies and on salaries for specific technical roles.',
        [DIB])
    ]
  });

  // ================================================================ Citrine Sleet
  DPRK.addPatch('citrine-sleet', {
    intel: [
      intel('2026-05-14',
        'CrowdStrike 2026 年金融業報告：GOLDEN CHOLLIMA 以招聘主題的誘餌轉走加密資產，並進入東南亞與加拿大金融科技公司的雲端環境。',
        'CrowdStrike\'s 2026 financial-services report: GOLDEN CHOLLIMA used recruitment-themed lures to divert crypto assets and gained access to the cloud environments of fintech firms in Southeast Asia and Canada.',
        [CS_FS])
    ]
  });

  // ================================================================ Kimsuky
  DPRK.addPatch('kimsuky', {
    malware: [
      mw('PebbleDash', 'backdoor', { malpedia: 'win.pebbledash' },
        '後門平台，過去為 Lazarus 所用。Kaspersky 指出自 2021 年起僅見於 Kimsuky 的攻擊，2025–2026 年持續推出新變種，主要用於國防、軍事與醫療目標。',
        'A backdoor platform historically used by Lazarus. Kaspersky says it has appeared only in Kimsuky attacks since 2021, with new variants in 2025–2026 used mainly against defence, military and medical targets.',
        [KIM_K]),
      mw('HelloDoor', 'backdoor', {},
        '以 Rust 寫成的 PebbleDash 系列後門，2025-08 首見。Kaspersky 依其夾雜表情符號的記錄訊息，認為部分程式碼疑似由大型語言模型生成。',
        'A Rust backdoor of the PebbleDash line, first seen in August 2025. Citing log messages laden with emoji, Kaspersky says parts of its code appear to have been generated by a large language model.',
        [KIM_K]),
      mw('httpMalice', 'backdoor', {},
        'PebbleDash 叢集的後門，最遲於 2025-12 出現，1.8 版以 Dropbox、1.9 版以 HTTP 通訊。',
        'A backdoor of the PebbleDash cluster that appeared no later than December 2025. Version 1.8 uses Dropbox and version 1.9 uses HTTP for communications.',
        [KIM_K]),
      mw('MemLoad', 'loader', {},
        '以反射方式在記憶體中載入酬載的載入器，用於下載 httpTroy。',
        'A loader that loads payloads reflectively in memory. It downloads httpTroy.',
        [KIM_K]),
      mw('httpTroy', 'backdoor', {},
        '供長期存取與竊取資料的後門。',
        'A backdoor for long-term access and data theft.',
        [KIM_K]),
      mw('HappyDoor', 'backdoor', {},
        'AhnLab 2024 年首先揭露的後門。Kaspersky 以中度信心認為由 AppleSeed 演化而來。',
        'A backdoor first disclosed by AhnLab in 2024. Kaspersky assesses with medium confidence that it evolved from AppleSeed.',
        [KIM_K]),
      mw('THINWAVE', 'backdoor', {},
        'Google 威脅情報小組指出，疑似 APT43 的基礎設施以招聘主題的誘餌投遞此後門，仿冒德國與美國的國防相關單位。',
        'A backdoor that Google Threat Intelligence Group says suspected APT43 infrastructure, imitating German and US defence-related entities, delivered through job-themed lures.',
        [DIB]),
      mw('HANGMAN.V2', 'backdoor', {},
        'APT43 及疑似 APT43 的叢集使用的後門。',
        'A backdoor used by APT43 and by suspected APT43 clusters.',
        [DIB]),
      mw('AsyncRAT', 'rat', { malpedia: 'win.asyncrat', mitre: 'S1087' },
        '公開的遠端存取木馬。Genians 2026-08 指出 Kimsuky 將其加密後偽裝成圖片檔，經 GitHub 投遞。',
        'A publicly available remote-access trojan. Genians said in August 2026 that Kimsuky encrypted it, disguised it as image files and delivered it through GitHub.',
        [GITPOWER])
    ],
    incidents: [
      inc('2025-01',
        T('以 ClickFix 手法攻擊智庫', 'ClickFix attacks on think tanks'),
        T('Proofpoint 指出，TA427 於 2025-01 至 02 月冒充日本外交官，向少數智庫中研究北韓事務的人士邀約會面，再以假問卷頁面誘使對方自行複製並執行 PowerShell 指令（ClickFix 手法），最終植入 QuasarRAT。2025-04 又以略有變化的手法再度使用。',
          'Proofpoint says that in January and February 2025 TA427 posed as a Japanese diplomat to request meetings with North Korea specialists at a handful of think tanks, then used a fake questionnaire page to get them to copy and run a PowerShell command themselves (the ClickFix technique), finally installing QuasarRAT. It used a slightly varied chain again in April 2025.'),
        [CLICK], 'reported'),
      inc('2023-10',
        T('Larva-24005 行動', 'Larva-24005 operation'),
        T('AhnLab 指出，與 Kimsuky 有關的 Larva-24005 行動自 2023-10 起攻擊南韓軟體、能源與金融業，部分系統經 RDP 漏洞 BlueKeep 入侵，另以利用 Office 方程式編輯器漏洞的釣魚郵件寄往南韓與日本，並植入鍵盤側錄與遠端桌面工具。AhnLab 依攻擊基礎設施的分析，另列出美國、中國、日本、德國、新加坡等受攻擊國家。',
          'AhnLab says the Kimsuky-related Larva-24005 operation has attacked South Korean software, energy and financial firms since October 2023. It broke into some systems through the BlueKeep RDP flaw, sent phishing emails exploiting an Office Equation Editor flaw to South Korea and Japan, and installed keyloggers and remote-desktop tools. Based on its analysis of the attack infrastructure, AhnLab also lists the US, China, Japan, Germany, Singapore and other countries as attacked.'),
        [LARVA4], 'reported')
    ],
    targets: [
      sec('醫療', 'Medical sector', [KIM_K]),
      sec('外國外交使團', 'Foreign diplomatic missions', [GITPOWER]),
      sec('虛擬資產業', 'Virtual-asset sector', [GITPOWER]),
      sec('能源與金融業', 'Energy and finance', [LARVA4]),
      reg('巴西', 'Brazil', [KIM_K]),
      reg('德國', 'Germany', [KIM_K])
    ],
    intel: [
      intel('2026-05-14',
        'Kaspersky 以中高信心將 PebbleDash 與 AppleSeed 兩個叢集歸於與 Kimsuky 相關的行為者，並認為兩者可能由同一行為者操控，依據為重疊的投放程式、同一張被竊的簽章憑證與相同的互斥鎖命名。兩叢集主要鎖定南韓，PebbleDash 偏重國防、軍事與醫療，AppleSeed 偏重政府。巴西與德國亦有 PebbleDash 攻擊。',
        'Kaspersky attributes the PebbleDash and AppleSeed clusters with medium-high confidence to Kimsuky-affiliated actors and judges that a single actor likely controls both, citing overlapping droppers, the same stolen signing certificate and identical mutex patterns. Both mainly target South Korea, with PebbleDash focused on defence, military and medical targets and AppleSeed on government. PebbleDash attacks were also seen in Brazil and Germany.',
        [KIM_K]),
      intel('2026-02-11',
        'Google 威脅情報小組：發現疑似 APT43 的基礎設施仿冒德國與美國的國防相關單位，含竊取帳密的頁面與招聘主題的誘餌，用以投遞 THINWAVE 後門。相關基礎設施亦曾用於 HANGMAN.V2 後門。',
        'Google Threat Intelligence Group: it found suspected APT43 infrastructure imitating German and US defence-related entities, including a credential-harvesting page and job-themed lures used to deploy the THINWAVE backdoor. Related infrastructure was also used by the HANGMAN.V2 backdoor.',
        [DIB]),
      intel('2026-08-10',
        'Genians：在其稱為 Operation GitPower、評估與 Kimsuky 有關的行動中，行為者以 GitHub 等 Git 程式碼儲存庫作為指揮與散布管道投遞 AsyncRAT，目標包括外國外交使團，以及軍事、安全與虛擬資產領域。Genians 亦發現行為者測試本地大型語言模型（Ollama、GPT4All、Msty）、以檢索增強生成查詢自有文件，並使用 Cursor 編修行動檔案，但未見訓練模型的跡象。',
        'Genians: in what it calls Operation GitPower, which it assesses to be associated with Kimsuky, the actor used Git repositories such as GitHub as command and distribution channels to deliver AsyncRAT to targets including foreign diplomatic missions and the military, security and virtual-asset sectors. Genians also found the actor testing local large language models (Ollama, GPT4All, Msty), querying its own documents through retrieval-augmented generation and using Cursor to edit campaign files, but saw no sign of model training.',
        [GITPOWER]),
      intel('2025-10-02',
        '「APT Down」外洩資料的主人為誰，各方說法不同。Phrack 第 72 期（2025-08）公開據稱屬於 Kimsuky 操作者「KIM」的工作站與伺服器資料，作者同時表示審慎認為「KIM」是中國人，但為北韓的目標行事。Intel 471（2025-09）認為操作者是以中文為母語者，所服務的國家利益屬於中國的可能性略高於北韓，並可能與 Emerald Sleet 有中等程度的往來。AhnLab（2025-10）將此行為者暫名為 Larva-25010，指其以中文為主要語言，描述為曾與 Kimsuky 合作、但並非 Kimsuky 本身的行為者。',
        'Accounts differ on who owned the "APT Down" leak. Phrack issue 72 (August 2025) published workstation and server data said to belong to a Kimsuky operator called "KIM", while its authors also said they cautiously believe "KIM" is Chinese but serves North Korea\'s agenda. Intel 471 (September 2025) judges the operator a native Chinese speaker, slightly more likely to serve Chinese than North Korean state interests, and likely to have a moderate level of interaction with Emerald Sleet. AhnLab (October 2025) gives the actor the provisional name Larva-25010, says it works mainly in Chinese, and describes it as having collaborated with Kimsuky rather than being Kimsuky itself.',
        [PHRACK, I471, LARVA25]),
      intel('2026-05-14',
        'Kaspersky 將 Ruby Sleet 併入 Kimsuky，Secureworks（現屬 Sophos）的 NICKEL KIMBALL 威脅檔案亦同，Microsoft 則分開追蹤。',
        'Kaspersky folds Ruby Sleet into Kimsuky, as does the NICKEL KIMBALL profile of Secureworks, now part of Sophos, whereas Microsoft tracks it separately.',
        [KIM_K, KIMBALL], 'ta408')
    ],
    timeline: [
      tl('2025-04-14', 'AhnLab 揭露與 Kimsuky 有關的 Larva-24005 行動。', 'AhnLab discloses the Kimsuky-related Larva-24005 operation.', [LARVA4]),
      tl('2025-04-16', 'Proofpoint 揭露 TA427 以 ClickFix 手法攻擊智庫。', 'Proofpoint discloses TA427 using ClickFix against think tanks.', [CLICK]),
      tl('2025-08-19', 'Phrack 公開據稱屬於 Kimsuky 操作者的外洩資料，歸屬隨即受到質疑。', 'Phrack publishes leaked data said to belong to a Kimsuky operator, and its attribution is soon questioned.', [PHRACK, I471, LARVA25], 'disputed'),
      tl('2026-05-14', 'Kaspersky 揭露 PebbleDash 與 AppleSeed 叢集的新後門。', 'Kaspersky discloses new backdoors in the PebbleDash and AppleSeed clusters.', [KIM_K]),
      tl('2026-08-10', 'Genians 揭露 Kimsuky 的 Operation GitPower 與本地大型語言模型使用。', 'Genians discloses Kimsuky\'s Operation GitPower and its use of local large language models.', [GITPOWER])
    ]
  });

  DPRK.addCodenames('kimsuky', [
    { name: 'Larva-24005', by: 'AhnLab',
      note: T('AhnLab 對一個與 Kimsuky 有關之行動的暫名。Secureworks（現屬 Sophos）的 NICKEL KIMBALL 威脅檔案亦將其列為 Kimsuky 的對應名稱。', 'AhnLab\'s provisional name for a Kimsuky-related operation. The NICKEL KIMBALL profile of Secureworks, now part of Sophos, also lists it as a Kimsuky equivalent.'),
      sources: [LARVA4, KIMBALL] }
  ]);

  // ================================================================ TA408（Ruby Sleet／Cerium）
  DPRK.addPatch('ta408', {
    intel: [
      intel('2026-05-14',
        'Ruby Sleet 是否為獨立群集，各家看法不同。Microsoft 將 CERIUM 改名為 Ruby Sleet，與 Emerald Sleet（Kimsuky）分開追蹤。Kaspersky（2026-05）將 Ruby Sleet 列為 Microsoft 對 Kimsuky 的名稱之一，並稱 Mandiant 早期稱為 Cerium 的叢集現已列於 APT43。Secureworks（現屬 Sophos）的 NICKEL KIMBALL 威脅檔案亦將 Ruby Sleet 連同 Opal Sleet、TA406 併入 Kimsuky。Zscaler（2026-02）則將 Ruby Sleet 列為 APT37 的別名之一。',
        'Vendors disagree on whether Ruby Sleet is a separate cluster. Microsoft renamed CERIUM as Ruby Sleet and tracks it apart from Emerald Sleet (Kimsuky). Kaspersky (May 2026) lists Ruby Sleet as one of Microsoft\'s names for Kimsuky and says the clusters Mandiant once called Cerium are now placed under APT43. The NICKEL KIMBALL profile of Secureworks, now part of Sophos, likewise folds Ruby Sleet, together with Opal Sleet and TA406, into Kimsuky. Zscaler (February 2026), by contrast, lists Ruby Sleet among the names of APT37.',
        ['other-microsoft-naming', KIM_K, KIMBALL, RJ])
    ]
  });

  // ================================================================ Konni
  DPRK.addPatch('konni', {
    incidents: [
      inc('2025-02',
        T('對烏克蘭政府單位的釣魚行動', 'Phishing of Ukrainian government bodies'),
        T('Proofpoint 指出，TA406 自 2025-02 起以冒充一家虛構智庫之資深研究員的郵件攻擊烏克蘭政府單位，誘使目標開啟 CHM 或 HTML 檔，執行 PowerShell 偵察並建立常駐，另寄送假 Microsoft 安全警示以竊取帳密。Proofpoint 評估目的在於了解烏克蘭持續抵抗俄國入侵的意願，且極可能是為協助北韓領導層判斷其已派往戰區之部隊面臨的風險。',
          'Proofpoint says that from February 2025 TA406 sent emails posing as a senior fellow at a fictitious think tank to Ukrainian government bodies, getting targets to open CHM or HTML files that ran PowerShell reconnaissance and set up persistence. It also sent fake Microsoft security alerts to harvest credentials. Proofpoint assesses that the aim was to gauge Ukraine\'s appetite to keep fighting the Russian invasion, very likely to help North Korea\'s leadership judge the risk to its forces already in the theatre.'),
        [TA406], 'reported'),
      inc('2025-09',
        T('以 Google「尋找我的裝置」遠端清除 Android 裝置', 'Remote wiping of Android devices through Google Find Hub'),
        T('Genians 指出，2025-09 行為者盜用一名協助脫北青少年之心理諮商師的 KakaoTalk 帳號，向脫北學生傳送偽裝成紓壓程式的惡意安裝檔，再以竊得的 Google 與 Naver 帳號，透過 Google「尋找我的裝置」（Find Hub）查看受害者位置並多次遠端重設其 Android 裝置，藉此切斷受害者的通知管道、延後發現，同時利用其已登入的 KakaoTalk 電腦版向聯絡人散布惡意檔案。Genians 稱此為首例確認的國家級行為者以此方式遠端清除裝置。Google 向 BleepingComputer 表示攻擊並未利用 Android 或 Find Hub 的漏洞，而是先以電腦上的惡意程式竊取帳密，再濫用其正常功能。Genians 歸因於 KONNI，並指出該群與 Kimsuky、APT37 的目標與基礎設施重疊。BleepingComputer 的標題將其寫為 APT37，內文則依 Genians 歸於 KONNI。',
          'Genians says that in September 2025 the actor hijacked the KakaoTalk account of a counsellor who supports young North Korean defectors and sent a defector student a malicious installer disguised as a stress-relief program. Using stolen Google and Naver accounts, it then located victims through Google Find Hub and repeatedly factory-reset their Android devices remotely, cutting off their notifications to delay discovery while using their logged-in KakaoTalk desktop sessions to send malicious files to contacts. Genians calls it the first confirmed case of a state-sponsored actor wiping devices this way. Google told BleepingComputer that the attack did not exploit any flaw in Android or Find Hub but relied on PC malware to steal credentials and then misused the service\'s legitimate functions. Genians attributes the activity to KONNI and notes that the group overlaps in targets and infrastructure with Kimsuky and APT37. BleepingComputer\'s headline names APT37, while its text follows Genians in attributing the activity to KONNI.'),
        [FIND, FIND_BC], 'reported')
    ],
    malware: [
      mw('EndRAT', 'rat', {},
        '以 AutoIt 編譯的遠端存取木馬，經 KakaoTalk 散布，Genians 2025 與 2026 年的報告均有記載。',
        'A remote-access trojan compiled with AutoIt and spread through KakaoTalk, documented in Genians reports of 2025 and 2026.',
        [FIND, KONNI26])
    ],
    targets: [
      reg('烏克蘭', 'Ukraine', [TA406]),
      sec('脫北者及其支援者', 'North Korean defectors and those who support them', [FIND, KONNI26])
    ],
    ttps: [
      ttp(null, T('盜用 Google 帳號，以「尋找我的裝置」遠端重設 Android 裝置', 'Using stolen Google accounts to factory-reset Android devices remotely through Find Hub'),
        null, [FIND]),
      ttp(null, T('劫持受害者已登入的 KakaoTalk 電腦版，向其聯絡人散布惡意檔案', 'Hijacking victims\' logged-in KakaoTalk desktop sessions to send malicious files to their contacts'),
        null, [FIND, KONNI26])
    ],
    intel: [
      intel('2026-03-16',
        'Genians：Konni 以通知對方獲聘為北韓人權講師為誘餌寄送魚叉式釣魚郵件，經捷徑檔與 PowerShell 下載 AutoIt 版的 EndRAT，再劫持受害者的 KakaoTalk 電腦版向特定聯絡人散布惡意檔案。',
        'Genians: Konni sent spear-phishing emails telling recipients they had been appointed as North Korean human-rights lecturers, used shortcut files and PowerShell to download the AutoIt-based EndRAT, and then hijacked victims\' KakaoTalk desktop sessions to send malicious files to selected contacts.',
        [KONNI26]),
      intel('2026',
        'Secureworks（現屬 Sophos）將 Opal Sleet 與 TA406 併入其 Kimsuky 群集 NICKEL KIMBALL。',
        'Secureworks, now part of Sophos, folds Opal Sleet and TA406 into NICKEL KIMBALL, its Kimsuky cluster.',
        [KIMBALL], 'ta408')
    ],
    timeline: [
      tl('2025-05-08', 'Proofpoint 揭露 TA406 轉向烏克蘭政府單位。', 'Proofpoint discloses TA406\'s pivot to Ukrainian government bodies.', [TA406]),
      tl('2025-11-10', 'Genians 揭露 Konni 濫用 Google「尋找我的裝置」遠端清除 Android 裝置。', 'Genians discloses Konni abusing Google Find Hub to wipe Android devices remotely.', [FIND])
    ]
  });

  // ================================================================ APT37
  DPRK.addPatch('apt37', {
    incidents: [
      inc('2024-11',
        T('延邊遊戲平台 sqgame 供應鏈入侵', 'Supply-chain compromise of the Yanbian gaming platform sqgame'),
        T('ESET 指出，ScarCruft 約自 2024 年底入侵服務中國延邊地區的遊戲平台 sqgame：Windows 用戶端的更新被植入下載器，以 RokRAT 安裝 BirdCall 後門，官方網站上的兩款 Android 遊戲亦被重新封裝植入 Android 版 BirdCall。ESET 認為主要目標是延邊的朝鮮族人，可能是北韓政權關注的難民或脫北者。',
          'ESET says ScarCruft compromised sqgame, a gaming platform for China\'s Yanbian region, from around late 2024. A Windows client update was patched with a downloader that used RokRAT to install the BirdCall backdoor, and two Android games on the official site were repackaged with an Android version of BirdCall. ESET believes the main targets were ethnic Koreans in Yanbian, probably refugees or defectors of interest to the North Korean regime.'),
        [SQ, ESET_APT], 'reported'),
      inc('2025-12',
        T('Ruby Jumper 行動', 'Ruby Jumper campaign'),
        T('Zscaler 於 2025-12 發現此行動：受害者開啟惡意捷徑檔後，植入程式以 Zoho WorkDrive 作為指揮管道，再安裝 Ruby 執行環境與多個新工具，經 USB 隨身碟在連網與實體隔離的電腦之間傳遞指令與竊得的資料。Zscaler 以高度信心歸因於 APT37。',
          'Zscaler found this campaign in December 2025. After a victim opens a malicious shortcut file, the implant uses Zoho WorkDrive as its command channel, installs a Ruby runtime and several new tools, and relays commands and stolen data between internet-connected and air-gapped computers through USB drives. Zscaler attributes it to APT37 with high confidence.'),
        [RJ], 'reported')
    ],
    malware: [
      mw('BirdCall', 'backdoor', {},
        'C++ 後門，2021 年首見，具鍵盤側錄、截圖與竊取帳密功能。2024–2025 年出現 Android 版，蒐集聯絡人、簡訊、通話紀錄並可錄音，以 Zoho WorkDrive 為指揮管道。',
        'A C++ backdoor first seen in 2021 with keylogging, screenshot and credential-theft functions. An Android version appeared in 2024–2025 that collects contacts, text messages and call logs, records audio and uses Zoho WorkDrive for command and control.',
        [SQ]),
      mw('Rustonotto', 'backdoor', { aliases: ['CHILLYCHINO'] },
        'APT37 首個以 Rust 寫成的 Windows 後門，2025-06 起使用，接收並執行指揮伺服器的指令。',
        'APT37\'s first known Rust backdoor for Windows, in use since June 2025. It runs commands from its server and returns the output.',
        [RUST]),
      mw('FadeStealer', 'stealer', {},
        '2023 年首見的竊密工具，可側錄鍵盤、截圖、錄音並監控 USB 裝置。',
        'A data-theft tool first identified in 2023 that logs keystrokes, takes screenshots, records audio and monitors USB devices.',
        [RUST]),
      mw('RESTLEAF', 'downloader', {},
        'Ruby Jumper 行動的初始植入程式，以 Zoho WorkDrive 為指揮管道下載後續程式。',
        'The initial implant of the Ruby Jumper campaign, which uses Zoho WorkDrive as its command channel to fetch the next stage.',
        [RJ]),
      mw('SNAKEDROPPER', 'loader', {},
        '安裝 Ruby 執行環境、建立排程常駐並投放其他元件的載入器。',
        'A loader that installs a Ruby runtime, sets up a scheduled task for persistence and drops the other components.',
        [RJ]),
      mw('THUMBSBD', 'backdoor', {},
        '以抽取式媒體在連網與實體隔離的系統之間傳遞指令與外洩資料的後門。',
        'A backdoor that uses removable media to relay commands and exfiltrated data between connected and air-gapped systems.',
        [RJ]),
      mw('VIRUSTASK', 'tool', {},
        '經 USB 隨身碟擴散的工具，隱藏原檔並以惡意捷徑取代。',
        'A tool that spreads through USB drives by hiding the original files and replacing them with malicious shortcuts.',
        [RJ]),
      mw('FOOTWINE', 'backdoor', {},
        '具鍵盤側錄、截圖與錄音錄影功能的監控後門。',
        'A surveillance backdoor with keylogging, screenshot and audio and video capture.',
        [RJ])
    ],
    targets: [
      sec('延邊朝鮮族人（可能為難民與脫北者）', 'Ethnic Koreans in Yanbian (probably refugees and defectors)', [SQ]),
      sec('從事北韓相關學術、研究與國際事務的南韓個人', 'South Korean individuals in North Korea-related academia, research and international affairs', [RUST])
    ],
    ttps: [
      ttp('T1195.002', T('供應鏈入侵：入侵軟體供應鏈', 'Supply Chain Compromise: Compromise Software Supply Chain'),
        T('植入延邊遊戲平台的 Windows 更新與 Android 遊戲。', 'Trojanised the Windows update and Android games of a Yanbian gaming platform.'), [SQ]),
      ttp('T1092', T('經抽取式媒體通訊', 'Communication Through Removable Media'),
        T('THUMBSBD 以 USB 隨身碟在實體隔離的電腦間傳遞指令。', 'THUMBSBD relays commands to air-gapped computers through USB drives.'), [RJ]),
      ttp('T1052.001', T('經實體媒介外洩：經 USB 外洩', 'Exfiltration Over Physical Medium: Exfiltration over USB'),
        null, [RJ])
    ],
    intel: [
      intel('2025-09-08',
        'Zscaler：APT37 於 2025-06 起使用首個 Rust 版 Windows 後門 Rustonotto，搭配 PowerShell 後門 Chinotto 與竊密工具 FadeStealer，以捷徑檔與 CHM 說明檔投遞。Zscaler 以中度信心評估目標為與北韓政權或南韓政治、外交事務相關的個人，已知受害者位於南韓，且似乎與企業或政府機關無關。',
        'Zscaler: since June 2025 APT37 has used Rustonotto, its first Rust backdoor for Windows, together with the PowerShell backdoor Chinotto and the FadeStealer data-theft tool, delivered through shortcut and CHM help files. Zscaler assesses with medium confidence that the intended targets are individuals linked to the North Korean regime or to South Korean political or diplomatic affairs. The known victims are in South Korea and do not appear to be tied to companies or government bodies.',
        [RUST]),
      intel('2026-05-05',
        'ESET 指出 ScarCruft 對延邊遊戲平台的供應鏈入侵可能意在蒐集北韓政權關注人士的情報。',
        'ESET says ScarCruft\'s supply-chain compromise of a Yanbian gaming platform was likely meant to gather intelligence on people of interest to the North Korean regime.',
        [SQ, ESET_APT])
    ],
    timeline: [
      tl('2025-09-08', 'Zscaler 揭露 APT37 的 Rust 後門 Rustonotto。', 'Zscaler discloses APT37\'s Rust backdoor Rustonotto.', [RUST]),
      tl('2026-02-26', 'Zscaler 揭露 Ruby Jumper 行動，APT37 以 USB 跨越實體隔離網路。', 'Zscaler discloses the Ruby Jumper campaign, in which APT37 crosses air gaps through USB drives.', [RJ]),
      tl('2026-05-05', 'ESET 揭露 ScarCruft 入侵延邊遊戲平台。', 'ESET discloses ScarCruft\'s compromise of a Yanbian gaming platform.', [SQ])
    ]
  });

  // ================================================================ Contagious Interview
  DPRK.addPatch('contagious-interview', {
    malware: [
      mw('TsunamiKit', 'stealer', {},
        '.NET 工具組，竊取資料與加密貨幣並含挖礦元件。ESET 認為改寫自更早的暗網專案。',
        'A .NET toolkit for stealing data and cryptocurrency, with cryptomining components. ESET suggests it was adapted from an earlier dark-web project.',
        [DD]),
      mw('Tropidoor', 'rat', {},
        'Windows 遠端存取木馬，與 Lazarus 2022 年用於攻擊南韓目標的 PostNapTea 共用大量程式碼。ESET 稱其為該群最精密的酬載。',
        'A Windows remote-access trojan that shares much of its code with PostNapTea, a Lazarus RAT used against South Korean targets in 2022. ESET calls it the most sophisticated payload linked to the group.',
        [DD]),
      mw('AkdoorTea', 'rat', {},
        '2025 年出現的 TCP 遠端存取木馬，ESET 依其與 2018 年 Akdoor 的相似性命名。',
        'A TCP remote-access trojan that appeared in 2025, named by ESET for its similarity to the 2018 Akdoor.',
        [DD]),
      mw('DEV#POPPER RAT', 'rat', {},
        '以 Node.js 寫成的跨平台遠端存取木馬，支援多名操作者，並將常駐程式碼注入 VS Code、Cursor 等開發工具。',
        'A cross-platform Node.js remote-access trojan that supports multiple operators and injects persistence code into developer tools such as VS Code and Cursor.',
        [TM26])
    ],
    incidents: [
      inc('2026-03',
        T('經程式碼儲存庫類蠕蟲式擴散', 'Worm-like spread through code repositories'),
        T('Trend Micro 指出，Void Dokkaebi 以假面試要求開發者複製並開啟程式庫，受害者開啟資料夾並接受工作區信任提示後，即由 VS Code 任務設定執行惡意程式。行為者再利用遠端存取將混淆程式碼加入受害者自己的程式庫並竄改提交紀錄，使其成為新的感染源。2026-03 底的掃描發現逾 750 個公開程式庫含相同的載入器，惡意 VS Code 任務設定逾 500 個，Trend Micro 認為實際數量更多。',
          'Trend Micro says Void Dokkaebi uses fake interviews to get developers to clone and open a repository, whose VS Code task settings run malware once the folder is opened and the workspace trust prompt accepted. The actor then uses remote access to add obfuscated code to the victims\' own repositories and tamper with commit history, turning them into new sources of infection. A scan in late March 2026 found the same loader in more than 750 public repositories and more than 500 malicious VS Code task configurations, and Trend Micro believes the real numbers are higher.'),
        [TM26], 'reported'),
      inc('2026-09',
        T('Sophos 員工遭假程式測驗入侵', 'Fake coding test compromises a Sophos employee'),
        T('Sophos 指出，該公司一名員工的 Mac 因在 VS Code 中開啟 GitHub 上的「程式作業」，觸發隱藏在工作區設定中的指令，兩分鐘內即執行 BeaverTail 與 InvisibleFerret。合作夥伴於 2026-09 通報。Sophos 稱手法符合其稱為 NICKEL ALLEY 的 Contagious Interview 行為者。',
          'Sophos says one of its employees opened a GitHub "coding assignment" in VS Code on a Mac, triggering a command hidden in the workspace settings, and BeaverTail and InvisibleFerret were running within two minutes. A partner alerted Sophos in September 2026. Sophos says the tradecraft matches the Contagious Interview actor it calls NICKEL ALLEY.'),
        [SOPHOS], 'reported')
    ],
    targets: [
      sec('資訊服務與人力派遣公司（可波及其客戶）', 'IT services and staff-augmentation firms (a route to their customers)', [PB]),
      sec('人工智慧、加密貨幣與金融服務公司', 'AI, cryptocurrency and financial-services companies', [PB]),
      sec('握有加密錢包、簽章金鑰或 CI/CD 權限的軟體開發者', 'Software developers holding crypto-wallet credentials, signing keys or CI/CD access', [TM26]),
      reg('南亞與北美', 'South Asia and North America', [PB]),
      reg('烏克蘭、美國、德國', 'Ukraine, the United States and Germany', [TM25])
    ],
    locations: [
      { place: T('俄羅斯哈桑與哈巴羅夫斯克（IP 位址段）', 'Khasan and Khabarovsk, Russia (IP address ranges)'),
        note: T('Trend Micro 指出行為者的匿名化鏈結深處使用登記於這兩地的俄國 IP 位址段。', 'Trend Micro says Russian IP ranges registered in these two places appear deep in the actor\'s anonymisation chain.'),
        sources: [TM25] }
    ],
    intel: [
      intel('2025-09-25',
        'ESET 以中度信心認為 DeceptiveDevelopment（即 Contagious Interview）與北韓 IT 工作者（ESET 稱 WageMole）雖為不同群體，但相互合作，依據為共用電子郵件帳號、在 GitHub 上互相追蹤，以及一方竊得的身分被另一方用於應徵遠端工作。',
        'ESET assesses with medium confidence that DeceptiveDevelopment (Contagious Interview) and North Korean IT workers (which ESET calls WageMole) are separate groups that cooperate, citing shared email accounts, mutual GitHub follows and identities stolen by one being used by the other to apply for remote jobs.',
        [DD]),
      intel('2026-01',
        'Recorded Future：PurpleBravo（Contagious Interview）與其稱為 PurpleDelta 的 IT 工作者活動有多處重疊，包括共用的俄國 IP、VPN 節點與電子郵件帳號，顯示部分人員同時參與兩者。2024-08 至 2025-09 間有 3,136 個 IP 位址與可能的目標相關，另在 10 個國家找到 20 個可能受害組織。其人設自稱身在烏克蘭敖德薩，但其中一名操作者的使用習慣顯示人在東亞。',
        'Recorded Future: PurpleBravo (Contagious Interview) overlaps in several ways with the IT-worker activity it calls PurpleDelta, including a shared Russian IP address, VPN nodes and an email account, suggesting some people work in both. Between August 2024 and September 2025, 3,136 IP addresses were linked to likely targets, and 20 potential victim organisations were found in 10 countries. Its personas claim to be in Odessa, Ukraine, but one operator\'s usage patterns point to East Asia.',
        [PB]),
      intel('2025-04-23',
        'Trend Micro：Void Dokkaebi（亦稱 Famous Chollima）以假公司 BlockNovas 刊登 Web3 職缺，經 Astrill VPN 與遠端桌面伺服器隱藏來源，部分流量來自俄國的 IP 位址段。Trend Micro 以低至中度信心認為北韓與俄國實體之間可能有某種合作或基礎設施共用。',
        'Trend Micro: Void Dokkaebi (also called Famous Chollima) posted Web3 jobs through the fake company BlockNovas and hid its origin behind Astrill VPN and remote-desktop servers, with some traffic coming from Russian IP ranges. Trend Micro assesses with low to medium confidence that some cooperation or infrastructure sharing between North Korea and Russian entities is possible.',
        [TM25]),
      intel('2026',
        'Secureworks（現屬 Sophos）將 Storm-1877 列為其 Contagious Interview 群集 NICKEL ALLEY 的對應名稱，Microsoft 則將 Storm-1877 命名為 Coral Sleet。',
        'Secureworks, now part of Sophos, lists Storm-1877 as an equivalent of NICKEL ALLEY, its Contagious Interview cluster, whereas Microsoft names Storm-1877 Coral Sleet.',
        [ALLEY], 'coral-sleet'),
      intel('2026-11-04',
        'Void Dokkaebi 與 WaterPlum 指的是 Contagious Interview 的行為者，而非 IT 工作者。ESET（2025-09）將 Void Dokkaebi 列為與 DeceptiveDevelopment（即 Contagious Interview）重疊的名稱。Trend Micro（2025-04、2026-04）以 Void Dokkaebi 指稱以假面試與惡意程式庫散布 BeaverTail 等惡意程式的群集，並稱其亦稱 Famous Chollima。Sophos（2026-11）指出，日本警察廳與 FBI 等機關 2026-09 的聯合通報以 WaterPlum 指稱 Contagious Interview 的行為者，並稱該通報認為其與部分北韓 IT 工作者隸屬同一政府機關。',
        'Void Dokkaebi and WaterPlum refer to the Contagious Interview actors, not to IT workers. ESET (September 2025) lists Void Dokkaebi as a name overlapping with DeceptiveDevelopment, that is, Contagious Interview. Trend Micro (April 2025 and April 2026) uses Void Dokkaebi for the cluster that spreads BeaverTail and other malware through fake interviews and malicious repositories, and says it is also called Famous Chollima. Sophos (November 2026) says a September joint advisory by Japan\'s National Police Agency, the FBI and others uses WaterPlum for the Contagious Interview actors and finds that they and some North Korean IT workers sit under the same government bureau.',
        [DD, TM25, TM26, SOPHOS]),
      intel('2026-09-18',
        '日本警察廳、日本國家網路安全辦公室、FBI、美國國防部網路犯罪中心、澳洲信號局網路安全中心、德國聯邦情報局與聯邦憲法保衛局 2026-09-18 聯名發布通報，以 WaterPlum 稱呼一般稱為 Contagious Interview 的行為者。通報中日本警察廳與 FBI 評估（assess），WaterPlum 的網路行為者與部分北韓 IT 工作者均在勞動黨中央委員會所屬軍需工業部的 313 總局之下活動。通報並指出部分 WaterPlum 行為者亦以北韓 IT 工作者的身分接案，兩者在存取筆電農場、使用群眾外包服務及應徵日本一家加密貨幣交易所的職位時使用相同的 IP 位址。',
        'On 18 September 2026 Japan\'s National Police Agency and National Cybersecurity Office, the FBI, the US Department of Defense Cyber Crime Center, the Australian Signals Directorate\'s Australian Cyber Security Centre, and Germany\'s Federal Intelligence Service and Federal Office for the Protection of the Constitution issued a joint advisory that calls the actor commonly referred to as Contagious Interview "WaterPlum". In it, the National Police Agency and the FBI assess that both WaterPlum cyber actors and some North Korean IT workers operate under the 313 General Bureau of the Munitions Industry Department, which is subordinate to the Central Committee of the Workers\' Party of Korea. The advisory adds that some WaterPlum actors also work as North Korean IT workers, and that the two used the same IP addresses when accessing laptop farms, using crowdsourcing services and applying for positions at a Japanese cryptocurrency exchange.',
        ['other-fbi-2026-09-18-waterplum'])
    ],
    timeline: [
      tl('2025-09-25', 'ESET 發表 DeceptiveDevelopment 與 IT 工作者合作的研究。', 'ESET publishes research on cooperation between DeceptiveDevelopment and IT workers.', [DD]),
      tl('2026-04-21', 'Trend Micro 揭露 Void Dokkaebi 經程式碼儲存庫類蠕蟲式擴散。', 'Trend Micro discloses Void Dokkaebi\'s worm-like spread through code repositories.', [TM26])
    ]
  });

  DPRK.addCodenames('contagious-interview', [
    { name: 'NICKEL ALLEY', by: 'Secureworks',
      note: T('Secureworks 反威脅小組（現屬 Sophos）對 Contagious Interview 行為者的命名，對應名稱含 Storm-1877、CL-STA-0240、PurpleBravo、Tenacious Pungsan。', 'The name the Secureworks Counter Threat Unit, now part of Sophos, uses for the Contagious Interview actors. Its equivalents include Storm-1877, CL-STA-0240, PurpleBravo and Tenacious Pungsan.'),
      sources: [ALLEY, SOPHOS] }
  ]);

  DPRK.addPatch('gb-313', {
    intel: [
      intel('2026-09-18',
        '日本警察廳與 FBI 2026-09-18 在多國聯合通報中評估，WaterPlum（即 Contagious Interview）的網路行為者與部分北韓 IT 工作者均在 313 總局之下活動。',
        'In a multinational joint advisory of 18 September 2026, Japan\'s National Police Agency and the FBI assess that WaterPlum (Contagious Interview) cyber actors and some North Korean IT workers both operate under the 313 General Bureau.',
        ['other-fbi-2026-09-18-waterplum'], 'contagious-interview')
    ],
    sources: ['other-fbi-2026-09-18-waterplum']
  });

  // ================================================================ Coral Sleet（Storm-1877）
  DPRK.addPatch('coral-sleet', {
    intel: [
      intel('2026',
        'Storm-1877 對應何群集，各家看法不同。Microsoft 將 Storm-1877 命名為 Coral Sleet，並與 IT 工作者活動 Jasper Sleet 分開追蹤。Secureworks（現屬 Sophos）的 NICKEL ALLEY 威脅檔案則將 Storm-1877 與 CL-STA-0240、PurpleBravo、Tenacious Pungsan 列為同一群集，即 Contagious Interview 行動的執行者。',
        'Vendors disagree on which cluster Storm-1877 corresponds to. Microsoft named Storm-1877 Coral Sleet and tracks it apart from the IT-worker activity Jasper Sleet. The NICKEL ALLEY profile of Secureworks, now part of Sophos, instead lists Storm-1877 with CL-STA-0240, PurpleBravo and Tenacious Pungsan as one cluster, the actor behind the Contagious Interview campaign.',
        ['other-microsoft-2026-10-29-dprk-ai', 'other-microsoft-naming', ALLEY])
    ]
  });

  // ================================================================ Wagemole（Void Dokkaebi／WaterPlum 的完整說明在 contagious-interview）
  DPRK.addPatch('wagemole', {
    intel: [
      intel('2026-11-04',
        'Void Dokkaebi 與 WaterPlum 指的是 Contagious Interview 的行為者，並非 IT 工作者的名稱。',
        'Void Dokkaebi and WaterPlum refer to the Contagious Interview actors and are not names for the IT workers.',
        [DD, TM26, SOPHOS], 'contagious-interview'),
      intel('2026-05-14',
        'CrowdStrike：FAMOUS CHOLLIMA 的行動量在 2025 年倍增，以 AI 生成的身分滲透加密貨幣交易所、金融科技平台與消費銀行。',
        'CrowdStrike: FAMOUS CHOLLIMA doubled its operations in 2025, using AI-generated identities to get into cryptocurrency exchanges, fintech platforms and consumer banks.',
        [CS_GTR, CS_FS])
    ]
  });

  // ================================================================ IT 工作者
  DPRK.addPatch('it-worker-unit-mid', {
    intel: [
      intel('2025-09-25',
        'ESET 以 WageMole 指稱北韓 IT 工作者，並對應 UNC5267 與 Jasper Sleet。ESET 指出 IT 工作者分組駐於中國、俄國與東南亞，求職目標由美國轉向歐洲（法國、波蘭、烏克蘭、阿爾巴尼亞），並以 AI 修改照片與履歷、在視訊面試中即時換臉。',
        'ESET uses WageMole for North Korean IT workers and maps it to UNC5267 and Jasper Sleet. ESET says the workers operate in teams in China, Russia and Southeast Asia, have shifted their job hunting from the US to Europe (France, Poland, Ukraine and Albania), and use AI to alter photos and CVs and to swap faces in real time during video interviews.',
        [DD]),
      intel('2026-11-04',
        'Sophos：其稱為 NICKEL TAPESTRY 的 IT 工作者活動至少自 2016 年起活躍，正擴及歐洲與日本，以生成式 AI 製作假履歷，並轉向竊取資料後勒索。',
        'Sophos: the IT-worker activity it calls NICKEL TAPESTRY has been active since at least 2016, is expanding into Europe and Japan, uses generative AI to build fake CVs and has turned to data-theft extortion.',
        [SOPHOS]),
      intel('2026-02-11',
        'Google 威脅情報小組觀察到北韓 IT 工作者應徵國防相關機構的職缺。',
        'Google Threat Intelligence Group has seen North Korean IT workers apply for jobs at defence-related organisations.',
        [DIB]),
      intel('2026-03-24',
        'Mandiant M-Trends 2026：網路間諜與北韓 IT 工作者事件的潛伏時間中位數為 122 天，遠高於全體的 14 天。',
        'Mandiant M-Trends 2026: the median dwell time for cyber-espionage and North Korean IT-worker incidents was 122 days, far above the overall median of 14 days.',
        [MTR])
    ]
  });

  // ================================================================ 新代號
  DPRK.addCodenames('temp-hermit', [
    { name: 'Pompilus', by: 'Symantec',
      note: T('Symantec 對 Diamond Sleet 的稱呼。', 'Symantec\'s name for Diamond Sleet.'),
      sources: [MEDUSA] }
  ]);
})();

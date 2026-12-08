/*
 * data/entities-clusters.js — 主要追蹤者（Microsoft、Mandiant／Google、CrowdStrike 等）視為「獨立北韓群集」、
 * 但本圖原本沒有單獨畫出的單位，以及把其他廠商代號對應到既有單位的別名補丁。
 * 擁有者：threat clusters agent。來源宣告見 data/sources-clusters.js（其餘引用既有 id）。
 *
 * 新增單位：holyghost（H0lyGh0st／Storm-0530）、unc2970（Mandiant；夢幻工作）、unc3782（Mandiant；加密貨幣釣魚）、
 *           coral-sleet（Microsoft；舊稱 Storm-1877）。
 * 別名補丁：UNC1069／MASAN／TAG-71 → cryptocore；UNC5342 → contagious-interview；Golden Chollima、Storm-0139、Storm-1222 → citrine-sleet；
 *           Storm-0954 → tradertraitor；PurpleDelta → it-worker-unit-mid；UNC4034 併入 unc2970（見實體）。
 * 手法（ttps）只在來源本身對應到 ATT&CK 時才填技術 id；本檔引用的廠商報告都沒有對應表，所以 ttps 不帶 id。
 */
(function () {
  function P(kind, id, name, url, zh, en) {
    return { kind: kind, id: id, name: name, url: url, note: { zh: zh, en: en } };
  }
  function T(zhName, enName, zhNote, enNote, sources) {
    return { name: { zh: zhName, en: enName }, note: { zh: zhNote, en: enNote }, sources: sources };
  }
  function I(date, zh, en, sources) {
    var x = { summary: { zh: zh, en: en }, sources: sources };
    if (date) x.date = date;
    return x;
  }
  // M(name, kind, {aliases, malpedia, mitre}, zh, en, sources)
  function M(name, kind, ids, zh, en, sources) {
    var m = { name: name, kind: kind, note: { zh: zh, en: en }, sources: sources };
    if (ids.aliases) m.aliases = ids.aliases;
    if (ids.malpedia) m.malpedia = ids.malpedia;
    if (ids.mitre) m.mitre = ids.mitre;
    return m;
  }
  function TL(date, zh, en, sources, confidence) {
    return { date: date, zh: zh, en: en, sources: sources, confidence: confidence };
  }
  function inc(date, nameZh, nameEn, zh, en, sources, confidence, loss) {
    var x = { date: date, name: { zh: nameZh, en: nameEn }, summary: { zh: zh, en: en }, sources: sources };
    if (confidence) x.confidence = confidence;
    if (loss) x.loss = loss;
    return x;
  }
  function sec(zh, en, sources) { return { kind: 'sector', name: { zh: zh, en: en }, sources: sources }; }
  function reg(zh, en, sources) { return { kind: 'region', name: { zh: zh, en: en }, sources: sources }; }

  var MAL = 'https://malpedia.caad.fkie.fraunhofer.de/actor/';

  // 來源 id
  var MS22 = 'other-microsoft-2022-07-14-h0lygh0st';
  var SI0530 = 'other-microsoft-si-storm-0530';
  var MAL0530 = 'other-malpedia-storm-0530';
  var AA23 = 'other-cisa-aa23-040a';
  var ONYX = 'other-microsoft-2024-07-onyx-sleet';
  var SEKOIA = 'other-sekoia-2026-beyond-lazarus';
  var U1 = 'mandiant-2023-03-09-unc2970-part1';
  var U2 = 'mandiant-2023-03-09-unc2970-part2';
  var U24 = 'mandiant-2024-09-18-unc2970';
  var GT26 = 'other-gtig-2026-02-13-ai-tracker';
  var MALU = 'other-malpedia-unc2970';
  var CS26 = 'other-crowdstrike-2026-01-29-labyrinth';
  var MT25 = 'mandiant-2025-04-m-trends';
  var STRUCT = 'mandiant-2023-structure';
  var MOON = 'other-microsoft-2024-moonstone';
  var JASPER = 'other-microsoft-2025-jasper-sleet';
  var AI26 = 'other-microsoft-2026-10-29-dprk-ai';
  var NAMING = 'other-microsoft-naming';
  var MALW = 'other-malpedia-wagemole';
  var U1069 = 'mandiant-2026-02-10-unc1069';
  var MAL1069 = 'other-malpedia-unc1069';
  var ETH = 'other-gtig-2025-10-17-etherhiding';
  var MAL5342 = 'other-malpedia-unc5342';
  var RF71 = 'rf-2023-06-tag-71';
  var REC71 = 'other-therecord-2023-06-06-tag71';
  var RFPD = 'rf-purpledelta';
  var MALPS = 'other-malpedia-pearl-sleet';

  DPRK.addEntities({

    // =====================================================================
    // H0lyGh0st（Microsoft：DEV-0530 → Storm-0530）
    // =====================================================================
    'holyghost': {
      names: { zh: 'H0lyGh0st（Storm-0530）', en: 'H0lyGh0st (Storm-0530)' },
      short: { zh: 'H0lyGh0st', en: 'H0lyGh0st' },
      aliases: ['DEV-0530', 'Storm-0530', 'HolyGhost', 'Holy Ghost'],
      category: 'apt',
      descriptions: {
        zh: 'Microsoft 追蹤的北韓勒索軟體集團，自稱 H0lyGh0st，2022 年 7 月公開時的代號是 DEV-0530，2023 年起改稱 Storm-0530。H0lyGh0st 自 2021 年 6 月起開發並使用同名勒索軟體，2021 年 9 月起入侵多國的中小企業，包括製造業、銀行、學校與活動籌辦公司。作案時先竊取資料再加密，威脅受害者若不支付 1.2 到 5 枚比特幣，即公開資料或通知受害者的客戶。\n\nMicrosoft 認為 H0lyGh0st 與 Andariel（Microsoft 稱 Onyx Sleet，舊稱 PLUTONIUM）「可能有部分重疊」：雙方有通訊往來、共用基礎設施，H0lyGh0st 並使用了僅見於 Andariel 的工具。但 Microsoft 也指出兩者為不同的群組，作業節奏、目標與手法都不一樣，並提到可能是成員私下兼差牟利。美國與南韓 2023 年的聯合警示將 H0lyGh0st 與 Maui 並列為北韓自行開發的勒索軟體。',
        en: 'A North Korean ransomware group tracked by Microsoft. It calls itself H0lyGh0st. Microsoft named it DEV-0530 when it went public in July 2022 and has called it Storm-0530 since 2023. It developed and used ransomware of the same name from June 2021, and from September 2021 broke into small and midsize businesses in several countries, including manufacturers, banks, schools and event-planning firms. It stole data before encrypting it, then threatened to publish the data or tell the victims\' customers unless they paid 1.2 to 5 bitcoin.\n\nMicrosoft sees "likely some overlap" with Andariel (Microsoft\'s Onyx Sleet, formerly PLUTONIUM): the two communicated, shared infrastructure, and H0lyGh0st used tools that only Andariel had. Yet Microsoft also calls them distinct groups with a different tempo, targets and tradecraft, and raises the possibility of members moonlighting for personal gain. A 2023 joint US–South Korean advisory lists H0lyGh0st alongside Maui as ransomware North Korea developed itself.'
      },
      founded: '2021-06',
      sources: [MS22, SI0530, AA23, ONYX, MAL0530, SEKOIA],
      profiles: [
        P('malpedia', 'storm-0530', 'Storm-0530', MAL + 'storm-0530',
          'Malpedia 有獨立的 Storm-0530 頁面，列出別名 DEV-0530 與 H0lyGh0st，並註明可能與 PLUTONIUM（Andariel）有關。頁面未正式掛上惡意程式家族，SiennaPurple、SiennaBlue 僅出現在頁面引用的報告中。ATT&CK 並無這個群組的頁面。',
          'Malpedia has a dedicated Storm-0530 page, listing DEV-0530 and H0lyGh0st as aliases, that notes a possible link to PLUTONIUM (Andariel). No malware families are formally attached, and SiennaPurple and SiennaBlue appear only in the reports the page cites. ATT&CK has no page for the group.'),
        P('other', 'microsoft-storm-0530', 'Storm-0530 (Microsoft Security Insider)', 'https://www.microsoft.com/en-sg/security/security-insider/storm-0530',
          'Microsoft 的威脅行為者簡介：北韓來源，2021 年 6 月起開發並使用勒索軟體，與 Onyx Sleet（Andariel）有通訊往來，且使用僅見於 Onyx Sleet 的工具。',
          'Microsoft\'s threat-actor profile: North Korean origin, developing and using ransomware since June 2021, in contact with Onyx Sleet (Andariel) and using tools made only by Onyx Sleet.')
      ],
      malware: [
        M('SiennaPurple', 'ransomware', { aliases: ['BTLC_C.exe'], malpedia: 'win.sienna_purple' },
          '以 C++ 寫成的第一版 H0lyGh0st 勒索軟體，2021 年 6 月出現，功能較少。',
          'The first, C++ version of the H0lyGh0st ransomware, seen from June 2021 with fewer features.', [MS22, MAL0530]),
        M('SiennaBlue', 'ransomware', { aliases: ['HolyRS.exe', 'HolyLocker.exe', 'BTLC.exe'], malpedia: 'win.sienna_blue' },
          '2021 年 10 月起改用 Go 語言寫成的版本：加密前先竊取檔案，將加密檔的副檔名改為 .h0lyenc，並留下勒索說明。',
          'The Go versions used from October 2021: they steal files before encrypting them, rename encrypted files with a .h0lyenc extension and leave a ransom note.', [MS22, MAL0530])
      ],
      ttps: [
        T('入侵對外開放的網頁應用程式', 'Breaking in through public-facing web applications',
          'Microsoft 懷疑攻擊者利用內容管理系統 dotCMS 的漏洞 CVE-2022-26352 取得入口，但未證實，也未發現零時差漏洞。',
          'Microsoft suspects it gained access through CVE-2022-26352, a flaw in the dotCMS content-management system, but has not confirmed this, and has seen no zero-days.', [MS22]),
        T('加密前先竊取資料（雙重勒索）', 'Stealing data before encrypting it (double extortion)',
          '先完整複製檔案再加密，並寄送資料樣本給受害者作為證明，威脅公開資料或通知其客戶。',
          'Copies files in full before encrypting them and emails victims a sample as proof, threatening to publish the data or tell their customers.', [MS22]),
        T('以排程工作執行加密程式', 'Running the encryptor as a scheduled task',
          'BTLC.exe 版本會建立名為 lockertask 的排程工作，以系統最高權限執行。',
          'The BTLC.exe variant creates a scheduled task called "lockertask" that runs with SYSTEM rights.', [MS22]),
        T('字串混淆與自我刪除', 'String obfuscation and self-deletion',
          '將程式內的字串混淆，執行後刪除自身，增加偵測與分析的難度。',
          'Obfuscates its strings and deletes itself after running, making detection and analysis harder.', [MS22])
      ],
      legal: [
        { kind: 'advisory', title: '#StopRansomware: Ransomware Attacks on Critical Infrastructure Fund DPRK Malicious Cyber Activities (AA23-040A)', date: '2023-02-09', jurisdiction: 'US / ROK',
          sources: [AA23],
          summary: { zh: '美國與南韓情報、執法機關的聯合警示：北韓網路行為者使用 Maui、H0lyGh0st 等自行開發的勒索軟體攻擊醫療等關鍵基礎設施。附錄列出 H0lyGh0st 的檔案雜湊值。警示未點名特定單位。', en: 'A joint advisory by US and South Korean intelligence and law-enforcement agencies: North Korean cyber actors use privately developed ransomware such as Maui and H0lyGh0st against healthcare and other critical infrastructure. An appendix lists H0lyGh0st file hashes. The advisory does not name a unit.' } }
      ],
      incidents: [
        inc('2021-09', '勒索多國中小企業', 'Extortion of small businesses in several countries',
          'Microsoft 指出 H0lyGh0st 自 2021 年 9 月起入侵多國中小企業，加密檔案並要求 1.2 到 5 枚比特幣，常願意將價碼降至原本的三分之一以下。Microsoft 認為受害者多半是碰巧可下手的目標。截至 2022 年 7 月初，攻擊者公開的錢包未收到任何贖金。',
          'Microsoft says H0lyGh0st broke into small and midsize businesses in several countries from September 2021, encrypting files and demanding 1.2 to 5 bitcoin, often willing to drop below a third of the opening price. Microsoft judges the victims were mostly targets of opportunity. As of early July 2022 the attackers\' published wallet showed no ransom received.',
          [MS22], 'reported', { zh: '每件索價 1.2–5 枚比特幣（未見收款）', en: '1.2–5 bitcoin demanded per victim (no payments seen)' })
      ],
      targets: [
        sec('中小企業', 'Small and midsize businesses', [MS22, SI0530]),
        sec('製造業', 'Manufacturing', [MS22]),
        sec('銀行', 'Banks', [MS22]),
        sec('學校', 'Schools', [MS22]),
        sec('活動與會議籌辦業', 'Event and meeting planning', [MS22])
      ],
      intel: [
        I('2022-07-14', 'Microsoft：DEV-0530 與 PLUTONIUM（Andariel）「可能有部分重疊」，雙方有往來通訊、共用基礎設施，自製控制程式的命名也相似。但兩者的作業節奏、目標與手法不同，屬於不同的群組。Microsoft 也不排除是成員私下兼差牟利。',
          'Microsoft: DEV-0530 and PLUTONIUM (Andariel) likely overlap somewhat. They communicated, shared infrastructure and gave their custom controllers similar names, but they differ in tempo, targeting and tradecraft and are distinct groups. Microsoft does not rule out members moonlighting for personal gain.', [MS22]),
        I('2023-02-09', '美國與南韓聯合警示：北韓網路行為者使用自行開發的勒索軟體，例如 Maui 與 H0lyGh0st。警示標題指出勒索所得用於支應北韓的其他惡意網路活動。',
          'Joint US–South Korean advisory: North Korean cyber actors use privately developed ransomware such as Maui and H0lyGh0st. Its title says the ransom proceeds fund other DPRK malicious cyber activity.', [AA23]),
        I('2024-01-25', 'Microsoft 威脅行為者簡介：Storm-0530（舊稱 DEV-0530）與 Onyx Sleet 有連結，雙方有通訊往來，且 Storm-0530 使用僅見於 Onyx Sleet 的工具。',
          'Microsoft threat-actor profile: Storm-0530 (formerly DEV-0530) is connected to Onyx Sleet. The two were in contact, and Storm-0530 used tools made only by Onyx Sleet.', [SI0530]),
        I('2024-07-25', 'Microsoft：Onyx Sleet 與 Storm-0530 有重疊，2021 年底與 2022 年的勒索軟體活動中，兩群在同一套基礎設施上運作。',
          'Microsoft: Onyx Sleet and Storm-0530 overlap. During the ransomware activity of late 2021 and 2022 both groups operated from the same infrastructure.', [ONYX]),
        I('2026-09-07', 'Sekoia 與 Kudelski Security 直接將 H0lyGh0st 與 Maui 並列為 Andariel 自製、用於牟利的勒索軟體，未另外區分 Storm-0530。',
          'Sekoia and Kudelski Security simply list H0lyGh0st with Maui as custom ransomware Andariel uses for profit, without treating Storm-0530 as a separate group.', [SEKOIA])
      ],
      timeline: [
        TL('2021-06', '開始開發並使用勒索軟體（C++ 版 SiennaPurple）。', 'Begins developing and using ransomware (the C++ SiennaPurple).', [MS22], 'reported'),
        TL('2021-09', '最早觀察到入侵中小企業。', 'Earliest observed break-ins at small businesses.', [MS22], 'reported'),
        TL('2021-10', '改用 Go 語言寫成的 SiennaBlue 系列。', 'Switches to the Go-based SiennaBlue variants.', [MS22], 'reported'),
        TL('2022-07-14', 'Microsoft 以 DEV-0530 之名公開這個群組。', 'Microsoft goes public on the group as DEV-0530.', [MS22], 'reported'),
        TL('2023-02-09', '美韓聯合警示將 H0lyGh0st 列為北韓自行開發的勒索軟體。', 'A joint US–South Korean advisory lists H0lyGh0st as ransomware North Korea developed itself.', [AA23], 'confirmed')
      ],
      related: ['andariel', 'office-970']
    },

    // =====================================================================
    // UNC2970（Mandiant／Google；Operation Dream Job）
    // =====================================================================
    'unc2970': {
      names: { zh: 'UNC2970', en: 'UNC2970' },
      aliases: ['UNC4034', 'Operation Dream Job (overlapping reporting)'],
      category: 'apt',
      descriptions: {
        zh: '現屬 Google 威脅情報小組的 Mandiant 自 2021 年起追蹤的北韓網路間諜群集，專門冒充企業招募人員，用量身打造的假職缺誘騙目標。手法是先在 LinkedIn 以精心經營的假帳號接觸對象，再將對話移至 WhatsApp，寄出偽裝成職缺說明的惡意檔案。2022 年的目標是歐美媒體與科技公司，Mandiant 懷疑其中特別針對資安研究人員。2024 年則轉向美國等地能源與航太業的資深員工。這些活動與外界所稱的「夢幻工作」（Operation Dream Job）多處重疊，Mandiant 原本另立的 UNC4034 也已併入 UNC2970。\n\nMandiant 2023 年以高度信心懷疑 UNC2970 即為 TEMP.Hermit（UNC577），2024 年則改稱兩者的活動「重疊」，至今仍以獨立代號追蹤。CrowdStrike 2026 年將 Labyrinth Chollima 拆成三群後，留下的核心群從事的也是同類以求職為餌、鎖定國防航太的間諜行動。',
        en: 'A North Korean cyber-espionage cluster tracked since 2021 by Mandiant, now part of Google Threat Intelligence Group. It poses as corporate recruiters and lures targets with tailor-made fake job offers. It makes contact through carefully built fake LinkedIn profiles, moves the conversation to WhatsApp and sends malicious files disguised as job descriptions. In 2022 it went after Western media and technology companies, and Mandiant suspects it singled out security researchers. In 2024 it turned to senior staff in the energy and aerospace sectors in the US and elsewhere. The activity overlaps in many ways with what others call "Operation Dream Job", and Mandiant has folded its separate UNC4034 cluster into UNC2970.\n\nIn 2023 Mandiant said it suspects with high confidence that UNC2970 is TEMP.Hermit (UNC577). In 2024 it spoke only of their activities overlapping, and it still tracks UNC2970 under its own name. When CrowdStrike split Labyrinth Chollima into three groups in 2026, the core group that remained runs the same type of job-themed espionage against defence and aerospace.'
      },
      sources: [U1, U2, U24, GT26, MALU, CS26],
      profiles: [
        P('malpedia', 'unc2970', 'UNC2970', MAL + 'unc2970',
          'Malpedia 有獨立的 UNC2970 頁面：以假招募訊息釣魚、使用 PLANKWALK 後門、以被入侵的 WordPress 網站當指揮伺服器，並用 BYOVD 手法規避偵測。頁面掛有 BURNBOOK 與 MISTPEN 兩個家族，未列別名。ATT&CK 並無 UNC2970 的獨立頁面。',
          'Malpedia has a dedicated UNC2970 page describing recruitment-themed phishing, the PLANKWALK backdoor, hacked WordPress sites as command servers and BYOVD to evade detection. It attaches BURNBOOK and MISTPEN and lists no aliases. ATT&CK has no separate UNC2970 page.')
      ],
      malware: [
        M('PLANKWALK', 'backdoor', {},
          'C++ 後門，經 HTTP 通訊，以多層 DLL 側載啟動，是 2022 年 UNC2970 在受害網路站穩腳步的主要工具。',
          'A C++ backdoor that talks over HTTP and starts through several layers of DLL side-loading. It was UNC2970\'s main foothold tool in 2022.', [U1, MALU]),
        M('TOUCHMOVE', 'loader', {},
          '解密磁碟上的設定檔與酬載後執行的載入器。', 'A loader that decrypts an on-disk configuration file and payload, then runs the payload.', [U1]),
        M('SIDESHOW', 'backdoor', {},
          'C/C++ 後門，以 HTTP POST 與指揮伺服器通訊。', 'A C/C++ backdoor that talks to its server with HTTP POST requests.', [U1]),
        M('TOUCHSHIFT', 'loader', {},
          '偽裝成 mscoree.dll 或 netplwix.dll 的投放程式。', 'A dropper disguised as mscoree.dll or netplwix.dll.', [U1]),
        M('CLOUDBURST', 'downloader', {},
          '以 C 語言寫成、經 HTTP 通訊的下載器。', 'A downloader written in C that communicates over HTTP.', [U1]),
        M('LIGHTSHIFT', 'loader', {},
          '僅在記憶體中執行的投放程式，負責載入 LIGHTSHOW。', 'An in-memory-only dropper that loads LIGHTSHOW.', [U2]),
        M('LIGHTSHOW', 'tool', {},
          '核心記憶體竄改工具：放入有漏洞的合法驅動程式取得核心讀寫權限，再修改端點防護軟體（EDR）依賴的系統程序。僅在預定的目標電腦上完整執行。',
          'A kernel-tampering utility: it drops a vulnerable but legitimate driver to gain kernel read/write access, then patches routines that endpoint security (EDR) relies on. It only runs fully on the one intended computer.', [U2]),
        M('BURNBOOK', 'loader', { malpedia: 'win.burnbook' },
          '被竄改的 SumatraPDF 元件（libmupdf.dll）：解密並顯示假職缺 PDF，同時放出後門。',
          'A tampered SumatraPDF component (libmupdf.dll) that decrypts and shows the fake job PDF while dropping the backdoor.', [U24, MALU]),
        M('TEARPAGE', 'loader', {},
          '由合法程式經 DLL 搜尋順序劫持載入、在記憶體中執行 MISTPEN 的載入器。',
          'A loader picked up by a legitimate program through DLL search-order hijacking, which runs MISTPEN in memory.', [U24]),
        M('MISTPEN', 'backdoor', { malpedia: 'win.mistpen' },
          '改寫自開源 Notepad++ 外掛的後門，可下載並執行程式。新版透過 Microsoft Graph 服務收發指令，舊版則用被入侵的小企業 WordPress 網站。',
          'A backdoor built from an open-source Notepad++ plugin that downloads and runs programs. Newer versions take commands via Microsoft Graph, older ones via hacked small-business WordPress sites.', [U24, MALU])
      ],
      ttps: [
        T('在 LinkedIn 冒充招募人員，再轉至 WhatsApp', 'Posing as recruiters on LinkedIn, then moving to WhatsApp',
          '以精心經營的假帳號接觸目標，再改用 WhatsApp 傳送惡意檔案。', 'Approaches targets through well-built fake profiles, then switches to WhatsApp to send malicious files.', [U1, U24]),
        T('以假職缺文件誘使執行', 'Fake job documents that infect when opened',
          '2024 年寄出加密的職缺 PDF 與被竄改的 SumatraPDF 閱讀器。職缺內容改寫自真實職缺，並依目標的資歷調整。Mandiant 強調這並非 SumatraPDF 本身遭入侵或有漏洞。',
          'In 2024 it sent an encrypted job PDF with a tampered SumatraPDF reader. The job text was adapted from real postings to fit each target. Mandiant stresses that SumatraPDF itself was neither compromised nor vulnerable.', [U24]),
        T('DLL 側載與搜尋順序劫持', 'DLL side-loading and search-order hijacking',
          'PLANKWALK 以多層 DLL 側載啟動，2024 年的 TEARPAGE 則由合法的系統程式誤載。', 'PLANKWALK starts through several layers of DLL side-loading, while in 2024 TEARPAGE was loaded by a legitimate system program.', [U1, U24]),
        T('自帶有漏洞的驅動程式（BYOVD）', 'Bring your own vulnerable driver (BYOVD)',
          '放入 Dell DBUtil 2.3 等有漏洞的合法驅動程式取得核心權限，癱瘓資安軟體。Mandiant 另發現 UNC2970 握有一個當時未知有漏洞的驅動程式，其後編號為 CVE-2022-42455。',
          'Drops vulnerable but legitimate drivers such as Dell DBUtil 2.3 to gain kernel access and blind security software. Mandiant also found it held a driver not then known to be vulnerable, later assigned CVE-2022-42455.', [U2]),
        T('以排程工作維持執行', 'Scheduled task for persistence',
          '建立名為「Sumatra Launcher」的排程工作，每天使用者登入時執行後門。', 'Creates a scheduled task named "Sumatra Launcher" that runs the backdoor at user log-on each day.', [U24]),
        T('以雲端服務與被入侵網站當指揮通道', 'Cloud services and hacked websites as command channels',
          'MISTPEN 新版透過 Microsoft Graph 服務收發指令，舊版則用被入侵的 WordPress 網站。', 'Newer MISTPEN versions use Microsoft Graph for commands, while older ones used hacked WordPress sites.', [U24, MALU]),
        T('用生成式 AI 蒐集目標資訊', 'Using generative AI to research targets',
          '用 Gemini 彙整公開資訊、描繪高價值目標，查詢大型資安與國防公司、特定技術職位與薪資，以打造逼真的招募人設。',
          'Used Gemini to pull together open-source information and profile high-value targets, looking up major security and defence companies, specific technical roles and salaries to build convincing recruiter personas.', [GT26])
      ],
      incidents: [
        inc('2022-06', '以假職缺釣魚鎖定美國科技公司', 'Fake-job phishing against a US technology company',
          'Mandiant 在 2022 年 6 月偵測並處理 UNC2970 對一家美國科技公司的釣魚攻擊，首次看到 TOUCHMOVE、SIDESHOW、TOUCHSHIFT 三個新家族。同一波行動也鎖定歐美媒體，Mandiant 懷疑攻擊者特別針對資安研究人員。',
          'In June 2022 Mandiant detected and responded to UNC2970 phishing against a US technology company and saw three new families, TOUCHMOVE, SIDESHOW and TOUCHSHIFT, for the first time. The same campaign also targeted US and European media, and Mandiant suspects it singled out security researchers.',
          [U1], 'reported'),
        inc('2024-06', '以植入木馬的 PDF 閱讀器鎖定能源與航太業', 'Trojanised PDF reader sent to energy and aerospace staff',
          '2024 年 6 月，Mandiant 處理一起入侵：UNC2970 經 WhatsApp 寄出加密的壓縮檔，內含冒用職缺說明的 PDF 與被竄改的 SumatraPDF 閱讀器，打開後植入 MISTPEN 後門。Mandiant 其後又找到冒充能源公司與航太單位的誘餌，其中一份職缺說明與核能業的真實職缺相符。',
          'In June 2024 Mandiant responded to an intrusion in which UNC2970 sent, via WhatsApp, an encrypted archive holding a fake job-description PDF and a tampered SumatraPDF reader that installed the MISTPEN backdoor. Mandiant later found further lures posing as an energy company and an aerospace organisation, one of them matching a real nuclear-energy job description.',
          [U24], 'reported')
      ],
      targets: [
        sec('媒體', 'Media', [U1]),
        sec('科技業', 'Technology', [U1]),
        sec('資安研究人員', 'Security researchers', [U1]),
        sec('能源業（含核能）', 'Energy (including nuclear)', [U24]),
        sec('航太業', 'Aerospace', [U24]),
        sec('國防業', 'Defence', [U1, GT26]),
        reg('美國', 'United States', [U1, U24]),
        reg('英國', 'United Kingdom', [U24]),
        reg('荷蘭', 'Netherlands', [U24]),
        reg('賽普勒斯', 'Cyprus', [U24]),
        reg('瑞典', 'Sweden', [U24]),
        reg('德國', 'Germany', [U24]),
        reg('新加坡', 'Singapore', [U24]),
        reg('香港', 'Hong Kong', [U24]),
        reg('澳洲', 'Australia', [U24])
      ],
      intel: [
        I('2023-03-09', 'Mandiant：自 2022 年 6 月起追蹤一波鎖定西方媒體與科技公司的行動，並以高度信心懷疑 UNC2970 即為 UNC577（TEMP.Hermit）。這些活動與 Google TAG、Proofpoint、ClearSky 報告的「夢幻工作」多處重疊。原本另立的 UNC4034 已併入 UNC2970。',
          'Mandiant: since June 2022 it has tracked a campaign against Western media and technology companies, and it suspects with high confidence that UNC2970 is UNC577 (TEMP.Hermit). The activity overlaps in many ways with "Operation Dream Job" as reported by Google TAG, Proofpoint and ClearSky. The separate UNC4034 cluster has been merged into UNC2970.', [U1]),
        I('2023-03-09', 'Mandiant：UNC2970 以 LIGHTSHIFT／LIGHTSHOW 放入有漏洞的合法驅動程式，修改核心程序以規避端點偵測，顯示北韓的規避能力提升。',
          'Mandiant: UNC2970 used LIGHTSHIFT and LIGHTSHOW to load a vulnerable legitimate driver and patch kernel routines to slip past endpoint detection, a step up in North Korean evasion.', [U2]),
        I('2024-09-18', 'Mandiant：UNC2970 是自 2021 年追蹤、疑似與北韓有關的網路間諜群組，活動與 TEMP.Hermit 重疊。2024 年 UNC2970 冒充招募人員，以植入木馬的 SumatraPDF 鎖定美國等地能源與航太業的資深與管理職員工。',
          'Mandiant: UNC2970 is a cyber-espionage group tracked since 2021 and suspected of a North Korea nexus, whose activity overlaps with TEMP.Hermit. In 2024 it posed as recruiters and used a trojanised SumatraPDF against senior and managerial staff in energy and aerospace in the US and elsewhere.', [U24]),
        I('2026-01-29', 'CrowdStrike 將 Labyrinth Chollima 拆成三群。留下的核心群專做間諜，鎖定製造業與國防，特別是歐洲航太國防，手法是以 WhatsApp 寄送植入木馬的壓縮檔、以求職為題做社交工程。這與 Mandiant 描述的 UNC2970 屬同一類行動，但 CrowdStrike 並未使用 UNC2970 這個名稱。',
          'CrowdStrike split Labyrinth Chollima into three groups. The remaining core group does espionage against manufacturing and defence, especially European aerospace and defence, using trojanised archives sent over WhatsApp and job-themed social engineering. That is the same type of activity Mandiant describes for UNC2970, although CrowdStrike does not use that name.', [CS26]),
        I('2026-02-13', 'Google：UNC2970 一貫鎖定國防目標並冒充企業招募人員，曾用 Gemini 彙整公開資訊、描繪高價值目標。Google 已停用相關資產。',
          'Google: UNC2970 consistently targets defence and impersonates corporate recruiters, and used Gemini to pull together open-source information and profile high-value targets. Google has disabled the assets involved.', [GT26])
      ],
      timeline: [
        TL('2021', 'Mandiant 開始追蹤 UNC2970。', 'Mandiant begins tracking UNC2970.', [U24], 'reported'),
        TL('2022-06', '以假職缺釣魚鎖定一家美國科技公司與歐美媒體。', 'Fake-job phishing against a US technology company and Western media.', [U1], 'reported'),
        TL('2023-03-09', 'Mandiant 公開 UNC2970，並懷疑這個群集即為 TEMP.Hermit。', 'Mandiant goes public on UNC2970 and says it is suspected to be TEMP.Hermit.', [U1, U2], 'reported'),
        TL('2024-06', '以植入木馬的 PDF 閱讀器鎖定能源與航太業員工。', 'Uses a trojanised PDF reader against energy and aerospace staff.', [U24], 'reported'),
        TL('2026-02-13', 'Google 公布 UNC2970 濫用 Gemini 研究目標，並停用其資產。', 'Google discloses UNC2970\'s use of Gemini to research targets and disables its assets.', [GT26], 'reported')
      ],
      related: ['temp-hermit', 'lazarus', 'rc-110']
    },

    // =====================================================================
    // UNC3782（Mandiant；大規模加密貨幣釣魚）
    // =====================================================================
    'unc3782': {
      names: { zh: 'UNC3782', en: 'UNC3782' },
      category: 'apt',
      descriptions: {
        zh: 'Mandiant 追蹤的北韓駭客群集，專門以大規模網路釣魚鎖定加密貨幣產業與使用者。Mandiant 指出 UNC3782 在 2023 年對 TRON 區塊鏈的使用者發動釣魚，一天之內轉走價值逾 1.37 億美元的資產。2024 年又將 Solana 區塊鏈的使用者導向「錢包清空器」網頁，使用者一旦在錢包中按下核准，錢包內的資產隨即被轉走。但這一波 Mandiant 未見資金入帳。\n\nMandiant 2023 年的北韓網路組織評估將 UNC3782 歸為「混合行動」群集。其人員與工具似乎來自多個既有群組，臨時承接竊取加密貨幣等任務，組成與支援 325 局任務的 UNC2226 類似。公開來源未指出其上級單位。',
        en: 'A North Korean hacking cluster tracked by Mandiant that runs large-scale phishing against the cryptocurrency industry and its users. Mandiant says that in 2023 it phished users of the TRON blockchain and moved out more than US$137 million in assets in a single day. In 2024 it steered Solana users to "drainer" pages, which empty a wallet once the user approves a transaction, although Mandiant saw no funds reach its wallets that time.\n\nMandiant\'s 2023 assessment of the North Korean cyber structure classes it as a "hybrid" cluster. Its people and tools appear to come from several existing groups and take on ad hoc tasks such as crypto theft, much like UNC2226, which supports the Bureau 325 mission. Public sources do not say which unit it belongs to.'
      },
      sources: [MT25, STRUCT],
      malware: [
        M('Crypto-drainer pages (Solana)', 'stealer', {},
          '誘使使用者在錢包中核准惡意智慧合約、隨即轉走錢包內資產的網頁。2024 年的頁面至 2024 年 3 月已下線。',
          'Web pages that trick users into approving a malicious smart contract in their wallet, which then moves the wallet\'s contents out. The 2024 page was offline by March 2024.', [MT25])
      ],
      ttps: [
        T('大規模網路釣魚', 'Large-scale phishing',
          '對加密貨幣產業與使用者大量發送釣魚訊息。', 'Sends phishing in bulk to the cryptocurrency industry and its users.', [MT25]),
        T('誘使核准惡意智慧合約（錢包清空）', 'Luring users into approving malicious smart contracts (wallet draining)',
          '將受害者導向假網頁，一旦在錢包中按下核准，資產隨即被轉至攻擊者控制的錢包。', 'Steers victims to fake pages. Once they approve the transaction in their wallet, the assets move to a wallet the attackers control.', [MT25])
      ],
      incidents: [
        inc('2023', '一天內從 TRON 使用者轉走逾 1.37 億美元', 'Over US$137 million taken from TRON users in one day',
          'Mandiant 指出 UNC3782 在 2023 年對 TRON 區塊鏈的使用者發動釣魚，一天之內轉走價值逾 1.37 億美元的資產。報告未點名受害者。',
          'Mandiant says that in 2023 UNC3782 phished users of the TRON blockchain and moved out more than US$137 million in assets in a single day. The report names no victims.',
          [MT25], 'reported', { zh: '逾 1.37 億美元（一天內）', en: 'over US$137 million (in one day)' }),
        inc('2024', '鎖定 Solana 使用者的錢包清空器行動', 'Wallet-drainer campaign against Solana users',
          '2024 年 UNC3782 將 Solana 使用者導向含有錢包清空器的網頁。Mandiant 未在其控制的 Solana 錢包發現入帳，相關網頁至 2024 年 3 月已下線。',
          'In 2024 UNC3782 steered Solana users to pages carrying a wallet drainer. Mandiant saw no funds arrive in its Solana wallets, and the page was offline by March 2024.',
          [MT25], 'reported')
      ],
      targets: [
        sec('加密貨幣產業', 'Cryptocurrency industry', [MT25]),
        sec('TRON 與 Solana 區塊鏈使用者', 'TRON and Solana blockchain users', [MT25])
      ],
      intel: [
        I('2023-10-10', 'Mandiant：北韓部分行動混用多個群組的工具與手法，可能是多個群組臨時支援彼此。支援 325 局任務的 UNC2226 是一例。UNC3782 的組成類似，主要竊取加密貨幣，也承接其他臨時任務。',
          'Mandiant: some North Korean operations mix tools and tactics from several groups, suggesting groups fluidly take on ad hoc tasks for one another. UNC2226, which supports the Bureau 325 mission, is one example. UNC3782 has a similar make-up, focused on crypto theft among other ad hoc tasks.', [STRUCT]),
        I('2025-04-24', 'Mandiant M-Trends 2025：北韓相關行為者 2023、2024 年將錢包清空行動從以太坊擴大至 TRON 與 Solana。UNC3782 常發動以加密貨幣產業為對象的大規模釣魚。',
          'Mandiant M-Trends 2025: North Korea-nexus actors expanded wallet-draining from Ethereum to TRON in 2023 and Solana in 2024. UNC3782 commonly runs large-scale phishing aimed at the cryptocurrency industry.', [MT25])
      ],
      timeline: [
        TL('2023', '對 TRON 使用者發動釣魚，一天內轉走逾 1.37 億美元。', 'Phishes TRON users and moves out more than US$137 million in a single day.', [MT25], 'reported'),
        TL('2023-10-10', 'Mandiant 的北韓組織評估將 UNC3782 列為「混合行動」群集。', 'Mandiant\'s assessment of the North Korean cyber structure lists it as a "hybrid" cluster.', [STRUCT], 'reported'),
        TL('2024', '轉向鎖定 Solana 使用者的錢包清空器行動，網頁至 2024 年 3 月已下線。', 'Turns to a wallet-drainer campaign against Solana users. The page was offline by March 2024.', [MT25], 'reported')
      ],
      related: ['bureau-325']
    },

    // =====================================================================
    // Coral Sleet（Microsoft；舊稱 Storm-1877）
    // =====================================================================
    'coral-sleet': {
      names: { zh: 'Coral Sleet（舊稱 Storm-1877）', en: 'Coral Sleet (formerly Storm-1877)' },
      short: { zh: 'Coral Sleet', en: 'Coral Sleet' },
      aliases: ['Storm-1877'],
      category: 'mixed',
      descriptions: {
        zh: 'Microsoft 追蹤的北韓行為者，原以暫時代號 Storm-1877 追蹤，後來正式命名為 Coral Sleet，Microsoft 2026 年的報告已使用此名。Microsoft 指出 Coral Sleet 自 2023 年底起以惡意 npm 套件（JavaScript 程式庫）鎖定軟體開發者、植入 JavaScript 惡意程式，也以求職、面試為題做社交工程。2025 年 Microsoft 將 Coral Sleet 與 Moonstone Sleet 並列為「以類似技術與工具從事詐騙求職」的北韓群集，與 IT 工作者活動 Jasper Sleet 分開追蹤。2026 年 4 月起又建立流程，將私人 GitHub 程式庫植入木馬。Microsoft 評估這套能力很可能是借助 AI 開發平台打造。\n\n這些手法與其他廠商稱為 Contagious Interview 的行動非常相似。在那類行動中，假招募人員會要求應徵者執行夾帶惡意 npm 套件的程式測驗。但 Microsoft 並未表示兩者為同一批人。Malpedia 則將 Storm-1877 與 Famous Chollima、Wagemole 等 IT 工作者名稱列於同一頁。公開來源未指明 Coral Sleet 的上級單位。',
        en: 'A North Korean actor tracked by Microsoft, first under the temporary code Storm-1877 and later given the full name Coral Sleet, which Microsoft\'s 2026 reporting uses. Microsoft says that since late 2023 it has used malicious npm packages (JavaScript libraries) to plant JavaScript malware on software developers, and that it uses job- and interview-themed social engineering. In 2025 Microsoft listed it with Moonstone Sleet as North Korean clusters that "pursue fraudulent employment" with similar techniques and tools, tracked separately from the IT-worker activity it calls Jasper Sleet. Since April 2026 it has run a workflow for trojanising private GitHub repositories, a capability Microsoft judges was very likely built with an AI development platform.\n\nThese methods closely resemble the campaign other vendors call Contagious Interview, in which fake recruiters have candidates run coding tests laced with malicious npm packages. But Microsoft has not said they are the same operators. Malpedia, for its part, files Storm-1877 on one page with IT-worker names such as Famous Chollima and Wagemole. Public sources do not name its parent.'
      },
      sources: [MOON, JASPER, AI26, NAMING, MALW],
      profiles: [
        P('other', 'microsoft-naming', 'Microsoft threat actor naming table', 'https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming',
          'Microsoft 的命名對照表將 Coral Sleet 列為北韓行為者，其他名稱欄僅有 Storm-1877。ATT&CK 並無 Coral Sleet 的頁面。',
          'Microsoft\'s naming table lists Coral Sleet as a North Korean actor, with Storm-1877 as its only other name. ATT&CK has no Coral Sleet page.'),
        P('malpedia', 'wagemole', 'WageMole', MAL + 'wagemole',
          'Malpedia 並無 Coral Sleet 頁面，而是將 Storm-1877 列為 WageMole 頁面的別名之一，與 Famous Chollima、UNC5267 等 IT 工作者名稱並列。這是 Malpedia 的歸檔方式，Microsoft 本身則將 Coral Sleet 與 IT 工作者活動 Jasper Sleet 分開。',
          'Malpedia has no Coral Sleet page. It lists Storm-1877 among the synonyms on its WageMole page, next to IT-worker names such as Famous Chollima and UNC5267. That is Malpedia\'s filing choice, and Microsoft itself keeps Coral Sleet apart from the IT-worker activity Jasper Sleet.')
      ],
      malware: [
        M('Malicious npm packages', 'other', {},
          '2023 年底起散布、專門鎖定軟體開發者的惡意 npm 套件，會植入 JavaScript 惡意程式。',
          'Malicious npm packages aimed at software developers from late 2023 that plant JavaScript malware.', [MOON]),
        M('Trojanised private GitHub repositories', 'other', {},
          '2026 年 4 月起，將私人 GitHub 程式庫植入木馬，接上既有的惡意程式攻擊鏈。',
          'From April 2026, private GitHub repositories trojanised and wired into its existing malware chain.', [AI26])
      ],
      ttps: [
        T('惡意 npm 套件', 'Malicious npm packages',
          '將惡意程式藏在 npm 套件中，鎖定軟體開發者。Microsoft 指出 Moonstone Sleet 也使用這個少見的手法，可能反映不同北韓群組之間分享專長。',
          'Hides malware in npm packages aimed at software developers. Microsoft notes that Moonstone Sleet uses the same uncommon tactic, which may reflect expertise shared between distinct North Korean groups.', [MOON]),
        T('以求職、面試為題的社交工程', 'Job- and interview-themed social engineering',
          'Microsoft 將 Coral Sleet 與 Sapphire Sleet、Jade Sleet 並列為以求職、面試為餌鎖定使用者與組織的北韓行為者。',
          'Microsoft groups it with Sapphire Sleet and Jade Sleet as North Korean actors that use job and interview lures against users and organisations.', [AI26, JASPER]),
        T('植入木馬的私人程式庫', 'Trojanised private code repositories',
          '2026 年 4 月起將私人 GitHub 程式庫植入木馬，作為攻擊鏈的一環。', 'Since April 2026 it trojanises private GitHub repositories as part of its attack chain.', [AI26]),
        T('以 AI 開發平台打造工具', 'Building tools with AI development platforms',
          'Microsoft 評估 Coral Sleet 已在整個行動中運用 AI，很可能使用 Cursor 等 AI 輔助開發平台產生、除錯與重構程式碼。',
          'Microsoft assesses it has put AI to work across its whole operation and very likely uses AI-assisted development platforms such as Cursor to write, debug and refactor code.', [AI26])
      ],
      incidents: [
        inc('2023', '以惡意 npm 套件鎖定軟體開發者', 'Malicious npm packages aimed at software developers',
          'Microsoft 指出，Storm-1877 自 2023 年底起以惡意 npm 套件鎖定軟體開發者，植入 JavaScript 惡意程式。Microsoft 未公布受害者。',
          'Microsoft says that since late 2023 Storm-1877 has used malicious npm packages to plant JavaScript malware on software developers. Microsoft has not named victims.',
          [MOON], 'reported'),
        inc('2026-04', '私人 GitHub 程式庫遭植入木馬', 'Trojanising private GitHub repositories',
          'Microsoft 表示 Coral Sleet 自 2026 年 4 月起建立一套流程，將私人 GitHub 程式庫植入木馬並接上既有的惡意程式攻擊鏈。Microsoft 從規模與建置速度判斷，這套流程很可能是借助 AI 開發平台完成。',
          'Microsoft says that since April 2026 Coral Sleet has run a workflow that trojanises private GitHub repositories and plugs them into its existing malware chain. Judging by its scale and speed, Microsoft says it was very likely built with an AI development platform.',
          [AI26], 'reported')
      ],
      targets: [
        sec('軟體開發者', 'Software developers', [MOON]),
        sec('招募遠端人員的企業', 'Companies hiring remote staff', [JASPER])
      ],
      intel: [
        I('2024-05-28', 'Microsoft：Storm-1877 自 2023 年底起以惡意 npm 套件鎖定軟體開發者。Moonstone Sleet 也使用這個少見手法，Microsoft 認為這可能代表「多個不同的北韓群組」之間分享專長與手法。',
          'Microsoft: since late 2023 Storm-1877 has used malicious npm packages against software developers. Moonstone Sleet uses the same uncommon tactic, which Microsoft thinks may point to expertise and tradecraft shared across "multiple distinct North Korean groups".', [MOON]),
        I('2025-06-30', 'Microsoft：除 IT 工作者活動 Jasper Sleet 外，另追蹤以類似技術與工具從事詐騙求職的其他北韓群集，包括 Storm-1877 與 Moonstone Sleet。',
          'Microsoft: besides the IT-worker activity Jasper Sleet, it tracks other North Korean clusters that pursue fraudulent employment with similar techniques and tools, including Storm-1877 and Moonstone Sleet.', [JASPER]),
        I('2026-10-29', 'Microsoft：Coral Sleet 與 Jade Sleet、Jasper Sleet 已在整個行動中運用 AI，達到 Microsoft 分級的最高階段。Coral Sleet 以求職、面試為題鎖定使用者與組織，2026 年 4 月起將私人 GitHub 程式庫植入木馬。',
          'Microsoft: Coral Sleet, like Jade Sleet and Jasper Sleet, has put AI to work across its whole operation, the highest stage in Microsoft\'s scale. It uses job and interview themes against users and organisations, and since April 2026 has trojanised private GitHub repositories.', [AI26]),
        I('2026-11-18', 'Microsoft 的命名對照表將 Coral Sleet 列為北韓行為者，其他名稱為 Storm-1877。',
          'Microsoft\'s naming table lists Coral Sleet as a North Korean actor, with Storm-1877 as its other name.', [NAMING]),
        I(null, 'Malpedia 將 Storm-1877 與 Famous Chollima、UNC5267、Wagemole 等名稱列於同一頁，Microsoft 則將 Coral Sleet 與 Jasper Sleet 分開。其 npm 手法也與 Contagious Interview 相似，但尚無廠商公開表示兩者為同一批人。',
          'Malpedia files Storm-1877 on one page with Famous Chollima, UNC5267, Wagemole and other names, whereas Microsoft keeps it apart from Jasper Sleet. Its npm tactics also resemble Contagious Interview, but no vendor has publicly said they are the same operators.', [MALW, JASPER])
      ],
      timeline: [
        TL('2023', '最晚自 2023 年底起以惡意 npm 套件鎖定軟體開發者。', 'From late 2023 at the latest, targets software developers with malicious npm packages.', [MOON], 'reported'),
        TL('2024-05-28', 'Microsoft 在 Moonstone Sleet 報告中提到 Storm-1877 的 npm 行動。', 'Microsoft mentions Storm-1877\'s npm campaign in its Moonstone Sleet report.', [MOON], 'reported'),
        TL('2025-06-30', 'Microsoft 將 Storm-1877 列為與 Jasper Sleet 不同、從事詐騙求職的北韓群集。', 'Microsoft lists it as a North Korean cluster pursuing fraudulent employment, separate from Jasper Sleet.', [JASPER], 'reported'),
        TL('2026-04', '開始將私人 GitHub 程式庫植入木馬。', 'Begins trojanising private GitHub repositories.', [AI26], 'reported'),
        TL('2026-10-29', 'Microsoft 以 Coral Sleet 之名公布這個群集運用 AI 的情形。', 'Microsoft reports on its use of AI under the name Coral Sleet.', [AI26, NAMING], 'reported')
      ],
      related: ['contagious-interview', 'wagemole', 'moonstone-sleet', 'it-worker-unit-mid']
    }
  });

  /* ======================= 補丁：既有單位的別名對照與反向關聯 ======================= */

  // H0lyGh0st ↔ Andariel
  DPRK.addPatch('andariel', {
    related: ['holyghost'],
    intel: [
      I('2022-07-14', 'Microsoft：自稱 H0lyGh0st 的勒索集團 DEV-0530（後稱 Storm-0530）與 PLUTONIUM（Andariel）可能有部分重疊，但 Microsoft 認為兩者為不同群組，詳見 H0lyGh0st。',
        'Microsoft: the ransomware group DEV-0530 (later Storm-0530), which calls itself H0lyGh0st, likely overlaps somewhat with PLUTONIUM (Andariel), but Microsoft considers them distinct groups. See H0lyGh0st.', [MS22])
    ],
    sources: [MS22]
  });

  // UNC2970 ↔ TEMP.Hermit；CrowdStrike 2026 拆分
  DPRK.addPatch('temp-hermit', {
    related: ['unc2970'],
    intel: [
      I('2023-03-09', 'Mandiant 以高度信心懷疑，以假職缺鎖定媒體、科技業與資安研究人員的 UNC2970 即為 TEMP.Hermit（UNC577），但仍以獨立代號追蹤。',
        'Mandiant suspects with high confidence that UNC2970, which sends fake job offers to media, technology and security researchers, is TEMP.Hermit (UNC577), yet still tracks it under its own name.', [U1]),
      I('2026-01-29', 'CrowdStrike 從 Labyrinth Chollima 拆出承襲 AppleJeus 的 Golden Chollima，以及 Pressure Chollima（即 TraderTraitor）。留下的核心群專做間諜，鎖定製造業、國防與航太，以求職為題的社交工程與經 WhatsApp 寄送的木馬壓縮檔入侵。',
        'CrowdStrike splits Golden Chollima, heir to AppleJeus, and Pressure Chollima (i.e. TraderTraitor) off from Labyrinth Chollima. The remaining core group does espionage against manufacturing, defence and aerospace, gaining access through job-themed social engineering and trojanised archives sent over WhatsApp.', [CS26])
    ],
    sources: [U1, CS26]
  });

  DPRK.addPatch('lazarus', {
    intel: [
      I('2026-01-29', 'CrowdStrike 重新檢視歷史資料後認為，Labyrinth Chollima 自 2018 年起已分成三個不同單位：專做間諜的核心群、Pressure Chollima（即 TraderTraitor），以及承襲 AppleJeus 的 Golden Chollima。三者共用工具與基礎設施，顯示彼此密切協調。',
        'After re-examining historical data, CrowdStrike concludes that since 2018 Labyrinth Chollima has split into three distinct units: an espionage core, Pressure Chollima (i.e. TraderTraitor) and Golden Chollima, heir to AppleJeus. They share tools and infrastructure, which points to close coordination.', [CS26])
    ],
    sources: [CS26]
  });

  // Golden Chollima → Citrine Sleet（AppleJeus）
  DPRK.addPatch('citrine-sleet', {
    aliases: ['Golden Chollima', 'Storm-0139', 'Storm-1222'],
    intel: [
      I('2026-01-29', 'Golden Chollima 是 CrowdStrike 從 Labyrinth Chollima 拆出的一群，惡意程式源自 2018 年的 Jeus 與其 macOS 版 AppleJeus。目標是美國、加拿大、南韓、印度與西歐的加密貨幣與金融科技業者，以較小金額、較穩定的節奏竊取。Golden Chollima 也曾使用 Chromium 零時差漏洞，並與核心 Labyrinth Chollima 共用 FudModule。ATT&CK 將 AppleJeus 群組對應至 Citrine Sleet，因此 Golden Chollima 對應的即為 Citrine Sleet。',
        'Golden Chollima, which CrowdStrike splits off from Labyrinth Chollima, uses malware descended from the 2018 Jeus and its macOS version AppleJeus. It targets crypto and fintech firms in the US, Canada, South Korea, India and Western Europe with smaller thefts at a steadier tempo. It has also used Chromium zero-days and shares FudModule with the core Labyrinth Chollima. ATT&CK maps the AppleJeus group to Citrine Sleet, so Golden Chollima corresponds to Citrine Sleet.', [CS26, 'other-mitre-g1049']),
      I('2026-11-18', 'Microsoft 的命名對照表將 Storm-0139、Storm-1222 列為 Citrine Sleet 的其他名稱。',
        'Microsoft\'s naming table lists Storm-0139 and Storm-1222 among Citrine Sleet\'s other names.', [NAMING])
    ],
    sources: [CS26, NAMING]
  });

  // Pressure Chollima／Storm-0954 → TraderTraitor
  DPRK.addPatch('tradertraitor', {
    aliases: ['Storm-0954'],
    intel: [
      I('2026-01-29', 'CrowdStrike：Pressure Chollima 在 2019 年 2 月以實驗性的 SwDownloader 從 Labyrinth Chollima 分出，隨即改用外界稱為 TraderTraitor 的 SparkDownloader。Pressure Chollima 專挑持有大量數位資產的組織，CrowdStrike 依重複使用的錢包，將其連結至史上最大的兩起加密貨幣竊案。',
        'CrowdStrike: Pressure Chollima split from Labyrinth Chollima in February 2019 with the experimental SwDownloader, soon replaced by SparkDownloader, publicly tracked as TraderTraitor. It goes after organisations holding large digital-asset reserves, and CrowdStrike links it through reused wallets to the two largest crypto thefts on record.', [CS26]),
      I('2026-11-18', 'Microsoft 的命名對照表將 Storm-0954 列為 Jade Sleet 的其他名稱，而 Jade Sleet 即 TraderTraitor。',
        'Microsoft\'s naming table lists Storm-0954 as another name for Jade Sleet, which is TraderTraitor.', [NAMING])
    ],
    sources: [CS26, NAMING]
  });

  // UNC1069／MASAN／TAG-71 → CryptoCore
  DPRK.addPatch('cryptocore', {
    aliases: ['UNC1069', 'MASAN', 'TAG-71'],
    profiles: [
      P('malpedia', 'unc1069', 'UNC1069', MAL + 'unc1069',
        'Malpedia 的 UNC1069 頁面將 CryptoCore、MASAN 列為別名，描述這個群集以魚叉式釣魚、深偽影像與假贈獎詐騙竊取加密貨幣，並連結至 Dangerous Password、SnatchCrypto 等行動。頁面掛有 WAVESHAPER 等家族。',
        'Malpedia\'s UNC1069 page lists CryptoCore and MASAN as synonyms and describes crypto theft through spear-phishing, deepfakes and fake giveaway scams. It links the group to campaigns such as Dangerous Password and SnatchCrypto and attaches families including WAVESHAPER.')
    ],
    malware: [
      M('WAVESHAPER', 'backdoor', { malpedia: 'osx.waveshaper' },
        'C++ 寫成、加殼的 macOS 後門，從指揮伺服器下載並執行程式、蒐集系統資訊。受害者執行假的「修復音訊」指令後即遭植入。',
        'A packed C++ macOS backdoor that downloads and runs payloads and collects system information. It is planted after the victim runs a fake "audio fix" command.', [U1069, MAL1069]),
      M('HYPERCALL', 'downloader', {},
        'Go 寫成的 macOS 下載器，從指揮伺服器取得動態函式庫並直接在記憶體中載入。', 'A Go macOS downloader that fetches libraries from its servers and loads them straight into memory.', [U1069]),
      M('HIDDENCALL', 'backdoor', {},
        '由 HYPERCALL 載入的 Go 後門，讓操作者能直接動手操控受害電腦。', 'A Go backdoor loaded by HYPERCALL that gives operators hands-on-keyboard control.', [U1069]),
      M('SUGARLOADER', 'downloader', {},
        'C++ 下載器。Mandiant 指出這個下載器一向與 UNC1069 有關，也是 2026 年報告七個家族中唯一先前已知的一個。', 'A C++ downloader Mandiant says has long been tied to UNC1069. It is the only one of the seven families in its 2026 report that was already known.', [U1069]),
      M('SILENCELIFT', 'backdoor', {},
        '極簡後門，回報主機資訊，以最高權限執行時還能中斷 Telegram 通訊。', 'A minimal backdoor that reports host details and, when run as root, can cut off Telegram communications.', [U1069]),
      M('DEEPBREATH', 'stealer', {},
        'Swift 寫成的資料竊取程式，竄改 macOS 的隱私權限資料庫（TCC），竊取鑰匙圈密碼、瀏覽器資料、Telegram 資料與備忘錄。', 'A Swift data stealer that tampers with the macOS privacy-permissions database (TCC) to take Keychain credentials, browser data, Telegram data and Apple Notes.', [U1069]),
      M('CHROMEPUSH', 'stealer', {},
        '安裝成 Chrome、Brave 瀏覽器擴充功能的資料竊取程式，記錄按鍵、帳號密碼輸入與 Cookie。', 'A data stealer installed as a Chrome or Brave extension that records keystrokes, typed usernames and passwords, and cookies.', [U1069])
    ],
    intel: [
      I('2023-10-10', 'Mandiant：UNC1069（即 CryptoCore）以加密貨幣為主，可能包含過去歸為 APT38 的人員。UNC1069 與 APT43 有少量重疊，但 Mandiant 認為兩者為不同群組，且 UNC1069 牟利規模比 APT38 小得多。',
        'Mandiant: UNC1069 (CryptoCore) focuses on cryptocurrency and may include people previously tracked as APT38. It overlaps slightly with APT43 but Mandiant considers it distinct, making money on a much smaller scale than APT38.', [STRUCT]),
      I('2026-11-18', 'Microsoft 的命名對照表將 UNC1069 與 CryptoCore、BlueNoroff 一併列為 Sapphire Sleet 的其他名稱。',
        'Microsoft\'s naming table lists UNC1069, together with CryptoCore and BlueNoroff, among the other names of Sapphire Sleet.', [NAMING]),
      I('2026-02-10', 'Mandiant：UNC1069 自 2018 年起被追蹤，2023 年起從傳統金融轉向 Web3，目標包括交易所、金融機構的軟體開發者、高科技公司與創投。最近一案中，攻擊者先用被盜的加密貨幣公司主管 Telegram 帳號取得信任，再邀對方參加假 Zoom 會議。受害者在會中看到疑似深偽的另一家公司執行長影像，接著被要求執行「修復音訊」指令，電腦因此被植入七種惡意程式。Mandiant 指出 UNC1069 與 Kaspersky 所稱的 BlueNoroff 有重疊。',
        'Mandiant: UNC1069 has been tracked since 2018 and from 2023 shifted from traditional finance to Web3, targeting exchanges, software developers at financial institutions, high-tech firms and venture capital. In a recent case it won trust through a crypto executive\'s hijacked Telegram account and set up a fake Zoom meeting. There the victim saw what looked like a deepfake of another company\'s CEO, then was asked to run an "audio fix" command that installed seven malware families. Mandiant says the group overlaps with what Kaspersky calls BlueNoroff.', [U1069]),
      I('2023-06', 'Recorded Future：TAG-71 在 2022 年 9 月至 2023 年 3 月間建立 74 個網域，冒充日本、越南與美國的金融機構和創投公司。TAG-71 與 APT38 有大量重疊，伺服器也用於 CryptoCore 行動。',
        'Recorded Future: between September 2022 and March 2023 TAG-71 set up 74 domains impersonating financial institutions and venture capital firms in Japan, Vietnam and the US. It overlaps heavily with APT38, and its servers were also used in the CryptoCore campaign.', [RF71, REC71])
    ],
    sources: [U1069, MAL1069, RF71, REC71, STRUCT]
  });

  DPRK.addPatch('apt38-bluenoroff', {
    intel: [
      I('2023-10-10', 'Mandiant 2023 年將 UNC1069 對應至 CryptoCore，指出這個群集可能包含過去歸為 APT38 的人員，因此 UNC1069 的資料歸於 CryptoCore。',
        'In 2023 Mandiant mapped UNC1069 to CryptoCore, saying it may include people previously tracked as APT38, so UNC1069 material is filed under CryptoCore.', [STRUCT])
    ]
  });

  // UNC5342 → Contagious Interview；Coral Sleet 反向關聯
  DPRK.addPatch('contagious-interview', {
    aliases: ['UNC5342'],
    related: ['coral-sleet'],
    profiles: [
      P('malpedia', 'unc5342', 'UNC5342', MAL + 'unc5342',
        'Malpedia 的 UNC5342 頁面描述這個群集用 EtherHiding 投放惡意程式、竊取加密貨幣。頁面未列別名，也未正式掛上家族，但內文提到 JADESNOW 與 EtherRAT。',
        'Malpedia\'s UNC5342 page describes it using EtherHiding to deliver malware and steal crypto. No synonyms or families are formally listed, though the text mentions JADESNOW and EtherRAT.')
    ],
    malware: [
      M('JADESNOW', 'downloader', {},
        'JavaScript 下載器，從 BNB 智慧鏈與以太坊上的智慧合約取得、解密並執行下一階段程式（EtherHiding），再投放 JavaScript 版的 InvisibleFerret。',
        'A JavaScript downloader that fetches, decrypts and runs its next stage from smart contracts on BNB Smart Chain and Ethereum (EtherHiding), then delivers a JavaScript version of InvisibleFerret.', [ETH])
    ],
    intel: [
      I('2025-10-17', 'Google 威脅情報小組：北韓的 UNC5342 自 2025 年 2 月起在 Contagious Interview 行動中使用「EtherHiding」，將惡意程式藏在公開區塊鏈的智慧合約中，難以下架。這是 Google 首次發現國家級行為者採用這種手法，已造成多起加密貨幣竊案。',
        'Google Threat Intelligence Group: since February 2025 North Korea\'s UNC5342 has used "EtherHiding" in the Contagious Interview campaign, hiding malware in smart contracts on public blockchains where it is hard to take down. This is the first time Google has seen a nation-state actor adopt the method, and it has led to numerous crypto thefts.', [ETH])
    ],
    sources: [ETH, MAL5342]
  });

  DPRK.addPatch('wagemole', {
    related: ['coral-sleet'],
    intel: [
      I('2026-10-29', 'Microsoft 已將 Storm-1877 正式命名為 Coral Sleet，並與 IT 工作者活動 Jasper Sleet 分開追蹤。Malpedia 仍將 Storm-1877 與 Wagemole 等名稱列於同一頁。',
        'Microsoft has given Storm-1877 the full name Coral Sleet and tracks it separately from the IT-worker activity Jasper Sleet, while Malpedia still files Storm-1877 on one page with Wagemole and other names.', [AI26, NAMING, MALW])
    ],
    sources: [AI26, NAMING]
  });

  DPRK.addPatch('moonstone-sleet', { related: ['coral-sleet'] });

  // PurpleDelta → IT 工作者單位
  DPRK.addPatch('it-worker-unit-mid', {
    aliases: ['PurpleDelta'],
    related: ['coral-sleet'],
    intel: [
      I(null, 'Recorded Future 以 PurpleDelta 追蹤北韓 IT 工作者的詐騙求職行動，並指出 PurpleDelta 與 Jasper Sleet、UNC5267、Wagemole、Famous Chollima 重疊。其中一個群集用至少 22 個假身分向 1,100 多家公司投履歷，可能已受僱於 10 家以上，並仰賴協助者代管公司筆電。',
        'Recorded Future tracks North Korean IT workers\' fraudulent-employment operations as PurpleDelta and says it overlaps with Jasper Sleet, UNC5267, Wagemole and Famous Chollima. One cluster used at least 22 fake personas to apply to more than 1,100 companies, was probably hired by ten or more, and relied on facilitators to host company laptops.', [RFPD])
    ],
    sources: [RFPD]
  });

  // Pearl Sleet：輪廓近似 APT37，但沒有來源把兩者畫上等號（不另畫節點、不列為別名）
  DPRK.addPatch('apt37', {
    intel: [
      I('2026-10-29', 'Microsoft 另追蹤一個北韓行為者 Pearl Sleet（舊稱 LAWRENCIUM、DEV-0215）。Malpedia 引述 Microsoft 的說明：Pearl Sleet 至少自 2012 年起活動，主要以間諜行動鎖定脫北者與媒體，與 APT37 的描述幾乎相同。但 Microsoft 的命名對照表並未將 APT37 或 ScarCruft 列為其他名稱，也無公開來源指出兩者相同。Microsoft 2026 年表示 Pearl Sleet 正快速採用 AI，並自 2026 年 10 月底起與 Onyx Sleet（Andariel）共同使用開源的 AI 滲透測試框架 ARTEX。',
        'Microsoft also tracks a North Korean actor called Pearl Sleet (formerly LAWRENCIUM, DEV-0215). Malpedia, citing Microsoft, says it has been active since at least 2012 and mainly spies on defectors and media organisations, almost the same description as APT37. But Microsoft\'s naming table does not list APT37 or ScarCruft among its other names and no public source equates the two. In 2026 Microsoft said Pearl Sleet is adopting AI quickly and, from late October 2026, has used the open-source AI penetration-testing framework ARTEX alongside Onyx Sleet (Andariel).', [MALPS, NAMING, AI26])
    ],
    sources: [MALPS, AI26]
  });

  // UNC3782 ↔ 325 局（Mandiant 把兩者並列為「混合行動」）
  DPRK.addPatch('bureau-325', { related: ['unc3782'] });
})();

/*
 * data/intel-apt.js — 惡意網路行動單位的威脅情資補充：外部檔案（MITRE ATT&CK／Malpedia／ETDA）、
 * 惡意程式家族、ATT&CK 技術與廠商報告摘要。只呼叫 DPRK.addPatch，不定義實體。
 * 來源定義在 data/sources-intel.js（另引用既有的 other-mitre-g0032、other-cisa-*、mandiant-* 等）。
 *
 * 重要提醒：ATT&CK、Malpedia、ETDA 與各廠商的「組織」邊界，都和本圖依北韓機關畫出的組織圖不同。
 * 例如 Malpedia 把 Andariel、APT38、Citrine Sleet、Moonstone Sleet 全部當成 Lazarus Group 的別名。
 * 每個 profile 的 note 會說明該頁面涵蓋範圍與本圖單位的對應。
 * 技術 id 依 ATT&CK content v20.1 各組織頁面所列（2026-12-06 存取）。
 */
(function () {
  function P(kind, id, name, url, zh, en) {
    return { kind: kind, id: id, name: name, url: url, note: { zh: zh, en: en } };
  }
  // The same external profile on a second unit: keep the link, swap the long note for a short one
  // that points (see) to the unit whose panel carries the full note, so panels do not repeat a paragraph.
  function seeAlso(p, zh, en, seeId) {
    return { kind: p.kind, id: p.id, name: p.name, url: p.url, note: { zh: zh, en: en }, see: seeId };
  }
  function T(id, zhName, enName, zhNote, enNote, sources) {
    return { id: id, name: { zh: zhName, en: enName }, note: { zh: zhNote, en: enNote }, sources: sources };
  }
  function I(date, zh, en, sources) {
    return { date: date, summary: { zh: zh, en: en }, sources: sources };
  }
  // M(name, kind, {aliases, malpedia, mitre}, zh, en, sources)
  function M(name, kind, ids, zh, en, sources) {
    var m = { name: name, kind: kind, note: { zh: zh, en: en }, sources: sources };
    if (ids.aliases) m.aliases = ids.aliases;
    if (ids.malpedia) m.malpedia = ids.malpedia;
    if (ids.mitre) m.mitre = ids.mitre;
    return m;
  }

  var ATT = 'https://attack.mitre.org/groups/';
  var MAL = 'https://malpedia.caad.fkie.fraunhofer.de/actor/';
  var ETDA = 'https://apt.etda.or.th/cgi-bin/showcard.cgi?g=';

  // 共用 profile
  var P_MITRE_LAZ = P('mitre', 'G0032', 'Lazarus Group', ATT + 'G0032/',
    'ATT&CK 的 Lazarus Group（G0032）是北韓偵察總局相關活動的「總稱」頁面。其中涵蓋 110 研究所轄下 TEMP.Hermit 等多個單位，也收錄 WannaCry、Sony 攻擊等早期行動。頁面本身說明：北韓單位常共用人員、基礎設施與工具，因此公開報告常將這個名稱當成統稱。',
    'ATT&CK\'s Lazarus Group (G0032) is an umbrella page for RGB-linked activity. It covers TEMP.Hermit and several other units under the 110 Research Center, as well as early operations such as WannaCry and the Sony attack. The page itself notes that DPRK units often share people, infrastructure and tools, so public reporting uses the name as an umbrella term.');
  var P_MAL_LAZ = P('malpedia', 'lazarus_group', 'Lazarus Group', MAL + 'lazarus_group',
    'Malpedia 的 Lazarus Group 頁面範圍非常大。Andariel、APT38、Bluenoroff、Citrine Sleet、CryptoCore、Sapphire Sleet、Moonstone Sleet、Bureau 121 均被列為「別名」，頁面另列有一百多個惡意程式家族。這是工具歸檔方式，不代表這些單位在北韓組織上是同一個單位。',
    'Malpedia\'s Lazarus Group page is very broad: Andariel, APT38, Bluenoroff, Citrine Sleet, CryptoCore, Sapphire Sleet, Moonstone Sleet and Bureau 121 are all listed as "synonyms", with more than a hundred malware families attached. This is how the tools are filed, not a claim that these are one unit in the DPRK org chart.');
  var P_ETDA_LAZ = P('etda', 'Lazarus Group', 'Lazarus Group, Hidden Cobra, Labyrinth Chollima', ETDA + 'Lazarus%20Group%2C%20Hidden%20Cobra%2C%20Labyrinth%20Chollima',
    'ETDA 威脅組織卡片將 Diamond Sleet、Citrine Sleet、Jade Sleet、UNC4899、TraderTraitor 均列於 Lazarus 名下，並將 Andariel、Bluenoroff、Contagious Interview 列為子群組。',
    'ETDA\'s threat group card lists Diamond Sleet, Citrine Sleet, Jade Sleet, UNC4899 and TraderTraitor under Lazarus, and treats Andariel, Bluenoroff and Contagious Interview as subgroups.');
  var P_MITRE_APT38 = P('mitre', 'G0082', 'APT38', ATT + 'G0082/',
    'ATT&CK 的 APT38（G0082）將 Bluenoroff、BeagleBoyz、Stardust Chollima 與 Microsoft 的 Sapphire Sleet 均列為關聯名稱。內容從銀行 SWIFT 竊案涵蓋到近年的加密貨幣竊盜。依 2025 年的多邊制裁監督報告，過去的 APT38 實際上分為 TraderTraitor 與 CryptoCore 兩個單位，ATT&CK 並未如此區分。',
    'ATT&CK\'s APT38 (G0082) lists Bluenoroff, BeagleBoyz, Stardust Chollima and Microsoft\'s Sapphire Sleet as associated names, covering everything from SWIFT bank heists to recent crypto theft. The 2025 multilateral sanctions-monitoring report splits former APT38 into two units, TraderTraitor and CryptoCore. ATT&CK does not make that split.');
  var P_ETDA_BLUE = P('etda', 'Bluenoroff', 'Subgroup: Bluenoroff, APT 38, Stardust Chollima', ETDA + 'Subgroup%3A%20Bluenoroff%2C%20APT%2038%2C%20Stardust%20Chollima',
    'ETDA 將 Bluenoroff 視為 Lazarus 的子群組，別名含 Sapphire Sleet、TA444、BeagleBoyz。卡片也列入 TEMP.Hermit，但 Mandiant 本身認為 TEMP.Hermit 與 APT38 是不同群組。',
    'ETDA treats Bluenoroff as a Lazarus subgroup, with aliases including Sapphire Sleet and TA444. The card also lists TEMP.Hermit, although Mandiant itself treats TEMP.Hermit and APT38 as separate groups.');
  var P_MAL_WAGEMOLE = P('malpedia', 'wagemole', 'WageMole', MAL + 'wagemole',
    'Malpedia 將 Wagemole、Famous Chollima、UNC5267、Storm-1877 等 IT 工作者相關名稱合併於同一頁，並將 BeaverTail、InvisibleFerret、OtterCookie 等 Contagious Interview 惡意程式也列於此頁。2025 年的多邊制裁監督報告則將兩者列為不同行動：Contagious Interview 是求職詐騙植入惡意程式，Wagemole 是 IT 工作者冒名應徵遠端工作。',
    'Malpedia merges Wagemole, Famous Chollima, UNC5267, Storm-1877 and other IT-worker names on one page, and files Contagious Interview malware such as BeaverTail, InvisibleFerret and OtterCookie there too. The 2025 multilateral sanctions-monitoring report lists them as separate operations: Contagious Interview is a fake-recruiter malware campaign, and Wagemole is the fake-applicant remote-job scheme run by IT workers.');
  var P_ETDA_CI = P('etda', 'Contagious Interview', 'Subgroup: Operation Contagious Interview', ETDA + 'Subgroup%3A%20Operation%20Contagious%20Interview',
    'ETDA 將 Contagious Interview 與 Wagemole 合併為同一張 Lazarus 子群組卡片，別名也包括 Microsoft 的 Jasper Sleet／Storm-0287 與 Mandiant 的 UNC5267。工具列有 BeaverTail、InvisibleFerret、OtterCookie、PylangGhost。',
    'ETDA places Contagious Interview and Wagemole on a single card as a Lazarus subgroup, with aliases including Microsoft\'s Jasper Sleet / Storm-0287 and Mandiant\'s UNC5267. Its tool list is BeaverTail, InvisibleFerret, OtterCookie and PylangGhost.');
  var P_ETDA_APT37 = P('etda', 'APT 37', 'Reaper, APT 37, Ricochet Chollima, ScarCruft', ETDA + 'Reaper%2C%20APT%2037%2C%20Ricochet%20Chollima%2C%20ScarCruft',
    'ETDA 的 APT37 卡片收錄範圍甚廣。除了 ScarCruft、Reaper、InkySquid，卡片也將 Microsoft 的 Cerium／Ruby Sleet 與 Osmium／Opal Sleet（Konni）列為別名，並將 Konni、NOKKI 列為工具。2025 年的多邊制裁監督報告則將 APT37（國家保衛省）與 TA408、Konni（63 研究所）分開。',
    'ETDA\'s APT37 card is broad: besides ScarCruft, Reaper and InkySquid it lists Microsoft\'s Cerium / Ruby Sleet and Osmium / Opal Sleet (Konni) as aliases, and Konni and NOKKI as tools. The 2025 multilateral sanctions-monitoring report keeps APT37 (Ministry of State Security) separate from TA408 and Konni (63 Research Center).');

  var S_LAZ = ['other-mitre-g0032', 'other-malpedia-lazarus-group'];

  // =====================================================================
  // Lazarus Group（總稱）
  // =====================================================================
  DPRK.addPatch('lazarus', {
    profiles: [P_MITRE_LAZ, P_MAL_LAZ, P_ETDA_LAZ],
    aliases: ['NICKEL ACADEMY', 'Group 77', 'Hastati Group', 'Appleworm', 'APT-C-26', 'TA404'],
    malware: [
      M('WannaCry', 'ransomware', { aliases: ['WannaCryptor'], malpedia: 'win.wannacryptor', mitre: 'S0366' },
        '2017 年 5 月全球蔓延的勒索蠕蟲，利用 Windows SMB 漏洞自動擴散。', 'The ransomware worm that spread worldwide in May 2017 by exploiting a Windows SMB flaw.', S_LAZ),
      M('Destover', 'wiper', {},
        '2014 年 Sony Pictures 攻擊使用的抹除型惡意程式，會清除硬碟讓電腦無法開機。', 'The wiper used in the 2014 Sony Pictures attack. It erases disks so machines cannot boot.', ['other-malpedia-lazarus-group']),
      M('KillDisk (Lazarus variant)', 'wiper', { malpedia: 'win.lazarus_killdisk', mitre: 'S0607' },
        '覆寫磁碟、製造破壞或掩蓋入侵痕跡的抹除工具。', 'A disk-wiping tool used for destruction or to cover the tracks of an intrusion.', ['other-malpedia-lazarus-group', 'other-mitre-g0082']),
      M('Volgmer', 'backdoor', { malpedia: 'win.volgmer', mitre: 'S0180' },
        '美國政府以 HIDDEN COBRA 名義公布的後門，讓攻擊者長期遙控受害電腦。', 'A backdoor publicised by the US government under the HIDDEN COBRA name, giving long-term remote control of victims.', S_LAZ),
      M('FALLCHILL', 'rat', { mitre: 'S0181' },
        '遠端存取木馬（RAT），常由其他惡意程式投放，偽裝成正常 TLS 流量聯繫指揮伺服器。', 'A remote access trojan (RAT), usually dropped by other malware, that disguises its command traffic as normal TLS.', ['other-mitre-g0032']),
      M('HOPLIGHT', 'backdoor', { malpedia: 'win.hoplight', mitre: 'S0376' },
        '以代理方式隱藏通訊的後門，ATT&CK 同時列於 Lazarus 與 APT38 名下。', 'A proxy-based backdoor that hides its traffic. ATT&CK lists it under both Lazarus and APT38.', S_LAZ),
      M('Brambul', 'other', { malpedia: 'win.brambul' },
        '以暴力猜測 SMB 密碼在網路內擴散的蠕蟲。', 'A worm that spreads inside networks by brute-forcing SMB passwords.', ['other-malpedia-lazarus-group']),
      M('Joanap', 'rat', { malpedia: 'win.joanap' },
        '點對點（P2P）架構的遠端控制程式，常與 Brambul 搭配使用。', 'A peer-to-peer remote-control implant often deployed together with Brambul.', ['other-malpedia-lazarus-group']),
      M('Manuscrypt', 'rat', { aliases: ['NukeSped'], malpedia: 'osx.manuscrypt' },
        '長期使用的遠端存取木馬家族，有 Windows 與 macOS 版本，多個北韓單位均曾使用。', 'A long-lived RAT family with Windows and macOS versions, used by several DPRK units.', ['other-malpedia-lazarus-group', 'other-wiz-2025-tradertraitor']),
      M('KANDYKORN', 'rat', { malpedia: 'osx.kandykorn' },
        'macOS 上僅在記憶體中執行的遠端存取木馬。2023 年攻擊者在 Discord 假冒社群成員，以「套利機器人」誘騙加密貨幣交易所工程師執行。', 'A memory-resident macOS RAT. In 2023 it was delivered to crypto-exchange engineers via a fake "arbitrage bot" shared on Discord.', ['other-elastic-2023-kandykorn', 'other-malpedia-lazarus-group'])
    ],
    ttps: [
      T('T1542.003', '開機前啟動：Bootkit', 'Pre-OS Boot: Bootkit',
        '修改主開機紀錄（MBR），讓惡意程式在重新開機後仍能存活。', 'Modifies the Master Boot Record so the malware survives reboots.', ['other-mitre-g0032']),
      T('T1557.001', '中間人攻擊：LLMNR/NBT-NS 毒化與 SMB 轉送', 'Adversary-in-the-Middle: LLMNR/NBT-NS Poisoning and SMB Relay',
        '在已入侵主機上執行 Responder 工具，攔截網路名稱查詢來竊取帳密並橫向移動。', 'Ran the Responder tool on a compromised host to intercept name lookups, harvest credentials and move laterally.', ['other-mitre-g0032']),
      T('T1574.013', '劫持執行流程：KernelCallbackTable', 'Hijack Execution Flow: KernelCallbackTable',
        '竄改行程內的回呼表，借正常程式的流程執行自身的 shellcode。', 'Tampers with a process\'s callback table so normal program flow runs its shellcode.', ['other-mitre-g0032']),
      T('T1620', '反射式程式碼載入', 'Reflective Code Loading',
        '直接在記憶體中載入 DLL 或程式，不寫入硬碟。2023 年的 KANDYKORN 攻擊在 macOS 上也採用此手法，這在 macOS 上並不常見。', 'Loads DLLs or binaries straight into memory without writing them to disk. The 2023 KANDYKORN intrusion did the same on macOS, which is rare there.', ['other-mitre-g0032', 'other-elastic-2023-kandykorn']),
      T('T1001.003', '資料混淆：偽裝協定或服務', 'Data Obfuscation: Protocol or Service Impersonation',
        '讓指揮通訊看似正常 TLS 加密連線（俗稱 FakeTLS），躲過網路檢查。', 'Makes command traffic look like ordinary TLS (so-called FakeTLS) to evade network inspection.', ['other-mitre-g0032']),
      T('T1497.001', '虛擬化／沙箱規避：系統檢查', 'Virtualization/Sandbox Evasion: System Checks',
        '先檢查是否在沙箱或 VMware 虛擬機中，若是則不執行，以免遭到分析。', 'Checks for sandboxes or VMware services and stays quiet if found, to avoid analysis.', ['other-mitre-g0032']),
      T('T1218.011', '系統二進位檔代理執行：Rundll32', 'System Binary Proxy Execution: Rundll32',
        '借用 Windows 內建的 rundll32.exe 執行惡意 DLL，讓行為看似系統程式。', 'Uses Windows\' built-in rundll32.exe to run malicious DLLs so the activity looks like a system process.', ['other-mitre-g0032']),
      T('T1134.002', '存取權杖操縱：以權杖建立行程', 'Access Token Manipulation: Create Process with Token',
        '借用已登入使用者的權杖，以該使用者身分執行自身。', 'Borrows a logged-on user\'s token to run itself in that user\'s context.', ['other-mitre-g0032'])
    ],
    intel: [
      I('2026-09-07', 'Sekoia 與 Kudelski Security：「Lazarus」這個大傘已拆成 TEMP.Hermit、Citrine Sleet、CryptoCore、Jade Sleet、Moonstone Sleet、Famous Chollima 六個子群，幾乎均兼營牟利行動。',
        'Sekoia and Kudelski Security: the "Lazarus" umbrella has split into six sub-clusters: TEMP.Hermit, Citrine Sleet, CryptoCore, Jade Sleet, Moonstone Sleet and Famous Chollima. Nearly all of them also run profit-driven operations.', ['other-sekoia-2026-beyond-lazarus']),
      I('2023-11-01', 'Elastic：北韓人員在 Discord 假冒社群成員，將偽裝成套利機器人的 Python 程式交給交易所工程師，最後植入 macOS 木馬 KANDYKORN。',
        'Elastic: DPRK operators posing as community members on Discord handed exchange engineers a Python "arbitrage bot" that ended in the KANDYKORN macOS implant.', ['other-elastic-2023-kandykorn'])
    ],
    sources: ['other-malpedia-lazarus-group', 'other-etda-lazarus', 'other-sekoia-2026-beyond-lazarus', 'other-elastic-2023-kandykorn']
  });

  // =====================================================================
  // TEMP.Hermit（Diamond Sleet／ZINC；Operation Dream Job）
  // =====================================================================
  var S_TH = ['other-mitre-g0032', 'other-eset-2023-lightlesscan'];
  DPRK.addPatch('temp-hermit', {
    profiles: [
      P('mitre', 'G0032', 'Lazarus Group', ATT + 'G0032/',
        'ATT&CK 並無單獨的 TEMP.Hermit 頁面。TEMP.Hermit 的關聯名稱 Diamond Sleet、ZINC、Labyrinth Chollima 均歸於 Lazarus Group（G0032），Operation Dream Job 等行動也收錄於此頁。G0032 同時涵蓋其他單位，閱讀時需留意。',
        'ATT&CK has no separate TEMP.Hermit page. Its associated names Diamond Sleet, ZINC and Labyrinth Chollima all sit under Lazarus Group (G0032), as does Operation Dream Job. G0032 also covers other units, so read it with care.'),
      P('malpedia', 'lazarus_group', 'Lazarus Group', MAL + 'lazarus_group',
        'Malpedia 也無單獨的 TEMP.Hermit 頁面，Diamond Sleet、ZINC、Labyrinth Chollima 均列為 Lazarus Group 的別名。',
        'Malpedia likewise has no separate TEMP.Hermit page. Diamond Sleet, ZINC and Labyrinth Chollima are listed as Lazarus Group synonyms.'),
      seeAlso(P_ETDA_LAZ, 'ETDA 並無單獨的 TEMP.Hermit 卡片，將其別名併入 Lazarus 的卡片。卡片涵蓋範圍見',
        'ETDA has no separate TEMP.Hermit card and files its aliases on the Lazarus card. What that card covers is under', 'lazarus')
    ],
    aliases: ['Black Artemis'],
    malware: [
      M('BLINDINGCAN', 'rat', { aliases: ['ZetaNile'], malpedia: 'win.blindingcan', mitre: 'S0520' },
        '遠端存取木馬。Microsoft 2022 年發現，攻擊者將這個木馬藏在被竄改的 PuTTY、KiTTY、TightVNC 等開源軟體中，以 LinkedIn 假招募寄給目標。', 'A RAT. In 2022 Microsoft found it hidden in tampered open-source tools such as PuTTY, KiTTY and TightVNC sent to targets via fake LinkedIn recruiters.', ['other-mitre-g0032', 'other-microsoft-2022-09-zinc']),
      M('LightlessCan', 'rat', { malpedia: 'win.lightlesscan' },
        'BLINDINGCAN 的後繼者，2023 年用於攻擊西班牙航太公司。程式將 ipconfig、net 等 Windows 指令改寫於內部自行執行，較不易被察覺。', 'Successor to BLINDINGCAN, used against a Spanish aerospace firm in 2023. It re-implements Windows commands such as ipconfig and net internally so they leave fewer traces.', S_TH.concat('other-malpedia-lazarus-group')),
      M('miniBlindingCan', 'rat', { malpedia: 'win.miniblindingcan' },
        '精簡版 BLINDINGCAN，與 LightlessCan 一起出現在 Dream Job 攻擊中。', 'A cut-down BLINDINGCAN seen alongside LightlessCan in Dream Job attacks.', ['other-eset-2023-lightlesscan', 'other-malpedia-lazarus-group']),
      M('NickelLoader', 'downloader', {},
        '經 HTTP(S) 下載後續惡意程式的下載器，見於 2023 年西班牙航太案。', 'An HTTP(S) downloader for follow-on payloads, seen in the 2023 Spanish aerospace case.', ['other-eset-2023-lightlesscan']),
      M('DRATzarus', 'rat', { malpedia: 'win.dratzarus', mitre: 'S0694' },
        'Operation Dream Job 期間使用的遠端存取木馬。', 'A RAT used during Operation Dream Job.', S_LAZ),
      M('Torisma', 'other', { malpedia: 'win.torisma', mitre: 'S0678' },
        '針對國防與航太目標的第二階段植入程式，僅在特定受害者身上執行。', 'A second-stage implant aimed at defence and aerospace targets, deployed only on selected victims.', S_LAZ),
      M('Comebacker', 'backdoor', { malpedia: 'win.comebacker' },
        'Diamond Sleet 的後門。Microsoft 指出 Moonstone Sleet 早期曾重用這套程式碼。', 'A Diamond Sleet backdoor. Microsoft notes that Moonstone Sleet reused its code early on.', ['other-malpedia-lazarus-group', 'other-microsoft-2024-moonstone'])
    ],
    ttps: [
      T('T1566.003', '網路釣魚：透過服務進行魚叉式網路釣魚', 'Phishing: Spearphishing via Service',
        '在 LinkedIn 冒充招募人員，例如自稱 Meta 的招募者，再將對話移至 WhatsApp 傳送惡意檔案。', 'Poses as recruiters on LinkedIn, for example as a Meta recruiter, then moves the chat to WhatsApp to send malicious files.', ['other-mitre-g0032', 'other-eset-2023-lightlesscan', 'other-microsoft-2022-09-zinc']),
      T('T1204.002', '使用者執行：惡意檔案', 'User Execution: Malicious File',
        '要求應徵者執行 Quiz1.exe、Quiz2.exe 這類「程式考題」或被竄改的 PuTTY、PDF 閱讀器，執行後即遭感染。', 'Asks job candidates to run "coding tests" such as Quiz1.exe and Quiz2.exe, or tampered PuTTY and PDF readers, which infect them when run.', ['other-eset-2023-lightlesscan', 'other-microsoft-2022-09-zinc']),
      T('T1574.001', '劫持執行流程：DLL', 'Hijack Execution Flow: DLL',
        '利用 DLL 側載／搜尋順序劫持，讓正常程式載入惡意 DLL。', 'Uses DLL side-loading and search-order hijacking so legitimate programs load malicious DLLs.', ['other-eset-2023-lightlesscan', 'other-microsoft-2022-09-zinc']),
      T('T1480', '執行防護欄', 'Execution Guardrails',
        'LightlessCan 的內容僅會在預定受害者的電腦上解密，在研究人員的機器上則無法執行。', 'LightlessCan\'s payload only decrypts on the intended victim\'s machine, so it will not run on a researcher\'s system.', ['other-eset-2023-lightlesscan']),
      T('T1553.002', '破壞信任控制：程式碼簽章', 'Subvert Trust Controls: Code Signing',
        '為惡意程式與工具加上數位簽章，降低被防毒軟體攔下的機率。', 'Signs malware and utilities to make them less likely to be blocked.', ['other-mitre-g0032']),
      T('T1102.002', '網路服務：雙向通訊', 'Web Service: Bidirectional Communication',
        '將 GitHub 作為指揮伺服器：從儲存庫拉取指令與檔案，再將結果提交回去。', 'Uses GitHub as command and control, pulling tasks and payloads from repositories and committing results back.', ['other-mitre-g0032']),
      T('T1608.001', '部署能力：上傳惡意程式', 'Stage Capabilities: Upload Malware',
        'Operation Dream Job 期間將惡意程式放在已入侵的伺服器上供受害者下載。', 'During Operation Dream Job, staged malware on compromised servers for victims to download.', ['other-mitre-g0032']),
      T('T1059.005', '命令與指令碼直譯器：Visual Basic', 'Command and Scripting Interpreter: Visual Basic',
        '在職缺說明 Word 檔中嵌入 VBA 巨集執行程式碼。', 'Embeds VBA macros in job-description Word documents to run code.', ['other-mitre-g0032'])
    ],
    intel: [
      I('2023-09-29', 'ESET：Lazarus（Operation Dream Job）冒充 Meta 招募人員，以 C++ 程式考題誘騙西班牙航太公司員工，植入新後門 LightlessCan。',
        'ESET: Lazarus (Operation Dream Job) posed as a Meta recruiter and used C++ "coding tests" to lure staff at a Spanish aerospace company, installing the new LightlessCan backdoor.', ['other-eset-2023-lightlesscan']),
      I('2022-09-29', 'Microsoft：ZINC（今稱 Diamond Sleet）自 2022 年 6 月起，將 PuTTY、KiTTY、TightVNC 等開源工具植入後門。這些工具經 LinkedIn 與 WhatsApp 送至媒體、國防航太與 IT 服務業員工手中。',
        'Microsoft: ZINC (now Diamond Sleet) has since June 2022 backdoored open-source tools such as PuTTY, KiTTY and TightVNC and pushed them via LinkedIn and WhatsApp to staff in media, defence/aerospace and IT services.', ['other-microsoft-2022-09-zinc']),
      I('2020-11-13', 'Microsoft：ZINC 以假職缺與冒充招募人員的釣魚信，鎖定研發新冠疫苗與療法的藥廠。',
        'Microsoft: ZINC used fake job descriptions and recruiter personas in phishing aimed at companies researching COVID-19 vaccines and treatments.', ['other-microsoft-2020-11-cerium'])
    ],
    sources: ['other-mitre-g0032', 'other-malpedia-lazarus-group', 'other-etda-lazarus', 'other-eset-2023-lightlesscan', 'other-microsoft-2022-09-zinc']
  });

  // =====================================================================
  // Citrine Sleet（AppleJeus／UNC4736）
  // =====================================================================
  var S_CS = ['other-mitre-g1049', 'mandiant-2023-3cx'];
  DPRK.addPatch('citrine-sleet', {
    profiles: [
      P('mitre', 'G1049', 'AppleJeus', ATT + 'G1049/',
        'ATT&CK 有獨立的 AppleJeus 頁面（G1049），關聯名稱即為 Citrine Sleet、Gleaming Pisces、UNC1720、UNC4736，與 Citrine Sleet 對應良好。頁面也說明 AppleJeus 屬於偵察總局，位於更大的 Lazarus 傘下，以 3CX 供應鏈攻擊最為人知。',
        'ATT&CK has a dedicated AppleJeus page (G1049) whose associated names are Citrine Sleet, Gleaming Pisces, UNC1720 and UNC4736, a good match for Citrine Sleet. It describes the group as RGB-linked, under the wider Lazarus umbrella, and best known for the 3CX supply-chain attack.'),
      P('malpedia', 'lazarus_group', 'Lazarus Group', MAL + 'lazarus_group',
        'Malpedia 並無獨立頁面，將 Citrine Sleet 與「Operation AppleJeus」列為 Lazarus Group 的別名。AppleJeus、VEILEDSIGNAL、POOLRAT 等家族也均列於該頁。',
        'Malpedia has no separate page: Citrine Sleet and "Operation AppleJeus" are Lazarus Group synonyms there, and families such as AppleJeus, VEILEDSIGNAL and POOLRAT are filed under it.'),
      seeAlso(P_ETDA_LAZ, 'ETDA 將 Citrine Sleet 列於 Lazarus 的卡片中。卡片涵蓋範圍見',
        'ETDA lists Citrine Sleet on its Lazarus card. What that card covers is under', 'lazarus')
    ],
    aliases: ['UNC1720'],
    malware: [
      M('AppleJeus', 'other', { malpedia: 'win.applejeus', mitre: 'S0584' },
        '假冒的加密貨幣交易軟體，例如 Celas Trade Pro、JMT Trading，安裝後即遭植入後門。美國 2021 年聯合公告 AA21-048A 有詳細說明。', 'Fake crypto-trading apps such as Celas Trade Pro and JMT Trading that install a backdoor. The 2021 US joint advisory AA21-048A describes them in detail.', ['other-cisa-aa21-048a', 'other-mitre-g0032', 'other-malpedia-lazarus-group']),
      M('VEILEDSIGNAL', 'backdoor', { malpedia: 'win.veiledsignal' },
        '模組化後門，藏在被竄改的 X_TRADER 安裝檔中，會將通訊模組注入 Chrome、Firefox 或 Edge。', 'A modular backdoor hidden in the tampered X_TRADER installer. It injects its communications module into Chrome, Firefox or Edge.', S_CS.concat('other-malpedia-lazarus-group')),
      M('ICONICSTEALER', 'stealer', { malpedia: 'win.iconic_stealer' },
        '3CX 事件中竊取瀏覽器資料的程式，指揮伺服器位址藏在 GitHub 上的圖示檔中。', 'The browser-data stealer in the 3CX incident. Its server address was hidden in icon files on GitHub.', S_CS.concat('other-malpedia-lazarus-group')),
      M('SUDDENICON', 'downloader', { malpedia: 'win.3cx_backdoor' },
        '被植入 3CX DesktopApp（18.12.416 以前版本）的下載器，負責取得 ICONICSTEALER。', 'The downloader planted in 3CX DesktopApp (18.12.416 and earlier) that fetched ICONICSTEALER.', ['mandiant-2023-3cx', 'other-malpedia-lazarus-group']),
      M('POOLRAT', 'backdoor', { aliases: ['SIMPLESEA'], malpedia: 'osx.poolrat' },
        'macOS 後門，用於入侵 3CX 的 macOS 編譯伺服器。較早版本曾藏在 AppleJeus 假交易軟體中。', 'A macOS backdoor used on 3CX\'s macOS build server. An older version shipped in AppleJeus fake trading apps.', S_CS.concat('other-malpedia-lazarus-group')),
      M('TAXHAUL', 'loader', {},
        '3CX Windows 編譯環境中的啟動器，藉 IKEEXT 服務的 DLL 劫持常駐。', 'A launcher on 3CX\'s Windows build systems, persisting via DLL hijacking of the IKEEXT service.', ['mandiant-2023-3cx']),
      M('COLDCAT', 'downloader', {},
        '與 TAXHAUL 搭配、在 3CX Windows 編譯環境中下載後續程式的下載器。', 'The downloader paired with TAXHAUL on 3CX\'s Windows build systems.', ['mandiant-2023-3cx']),
      M('FudModule', 'tool', { malpedia: 'win.fudmodule' },
        'Windows 核心層 rootkit，用於關閉安全防護。Microsoft 2024 年指出 Citrine Sleet 與 Diamond Sleet 共用這個工具。', 'A Windows kernel rootkit used to blind security tools. Microsoft said in 2024 that Citrine Sleet shares it with Diamond Sleet.', ['other-microsoft-2024-citrine', 'other-malpedia-lazarus-group']),
      M('FRP', 'tool', { mitre: 'S1144' },
        '公開的反向代理工具，在 3CX 網路內做橫向移動，並偽裝成 MsMpEng.exe。', 'A public reverse-proxy tool used for lateral movement inside 3CX, disguised as MsMpEng.exe.', ['other-mitre-g1049', 'mandiant-2023-3cx'])
    ],
    ttps: [
      T('T1189', '路過式入侵', 'Drive-by Compromise',
        '2022 年入侵 Trading Technologies 網站並放入隱藏 iframe，用 Chrome 漏洞 CVE-2022-0609 攻擊訪客。', 'In 2022 compromised the Trading Technologies website with a hidden iframe that exploited visitors via Chrome bug CVE-2022-0609.', S_CS),
      T('T1553.002', '破壞信任控制：程式碼簽章', 'Subvert Trust Controls: Code Signing',
        '以交易公司的程式碼簽章憑證簽署惡意的 X_TRADER 安裝檔。', 'Signed the malicious X_TRADER installer with a trading company\'s code-signing certificate.', S_CS),
      T('T1102.001', '網路服務：死信投遞解析', 'Web Service: Dead Drop Resolver',
        '將指揮伺服器網址加密後藏在 GitHub 儲存庫的圖示檔中。', 'Hid encrypted server addresses inside icon files in a GitHub repository.', S_CS),
      T('T1574.001', '劫持執行流程：DLL', 'Hijack Execution Flow: DLL',
        '以 DLL 搜尋順序劫持 IKEEXT 服務常駐，並以 SYSTEM 權限執行。', 'Persisted by DLL search-order hijacking of the IKEEXT service, running as SYSTEM.', S_CS),
      T('T1055', '行程注入', 'Process Injection',
        'VEILEDSIGNAL 將通訊模組注入瀏覽器行程，若被關閉會再次注入。', 'VEILEDSIGNAL injects its C2 module into browser processes and re-injects if needed.', ['other-mitre-g1049']),
      T('T1078', '有效帳戶', 'Valid Accounts',
        '以合法 VPN 帳密進入 3CX 公司網路。', 'Entered the 3CX corporate network with legitimate VPN credentials.', ['other-mitre-g1049']),
      T('T1546.016', '事件觸發執行：安裝套件', 'Event Triggered Execution: Installer Packages',
        '在 macOS 版 3CX 安裝檔（.dmg）中加入惡意 dylib。', 'Added a malicious dylib to the macOS 3CX installer (.dmg).', ['other-mitre-g1049']),
      T('T1657', '財務竊取', 'Financial Theft',
        '主要鎖定加密貨幣產業竊取數位資產，為政權賺取收入。', 'Targets the cryptocurrency industry to steal digital assets for the regime.', ['other-mitre-g1049'])
    ],
    intel: [
      I('2023-04-20', 'Mandiant：3CX 供應鏈攻擊是「連鎖式」供應鏈攻擊的首例，攻擊者先竄改 X_TRADER 交易軟體，再藉此攻入 3CX。Mandiant 以中等信心將 UNC4736 連結至 AppleJeus。',
        'Mandiant: the 3CX compromise was the first known "cascading" supply-chain attack, in which a tampered X_TRADER trading app led into 3CX. Mandiant links UNC4736 to AppleJeus with moderate confidence.', ['mandiant-2023-3cx'])
    ],
    sources: ['other-mitre-g1049', 'other-malpedia-lazarus-group', 'other-etda-lazarus', 'mandiant-2023-3cx']
  });

  // =====================================================================
  // TraderTraitor（Jade Sleet／UNC4899／Slow Pisces）
  // =====================================================================
  DPRK.addPatch('tradertraitor', {
    profiles: [
      P('malpedia', 'tradertraitor', 'TraderTraitor', MAL + 'tradertraitor',
        'Malpedia 有獨立的 TraderTraitor 頁面（別名 Jade Sleet、Pukchong、UNC4899），所指即為這個群組。頁面也提到，這個群組可能由過去負責 APT38 的人員操作。',
        'Malpedia has a dedicated TraderTraitor page (aka Jade Sleet, Pukchong, UNC4899) that matches this group. It also notes the group may be run by operators previously behind APT38.'),
      P('mitre', 'G0082', 'APT38', ATT + 'G0082/',
        'ATT&CK 並無 TraderTraitor 或 Jade Sleet 的組織頁面。npm 套件下毒、假招募等相關的加密貨幣竊盜手法，收錄於 APT38（G0082）。這是對應最接近的頁面，但範圍比本單位大。',
        'ATT&CK has no TraderTraitor or Jade Sleet group page. Related crypto-theft procedures, such as poisoned npm packages and fake recruiters, sit under APT38 (G0082). It is the closest page but broader than this unit.'),
      seeAlso(P_ETDA_LAZ, 'ETDA 將 TraderTraitor 與 Jade Sleet 列於 Lazarus 的卡片中。卡片涵蓋範圍見',
        'ETDA lists TraderTraitor and Jade Sleet on its Lazarus card. What that card covers is under', 'lazarus')
    ],
    aliases: [],
    malware: [
      M('TraderTraitor apps', 'other', {},
        '以 JavaScript／Electron 寫成、可跨平台的假加密貨幣交易或資產管理程式，安裝後即遭植入後門。', 'Fake cross-platform crypto-trading or portfolio apps written in JavaScript/Electron that install a backdoor.', ['other-cisa-aa22-108a', 'other-wiz-2025-tradertraitor']),
      M('FULLHOUSE.DOORED', 'backdoor', { malpedia: 'osx.fullhouse' },
        '2023 年 JumpCloud 事件的第一階段 macOS 後門，偽裝成 Docker、Zoom 程式名稱。', 'The first-stage macOS backdoor in the 2023 JumpCloud incident, disguised with Docker and Zoom names.', ['mandiant-2023-jumpcloud', 'other-malpedia-tradertraitor']),
      M('STRATOFEAR', 'backdoor', {},
        'JumpCloud 事件的第二階段模組化後門，會監控檔案、行程與新掛載的裝置。', 'The second-stage modular backdoor in the JumpCloud incident, monitoring files, processes and newly mounted devices.', ['mandiant-2023-jumpcloud']),
      M('TIEDYE', 'backdoor', {},
        '支援多種通訊協定的 macOS 後門，見於 JumpCloud 事件。', 'A macOS backdoor supporting many C2 protocols, seen in the JumpCloud incident.', ['mandiant-2023-jumpcloud']),
      M('RN Loader', 'loader', {},
        '藏在假「程式考題」GitHub 專案中的 Python 載入器，僅對通過驗證的受害者下發後續程式。', 'A Python loader hidden in fake "coding challenge" GitHub projects, which serves follow-on code only to validated victims.', ['other-unit42-2025-slow-pisces']),
      M('RN Stealer', 'stealer', { malpedia: 'py.rn_stealer' },
        '針對 macOS 的 Python 竊密程式，竊取 keychain、SSH 金鑰與 AWS、Kubernetes、Google Cloud 設定。', 'A macOS-focused Python stealer that takes keychains, SSH keys and AWS, Kubernetes and Google Cloud configs.', ['other-unit42-2025-slow-pisces', 'other-malpedia-tradertraitor']),
      M('Manuscrypt', 'rat', { malpedia: 'osx.manuscrypt' },
        '2020–2022 年假交易軟體投放的遠端存取木馬。', 'The RAT delivered by the fake trading apps in 2020–2022.', ['other-wiz-2025-tradertraitor'])
    ],
    ttps: [
      T('T1059.006', '命令與指令碼直譯器：Python', 'Command and Scripting Interpreter: Python',
        '以 PyYAML 不安全的 yaml.load() 反序列化執行程式碼，避開明顯的 eval／exec 字樣。', 'Runs code through unsafe PyYAML yaml.load() deserialisation, avoiding obvious eval/exec calls.', ['other-unit42-2025-slow-pisces']),
      T('T1036.005', '偽裝：仿冒合法名稱或位置', 'Masquerading: Match Legitimate Resource Name or Location',
        '將惡意程式命名為 com.docker.vmnat、us.zoom.ZoomUpdate、TeamsDaemon 等，看似正常軟體。', 'Names binaries com.docker.vmnat, us.zoom.ZoomUpdate, TeamsDaemon and similar to look like normal software.', ['mandiant-2023-jumpcloud']),
      T('T1543.004', '建立或修改系統行程：Launch Daemon', 'Create or Modify System Process: Launch Daemon',
        '入侵後 24 小時內在 macOS 建立 LaunchDaemon 設定檔常駐。', 'Set up macOS LaunchDaemon plists for persistence within 24 hours of access.', ['mandiant-2023-jumpcloud']),
      T('T1090.003', '代理：多跳代理', 'Proxy: Multi-hop Proxy',
        '經由多層中繼主機（ORB）再連接商用 VPN 以隱藏來源。VPN 失效時曾直接暴露平壤 IP 段。', 'Routes through relay boxes (ORBs) and commercial VPNs to hide its origin. When the VPN failed, it exposed a Pyongyang address range.', ['mandiant-2023-jumpcloud']),
      T('T1555.001', '密碼儲存區的認證資料：Keychain', 'Credentials from Password Stores: Keychain',
        '鎖定 macOS keychain 取得帳密。', 'Goes after macOS keychains for credentials.', ['mandiant-2023-jumpcloud', 'other-unit42-2025-slow-pisces']),
      T('T1552.001', '未受保護的認證資料：檔案中的認證資料', 'Unsecured Credentials: Credentials In Files',
        'RN Stealer 收集 AWS、Kubernetes、Google Cloud 設定檔中的金鑰。', 'RN Stealer harvests keys from AWS, Kubernetes and Google Cloud config files.', ['other-unit42-2025-slow-pisces']),
      T('T1078.004', '有效帳戶：雲端帳戶', 'Valid Accounts: Cloud Accounts',
        'Bybit 案中以從開發者 Mac 竊得的 AWS 工作階段權杖進入 Safe{Wallet} 雲端環境，竄改網頁前端。', 'In the Bybit case, used AWS session tokens stolen from a developer\'s Mac to enter Safe{Wallet}\'s cloud and tamper with its web front end.', ['other-wiz-2025-tradertraitor']),
      T('T1070.004', '清除跡證：刪除檔案', 'Indicator Removal: File Deletion',
        '執行後刪除硬碟上的惡意程式，增加鑑識難度。', 'Deletes payloads from disk after use to hinder forensics.', ['mandiant-2023-jumpcloud']),
      T('T1657', '財務竊取', 'Financial Theft',
        'FBI 將 2024 年 DMM Bitcoin 約 3.08 億美元的竊案，以及 2025 年 Bybit 約 15 億美元的竊案，均歸於 TraderTraitor。', 'The FBI attributed the 2024 theft of about US$308m from DMM Bitcoin and the 2025 theft of about US$1.5bn from Bybit to TraderTraitor.', ['other-wiz-2025-tradertraitor', 'other-unit42-2025-slow-pisces'])
    ],
    intel: [
      I('2023-07-24', 'Mandiant：UNC4899（可能即 TraderTraitor）先以魚叉式釣魚入侵 JumpCloud，再透過其指令框架攻擊下游加密貨幣客戶的 macOS 電腦。',
        'Mandiant: UNC4899 (likely TraderTraitor) spear-phished JumpCloud, then used its command framework to hit downstream crypto customers\' Macs.', ['mandiant-2023-jumpcloud']),
      I('2025-04-14', 'Unit 42：Slow Pisces（即 TraderTraitor）在 LinkedIn 冒充招募者，以 GitHub 上的「程式考題」植入 RN Loader／RN Stealer。',
        'Unit 42: Slow Pisces (TraderTraitor) posed as LinkedIn recruiters and used GitHub "coding challenges" to deploy RN Loader and RN Stealer.', ['other-unit42-2025-slow-pisces']),
      I('2025-07-28', 'Wiz：整理 TraderTraitor 從 2020 年假交易軟體、2023 年 npm 與 JumpCloud，到 2024–2025 年 DMM Bitcoin、Bybit 竊案的手法演變。',
        'Wiz: traces TraderTraitor from fake trading apps in 2020, through npm and JumpCloud in 2023, to the DMM Bitcoin and Bybit heists of 2024–2025.', ['other-wiz-2025-tradertraitor'])
    ],
    sources: ['other-malpedia-tradertraitor', 'other-mitre-g0082', 'mandiant-2023-jumpcloud', 'other-unit42-2025-slow-pisces', 'other-wiz-2025-tradertraitor']
  });

  // =====================================================================
  // CryptoCore（Sapphire Sleet／DangerousPassword／CryptoMimic）
  // =====================================================================
  DPRK.addPatch('cryptocore', {
    profiles: [
      P('mitre', 'G0082', 'APT38', ATT + 'G0082/',
        'ATT&CK 並無 CryptoCore 頁面，而是將 Microsoft 的 Sapphire Sleet 列為 APT38（G0082）的關聯名稱。頁面上假冒創投、假會議連結、AppleScript 等手法與本單位相符，但 G0082 也包含 SWIFT 銀行竊案等其他活動。',
        'ATT&CK has no CryptoCore page. It lists Microsoft\'s Sapphire Sleet as an associated name of APT38 (G0082). Procedures there such as fake venture capitalists, fake meeting links and AppleScript match this unit, but G0082 also includes SWIFT bank heists and other activity.'),
      P('malpedia', 'lazarus_group', 'Lazarus Group', MAL + 'lazarus_group',
        'Malpedia 將 CryptoCore、Sapphire Sleet、Alluring Pisces 全列為 Lazarus Group 的別名，並無獨立頁面。',
        'Malpedia lists CryptoCore, Sapphire Sleet and Alluring Pisces as Lazarus Group synonyms, with no separate page.'),
      seeAlso(P_ETDA_BLUE, 'ETDA 並無 CryptoCore 卡片，最接近的是 Bluenoroff 的卡片。卡片涵蓋範圍見',
        'ETDA has no CryptoCore card; the closest is its Bluenoroff card. What that card covers is under', 'apt38-bluenoroff')
    ],
    aliases: ['SnatchCrypto'],
    malware: [
      M('Tampered MetaMask extension', 'other', {},
        '被竄改的 MetaMask 錢包擴充功能，會暗中竄改轉帳的收款地址與金額，連使用硬體錢包的使用者也會受害。', 'A tampered MetaMask wallet extension that silently rewrites the recipient and amount of transfers, even for hardware-wallet users.', ['other-kaspersky-2022-snatchcrypto']),
      M('"Connection fix" scripts', 'downloader', {},
        '假冒創投召開視訊會議時故意讓畫面出錯，再傳送 .scpt（Mac）或 .vbs（Windows）「修復」腳本，實際下載惡意程式。', 'Posing as a VC, the actor stages a broken video call, then sends a .scpt (Mac) or .vbs (Windows) "fix" script that downloads malware.', ['other-microsoft-2024-11-cyberwarcon']),
      M('DangerousPassword droppers (LNK/CHM/OneNote/VHD/MSI)', 'downloader', {},
        '以捷徑檔、說明檔（CHM）、OneNote、虛擬硬碟或 MSI 安裝檔包裝的第一階段下載器。', 'First-stage downloaders packaged as shortcut files, Windows Help (CHM), OneNote, virtual disks or MSI installers.', ['other-jpcert-2023-dangerouspassword'])
    ],
    ttps: [
      T('T1566.001', '網路釣魚：魚叉式網路釣魚附件', 'Phishing: Spearphishing Attachment',
        '寄出偽裝成創投簡報、投資協議的文件或含捷徑檔的壓縮檔。', 'Sends documents disguised as VC pitch decks or investment agreements, or archives with shortcut files.', ['other-kaspersky-2022-snatchcrypto', 'other-jpcert-2023-dangerouspassword']),
      T('T1221', '範本注入', 'Template Injection',
        'Word 文件以遠端範本注入（CVE-2017-0199）載入 VBA 巨集，再執行 PowerShell 或 VBS。', 'Word documents use remote template injection (CVE-2017-0199) to load VBA macros that run PowerShell or VBS.', ['other-kaspersky-2022-snatchcrypto']),
      T('T1176.001', '軟體擴充功能：瀏覽器擴充功能', 'Software Extensions: Browser Extensions',
        '替換 MetaMask 擴充功能的 background.js，從本機資料夾載入竄改版。', 'Replaces MetaMask\'s background.js and loads the tampered extension from a local folder.', ['other-kaspersky-2022-snatchcrypto']),
      T('T1218.001', '系統二進位檔代理執行：已編譯 HTML 檔', 'System Binary Proxy Execution: Compiled HTML File',
        '經 LinkedIn 送出內含 CHM 說明檔的 RAR，開啟後即執行外部 MSI。', 'Sends RARs containing CHM help files via LinkedIn. Opening one runs an external MSI.', ['other-jpcert-2023-dangerouspassword']),
      T('T1218.007', '系統二進位檔代理執行：Msiexec', 'System Binary Proxy Execution: Msiexec',
        '以 MSI 安裝檔下載第二個 MSI 並回傳主機資訊。', 'Uses MSI installers to fetch a second MSI and send host details back.', ['other-jpcert-2023-dangerouspassword']),
      T('T1059.002', '命令與指令碼直譯器：AppleScript', 'Command and Scripting Interpreter: AppleScript',
        '在 macOS 以 AppleScript 下載並執行後續程式，假會議的「修復」腳本也是 .scpt。', 'Uses AppleScript on macOS to download and run follow-on code. The fake meeting "fix" is also a .scpt.', ['other-jpcert-2023-dangerouspassword', 'other-microsoft-2024-11-cyberwarcon']),
      T('T1684.001', '社交工程：冒充', 'Social Engineering: Impersonation',
        '盜用知名創投的名稱與標誌冒充創投，或冒充招募人員，以投資或職缺為餌。', 'Impersonates recruiters or well-known venture capital firms, using the firms\' names and logos, and baits targets with investment or jobs.', ['other-kaspersky-2022-snatchcrypto', 'other-microsoft-2024-11-cyberwarcon', 'other-mitre-g0082']),
      T('T1657', '財務竊取', 'Financial Theft',
        'Microsoft 指出 Sapphire Sleet 在六個月內從多家公司竊取逾 1,000 萬美元加密貨幣。', 'Microsoft says Sapphire Sleet stole over US$10m in crypto from several companies in six months.', ['other-microsoft-2024-11-cyberwarcon'])
    ],
    intel: [
      I('2022-01-13', 'Kaspersky：BlueNoroff 的 SnatchCrypto 行動至少自 2017 年起鎖定加密貨幣新創，研究公司與員工後量身打造誘餌，並竄改 MetaMask 擴充功能。',
        'Kaspersky: BlueNoroff\'s SnatchCrypto campaign has targeted crypto start-ups since at least 2017 with tailored lures, and tampers with the MetaMask extension.', ['other-kaspersky-2022-snatchcrypto']),
      I('2023-05-12', 'JPCERT/CC：DangerousPassword（又稱 CryptoMimic、SnatchCrypto）自 2019 年 6 月起持續攻擊日本加密貨幣交易所。手法從捷徑檔擴大到 CHM、OneNote、VHD 與 macOS。',
        'JPCERT/CC: DangerousPassword (aka CryptoMimic, SnatchCrypto) has attacked Japanese crypto exchanges since June 2019, moving from shortcut files to CHM, OneNote, VHD and macOS.', ['other-jpcert-2023-dangerouspassword']),
      I('2024-11-22', 'Microsoft：Sapphire Sleet 冒充創投安排視訊會議，假裝連線失敗再傳「修復」腳本。Sapphire Sleet 也冒充 LinkedIn 招募者送出假技能測驗。',
        'Microsoft: Sapphire Sleet poses as VCs, fakes a failed video call and sends a "fix" script. It also poses as LinkedIn recruiters with fake skills tests.', ['other-microsoft-2024-11-cyberwarcon'])
    ],
    sources: ['other-mitre-g0082', 'other-malpedia-lazarus-group', 'other-etda-bluenoroff', 'other-kaspersky-2022-snatchcrypto', 'other-jpcert-2023-dangerouspassword', 'other-microsoft-2024-11-cyberwarcon']
  });

  // =====================================================================
  // APT38 / Bluenoroff（歷史名稱）
  // =====================================================================
  DPRK.addPatch('apt38-bluenoroff', {
    profiles: [P_MITRE_APT38,
      seeAlso(P_MAL_LAZ, 'Malpedia 並無單獨的 APT38 或 Bluenoroff 頁面，兩者均列為 Lazarus Group 的別名。頁面涵蓋範圍見',
        'Malpedia has no separate APT38 or Bluenoroff page; both are listed as Lazarus Group synonyms. What that page covers is under', 'lazarus'),
      P_ETDA_BLUE],
    aliases: ['BeagleBoyz', 'NICKEL GLADSTONE', 'TA444', 'Black Alicanto'],
    malware: [
      M('DYEPACK', 'tool', { malpedia: 'win.dyepack' },
        '竄改 SWIFT 交易紀錄與報表的工具，用於掩蓋詐騙轉帳。', 'A tool that alters SWIFT records and reports to hide fraudulent transfers.', ['other-mitre-g0082', 'other-malpedia-lazarus-group']),
      M('FASTCash', 'other', { malpedia: 'aix.fastcash' },
        '在銀行支付交換主機（AIX）上偽造 ATM 提款核准的惡意程式。', 'Malware on banks\' payment switch servers (AIX) that fakes ATM cash-out approvals.', ['other-malpedia-lazarus-group']),
      M('Hermes', 'ransomware', { malpedia: 'win.hermes' },
        'ATT&CK 記載 APT38 以 Hermes 勒索軟體加密檔案（AES-256），常用於擾亂調查。', 'ATT&CK records APT38 encrypting files with Hermes ransomware (AES-256), often as a distraction.', ['other-mitre-g0082', 'other-malpedia-lazarus-group']),
      M('BOOTWRECK', 'wiper', { malpedia: 'win.bootwreck' },
        '清除主開機紀錄（MBR）的抹除程式，竊案後用於破壞現場。', 'An MBR wiper used to wreck systems after a heist.', ['other-mitre-g0082', 'other-malpedia-lazarus-group']),
      M('NESTEGG', 'backdoor', { malpedia: 'win.nestegg' },
        '僅在記憶體中執行的後門，可上傳與下載檔案。', 'A memory-resident backdoor that uploads and downloads files.', ['other-mitre-g0082', 'other-malpedia-lazarus-group']),
      M('ECCENTRICBANDWAGON', 'tool', { mitre: 'S0593' },
        '記錄鍵盤與擷取螢幕的偵察工具。', 'A reconnaissance tool that logs keystrokes and captures screens.', ['other-mitre-g0082']),
      M('HOPLIGHT', 'backdoor', { malpedia: 'win.hoplight', mitre: 'S0376' },
        '代理型後門，ATT&CK 同時列於 APT38 與 Lazarus 名下。', 'A proxy backdoor listed under both APT38 and Lazarus in ATT&CK.', ['other-mitre-g0082']),
      M('KillDisk', 'wiper', { mitre: 'S0607' },
        '覆寫磁碟的抹除工具。', 'A disk-wiping tool.', ['other-mitre-g0082'])
    ],
    ttps: [
      T('T1565.001', '資料操縱：儲存資料操縱', 'Data Manipulation: Stored Data Manipulation',
        '以 DYEPACK 竄改 SWIFT 相關資料庫紀錄。', 'Alters SWIFT-related database records with DYEPACK.', ['other-mitre-g0082']),
      T('T1565.002', '資料操縱：傳輸中資料操縱', 'Data Manipulation: Transmitted Data Manipulation',
        '在傳輸途中改寫 SWIFT 訊息。', 'Alters SWIFT messages in transit.', ['other-mitre-g0082']),
      T('T1561.002', '磁碟抹除：磁碟結構抹除', 'Disk Wipe: Disk Structure Wipe',
        '以 BOOTWRECK 清除 MBR，讓電腦無法開機。', 'Wipes the MBR with BOOTWRECK so machines cannot boot.', ['other-mitre-g0082']),
      T('T1486', '加密資料以造成衝擊', 'Data Encrypted for Impact',
        '以 Hermes 勒索軟體加密檔案。', 'Encrypts files with Hermes ransomware.', ['other-mitre-g0082']),
      T('T1189', '路過式入侵', 'Drive-by Compromise',
        '入侵目標常去的網站發動水坑攻擊，藉此取得初始存取。', 'Uses watering-hole attacks for initial access, compromising sites the targets visit.', ['other-mitre-g0082']),
      T('T1505.003', '伺服器軟體元件：Web Shell', 'Server Software Component: Web Shell',
        '在伺服器上放置 web shell 長期常駐。', 'Plants web shells on servers for persistence.', ['other-mitre-g0082']),
      T('T1070.004', '清除跡證：刪除檔案', 'Indicator Removal: File Deletion',
        '以 CLOSESHAVE 安全刪除檔案並清理痕跡。', 'Securely deletes files and cleans up with CLOSESHAVE.', ['other-mitre-g0082']),
      T('T1056.001', '輸入擷取：鍵盤側錄', 'Input Capture: Keylogging',
        '以 KEYLIME 記錄鍵盤輸入。', 'Logs keystrokes with KEYLIME.', ['other-mitre-g0082']),
      T('T1195.001', '供應鏈入侵：入侵軟體相依套件與開發工具', 'Supply Chain Compromise: Compromise Software Dependencies and Development Tools',
        'ATT&CK 記載在 Axios 與 Mastra 等 npm 套件中植入惡意相依套件。', 'ATT&CK records malicious dependencies injected into npm packages such as Axios and Mastra.', ['other-mitre-g0082']),
      T('T1657', '財務竊取', 'Financial Theft',
        '自約 2014 年起在至少 38 國竊取銀行、加密貨幣交易所、SWIFT 端點與 ATM 的資金。', 'Since about 2014 has stolen from banks, crypto exchanges, SWIFT endpoints and ATMs in at least 38 countries.', ['other-mitre-g0082'])
    ],
    sources: ['other-mitre-g0082', 'other-malpedia-lazarus-group', 'other-etda-bluenoroff']
  });

  // =====================================================================
  // Kimsuky（APT43／Emerald Sleet）
  // =====================================================================
  var S_KIM = ['other-mitre-g0094', 'other-malpedia-kimsuky'];
  DPRK.addPatch('kimsuky', {
    profiles: [
      P('mitre', 'G0094', 'Kimsuky', ATT + 'G0094/',
        'ATT&CK 的 Kimsuky（G0094）將 APT43、Emerald Sleet、Velvet Chollima、THALLIUM、TA427、Springtail 等均列為關聯名稱，範圍大致等同 Kimsuky。但頁面並未區分出同屬 63 研究所的 TA408 與 Konni。',
        'ATT&CK\'s Kimsuky (G0094) lists APT43, Emerald Sleet, Velvet Chollima, THALLIUM, TA427, Springtail and others as associated names. It roughly matches Kimsuky but does not separate TA408 and Konni, which also sit under the 63 Research Center.'),
      P('malpedia', 'kimsuky', 'Kimsuky', MAL + 'kimsuky',
        'Malpedia 的 Kimsuky 頁面（別名 APT43、Emerald Sleet、Springtail、RGB-D5 等），掛有 BabyShark、AppleSeed、Troll Stealer、Gomir 等家族。',
        'Malpedia\'s Kimsuky page (aka APT43, Emerald Sleet, Springtail, RGB-D5 and more), with families such as BabyShark, AppleSeed, Troll Stealer and Gomir.'),
      P('etda', 'Kimsuky', 'Kimsuky, Velvet Chollima', ETDA + 'Kimsuky%2C%20Velvet%20Chollima',
        'ETDA 卡片將 Proofpoint 的 TA406 與 TA427 均列為 Kimsuky 別名，但依 2025 年的多邊制裁監督報告，TA406 對應的是 Konni。',
        'The ETDA card lists Proofpoint\'s TA406 and TA427 as Kimsuky aliases, but following the 2025 multilateral sanctions-monitoring report, TA406 corresponds to Konni.')
    ],
    aliases: ['Black Banshee', 'Springtail', 'Sparkling Pisces', 'TA427', 'ARCHIPELAGO', 'SharpTongue', 'Earth Kumiho'],
    malware: [
      M('BabyShark', 'downloader', { malpedia: 'win.babyshark', mitre: 'S0414' },
        '以 VBS／HTA 寫成的第一階段惡意程式，常藏在釣魚文件中。', 'A VBS/HTA first-stage implant often hidden in phishing documents.', S_KIM),
      M('AppleSeed', 'backdoor', { malpedia: 'win.appleseed', mitre: 'S0622' },
        '長期使用的後門，可竊取檔案、擷取螢幕與記錄鍵盤。', 'A long-running backdoor that steals files, takes screenshots and logs keystrokes.', S_KIM),
      M('Gold Dragon', 'downloader', { mitre: 'S0249' },
        '下載後續模組並蒐集系統資訊的惡意程式。', 'Malware that fetches further modules and gathers system information.', ['other-mitre-g0094']),
      M('FlowerPower', 'other', { malpedia: 'ps1.flowerpower' },
        '以 PowerShell 寫成的偵察與竊密腳本。', 'A PowerShell reconnaissance and data-theft script.', ['other-malpedia-kimsuky', 'other-etda-kimsuky']),
      M('Troll Stealer', 'stealer', { aliases: ['TrollAgent'], malpedia: 'win.troll_stealer', mitre: 'S1196' },
        '竊取檔案、螢幕與瀏覽器資料，並會複製南韓政府 GPKI 憑證資料夾。這個程式藏在南韓營建業公會網站要求下載的安全軟體安裝檔中。', 'Steals files, screenshots and browser data and copies the South Korean government GPKI certificate folder. It shipped inside security-software installers that a construction association\'s site required users to download.', S_KIM.concat('other-symantec-2024-gomir')),
      M('GoBear', 'backdoor', { mitre: 'S1197' },
        '以 Go 寫成的 Windows 後門，曾以合法公司的程式碼簽章憑證簽署。', 'A Go-based Windows backdoor once signed with a legitimate company\'s code-signing certificate.', ['other-mitre-g0094', 'other-symantec-2024-gomir']),
      M('Gomir', 'backdoor', { malpedia: 'elf.gomir', mitre: 'S1198' },
        'GoBear 的 Linux 版本，2024 年由 Symantec 發現。', 'The Linux version of GoBear, found by Symantec in 2024.', S_KIM.concat('other-symantec-2024-gomir')),
      M('TRANSLATEXT', 'stealer', { mitre: 'S1201' },
        '偽裝成 Chrome 翻譯擴充功能的竊密程式，從公開部落格讀取設定與指令。', 'A stealer posing as a Chrome translation extension that reads its configuration and commands from a public blog.', ['other-mitre-g0094']),
      M('KGH_SPY', 'tool', { mitre: 'S0526' },
        '模組化的偵察、竊密與後門工具組。', 'A modular toolkit for reconnaissance, data theft and backdoor access.', ['other-mitre-g0094']),
      M('Grease', 'tool', { malpedia: 'win.grease' },
        '新增隱藏的 Windows 管理員帳號，以便透過遠端桌面（RDP）長期進出。', 'Adds a hidden Windows admin account for ongoing Remote Desktop (RDP) access.', S_KIM),
      M('QuasarRAT', 'rat', { mitre: 'S0262' },
        '公開的開源遠端存取木馬，ATT&CK 記載 Kimsuky 透過 ClickFix 誘餌投放。', 'A public open-source RAT. ATT&CK records Kimsuky delivering it through ClickFix lures.', ['other-mitre-g0094'])
    ],
    ttps: [
      T('T1204.004', '使用者執行：惡意複製貼上', 'User Execution: Malicious Copy and Paste',
        '以 ClickFix 手法誘騙受害者自行將惡意指令貼至 PowerShell 執行。', 'Uses ClickFix lures that trick victims into pasting malicious commands into PowerShell themselves.', ['other-mitre-g0094']),
      T('T1036.007', '偽裝：雙重副檔名', 'Masquerading: Double File Extension',
        '將捷徑檔命名為「.pdf.lnk」，看似 PDF。', 'Names shortcut files ".pdf.lnk" so they look like PDFs.', ['other-mitre-g0094']),
      T('T1027.012', '混淆檔案或資訊：LNK 圖示走私', 'Obfuscated Files or Information: LNK Icon Smuggling',
        '將腳本藏在捷徑檔的圖示位置欄位，並以空白填充隱藏真正的執行目標。', 'Hides script execution in the shortcut\'s icon-location field and pads the target field to hide it.', ['other-mitre-g0094']),
      T('T1111', '多重要素驗證攔截', 'Multi-Factor Authentication Interception',
        '以自製工具攔截一次性密碼，繞過兩步驟驗證。', 'Uses a custom tool to capture one-time passwords and get past two-factor logins.', ['other-mitre-g0094']),
      T('T1056.003', '輸入擷取：網頁入口擷取', 'Input Capture: Web Portal Capture',
        '架設假的 Google 登入頁收集帳密。', 'Collects credentials typed into a fake Google login page.', ['other-mitre-g0094']),
      T('T1557', '中間人攻擊', 'Adversary-in-the-Middle',
        '以修改過的 PHProxy 檢視受害者與網站之間的流量。', 'Uses a modified PHProxy to inspect traffic between victims and websites.', ['other-mitre-g0094']),
      T('T1564.002', '隱藏痕跡：隱藏使用者', 'Hide Artifacts: Hidden Users',
        '修改登錄檔，讓新增的帳號不出現在登入畫面。', 'Edits the registry so a newly created account is hidden from the login screen.', ['other-mitre-g0094']),
      T('T1588.003', '取得能力：程式碼簽章憑證', 'Obtain Capabilities: Code Signing Certificates',
        '竊取有效的程式碼簽章憑證來簽署惡意程式與植入器。', 'Stole a valid code-signing certificate to sign malware and droppers.', ['other-mitre-g0094', 'other-symantec-2024-gomir']),
      T('T1102.001', '網路服務：死信投遞解析', 'Web Service: Dead Drop Resolver',
        'TRANSLATEXT 從公開部落格取得設定與指令。', 'TRANSLATEXT pulls its configuration and commands from a public blog.', ['other-mitre-g0094']),
      T('T1682', '查詢公開 AI 服務', 'Query Public AI Services',
        '利用大型語言模型找出研究北韓與核武議題的智庫、機關與專家，並撰寫釣魚內容。Microsoft 已停用其帳號。', 'Used large language models to find think tanks, agencies and experts on North Korea and nuclear issues, and to draft phishing content. Microsoft disabled the accounts.', ['other-mitre-g0094', 'other-microsoft-2024-02-ai-threat-actors']),
      T('T1059.005', '命令與指令碼直譯器：Visual Basic', 'Command and Scripting Interpreter: Visual Basic',
        '以 VB 下載後續程式，巨集會在受害者於誘餌文件中打字時觸發。', 'Uses VB to download payloads, with macros that fire when the victim types into a lure document.', ['other-mitre-g0094'])
    ],
    intel: [
      I('2024-02-14', 'Microsoft：Emerald Sleet（Kimsuky）冒充學術機構與 NGO 套取北韓政策見解，並利用大型語言模型從事偵察、撰寫釣魚信與研究 Follina 漏洞。',
        'Microsoft: Emerald Sleet (Kimsuky) poses as academic institutions and NGOs to extract views on North Korea policy, and used LLMs for reconnaissance, phishing drafts and research into the Follina flaw.', ['other-microsoft-2024-02-ai-threat-actors']),
      I('2024-05-16', 'Symantec：Springtail（Kimsuky）新增 Linux 後門 Gomir。先前的 Troll Stealer 藏在南韓營建業公會網站要求安裝的軟體中，屬於供應鏈式手法。',
        'Symantec: Springtail (Kimsuky) added the Linux backdoor Gomir. The earlier Troll Stealer was hidden in software that a construction association\'s site required users to install, a supply-chain-style approach.', ['other-symantec-2024-gomir'])
    ],
    sources: ['other-mitre-g0094', 'other-malpedia-kimsuky', 'other-etda-kimsuky', 'other-symantec-2024-gomir', 'other-microsoft-2024-02-ai-threat-actors']
  });

  // =====================================================================
  // TA408（Cerium／Ruby Sleet）
  // =====================================================================
  DPRK.addPatch('ta408', {
    profiles: [
      P('malpedia', 'ruby_sleet', 'Ruby Sleet', MAL + 'ruby_sleet',
        'ATT&CK 並無 TA408、Cerium 或 Ruby Sleet 的組織頁面。Malpedia 的 Ruby Sleet（別名 CERIUM）頁面是最接近的對應，但該頁面將 Ruby Sleet 連結至國家保衛省，2025 年的多邊制裁監督報告則將 TA408 列於 63 研究所之下。頁面目前未列出任何惡意程式家族。另外 Proofpoint 本身的「TA408」是 Kimsuky 的分支，命名來源不同，對應僅供參考。',
        'ATT&CK has no group page for TA408, Cerium or Ruby Sleet. Malpedia\'s Ruby Sleet page (aka CERIUM) is the closest match, but it links Ruby Sleet to the Ministry of State Security, whereas the 2025 multilateral sanctions-monitoring report places TA408 under the 63 Research Center. The page lists no malware families yet. Proofpoint\'s own "TA408" is a Kimsuky subset under a different naming scheme, so treat the mapping as tentative.'),
      seeAlso(P_ETDA_APT37, 'ETDA 將 Cerium（TA408 的別名）列於 APT37 的卡片中。卡片涵蓋範圍見',
        'ETDA lists Cerium (an alias of TA408) on its APT37 card. What that card covers is under', 'apt37')
    ],
    aliases: ['Ruby Sleet'],
    malware: [
      M('Backdoored VPN clients and installers', 'other', {},
        '植入後門的 VPN 用戶端與合法軟體安裝檔，並以從受害者竊得的憑證簽章。', 'Backdoored VPN clients and legitimate installers, signed with certificates stolen from victims.', ['other-microsoft-2024-11-cyberwarcon']),
      M('Trojanised VeraPort', 'other', {},
        '2023 年 12 月被替換成惡意版本的南韓 VeraPort 軟體，會連線至攻擊者伺服器。', 'A South Korean VeraPort build swapped for a malicious version in December 2023 that called out to attacker servers.', ['other-microsoft-2024-11-cyberwarcon'])
    ],
    ttps: [
      T('T1566', '網路釣魚', 'Phishing',
        '2020 年以新冠疫情為主題、冒充世界衛生組織（WHO）寄出魚叉式釣魚信，鎖定疫苗研發公司。', 'In 2020 sent COVID-themed spear-phishing posing as the World Health Organization to vaccine developers.', ['other-microsoft-2020-11-cerium']),
      T('T1684.001', '社交工程：冒充', 'Social Engineering: Impersonation',
        '冒充 WHO 等可信機構，提高收件人開信的機率。', 'Impersonates trusted bodies such as the WHO to get recipients to engage.', ['other-microsoft-2020-11-cerium']),
      T('T1195.002', '供應鏈入侵：入侵軟體供應鏈', 'Supply Chain Compromise: Compromise Software Supply Chain',
        '2023 年 12 月入侵南韓營建公司，將合法的 VeraPort 替換為惡意版本。', 'In December 2023 compromised a South Korean construction firm and replaced legitimate VeraPort with a malicious build.', ['other-microsoft-2024-11-cyberwarcon']),
      T('T1588.003', '取得能力：程式碼簽章憑證', 'Obtain Capabilities: Code Signing Certificates',
        '從受害者手中竊取合法的程式碼簽章憑證。', 'Steals legitimate code-signing certificates from victims.', ['other-microsoft-2024-11-cyberwarcon']),
      T('T1553.002', '破壞信任控制：程式碼簽章', 'Subvert Trust Controls: Code Signing',
        '以竊得的憑證簽署惡意程式，使其看似可信。', 'Signs malware with the stolen certificates so it looks trustworthy.', ['other-microsoft-2024-11-cyberwarcon']),
      T('T1592.002', '蒐集受害者主機資訊：軟體', 'Gather Victim Host Information: Software',
        '事先研究目標使用哪些軟體，再針對該軟體開發客製工具。', 'Researches which software targets use and builds custom capabilities for it.', ['other-microsoft-2024-11-cyberwarcon']),
      T('T1204.002', '使用者執行：惡意檔案', 'User Execution: Malicious File',
        '散布被植入後門的 VPN 用戶端與安裝檔，待使用者自行安裝。', 'Distributes backdoored VPN clients and installers for users to install themselves.', ['other-microsoft-2024-11-cyberwarcon'])
    ],
    intel: [
      I('2020-11-13', 'Microsoft：Cerium 與 ZINC 等北韓組織鎖定加拿大、法國、印度、南韓、美國七家新冠疫苗與療法研發公司。Cerium 冒充 WHO 寄出疫情主題釣魚信。',
        'Microsoft: Cerium, ZINC and others targeted seven COVID-19 vaccine and treatment companies in Canada, France, India, South Korea and the US. Cerium posed as the WHO in COVID-themed phishing.', ['other-microsoft-2020-11-cerium']),
      I('2024-11-22', 'Microsoft：Ruby Sleet（即 CERIUM）已成功入侵航太與國防單位，以竊得的憑證簽署惡意程式，並在 2023 年 12 月發動 VeraPort 供應鏈攻擊。',
        'Microsoft: Ruby Sleet (CERIUM) has compromised aerospace and defence organisations, signs malware with stolen certificates and ran a VeraPort supply-chain attack in December 2023.', ['other-microsoft-2024-11-cyberwarcon'])
    ],
    sources: ['other-malpedia-ruby-sleet', 'other-etda-apt37', 'other-microsoft-2020-11-cerium', 'other-microsoft-2024-11-cyberwarcon']
  });

  // =====================================================================
  // Konni（TA406／Opal Sleet）
  // =====================================================================
  var S_KON = ['other-mitre-s0356'];
  DPRK.addPatch('konni', {
    profiles: [
      P('mitre', 'S0356', 'KONNI', 'https://attack.mitre.org/software/S0356/',
        'ATT&CK 並無 Konni 的「組織」頁面，僅有同名惡意程式 KONNI（S0356）的軟體頁面。該頁指出僅有部分證據將這個惡意程式連結至 APT37，也未列出使用組織。2025 年的多邊制裁監督報告則將 Konni 列於 63 研究所之下。',
        'ATT&CK has no Konni group page, only a software page for the KONNI malware (S0356). That page says only some evidence links the malware to APT37, and it lists no group. The 2025 multilateral sanctions-monitoring report places Konni under the 63 Research Center.'),
      P('malpedia', 'osmium', 'Opal Sleet', MAL + 'osmium',
        'Malpedia 的頁面名稱是 Microsoft 的 Opal Sleet（別名 Konni、OSMIUM、Vedalia），描述為與 APT37 有關。頁面未列出惡意程式家族，KONNI 家族另見 win.konni。',
        'Malpedia\'s page is titled with Microsoft\'s Opal Sleet (aka Konni, OSMIUM, Vedalia) and describes it as linked to APT37. No families are attached, and the KONNI family is filed separately as win.konni.'),
      seeAlso(P_ETDA_APT37, 'ETDA 將 Konni 與 Opal Sleet 列於 APT37 的卡片中。卡片涵蓋範圍見',
        'ETDA lists Konni and Opal Sleet on its APT37 card. What that card covers is under', 'apt37')
    ],
    aliases: ['Opal Sleet', 'OSMIUM', 'Vedalia'],
    malware: [
      M('KONNI', 'rat', { malpedia: 'win.konni', mitre: 'S0356' },
        '自 2014 年起使用的遠端存取木馬，可側錄鍵盤、擷取螢幕、竊取瀏覽器帳密與剪貼簿，鎖定俄羅斯、東亞、歐洲與中東的政治相關目標。', 'A RAT in use since 2014 that logs keys, takes screenshots and steals browser credentials and clipboard data. It is aimed at political targets in Russia, East Asia, Europe and the Middle East.', ['other-mitre-s0356', 'other-malpedia-apt37']),
      M('NOKKI', 'rat', { malpedia: 'win.nokki', mitre: 'S0353' },
        '與 KONNI 共用大量程式碼的新家族，名稱即為將 KONNI 的 N、K 對調。2018 年以俄文政治題材誘餌出現。', 'A family sharing much code with KONNI, whose name swaps KONNI\'s Ns and Ks. It was seen in 2018 with Russian-language political lures.', ['other-unit42-2018-nokki', 'other-mitre-g0094'])
    ],
    ttps: [
      T('T1566.001', '網路釣魚：魚叉式網路釣魚附件', 'Phishing: Spearphishing Attachment',
        '寄送含惡意巨集的 Word 文件散布 KONNI。', 'Delivers KONNI via spear-phishing emails carrying malicious Word documents.', S_KON),
      T('T1204.002', '使用者執行：惡意檔案', 'User Execution: Malicious File',
        '誘騙收件人啟用附件中的巨集。', 'Relies on recipients enabling macros in the attachment.', S_KON.concat('other-unit42-2018-nokki')),
      T('T1598', '網路釣魚以蒐集資訊', 'Phishing for Information',
        'Proofpoint 指出 TA406 甚少使用惡意程式，主要以釣魚收集帳密，對象是外交政策專家、記者與 NGO。', 'Proofpoint says TA406 rarely uses malware and mostly phishes for credentials from foreign-policy experts, journalists and NGOs.', ['other-proofpoint-2021-ta406']),
      T('T1548.002', '濫用提權控制機制：繞過使用者帳戶控制', 'Abuse Elevation Control Mechanism: Bypass User Account Control',
        '以權杖冒用與 RPC 方式繞過 UAC，即使設為「一律通知」也有效。', 'Bypasses UAC via token impersonation and an RPC method, even at the AlwaysNotify setting.', S_KON),
      T('T1134.004', '存取權杖操縱：父行程 PID 偽造', 'Access Token Manipulation: Parent PID Spoofing',
        '借工作管理員的控制代碼偽造新 cmd 行程的父行程。', 'Uses a handle to Task Manager to spoof the parent of a new cmd process.', S_KON),
      T('T1546.015', '事件觸發執行：COM 劫持', 'Event Triggered Execution: Component Object Model Hijacking',
        '修改 ComSysApp 服務，使其載入惡意 DLL。', 'Modifies the ComSysApp service to load a malicious DLL.', S_KON),
      T('T1036.004', '偽裝：偽裝工作或服務', 'Masquerading: Masquerade Task or Service',
        '將自身偽裝成 xmlProv 網路佈建服務。', 'Poses as the xmlProv Network Provisioning service.', S_KON),
      T('T1056.001', '輸入擷取：鍵盤側錄', 'Input Capture: Keylogging',
        'KONNI 具鍵盤側錄功能。', 'KONNI can log keystrokes.', S_KON),
      T('T1555.003', '密碼儲存區的認證資料：網頁瀏覽器', 'Credentials from Password Stores: Credentials from Web Browsers',
        '竊取 Firefox、Chrome、Opera 的使用者設定檔與帳密。', 'Steals Firefox, Chrome and Opera profiles containing credentials.', S_KON),
      T('T1048.003', '經由替代協定外洩：未加密的非 C2 協定', 'Exfiltration Over Alternative Protocol: Exfiltration Over Unencrypted Non-C2 Protocol',
        '以 FTP 外傳偵察資料，早期 NOKKI 也以 FTP 通訊。', 'Exfiltrates reconnaissance data over FTP. Early NOKKI also used FTP.', S_KON.concat('other-unit42-2018-nokki')),
      T('T1547.001', '開機或登入自動啟動執行：登錄檔 Run 機碼／啟動資料夾', 'Boot or Logon Autostart Execution: Registry Run Keys / Startup Folder',
        '在啟動資料夾放置捷徑或寫入 Run 機碼常駐。', 'Persists with Startup-folder shortcuts or Run registry keys.', S_KON.concat('other-unit42-2018-nokki'))
    ],
    intel: [
      I('2021-11-15', 'Proofpoint：TA406 是外界統稱 Kimsuky、Thallium、Konni Group 的活動之一，2021 年上半年幾乎每週發動釣魚。除了間諜活動，TA406 也涉及加密貨幣詐騙與性勒索。',
        'Proofpoint: TA406 is one of the actors behind activity publicly called Kimsuky, Thallium and Konni Group. It phished almost weekly in early 2021 and, beyond espionage, engaged in crypto scams and sextortion.', ['other-proofpoint-2021-ta406']),
      I('2018-09-27', 'Unit 42：發現與 KONNI 同一批操作者的新家族 NOKKI，以柬埔寨文與俄文政治題材誘餌鎖定歐亞與東南亞，並借用被入侵的南韓伺服器。',
        'Unit 42: found NOKKI, a new family from the same operators as KONNI, using Cambodian and Russian political lures against Eurasia and Southeast Asia via compromised South Korean servers.', ['other-unit42-2018-nokki'])
    ],
    sources: ['other-mitre-s0356', 'other-malpedia-opal-sleet', 'other-etda-apt37', 'other-proofpoint-2021-ta406', 'other-unit42-2018-nokki']
  });

  // =====================================================================
  // Andariel（APT45／Onyx Sleet／Silent Chollima）
  // =====================================================================
  var S_AND = ['other-mitre-g0138'];
  DPRK.addPatch('andariel', {
    profiles: [
      P('mitre', 'G0138', 'Andariel', ATT + 'G0138/',
        'ATT&CK 的 Andariel（G0138），關聯名稱 Silent Chollima、PLUTONIUM、Onyx Sleet，所指即為這個群組。頁面指出 Andariel 被視為 Lazarus 的子集合，隸屬偵察總局。',
        'ATT&CK\'s Andariel (G0138), with associated names Silent Chollima, PLUTONIUM and Onyx Sleet, matches this group. The page calls it a subset of Lazarus attributed to the RGB.'),
      P('malpedia', 'silent_chollima', 'Silent Chollima', MAL + 'silent_chollima',
        'Malpedia 的 Andariel 資料收錄於「Silent Chollima」頁面，列有 Maui、TigerRAT、Dtrack、MagicRAT 等 20 多個家族。/actor/andariel 反而導向 Lazarus 總頁。',
        'Malpedia keeps Andariel under its "Silent Chollima" page, while /actor/andariel redirects to the Lazarus umbrella. The Silent Chollima page lists 20-plus families such as Maui, TigerRAT, Dtrack and MagicRAT.'),
      P('etda', 'Andariel', 'Subgroup: Andariel, Silent Chollima', ETDA + 'Subgroup%3A%20Andariel%2C%20Silent%20Chollima',
        'ETDA 將 Andariel 視為 Lazarus 的子群組，別名含 Stonefly、APT45、Jumpy Pisces。',
        'ETDA treats Andariel as a Lazarus subgroup, with aliases including Stonefly, APT45 and Jumpy Pisces.')
    ],
    aliases: ['Stonefly', 'TDrop2'],
    malware: [
      M('Maui', 'ransomware', { malpedia: 'win.maui' },
        '2021–2022 年用於攻擊美國醫療機構的勒索軟體，由操作者手動執行加密。', 'Ransomware used against US healthcare providers in 2021–2022, run manually by an operator.', ['other-cisa-aa22-187a', 'other-malpedia-silent-chollima']),
      M('H0lyGh0st', 'ransomware', {},
        'Sekoia 歸於 Andariel 的自製勒索軟體。Microsoft 則以另一個與 Onyx Sleet 共用基礎設施的叢集 Storm-0530 追蹤。', 'Custom ransomware Sekoia attributes to Andariel. Microsoft tracks it under Storm-0530, a cluster sharing infrastructure with Onyx Sleet.', ['other-sekoia-2026-beyond-lazarus', 'other-microsoft-2024-07-onyx-sleet']),
      M('SHATTEREDGLASS', 'ransomware', { malpedia: 'win.shatteredglass' },
        'Mandiant 對疑似 APT45 叢集所用勒索軟體的命名。', 'Mandiant\'s name for ransomware used by suspected APT45 clusters.', ['mandiant-2024-apt45', 'other-malpedia-silent-chollima']),
      M('TigerRAT', 'rat', { malpedia: 'win.tiger_rat' },
        '2020 年起使用的遠端存取木馬，可竊資、側錄鍵盤與錄製螢幕。', 'A RAT in use since 2020 that steals data, logs keys and records the screen.', ['other-microsoft-2024-07-onyx-sleet', 'other-malpedia-silent-chollima']),
      M('SmallTiger', 'backdoor', {},
        'C++ 後門，在橫向移動時以 DLL 形式投放，鎖定南韓國防與製造業。', 'A C++ backdoor delivered as a DLL during lateral movement, aimed at South Korean defence and manufacturing.', ['other-microsoft-2024-07-onyx-sleet']),
      M('ValidAlpha', 'backdoor', { aliases: ['BlackRAT'] },
        '以 Go 寫成的後門，至少自 2023 年用於能源、國防與工程目標。', 'A Go backdoor used since at least 2023 against energy, defence and engineering targets.', ['other-microsoft-2024-07-onyx-sleet']),
      M('Dora RAT', 'rat', {},
        '以 Go 寫成的遠端存取木馬，AhnLab 2024 年 5 月公開。', 'A Go-based RAT disclosed by AhnLab in May 2024.', ['other-microsoft-2024-07-onyx-sleet']),
      M('Dtrack', 'rat', { malpedia: 'win.dtrack', mitre: 'S0567' },
        '偵察與遠端存取木馬，Microsoft 觀察到 2019 年 9 月至 2024 年 1 月間使用。', 'A reconnaissance RAT Microsoft observed in use from September 2019 to January 2024.', ['other-microsoft-2024-07-onyx-sleet', 'other-malpedia-silent-chollima']),
      M('MagicRAT', 'rat', { malpedia: 'win.magic_rat', mitre: 'S1182' },
        '以 Qt 框架寫成的遠端存取木馬，Malpedia 同時列於 Lazarus 與 Silent Chollima 名下。', 'A RAT built on the Qt framework. Malpedia lists it under both Lazarus and Silent Chollima.', ['other-malpedia-silent-chollima']),
      M('Rifdoor', 'backdoor', { malpedia: 'win.rifdoor', mitre: 'S0433' },
        '早期的遠端存取木馬，ATT&CK 列為 Andariel 使用的軟體。', 'An early RAT that ATT&CK lists as Andariel software.', ['other-mitre-g0138', 'other-malpedia-silent-chollima']),
      M('Sliver', 'tool', {},
        '開源的紅隊滲透框架，2023 年 10 月至 2024 年 6 月用於攻擊航太與國防單位。', 'An open-source red-team framework used against aerospace and defence targets from October 2023 to June 2024.', ['other-microsoft-2024-07-onyx-sleet'])
    ],
    ttps: [
      T('T1189', '路過式入侵', 'Drive-by Compromise',
        '水坑攻擊常搭配零時差漏洞，僅感染特定 IP 範圍內的訪客。', 'Runs watering-hole attacks, often with zero-days, that only infect visitors in chosen IP ranges.', S_AND),
      T('T1203', '利用用戶端執行', 'Exploitation for Client Execution',
        '利用多個 ActiveX 漏洞（包括零時差）執行程式碼。', 'Exploits many ActiveX flaws, including zero-days, to run code.', S_AND),
      T('T1590.005', '蒐集受害者網路資訊：IP 位址', 'Gather Victim Network Information: IP Addresses',
        '將水坑攻擊限縮於特定 IP 位址範圍。', 'Restricts watering-hole attacks to specific IP ranges.', S_AND),
      T('T1027.003', '混淆檔案或資訊：隱寫術', 'Obfuscated Files or Information: Steganography',
        '將惡意執行檔藏在 PNG 圖片中。', 'Hides malicious executables inside PNG images.', S_AND),
      T('T1566.001', '網路釣魚：魚叉式網路釣魚附件', 'Phishing: Spearphishing Attachment',
        '寄出含惡意 Word 或 Excel 附件的釣魚信。', 'Sends spear-phishing emails with malicious Word or Excel attachments.', S_AND),
      T('T1027.002', '混淆檔案或資訊：軟體加殼', 'Obfuscated Files or Information: Software Packing',
        '以 Themida、VMProtect 等商用加殼工具保護惡意程式。', 'Packs malware with commercial packers such as Themida and VMProtect.', ['other-microsoft-2024-07-onyx-sleet']),
      T('T1036.001', '偽裝：無效的程式碼簽章', 'Masquerading: Invalid Code Signature',
        '以冒用 Tableau Software 名義的無效憑證簽署惡意程式。', 'Signs malware with invalid certificates impersonating Tableau Software.', ['other-microsoft-2024-07-onyx-sleet']),
      T('T1588.002', '取得能力：工具', 'Obtain Capabilities: Tool',
        '使用 Sliver、Ngrok、masscan 及遠端管理與 SOCKS 代理等現成工具。', 'Uses off-the-shelf tools such as Sliver, Ngrok, masscan, remote-management and SOCKS proxy tools.', ['other-microsoft-2024-07-onyx-sleet']),
      T('T1588.001', '取得能力：惡意程式', 'Obtain Capabilities: Malware',
        '使用 gh0st RAT 等公開可得的遠端存取木馬。', 'Uses publicly available RATs such as gh0st RAT.', S_AND),
      T('T1005', '本機系統資料', 'Data from Local System',
        '從受害主機大量收集檔案。南韓當局 2023 年指出，Andariel 從國防承包商竊取了逾 1.2 TB 資料。', 'Collects large volumes of files from victims. South Korean authorities said in 2023 it took over 1.2 TB from defence contractors.', S_AND.concat('other-microsoft-2024-07-onyx-sleet'))
    ],
    intel: [
      I('2024-07-25', 'Microsoft：Onyx Sleet 近年改以漏洞利用為主，鎖定印度、南韓、美國的軍事、國防與科技業。利用對象包括 Log4j、ActiveMQ、Confluence、PaperCut、TeamCity 的漏洞，以及針對南韓軟體自製的漏洞利用程式。',
        'Microsoft: Onyx Sleet now relies mainly on exploits against military, defence and tech targets in India, South Korea and the US. These include exploits for Log4j, ActiveMQ, Confluence, PaperCut and TeamCity, plus custom exploits for South Korean software.', ['other-microsoft-2024-07-onyx-sleet']),
      I('2024-07-26', 'Mandiant：APT45 是自 2009 年活躍的北韓組織，從間諜活動擴展到牟利，疑似自行開發勒索軟體。在北韓組織中，APT45 最常被觀察到攻擊包括核電廠在內的關鍵基礎設施。',
        'Mandiant: APT45, active since 2009, has expanded from espionage to profit, likely developed ransomware, and is the DPRK group most often seen targeting critical infrastructure, including nuclear plants.', ['mandiant-2024-apt45']),
      I('2026-09-07', 'Sekoia：Andariel 兼具竊取資金與間諜任務，前者使用 Maui、H0lyGh0st 勒索軟體。Andariel 在 2024 年曾與 Play 勒索軟體集團合作。',
        'Sekoia: Andariel combines financial theft, using Maui and H0lyGh0st ransomware, with espionage. It collaborated with the Play ransomware group in 2024.', ['other-sekoia-2026-beyond-lazarus'])
    ],
    sources: ['other-mitre-g0138', 'other-malpedia-silent-chollima', 'other-etda-andariel', 'other-microsoft-2024-07-onyx-sleet', 'mandiant-2024-apt45']
  });

  // =====================================================================
  // APT37（ScarCruft／Reaper／InkySquid）
  // =====================================================================
  var S_37 = ['other-mitre-g0067'];
  DPRK.addPatch('apt37', {
    profiles: [
      P('mitre', 'G0067', 'APT37', ATT + 'G0067/',
        'ATT&CK 的 APT37（G0067），關聯名稱 ScarCruft、Reaper、InkySquid、Group123、Ricochet Chollima，所指即為這個群組。頁面也提醒，有研究者將 APT37 的活動歸於 Lazarus 名下。',
        'ATT&CK\'s APT37 (G0067), with associated names ScarCruft, Reaper, InkySquid, Group123 and Ricochet Chollima, matches this group. The page notes some researchers report its activity under the Lazarus name.'),
      P('malpedia', 'apt37', 'APT37', MAL + 'apt37',
        'Malpedia 的 APT37 頁面列有 RokRAT、Chinotto、BLUELIGHT、KoSpy 等家族，也將 KONNI、NOKKI 列於此頁。2025 年的多邊制裁監督報告則將 Konni 列為另一個單位。',
        'Malpedia\'s APT37 page carries RokRAT, Chinotto, BLUELIGHT, KoSpy and other families, and also files KONNI and NOKKI there. The 2025 multilateral sanctions-monitoring report lists Konni as a separate unit.'),
      P_ETDA_APT37
    ],
    aliases: ['Group123', 'TEMP.Reaper', 'APT-C-28', 'Moldy Pisces', 'Venus 121'],
    malware: [
      M('ROKRAT', 'rat', { malpedia: 'win.rokrat', mitre: 'S0240' },
        'APT37 最具代表性的遠端存取木馬，以雲端服務作為指揮通道，常藏在韓文 HWP 文件中。', 'APT37\'s signature RAT, which uses cloud services for command and control and often arrives in Korean HWP documents.', ['other-mitre-g0067', 'other-malpedia-apt37']),
      M('Chinotto', 'backdoor', { malpedia: 'win.chinotto' },
        '有 PowerShell、Windows 與 Android 版本的後門，用於監控脫北者、記者與人權運動者。Android 版會竊取通訊錄、簡訊、通話紀錄與錄音。', 'A backdoor with PowerShell, Windows and Android versions used to spy on defectors, journalists and activists. The Android version takes contacts, SMS, call logs and audio.', ['other-kaspersky-2021-chinotto', 'other-malpedia-apt37']),
      M('Dolphin', 'backdoor', {},
        '以 Google Drive 為指揮通道的後門，僅投放給經 BLUELIGHT 篩選過的對象，並能降低受害者 Google 帳號的安全設定。', 'A backdoor that uses Google Drive for command and control, deployed only to victims pre-selected via BLUELIGHT. It can weaken the victim\'s Google account security settings.', ['other-eset-2022-dolphin', 'other-etda-apt37']),
      M('BLUELIGHT', 'backdoor', { malpedia: 'win.bluelight', mitre: 'S0657' },
        '2021 年經南韓北韓新聞網站水坑攻擊投放的第一階段後門。', 'A first-stage backdoor delivered through a 2021 watering hole on a South Korean North Korea-focused news site.', ['other-mitre-g0067', 'other-eset-2022-dolphin']),
      M('GOLDBACKDOOR', 'backdoor', { malpedia: 'win.goldbackdoor' },
        'APT37 使用的後門，Malpedia 列於其名下。', 'A backdoor Malpedia lists under APT37.', ['other-malpedia-apt37', 'other-etda-apt37']),
      M('KevDroid', 'rat', { malpedia: 'apk.kevdroid' },
        'Android 遠端存取木馬。', 'An Android RAT.', ['other-malpedia-apt37', 'other-etda-apt37']),
      M('KoSpy', 'other', { malpedia: 'apk.kospy' },
        'Android 間諜程式，Malpedia 列於 APT37 名下。', 'Android spyware Malpedia lists under APT37.', ['other-malpedia-apt37']),
      M('NavRAT', 'rat', { mitre: 'S0247' },
        '以電子郵件服務作為指揮通道的遠端存取木馬。ATT&CK 列於 APT37 名下，Malpedia 則列於 Kimsuky 名下，歸屬有分歧。', 'A RAT using email services for command and control. ATT&CK lists it under APT37 while Malpedia files it under Kimsuky, so attribution differs.', ['other-mitre-g0067', 'other-malpedia-kimsuky']),
      M('Final1stspy', 'downloader', { malpedia: 'win.final1stspy', mitre: 'S0355' },
        '用於投放 DOGCALL 等後續程式的下載器。', 'A downloader used to drop follow-on implants such as DOGCALL.', ['other-mitre-g0067', 'other-malpedia-apt37']),
      M('DOGCALL', 'backdoor', { mitre: 'S0213' },
        '以雲端儲存服務通訊的後門。', 'A backdoor that communicates through cloud storage services.', ['other-mitre-g0067'])
    ],
    ttps: [
      T('T1566.001', '網路釣魚：魚叉式網路釣魚附件', 'Phishing: Spearphishing Attachment',
        '寄出夾帶惡意韓文 HWP 文件的釣魚信，有時盜用受害者熟人的 Facebook 或電子郵件帳號寄信。', 'Sends spear-phishing with malicious Korean HWP files, sometimes from hijacked Facebook or email accounts of the victim\'s acquaintances.', S_37.concat('other-kaspersky-2021-chinotto')),
      T('T1189', '路過式入侵', 'Drive-by Compromise',
        '入侵南韓網站發動水坑攻擊。2021 年曾利用 Internet Explorer 漏洞，感染北韓專題新聞網站的訪客。', 'Compromises South Korean websites as watering holes. In 2021 it used an Internet Explorer exploit against visitors to a North Korea-focused news site.', S_37.concat('other-eset-2022-dolphin')),
      T('T1102.002', '網路服務：雙向通訊', 'Web Service: Bidirectional Communication',
        '以社群網站與雲端服務作為指揮通道，例如 Dolphin 以 Google Drive 接收指令、傳回資料。', 'Uses social networks and cloud services for command and control. Dolphin, for example, uses Google Drive both ways.', S_37.concat('other-eset-2022-dolphin')),
      T('T1027.003', '混淆檔案或資訊：隱寫術', 'Obfuscated Files or Information: Steganography',
        '將 shellcode 藏在寄給使用者的圖片中。', 'Hides shellcode inside images sent to users.', S_37),
      T('T1123', '音訊擷取', 'Audio Capture',
        '以 SOUNDWAVE 工具錄下麥克風聲音，Android 版 Chinotto 也會錄音。', 'Records the microphone with the SOUNDWAVE utility. Android Chinotto also records audio.', S_37.concat('other-kaspersky-2021-chinotto')),
      T('T1559.002', '行程間通訊：動態資料交換', 'Inter-Process Communication: Dynamic Data Exchange',
        '利用 Office 的 DDE 功能執行指令與惡意 VBS。', 'Uses Office DDE to run commands and a malicious VBS file.', S_37),
      T('T1055', '行程注入', 'Process Injection',
        '將 ROKRAT 注入 cmd.exe 行程。', 'Injects ROKRAT into the cmd.exe process.', S_37),
      T('T1561.002', '磁碟抹除：磁碟結構抹除', 'Disk Wipe: Disk Structure Wipe',
        '使用覆寫 MBR 的破壞性惡意程式，抹除後重新開機。', 'Uses destructive malware that overwrites the MBR, then reboots the system.', S_37),
      T('T1120', '週邊裝置探索', 'Peripheral Device Discovery',
        '以藍牙蒐集工具列舉連接的裝置。', 'Enumerates connected devices with a Bluetooth harvester.', S_37),
      T('T1036.001', '偽裝：無效的程式碼簽章', 'Masquerading: Invalid Code Signature',
        '以自稱騰訊公司的無效憑證簽署惡意程式。', 'Signs malware with an invalid certificate claiming to be from a Tencent company.', S_37)
    ],
    intel: [
      I('2021-11-29', 'Kaspersky：ScarCruft 監控脫北者、北韓新聞記者與人權運動者，使用 Windows、Android 與 PowerShell 三種版本的 Chinotto。ScarCruft 也盜用熟人帳號寄送釣魚信。',
        'Kaspersky: ScarCruft spies on defectors, journalists covering North Korea and human-rights activists with Windows, Android and PowerShell versions of Chinotto, phishing from hijacked acquaintances\' accounts.', ['other-kaspersky-2021-chinotto']),
      I('2022-11-30', 'ESET：ScarCruft 以水坑攻擊投放 BLUELIGHT，再對挑選過的對象部署以 Google Drive 通訊的新後門 Dolphin。',
        'ESET: ScarCruft used a watering hole to deliver BLUELIGHT, then deployed the new Google Drive-based backdoor Dolphin to selected victims.', ['other-eset-2022-dolphin'])
    ],
    sources: ['other-mitre-g0067', 'other-malpedia-apt37', 'other-etda-apt37', 'other-kaspersky-2021-chinotto', 'other-eset-2022-dolphin']
  });

  // =====================================================================
  // Moonstone Sleet（Storm-1789）
  // =====================================================================
  var S_MS = ['other-mitre-g1036', 'other-microsoft-2024-moonstone'];
  DPRK.addPatch('moonstone-sleet', {
    profiles: [
      P('mitre', 'G1036', 'Moonstone Sleet', ATT + 'G1036/',
        'ATT&CK 有獨立的 Moonstone Sleet 頁面（G1036，別名 Storm-1789），所指即為這個群組。頁面指出 Moonstone Sleet 到 2023 年前與 Lazarus 高度重疊，之後工具與手法分道揚鑣。',
        'ATT&CK has a dedicated Moonstone Sleet page (G1036, aka Storm-1789) that matches this group. It says the group overlapped heavily with Lazarus until about 2023, after which its tools and tradecraft diverged.'),
      P('malpedia', 'lazarus_group', 'Lazarus Group', MAL + 'lazarus_group',
        'Malpedia 並無獨立頁面：/actor/moonstone_sleet 會導向 Lazarus Group，Moonstone Sleet 僅為其中一個別名。',
        'Malpedia has no separate page: /actor/moonstone_sleet resolves to Lazarus Group, where Moonstone Sleet is just one synonym.'),
      P('etda', 'Moonstone Sleet', 'Moonstone Sleet', ETDA + 'Moonstone%20Sleet',
        'ETDA 有獨立卡片（別名 Storm-1789、Datadog 的 Stressed Pungsan），首見於 2023 年。',
        'ETDA has a dedicated card (aka Storm-1789 and Datadog\'s Stressed Pungsan), first seen in 2023.')
    ],
    aliases: ['Stressed Pungsan'],
    malware: [
      M('FakePenny', 'ransomware', {},
        'Moonstone Sleet 自製的勒索軟體，含載入器與加密器。曾在一次攻擊後勒索 660 萬美元比特幣。', 'Moonstone Sleet\'s own ransomware, made up of a loader and an encryptor. After one attack it demanded US$6.6m in bitcoin.', ['other-microsoft-2024-moonstone']),
      M('Qilin', 'ransomware', { aliases: ['Agenda'], mitre: 'S1242' },
        '勒索軟體即服務（RaaS）。2025 年 2 月底起 Moonstone Sleet 在少數攻擊中使用，此為該組織首次使用他人開發的勒索軟體。', 'Ransomware-as-a-service. From late February 2025 Moonstone Sleet used it in a few attacks, its first use of ransomware built by someone else.', ['other-mitre-g1036', 'other-bleepingcomputer-2025-03-qilin']),
      M('SplitLoader', 'loader', {},
        '多階段植入器與載入器，搭配被竄改的 PuTTY 使用。', 'A multi-stage dropper and loader used with the trojanised PuTTY.', S_MS),
      M('YouieLoader', 'loader', { aliases: ['YouieLoad'] },
        '在記憶體中執行後續程式、會建立惡意服務並蒐集瀏覽器與使用者資訊的載入器。', 'A loader that runs payloads in memory, creates malicious services and gathers browser and user information.', S_MS),
      M('DeTankWar', 'other', { aliases: ['DeFiTankWar', 'DeTankZone', 'TankWarsZone'] },
        '功能完整、確實可玩的坦克遊戲，以區塊鏈遊戲專案名義散布，實際夾帶惡意程式。', 'A fully playable tank game pitched as a blockchain game project, carrying malware.', S_MS),
      M('Trojanised PuTTY', 'other', {},
        '被竄改的 PuTTY 終端機程式，與一個 url.txt 一起打包寄給目標。', 'A tampered PuTTY terminal client shipped in a zip with a url.txt file.', S_MS),
      M('Malicious npm packages', 'other', {},
        '在假「技能測驗」中要求安裝的 npm 套件，會從 LSASS 竊取帳密。', 'npm packages pushed in fake "skills tests" that steal credentials from LSASS.', ['other-microsoft-2024-moonstone'])
    ],
    ttps: [
      T('T1195.002', '供應鏈入侵：入侵軟體供應鏈', 'Supply Chain Compromise: Compromise Software Supply Chain',
        'ATT&CK 將散布被竄改的 PuTTY 歸為此技術。', 'ATT&CK classes the distribution of a trojanised PuTTY build under this technique.', ['other-mitre-g1036']),
      T('T1566.003', '網路釣魚：透過服務進行魚叉式網路釣魚', 'Phishing: Spearphishing via Service',
        '在 LinkedIn、Telegram 與接案平台以假公司名義接觸目標，傳送被竄改的軟體。', 'Contacts targets on LinkedIn, Telegram and freelancing sites in the name of fake companies, sending trojanised software.', S_MS),
      T('T1585.001', '建立帳戶：社群媒體帳戶', 'Establish Accounts: Social Media Accounts',
        '建立假人設與社群帳號接觸受害者。', 'Creates fake personas and social media accounts to reach victims.', S_MS),
      T('T1583.001', '取得基礎設施：網域', 'Acquire Infrastructure: Domains',
        '註冊網域打造 StarGlow Ventures、C.C. Waterfall 等假公司。', 'Registers domains to build fake companies such as StarGlow Ventures and C.C. Waterfall.', S_MS),
      T('T1598.003', '網路釣魚以蒐集資訊：魚叉式網路釣魚連結', 'Phishing for Information: Spearphishing Link',
        '在信件中放入追蹤像素，確認哪些人開啟信件。', 'Puts tracking pixels in emails to see who engaged.', S_MS),
      T('T1003.001', '作業系統認證資料傾印：LSASS 記憶體', 'OS Credential Dumping: LSASS Memory',
        '從 LSASS 記憶體取出帳密，也會使用 Mimikatz、Procdump。', 'Pulls credentials from LSASS memory, also using Mimikatz and Procdump.', S_MS),
      T('T1053.005', '排程工作：排程工作', 'Scheduled Task/Job: Scheduled Task',
        '初始感染時以排程工作執行程式。', 'Uses scheduled tasks to run programs during initial infection.', ['other-mitre-g1036']),
      T('T1569.002', '系統服務：服務執行', 'System Services: Service Execution',
        '以 YouieLoader、SplitLoader 建立惡意服務執行程式。', 'Uses YouieLoader and SplitLoader to create malicious services.', ['other-mitre-g1036']),
      T('T1587.001', '開發能力：惡意程式', 'Develop Capabilities: Malware',
        '自行開發惡意程式，包括偽裝成遊戲的投放機制。', 'Builds its own malware, including a delivery mechanism disguised as a game.', ['other-mitre-g1036'])
    ],
    intel: [
      I('2024-05-28', 'Microsoft：Moonstone Sleet 以假公司、竄改的 PuTTY、坦克遊戲與 npm 套件鎖定軟體業、教育業與國防航太業，並以 FakePenny 勒索 660 萬美元。',
        'Microsoft: Moonstone Sleet uses fake companies, trojanised PuTTY, a tank game and npm packages against software, education and defence/aerospace targets, and demanded US$6.6m with FakePenny.', ['other-microsoft-2024-moonstone']),
      I('2025-03-07', 'Microsoft（BleepingComputer 報導）：Moonstone Sleet 自 2025 年 2 月底起在少數組織部署 Qilin 勒索軟體。',
        'Microsoft (via BleepingComputer): since late February 2025 Moonstone Sleet has deployed Qilin ransomware at a limited number of organisations.', ['other-bleepingcomputer-2025-03-qilin'])
    ],
    sources: ['other-mitre-g1036', 'other-malpedia-lazarus-group', 'other-etda-moonstone-sleet', 'other-bleepingcomputer-2025-03-qilin']
  });

  // =====================================================================
  // Contagious Interview（DeceptiveDevelopment／Famous Chollima 部分）
  // =====================================================================
  var S_CI = ['other-mitre-g1052'];
  DPRK.addPatch('contagious-interview', {
    profiles: [
      P('mitre', 'G1052', 'Contagious Interview', ATT + 'G1052/',
        'ATT&CK 有獨立的 Contagious Interview 頁面（G1052，2025 年新增），所指即為這個群組。關聯名稱為 DeceptiveDevelopment、Tenacious Pungsan、DEV#POPPER、PurpleBravo、TAG-121、Gwisin Gang。',
        'ATT&CK has a dedicated Contagious Interview page (G1052, added in 2025) with associated names DeceptiveDevelopment, Tenacious Pungsan, DEV#POPPER, PurpleBravo, TAG-121 and Gwisin Gang, matching this group.'),
      P('malpedia', 'contagious_interview', 'Contagious Interview', MAL + 'contagious_interview',
        'Malpedia 有獨立的 Contagious Interview 頁面，但目前未列出惡意程式家族。BeaverTail、InvisibleFerret 等家族均列於 WageMole 頁面。',
        'Malpedia has a dedicated Contagious Interview page but no families attached yet. BeaverTail, InvisibleFerret and the rest are filed under its WageMole page.'),
      seeAlso(P_MAL_WAGEMOLE, 'Contagious Interview 的惡意程式家族在 Malpedia 上歸於 WageMole 頁面。頁面涵蓋範圍見',
        'On Malpedia, Contagious Interview\'s malware families are filed on the WageMole page. What that page covers is under', 'wagemole'),
      P_ETDA_CI
    ],
    aliases: ['Gwisin Gang', 'TAG-121', 'ClickFake Interview'],
    malware: [
      M('BeaverTail', 'stealer', { malpedia: 'js.beavertail', mitre: 'S1246' },
        '第一階段竊密兼下載器，藏在 npm 套件或假視訊軟體中，會竊取瀏覽器帳密與加密貨幣錢包，再下載 InvisibleFerret。2024 年起出現以 Qt 改寫的版本，可同時編譯 Windows 與 macOS 版。', 'First-stage stealer and downloader hidden in npm packages or fake video-call apps. It takes browser credentials and crypto wallets, then fetches InvisibleFerret. Since 2024 there is a Qt rewrite that builds for both Windows and macOS.', ['other-mitre-g1052', 'other-malpedia-wagemole', 'other-unit42-2024-10-contagious-interview']),
      M('InvisibleFerret', 'backdoor', { malpedia: 'py.invisibleferret', mitre: 'S1245' },
        '跨平台 Python 後門：鍵盤側錄、剪貼簿竊取、瀏覽器帳密與信用卡資料竊取，並安裝 AnyDesk 維持遠端控制。', 'A cross-platform Python backdoor with keylogging, clipboard theft, browser credential and card theft, and AnyDesk installation for remote access.', ['other-mitre-g1052', 'other-malpedia-wagemole', 'other-eset-2025-deceptivedevelopment']),
      M('OtterCookie', 'stealer', { malpedia: 'js.otter_cookie' },
        'JavaScript 惡意程式，ETDA 與 Malpedia 均列為本活動使用的工具。', 'JavaScript malware listed by both ETDA and Malpedia as a tool of this campaign.', ['other-malpedia-wagemole', 'other-etda-contagious-interview']),
      M('GolangGhost', 'backdoor', { malpedia: 'win.golangghost', aliases: ['WeaselStore'] },
        '以 Go 寫成、支援 Windows 與 macOS 的後門，見於 2025 年 ClickFake Interview：可遠端控制、傳檔與竊取 Chrome 資料。ESET 稱之為 WeaselStore，指出其為以 Go 寫成的跨平台竊密程式，又稱 GolangGhost 與 FlexibleFerret。', 'A Go backdoor for Windows and macOS seen in the 2025 ClickFake Interview wave. It offers remote control, file transfer and Chrome data theft. ESET calls it WeaselStore, a multiplatform infostealer written in Go that is also called GolangGhost and FlexibleFerret.', ['other-sekoia-2025-clickfake', 'other-malpedia-wagemole', 'other-eset-2025-09-25-deceptivedevelopment']),
      M('FrostyFerret', 'stealer', { malpedia: 'osx.frostyferret' },
        'macOS 竊密程式，顯示假的 Chrome 提示騙取系統密碼，再傳送至 Dropbox。', 'A macOS stealer that shows a fake Chrome prompt for the system password and sends it to Dropbox.', ['other-sekoia-2025-clickfake', 'other-malpedia-wagemole']),
      M('PylangGhost', 'rat', { malpedia: 'py.pylangghost' },
        'GolangGhost 的 Python 版本，ETDA 列為本活動工具。', 'A Python counterpart of GolangGhost, listed by ETDA as a tool of this campaign.', ['other-malpedia-wagemole', 'other-etda-contagious-interview']),
      M('FlexibleFerret', 'other', { malpedia: 'osx.flexibleferret', aliases: ['WeaselStore'] },
        'macOS 惡意程式家族，Malpedia 列於同一組工具中。ESET 將 WeaselStore、GolangGhost 與 FlexibleFerret 視為同一家族，對 macOS 版未另取名稱。', 'A macOS malware family Malpedia files with the same toolset. ESET treats WeaselStore, GolangGhost and FlexibleFerret as one family and gives the macOS version no separate name.', ['other-malpedia-wagemole', 'other-eset-2025-09-25-deceptivedevelopment']),
      M('HexEval Loader', 'loader', { mitre: 'S1249' },
        'ATT&CK 列為本組織使用的載入器。', 'A loader ATT&CK lists as used by this group.', ['other-mitre-g1052']),
      M('XORIndex Loader', 'loader', { mitre: 'S1248' },
        'ATT&CK 列為本組織使用的載入器。', 'A loader ATT&CK lists as used by this group.', ['other-mitre-g1052'])
    ],
    ttps: [
      T('T1204.002', '使用者執行：惡意檔案', 'User Execution: Malicious File',
        '要求應徵者在面試中修改或執行 GitHub／GitLab／Bitbucket 上的「程式考題」專案。惡意碼藏在長註解之後，位於編輯器畫面外。', 'Asks candidates to fix or run a "coding test" project on GitHub, GitLab or Bitbucket during an interview. The malicious code sits after a long comment, off-screen in most editors.', S_CI.concat('other-eset-2025-deceptivedevelopment')),
      T('T1585.001', '建立帳戶：社群媒體帳戶', 'Establish Accounts: Social Media Accounts',
        '建立假的 LinkedIn 與 Telegram 招募者帳號。', 'Creates fake LinkedIn and Telegram recruiter accounts.', S_CI),
      T('T1593.003', '搜尋公開網站／網域：程式碼儲存庫', 'Search Open Websites/Domains: Code Repositories',
        '在 GitHub 上尋找並接觸開發者。', 'Finds and approaches developers on GitHub.', S_CI),
      T('T1608.001', '部署能力：上傳惡意程式', 'Stage Capabilities: Upload Malware',
        '將惡意 payload 放在程式碼儲存庫作為誘餌。', 'Hosts malicious payloads in code repositories as lures.', S_CI),
      T('T1036', '偽裝', 'Masquerading',
        '將 BeaverTail 包裝成 MiroTalk、FreeConference 等視訊會議軟體或驅動程式。', 'Disguises BeaverTail as video-call apps such as MiroTalk and FreeConference, or as drivers.', S_CI.concat('other-unit42-2024-10-contagious-interview')),
      T('T1059.007', '命令與指令碼直譯器：JavaScript', 'Command and Scripting Interpreter: JavaScript',
        '以 Node.js 腳本執行下載器，BeaverTail 最初即為藏在 npm 套件中的 JavaScript。', 'Runs downloaders through Node.js scripts. BeaverTail began as JavaScript hidden in npm packages.', S_CI.concat('other-unit42-2023-11')),
      T('T1059.006', '命令與指令碼直譯器：Python', 'Command and Scripting Interpreter: Python',
        'InvisibleFerret 以 Python 撰寫並安裝所需模組。', 'InvisibleFerret is written in Python and installs the modules it needs.', S_CI),
      T('T1555.001', '密碼儲存區的認證資料：Keychain', 'Credentials from Password Stores: Keychain',
        '部分版本會傾印 macOS keychain。', 'Some variants dump the macOS keychain.', S_CI),
      T('T1567.002', '經由網路服務外洩：外洩至雲端儲存', 'Exfiltration Over Web Service: Exfiltration to Cloud Storage',
        '將竊得的密碼傳送至 Dropbox。', 'Sends stolen passwords to Dropbox.', S_CI.concat('other-sekoia-2025-clickfake')),
      T('T1571', '非標準連接埠', 'Non-Standard Port',
        'BeaverTail 與 InvisibleFerret 透過 TCP 1224 埠與指揮伺服器通訊。', 'BeaverTail and InvisibleFerret talk to their servers over TCP port 1224.', S_CI.concat('other-unit42-2023-11')),
      T('T1219.002', '遠端存取工具：遠端桌面軟體', 'Remote Access Tools: Remote Desktop Software',
        '入侵後下載 AnyDesk 維持存取。', 'Downloads AnyDesk for post-compromise access.', S_CI.concat('other-eset-2025-deceptivedevelopment')),
      T('T1657', '財務竊取', 'Financial Theft',
        '以 BeaverTail 與 InvisibleFerret 竊取加密貨幣錢包與信用卡資料。', 'Steals crypto-wallet credentials and card data with BeaverTail and InvisibleFerret.', S_CI)
    ],
    intel: [
      I('2024-10-09', 'Unit 42：假招募者以「技術面試」誘騙求職者安裝假 MiroTalk 視訊軟體。BeaverTail 改以 Qt 撰寫，可鎖定的錢包擴充功能從 9 個增至 13 個。',
        'Unit 42: fake recruiters use "technical interviews" to get job seekers to install a fake MiroTalk app. BeaverTail was rewritten in Qt and now targets 13 wallet extensions, up from nine.', ['other-unit42-2024-10-contagious-interview']),
      I('2025-02-20', 'ESET：DeceptiveDevelopment 至少自 2023 年 11 月起冒充招募者鎖定自由接案的開發者，主要目的是竊取加密貨幣，次要可能是間諜活動。',
        'ESET: since at least November 2023 DeceptiveDevelopment has posed as recruiters to target freelance developers, mainly to steal crypto and possibly for espionage.', ['other-eset-2025-deceptivedevelopment']),
      I('2025-03-31', 'Sekoia：「ClickFake Interview」延續 Contagious Interview，改用 ClickFix 手法，先顯示假的相機錯誤，再要求貼上指令。目標也轉向中心化交易所的非技術職位應徵者。',
        'Sekoia: "ClickFake Interview" continues Contagious Interview using ClickFix, which shows a fake camera error and asks for a pasted command. It also shifts to non-technical roles at centralised exchanges.', ['other-sekoia-2025-clickfake'])
    ],
    sources: ['other-mitre-g1052', 'other-malpedia-contagious-interview', 'other-malpedia-wagemole', 'other-etda-contagious-interview', 'other-unit42-2024-10-contagious-interview', 'other-eset-2025-deceptivedevelopment', 'other-sekoia-2025-clickfake']
  });

  // =====================================================================
  // Wagemole（冒名應徵遠端工作）
  // =====================================================================
  DPRK.addPatch('wagemole', {
    profiles: [P_MAL_WAGEMOLE,
      seeAlso(P_ETDA_CI, 'ETDA 將 Wagemole 與 Contagious Interview 合併為同一張卡片。卡片涵蓋範圍見',
        'ETDA places Wagemole and Contagious Interview on a single card. What that card covers is under', 'contagious-interview')],
    aliases: [],
    ttps: [
      T('T1585.001', '建立帳戶：社群媒體帳戶', 'Establish Accounts: Social Media Accounts',
        '經營看似活躍多年的 GitHub 個人頁與作品集，連在履歷上，幾乎與真人帳號無法分辨。', 'Maintains GitHub profiles with long activity histories, linked from résumés and nearly indistinguishable from real accounts.', ['other-unit42-2023-11']),
      T('T1589', '蒐集受害者身分資訊', 'Gather Victim Identity Information',
        '外洩檔案中有被盜的美國永久居民卡掃描檔。這些人也設法購買或借用高評價的接案平台帳號。', 'Leaked files include a scanned stolen US permanent-resident card. The actors also tried to buy or borrow high-reputation freelance accounts.', ['other-unit42-2023-11']),
      T('T1683.001', '產生內容：文字內容', 'Generate Content: Written Content',
        '準備多國身分的履歷、常見面試問答與自我介紹稿，每個身分搭配不同的美國 VoIP 電話號碼。', 'Prepares résumés for personas of many nationalities, interview Q&A and self-introduction scripts, each with its own US VoIP number.', ['other-unit42-2023-11']),
      T('T1588.007', '取得能力：人工智慧', 'Obtain Capabilities: Artificial Intelligence',
        '以 AI 換臉工具製作履歷與個人頁照片，並試用變聲軟體。', 'Uses AI face-swap tools for résumé and profile photos and experiments with voice-changing software.', ['other-microsoft-2024-11-cyberwarcon'])
    ],
    intel: [
      I('2023-11-21', 'Unit 42：Wagemole 以偽造或盜用的身分應徵美國等地企業的遠端 IT 職缺。外洩檔案顯示 2022 年 8 至 12 月的活動，Unit 42 以高信心歸因北韓。',
        'Unit 42: Wagemole applies for remote IT jobs in the US and elsewhere with fake or stolen identities. Leaked files show activity from August to December 2022, attributed to North Korea with high confidence.', ['other-unit42-2023-11'])
    ],
    sources: ['other-malpedia-wagemole', 'other-etda-contagious-interview']
  });

  // =====================================================================
  // IT 工作者單位（Jasper Sleet／UNC5267）
  // =====================================================================
  DPRK.addPatch('it-worker-unit-mid', {
    profiles: [
      P('malpedia', 'wagemole', 'WageMole', MAL + 'wagemole',
        'ATT&CK 並無北韓 IT 工作者（Jasper Sleet）的組織頁面。Malpedia 的 WageMole 頁面將 Mandiant 的 UNC5267、Famous Chollima 等 IT 工作者名稱合併在一起，是最接近的對應。但該頁面也混入了 Contagious Interview 的惡意程式。',
        'ATT&CK has no group page for DPRK IT workers (Jasper Sleet). Malpedia\'s WageMole page merges IT-worker names such as Mandiant\'s UNC5267 and Famous Chollima and is the closest match, though it also mixes in Contagious Interview malware.'),
      P('etda', 'Contagious Interview', 'Subgroup: Operation Contagious Interview', ETDA + 'Subgroup%3A%20Operation%20Contagious%20Interview',
        'ETDA 將 Microsoft 的 Jasper Sleet／Storm-0287 與 Mandiant 的 UNC5267 列於 Contagious Interview 卡片下。2025 年的多邊制裁監督報告則將 IT 工作者單位與這個惡意程式行動分開列出。',
        'ETDA lists Microsoft\'s Jasper Sleet / Storm-0287 and Mandiant\'s UNC5267 on its Contagious Interview card. The 2025 multilateral sanctions-monitoring report lists the IT-worker unit and that malware campaign separately.')
    ],
    aliases: ['UNC5267'],
    ttps: [
      T('T1200', '硬體新增', 'Hardware Additions',
        '在「筆電農場」使用 IP-KVM 裝置遠端操控寄到協助者住處的公司筆電。', 'Uses IP-based KVM devices in "laptop farms" to remotely operate company laptops shipped to facilitators.', ['mandiant-2024-unc5267']),
      T('T1090', '代理', 'Proxy',
        '透過 Astrill VPN 連線遠端管理工具，隱藏可能位於中國或北韓的真實位置。', 'Connects to remote-management tools via Astrill VPN to hide their true location, likely China or North Korea.', ['mandiant-2024-unc5267']),
      T('T1585.001', '建立帳戶：社群媒體帳戶', 'Establish Accounts: Social Media Accounts',
        '建立數百個假 GitHub 個人頁與作品集，以及假 LinkedIn 帳號接觸招募者。', 'Creates hundreds of fake GitHub profiles and portfolios and fake LinkedIn accounts to reach recruiters.', ['other-microsoft-2024-11-cyberwarcon']),
      T('T1588.007', '取得能力：人工智慧', 'Obtain Capabilities: Artificial Intelligence',
        '以 AI 換臉工具為履歷與個人頁製作照片。', 'Uses AI face-swap tools to make résumé and profile photos.', ['other-microsoft-2024-11-cyberwarcon']),
      T('T1657', '財務竊取', 'Financial Theft',
        '2024 年 10 月起，被解僱的 IT 工作者威脅公開原始碼與機密資料，向前雇主勒索。', 'Since October 2024, fired IT workers have threatened to leak source code and proprietary data to extort former employers.', ['other-gtig-2025-04-it-workers'])
    ],
    intel: [
      I('2024-09-24', 'Mandiant：UNC5267 是分散的 IT 工作者活動叢集，多在中國與俄羅斯。公司筆電一寄達即被安裝多套遠端管理工具，並以「滑鼠搖擺」軟體偽裝在線。',
        'Mandiant: UNC5267 is a decentralised IT-worker cluster mostly in China and Russia. New company laptops get several remote-admin tools right away, plus "mouse jiggler" software to look online.', ['mandiant-2024-unc5267']),
      I('2024-11-22', 'Microsoft：北韓已派出數千名 IT 工作者，構成「三重威脅」：賺取收入、接觸智慧財產，並可能竊資勒索。一個外洩儲存庫顯示，某小組至少賺得 37 萬美元。',
        'Microsoft: North Korea has sent out thousands of IT workers posing a "triple threat": revenue, access to IP and possible data theft and extortion. One leaked repository showed a team earning at least US$370,000.', ['other-microsoft-2024-11-cyberwarcon']),
      I('2025-04-02', 'Google GTIG：IT 工作者活動擴展到歐洲的德國、葡萄牙與英國，有人同時經營至少 12 個身分。2025 年 1 月起，他們開始鎖定採 BYOD（自帶裝置）的雇主。',
        'Google GTIG: IT-worker activity has spread to Europe: Germany, Portugal and the UK. One worker ran at least 12 personas, and from January 2025 they targeted employers with bring-your-own-device policies.', ['other-gtig-2025-04-it-workers'])
    ],
    sources: ['other-malpedia-wagemole', 'other-etda-contagious-interview', 'mandiant-2024-unc5267', 'other-gtig-2025-04-it-workers', 'other-microsoft-2024-11-cyberwarcon']
  });

  // =====================================================================
  // Bureau 121（Malpedia 把它列為 Lazarus 別名）／110 研究所
  // =====================================================================
  DPRK.addPatch('unit-121', {
    profiles: [
      P('malpedia', 'lazarus_group', 'Lazarus Group', MAL + 'lazarus_group',
        'ATT&CK 與 Malpedia 均無 121 局的獨立頁面，Malpedia 僅將「Bureau 121」「Unit 121」列為 Lazarus Group 的別名。這是命名歸檔，並非組織上的等號。',
        'Neither ATT&CK nor Malpedia has a separate page for Bureau 121. Malpedia merely lists "Bureau 121" and "Unit 121" as Lazarus Group synonyms. That is a filing choice, not an organisational equivalence.')
    ],
    sources: ['other-malpedia-lazarus-group']
  });

  DPRK.addPatch('rc-110', {
    intel: [
      I('2026-09-07', 'Sekoia 與 Kudelski Security：APT38 與 110 研究所有關。昔日的 Lazarus 已拆成 TEMP.Hermit、Citrine Sleet、CryptoCore、Jade Sleet、Moonstone Sleet、Famous Chollima 六個子群。',
        'Sekoia and Kudelski Security: APT38 is associated with the 110 Research Institute. The former Lazarus umbrella has split into six sub-clusters: TEMP.Hermit, Citrine Sleet, CryptoCore, Jade Sleet, Moonstone Sleet and Famous Chollima.', ['other-sekoia-2026-beyond-lazarus'])
    ],
    sources: ['other-sekoia-2026-beyond-lazarus']
  });

  // =====================================================================
  // UNC3782（Mandiant／Google）：ATT&CK、Malpedia、ETDA 都沒有這個群集的頁面（2026-12-07 查證），
  // 所以不加 profiles，validator W09 的警告是誠實的缺口。這裡只補 Google 2025-02 報告的內容。
  // =====================================================================
  var S_3782 = ['other-gtig-2025-02-cybercrime'];
  DPRK.addPatch('unc3782', {
    intel: [
      I('2025-02-12', 'Google 威脅情報小組：UNC3782 是疑似北韓的行為者，至少自 2022 年起活動，同時從事針對加密貨幣產業的金融犯罪與間諜活動。間諜目標包括設法打擊加密貨幣犯罪的南韓組織，例如律師事務所及相關的政府與媒體單位。其鎖定的使用者分布於以太坊、比特幣、Arbitrum、Binance Smart Chain、Cronos、Polygon、TRON 與 Solana 等平台。',
        'Google Threat Intelligence Group: UNC3782 is a suspected North Korean actor, active since at least 2022, that carries out both financial crime against the cryptocurrency sector and espionage. Its espionage targets include South Korean organisations working against cryptocurrency crime, such as law firms and related government and media bodies. It has gone after users on Ethereum, Bitcoin, Arbitrum, Binance Smart Chain, Cronos, Polygon, TRON and Solana.', S_3782)
    ],
    targets: [
      { kind: 'sector', name: { zh: '打擊加密貨幣犯罪的南韓律師事務所、政府與媒體單位', en: 'South Korean law firms, government and media bodies working against cryptocurrency crime' }, sources: S_3782 }
    ],
    timeline: [
      { date: '2022', zh: 'Google 指出 UNC3782 至少自這一年起即在活動。', en: 'Google says UNC3782 has been active since at least this year.', sources: S_3782, confidence: 'reported' }
    ],
    sources: S_3782
  });
})();

/*
 * data/reorg.js — 2025–2026 年的機關改名與改組（偵察情報總局、國家情報局等）。
 * 只用 DPRK.addSources 以外的補充 API（addPatch、addFacts、addEntities、addCodenames、setKo），不改別人的檔。
 * 實體的正式名稱與 id 不變（rgb 仍為「偵察總局」、mss 仍為「國家保衛省」）；新名稱以 aliases、時間軸與情資表達。
 * mss、mps 的改名時間軸寫在 data/enrich.js（同一擁有者的既有條目），這裡只補別名。
 */
(function () {
  function T(zh, en) { return { zh: zh, en: en }; }
  function tl(date, zh, en, confidence, sources) { return { date: date, zh: zh, en: en, sources: sources, confidence: confidence }; }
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

  /* ---------- 偵察總局 → 偵察情報總局（2025-09 起） ---------- */
  DPRK.addFacts('rgb', {
    more: T('2025 年 9 月，北韓官方媒體首次出現「偵察情報總局」（정찰정보총국）的名稱。南韓統一部推定其為偵察總局擴大改編而成。2026 年 7 月，勞動黨中央軍事委員會決定進一步擴大其職能與任務。日本 2026 年版防衛白書與美國聯邦調查局 2026 年 10 月的公告均已採用新名稱。多數既有的制裁與研究文獻仍使用舊名，因此各處仍以「偵察總局」稱之。',
      'In September 2025 the name "General Reconnaissance Information Bureau" first appeared in North Korean state media. South Korea\'s Unification Ministry presumes it is an expanded reorganisation of the RGB. In July 2026 the party\'s Central Military Commission decided to widen its functions and missions further. Japan\'s 2026 defence white paper and an October 2026 FBI alert both use the new name. Most existing sanctions and research documents still use the old name, so the bureau is still called the RGB throughout.'),
    sources: ['other-ajunews-2025-09-15-grib', 'other-newsis-2026-07-10-grib', 'other-mod-japan-2026-dwp', 'other-fbi-psa-2026-10-13']
  });

  P('rgb', {
    aliases: [
      '정찰정보총국', '偵察情報總局', '偵察情報総局',
      'General Reconnaissance Information Bureau', 'General Reconnaissance and Intelligence Bureau',
      'Reconnaissance Information General Bureau', 'Reconnaissance and Intelligence General Bureau', 'GRIB'
    ],
    timeline: [
      tl('2025-09-13',
        '勞動黨中央軍事委員會副委員長朴正天的談話首次提到「偵察情報總局」，朝鮮中央通信於次日刊出。',
        'A statement by Pak Jong Chon, vice-chairman of the party\'s Central Military Commission, mentions the "General Reconnaissance Information Bureau" for the first time. KCNA carries it the next day.',
        'reported', ['other-ajunews-2025-09-15-grib', 'other-koreatimes-2025-09-15-grib']),
      tl('2025-09-15',
        '南韓統一部發言人在例行記者會上表示，首次確認「偵察情報總局」這個機關，並推定由原偵察總局擴大改編而成。統一部認為這可能與北韓 2023-11 起運用軍事偵察衛星有關，北韓或已強化對外情報的蒐集與分析。此據韓國媒體的轉述。',
        'At a regular briefing, South Korea\'s Unification Ministry spokesperson says the "General Reconnaissance Information Bureau" has been identified for the first time and presumes it is an expanded reorganisation of the RGB, according to South Korean media. The ministry links this to the military reconnaissance satellite the North has operated since November 2023, saying the North may have strengthened its gathering and analysis of foreign intelligence.',
        'reported', ['other-ajunews-2025-09-15-grib', 'other-koreatimes-2025-09-15-grib']),
      tl('2026-07-09',
        '勞動黨第 9 屆中央軍事委員會第 1 次擴大會議提出多方面擴大偵察情報總局的職能與任務，並大幅提升其軍事偵察與情報能力。此據《勞動新聞》與朝鮮中央通信次日的報導。',
        'The first enlarged meeting of the party\'s 9th Central Military Commission sets out ways to widen the functions and missions of the General Reconnaissance Information Bureau in many directions and to sharply raise its military reconnaissance and intelligence capabilities, according to Rodong Sinmun and KCNA the following day.',
        'reported', ['other-newsis-2026-07-10-grib', 'other-koreatimes-2026-07-10-grib'])
    ],
    intel: [
      { date: '2026-10', sources: ['other-koreatimes-2025-09-15-grib', 'other-koreatimes-2026-07-10-grib', 'dailynk-2025-10-22-grib', 'other-fbi-psa-2026-10-13', { id: 'other-mod-japan-2026-dwp', loc: 'p. 217' }],
        summary: T('新名稱的英文譯法不一。韓聯社 2025-09 譯作 General Reconnaissance Information Bureau，2026-07 轉述朝鮮中央通信時則作 General Reconnaissance and Intelligence Bureau（GRIB）。Daily NK 譯作 Reconnaissance Information General Bureau。美國聯邦調查局 2026-10-13 的公告寫作 Reconnaissance and Intelligence General Bureau，稱其為北韓主要的情報組織，並列為經營 IT 工作者的機關之一。日本 2026 年版防衛白書寫作「偵察情報総局」。改組的具體內容則僅見於 Daily NK 2025-10-22 引述匿名消息來源的報導。該報導稱北韓自 2025-04 起研議，6 月下旬定案，整合滲透與秘密行動能力，並新增衛星、網路、信號與人員情報的分析職能。這些細節未見任何政府證實。',
          'English renderings of the new name vary. Yonhap rendered it as General Reconnaissance Information Bureau in September 2025 and, relaying KCNA in July 2026, as General Reconnaissance and Intelligence Bureau (GRIB). Daily NK uses Reconnaissance Information General Bureau. An FBI alert of 13 October 2026 writes Reconnaissance and Intelligence General Bureau, calls it North Korea\'s primary intelligence organisation and lists it among the bodies that operate IT workers. Japan\'s 2026 defence white paper writes "偵察情報総局". The details of the reorganisation appear only in a Daily NK report of 22 October 2025 citing anonymous sources. It says deliberations began in April 2025 and a decision was made in late June, merging infiltration and clandestine-operations capabilities and adding satellite, cyber, signals and human-intelligence analysis functions. No government has confirmed these details.') },
      { date: '2026-07-22', sources: ['other-koreaherald-2026-07-22-nia'], see: 'mss',
        summary: T('據《韓國先驅報》轉述，韓國統一研究院（KINU）研究員洪珉 2026-07 的報告指出，偵察情報總局負責攻勢情報，包括軍事偵察、秘密行動、網路行動與海外情報，國家保衛省改名而成的國家情報局則負責反間諜與國內情報等防禦性情報。報告認為偵察情報總局的網路行動兼有蒐集情報、賺取外匯與竊取技術三種用途。',
          'According to the Korea Herald, a July 2026 report by Hong Min of the Korea Institute for National Unification (KINU) says the General Reconnaissance Information Bureau handles offensive intelligence, including military reconnaissance, covert operations, cyber operations and overseas intelligence. The renamed Ministry of State Security, now a national intelligence agency, handles defensive intelligence such as counter-intelligence and domestic intelligence. The report says the bureau\'s cyber operations serve three purposes: gathering intelligence, earning foreign currency and stealing technology.') },
      { date: '2026-07', sources: [{ id: 'other-mod-japan-2026-dwp', loc: 'p. 217' }, 'other-koreatimes-2024-10-30-8400', 'other-hankyung-2026-07-12-hackers'],
        summary: T('北韓網路人力的公開估計有兩個數字。日本 2026 年版防衛白書引用南韓國防部《2022 國防白書》，指出北韓以偵察情報總局為中心集中增強網路部隊，運用約 6,800 人。韓聯社 2024-10-30 報導南韓網路作戰司令部在國會國政監查提出的資料時，稱北韓的駭客組織約有 8,400 人，未說明由何機關估計。《韓國經濟新聞》2026-07-12 引述南韓軍情報當局的估計，同樣為約 8,400 人，未註明基準年份。',
          'Two figures for North Korea\'s cyber workforce are in public circulation. Japan\'s 2026 defence white paper, citing South Korea\'s 2022 Defense White Paper, says the North has concentrated on building up its cyber units around the General Reconnaissance Information Bureau and operates about 6,800 people. Reporting material that South Korea\'s Cyber Operations Command presented at a parliamentary audit, Yonhap said on 30 October 2024 that the North\'s hacking organisation has about 8,400 members, without saying which body made the estimate. The Korea Economic Daily on 12 July 2026 cited South Korean military intelligence as putting the figure at about 8,400, without giving a reference year.') }
    ]
  });

  /* ---------- 國家保衛省 → 國家情報局（2026-03） ---------- */
  // 別名的出處：統一部權力機構圖（국가정보국）、日本防衛白書（国家情報局）、Daily NK、《韓國先驅報》與 Sekoia（英文譯名）
  DPRK.addPatch('mss', {
    aliases: ['국가정보국', '國家情報局', '国家情報局', 'National Intelligence Agency', 'State Information Bureau', 'State Intelligence Agency', 'NIA']
  });

  /* ---------- 統一戰線部：人員去向（單一分析者的評估） ---------- */
  P('ufd', {
    intel: [
      { date: '2026-06-05', sources: ['other-nklw-2026-06-05-internal-security'],
        summary: T('NK Leadership Watch 2026-06-05 的分析指出，在兩國政策下，統一戰線部降格為黨中央的一個局（第 10 局），僑務工作留在新局，分析與秘密工作單位由其他情報機關吸收，祖國和平統一委員會等對外機構遭解散。作者評估部分分析人員可能轉往外務省，部分行動與技術人員轉往偵察總局。作者並評估統戰部的情報工作與資產極可能大多移往國家情報局。此為單一分析者的評估，未見政府證實。',
          'An NK Leadership Watch analysis of 5 June 2026 says that under the two-state policy the United Front Department was downgraded to a bureau of the party Central Committee (the 10th Bureau). Work with overseas Koreans stayed with the new bureau, its analytical and clandestine units were absorbed by other intelligence agencies, and outward-facing bodies such as the Committee for the Peaceful Reunification of the Fatherland were dissolved. The author assesses that some analysts may have moved to the Foreign Ministry, that some operational and technical staff went to the RGB, and that most of the department\'s intelligence work and assets very likely went to the National Intelligence Agency. This is the assessment of a single analyst and has not been confirmed by any government.') }
    ]
  });

  /* ---------- 社會安全省（2020 年改名；2026-03 改隸內閣） ---------- */
  DPRK.addPatch('mps', {
    aliases: ['사회안전성']
  });
})();

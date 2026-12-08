/*
 * data/entities-groups.js — 獨立區塊的實體（_schema.md §12）：
 *   finance（金融管道）、unplaced（上級不明的北韓單位）、laundering（洗錢與變現服務）、
 *   foreign（境外協力者與掩護）、partners（合作的犯罪集團）。
 * 以及替組織樹上的實體補 related／intel／sources，讓讀者能在區塊與組織樹之間來回。
 * 擁有者：independent-blocks agent。來源見 data/sources-groups.js 與既有來源檔。
 *
 * 人員只收被公開制裁或起訴者；只寫姓名與公開文件中的職務與案由。指控一律寫成指控。
 */
(function () {
  function P(zh, en) { return { zh: zh, en: en }; }
  function loc(zh, en, sources) { return { place: P(zh, en), sources: sources }; }
  function person(name, zh, en, status, sources) {
    return { name: name, role: P(zh, en), status: status, sources: sources };
  }
  function intel(date, sources, zh, en) { return { date: date, sources: sources, summary: P(zh, en) }; }

  var UN = 'unsc-1718-list';
  var SB0302 = 'ofac-2025-11-04';
  var RA1104 = 'ofac-2025-11-04-recent-actions';
  var JY1435 = 'ofac-2023-04-24-jy1435';
  var SB0190 = 'ofac-2025-07-08';
  var SB0416 = 'ofac-2026-03-12';
  var SB0669 = 'ofac-2026-10-28';
  var MSMT = 'msmt-2025-2';
  var KH = 'other-koreaherald-2025-10-22-msmt';

  DPRK.addEntities({

    /* ===================== finance：北韓的銀行 ===================== */

    'foreign-trade-bank': {
      names: { zh: '朝鮮對外貿易銀行', en: 'Foreign Trade Bank of the DPRK' },
      short: { zh: '對外貿易銀行', en: 'Foreign Trade Bank' },
      aliases: ['FTB', 'KPe.047'],
      category: 'finance',
      descriptions: {
        zh: '北韓主要的外匯銀行。聯合國 2017 年將其列入制裁，理由是為光鮮銀行（KKBC）提供關鍵金融支援。美國財政部則稱對外貿易銀行為光鮮銀行的母公司。\n\n該銀行與網路、IT 工作者收入的關聯來自美國的單邊行動。2025-11-04 美國財政部以「洗白網路犯罪所得與 IT 工作者資金」為主題，制裁了該行駐俄羅斯海參崴的首席代表與另一名代表。公開來源未指明其上級機關。',
        en: 'North Korea\'s main foreign-exchange bank. The UN listed it in 2017 for giving key financial support to Korea Kwangson Banking Corp (KKBC). The US Treasury calls it KKBC\'s parent company.\n\nIts link to cyber and IT-worker revenue comes from US unilateral action. On 4 November 2025 the US Treasury, in an action aimed at bankers laundering cybercrime proceeds and IT-worker funds, sanctioned its chief representative in Vladivostok, Russia, and another representative. Public sources do not say which body it answers to.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.047', date: '2017-08-05', basis: 'UNSCR 2371' }],
      legal: [
        { kind: 'sanction', title: 'UN 1718 Committee listing: Foreign Trade Bank (KPe.047)', date: '2017-08-05', jurisdiction: 'UN', sources: [UN],
          summary: P('聯合國名單稱對外貿易銀行是北韓主要的外匯銀行，為光鮮銀行提供關鍵金融支援。', 'The UN list calls it the DPRK\'s primary foreign-exchange bank, giving key financial support to KKBC.') },
        { kind: 'sanction', title: 'OFAC designations of FTB representatives Jong Sung Hyok and Ri Jin Hyok (E.O. 13722)', date: '2025-11-04', jurisdiction: 'US', sources: [SB0302, RA1104],
          summary: P('美國財政部指稱 Ri Jin Hyok 為該行一家掩護公司經手逾 35 萬美元的美元、人民幣與歐元交易。', 'The US Treasury alleges Ri Jin Hyok handled over US$350,000 in dollar, yuan and euro transactions for an FTB front company.') }
      ],
      locations: [loc('俄羅斯海參崴（代表處）', 'Vladivostok, Russia (representative office)', [SB0302])],
      people: [
        person('Jong Sung Hyok', '對外貿易銀行駐海參崴首席代表；美國 2025 年制裁', 'FTB chief representative in Vladivostok; sanctioned by the US in 2025', 'sanctioned', [SB0302]),
        person('Ri Jin Hyok', '對外貿易銀行代表；美國 2025 年制裁', 'FTB representative; sanctioned by the US in 2025', 'sanctioned', [SB0302])
      ],
      sources: [UN, JY1435, SB0302, RA1104],
      related: ['kkbc']
    },

    'kkbc': {
      names: { zh: '朝鮮光鮮銀行', en: 'Korea Kwangson Banking Corp' },
      short: { zh: '光鮮銀行（KKBC）', en: 'KKBC' },
      aliases: ['KKBC', 'KPe.025'],
      category: 'finance',
      descriptions: {
        zh: '對外貿易銀行旗下的北韓銀行。聯合國 2016 年將其列入制裁，理由是為軍火融資的端川商業銀行與 Korea Hyoksin 貿易公司提供金融服務。\n\n美國財政部 2023-04-24 制裁光鮮銀行副代表 Sim Hyon Sop。美方指稱他自 2021-09 起收到數千萬美元的虛擬貨幣，其中一部分是北韓 IT 工作者騙取美國公司工作所得收入。美國同時起訴他與兩名場外交易商。財政部指出其中的 Wu Huihui 為北韓網路行為者將竊得的加密貨幣換成法幣，Cheng Hung Man 則協助 Wu。南韓亦制裁 Sim。',
        en: 'A North Korean bank under the Foreign Trade Bank, listed by the UN in 2016 for providing financial services to Tanchon Commercial Bank, which finances arms sales, and to Korea Hyoksin Trading Corporation.\n\nOn 24 April 2023 the US Treasury sanctioned its deputy representative Sim Hyon Sop. Treasury alleges that since September 2021 he had received tens of millions of dollars in virtual currency, partly earned by North Korean IT workers who tricked US companies into hiring them. The US indicted him together with two over-the-counter traders. Treasury says one of them, Wu Huihui, converted crypto stolen by North Korean cyber actors into regular currency, and that the other, Cheng Hung Man, assisted Wu. South Korea sanctioned Sim too.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.025', date: '2016-03-02', basis: 'UNSCR 2270' }],
      legal: [
        { kind: 'sanction', title: 'UN 1718 Committee listing: Korea Kwangson Banking Corp (KPe.025)', date: '2016-03-02', jurisdiction: 'UN', sources: [UN] },
        { kind: 'sanction', title: 'OFAC designation of KKBC deputy representative Sim Hyon Sop (E.O. 13382), with a D.C. indictment of Sim, Wu Huihui and Cheng Hung Man', date: '2023-04-24', jurisdiction: 'US', sources: [JY1435],
          summary: P('美國財政部指稱 Sim 經手數百萬美元的北韓金融轉帳，所收的虛擬貨幣部分來自 IT 工作者。', 'The US Treasury alleges Sim coordinated millions of dollars in DPRK financial transfers and received virtual currency partly derived from IT workers.') }
      ],
      locations: [loc('中國丹東', 'Dandong, China', [JY1435])],
      people: [
        person('Sim Hyon Sop', '光鮮銀行副代表；美國 2023 年制裁並起訴，南韓亦制裁', 'KKBC deputy representative; sanctioned and indicted by the US in 2023, also sanctioned by South Korea', 'both', [JY1435])
      ],
      sources: [UN, JY1435],
      related: ['foreign-trade-bank', 'otc-traders-china']
    },

    'korea-daesong-bank': {
      names: { zh: '朝鮮大成銀行', en: 'Korea Daesong Bank' },
      short: { zh: '大成銀行', en: 'Daesong Bank' },
      aliases: ['KPe.035'],
      category: 'finance',
      descriptions: {
        zh: '聯合國 2016 年列入制裁，並指出大成銀行由勞動黨 39 號室擁有與控制。\n\n美國財政部 2025-11-04 的行動以「洗白網路犯罪所得與 IT 工作者資金」為主題，被制裁者之一是與大成銀行有關的北韓金融代表 Ho Yong Chol。美方指稱他協助轉移逾 250 萬美元與人民幣。僅聯合國名單指出大成銀行隸屬 39 號室，亦無來源指出大成銀行與任何網路單位有關。',
        en: 'Listed by the UN in 2016 as owned and controlled by Office 39 of the Workers\' Party.\n\nThe US Treasury\'s 4 November 2025 action against bankers laundering cybercrime proceeds and IT-worker funds included Ho Yong Chol, a DPRK financial representative linked to Daesong Bank. Washington accuses him of helping move over US$2.5 million in dollars and yuan. Only the UN list ties the bank to Office 39, and no source ties it to a cyber unit.'
      },
      sanctions: [{ list: 'UN', ref: 'KPe.035', date: '2016-11-30', basis: 'UNSCR 2321' }],
      legal: [
        { kind: 'sanction', title: 'UN 1718 Committee listing: Korea Daesong Bank (KPe.035)', date: '2016-11-30', jurisdiction: 'UN', sources: [UN],
          summary: P('聯合國名單指出大成銀行由勞動黨 39 號室擁有與控制。', 'The UN list says it is owned and controlled by Office 39 of the Workers\' Party.') },
        { kind: 'sanction', title: 'OFAC designation of Ho Yong Chol, a representative linked to Korea Daesong Bank (E.O. 13551)', date: '2025-11-04', jurisdiction: 'US', sources: [SB0302, RA1104] }
      ],
      people: [
        person('Ho Yong Chol', '常駐中國或俄羅斯的北韓金融機構代表，與大成銀行有關；美國 2025 年制裁', 'China- or Russia-based representative of DPRK financial institutions, linked to Korea Daesong Bank; sanctioned by the US in 2025', 'sanctioned', [SB0302])
      ],
      sources: [UN, SB0302, RA1104],
      related: ['office-39']
    },

    'first-credit-bank': {
      names: { zh: '第一信用銀行', en: 'First Credit Bank' },
      short: { zh: '第一信用銀行', en: 'First Credit Bank' },
      aliases: ['Cheil Credit Bank', 'Kyongyong Credit Bank'],
      category: 'finance',
      descriptions: {
        zh: '美國制裁名單上的正式名稱是 Cheil Credit Bank，別名 First Credit Bank。美國財政部 2017-09-26 將第一信用銀行與其他七家北韓銀行一併制裁，也制裁了該行駐上海、北京的代表。\n\n2025-11-04 美國財政部制裁兩名北韓銀行員，指稱他們為該銀行管理資金，其中包括 530 萬美元的加密貨幣。這筆加密貨幣有一部分可追溯至一個曾攻擊美國受害者的北韓勒索軟體行為者，但美方未點名特定群組。美國同時在該行的制裁條目加上加密貨幣錢包。',
        en: 'Listed by the US under the name Cheil Credit Bank, also known as First Credit Bank. The US Treasury sanctioned it with seven other North Korean banks on 26 September 2017, together with its representatives in Shanghai and Beijing.\n\nOn 4 November 2025 the US Treasury sanctioned two North Korean bankers, alleging they managed funds for the bank including US$5.3 million in cryptocurrency. Part of that crypto can be traced to a DPRK ransomware actor that has hit US victims, though Washington did not name the group. The bank\'s sanctions entry was updated with cryptocurrency wallets at the same time.'
      },
      sanctions: [{ list: 'OFAC', ref: 'E.O. 13810 (listed as Cheil Credit Bank)', date: '2017-09-26', basis: 'E.O. 13810' }],
      legal: [
        { kind: 'sanction', title: 'OFAC designation of eight DPRK banks including Cheil Credit Bank (E.O. 13810)', date: '2017-09-26', jurisdiction: 'US', sources: ['ofac-2017-09-26-sm0165'] },
        { kind: 'sanction', title: 'OFAC designations of bankers Jang Kuk Chol and Ho Jong Son; SDN entry for Cheil Credit Bank (a.k.a. First Credit Bank) updated', date: '2025-11-04', jurisdiction: 'US', sources: [SB0302, RA1104],
          summary: P('美國財政部指稱兩人為該行管理含 530 萬美元加密貨幣在內的資金，部分與北韓勒索軟體行為者有關。', 'The US Treasury alleges the two managed funds for the bank, including US$5.3 million in cryptocurrency, partly linked to a DPRK ransomware actor.') }
      ],
      people: [
        person('Jang Kuk Chol', '北韓銀行員，為第一信用銀行管理資金；美國 2025 年制裁', 'North Korean banker managing funds for First Credit Bank; sanctioned by the US in 2025', 'sanctioned', [SB0302]),
        person('Ho Jong Son', '北韓銀行員，為第一信用銀行管理資金；美國 2025 年制裁', 'North Korean banker managing funds for First Credit Bank; sanctioned by the US in 2025', 'sanctioned', [SB0302]),
        person('Kim Kyong Hyok', '第一信用銀行駐上海代表；美國 2017 年制裁', 'First Credit Bank representative in Shanghai; sanctioned by the US in 2017', 'sanctioned', ['ofac-2017-09-26-sm0165']),
        person('Pak Chol Nam', '第一信用銀行駐北京代表；美國 2017 年制裁', 'First Credit Bank representative in Beijing; sanctioned by the US in 2017', 'sanctioned', ['ofac-2017-09-26-sm0165'])
      ],
      sources: ['ofac-2017-09-26-sm0165', SB0302, RA1104],
      related: []
    },

    'ryujong-credit-bank': {
      names: { zh: 'Ryujong 信用銀行', en: 'Ryujong Credit Bank' },
      short: { zh: 'Ryujong 信用銀行', en: 'Ryujong Credit Bank' },
      category: 'finance',
      descriptions: {
        zh: '設在平壤的北韓金融機構。美國財政部 2025-11-04 宣布制裁，指控該機構在中國與北韓之間協助規避制裁，包括匯回外匯收入、洗錢，以及為海外工作者處理交易。\n\n同一次行動也制裁了 IT 工作者公司萬景台電腦技術公司（KMCTC），但美方未指明該銀行與何 IT 單位往來。官方韓文與中文名稱未見公開，因此沿用英文拼寫。',
        en: 'A Pyongyang-based North Korean financial institution. The US Treasury sanctioned it on 4 November 2025, alleging it helped evade sanctions between China and North Korea, including remitting foreign-currency earnings, laundering money and handling transactions for overseas workers.\n\nThe same action sanctioned the IT-worker company KMCTC, but Washington did not say which IT unit the bank deals with. No official Korean or Chinese name has been published, so the English spelling is used.'
      },
      sanctions: [{ list: 'OFAC', ref: 'E.O. 13810', date: '2025-11-04', basis: 'E.O. 13810' }],
      legal: [
        { kind: 'sanction', title: 'OFAC designation of Ryujong Credit Bank (E.O. 13810)', date: '2025-11-04', jurisdiction: 'US', sources: [SB0302, RA1104] }
      ],
      locations: [loc('平壤', 'Pyongyang', [RA1104])],
      sources: [SB0302, RA1104],
      related: []
    },

    /* ===================== unplaced：上級不明的北韓單位 ===================== */

    'korea-songkwang': {
      names: { zh: '朝鮮 Songkwang 貿易總公司', en: 'Korea Songkwang Trading General Corporation' },
      short: { zh: 'Songkwang 貿易', en: 'Songkwang Trading' },
      category: 'it',
      descriptions: {
        zh: '北韓貿易公司。美國財政部 2025-07-08 宣布制裁。美方指稱 Songkwang 在 2024 年年中與俄羅斯商人 Gayk Asatryan 簽下 10 年合約，預計派遣最多 30 名北韓 IT 工作者至俄羅斯，由 Asatryan 的公司僱用。\n\n美方僅指出該公司為北韓政府賺取收入，未指明其隸屬機關。官方中文名稱未見公開，因此沿用英文拼寫。',
        en: 'A North Korean trading company. The US Treasury sanctioned it on 8 July 2025. Treasury alleges that in mid-2024 it signed a ten-year contract with Russian businessman Gayk Asatryan to send up to 30 North Korean IT workers to Russia to work for his companies.\n\nWashington says only that it earns revenue for the DPRK government, not which body it belongs to. No official Chinese name has been published, so the English spelling is used.'
      },
      sanctions: [{ list: 'OFAC', ref: 'OFAC SDN (sb0190)', date: '2025-07-08' }],
      legal: [{ kind: 'sanction', title: 'OFAC designation of Korea Songkwang Trading General Corporation', date: '2025-07-08', jurisdiction: 'US', sources: [SB0190] }],
      locations: [loc('俄羅斯', 'Russia', [SB0190])],
      sources: [SB0190],
      related: ['asatryan-llc']
    },

    'korea-saenal': {
      names: { zh: '朝鮮 Saenal 貿易公司', en: 'Korea Saenal Trading Corporation' },
      short: { zh: 'Saenal 貿易', en: 'Saenal Trading' },
      category: 'it',
      descriptions: {
        zh: '北韓貿易公司。美國財政部 2025-07-08 宣布制裁，指稱 Saenal 計畫派遣 50 名北韓 IT 工作者至俄羅斯，由 Gayk Asatryan 控制的 Fortuna 有限公司僱用。\n\n美方未指明該公司的隸屬機關。官方中文名稱未見公開，因此沿用英文拼寫。',
        en: 'A North Korean trading company. The US Treasury sanctioned it on 8 July 2025, alleging it planned to send 50 North Korean IT workers to Russia to work for Fortuna LLC, a company controlled by Gayk Asatryan.\n\nWashington does not say which body it belongs to. No official Chinese name has been published, so the English spelling is used.'
      },
      sanctions: [{ list: 'OFAC', ref: 'OFAC SDN (sb0190)', date: '2025-07-08' }],
      legal: [{ kind: 'sanction', title: 'OFAC designation of Korea Saenal Trading Corporation', date: '2025-07-08', jurisdiction: 'US', sources: [SB0190] }],
      locations: [loc('俄羅斯', 'Russia', [SB0190])],
      sources: [SB0190],
      related: ['fortuna-llc']
    },

    'fftdc': {
      names: { zh: '第一金融技術開發中心', en: 'First Financial and Technical Development Center' },
      short: { zh: 'FFTDC', en: 'FFTDC' },
      aliases: ['FFTDC'],
      category: 'it',
      descriptions: {
        zh: '美國財政部指出 FFTDC 是設在俄羅斯、受北韓控制的單位，僱用北韓 IT 工作者。這些工作者使用 AI 工具和洗錢手法，賺取數百萬美元。2026-10-28 美國制裁 FFTDC 與為其工作的 6 名駐俄北韓 IT 工作者，指稱這 6 人自 2025 年起賺取逾 75 萬美元。\n\n美方未指明這個中心在北韓的隸屬機關。制裁日期晚於本時代的時間範圍，但所述活動從 2025 年開始。',
        en: 'The US Treasury describes it as a DPRK-controlled entity in Russia that employs North Korean IT workers, who used AI tools and money-laundering techniques to earn several million dollars. On 28 October 2026 the US sanctioned it and six Russia-based North Korean IT workers working for it, alleging the six had earned over US$750,000 since 2025.\n\nWashington does not say which DPRK body it belongs to. The designation post-dates this era\'s range, but the activity described began in 2025.'
      },
      sanctions: [{ list: 'OFAC', ref: 'E.O. 13722', date: '2026-10-28', basis: 'E.O. 13722' }],
      legal: [{ kind: 'sanction', title: 'OFAC designation of FFTDC and six of its IT workers (E.O. 13722)', date: '2026-10-28', jurisdiction: 'US', sources: [SB0669] }],
      locations: [loc('俄羅斯', 'Russia', [SB0669])],
      people: [
        person('Kim Kyong Ju', '駐俄北韓 IT 工作者，為 FFTDC 工作；美國 2026 年制裁', 'Russia-based North Korean IT worker for FFTDC; sanctioned by the US in 2026', 'sanctioned', [SB0669]),
        person('Ri Thae Chol', '駐俄北韓 IT 工作者，為 FFTDC 工作；美國 2026 年制裁', 'Russia-based North Korean IT worker for FFTDC; sanctioned by the US in 2026', 'sanctioned', [SB0669]),
        person('So Hyon Jin', '駐俄北韓 IT 工作者，為 FFTDC 工作；美國 2026 年制裁', 'Russia-based North Korean IT worker for FFTDC; sanctioned by the US in 2026', 'sanctioned', [SB0669]),
        person('Han Yu Song', '駐俄北韓 IT 工作者，為 FFTDC 工作；美國 2026 年制裁', 'Russia-based North Korean IT worker for FFTDC; sanctioned by the US in 2026', 'sanctioned', [SB0669]),
        person('Kim Sung Gwan', '駐俄北韓 IT 工作者，為 FFTDC 工作；美國 2026 年制裁', 'Russia-based North Korean IT worker for FFTDC; sanctioned by the US in 2026', 'sanctioned', [SB0669]),
        person('Hyon Se Il', '駐俄北韓 IT 工作者，為 FFTDC 工作；美國 2026 年制裁', 'Russia-based North Korean IT worker for FFTDC; sanctioned by the US in 2026', 'sanctioned', [SB0669])
      ],
      sources: [SB0669],
      related: []
    },

    'komid': {
      names: { zh: '朝鮮礦業開發貿易公司', en: 'Korea Mining Development Trading Corporation' },
      short: { zh: 'KOMID（221 總局）', en: 'KOMID (221 General Bureau)' },
      aliases: ['KOMID', '221 General Bureau', 'KPe.001'],
      category: 'organ',
      descriptions: {
        zh: '北韓主要的軍火商，出口彈道飛彈與傳統武器的設備。美國財政部指出 KOMID 又名「221 總局」。聯合國 2009 年列入制裁，名單指出其活動由第二經濟委員會指揮。\n\nKOMID 與網路活動的關聯有兩層。第一，Sony 影業遭網路攻擊後，美國 2015-01-02 以北韓的「多次挑釁、特別是對 Sony 的網路攻擊」為由發布新行政命令。KOMID 是第一批被制裁者之一，但美方並未指稱 KOMID 參與攻擊。第二，據媒體轉述，2025 年的多邊制裁監督報告指出 221 總局等北韓官員至少自 2023 年起將加密貨幣用於採購交易，包括以穩定幣 USDT 付款。',
        en: 'North Korea\'s primary arms dealer, exporting equipment for ballistic missiles and conventional weapons. The US Treasury says it is also known as the "221 General Bureau". The UN listed it in 2009, and the UN list says its activities are directed by the Second Economic Committee.\n\nIts link to cyber activity is twofold. First, after the cyber attack on Sony Pictures, the US issued a new executive order on 2 January 2015 citing the DPRK\'s "numerous provocations, particularly the recent cyber-attack targeting Sony". KOMID was among the first designated under it, though Washington did not say KOMID took part in the attack. Second, according to media accounts of the 2025 multilateral sanctions-monitoring report, the 221 General Bureau and other DPRK officials have extended cryptocurrency use to procurement deals since at least 2023. This includes payment in the stablecoin USDT.'
      },
      sanctions: [
        { list: 'UN', ref: 'KPe.001', date: '2009-04-24', basis: 'UNSC 1718 Committee' },
        { list: 'OFAC', ref: 'E.O. 13687', date: '2015-01-02', basis: 'E.O. 13687' }
      ],
      legal: [
        { kind: 'sanction', title: 'UN 1718 Committee listing: KOMID (KPe.001)', date: '2009-04-24', jurisdiction: 'UN', sources: [UN] },
        { kind: 'sanction', title: 'Treasury sanctions on the RGB, KOMID and Korea Tangun Trading under E.O. 13687, issued in response to the Sony attack', date: '2015-01-02', jurisdiction: 'US', sources: ['ofac-2015-01-02'] },
        { kind: 'sanction', title: 'Treasury action against a KOMID arms-trafficking network (KOMID a.k.a. 221 General Bureau)', date: '2025-09-25', jurisdiction: 'US', sources: ['ofac-2025-09-25-sb0264'] }
      ],
      intel: [
        intel('2025-10', ['other-protos-2025-10-23-msmt', MSMT], '據媒體轉述，2025 年的多邊制裁監督報告指出 221 總局等北韓官員至少自 2023 年起以 USDT 等穩定幣支付採購交易，包括軍事裝備與銅等原料的買賣。', 'As relayed by the media, the 2025 multilateral sanctions-monitoring report says the 221 General Bureau and other DPRK officials have, since at least 2023, used stablecoins such as USDT in procurement deals, including sales of military equipment and raw materials such as copper.')
      ],
      sources: [UN, 'ofac-2015-01-02', 'ofac-2025-09-25-sb0264', 'other-protos-2025-10-23-msmt'],
      related: []
    },

    /* ===================== laundering：洗錢與變現服務（北韓以外） ===================== */

    'tornado-cash': {
      names: { zh: 'Tornado Cash', en: 'Tornado Cash' },
      category: 'foreign',
      descriptions: {
        zh: '以太坊上的加密貨幣混幣器，將多人的資金混在一起以切斷來源追蹤。美國財政部 2022-08-08 宣布制裁，指出北韓的 Lazarus 從某次竊案竊走的逾 4.55 億美元經這個混幣器洗白。2022-06 Harmony 跨鏈橋竊案也有逾 9,600 萬美元經此流出。\n\n2025-03-21 美國財政部在法院判決後撤銷對 Tornado Cash 的制裁，但聲明仍「深切關注」北韓的駭客與洗錢活動。資安公司 Elliptic 2024 年報告指出，北韓駭客似乎在制裁期間重新使用 Tornado Cash。',
        en: 'A cryptocurrency mixer on Ethereum that pools many users\' funds to break the trail back to their source. The US Treasury sanctioned it on 8 August 2022, saying more than US$455 million stolen by North Korea\'s Lazarus Group in a single heist was laundered through it, as was over US$96 million from the June 2022 Harmony Bridge theft.\n\nOn 21 March 2025, after a court ruling, the US Treasury lifted its sanctions on Tornado Cash, while stating it remains "deeply concerned" about North Korean hacking and money laundering. The security firm Elliptic reported in 2024 that North Korean hackers appeared to have returned to it while it was still sanctioned.'
      },
      sanctions: [{ list: 'OFAC', ref: 'E.O. 13694 (removed 2025-03-21)', date: '2022-08-08', basis: 'E.O. 13694, as amended; delisted 2025-03-21' }],
      legal: [
        { kind: 'sanction', title: 'OFAC designation of Tornado Cash (E.O. 13694)', date: '2022-08-08', jurisdiction: 'US', sources: ['ofac-2022-08-08-tornado'],
          summary: P('美國財政部指出 Lazarus 竊得的逾 4.55 億美元經 Tornado Cash 洗白。', 'The US Treasury says over US$455 million stolen by Lazarus was laundered through it.') },
        { kind: 'sanction', title: 'Tornado Cash delisted by the US Treasury', date: '2025-03-21', jurisdiction: 'US', sources: ['ofac-2025-03-21-tornado-delisting'],
          summary: P('美國財政部撤銷制裁，但表示會持續監控可能讓北韓獲益的交易。', 'The US Treasury lifted the sanctions but said it would keep monitoring transactions that may benefit the DPRK.') }
      ],
      intel: [
        intel('2024-03-14', ['other-elliptic-2024-03-14-tornado'], 'Elliptic：2023 年 HTX 交易所竊案的贓款自 2024-03 起有逾 1 億美元經 Tornado Cash 流出。Elliptic 與其他業者將這起竊案歸因於 Lazarus。', 'Elliptic: from March 2024 more than US$100 million from the 2023 theft at the HTX exchange moved through Tornado Cash. Elliptic and others attribute that theft to Lazarus.')
      ],
      sources: ['ofac-2022-08-08-tornado', 'ofac-2025-03-21-tornado-delisting', 'other-elliptic-2024-03-14-tornado'],
      related: ['lazarus']
    },

    'blender-io': {
      names: { zh: 'Blender.io', en: 'Blender.io' },
      category: 'foreign',
      descriptions: {
        zh: '比特幣混幣器，2022-05-06 成為美國第一個制裁的混幣器。美國財政部指出北韓利用 Blender 支援惡意網路活動。2022-03 Lazarus 從線上遊戲 Axie Infinity 相關區塊鏈專案竊走近 6.2 億美元，其中逾 2,050 萬美元經 Blender 處理。\n\n美國財政部 2023 年表示「部分業界專家相信」Sinbad 是 Blender 的後繼者，但財政部本身並未確認。',
        en: 'A Bitcoin mixer that on 6 May 2022 became the first mixer ever sanctioned by the US. The US Treasury says the DPRK used it to support malicious cyber activity. After Lazarus stole almost US$620 million from a blockchain project linked to the online game Axie Infinity in March 2022, more than US$20.5 million of it went through Blender.\n\nIn 2023 the US Treasury said Sinbad "is believed by some industry experts" to be its successor, without confirming this itself.'
      },
      sanctions: [{ list: 'OFAC', ref: 'OFAC SDN (jy0768)', date: '2022-05-06' }],
      legal: [{ kind: 'sanction', title: 'OFAC designation of Blender.io, the first sanctioned virtual-currency mixer', date: '2022-05-06', jurisdiction: 'US', sources: ['ofac-2022-05-06-blender'] }],
      sources: ['ofac-2022-05-06-blender', 'ofac-2023-11-29-sinbad'],
      related: ['lazarus', 'sinbad-io']
    },

    'sinbad-io': {
      names: { zh: 'Sinbad.io', en: 'Sinbad.io' },
      category: 'foreign',
      descriptions: {
        zh: '比特幣混幣器。美國財政部 2023-11-29 宣布制裁，稱 Sinbad 是 Lazarus 的「主要洗錢工具」。財政部指出 Sinbad 處理了 Lazarus 竊案的數百萬美元贓款，包括 2022-03 的 Axie Infinity 竊案與 2022-06 的 Horizon 跨鏈橋竊案。財政部也表示，2023-06 從 Atomic Wallet 用戶竊走的約 1 億美元中，有相當大一部分經 Sinbad 洗白。\n\n財政部提到部分業界專家相信 Sinbad 是 Blender.io 的後繼者，但並未自行確認。',
        en: 'A Bitcoin mixer. The US Treasury sanctioned it on 29 November 2023, calling it a "key money-laundering tool" of the Lazarus Group. Treasury says it processed millions of dollars from Lazarus heists, including the Axie Infinity theft of March 2022 and the Horizon Bridge theft of June 2022. Treasury also says a significant portion of the roughly US$100 million stolen from Atomic Wallet customers in June 2023 was laundered through it.\n\nTreasury noted that some industry experts believe it is the successor to Blender.io, without confirming this itself.'
      },
      sanctions: [{ list: 'OFAC', ref: 'OFAC SDN (jy1933)', date: '2023-11-29' }],
      legal: [{ kind: 'sanction', title: 'OFAC designation of Sinbad.io as a key Lazarus Group laundering tool', date: '2023-11-29', jurisdiction: 'US', sources: ['ofac-2023-11-29-sinbad'] }],
      sources: ['ofac-2023-11-29-sinbad'],
      related: ['lazarus', 'blender-io']
    },

    'garantex': {
      names: { zh: 'Garantex', en: 'Garantex' },
      category: 'foreign',
      descriptions: {
        zh: '在俄羅斯營運的加密貨幣交易所。美國司法部 2025-03-07 宣布與多國合作查扣 Garantex 的網域並起訴兩名經營者，指稱該交易所為駭客、勒索軟體、恐怖組織與毒販洗錢。\n\n司法部新聞稿未提及北韓。據 TechCrunch 對起訴書的報導，檢方指控技術管理員 Aleksej Besciokov 親自核准了與北韓 Lazarus 有關的交易。這項關聯目前僅見於起訴書的指控，因此標為「通報」。',
        en: 'A cryptocurrency exchange run from Russia. On 7 March 2025 the US Justice Department announced an international operation that seized its domains and charged two of its operators, alleging it laundered money for hackers, ransomware gangs, terrorist groups and drug traffickers.\n\nThe DOJ press release does not mention North Korea. According to TechCrunch\'s reporting on the indictment, prosecutors allege that its technical administrator Aleksej Besciokov personally approved transactions linked to North Korea\'s Lazarus Group. This link rests only on an allegation in the indictment, so it is marked "reported".'
      },
      legal: [
        { kind: 'indictment', title: 'United States v. Besciokov and Mira Serda (Garantex)', date: '2025-03-07', jurisdiction: 'US (E.D. Va.)', sources: ['doj-2025-03-07-garantex', 'other-techcrunch-2025-03-07-garantex'],
          summary: P('據 TechCrunch 報導，起訴書指稱 Besciokov 核准了與 Lazarus 有關的交易。', 'According to TechCrunch, the indictment alleges Besciokov approved transactions linked to Lazarus.') }
      ],
      people: [
        person('Aleksej Besciokov', 'Garantex 主要技術管理員，立陶宛籍、住俄羅斯；美國 2025 年起訴', 'Garantex\'s primary technical administrator, a Lithuanian national living in Russia; charged by the US in 2025', 'indicted', ['doj-2025-03-07-garantex']),
        person('Aleksandr Mira Serda', 'Garantex 共同創辦人兼商務長，俄羅斯籍；美國 2025 年起訴', 'Garantex co-founder and chief commercial officer, a Russian national; charged by the US in 2025', 'indicted', ['doj-2025-03-07-garantex'])
      ],
      sources: ['doj-2025-03-07-garantex', 'other-techcrunch-2025-03-07-garantex'],
      related: ['lazarus']
    },

    'huione-group': {
      names: { zh: '匯旺集團', en: 'Huione Group' },
      short: { zh: '匯旺（Huione）', en: 'Huione Group' },
      aliases: ['Huione Pay', 'Huione Crypto', 'Haowang Guarantee'],
      category: 'foreign',
      descriptions: {
        zh: '柬埔寨的金融集團，旗下有支付公司 Huione Pay、加密貨幣服務 Huione Crypto 與網路黑市 Haowang Guarantee。美國金融犯罪執法局（FinCEN）2025-05-01 依《愛國者法》第 311 條認定匯旺是「主要洗錢疑慮」機構。FinCEN 指出這個集團在 2021-08 至 2025-01 間洗白至少 40 億美元，其中至少 3,700 萬美元來自北韓的網路竊案。2025-10-14 FinCEN 發布最終規則，切斷匯旺與美國金融體系的往來。\n\n2025 年的多邊制裁監督報告也指出，北韓網路團體利用 Huione Pay 等柬埔寨平台洗錢與兌現。三個參與國曾在 2024 年向柬埔寨政府提出此事。',
        en: 'A Cambodian financial group whose businesses include the payment firm Huione Pay, the crypto service Huione Crypto and the online black market Haowang Guarantee. On 1 May 2025 the US Financial Crimes Enforcement Network (FinCEN) found it to be of "primary money laundering concern" under section 311 of the Patriot Act. FinCEN said it laundered at least US$4 billion between August 2021 and January 2025, including at least US$37 million from North Korean cyber heists. A final rule on 14 October 2025 cut it off from the US financial system.\n\nThe 2025 multilateral sanctions-monitoring report also says North Korean cyber groups used Cambodian platforms including Huione Pay to launder and cash out stolen crypto. Three participating states raised this with the Cambodian government in 2024.'
      },
      sanctions: [{ list: 'US (FinCEN 311)', ref: 'FinCEN section 311 final rule', date: '2025-10-14', basis: 'USA PATRIOT Act section 311' }],
      legal: [
        { kind: 'sanction', title: 'FinCEN section 311 finding and proposed rule: Huione Group', date: '2025-05-01', jurisdiction: 'US', sources: ['other-fincen-2025-05-01-huione'],
          summary: P('FinCEN 認定匯旺至少洗白 3,700 萬美元的北韓網路竊案所得。', 'FinCEN found it laundered at least US$37 million from DPRK cyber heists.') },
        { kind: 'sanction', title: 'FinCEN final rule severing Huione Group from the US financial system', date: '2025-10-14', jurisdiction: 'US', sources: ['other-fincen-2025-10-14-huione'] }
      ],
      intel: [
        intel('2025-10-22', [KH, MSMT], '據韓國先驅報轉述，2025 年的多邊制裁監督報告指北韓網路團體利用 Huione Pay 等柬埔寨平台洗錢與兌現。', 'As reported by the Korea Herald, the 2025 multilateral sanctions-monitoring report says North Korean cyber groups used Cambodian platforms including Huione Pay to launder and cash out stolen crypto.')
      ],
      locations: [loc('柬埔寨', 'Cambodia', ['other-fincen-2025-05-01-huione'])],
      sources: ['other-fincen-2025-05-01-huione', 'other-fincen-2025-10-14-huione', KH],
      related: []
    },

    'otc-traders-china': {
      names: { zh: '中國與香港的場外交易商', en: 'OTC crypto traders in China and Hong Kong' },
      short: { zh: '場外交易商（OTC）', en: 'OTC traders' },
      aliases: ['OTC brokers'],
      category: 'foreign',
      descriptions: {
        zh: '「場外交易商」（OTC）是不經交易所、私下將加密貨幣換成現金或銀行存款的仲介。美國財政部指出北韓透過一個場外交易商網絡，將竊得的加密貨幣換成法幣，以避開金融機構的審查。美國已點名制裁多名這類仲介。\n\n2020-03-02 美國制裁中國籍的 Tian Yinyin 與 Li Jiadong，指稱他們為 Lazarus 移轉 2018 年交易所竊案的約 1 億美元。2023-04-24 美國又制裁中國的 Wu Huihui 與香港的 Cheng Hung Man，並將兩人與光鮮銀行代表 Sim Hyon Sop 一起起訴。2025 年的多邊制裁監督報告指出，北韓仍透過中國、俄羅斯、柬埔寨等地的海外仲介兌現。',
        en: '"Over-the-counter" (OTC) traders are brokers who privately swap cryptocurrency for cash or bank deposits outside exchanges. The US Treasury says the DPRK uses a network of OTC traders to turn stolen crypto into regular currency without drawing the attention of financial institutions. The US has named and sanctioned several such brokers.\n\nOn 2 March 2020 the US sanctioned Chinese nationals Tian Yinyin and Li Jiadong, alleging they moved about US$100 million from 2018 exchange thefts for Lazarus. On 24 April 2023 it sanctioned Wu Huihui of China and Cheng Hung Man of Hong Kong, and indicted them together with KKBC representative Sim Hyon Sop. The 2025 multilateral sanctions-monitoring report says the DPRK still cashes out through overseas brokers in places such as China, Russia and Cambodia.'
      },
      legal: [
        { kind: 'sanction', title: 'OFAC designations of Tian Yinyin and Li Jiadong for laundering cryptocurrency for Lazarus Group', date: '2020-03-02', jurisdiction: 'US', sources: ['ofac-2020-03-02-sm924'] },
        { kind: 'sanction', title: 'OFAC designations of Wu Huihui and Cheng Hung Man (E.O. 13722), with a D.C. indictment', date: '2023-04-24', jurisdiction: 'US', sources: [JY1435] }
      ],
      intel: [
        intel('2025-10-22', [KH, MSMT], '據韓國先驅報轉述，2025 年的多邊制裁監督報告指出北韓透過海外仲介將洗過的加密貨幣換成現金，兌現過程大量借助中國的金融體系。', 'As reported by the Korea Herald, the 2025 multilateral sanctions-monitoring report says the DPRK turns laundered crypto into cash through overseas brokers, relying heavily on China\'s financial system to do so.')
      ],
      locations: [loc('中國', 'China', ['ofac-2020-03-02-sm924', JY1435]), loc('香港', 'Hong Kong', [JY1435])],
      people: [
        person('Tian Yinyin', '中國籍；美國 2020 年以協助 Lazarus 洗錢為由制裁', 'Chinese national; sanctioned by the US in 2020 for laundering crypto for Lazarus', 'sanctioned', ['ofac-2020-03-02-sm924']),
        person('Li Jiadong', '中國籍；美國 2020 年以協助 Lazarus 洗錢為由制裁', 'Chinese national; sanctioned by the US in 2020 for laundering crypto for Lazarus', 'sanctioned', ['ofac-2020-03-02-sm924']),
        person('Wu Huihui', '中國的場外交易商；美國 2023 年制裁並起訴', 'China-based OTC trader; sanctioned and indicted by the US in 2023', 'both', [JY1435]),
        person('Cheng Hung Man', '香港的場外交易商；美國 2023 年制裁並起訴', 'Hong Kong-based OTC trader; sanctioned and indicted by the US in 2023', 'both', [JY1435])
      ],
      sources: ['ofac-2020-03-02-sm924', JY1435, KH],
      related: ['lazarus', 'kkbc']
    },

    /* ===================== foreign：境外協力者與掩護 ===================== */

    'asatryan-llc': {
      names: { zh: 'Asatryan 有限公司', en: 'Asatryan LLC' },
      short: { zh: 'Asatryan LLC', en: 'Asatryan LLC' },
      category: 'foreign',
      descriptions: {
        zh: '俄羅斯公司，由俄羅斯人 Gayk Asatryan 擁有或控制。美國財政部 2025-07-08 宣布制裁，指稱該公司預計僱用北韓 Songkwang 貿易總公司派遣的北韓 IT 工作者。雙方在 2024 年中簽約，為期 10 年，最多 30 人。',
        en: 'A Russian company owned or controlled by Russian national Gayk Asatryan. The US Treasury sanctioned it on 8 July 2025, alleging it was to employ North Korean IT workers sent by Korea Songkwang Trading General Corporation under a ten-year contract, signed in mid-2024, for up to 30 workers.'
      },
      sanctions: [{ list: 'OFAC', ref: 'OFAC SDN (sb0190)', date: '2025-07-08' }],
      legal: [{ kind: 'sanction', title: 'OFAC designations of Gayk Asatryan, Asatryan LLC and Fortuna LLC', date: '2025-07-08', jurisdiction: 'US', sources: [SB0190] }],
      locations: [loc('俄羅斯', 'Russia', [SB0190])],
      people: [person('Gayk Asatryan', '俄羅斯商人，以旗下公司僱用北韓 IT 工作者；美國 2025 年制裁', 'Russian businessman who used his companies to employ North Korean IT workers; sanctioned by the US in 2025', 'sanctioned', [SB0190])],
      sources: [SB0190],
      related: ['korea-songkwang', 'fortuna-llc']
    },

    'fortuna-llc': {
      names: { zh: 'Fortuna 有限公司', en: 'Fortuna LLC' },
      short: { zh: 'Fortuna LLC', en: 'Fortuna LLC' },
      category: 'foreign',
      descriptions: {
        zh: '俄羅斯公司，由 Gayk Asatryan 擁有或控制。美國財政部 2025-07-08 宣布制裁，指稱該公司預計僱用北韓 Saenal 貿易公司派遣的 50 名北韓 IT 工作者。',
        en: 'A Russian company owned or controlled by Gayk Asatryan. The US Treasury sanctioned it on 8 July 2025, alleging it was to employ 50 North Korean IT workers sent by Korea Saenal Trading Corporation.'
      },
      sanctions: [{ list: 'OFAC', ref: 'OFAC SDN (sb0190)', date: '2025-07-08' }],
      legal: [{ kind: 'sanction', title: 'OFAC designations of Gayk Asatryan, Asatryan LLC and Fortuna LLC', date: '2025-07-08', jurisdiction: 'US', sources: [SB0190] }],
      locations: [loc('俄羅斯', 'Russia', [SB0190])],
      people: [person('Gayk Asatryan', '俄羅斯商人，以旗下公司僱用北韓 IT 工作者；美國 2025 年制裁', 'Russian businessman who used his companies to employ North Korean IT workers; sanctioned by the US in 2025', 'sanctioned', [SB0190])],
      sources: [SB0190],
      related: ['korea-saenal', 'asatryan-llc']
    },

    'quangvietdnbg': {
      names: { zh: 'Quangvietdnbg 國際服務有限公司', en: 'Quangvietdnbg International Services Company Limited' },
      short: { zh: 'Quangvietdnbg', en: 'Quangvietdnbg' },
      category: 'foreign',
      descriptions: {
        zh: '越南公司，由越南人 Nguyen Quang Viet 擁有或控制。美國財政部 2026-03-12 制裁該公司與 Nguyen，指稱他透過公司為北韓人換匯。2023 年中至 2025 年中，他將約 250 萬美元換成加密貨幣，其中包括 Amnokgang 技術開發公司 IT 工作者的收入。',
        en: 'A Vietnamese company owned or controlled by Vietnamese national Nguyen Quang Viet. The US Treasury sanctioned it and Nguyen on 12 March 2026, alleging he used it to exchange currency for North Koreans. Between mid-2023 and mid-2025 he converted about US$2.5 million into cryptocurrency, including earnings of IT workers linked to the Amnokgang Technology Development Company.'
      },
      sanctions: [{ list: 'OFAC', ref: 'E.O. 13810', date: '2026-03-12', basis: 'E.O. 13810' }],
      legal: [{ kind: 'sanction', title: 'OFAC designations of Nguyen Quang Viet and Quangvietdnbg International Services (E.O. 13810)', date: '2026-03-12', jurisdiction: 'US', sources: [SB0416] }],
      locations: [loc('越南', 'Vietnam', [SB0416])],
      people: [person('Nguyen Quang Viet', 'Quangvietdnbg 執行長，為北韓人換匯；美國 2026 年制裁', 'CEO of Quangvietdnbg who exchanged currency for North Koreans; sanctioned by the US in 2026', 'sanctioned', [SB0416])],
      sources: [SB0416],
      related: ['amnokgang']
    },

    'us-laptop-farms': {
      names: { zh: '美國境內的「筆電農場」', en: 'US "laptop farms"' },
      short: { zh: '筆電農場（美國）', en: 'Laptop farms (US)' },
      aliases: ['laptop farm'],
      category: 'foreign',
      descriptions: {
        zh: '「筆電農場」是指美國境內的協助者將雇主寄來的公司筆電放在自家、安裝遠端控制軟體，讓身在海外的北韓 IT 工作者偽裝成在美國上班。美國司法部已起訴多名在自家經營筆電農場的人。\n\n最大的一案是亞利桑那州的 Christina Chapman。司法部指出她協助北韓 IT 工作者進入 309 家美國公司，產生逾 1,700 萬美元收入，她在 2025-07-24 被判刑 102 個月。田納西州納什維爾的 Matthew Knoot 在 2022–2023 年經營筆電農場，被判刑 18 個月。北卡羅來納州的 Emanuel Ashtor 則於 2025 年 1 月被起訴。',
        en: 'A "laptop farm" is where a helper in the US keeps company laptops sent by employers at home and installs remote-control software, so North Korean IT workers abroad can pretend to be working in the US. The US Justice Department has charged several people with running laptop farms from their homes.\n\nThe largest case is Christina Chapman in Arizona. The DOJ says she helped North Korean IT workers into 309 US companies, generating more than US$17 million, and she was sentenced to 102 months on 24 July 2025. Matthew Knoot of Nashville, Tennessee, who ran a laptop farm in 2022–2023, received 18 months. Emanuel Ashtor of North Carolina was charged in January 2025.'
      },
      legal: [
        { kind: 'court', title: 'United States v. Christina Chapman (D.D.C.), sentenced to 102 months', date: '2025-07-24', jurisdiction: 'US (D.D.C.)', sources: ['doj-2025-07-24-chapman'] },
        { kind: 'indictment', title: 'Indictment of Jin Sung-Il, Pak Jin-Song and facilitators including Emanuel Ashtor', date: '2025-01-23', jurisdiction: 'US', sources: ['doj-2025-01-23'] },
        { kind: 'court', title: 'United States v. Matthew Isaac Knoot (M.D. Tenn.), sentenced to 18 months', date: '2026-05', jurisdiction: 'US (M.D. Tenn.)', sources: ['doj-2026-05-06-knoot-prince', 'other-bleepingcomputer-2026-05-laptop-farms'] }
      ],
      locations: [
        loc('美國亞利桑那州', 'Arizona, US', ['doj-2025-07-24-chapman']),
        loc('美國田納西州納什維爾', 'Nashville, Tennessee, US', ['other-bleepingcomputer-2026-05-laptop-farms']),
        loc('美國北卡羅來納州', 'North Carolina, US', ['doj-2025-01-23'])
      ],
      people: [
        person('Christina Chapman', '在亞利桑那州家中經營筆電農場；2025 年認罪並判刑 102 個月', 'Ran a laptop farm from her Arizona home; pleaded guilty and sentenced to 102 months in 2025', 'indicted', ['doj-2025-07-24-chapman']),
        person('Matthew Isaac Knoot', '在納什維爾住處經營筆電農場；2024 年被起訴，判刑 18 個月', 'Ran a laptop farm from his Nashville homes; charged in 2024, sentenced to 18 months', 'indicted', ['other-bleepingcomputer-2026-05-laptop-farms']),
        person('Emanuel Ashtor', '美國人，被控在北卡羅來納州住處經營筆電農場；2025 年起訴', 'US national accused of running a laptop farm at his North Carolina home; charged in 2025', 'indicted', ['doj-2025-01-23'])
      ],
      sources: ['doj-2025-07-24-chapman', 'doj-2025-01-23', 'doj-2026-05-06-knoot-prince', 'other-bleepingcomputer-2026-05-laptop-farms'],
      related: ['taggcar', 'wang-shell-companies']
    },

    'wang-shell-companies': {
      names: { zh: 'Hopana Tech 等美國空殼公司', en: 'Hopana Tech and related US shell companies' },
      short: { zh: 'Hopana Tech 等空殼公司', en: 'Hopana Tech et al.' },
      aliases: ['Hopana Tech LLC', 'Tony WKJ LLC', 'Independent Lab LLC'],
      category: 'foreign',
      descriptions: {
        zh: '美國司法部 2025-06-30 公布一起案件，司法部指出新澤西州的 Zhenxing Wang 與 Kejia Wang 設立了 Hopana Tech、Tony WKJ、Independent Lab 三家空殼公司。這些公司配有網站與銀行帳戶，讓海外 IT 工作者看似在為正當的美國企業工作。受害公司付的錢經這些帳戶轉給海外共犯。\n\n司法部表示這個計畫為北韓 IT 工作者取得美國公司的遠端工作，收入逾 500 萬美元。兩人也在自家代管公司筆電。Kejia Wang 被起訴時已同意認罪，兩人都在 2026 年 4 月被判入獄。同案另有六名中國籍與兩名台灣籍被告遭起訴，對他們的指控尚未經法院審理。',
        en: 'In a case announced by the US Justice Department on 30 June 2025, the DOJ says Zhenxing Wang and Kejia Wang of New Jersey set up three shell companies: Hopana Tech, Tony WKJ and Independent Lab. The companies had websites and bank accounts to make overseas IT workers look as if they worked for legitimate US businesses. Payments from victim companies passed through these accounts to co-conspirators abroad.\n\nThe DOJ says the scheme won North Korean IT workers remote jobs at US companies, bringing in more than US$5 million. The two also hosted company laptops at home. Kejia Wang agreed to plead guilty when he was charged, and both men were sentenced to prison in April 2026. Six Chinese and two Taiwanese nationals were also charged in the case, and the charges against them have not been tried.'
      },
      legal: [
        { kind: 'indictment', title: 'DPRK RevGen: charges against Zhenxing Wang and Kejia Wang (D. Mass.)', date: '2025-06-30', jurisdiction: 'US (D. Mass.)', sources: ['doj-2025-06-30'] },
        { kind: 'court', title: 'Kejia Wang and Zhenxing Wang sentenced to prison (D. Mass.)', date: '2026-04-15', jurisdiction: 'US (D. Mass.)', sources: ['doj-2026-04-15-wang', 'other-bleepingcomputer-2026-05-laptop-farms'] }
      ],
      locations: [loc('美國新澤西州', 'New Jersey, US', ['doj-2025-06-30'])],
      people: [
        person('Zhenxing Wang', '新澤西州；2025 年被捕並起訴，2026 年判刑入獄', 'New Jersey; arrested and indicted in 2025, sentenced to prison in 2026', 'indicted', ['doj-2025-06-30', 'other-bleepingcomputer-2026-05-laptop-farms']),
        person('Kejia Wang', '新澤西州；2025 年被起訴並同意認罪，2026 年判刑入獄', 'New Jersey; charged in 2025 and agreed to plead guilty, sentenced to prison in 2026', 'indicted', ['doj-2025-06-30', 'other-bleepingcomputer-2026-05-laptop-farms'])
      ],
      sources: ['doj-2025-06-30', 'doj-2026-04-15-wang', 'other-bleepingcomputer-2026-05-laptop-farms'],
      related: ['us-laptop-farms']
    },

    'taggcar': {
      names: { zh: 'Taggcar 公司', en: 'Taggcar Inc.' },
      short: { zh: 'Taggcar', en: 'Taggcar' },
      category: 'foreign',
      descriptions: {
        zh: '美國人 Erick Ntekereze Prince 經營的公司。據 BleepingComputer 轉述美國司法部的判刑公告，他在 2020-06 至 2024-08 間透過 Taggcar 協助至少 3 名北韓 IT 工作者取得美國公司的遠端工作。受害公司付出逾 94.3 萬美元薪資，大多流向海外。他已認罪，被判刑 18 個月。',
        en: 'A company run by US national Erick Ntekereze Prince. According to BleepingComputer\'s account of the US Justice Department\'s sentencing announcement, between June 2020 and August 2024 he used Taggcar to help at least three North Korean IT workers get remote jobs at US companies. Those companies paid over US$943,000 in salary, most of it sent abroad. He pleaded guilty and was sentenced to 18 months.'
      },
      legal: [
        { kind: 'indictment', title: 'Indictment of Jin Sung-Il, Pak Jin-Song and facilitators including Erick Ntekereze Prince', date: '2025-01-23', jurisdiction: 'US', sources: ['doj-2025-01-23'] },
        { kind: 'court', title: 'Erick Ntekereze Prince sentenced to 18 months (S.D. Fla.)', date: '2026-05', jurisdiction: 'US (S.D. Fla.)', sources: ['doj-2026-05-06-knoot-prince', 'other-bleepingcomputer-2026-05-laptop-farms'] }
      ],
      people: [person('Erick Ntekereze Prince', 'Taggcar 經營者，美國人；2025 年起訴，認罪並判刑 18 個月', 'Operator of Taggcar, a US national; charged in 2025, pleaded guilty and sentenced to 18 months', 'indicted', ['doj-2025-01-23', 'other-bleepingcomputer-2026-05-laptop-farms'])],
      sources: ['doj-2026-05-06-knoot-prince', 'other-bleepingcomputer-2026-05-laptop-farms', 'doj-2025-01-23'],
      related: ['us-laptop-farms']
    },

    /* ===================== partners：合作的犯罪集團 ===================== */

    'play-ransomware': {
      names: { zh: 'Play 勒索軟體集團', en: 'Play ransomware group' },
      short: { zh: 'Play', en: 'Play' },
      aliases: ['Play', 'PlayCrypt'],
      category: 'foreign',
      descriptions: {
        zh: '以 Play 勒索軟體犯案的犯罪集團。資安公司 Palo Alto Networks Unit 42 在 2024-10-30 報告指出，北韓的 Jumpy Pisces（即 Andariel）在 2024 年 5 月入侵一個組織，同一個被盜帳號其後被用於部署 Play 勒索軟體。Unit 42 以「中等信心」判斷雙方在合作。\n\nUnit 42 也指出，尚不清楚 Andariel 是 Play 的正式加盟者，或僅擔任初始存取仲介、販賣入侵管道。Play 的外洩網站則自稱不經營加盟模式。這是單一廠商的評估，尚未經官方確認。',
        en: 'A criminal group that uses Play ransomware. On 30 October 2024 Palo Alto Networks Unit 42 reported that after North Korea\'s Jumpy Pisces (Andariel) broke into an organisation in May 2024, the same stolen account was later used to deploy Play ransomware. Unit 42 assesses with "moderate confidence" that the two were collaborating.\n\nUnit 42 adds that it is unclear whether Andariel became a formal Play affiliate or only sold access as an initial-access broker. Play\'s own leak site says it does not run an affiliate programme. This is one vendor\'s assessment, not officially confirmed.'
      },
      intel: [
        intel('2024-10-30', ['other-unit42-2024-10-30-play'], 'Unit 42：以中等信心判斷 Jumpy Pisces（Andariel）或其一部分與 Play 勒索軟體集團合作。', 'Unit 42: moderate confidence that Jumpy Pisces (Andariel), or a faction of it, is collaborating with the Play ransomware group.')
      ],
      sources: ['other-unit42-2024-10-30-play'],
      related: ['andariel']
    },

    'qilin-ransomware': {
      names: { zh: 'Qilin 勒索軟體集團', en: 'Qilin ransomware group' },
      short: { zh: 'Qilin', en: 'Qilin' },
      aliases: ['Qilin', 'Agenda'],
      category: 'foreign',
      descriptions: {
        zh: '經營「勒索軟體即服務」的犯罪集團，將勒索軟體租給加盟者使用。據 BleepingComputer 轉述，Microsoft 2025-03 指出北韓的 Moonstone Sleet 自 2025-02 下旬起在少數組織部署 Qilin 勒索軟體，這是 Moonstone Sleet 首次使用他人經營的勒索軟體。\n\n這是單一廠商的觀察，尚未經官方確認。',
        en: 'A criminal group running "ransomware as a service", renting its ransomware to affiliates. According to BleepingComputer, Microsoft said in March 2025 that North Korea\'s Moonstone Sleet had, since late February 2025, deployed Qilin ransomware at a small number of organisations, the first time it had used ransomware run by someone else.\n\nThis is one vendor\'s observation, not officially confirmed.'
      },
      intel: [
        intel('2025-03', ['other-bleepingcomputer-2025-03-qilin'], '據 BleepingComputer，Microsoft 表示 Moonstone Sleet 自 2025-02 下旬起部署 Qilin 勒索軟體。', 'According to BleepingComputer, Microsoft says Moonstone Sleet has deployed Qilin ransomware since late February 2025.')
      ],
      sources: ['other-bleepingcomputer-2025-03-qilin'],
      related: ['moonstone-sleet']
    }
  });

  /* ===================== 反向連結：組織樹上的實體 → 獨立區塊 ===================== */

  DPRK.addPatch('office-39', {
    related: ['korea-daesong-bank'],
    sources: [UN],
    intel: [intel('2016-11-30', [UN], '聯合國名單指出朝鮮大成銀行由 39 號室擁有與控制（見「金融管道」區塊）。', 'The UN list says Korea Daesong Bank is owned and controlled by Office 39 (see the "Financial channels" block).')]
  });

  DPRK.addPatch('lazarus', {
    related: ['tornado-cash', 'blender-io', 'sinbad-io', 'garantex', 'otc-traders-china'],
    sources: ['ofac-2022-08-08-tornado', 'ofac-2022-05-06-blender', 'ofac-2023-11-29-sinbad', 'ofac-2020-03-02-sm924'],
    intel: [
      intel('2020-03-02', ['ofac-2020-03-02-sm924'], '美國財政部制裁兩名中國人，指稱他們為 Lazarus 移轉 2018 年交易所竊案的約 1 億美元（見「洗錢與變現服務」區塊）。', 'The US Treasury sanctions two Chinese nationals for moving about US$100 million from 2018 exchange thefts for Lazarus (see the "Laundering and cash-out services" block).'),
      intel('2022-05-06', ['ofac-2022-05-06-blender'], '美國財政部指出 Axie Infinity 竊案有逾 2,050 萬美元經混幣器 Blender.io 處理。', 'The US Treasury says more than US$20.5 million from the Axie Infinity theft went through the Blender.io mixer.'),
      intel('2022-08-08', ['ofac-2022-08-08-tornado'], '美國財政部制裁混幣器 Tornado Cash，指稱 Lazarus 有逾 4.55 億美元贓款經其洗白。', 'The US Treasury sanctioned the Tornado Cash mixer, saying more than US$455 million stolen by Lazarus passed through it.'),
      intel('2023-11-29', ['ofac-2023-11-29-sinbad'], '美國財政部稱混幣器 Sinbad.io 是 Lazarus 的主要洗錢工具。', 'The US Treasury calls the Sinbad.io mixer a key Lazarus laundering tool.')
    ]
  });

  DPRK.addPatch('amnokgang', {
    related: ['quangvietdnbg'],
    sources: [SB0416]
  });

  DPRK.addPatch('andariel', {
    related: ['play-ransomware'],
    sources: ['other-unit42-2024-10-30-play'],
    intel: [intel('2024-10-30', ['other-unit42-2024-10-30-play'], 'Unit 42 以中等信心判斷 Jumpy Pisces（Andariel）與 Play 勒索軟體集團合作（見「合作的犯罪集團」區塊）。', 'Unit 42 assesses with moderate confidence that Jumpy Pisces (Andariel) is collaborating with the Play ransomware group (see the "Criminal partners" block).')]
  });

  DPRK.addPatch('moonstone-sleet', {
    related: ['qilin-ransomware']
  });
})();

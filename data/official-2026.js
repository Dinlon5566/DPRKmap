/*
 * data/official-2026.js — 2023–2026 年的官方行動：起訴、沒收、制裁、警示，以及 IT 工作者相關公告。
 * 只用 DPRK.addSources 以外的補充 API（addPatch、addFacts、addEntities、addCodenames、setKo），不改別人的檔。
 */
(function () {
  function P(zh, en) { return { zh: zh, en: en }; }
  function lg(kind, title, date, jurisdiction, sources, zh, en) {
    var o = { kind: kind, title: title, date: date, jurisdiction: jurisdiction, sources: sources };
    if (zh) o.summary = P(zh, en);
    return o;
  }
  function person(name, zh, en, status, sources) {
    return { name: name, role: P(zh, en), status: status, sources: sources };
  }

  var REVGEN = 'doj-2025-11-14-revgen';
  var OHIO = 'doj-2026-10-13-it-workers';
  var PSA26 = 'other-fbi-psa-2026-10-13';
  var DIDENKO = 'doj-2026-02-19-didenko-sentenced';
  var SDGA = 'doj-2026-03-20-sdga-sentenced';
  var AU25 = 'other-au-fm-2025-11-06-cyber-sanctions';
  var DFAT25 = 'other-dfat-2025-11-06-listings';

  /* ---------- 美國境內協助者：筆電農場與身分販售 ---------- */
  DPRK.addPatch('us-laptop-farms', {
    sources: [REVGEN, OHIO, DIDENKO, SDGA],
    legal: [
      lg('court', 'Guilty pleas of Audricus Phagnasay, Jason Salazar and Alexander Paul Travis (S.D. Ga.) and Oleksandr Didenko (D.D.C.)', '2025-11-14', 'US (S.D. Ga.; D.D.C.)', [REVGEN],
        '美國司法部 2025-11-14 宣布，喬治亞州南區的三名美國人承認電信詐欺共謀罪。司法部指出三人提供美國身分給海外 IT 工作者，並在自宅存放公司筆電，該計畫共取得約 128 萬美元薪資，其中 Travis 為現役陸軍軍人。烏克蘭籍的 Didenko 亦在哥倫比亞特區認罪，司法部指出他販售遭竊的美國人身分，使海外 IT 工作者得以受僱於 40 家美國公司，並同意沒收逾 140 萬美元。',
        'On 14 November 2025 the US Justice Department announced that three US nationals in the Southern District of Georgia had pleaded guilty to wire fraud conspiracy. The department said they supplied US identities to overseas IT workers and hosted company laptops at their homes, in a scheme that drew about US$1.28 million in salary payments; Travis was an active-duty US Army soldier. Didenko, a Ukrainian national, also pleaded guilty in the District of Columbia. The department said he sold stolen US identities that let overseas IT workers obtain jobs at 40 US companies, and he agreed to forfeit more than US$1.4 million.'),
      lg('court', 'Sentencing of Oleksandr Didenko (D.D.C.)', '2026-02-19', 'US (D.D.C.)', [DIDENKO],
        '哥倫比亞特區聯邦檢察官辦公室 2026-02-19 宣布，烏克蘭籍的 Oleksandr Didenko 被判處 60 個月有期徒刑及 12 個月監督釋放，並須支付 46,547.28 美元賠償。檢方指出他多年間竊取美國公民的身分並售予北韓工作者，使其在 40 家美國公司詐取工作。他於 2025-11-10 就電信詐欺共謀與加重身分盜竊認罪，並同意沒收逾 140 萬美元。',
        'On 19 February 2026 the US Attorney\'s Office for the District of Columbia announced that the Ukrainian national Oleksandr Didenko had been sentenced to 60 months in prison and 12 months of supervised release, and ordered to pay US$46,547.28 in restitution. Prosecutors said that over several years he stole the identities of US citizens and sold them to North Korean workers, who used them to obtain jobs at 40 US companies by fraud. He pleaded guilty on 10 November 2025 to wire fraud conspiracy and aggravated identity theft and agreed to forfeit more than US$1.4 million.'),
      lg('court', 'Sentencing of Alexander Paul Travis, Jason Salazar and Audricus Phagnasay (S.D. Ga.)', '2026-03-20', 'US (S.D. Ga.)', [SDGA],
        '喬治亞州南區聯邦檢察官辦公室 2026-03-20 宣布，三人各就一項電信詐欺共謀罪認罪後被判刑。Alexander Paul Travis 被判處 12 個月有期徒刑及三年監督釋放，並沒收 193,265 美元。Jason Salazar 與 Audricus Phagnasay 分別沒收 409,876 美元與 681,926 美元，新聞稿的這一段未載明兩人的刑期。檢方指出三人讓海外 IT 工作者以其名義製作履歷、通過雇主審查、開立銀行帳戶，並在收到公司筆電後安裝未經授權的遠端存取軟體。',
        'On 20 March 2026 the US Attorney\'s Office for the Southern District of Georgia announced that the three men had been sentenced after each pleaded guilty to one count of wire fraud conspiracy. Alexander Paul Travis was sentenced to 12 months in prison and three years of supervised release and forfeited US$193,265. Jason Salazar and Audricus Phagnasay forfeited US$409,876 and US$681,926 respectively. The relevant passage of the release does not give their prison terms. Prosecutors said the three let overseas IT workers use their names to create résumés, pass employer vetting and open bank accounts, and installed unauthorised remote-access software on company laptops they received.'),
      lg('indictment', 'United States v. Sun Sheng Ming et al. (N.D. Ohio), with the Texas searches of Operation Lonestar Roundup', '2026-10-13', 'US (N.D. Ohio; Texas)', [OHIO],
        '美國司法部 2026-10-13 宣布，俄亥俄州北區起訴十名居住在中國的被告、兩名美國人及兩名身分仍保密的被告，罪名包括電信詐欺、洗錢與身分盜用。起訴書指稱該計畫自 2019 年持續至約 2025-07，以盜用或偽造的身分與美國境內的筆電農場，使北韓 IT 工作者受僱於逾 70 家美國公司，取得逾 300 萬美元收入，並稱這些收入據信流向受制裁、由北韓控制的實體。同一公告指出，FBI 於 2026-09-21 至 25 日在德州搜索 40 餘處疑似筆電農場的住所。',
        'On 13 October 2026 the US Justice Department announced an indictment in the Northern District of Ohio against ten China-based defendants, two US nationals and two defendants whose names remain sealed, on wire fraud, money laundering and identity theft charges. The indictment alleges that from 2019 to about July 2025 the scheme used stolen or fabricated identities and US laptop farms to place North Korean IT workers at more than 70 US companies, earning over US$3 million that is believed to have gone to sanctioned entities controlled by the DPRK. The same release said the FBI searched more than 40 suspected laptop-farm residences in Texas between 21 and 25 September 2026.')
    ],
    incidents: [
      { date: '2026-09', name: P('德州筆電農場搜索行動（Operation Lonestar Roundup）', 'Texas laptop-farm searches (Operation Lonestar Roundup)'),
        summary: P('美國司法部指出，FBI 於 2026-09-21 至 25 日搜索德州 40 餘處已知或疑似筆電農場的住所，扣押約 187 台筆電與 KVM 裝置，並稱這些裝置被用來為北韓受制裁的武器計畫賺取收入。',
          'The US Justice Department said the FBI searched more than 40 Texas residences known or suspected to be laptop farms between 21 and 25 September 2026, seizing about 187 laptops and KVM devices that it said were used to earn revenue for the DPRK\'s sanctioned weapons programmes.'),
        loss: P('扣押約 187 台裝置', 'about 187 devices seized'),
        confidence: 'confirmed', sources: [OHIO] }
    ],
    people: [
      person('Alexander Paul Travis', '美國現役陸軍軍人。美國司法部指稱他提供身分並在自宅存放公司筆電，至少收取 51,397 美元。2025 年就電信詐欺共謀認罪，2026-03 被判處 12 個月有期徒刑及三年監督釋放，並沒收 193,265 美元', 'Active-duty US Army soldier. The US Justice Department says he supplied his identity and hosted company laptops at home for at least US$51,397. Pleaded guilty to wire fraud conspiracy in 2025; sentenced in March 2026 to 12 months in prison and three years of supervised release, and forfeited US$193,265', 'indicted', [REVGEN, SDGA]),
      person('Jason Salazar', '美國人。美國司法部指稱他提供身分並在自宅存放公司筆電。2025 年就電信詐欺共謀認罪，2026-03 被判刑並沒收 409,876 美元，新聞稿的相關段落未載明刑期', 'US national. The US Justice Department says he supplied his identity and hosted company laptops at home. Pleaded guilty to wire fraud conspiracy in 2025; sentenced in March 2026 and forfeited US$409,876, with the prison term not given in the relevant passage of the release', 'indicted', [REVGEN, SDGA]),
      person('Audricus Phagnasay', '美國人。美國司法部指稱他提供身分並在自宅存放公司筆電。2025 年就電信詐欺共謀認罪，2026-03 被判刑並沒收 681,926 美元，新聞稿的相關段落未載明刑期', 'US national. The US Justice Department says he supplied his identity and hosted company laptops at home. Pleaded guilty to wire fraud conspiracy in 2025; sentenced in March 2026 and forfeited US$681,926, with the prison term not given in the relevant passage of the release', 'indicted', [REVGEN, SDGA]),
      person('Oleksandr Didenko', '烏克蘭人。美國司法部指稱他向北韓 IT 工作者販售遭竊的美國人身分，2024 年在波蘭被捕、引渡至美國。2025-11 就電信詐欺共謀與加重身分盜竊認罪，2026-02 被判處 60 個月有期徒刑', 'Ukrainian national. The US Justice Department says he sold stolen US identities to North Korean IT workers; arrested in Poland in 2024 and extradited to the US. Pleaded guilty in November 2025 to wire fraud conspiracy and aggravated identity theft; sentenced in February 2026 to 60 months in prison', 'indicted', [REVGEN, DIDENKO]),
      person('Michael James Bostelle', '賓夕法尼亞州的美國人，2026 年在俄亥俄州北區的 IT 工作者案中遭起訴並被捕', 'US national from Pennsylvania, charged and arrested in 2026 in the Northern District of Ohio IT-worker case', 'indicted', [OHIO]),
      person('Juan Cecilio Pena Carrillo', '德州的美國人，2026 年在俄亥俄州北區的 IT 工作者案中遭起訴並被捕', 'US national from Texas, charged and arrested in 2026 in the Northern District of Ohio IT-worker case', 'indicted', [OHIO])
    ]
  });

  /* ---------- IT 工作者整體：起訴、制裁與各國警示 ---------- */
  DPRK.addPatch('it-worker-unit-mid', {
    sources: [REVGEN, OHIO, PSA26, 'other-au-fm-2026-10-23-it-sanctions', 'other-dfat-2024-08-26-it-advisory'],
    legal: [
      lg('advisory', 'Australian Sanctions Office: Advisory Note on DPRK information technology (IT) workers', '2024-08-26', 'Australia', ['other-dfat-2024-08-26-it-advisory'],
        '澳洲外交貿易部制裁辦公室 2024-08-26 首次發布注意事項，2026-07-31 更新。注意事項提醒北韓 IT 工作者冒充他國國民，試圖取得包括澳洲企業在內的遠端工作，並指出付款給北韓 IT 工作者違反聯合國安理會制裁與澳洲的自主制裁。',
        'The Australian Sanctions Office in the Department of Foreign Affairs and Trade first published this advisory note on 26 August 2024 and updated it on 31 July 2026. It warns that North Korean IT workers pose as nationals of other countries to obtain remote work, including from Australian businesses, and says that paying them breaches UN Security Council sanctions and Australia\'s autonomous sanctions.'),
      lg('sanction', 'Australian targeted financial sanctions and travel bans on two individuals and two entities supporting North Korean IT worker networks', '2026-10-23', 'Australia', ['other-au-fm-2026-10-23-it-sanctions'],
        '澳洲外長 2026-10-23 宣布，對兩名個人與兩個實體實施定向金融制裁與旅行禁令，理由是這些對象協助北韓利用詐欺的 IT 工作者為核武與彈道飛彈計畫籌資。新聞稿指出此舉依據多邊制裁監督小組的調查結果，並與歐盟等夥伴協調，但未列出被制裁者的名稱。',
        'On 23 October 2026 Australia\'s foreign minister announced targeted financial sanctions and travel bans on two individuals and two entities for helping North Korea use fraudulent IT workers to raise money for its nuclear and ballistic missile programmes. The release says the move draws on the findings of the Multilateral Sanctions Monitoring Team and was coordinated with partners including the EU, but it does not name those sanctioned.'),
      lg('advisory', 'Additional Guidance on the DPRK Information Technology Workers (I-101823-PSA), issued jointly by the US and the ROK', '2023-10-18', 'US; ROK', ['other-fbi-psa-2023-10-18'],
        '美國國務院、FBI 與南韓外交部、國家情報院、警察廳 2023-10-18 聯合更新 2022 年的指引，補充北韓 IT 工作者自 2022 年以來的新手法與警訊，並指出僱用他們可能導致智慧財產、資料與資金遭竊。',
        'On 18 October 2023 the US State Department and FBI, with South Korea\'s Ministry of Foreign Affairs, National Intelligence Service and National Police Agency, updated their 2022 guidance with tradecraft North Korean IT workers had adopted since then, warning that hiring them risks theft of intellectual property, data and funds.'),
      lg('advisory', 'OFSI: North Korean IT workers advisory: signs to watch for', '2024-09-12', 'UK', ['other-ofsi-2024-09-12-it-workers'],
        '英國金融制裁執行辦公室 2024-09-12 指出，北韓 IT 工作者主要在俄羅斯與中國，亦在亞洲其他地區、非洲與拉丁美洲，隱瞞身分向英美等國企業承接遠端工作，其收入違反制裁流向北韓政權。',
        'On 12 September 2024 the UK Office of Financial Sanctions Implementation said North Korean IT workers, based mainly in Russia and China but also elsewhere in Asia, Africa and Latin America, conceal their identity to win remote work from UK, US and other companies, and that their income reaches the regime in breach of sanctions.'),
      lg('advisory', 'BfV Private Sector Security Advisory 02/2024: North Korean IT Workers', '2024-10-01', 'Germany', ['other-bfv-2024-10-01-it-workers'],
        '德國聯邦憲法保衛局 2024-10-01 指出，北韓情報機關為賺取外匯在全球從事攻擊性網路行動，並利用偽裝身分的 IT 人員承接遠端工作，其所得歸北韓政府。',
        'On 1 October 2024 Germany\'s Federal Office for the Protection of the Constitution said North Korean intelligence services conduct offensive cyber operations worldwide to earn foreign currency, including through disguised IT specialists doing remote freelance work whose earnings go to the North Korean government.'),
      lg('advisory', 'FBI PSA I-012325-PSA: "North Korean IT Workers Conducting Data Extortion"', '2025-01-23', 'US', ['other-fbi-psa-2025-01-23'],
        'FBI 2025-01-23 指出，北韓 IT 工作者被發現後，曾扣住竊得的專有資料與程式碼要求贖金，部分案例並公開受害公司的程式碼。',
        'On 23 January 2025 the FBI said North Korean IT workers, once discovered, had held stolen proprietary data and code for ransom, in some cases publishing victim companies\' code.'),
      lg('advisory', 'FBI PSA I-072325-4-PSA: "North Korean IT Worker Threats to U.S. Businesses"', '2025-07-23', 'US', ['other-fbi-psa-2025-07-23'],
        'FBI 2025-07-23 更新先前的指引，指出北韓 IT 工作者借助知情或不知情的美國協助者取得工作，協助者代管筆電、轉寄設備、開立帳戶並代為出席面試。',
        'On 23 July 2025 the FBI updated its earlier guidance, saying North Korean IT workers rely on witting and unwitting US facilitators who host laptops, reship devices, open accounts and sit interviews on their behalf.'),
      lg('advisory', 'Joint Statement on North Korean Information Technology Workers (US, ROK, Japan)', '2025-08-27', 'US; ROK; Japan', ['other-mofa-kr-2025-08-27-it-joint-statement'],
        '美日韓 2025-08-27 發表聯合聲明，指出北韓持續向全球派出 IT 工作者賺取收入以支應武器計畫，他們以 AI 工具掩飾身分與所在地，並可能涉入區塊鏈產業的惡意網路活動。',
        'On 27 August 2025 the US, South Korea and Japan said in a joint statement that the DPRK keeps dispatching IT workers worldwide to fund its weapons programmes, that they use AI tools to disguise their identities and locations, and that they are likely involved in malicious cyber activity, especially in the blockchain industry.'),
      lg('sanction', 'OFAC designation of IT-worker team leader Yun Song Guk and two associates (E.O. 13810)', '2026-03-12', 'US', ['ofac-2026-03-12'],
        '美國財政部 2026-03-12 制裁在寮國 Boten 帶領北韓 IT 工作者團隊的 Yun Song Guk，以及與其往來的 Hoang Minh Quang 與 York Louis Celestino Herrera。公告未說明該團隊隸屬北韓何單位。',
        'On 12 March 2026 the US Treasury sanctioned Yun Song Guk, who it says leads a team of North Korean IT workers in Boten, Laos, together with his associates Hoang Minh Quang and York Louis Celestino Herrera. The release does not say which North Korean organisation the team belongs to.'),
      lg('advisory', 'Alert to Countries, Companies, and Other Entities Regarding North Korean IT Workers (eleven countries)', '2026-07-31', 'Japan; US; ROK; Australia; Canada; France; Germany; Italy; Netherlands; New Zealand; UK', ['other-de-aa-2026-07-31-it-alert'],
        '日、美、韓、澳、加、法、德、義、荷、紐、英十一國政府機關 2026-07-31 聯合發布警示，指出北韓 IT 工作者冒充他國國民承接工作，將薪資匯回其北韓上級機關，並涉及資料外洩與加密貨幣竊取，且日益以 AI 掩飾身分。',
        'On 31 July 2026 government agencies of eleven countries (Japan, the US, South Korea, Australia, Canada, France, Germany, Italy, the Netherlands, New Zealand and the UK) issued a joint alert saying North Korean IT workers pose as other nationals to win contracts and remit their pay to their parent agencies in North Korea, are involved in data exfiltration and cryptocurrency theft, and increasingly use AI to hide their identities.'),
      lg('indictment', 'United States v. Sun Sheng Ming et al. (N.D. Ohio)', '2026-10-13', 'US (N.D. Ohio)', [OHIO],
        '十名居住在中國的被告與兩名美國人等遭起訴，被控以筆電農場使北韓 IT 工作者受僱於逾 70 家美國公司。詳見美國筆電農場。',
        'Ten China-based defendants, two US nationals and others were charged with using laptop farms to place North Korean IT workers at more than 70 US companies. See US laptop farms.'),
      lg('advisory', 'FBI PSA I-101326-PSA: "North Korean IT Workers Expanding Use of Facilitators, Broadening Recruitment"', '2026-10-13', 'US', [PSA26],
        'FBI 2026-10-13 指出，北韓 IT 工作者愈來愈依賴美國協助者，改用較多、規模較小的筆電農場，將工作轉包給第三國自由工作者，並開始鎖定國防承包商與招募現役軍人。',
        'On 13 October 2026 the FBI said North Korean IT workers increasingly rely on US facilitators, spread their laptops across more and smaller farms, subcontract work to third-country freelancers, and have begun targeting defence contractors and recruiting active-duty service members.'),
      lg('advisory', 'Joint Statement on DPRK Sanctions (eleven countries and the EU)', '2026-10-28', 'Australia; Canada; France; Germany; Italy; Japan; Netherlands; New Zealand; ROK; UK; US; EU', ['other-eeas-2026-10-28-joint-statement'],
        '十一國與歐盟 2026-10-28 發表聯合聲明，指出歐盟、澳洲與美國已制裁涉及惡意網路活動、海外勞工與俄朝合作的北韓行為者，並指出多邊制裁監督小組前兩份報告所述的 IT 工作者詐騙為北韓武器計畫提供資金。',
        'On 28 October 2026 eleven countries and the EU said in a joint statement that the EU, Australia and the US had sanctioned DPRK actors involved in malicious cyber activity, overseas labour and DPRK-Russia cooperation, and that the IT-worker fraud described in the Multilateral Sanctions Monitoring Team\'s first two reports funds Pyongyang\'s weapons programmes.')
    ],
    intel: [
      { date: '2026-10-13', sources: [PSA26],
        summary: P('FBI 2026-10-13 的公告指出，北韓多個政府機關營運 IT 工作者，包括主要情報機關偵察情報總局（偵察總局改名後的名稱）與核計畫相關機關，其中規模最大者可能是軍需工業部。公告並稱北韓政府據估計取得 IT 工作者收入的 85% 至 90%，IT 工作者以數十個小組運作，每組約十餘名役齡男性。',
          'An FBI announcement of 13 October 2026 says several North Korean government bodies run IT workers, including the country\'s main intelligence agency, the Reconnaissance and Intelligence General Bureau (the renamed RGB), and bodies tied to the nuclear programme, and that the largest operator is likely the Munitions Industry Department. It says the government receives an estimated 85 to 90 percent of the workers\' revenue, and that they operate in dozens of teams of about a dozen military-aged men.') },
      { date: '2026-07-31', sources: ['other-de-aa-2026-07-31-it-alert'],
        summary: P('十一國 2026-07-31 的聯合警示指出，許多北韓 IT 工作者居住在北韓、中國與俄羅斯，亦有人在東南亞與非洲，並透過美國等地第三方經營的筆電農場、VPN 與遠端桌面工具隱藏所在地。',
          'The eleven-country alert of 31 July 2026 says many North Korean IT workers live in North Korea, China and Russia, others in Southeast Asia and Africa, and that they hide their location through laptop farms run by third parties in the US and elsewhere, VPNs and remote-desktop tools.') }
    ],
    people: [
      person('Yun Song Guk', '美國財政部指稱他在寮國 Boten 帶領北韓 IT 工作者團隊承接自由接案工作，2026 年遭美國制裁。公告未說明其隸屬單位', 'The US Treasury says he leads a team of North Korean IT workers doing freelance work from Boten, Laos. Sanctioned by the US in 2026; the release does not name his parent organisation', 'sanctioned', ['ofac-2026-03-12']),
      person('Hoang Minh Quang', '美國財政部指稱他與 Yun Song Guk 有數十筆、合計逾 7 萬美元的金融往來，2026 年遭美國制裁', 'The US Treasury says he conducted several dozen transactions totalling more than US$70,000 with Yun Song Guk. Sanctioned by the US in 2026', 'sanctioned', ['ofac-2026-03-12']),
      person('York Louis Celestino Herrera', '美國財政部指稱他替 Yun Song Guk 開發自由接案的 IT 服務合約，2026 年遭美國制裁', 'The US Treasury says he developed freelance IT service contracts for Yun Song Guk. Sanctioned by the US in 2026', 'sanctioned', ['ofac-2026-03-12'])
    ]
  });

  DPRK.addPatch('mid', {
    intel: [
      { date: '2026-10-13', sources: [PSA26], see: 'it-worker-unit-mid',
        summary: P('FBI 2026-10-13 的公告認為，軍需工業部可能是北韓 IT 工作者規模最大的營運機關。', 'An FBI announcement of 13 October 2026 assesses that the Munitions Industry Department is likely the largest operator of North Korean IT workers.') }
    ]
  });

  DPRK.addPatch('rgb', {
    intel: [
      { date: '2026-10-13', sources: [PSA26], see: 'it-worker-unit-mid',
        summary: P('FBI 2026-10-13 的公告以改名後的「偵察情報總局」稱呼偵察總局，並將其列為營運 IT 工作者的北韓機關之一。', 'An FBI announcement of 13 October 2026 lists the RGB, under its new name the Reconnaissance and Intelligence General Bureau, among the North Korean bodies that run IT workers.') }
    ]
  });

  /* ---------- APT38：2023 年竊案所得的沒收告訴 ---------- */
  DPRK.addPatch('apt38-bluenoroff', {
    sources: [REVGEN],
    legal: [
      lg('complaint', 'Civil forfeiture complaints 1:25-cv-03771 and 1:25-cv-03943 (D.D.C.) against USDT seized from APT38 actors', '2025-11-14', 'US (D.D.C.)', [REVGEN],
        '美國司法部於 2025-10-24 與 2025-11-14 在哥倫比亞特區提出兩件民事沒收告訴，請求沒收 FBI 於 2025-03 自 APT38 行為者扣押、合計逾 1,500 萬美元的 USDT 穩定幣。司法部稱 APT38 為北韓軍方駭客組織，並指稱這些資金來自 2023 年四起未具名的竊案：2023-07 愛沙尼亞與巴拿馬的兩家支付處理商（約 3,700 萬與 1 億美元），以及 2023-11 巴拿馬與塞席爾的兩家交易所（約 1.38 億與 1.07 億美元）。',
        'On 24 October and 14 November 2025 the US Justice Department filed two civil forfeiture complaints in the District of Columbia seeking more than US$15 million in USDT stablecoin that the FBI seized from APT38 actors in March 2025. The department called APT38 a North Korean military hacking group and alleged the funds came from four unnamed 2023 thefts: two payment processors in Estonia and Panama in July 2023 (about US$37 million and US$100 million) and two exchanges in Panama and the Seychelles in November 2023 (about US$138 million and US$107 million).')
    ]
  });

  /* ---------- 光鮮銀行副代表 Sim Hyon Sop 案的沒收告訴 ---------- */
  DPRK.addPatch('kkbc', {
    sources: ['doj-2025-06-05-forfeiture'],
    legal: [
      lg('complaint', 'Civil forfeiture complaint against over US$7.74 million laundered on behalf of the North Korean government (D.D.C.)', '2025-06-05', 'US (D.D.C.)', ['doj-2025-06-05-forfeiture'],
        '美國司法部 2025-06-05 提出民事沒收告訴，請求沒收逾 774 萬美元。司法部指稱北韓 IT 工作者以偽造身分受僱於區塊鏈開發公司等企業，薪資多以穩定幣支付，洗錢後經 Sim Hyon Sop 匯回北韓政府，這些資金最初於 2023-04 起訴 Sim 時遭凍結。司法部此稿稱 Sim 為對外貿易銀行代表，美國財政部 2023 年的制裁公告則稱他為光鮮銀行副代表。',
        'On 5 June 2025 the US Justice Department filed a civil forfeiture complaint for more than US$7.74 million. It alleges that North Korean IT workers used fraudulent identities to obtain jobs at blockchain developers and other firms, were often paid in stablecoins, and laundered the money back to the government at times through Sim Hyon Sop; the funds were first restrained in connection with his April 2023 indictment. This release describes Sim as a Foreign Trade Bank representative, while the 2023 US Treasury designation calls him a deputy representative of Korea Kwangson Banking Corp.')
    ]
  });

  /* ---------- Korea Sobaeksu：同日的起訴與懸賞 ---------- */
  DPRK.addPatch('korea-sobaeksu', {
    legal: [
      lg('indictment', 'DOJ indictments of seven DPRK nationals for counterfeit-cigarette trafficking in evasion of sanctions (IEEPA)', '2025-07-24', 'US', ['ofac-2025-07-24'],
        '美國財政部 2025-07-24 的公告指出，司法部同日公開對七名北韓人的起訴書，指控他們販運仿冒香菸、違反《國際緊急經濟權力法》規避制裁。',
        'The US Treasury release of 24 July 2025 says the Justice Department unsealed indictments that day against seven DPRK nationals for trafficking counterfeit cigarettes in evasion of sanctions under the International Emergency Economic Powers Act.'),
      lg('reward', 'State Department Transnational Organized Crime Rewards Program: up to US$3 million each for Kim Se Un and Myong Chol Min', '2025-07-24', 'US', ['ofac-2025-07-24'],
        '同一公告指出，美國國務院依跨國組織犯罪懸賞計畫，對 Kim Se Un 與 Myong Chol Min 各懸賞最高 300 萬美元，對其他相關人士的懸賞則自最高 50 萬美元至最高 700 萬美元不等。',
        'The same release says the State Department, under its Transnational Organized Crime Rewards Program, offered up to US$3 million each for Kim Se Un and Myong Chol Min, with offers for others ranging from up to US$500,000 to up to US$7 million.')
    ]
  });

  /* ---------- 延邊銀星與 Volasys Silverstar：起訴書的金額 ---------- */
  var SILVER = 'doj-2024-12-11-silverstar';
  DPRK.addPatch('volasys-silverstar', {
    legal: [
      lg('indictment', 'United States v. Jong Song Hwa et al. (E.D. Mo.): 14 Yanbian Silverstar and Volasys Silverstar personnel', '2024-12-11', 'US (E.D. Mo.)', [SILVER, 'doj-2024-12-12-silverstar-pr'],
        '密蘇里州東區 2024-12-11 的起訴書指稱，十四名被告與延邊銀星及 Volasys Silverstar 兩家受制裁的北韓掩護公司有關，兩家公司共僱用至少 130 名北韓 IT 工作者。起訴書並指稱，共謀者冒用數百名美國人的身分，在約六年間賺取至少 8,800 萬美元，部分案例並以公開機密資料勒索雇主。',
        'The Eastern District of Missouri indictment of 11 December 2024 alleges that the fourteen defendants were tied to two sanctioned DPRK front companies, Yanbian Silverstar and Volasys Silverstar, which employed at least 130 North Korean IT workers. It alleges that the conspirators used the identities of hundreds of US persons and earned at least US$88 million over about six years, and in some cases extorted employers by threatening to release sensitive data.')
    ]
  });

  DPRK.addPatch('yanbian-silverstar', {
    incidents: [
      { date: '2017-04', name: P('延邊銀星與 Volasys Silverstar 的冒名接案計畫', 'Yanbian Silverstar and Volasys Silverstar identity-fraud scheme'),
        summary: P('美國密蘇里州東區 2024-12-11 的起訴書指稱，自 2017-04 至 2023-03，兩家公司的北韓 IT 工作者冒用數百名美國人的身分承接遠端工作，部分案例並以公開雇主的機密資料勒索。',
          'A US indictment filed in the Eastern District of Missouri on 11 December 2024 alleges that from April 2017 to March 2023 the two companies\' North Korean IT workers used the identities of hundreds of US persons to obtain remote work, in some cases extorting employers by threatening to release their sensitive data.'),
        loss: P('至少 8,800 萬美元', 'at least US$88 million'),
        confidence: 'confirmed', sources: [{ id: SILVER, loc: 'pp.2–4' }, 'doj-2024-12-12-silverstar-pr'] }
    ],
    intel: [
      { date: '2024-12-11', sources: [{ id: SILVER, loc: 'p.3' }],
        summary: P('美國起訴書指稱，延邊銀星與 Volasys Silverstar 共僱用至少 130 名北韓 IT 工作者，共謀者稱之為「IT 戰士」。', 'The US indictment alleges that Yanbian Silverstar and Volasys Silverstar together employed at least 130 North Korean IT workers, whom the conspirators called "IT Warriors".') }
    ]
  });

  /* ---------- 澳洲 2025-11-06 的自主制裁列名 ---------- */
  function au25() {
    return lg('sanction', 'Australian listing under the Autonomous Sanctions Regulations 2011 (DPRK): Park Jin Hyok, Kimsuky, Lazarus Group, Andariel and Chosun Expo', '2025-11-06', 'Australia', [AU25, DFAT25],
      '澳洲政府 2025-11-06 依《2011 年自主制裁條例》列名一名個人與四個實體：Park Jin Hyok、Kimsuky、Lazarus Group、Andariel 與朝鮮博覽會，措施為金融制裁與旅行禁令。澳洲外長表示，列名理由是從事網路犯罪以支持並資助北韓的大規模毀滅性武器與彈道飛彈計畫，此舉與美國共同採取。',
      'On 6 November 2025 the Australian government listed one person and four entities under the Autonomous Sanctions Regulations 2011: Park Jin Hyok, Kimsuky, the Lazarus Group, Andariel and Chosun Expo, imposing financial sanctions and travel bans. Australia\'s foreign minister said the grounds were cybercrime that supports and funds North Korea\'s weapons of mass destruction and ballistic missile programmes, and that the step was taken together with the United States.');
  }
  DPRK.addPatch('lazarus', { sources: [AU25, DFAT25], legal: [au25()] });
  DPRK.addPatch('kimsuky', { sources: [AU25, DFAT25], legal: [au25()] });
  DPRK.addPatch('andariel', { sources: [AU25, DFAT25], legal: [au25()] });
  DPRK.addPatch('chosun-expo', { sources: [AU25, DFAT25], legal: [au25()] });

  /* ---------- 歐盟 2025-02-24：偵察總局局長列名（對俄制裁架構） ---------- */
  var EU389 = { id: 'other-eu-2025-389', loc: 'Annex, entry 1900' };
  DPRK.addPatch('rgb', {
    sources: [EU389],
    legal: [
      lg('sanction', 'Council Implementing Regulation (EU) 2025/389: listing of Lee Chang Ho, Director of the RGB (Regulation (EU) No 269/2014, Ukraine)', '2025-02-24', 'EU', [EU389],
        '歐盟理事會 2025-02-24 依針對破壞烏克蘭領土完整行為的制裁架構（第 269/2014 號條例），將偵察總局局長 Ri Chang Ho（歐盟拼作 LEE Chang Ho）列名。列名理由為協調部署於烏克蘭戰場的北韓士兵，因而涉入北韓士兵參與對烏戰爭。此列名屬歐盟的對俄制裁架構，並非對北韓的制裁架構。',
        'On 24 February 2025 the Council of the EU listed Ri Chang Ho (spelt LEE Chang Ho by the EU), Director of the RGB, under its sanctions framework for actions undermining the territorial integrity of Ukraine (Regulation (EU) No 269/2014). The grounds are that he coordinated the North Korean soldiers deployed to the battlefield in Ukraine and is thereby involved in their participation in the war against Ukraine. The listing falls under the EU\'s Russia-related framework, not its DPRK sanctions framework.')
    ],
    people: [
      person('Ri Chang Ho (리창호)', '偵察總局局長，朝鮮人民軍將官（歐盟條目並列中將與上將）。歐盟 2025-02-24 依對俄（烏克蘭）制裁架構列名，歐盟拼作 LEE Chang Ho，又作 RI Chang Ho、RHEE Chang Ho。列名理由為協調部署於烏克蘭戰場的北韓士兵。歐盟的列名理由並稱他曾領導 Lazarus 與 Kimsuky 等網路攻擊單位', 'Director of the RGB and a general officer of the Korean People\'s Army (the EU entry gives both lieutenant general and colonel general). Listed by the EU on 24 February 2025 under its Russia (Ukraine) sanctions framework, spelt LEE Chang Ho, also RI Chang Ho and RHEE Chang Ho. The grounds are that he coordinated the North Korean soldiers deployed to the battlefield in Ukraine. The EU\'s statement of reasons also says he has led cyberattack units such as Lazarus and Kimsuky', 'sanctioned', [EU389])
    ]
  });

  /* ---------- Kimsuky：FBI 2026 年的 QR code 釣魚警示 ---------- */
  var FLASH = 'other-fbi-flash-2026-01-08-kimsuky';
  DPRK.addPatch('kimsuky', {
    legal: [
      lg('advisory', 'FBI FLASH AC-000001-MW: "North Korean Kimsuky Actors Leverage Malicious QR Codes in Spearphishing Campaigns Targeting U.S. Entities"', '2026-01-08', 'US', [FLASH],
        'FBI 2026-01-08 指出，Kimsuky 自 2025 年起在魚叉式釣魚郵件中嵌入惡意 QR code，鎖定智庫、學術機構與美國及他國政府機關，誘使收件人改以手機掃描，再以偽造的登入頁竊取帳密與連線憑證。',
        'On 8 January 2026 the FBI said that since 2025 Kimsuky has embedded malicious QR codes in spearphishing emails to think tanks, academic institutions and US and foreign government bodies, pushing recipients onto their phones and then stealing credentials and session tokens through fake login pages.')
    ],
    ttps: [
      { id: 'T1660', name: P('以 QR code 進行網路釣魚', 'Phishing via QR codes (quishing)'),
        note: P('FBI 指出 Kimsuky 以郵件中的 QR code 將受害者引導到手機上的偽造登入頁，繞過企業端的郵件防護。', 'The FBI says Kimsuky uses QR codes in emails to move victims onto fake login pages on their phones, bypassing corporate email defences.'),
        sources: [FLASH] }
    ],
    incidents: [
      { date: '2025-05', name: P('以 QR code 釣魚郵件鎖定智庫', 'QR-code spearphishing against think tanks'),
        summary: P('FBI 指出，Kimsuky 於 2025-05 冒充外國顧問、使館人員與智庫職員寄送附 QR code 的郵件給美國智庫人士，2025-06 又以虛構的研討會邀請誘導一家策略顧問公司登入偽造的 Google 帳戶頁面。',
          'The FBI says that in May 2025 Kimsuky posed as a foreign adviser, an embassy employee and a think-tank staff member to send QR-code emails to US think-tank figures, and in June 2025 used an invitation to a non-existent conference to lure a strategic advisory firm to a fake Google sign-in page.'),
        confidence: 'confirmed', sources: [FLASH] }
    ]
  });
})();

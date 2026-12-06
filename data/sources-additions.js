/*
 * data/sources-additions.js — 新增單位、地點與人員所用的來源（只放新 id）。
 * 擁有者：missing-units agent。配套實體與補丁見 data/entities-additions.js。
 * 每筆都在 2026-12-06 實際開啟過；若他檔已用同一 id 登錄，這裡略過以免重複（registry 會 throw）。
 */
(function () {
  var S = {
    'ofac-2018-09-06-park': {
      title: 'Treasury Targets North Korea Operative and Company Supporting Malicious Cyber Activities (sm473)',
      publisher: 'U.S. Department of the Treasury',
      date: '2018-09-06',
      url: 'https://home.treasury.gov/news/press-releases/sm473',
      type: 'ofac'
    },
    'ofac-2018-09-13-sm481': {
      title: 'Treasury Targets North Korea-Controlled Information Technology Companies in China and Russia (sm481) — company locations and CEO',
      publisher: 'U.S. Department of the Treasury',
      date: '2018-09-13',
      url: 'https://home.treasury.gov/news/press-releases/sm481',
      type: 'ofac'
    },
    'ofac-2023-04-24-jy1435': {
      title: 'Treasury Targets Actors Facilitating Illicit DPRK Financial Activity in Support of Weapons Programs (jy1435)',
      publisher: 'U.S. Department of the Treasury',
      date: '2023-04-24',
      url: 'https://home.treasury.gov/news/press-releases/jy1435',
      type: 'ofac'
    },
    'doj-2024-12-11-silverstar': {
      title: 'United States v. Jong Song Hwa et al. (E.D. Mo. 4:24-cr-00648) — indictment of fourteen Yanbian Silverstar and Volasys Silverstar personnel',
      publisher: 'U.S. Department of Justice',
      date: '2024-12-11',
      url: 'https://www.justice.gov/opa/media/1380081/dl',
      type: 'doj'
    },
    'other-rok-2023-02-10-cyber-sanctions': {
      title: '"불법 외화벌이 차단"…정부, 대북 사이버 독자제재 최초 도입 (South Korea adopts its first cyber-related unilateral sanctions on North Korea)',
      publisher: 'Dailian',
      date: '2023-02-10',
      url: 'https://www.dailian.co.kr/news/view/1201027/',
      type: 'media'
    },
    'other-rok-2023-03-21-sanctions': {
      title: '우리 정부, 북한의 도발 퍼레이드에 단호하고 정밀하게 대응 (ROK unilateral sanctions on four individuals and six entities)',
      publisher: 'Ministry of Foreign Affairs, Republic of Korea (via korea.kr)',
      date: '2023-03-21',
      url: 'https://m.korea.kr/briefing/pressReleaseView.do?newsId=156558233',
      type: 'gov'
    },
    'other-rok-mofa-2023-05-23-it': {
      title: '한미, 북한 핵･미사일 자금줄 차단을 위해 북한 IT 인력에 대한 연쇄적 공동 조치 단행 (ROK–US joint measures against DPRK IT workers: three entities and seven individuals)',
      publisher: 'Ministry of Foreign Affairs, Republic of Korea',
      date: '2023-05-23',
      url: 'https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=373689',
      type: 'gov'
    },
    'other-rfa-2023-05-24-it-sanctions': {
      title: '한미, 북 \'사이버 외화벌이\' IT 업체·책임자 동시 제재 (ROK and US jointly sanction DPRK IT firms and officials)',
      publisher: 'Radio Free Asia (Korean service)',
      date: '2023-05-24',
      url: 'https://www.rfa.org/korean/in_focus/food_international_org/sanctionnk-05242023062405.html',
      type: 'media'
    },
    'other-rok-mofa-2023-06-02-kimsuky': {
      title: '북한 정권을 위해 정보·기술 탈취해 온 해킹조직 \'김수키\' 겨눈다 (ROK designates the hacking group Kimsuky)',
      publisher: 'Ministry of Foreign Affairs, Republic of Korea',
      date: '2023-06-02',
      url: 'https://www.mofa.go.kr/www/brd/m_4080/view.do?page=1&seq=373737',
      type: 'gov'
    },
    'other-rok-mofa-2024-03-28-it': {
      title: '한미, 북핵･미사일 자금 조달 북한 IT 인력 활동 공동 제재 (ROK–US joint sanctions on DPRK IT-worker activity)',
      publisher: 'Ministry of Foreign Affairs, Republic of Korea',
      date: '2024-03-28',
      url: 'https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=374814',
      type: 'gov'
    },
    'other-rok-mofa-2024-05-24': {
      title: '우리 정부의 대북 독자제재 지정 (ROK unilateral sanctions: seven individuals including five Myongan Company IT workers in Vladivostok)',
      publisher: 'Ministry of Foreign Affairs, Republic of Korea',
      date: '2024-05-24',
      url: 'https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=375031',
      type: 'gov'
    },
    'other-rok-mofa-2024-12-26-it': {
      title: '우리 정부의 대북 독자제재 지정 (ROK unilateral sanctions on 15 DPRK IT operatives and one entity)',
      publisher: 'Ministry of Foreign Affairs, Republic of Korea',
      date: '2024-12-26',
      url: 'https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=375771',
      type: 'gov'
    },
    'other-rfa-2024-12-26-313': {
      title: '한국, 북 \'313총국\' IT 조직원 독자제재 추가 (South Korea sanctions more IT operatives of the DPRK 313 General Bureau)',
      publisher: 'Radio Free Asia (Korean service)',
      date: '2024-12-26',
      url: 'https://rfa.org/korean/in_focus/k122624my1-12262024035838.html',
      type: 'media'
    }
  };
  var add = {};
  for (var id in S) if (!DPRK.sources[id]) add[id] = S[id];
  DPRK.addSources(add);
})();

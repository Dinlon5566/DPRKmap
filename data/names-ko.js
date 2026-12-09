/* Korean names for entities that lack names.ko. Each entry cites the source in which the Korean form was checked.
 * Abbreviations:
 *   MOFA-230210 = 대한민국 외교부 대북 사이버 독자제재 (2023-02-10), as reported by 데일리안 2023-02-10 https://www.dailian.co.kr/news/view/1201027/
 *   MOFA-230523 = 외교부 보도자료 2023-05-23 「한미, 북한 핵･미사일 자금줄 차단을 위해 북한 IT 인력에 대한 연쇄적 공동 조치 단행」 https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=373689
 *   MOFA-230602 = 외교부 보도자료 2023-06-02 (김수키 독자제재) https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=373737
 *   MOFA-230901 = 외교부 보도자료 2023-09-01 「우리 정부의 대북 독자제재 지정」 https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=374048
 *   MOFA-251022 = 외교부 보도자료 2025-10-22 「다국적제재모니터링팀(MSMT), 북한 불법 사이버 활동 관련 보고서 발간」 https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=376548
 *   MOFA-LIST = 외교부 「대북 독자제재」 지정 현황 (accessed 2026-12-07) https://www.mofa.go.kr/www/wpge/m_25834/contents.do
 *   MOFA-230424 = 외교부 보도자료 2023-04-24 「한·미, 북한 불법 사이버 활동 차단 노력에 박차를 가하다」, via 대한민국 정책브리핑 https://m.korea.kr/briefing/pressReleaseView.do?newsId=156564335
 *   KINU-2018 =통일연구원 KINU 연구총서 18-22 『김정은 시대 북한의 국가기구와 국가성』 (2018); page refs are PDF page numbers. https://repo.kinu.or.kr/bitstream/2015.oak/9928/1/%ec%97%b0%ea%b5%ac%ec%b4%9d%ec%84%9c%2018-22%20%ea%b9%80%ec%a0%95%ec%9d%80%20%ec%8b%9c%eb%8c%80%20%eb%b6%81%ed%95%9c%ec%9d%98%20%ea%b5%ad%ea%b0%80%ea%b8%b0%ea%b5%ac%ec%99%80%20%ea%b5%ad%ea%b0%80%ec%84%b1_%280201%20%ec%b5%9c%ec%a2%85%29.pdf
 *   KINU-2023 = 이승열, 「북한 사이버 공격 전략의 진화」, 『통일정책연구』 32권 1호 (통일연구원, 2023), pp. 330–332 https://repo.kinu.or.kr/bitstream/2015.oak/14447/13/12.%28%EC%9D%B4%EC%8A%B9%EC%97%B4%29%EB%B6%81%ED%95%9C%20%EC%82%AC%EC%9D%B4%EB%B2%84%20%EA%B3%B5%EA%B2%A9%20%EC%A0%84%EB%9E%B5%EC%9D%98%20%EC%A7%84%ED%99%94.pdf
 */
DPRK.setKo({
  'leader': '최고령도자',                             // KINU-2018 p. 151 (quoting DPRK text: "최고령도자동지께서는")
  'kpa-supreme-command': '조선인민군 최고사령부',       // 뉴스핌 2012-04-23 https://newspim.com/news/view/20120423000664
  'gsd': '총참모부',                                  // KINU-2023 p. 330 ("조선인민군 총참모부"); KINU-2018
  'kwp-cc': '조선로동당 중앙위원회',                   // KINU-2018 p. 53 (citing 김정은 담화 2012-04-06)
  'mss': '국가보위성',                                // KINU-2018 p. 69; RFA 한국어 2017-11-22 https://www.rfa.org/korean/in_focus/ne-my-11222017102238.html
  'mps': '인민보안성',                                // KINU-2018 (pre-2020 name, matching the entity's 人民保安省)
  'mnd': '국방성',                                    // MOFA-230523
  'maei': '원자력공업성',                             // MOFA-251022; KINU-2018
  'mid': '군수공업부',                                // MOFA-230523; MOFA-251022
  'sed': '과학교육부',                                // KINU-2018 p. 189 ("당 중앙위원회 정무국 산하에서는 과학교육부가 있다")
  'third-bureau': '기술정찰국',                       // MOFA-230210; MOFA-230523
  'rgb-1st-bureau': '작전국',                         // KINU-2023 p. 331 ("작전국(1국)")
  'rgb-2nd-bureau': '정찰국',                         // KINU-2023 p. 331 ("정찰국(2국)")
  'rgb-5th-bureau': '대남조정국',                     // KINU-2023 p. 331 ("대남 조정국(5국)")
  'rgb-6th-bureau': '기술국',                         // KINU-2023 p. 331 ("기술국(6국)")
  'unit-121': '121국',                                // KINU-2023 p. 331; RFA 한국어 2018-04-06 https://www.rfa.org/korean/weekly_program/bd81d55c-itc640-acfcd559ae30c220/sciencetech-04062018110920.html
  'unit-91': '91호실',                                // RFA 한국어 2018-04-06 (same URL as above)
  'unit-180': '180부대',                              // RFA 한국어 2018-04-06 (same URL as above)
  'bureau-325': '325국',                              // RFA 한국어 2023-10-10 https://www.rfa.org/korean/in_focus/nk_nuclear_talks/nkcyberattack-10102023151216.html
  'command-automation-bureau': '지휘자동화국',         // KINU-2023 pp. 330, 332
  'unit-31': '31소',                                  // KINU-2023 p. 332
  'unit-32': '32소',                                  // KINU-2023 p. 332
  'unit-56': '56소',                                  // KINU-2023 p. 332
  'ew-bureau': '전자전국',                            // 아시아경제 2011-03-07 https://view.asiae.co.kr/article/2011030709432824411 ("총참모부에 전자전국 및 전자전 대대를 창설")
  'enemy-collapse-bureau': '적군와해공작국',           // Daily NK 2022-02-10 https://www.dailynk.com/20220210-4/ ("적군와해공작국(적공국)")
  'unit-204': '204소',                                // KINU-2023 p. 330 ("적공국 '204소'")
  'bureau-225': '225국',                              // KINU-2023 p. 332
  'kcc': '조선콤퓨터쎈터',                            // 전자신문 2009-07-13 https://www.etnews.com/200907130026
  'pic': '평양정보쎈터',                              // 경향신문 2001-05-16 https://www.khan.co.kr/article/200105161955071
  'chinyong': '진영정보기술개발협조회사',               // MOFA-230523
  'ryugyong': '류경프로그램개발회사',                   // MOFA-230901 (designated name; matches alias "Ryugyong Software Development Company")
  'korea-sobaeksu': '소백수무역회사',                  // 뉴스1 2025-07-25 https://www.news1.kr/world/usa-canada/5858241
  'korea-sinjin': '조선신진무역회사',                  // 연합뉴스 2025-08-28 https://v.daum.net/v/20250828005313188
  'green-pine': '청송연합',                           // 한국일보 2010-06-22 https://www.hankookilbo.com/news/article/201006221721923581
  'kimsuky': '김수키',                                // MOFA-230602
  'lazarus': '라자루스',                              // 경찰청 발표 2024-04-23, via 전자신문 https://m.etnews.com/20240423000390
  'andariel': '안다리엘',                             // 경찰청 발표 2024-04-23, via 전자신문 (same URL as above)
  'kpa-gpb': '총정치국',                              // KINU-2018 p. 71 ("총정치국과 총참모부가 독립하였다"); MOFA-LIST (황병서·김수길·정경택 "총정치국장")
  'foreign-trade-bank': '조선무역은행',               // MOFA-LIST (entity row "무역은행(Foreign Trade Bank of DPRK)"; persons rows "조선무역은행 대표"); KINU-2018 p. 140
  'kkbc': '조선광선은행',                             // MOFA-230424 ("조선광선은행은 2016.3.2. 유엔 안보리 제재대상으로 지정", matching KPe.025)
  'korea-daesong-bank': '조선대성은행',               // MOFA-LIST ("조선대성은행(Korea Daesong Bank)")
  'first-credit-bank': '제일신용은행',                // MOFA-LIST ("제일신용은행(CHEIL CREDIT BANK, a.k.a. FIRST CREDIT BANK; f.k.a. \"KYONGYONG CREDIT BANK\")")
  'komid': '조선광업개발무역회사',                     // MOFA-LIST ("강명철(Kang Myong Chol)(조선광업개발무역회사 총사장)"; 2024 row "주시리아 조선광업개발부역회사(KOMD) 대표" ties the name to KOMID)
  'kyonghung-it': '경흥정보기술교류사'                 // 국가정보원 발표 2024-02-14, via 경향신문 https://www.khan.co.kr/article/202402141141001
});
/* Added 2026-12-09. Each form was read on the page cited. */
DPRK.setKo({
  'korea-saenal': '조선새날무역회사',                  // OFAC notice, Federal Register doc 2025-12906 (2025-07-11), entry 5 "(Korean: 조선새날무역회사)" https://public-inspection.federalregister.gov/2025-12906.pdf
  'computer-tech-research-lab': '컴퓨터기술연구소',     // CSIS-2015 (Jun, LaFoy & Sohn) p. 42 heading "Computer Technology Research Lab (컴퓨터기술연구소)"
  'yanbian-silverstar': '연변실버스타',                // 외교부 보도자료 2023-03-21, footnote on 정성화, via 정책브리핑 https://m.korea.kr/briefing/pressReleaseView.do?newsId=156558233
  'ryujong-credit-bank': '류정신용은행'                // press rendering, not an official list: 세계일보 2025-11-05 https://www.segye.com/newsView/20251105516968
});
/* 2009–2015 時代新增的三個實體（data/background.js），checked 2026-12-08 against the PDF page images. */
DPRK.setKo({
  'gsd-operations-bureau': '총참모부 작전국',          // CSIS-2015 (Jun, LaFoy & Sohn) p. 46 heading "Operations Bureau (작전국)", under the GSD (총참모부, p. 45)
  'rgb-7th-bureau': '후방지원국',                      // KINU-2023 p. 331 ("후방지원국(7국)")
  'liaison-128': '128연락소'                           // CSIS-2015 p. 43 heading "414 Liaison Office and 128 Liaison Office" (Korean forms in parentheses)
});
/* 2025–2026 年的新名稱（checked 2026-12-08）。這三個實體已有 names.ko（舊名），setKo 不覆蓋既有值，
 * 所以新名稱記為 aliases，並以時間軸說明改名經過，見 data/reorg.js 與 data/enrich.js：
 *   rgb  정찰정보총국 — 통일부 대변인 2025-09-15, via 아주경제 https://www.ajunews.com/view/20250915112839695
 *   mss  국가정보국   — 통일부 북한정보포털 권력기구도(政) https://nkinfo.unikorea.go.kr/nkp/pge/ps/jung.do?menuId=PO009
 *   mps  사회안전성   — 같은 권력기구도 (내각 소속으로 표기)
 */

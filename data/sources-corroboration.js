/*
 * data/sources-corroboration.js — 佐證來源：替原本只有 MSMT/2025/2 一個來源的機關與掩護公司找獨立公開證據。
 * 擁有者：corroboration agent。只收錄 2026-12 實際開啟並閱讀過的文件。
 * 另外直接引用（不在此宣告）：
 *   poe-2023-171、ofac-2024-03-27、ofac-2025-01-16（sources-msmt.js）；
 *   poe-2019-691、mandiant-2023-structure、other-microsoft-naming（sources-era3.js）；
 *   mandiant-2022-not-so-lazarus、other-csis-2015-nk-cyber-ops（sources-historical.js）；
 *   other-microsoft-2020-11-cerium、other-proofpoint-2021-ta406（sources-intel.js）。
 */
DPRK.addSources({
  /* ---------- UN Panel of Experts ---------- */
  'poe-2020-151': {
    title: 'Final report of the Panel of Experts submitted pursuant to resolution 2464 (2019) (S/2020/151)',
    publisher: 'UN Security Council 1718 Committee Panel of Experts',
    date: '2020-03-02',
    url: 'https://documents.un.org/doc/undoc/gen/n20/060/67/pdf/n2006067.pdf',
    type: 'un'
  },
  'poe-2021-211': {
    title: 'Final report of the Panel of Experts submitted pursuant to resolution 2515 (2020) (S/2021/211)',
    publisher: 'UN Security Council 1718 Committee Panel of Experts',
    date: '2021-03-04',
    url: 'https://documents.un.org/doc/undoc/gen/n21/034/37/pdf/n2103437.pdf',
    type: 'un'
  },
  'poe-2022-132': {
    title: 'Final report of the Panel of Experts submitted pursuant to resolution 2569 (2021) (S/2022/132)',
    publisher: 'UN Security Council 1718 Committee Panel of Experts',
    date: '2022-03-01',
    url: 'https://documents.un.org/doc/undoc/gen/n22/252/09/pdf/n2225209.pdf',
    type: 'un'
  },
  'poe-2024-215': {
    title: 'Final report of the Panel of Experts submitted pursuant to resolution 2680 (2023) (S/2024/215)',
    publisher: 'UN Security Council 1718 Committee Panel of Experts',
    date: '2024-03-07',
    url: 'https://documents.un.org/doc/undoc/gen/n24/032/68/pdf/n2403268.pdf',
    type: 'un'
  },

  /* ---------- US Treasury / OFAC ---------- */
  'ofac-2026-03-12': {
    title: 'Treasury Sanctions Facilitators of DPRK IT Worker Fraud Targeting U.S. Businesses (sb0416)',
    publisher: 'U.S. Department of the Treasury',
    date: '2026-03-12',
    url: 'https://home.treasury.gov/news/press-releases/sb0416',
    type: 'ofac'
  },
  'ofac-2026-10-28': {
    title: 'Treasury Sanctions Facilitators of DPRK IT Worker Fraud Targeting U.S. Businesses (sb0669)',
    publisher: 'U.S. Department of the Treasury',
    date: '2026-10-28',
    url: 'https://home.treasury.gov/news/press-releases/sb0669/',
    type: 'ofac'
  },
  'ofac-sdn-amnokgang': {
    title: 'Sanctions List Search — AMNOKGANG TECHNOLOGY DEVELOPMENT COMPANY (SDN, program DPRK4)',
    publisher: 'U.S. Department of the Treasury, Office of Foreign Assets Control',
    date: '2026-03-12',
    url: 'https://sanctionssearch.ofac.treas.gov/Details.aspx?id=57056',
    type: 'ofac'
  },

  /* ---------- ROK government ---------- */
  'other-rok-mofa-2023-09-01': {
    title: '우리 정부의 대북 독자제재 지정 (ROK independent sanctions designation: Ryugyong Program Development Company and five officials)',
    publisher: 'Ministry of Foreign Affairs, Republic of Korea',
    date: '2023-09-01',
    url: 'https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=374048',
    type: 'gov'
  },

  /* ---------- Media（含南韓國家情報院公布內容的報導） ---------- */
  'other-joongang-2024-02-14-kyonghung': {
    title: 'North Korean tech workers, South Korean gangsters team up on illegal online gambling (Esther Chung)',
    publisher: 'Korea JoongAng Daily',
    date: '2024-02-14',
    url: 'https://www.koreajoongangdaily.com/news/2024-02-14/national/northKorea/North-Korean-tech-workers-South-Korean-gangsters-team-up-on-illegal-online-gambling/1980796',
    type: 'media'
  },
  'other-segye-2024-02-14-kyonghung': {
    title: '北, 도박사이트 수천개 韓 범죄조직에 판매 (North Korea sold thousands of gambling sites to South Korean crime rings)',
    publisher: 'Segye Ilbo',
    date: '2024-02-14',
    url: 'https://www.segye.com/newsView/20240214515495',
    type: 'media'
  },
  'other-rfa-2024-02-15-kyonghung': {
    title: "N Korea peddles illicit gambling sites to South's criminal ring (Taejun Kang)",
    publisher: 'Radio Free Asia',
    date: '2024-02-15',
    url: 'https://www.rfa.org/english/news/korea/north-korea-spy-organized-crime-website-illicit-kim-02152024020130.html',
    type: 'media'
  },
  'other-rfa-2024-02-22-konni': {
    title: 'N Korea attempts to hack Russian foreign ministry: report (Taejun Kang)',
    publisher: 'Radio Free Asia',
    date: '2024-02-22',
    url: 'https://www.rfa.org/english/news/korea/nk-russia-hack-02222024003639.html',
    type: 'media'
  },
  'dailynk-2021-02-05-bureau-325': {
    title: "Kim Jong Un is directly handling results of new COVID-19 hacking organization's work (Seulkee Jang)",
    publisher: 'Daily NK',
    date: '2021-02-05',
    url: 'https://www.dailynk.com/english/kim-jong-un-directly-handling-results-new-covid-19-hacking-organization-work/',
    type: 'media'
  }
});

/*
 * data/sources-reorg.js — data/reorg.js 新引用的來源。
 * 只宣告新的來源 id；已在別檔宣告過的 id 直接引用
 * （other-koreatimes-2025-09-15-grib、dailynk-2025-10-22-grib、other-newsis-2026-03-24-spa、dailynk-2026-04-06-nia、
 *  other-koreaherald-2026-07-22-nia、other-hrnk-2026-rgb、other-sekoia-2026-beyond-lazarus、other-csis-2015-nk-cyber-ops）。
 * 全部於 2026-12-08 線上開啟閱讀。
 */
DPRK.addSources({
  /* ---------- 南韓政府 ---------- */
  'other-unikorea-2026-power-chart': {
    title: '북한 권력기구도: 정(政) (North Korean power structure chart: state organs; reflects the 1st session of the 15th Supreme People\'s Assembly, 22–23 March 2026, and the 2nd plenary meeting of the 9th Central Committee, 20–22 June 2026)',
    publisher: 'Ministry of Unification (Republic of Korea), North Korea Information Portal', date: '2026',
    url: 'https://nkinfo.unikorea.go.kr/nkp/pge/ps/jung.do?menuId=PO009', type: 'gov'
  },

  /* ---------- 日本政府 ---------- */
  'other-mod-japan-2026-dwp': {
    title: '令和8年版 防衛白書 第I部第4章第3節「新しい戦い方を支える各種領域や先端技術の動向」 (Defense of Japan 2026, Part I, Chapter 4, Section 3)',
    publisher: 'Ministry of Defense of Japan', date: '2026-07',
    url: 'https://www.mod.go.jp/j/press/wp/wp2026/pdf/R08010403.pdf', type: 'gov'
  },

  /* 美國聯邦調查局 I-101326-PSA 已由 data/sources-official-2026.js 宣告為 other-fbi-psa-2026-10-13，這裡直接引用。 */

  /* ---------- 分析者（2026-12-08 以瀏覽器開啟核對） ---------- */
  'other-nklw-2026-06-05-internal-security': {
    title: 'Internal Security and IC Changes',
    publisher: 'NK Leadership Watch', date: '2026-06-05',
    url: 'https://www.nkleadershipwatch.org/2026/06/05/internal-security-and-ic-changes/', type: 'academic'
  },

  /* ---------- 媒體（轉述官方說法） ---------- */
  'other-ajunews-2025-09-15-grib': {
    title: '통일부 "北 \'정찰정보총국\' 첫 확인…대외정보 획득 기능 강화 가능성" (Unification Ministry: North Korea\'s "General Reconnaissance Information Bureau" confirmed for the first time)',
    publisher: 'Aju Business Daily (Song Yun-seo)', date: '2025-09-15',
    url: 'https://www.ajunews.com/view/20250915112839695', type: 'media'
  },
  'other-newsis-2026-07-10-grib': {
    title: '북, 군사위 확대회의…대남 공작 총괄 \'정찰정보총국\' 강화(종합) (North Korea holds enlarged military commission meeting, strengthens the "General Reconnaissance Information Bureau")',
    publisher: 'Newsis (Nam Bit-na-ra)', date: '2026-07-10',
    url: 'https://www.newsis.com/view/NISX20260710_0003703690', type: 'media'
  },
  'other-koreatimes-2026-07-10-grib': {
    title: 'N. Korea to expand intelligence agency\'s role against "potential enemies" (Yonhap)',
    publisher: 'The Korea Times', date: '2026-07-10',
    url: 'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20260710/n-korea-to-expand-intelligence-agencys-role-against-potential-enemies', type: 'media'
  },
  'other-ytn-2026-03-24-nia': {
    title: '북한, \'공안\' 버리고 \'경찰\' 생긴다…정상국가 표방 의도 (North Korea drops "public security" for "police", signalling an intent to look like a normal state)',
    publisher: 'YTN (Lee Yu-na)', date: '2026-03-24',
    url: 'https://www.ytn.co.kr/_ln/0101_202603241504012250', type: 'media'
  },
  'dailynk-2026-03-31-nia': {
    title: 'North Korea\'s state security apparatus undergoes generational overhaul after party congress',
    publisher: 'Daily NK (Eun Seol)', date: '2026-03-31',
    url: 'https://www.dailynk.com/english/north-koreas-state-security-apparatus-undergoes-generational-overhaul-after-party-congress/', type: 'media'
  },
  'other-koreatimes-2024-10-30-8400': {
    title: 'N. Korea\'s 8,400-strong hacking group escalates attacks on S. Korea (Yonhap)',
    publisher: 'The Korea Times', date: '2024-10-30',
    url: 'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20241030/n-koreas-8400-strong-hacking-group-escalates-attacks-on-s-korea', type: 'media'
  },
  'other-hankyung-2026-07-12-hackers': {
    title: '軍 겨냥 해킹 역대 최다인데…사이버 인재는 \'탈출 러시\' (Hacking aimed at the military hits a record while cyber talent heads for the exit)',
    publisher: 'The Korea Economic Daily (Shin Hyun-bo)', date: '2026-07-12',
    url: 'https://www.hankyung.com/article/202607129785H', type: 'media'
  }
});

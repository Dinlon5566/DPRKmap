/*
 * data/sources-enrich.js — sources for data/enrich.js (disputed / weakly attributed incidents and
 * background for thin organs). New ids only; existing ids are reused from the other sources-*.js files.
 */
DPRK.addSources({
  /* ---------- Part 1: disputed / weakly attributed incidents ---------- */
  'other-groupib-2018-10-17-crypto': {
    title: 'Group-IB: 14 cyber attacks on crypto exchanges resulted in a loss of $882 million',
    publisher: 'Group-IB', date: '2018-10-17',
    url: 'https://www.group-ib.com/media-center/press-releases/gib-crypto-summary/', type: 'vendor'
  },
  'other-tnw-2019-06-17-coincheck': {
    title: 'Russians (not North Koreans) thought to be behind $530M Coincheck hack',
    publisher: 'The Next Web (citing the Asahi Shimbun)', date: '2019-06-17',
    url: 'https://thenextweb.com/news/russian-hackers-coincheck-hack', type: 'media'
  },
  'other-bankinfosec-2017-12-21-youbit': {
    title: 'Report: Investigators Eye North Koreans for Exchange Hack',
    publisher: 'BankInfoSecurity (Mathew J. Schwartz)', date: '2017-12-21',
    url: 'https://www.bankinfosecurity.com/report-investigators-eye-lazarus-group-over-exchange-hack-a-10544', type: 'media'
  },
  'other-fortune-2017-12-22-youbit': {
    title: 'North Korea May Be Behind the Latest Bitcoin Heist in South Korea: Report',
    publisher: 'Fortune', date: '2017-12-22',
    url: 'https://fortune.com/2017/12/22/north-korea-bitcoin-heist/', type: 'media'
  },
  'other-securityweek-2019-08-13-un-panel': {
    title: 'UN Probing 35 North Korean Cyberattacks in 17 Countries (Associated Press)',
    publisher: 'SecurityWeek / Associated Press', date: '2019-08-13',
    url: 'https://www.securityweek.com/un-probing-35-north-korean-cyberattacks-17-countries', type: 'media',
    note: 'AP summary of the UN Panel of Experts midterm report of August 2019.'
  },
  'other-elliptic-2018-10-03-bithumb': {
    title: 'Following the money from the Bithumb hack',
    publisher: 'Elliptic (Tom Robinson)', date: '2018-10-03',
    url: 'https://www.elliptic.co/insights/following-money-from-bithumb-hack/', type: 'vendor',
    note: 'The page served at this address was the Chinese-language edition.'
  },
  'other-halborn-2023-11-17-poloniex': {
    title: 'Explained: The Poloniex Hack (November 2023)',
    publisher: 'Halborn', date: '2023-11-17',
    url: 'https://www.halborn.com/blog/post/explained-the-poloniex-hack-november-2023', type: 'vendor'
  },
  'other-securityweek-2022-01-14-chainalysis': {
    title: 'North Korean Hackers Stole $400 Million Worth of Cryptocurrency in 2021',
    publisher: 'SecurityWeek (Ionut Arghire), on the Chainalysis report', date: '2022-01-14',
    url: 'https://www.securityweek.com/north-korean-hackers-stole-400-million-worth-cryptocurrency-2021/', type: 'media'
  },
  'other-therecord-2021-11-06-bzx': {
    title: 'Hacker steals $55 million from bZx DeFi platform',
    publisher: 'The Record (Catalin Cimpanu)', date: '2021-11-06',
    url: 'https://therecord.media/hacker-steals-55-million-from-bzx-defi-platform/', type: 'media',
    note: 'An update dated 2021-11-12 at the top of the article reports Kaspersky\'s BlueNoroff attribution.'
  },
  'other-halborn-2024-01-08-orbit': {
    title: 'Explained: The Orbit Bridge Hack (December 2023)',
    publisher: 'Halborn', date: '2024-01-08',
    url: 'https://www.halborn.com/blog/post/explained-the-orbit-bridge-hack-december-2023', type: 'vendor'
  },
  'other-theblock-2025-01-23-phemex': {
    title: 'North Korea hack group possibly behind $70 million Phemex exploit, experts say',
    publisher: 'The Block (Daniel Kuhn)', date: '2025-01-23',
    url: 'https://www.theblock.co/news/regulation/2025-01-23-north-korea-hack-group-possibly-behind-70-million-phemex-exploit-experts-say-336754', type: 'media'
  },
  'other-kaspersky-2018-03-09-olympic': {
    title: 'The Olympic False Flag: How infamous OlympicDestroyer malware was designed to confuse cybersecurity community',
    publisher: 'Kaspersky', date: '2018-03-09',
    url: 'https://www.kaspersky.com/about/press-releases/the-olympic-false-flag', type: 'vendor'
  },
  'other-aljazeera-2020-10-19-gru': {
    title: 'US charges six Russian military officers over cyberattacks',
    publisher: 'Al Jazeera', date: '2020-10-19',
    url: 'https://www.aljazeera.com/amp/news/2020/10/19/six-russian-military-officers-accused-of-widespread-hacking', type: 'media',
    note: 'Reports the US Justice Department indictment of six GRU officers; the justice.gov release could not be fetched automatically.'
  },
  'other-cointelegraph-2022-10-17-npa': {
    title: 'North Korea\'s Lazarus behind years of crypto hacks in Japan — Police',
    publisher: 'Cointelegraph', date: '2022-10-17',
    url: 'https://cointelegraph.com/news/north-korea-s-lazarus-behind-years-of-crypto-hacks-in-japan-police', type: 'media',
    note: 'Reports the 2022-10-14 joint alert of Japan\'s National Police Agency and Financial Services Agency.'
  },
  'other-therecord-2021-06-19-kaeri': {
    title: 'North Korean hackers breach South Korea\'s atomic research agency through VPN bug',
    publisher: 'The Record (Catalin Cimpanu)', date: '2021-06-19',
    url: 'https://therecord.media/north-korean-hackers-breach-south-koreas-atomic-research-agency-through-vpn-bug/', type: 'media'
  },
  'other-joongang-2021-07-08-kaeri': {
    title: 'Nuclear research institute hacked by North for 12 days',
    publisher: 'Korea JoongAng Daily', date: '2021-07-08',
    url: 'https://www.koreajoongangdaily.com/korea/nuclear-research-institute-hacked-by-north-for-12-days/11621864', type: 'media'
  },
  'other-joongang-2021-06-30-kai': {
    title: 'KAI is hacked, North Korea suspected',
    publisher: 'Korea JoongAng Daily', date: '2021-06-30',
    url: 'https://www.koreajoongangdaily.com/business/kai-is-hacked-north-korea-suspected/10657021', type: 'media'
  },
  'other-koreatimes-2021-02-16-pfizer': {
    title: '\'North Korea attempted to steal Pfizer\'s COVID technology\': spy agency',
    publisher: 'The Korea Times (Yi Whan-woo)', date: '2021-02-16',
    url: 'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20210216/north-korea-attempted-to-steal-pfizers-covid-technology-spy-agency', type: 'media'
  },
  'other-aljazeera-2021-02-17-pfizer': {
    title: 'North Korea \'tried to hack\' Pfizer for COVID-19 vaccine',
    publisher: 'Al Jazeera', date: '2021-02-17',
    url: 'https://www.aljazeera.com/news/2021/2/17/north-korea-tried-to-hack-pfizer-for-covid-vaccine', type: 'media'
  },
  'dailynk-2023-05-15-snuh': {
    title: 'S. Korean national police agency blames N. Korea for cyberattack on major hospital',
    publisher: 'Daily NK', date: '2023-05-15',
    url: 'https://www.dailynk.com/english/south-korean-national-police-blames-north-korea-cyberattack-major-hospital/', type: 'media'
  },
  'other-therecord-2024-03-04-chips': {
    title: 'South Korea says semiconductor industry targeted by cyber-spies from North',
    publisher: 'The Record (Daryna Antoniuk)', date: '2024-03-04',
    url: 'https://therecord.media/south-korea-semiconductor-industry-espionage-north-korea', type: 'media'
  },
  'other-kaspersky-2018-08-23-applejeus': {
    title: 'Operation AppleJeus: Lazarus hits cryptocurrency exchange with fake installer and macOS malware',
    publisher: 'Kaspersky GReAT (Securelist)', date: '2018-08-23',
    url: 'https://securelist.com/operation-applejeus/87553/', type: 'vendor'
  },

  /* ---------- Part 2: background for thin organs ---------- */
  'other-hrnk-2026-rgb': {
    title: 'The Reconnaissance General Bureau: The Kim Regime\'s "Precious Treasured Sword" (Robert Collins)',
    publisher: 'Committee for Human Rights in North Korea (HRNK)', date: '2026-03',
    url: 'https://www.hrnk.org/wp-content/uploads/2026/03/RGB_Final.pdf', type: 'academic'
  },
  'other-kinu-2015-co15-04': {
    title: '김정은 체제 수호를 위한 북한의 정보·보안기구 (North Korea\'s intelligence and security organs defending the Kim Jong Un system), Online Series CO 15-04',
    publisher: 'Korea Institute for National Unification (KINU)', date: '2015-02-16',
    url: 'https://repo.kinu.or.kr/bitstream/2015.oak/2394/1/1469897.pdf', type: 'academic'
  },
  'ofac-2016-03-02-jl0372': {
    title: 'Treasury Sanctions North Korean Senior Officials and Entities (jl0372)',
    publisher: 'U.S. Department of the Treasury', date: '2016-03-02',
    url: 'https://home.treasury.gov/news/press-releases/jl0372', type: 'ofac'
  },
  'ofac-2016-03-16-recent': {
    title: 'OFAC Recent Actions 03/16/2016 — Issuance of Executive Order 13722; North Korea designations',
    publisher: 'Office of Foreign Assets Control', date: '2016-03-16',
    url: 'https://ofac.treasury.gov/recent-actions/20160316', type: 'ofac'
  },
  'ofac-2016-07-06-jl0506': {
    title: 'Treasury Sanctions North Korean Senior Officials and Entities Associated with Human Rights Abuses (jl0506)',
    publisher: 'U.S. Department of the Treasury', date: '2016-07-06',
    url: 'https://home.treasury.gov/news/press-releases/jl0506', type: 'ofac'
  },
  'ofac-2016-12-02-jl0677': {
    title: 'Treasury Takes Action Against North Korea\'s Revenue Sources and Proliferation Networks (jl0677)',
    publisher: 'U.S. Department of the Treasury', date: '2016-12-02',
    url: 'https://home.treasury.gov/news/press-releases/jl0677', type: 'ofac'
  },
  'ofac-2017-01-11-jl0699': {
    title: 'Treasury Sanctions North Korean Officials over Human Rights Abuses and Censorship (jl0699)',
    publisher: 'U.S. Department of the Treasury', date: '2017-01-11',
    url: 'https://home.treasury.gov/news/press-releases/jl0699', type: 'ofac'
  },
  'ofac-2017-06-01-sm0099': {
    title: 'Treasury Sanctions Suppliers of North Korea\'s Nuclear and Weapons Proliferation Programs (sm0099)',
    publisher: 'U.S. Department of the Treasury', date: '2017-06-01',
    url: 'https://home.treasury.gov/news/press-releases/sm0099', type: 'ofac'
  },
  'ofac-2017-12-26-recent': {
    title: 'OFAC Recent Actions 12/26/2017 — North Korea designations',
    publisher: 'Office of Foreign Assets Control', date: '2017-12-26',
    url: 'https://ofac.treasury.gov/recent-actions/20171226', type: 'ofac'
  },
  'ofac-2018-12-10-sm568': {
    title: 'Treasury Sanctions North Korean Officials over Human Rights Abuses and Censorship (sm568)',
    publisher: 'U.S. Department of the Treasury', date: '2018-12-10',
    url: 'https://home.treasury.gov/news/press-releases/sm568', type: 'ofac'
  },
  'ofac-2022-12-01-jy1134': {
    title: 'Treasury Designates DPRK Officials Linked to Weapons of Mass Destruction Program (jy1134)',
    publisher: 'U.S. Department of the Treasury', date: '2022-12-01',
    url: 'https://home.treasury.gov/news/press-releases/jy1134', type: 'ofac'
  },
  'ofac-2024-12-16-jy2751': {
    title: 'Treasury Sanctions DPRK Officials and Bank Representative (jy2751)',
    publisher: 'U.S. Department of the Treasury', date: '2024-12-16',
    url: 'https://home.treasury.gov/news/press-releases/jy2751', type: 'ofac'
  },
  'other-eu-2010-329-annex-v': {
    title: 'Council Regulation (EC) No 329/2007, Annex V (as at 23 December 2010)',
    publisher: 'Council of the European Union (legislation.gov.uk copy)', date: '2010-12-23',
    url: 'https://legislation.gov.uk/eur/2007/329/annex/V/2010-12-23', type: 'gov'
  },
  'other-eu-2016-849-annex-ii': {
    title: 'Council Decision (CFSP) 2016/849, Annex II (text as at 31 December 2020)',
    publisher: 'Council of the European Union (legislation.gov.uk copy)', date: '2020-12-31',
    url: 'https://www.legislation.gov.uk/eudn/2016/849/annex/II/data.htm', type: 'gov'
  },
  'other-eu-2017-975': {
    title: 'Council Implementing Decision (CFSP) 2017/975 of 8 June 2017',
    publisher: 'Council of the European Union (legislation.gov.uk copy)', date: '2017-06-08',
    url: 'https://www.legislation.gov.uk/eudn/2017/975/data.htm?view=plain', type: 'gov'
  },
  'other-euronews-2021-03-24-eu': {
    title: 'North Korea slams EU sanctions as \'psychotic\'',
    publisher: 'Euronews / AFP', date: '2021-03-24',
    url: 'https://www.euronews.com/2021/03/24/north-korea-slams-eu-sanctions-as-psychotic', type: 'media'
  },
  'other-encykorea-mss': {
    title: '국가안전보위부 (State Security Department)',
    publisher: 'Encyclopedia of Korean Culture, Academy of Korean Studies', date: '2026-04-24',
    url: 'https://encykorea.aks.ac.kr/Article/E0066235', type: 'academic'
  },
  'other-encykorea-mps': {
    title: '사회안전성 (Ministry of Social Security)',
    publisher: 'Encyclopedia of Korean Culture, Academy of Korean Studies', date: '2024-11-25',
    url: 'https://encykorea.aks.ac.kr/Article/E0070135', type: 'academic'
  },
  'other-nknews-2020-06-03-mps': {
    title: 'North Korea likely renames Ministry of People\'s Security',
    publisher: 'NK News (Jeongmin Kim)', date: '2020-06-03',
    url: 'https://nknews.org/?p=886680', type: 'media'
  },
  'other-newsis-2026-03-24-spa': {
    title: '북, \'적대적 두 국가\' 반영 또 미언급…경찰 제도 도입(종합) (North Korea again omits "two hostile states"; introduces a police system)',
    publisher: 'Newsis', date: '2026-03-24',
    url: 'https://www.newsis.com/view/NISX20260324_0003561464', type: 'media'
  },
  'dailynk-2026-04-06-nia': {
    title: 'North Korea\'s new spy agency name evokes South Korea\'s Cold War secret police',
    publisher: 'Daily NK', date: '2026-04-06',
    url: 'https://www.dailynk.com/english/north-koreas-new-spy-agency-name-evokes-south-koreas-cold-war-secret-police/', type: 'media'
  },
  'other-koreaherald-2026-07-22-nia': {
    title: 'N. Korea spy agency\'s expansion signals new stance toward S. Korea: report',
    publisher: 'The Korea Herald (Cha Min-jung)', date: '2026-07-22',
    url: 'https://www.koreaherald.com/article/10816475', type: 'media'
  },
  'dailynk-2026-03-26-sac': {
    title: 'Kim Yo Jong loses State Affairs Commission seat as Kim Jong Un reshapes North Korea\'s 15th-term leadership',
    publisher: 'Daily NK (Jung Kyo-jin)', date: '2026-03-26',
    url: 'https://www.dailynk.com/english/kim-yo-jong-loses-state-affairs-commission-seat-as-kim-jong-un-reshapes-north-koreas-15th-term-leadership/', type: 'media'
  },
  'other-spacewar-2016-06-30-sac': {
    title: 'N Korea leader Kim Jong-Un gets new \'top post\' (AFP)',
    publisher: 'SpaceWar / AFP', date: '2016-06-30',
    url: 'https://spacewar.com/n-korea-leader-kim-jong-un-gets-new-top-post-999/', type: 'media'
  },
  'reuters-2026-08-30-defence-minister': {
    title: 'North Korea names new defense minister, KCNA says',
    publisher: 'Reuters (via The Star)', date: '2026-08-30',
    url: 'https://www.thestar.com.my/news/world/2026/08/30/north-korea-names-new-defense-minister-kcna-says', type: 'media'
  },
  'other-fas-ndc': {
    title: 'National Defense Commission (DPRK Special Weapons Guide)',
    publisher: 'Federation of American Scientists', date: '1998-11',
    url: 'https://nuke.fas.org/guide/dprk/agency/ndc.htm', type: 'academic'
  },
  'other-columbia-kls-1998': {
    title: '1998: The "Kim Il-sung" Constitution',
    publisher: 'Columbia Law School, Korean Law Studies', date: '1998',
    url: 'https://kls.law.columbia.edu/content/1998-kim-il-sung-constitution', type: 'academic'
  },
  'other-asiae-2024-05-21-ufd': {
    title: 'North Korea Abolishes United Front Department, Reorganizes into \'Party Central Committee\'s 10 Bureaus\'',
    publisher: 'Asia Business Daily (Jang Heejun)', date: '2024-05-21',
    url: 'https://view.asiae.co.kr/en/article/2024052111340822385', type: 'media'
  },
  'other-koreatimes-2026-04-08-ufd': {
    title: 'N. Korea confirms integration of inter-Korean affairs functions into foreign ministry (Yonhap)',
    publisher: 'The Korea Times', date: '2026-04-08',
    url: 'https://www.koreatimes.co.kr/amp/foreignaffairs/northkorea/20260408/n-korea-confirms-integration-of-inter-korean-affairs-functions-into-foreign-ministry', type: 'media'
  },
  'other-rfa-2010-02-08-office39': {
    title: '[김씨 왕조의 실체] 김정일의 금고 \'노동당 39호실\' (Kim Jong Il\'s safe: Party Office 39)',
    publisher: 'Radio Free Asia Korean (Lee Su-kyung)', date: '2010-02-08',
    url: 'https://www.rfa.org/korean/weekly_program/truth_kim_family/kim_dynasty-02082010141222.html', type: 'media'
  },
  'dailynk-2025-03-20-covert': {
    title: 'Revolutionary sparks: tracking N. Korea\'s covert operations from the 1980s to today',
    publisher: 'Daily NK (Jung Kyo-jin)', date: '2025-03-20',
    url: 'https://www.dailynk.com/english/revolutionary-sparks-tracking-north-korea-covert-operations-1980s-today/', type: 'media'
  },
  'other-newdaily-2023-01-16-225': {
    title: '北 김명성 \'창원·제주 간첩조직\'에 지령… (North Korean operative directed Changwon and Jeju spy cells)',
    publisher: 'NewDaily', date: '2023-01-16',
    url: 'https://www.newdaily.co.kr/site/data/html/2023/01/16/2023011600207.amp.html', type: 'media'
  },
  'dailynk-2020-09-23-rgb': {
    title: '정찰총국 인사조치에 對南 사이버공격 강화 우려…어떤 부서길래 (RGB personnel moves raise fears of more cyberattacks on the South)',
    publisher: 'Daily NK (Moon Dong-hee)', date: '2020-09-23',
    url: 'https://www.dailynk.com/정찰총국-인사조치에-對南-사이버공격-우려-어떤-부/', type: 'media'
  },
  'other-rfa-2017-11-22-units': {
    title: '김정은 집권 이후 신설된 북 해킹조직 6개 (Six North Korean hacking units created since Kim Jong Un took power)',
    publisher: 'Radio Free Asia Korean (Mok Yong-jae)', date: '2017-11-22',
    url: 'https://www.rfa.org/korean/in_focus/ne-my-11222017102238.html', type: 'media'
  },
  'other-eaf-2020-09-24-raska': {
    title: 'North Korea\'s evolving cyber warfare strategy (Michael Raska)',
    publisher: 'East Asia Forum', date: '2020-09-24',
    url: 'https://eastasiaforum.org/2020/09/24/north-koreas-evolving-cyber-warfare-strategy/', type: 'academic'
  },
  'other-koreatimes-2025-09-15-grib': {
    title: 'N. Korea presumed to expand spy agency by bolstering intelligence capability: Seoul (Yonhap)',
    publisher: 'The Korea Times', date: '2025-09-15',
    url: 'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20250915/n-korea-presumed-to-expand-spy-agency-by-bolstering-intelligence-capability-seoul', type: 'media'
  },
  'dailynk-2025-10-22-grib': {
    title: 'North Korea elevates intelligence capabilities with new unified spy agency',
    publisher: 'Daily NK (Lee Sang-yong)', date: '2025-10-22',
    url: 'https://www.dailynk.com/english/north-korea-elevates-intelligence-capabilities-with-new-unified-spy-agency/', type: 'media'
  },
  'other-ncix-2003-nk-it': {
    title: 'North Korea: Channeling Foreign Information Technology, Information to Regime Goals',
    publisher: 'Office of the National Counterintelligence Executive (US)', date: '2003-12',
    url: 'https://archive.dni.gov/files/NCSC/documents/archives/NORTH_KOREA_AND_FOREIGN_IT.pdf', type: 'gov'
  },
  'other-iana-2007-kp': {
    title: 'IANA Report on the Delegation of the .KP Top-Level Domain',
    publisher: 'IANA / ICANN', date: '2007-09-11',
    url: 'https://iana.org/reports/2007/kp-report-11sep2007.html', type: 'gov'
  },
  'other-iana-2011-kp': {
    title: 'IANA Report on the Redelegation of the .KP Domain to Star Joint Venture Company',
    publisher: 'IANA / ICANN', date: '2011-04-01',
    url: 'https://iana.org/reports/2011/kp-report-20110401.html', type: 'gov'
  },
  'other-etnews-2009-07-13-it': {
    title: '북한의 IT센터들, 해외시장 진출에 적극적 (North Korea\'s IT centres push into overseas markets; Yonhap)',
    publisher: 'Electronic Times (etnews)', date: '2009-07-13',
    url: 'https://www.etnews.com/200907130026?m=1', type: 'media'
  },
  'dailynk-2009-07-13-moranbong': {
    title: 'Mecca for North Korean Hackers (Jung Kwon Ho)',
    publisher: 'Daily NK (InfoSec News repost)', date: '2009-07-13',
    url: 'https://seclists.org/isn/2009/Jul/52', type: 'media',
    note: 'Daily NK\'s original 2009 URL no longer resolves; the full article is reproduced in this mailing-list archive.'
  },
  'poe-2017-150': {
    title: 'Final report of the Panel of Experts submitted pursuant to resolution 2276 (2016) (S/2017/150)',
    publisher: 'UN Security Council Panel of Experts (1718 Committee)', date: '2017-02-27',
    url: 'https://documents.un.org/doc/undoc/gen/n17/024/94/pdf/n1702494.pdf', type: 'un'
  },
  'other-yonhap-2026-10-01-kisu': {
    title: 'N. Korea\'s Kim urges top university to lead building of powerful country (Yonhap)',
    publisher: 'The Korea Times', date: '2026-10-01',
    url: 'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261001/n-koreas-kim-urges-top-university-to-lead-building-of-powerful-country', type: 'media'
  }
});

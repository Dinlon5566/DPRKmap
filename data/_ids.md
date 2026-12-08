# 正式 id 清單（Canonical IDs）

本檔是所有資料檔共用的 **實體 id 目錄**。id 跨時代穩定不變，前端靠它在時代切換時對應節點做動畫。
規則：

- id 一律小寫 kebab-case（`[a-z0-9-]`），不含空白。
- 同一實體改名 **不換 id**，在該時代的 era node 用 `label{zh,en}` 覆寫顯示名稱。
- 要新增本檔沒有的 id：先在自己擁有的 `entities-*.js` 定義，並在回報中列出，由整合者（F）補進本檔或要求改名。
- 不得在兩個檔案重複定義同一 id（registry 會 throw，validator 報 E11）；要替別人的實體加事件用 `DPRK.addTimeline(id, [...])`。
- 「類別」為 Figure 1 的配色推得的建議值（灰＝organ、紅＝apt、藍＝it、綠＝university、紅藍斜紋＝mixed、灰白斜紋＝front），擁有者可在查證後於實體或 era node 覆寫。

## 1. Figure 1 的 55 個實體（擁有者：C，`data/entities-core.js`）

SVG id 指編者依 MSMT/2025/2 報告 Figure 1 重繪之 SVG（未隨網站發布）的 `<g id>`；中英名取自該 `<g>` 內的 `<text class="zh">` / `<text class="en">`（APT 節點只有一行英文）。

| # | 正式 id | SVG id | 中文（圖上） | English (figure) | 類別 |
|---|---|---|---|---|---|
| 1 | `leader` | `kim` | 金正恩 | Kim Jong Un | leader |
| 2 | `kpa-supreme-command` | `kpa` | 朝鮮人民軍最高司令部 | Korean People's Army Supreme Command | organ |
| 3 | `gsd` | `gsd` | 總參謀部 | General Staff Department | organ |
| 4 | `rgb` | `rgb` | 偵察總局（RGB） | Reconnaissance General Bureau | organ |
| 5 | `moranbong` | `moranbong` | 牡丹峰大學 | Moranbong University | university |
| 6 | `third-bureau` | `third` | 第 3 局（技術偵察局） | Third Bureau (Technical Reconnaissance Bureau) | organ |
| 7 | `sac` | `sac` | 國務委員會 | State Affairs Commission | organ |
| 8 | `mss` | `mss` | 國家保衛省 | Ministry of State Security | organ |
| 9 | `apt37` | `apt37` | APT37 | APT37 | apt |
| 10 | `maei` | `atomic` | 原子能工業省 | Ministry of Atomic Energy Industry | organ |
| 11 | `office-607` | `607` | 607 管理所 | 607 Management Office | organ |
| 12 | `kmctc` | `mangyongdae` | 朝鮮萬景台電腦技術公司 | Korea Mangyongdae Computer Technology Corporation | it |
| 13 | `mps` | `mps` | 人民保安省 | Ministry of Public Security | organ |
| 14 | `amnokgang` | `amnokgang` | Amnokgang 技術開發公司 | Amnokgang Technology Development Corporation | it |
| 15 | `mnd` | `mnd` | 國防省 | Ministry of National Defense | organ |
| 16 | `bureau-53` | `53` | 53 局 | 53 Bureau | organ |
| 17 | `osong-shipping` | `osong` | Osong 船運公司 | Osong Shipping Company | it |
| 18 | `chonsurim` | `chonsurim` | Chonsurim 貿易公司 | Chonsurim Trading Company | it |
| 19 | `junggongchon` | `jung` | Junggongchon 貿易公司 | Junggongchon Trading Company | it |
| 20 | `liaoning-cti` | `liaoning` | 遼寧中國貿易工業公司 | Liaoning China Trade Industry Company | it |
| 21 | `bureau-61` | `61` | 61 局 | 61 Bureau | organ |
| 22 | `chinyong` | `chinyong` | Chinyong 資訊技術合作公司 | Chinyong IT Cooperation Company | it |
| 23 | `alias-llc` | `alias` | Alias 有限責任公司 | Alias LLC | it |
| 24 | `shenyang-geumpungri` | `shenyang` | 瀋陽 Geumpung Ri 網路技術有限公司 | Shenyang Geumpung Ri Network Technology Company Limited | it |
| 25 | `pioneer-bencont` | `pioneer` | Pioneer Bencont Star 房地產 | Pioneer Bencont Star Real Estate | it |
| 26 | `kwp-cc` | `kwp` | 朝鮮勞動黨中央委員會 | Korean Workers' Party Central Committee | organ |
| 27 | `office-39` | `39` | 39 號室 | Office 39 | organ |
| 28 | `kyonghung-it` | `kyonghung` | Kyonghung 資訊技術交流公司 | Kyonghung IT Exchange Company | it |
| 29 | `sed` | `science` | 科學教育部 | Science and Education Department | organ |
| 30 | `pitb` | `pyongyang` | 平壤資訊技術局 | Pyongyang Information Technology Bureau | it |
| 31 | `mid` | `mid` | 軍需工業部 | Munitions Industry Department | organ |
| 32 | `gb-313` | `313` | 313 總局 | 313 General Bureau | organ |
| 33 | `yanbian-silverstar` | `yanbian` | 延邊銀星網路 | Yanbian Silver Star Network | it |
| 34 | `volasys-silverstar` | `volasys` | Volasys Silverstar | Volasys Silverstar | it |
| 35 | `sinhung-it` | `sinhung` | Sinhung 資訊技術貿易公司 | Sinhung IT Trading Corporation | it |
| 36 | `gb-75` | `75` | 75 指導局 | 75 Guidance Bureau | organ |
| 37 | `ryugyong` | `ryugyong` | Ryugyong 技術公司 | Ryugyong Technology Company | it |
| 38 | `sans-fab` | `sans` | 第二自然科學院外事局 | SANS Foreign Affairs Bureau | organ |
| 39 | `sangsin` | `sangsin` | Sangsin 貿易公司 | Sangsin Trading Corp. | it |
| 40 | `it-worker-unit-mid` | `itworker` | 北韓 IT 工作者單位 | DPRK IT worker unit | mixed |
| 41 | `moonstone-sleet` | `moonstone` | Moonstone Sleet | Moonstone Sleet | mixed |
| 42 | `rc-110` | `110` | 110 研究所* | 110 Research Center | organ |
| 43 | `chosun-expo` | `expo` | 朝鮮博覽會合資公司 | Korea Expo Joint Venture Corporation | front |
| 44 | `liaison-722` | `722` | 722 聯絡所 | 722 Liaison Office | organ |
| 45 | `rc-63` | `63` | 63 研究所 | 63 Researcher Center | organ |
| 46 | `office-970` | `970` | 970 所 | Office 970 | organ |
| 47 | `liaison-414` | `414` | 414 聯絡所 | 414 Liaison Office | organ |
| 48 | `temp-hermit` | `temp` | Temp.Hermit | Temp.Hermit | apt |
| 49 | `citrine-sleet` | `citrine` | Citrine Sleet | Citrine Sleet | apt |
| 50 | `tradertraitor` | `trader` | TraderTraitor | TraderTraitor | apt |
| 51 | `cryptocore` | `crypto` | CryptoCore | CryptoCore | apt |
| 52 | `kimsuky` | `kimsuky` | Kimsuky | Kimsuky | apt |
| 53 | `ta408` | `ta406` | TA406（圖上誤植，正確為 TA408） | TA406 (mislabelled in figure; correct: TA408) | apt |
| 54 | `konni` | `konni` | Konni | Konni | apt |
| 55 | `andariel` | `andariel` | Andariel | Andariel | apt |

注意：
- `leader`：圖上為「金正恩」；各時代用 `label` 覆寫（① 金正日 ② 金正日→金正恩，註 2011-12 ③④ 金正恩）。
- `ta408`：圖上誤植為 TA406；id 用 `ta408`，2025 時代的 node `label` 用 TA408 並在 `note` 說明圖上誤植。
- `rc-110`：圖上「110 研究所*」的星號指向註腳（與 110 研究所相關的 APT 常被統稱 Lazarus Group）。
- `rc-63`：英文圖上作 "63 Researcher Center"（原文如此）；隸屬 `third-bureau` 或 `rgb` 直屬有爭議（見計畫）。
- `mps`：圖上「人民保安省」，2020 年後亦稱社會安全省（Ministry of Social Security）— 同一 id。
- `mnd`：圖上「國防省」，2020 年前為人民武力省（Ministry of People's Armed Forces）— 同一 id。

## 2. 2025 正文有、圖上沒有（`extra: true`；擁有者：C）

這些實體在 2025 時代以 `extra: true` 的 node 出現，只有在前端開啟「顯示正文實體」時才畫出。

| 正式 id | 說明 |
|---|---|
| `rc-227` | 227 研究所（2025-03 成立） |
| `bureau-325` | 325 局 |
| `green-pine` | Green Pine 相關公司 |
| `kyonghung-trading-bureau` | Kyonghung 貿易局 |
| `kktc` | KKTC |
| `umnal` | Umnal |
| `state-it-bureau` | 國家資訊技術局（KCC 2015 分拆後本體改名） |
| `contagious-interview` | Contagious Interview（行動／群集名） |
| `wagemole` | Wagemole（行動／群集名） |
| `sans` | 第二自然科學院（本體；圖上的是其外事局 `sans-fab`） |

（說明欄為提示；正式中英名、類別由 C 依筆記查證後決定。）

## 3. 保留的歷史 id（擁有者：D／E，查證後存留或刪除）

| 正式 id | 預期實體 | 備註 |
|---|---|---|
| `ndc` | 國防委員會 National Defence Commission | 與 `sac` 為**不同**實體；2016-06 由國務委員會取代 |
| `operations-dept` | 勞動黨作戰部 Operations Department | 2009 併入偵察總局 |
| `office-35` | 勞動黨 35 號室 Office 35 | 2009 併入偵察總局 |
| `kpa-recon-bureau` | 人民軍偵察局 Reconnaissance Bureau | 2009 併入偵察總局 |
| `unit-121` | 121 部隊／121 局 Unit/Bureau 121 | 與 `rc-110`／`lab-110` 命名衝突，標 disputed |
| ~~`lab-110`~~ | 110 號研究室 Lab 110 | **已刪除**：OFAC 2023-05-23 將 110th Research Center／Lab 110／Unit 110 列為同一實體，一律用 `rc-110` 加 label 覆寫 |
| `unit-180` | 180 部隊 Unit 180 | 是否存在有爭議 |
| `unit-91` | 91 部隊 Unit 91 | |
| `unit-204` | 204 部隊 Unit 204 | |
| `command-automation-bureau` | 總參謀部指揮自動化局 Command Automation Bureau | |
| `kcc` | 朝鮮電腦中心 Korea Computer Center | 2015 初分拆；改名仍用同一 id |
| `pic` | 平壤資訊中心 Pyongyang Information Center | 後併入 `pitb` 的前身 |
| `mirim-college` | 美林大學（→金日軍事大學／指揮自動化大學） | 改名仍用同一 id |
| `kim-chaek-univ` | 金策工業綜合大學 Kim Chaek University of Technology | |
| `kim-il-sung-univ` | 金日成綜合大學 Kim Il Sung University | |
| `cabinet` | 內閣 Cabinet | |
| `ufd` | 統一戰線部 United Front Department | |
| `bureau-225` | 225 局 Bureau 225 | |
| `apt38-bluenoroff` | APT38／Bluenoroff | 今視為 TraderTraitor＋CryptoCore |
| `lazarus` | Lazarus Group（群集） | DarkSeoul 2013、Sony 2014 |
| `komid` | 朝鮮礦業開發貿易公司 KOMID | 2015 改名 221 總局 |

## 3b. 整合時新增的 id（F 依 C／D／E 回報登錄）

| 正式 id | 實體 | 擁有者 | 備註 |
|---|---|---|---|
| `korea-sobaeksu` | Korea Sobaeksu Trading Company | C | OFAC 2025-07-24；軍需工業部掩護公司，派 IT 工作者至越南 |
| `korea-sinjin` | Korea Sinjin Trading Corporation | C | OFAC 2025-08-27；人民武力省總政治局下屬，指揮 Chinyong 的 IT 工作者 |
| ~~`jasper-sleet`~~ | Jasper Sleet（Microsoft 對遠端 IT 工作者活動的命名） | C→F | **不畫成節點**：跨機關活動、沒有單一上級；其手法、起訴書與情資已併入 `it-worker-unit-mid`（別名 Jasper Sleet） |
| `rgb-1st-bureau` / `rgb-2nd-bureau` / `rgb-5th-bureau` / `rgb-6th-bureau` | 偵察總局第 1／2／5／6 局 | D | 2009 整併後的局級結構 |
| `ew-bureau` | 電子戰局 Electronic Warfare Bureau | D | |
| `enemy-collapse-bureau` | 敵軍瓦解局 Enemy Collapse Sabotage Bureau | D | 隸屬總參謀部或總政治局，disputed |
| `unit-31` / `unit-32` / `unit-56` | 指揮自動化局轄下 31／32／56 部隊 | D | HP 2014 |
| `computer-tech-research-lab` | 電腦技術研究所 | D | |
| `kcc-overseas` | 朝鮮電腦中心海外分支 | D | |

| `dongmyong-tech-trade` | Dongmyong Technology Trading Company | additions | 軍需工業部下屬，南韓 2023-05-23 制裁；只在 2016–2023 |
| `kumsong-academy` | 金星學院 Kumsong Academy | additions | 人才培育，送往金日成綜合大學與金策工大 |
| `myongan-company` | Myongan Company | additions | 軍需工業部下屬，南韓 2024-05-24 制裁 |
| `korea-kumjong` | Korea Kumjong Economic Information Technology Exchange Company | additions | 推測掛在 313 總局下（南韓 2024-12-26） |
| `kpa-gpb` | 人民軍總政治局 KPA General Political Bureau | additions | Korea Sinjin 的上級（OFAC 2025-08-27） |
| `gsd-operations-bureau` | 總參謀部作戰局 GSD Operations Bureau | background | 只在 2009–2015；CSIS 2014、2015 |
| `rgb-7th-bureau` | 偵察總局第 7 局（後方支援局） | background | 只在 2009–2015；CSIS 2015、KINU 2023 |
| `liaison-128` | 128 聯絡所 128 Liaison Office | background | 只在 2009–2015；上級各來源不同，disputed |

### 廠商獨立追蹤的群集（`data/entities-clusters.js`）

| 正式 id | 實體 | 位置 | 備註 |
|---|---|---|---|
| `holyghost` | H0lyGh0st（Microsoft DEV-0530／Storm-0530） | 2016–2023，掛在 `andariel` 下（推測、有爭議） | 勒索軟體；Microsoft 認為與 Andariel 不同但有關聯 |
| `unc2970` | UNC2970（Mandiant；Operation Dream Job） | 2016–2023、2025，掛在 `temp-hermit` 下（推測） | UNC4034 已併入 |
| `unc3782` | UNC3782（Mandiant） | 2016–2023、2025，`unplaced` 區塊 | 加密貨幣竊盜的混合型群集 |
| `coral-sleet` | Coral Sleet（Microsoft，舊稱 Storm-1877） | 2016–2023、2025，`unplaced` 區塊 | 求職詐騙／IT 工作者相關 |

### 獨立區塊的實體（`data/entities-groups.js`，見 `_schema.md` §12）

- `finance`：`foreign-trade-bank`、`kkbc`、`first-credit-bank`、`ryujong-credit-bank`、`korea-daesong-bank`
- `unplaced`：`komid`、`korea-songkwang`、`korea-saenal`、`fftdc`
- `laundering`：`blender-io`、`tornado-cash`、`sinbad-io`、`otc-traders-china`、`huione-group`、`garantex`、`chipmixer`、`railgun`（後兩者定義於 `data/crypto-2026.js`，只在 2016–2023）
- `foreign`：`us-laptop-farms`、`taggcar`、`asatryan-llc`、`fortuna-llc`、`quangvietdnbg`、`wang-shell-companies`
- `partners`：`play-ransomware`、`qilin-ransomware`

未建立的保留 id：`komid`（無可考的上級）、`mpaf`（用 `mnd` 加 label）。

## 4. id 決定事項

1. **單一 `leader`**：不分金正日／金正恩兩個 id，各時代用 node `label` 覆寫。
2. **`ndc` ≠ `sac`**：國防委員會與國務委員會是不同實體（不同 id），③④ 才有 `sac`。
3. **改名不換 id**：`mnd`（人民武力省→國防省，2020）、`mps`（人民保安省→社會安全省，2020）、`mirim-college`（美林大學→金日軍事大學）、`kcc`（朝鮮電腦中心）皆保持同一 id，用 `label` 覆寫。
4. **APT 名稱維持英文**：APT 類實體的 `names.zh` 直接用英文名（如 `"Kimsuky"`）。

## 5. 來源 id 前綴

來源 id 必須以下列前綴開頭（validator W05）：

| 前綴 | 用途 | 例 |
|---|---|---|
| `msmt-` | MSMT 報告 | `msmt-2025-2` |
| `notes-` | 本專案筆記檔 | `notes-s1`、`notes-actors` |
| `poe-` | UN 1718 委員會專家小組報告 | `poe-2019-s-2019-171` |
| `unsc-` | 安理會決議、新聞稿、制裁名單 | `unsc-2270`、`unsc-sc-13141` |
| `doj-` | 美國司法部 | `doj-2018-09-06-park` |
| `ofac-` | 美國財政部 OFAC | `ofac-2018-09-13` |
| `nis-` | 南韓國家情報院 | |
| `hp-` | HP Security Research | `hp-2014-profiling-an-enigma` |
| `army-` | 美國陸軍出版品 | `army-atp-7-100-2-2020` |
| `mandiant-` | Mandiant／FireEye | `mandiant-2018-apt38` |
| `rf-` | Recorded Future | |
| `reuters-` | 路透社 | `reuters-2017-unit-180` |
| `dailynk-` | Daily NK | |
| `book-` | 書籍 | |
| `other-` | 其他（含 CISA、其他媒體、廠商） | `other-cisa-aa22-108a` |

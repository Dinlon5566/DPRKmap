[English](README.en.md) | 繁體中文

# DPRKmap — 北韓網路行動組織圖

整理北韓網路行動與 IT 工作者相關單位隸屬關係的互動式組織圖，資料來自聯合國決議與制裁名單、制裁監督報告、美國司法部／財政部文件、CISA／FBI 警示、資安廠商研究與主要媒體。

- **首頁簡介**：不帶參數開啟網址（或點標題）時，側欄顯示北韓概況、背景、組織分工與讀圖說明；這段是靜態 HTML，不開 JavaScript 也能閱讀。
- **四個時代**可切換：2009 年以前、2009–2015、2016–2023、2025。同一單位跨時代用同一個 id，切換時會以動畫對應。
- **點擊任一單位**：名稱（中／英／韓）、別名、本時代的隸屬關係、描述、制裁列名、起訴書與官方行動、重大行動與攻擊對象、攻擊手法（MITRE ATT&CK）、威脅情資檔案（ATT&CK／Malpedia／ETDA）、惡意程式與工具、外部情資、活動地點、公開點名的人員、相關單位、時間軸、參考文獻（可點的來源連結）。「已確認」是預設狀態不另標示，只有「有報導／有爭議／推測」才顯示標籤。
- **繁體中文／English** 介面切換；圖中節點永遠同時顯示中英文名。
- **信心等級**：每個節點、關係與事件都附來源與信心（已確認／有報導／有爭議／推測）。公開來源彼此矛盾時以核心架構的畫法為準，另一說寫在備註並標為「有爭議」。
- 網址 hash 可分享：`#era=2025&sel=rgb&lang=en`。

- **每個單位都有靜態頁面**，中英各一（`unit/<id>.html`、`en/unit/<id>.html`），另有單位索引（`units.html`、`en/units.html`），讓搜尋引擎能收錄每個單位。英文版的組織圖在 `en/`。

純靜態網站：沒有 npm 套件、沒有後端，組織圖本身不需建置；唯一的第三方程式庫是 `lib/dagre.min.js`（排版）。單位的靜態頁面由一支零相依的 Node 腳本產生（見下方「靜態頁面」）。

## 開啟方式

- 直接雙擊 `index.html`（支援 `file://`），或
- 在本資料夾執行

  ```
  python -m http.server 8000
  ```

  再開 <http://localhost:8000/>。

## 部署

把整個資料夾原樣上傳到任何靜態主機（GitHub Pages、Cloudflare Pages、S3…）即可；不需要環境變數或伺服器端程式。

網站預計放在 `https://dinlon5566.com/<repo 名稱>/`。repo 名稱確定後，上線只要兩步：

1. 在 `site.json` 把 `"baseUrl"` 設成完整網址（結尾要有斜線），例如 `"https://dinlon5566.com/<repo 名稱>/"`。
2. 執行 `node scripts/build-pages.js`，再上傳。

這樣每一頁都會加上 canonical 與 hreflang 連結、`og:url`、`og:image`（`og-image.png`，分享連結會顯示這張預覽圖）與大圖版 Twitter 卡片，並產生 `sitemap.xml`。`baseUrl` 留空時這些標籤一律不寫（也不會寫成佔位網址），腳本會印一行提示。第一次上傳後，到 Google Search Console 提交 `sitemap.xml`。

## 專案結構

```
index.html                  頁面與固定的 <script> 載入順序（順序是契約，validator 會比對）；<!-- build:head:start --> 與 <!-- build:head:end --> 之間由腳本產生
site.json                   首頁 <head> 的文字（站名、標題、描述）、baseUrl、作者、dateModified，以及 analyticsId（Google Analytics 評估 ID，留空就不加追蹤碼）
en/index.html               組織圖的英文入口頁（由 index.html 產生）
units.html、en/units.html   中英文單位索引（產生）
methods.html、codenames.html、flow.html（及 en/）  方法與限制、廠商代號對照表、資金流向三個閱讀頁（產生）
content/                    三個閱讀頁的內文（content/<頁>.<語言>.txt）與廠商命名慣例說明（codename-vendors.json）
unit/、en/unit/             每個單位的中英文靜態頁面（產生）
sitemap.xml                 只在 site.json 設了 baseUrl 時產生
css/pages.css               靜態單位頁面與索引的樣式
favicon.svg                 網站圖示（北韓國旗的藍、白、紅橫條，不含圓盤與紅星）；favicon-32.png、apple-touch-icon.png 為 PNG 備援
og-image.png                社群分享預覽圖（1200×630）
LICENSE                     程式碼的 MIT 授權全文
css/app.css                 版面、側欄、圖例、節點與邊的樣式、列印樣式
js/registry.js              全域 DPRK 資料登錄器（瀏覽器與驗證器共用）
js/i18n.js                  介面字串 {zh,en}
js/layout.js                dagre 分支排版、葉節點堆疊、正交邊路由、壓縮搜尋
js/render.js                SVG 繪製與時代切換動畫
js/panel.js                 側欄（首頁簡介、實體詳情、時代總覽、變化、搜尋）
js/app.js                   狀態、hash 路由、縮放平移、鍵盤、selfTest()
lib/dagre.min.js            @dagrejs/dagre 1.1.8（MIT，見 lib/LICENSES.md）
data/_schema.md             資料契約（欄位、列舉值、信心等級、完整範例、驗證代碼）
data/_ids.md                正式 id 清單與 id 決定事項
data/sources-msmt.js        2025 時代（多邊制裁監督小組報告）引用的來源
data/sources-historical.js  2009 年以前與 2009–2015 兩個時代引用的來源
data/sources-era3.js        2016–2023 時代引用的來源
data/entities-core.js       核心實體目錄：MSMT/2025/2 組織圖上的 55 個單位，加上只在報告正文出現的 10 個
data/entities-historical.js 只在 2016 年以前出現、或只有歷史來源支撐的單位
data/entities-era3.js       2016–2023 時代專屬的單位（APT38／Bluenoroff），並替其他單位補上這個時代的時間軸與情資
data/entities-additions.js  新增單位（掩護公司、人才培育機構、上級機關）與既有單位的活動地點、相關人員
data/entities-groups.js     獨立區塊的單位：金融管道、上級不明的單位、洗錢與變現服務、境外協力者、合作的犯罪集團
data/entities-clusters.js   資安廠商視為獨立北韓群集的單位（如 UNC2970、Coral Sleet），以及其他廠商代號對應到既有單位的別名
data/sources-intel.js       intel-apt.js 引用的來源（ATT&CK、Malpedia、ETDA 與廠商報告）
data/sources-corroboration.js corroboration.js 引用的佐證來源
data/sources-ops.js         ops.js 新引用的來源
data/sources-additions.js   entities-additions.js 新引用的來源
data/sources-groups.js      entities-groups.js 新引用的來源
data/sources-enrich.js      enrich.js 新引用的來源
data/sources-clusters.js    entities-clusters.js 新引用的來源
data/sources-history-apt.js history-apt.js 新引用的來源
data/intel-apt.js           威脅情資補充：ATT&CK／Malpedia／ETDA 檔案、惡意程式家族、TTP、廠商報告
data/corroboration.js       佐證補充：替原本只有單一來源的單位加上獨立公開來源
data/ops.js                 重大行動與事件（含損失金額與歸因來源）、攻擊對象（產業、國家與地區）
data/enrich.js              有爭議或歸因薄弱的事件（標示「有爭議／有報導」）與內容單薄機關的背景補充
data/history-apt.js         替 Temp.Hermit、APT38、Andariel、APT37、Konni 補上 2009–2015 年的時間軸、行動與情資
data/sources-reorg.js、data/reorg.js                   2025–2026 年的機關改名與改組（偵察情報總局、國家情報局）
data/sources-crypto-2026.js、data/crypto-2026.js       2025–2026 年的加密貨幣竊案、洗錢服務與各家統計
data/sources-official-2026.js、data/official-2026.js   2023–2026 年的起訴、沒收、制裁與 IT 工作者公告
data/sources-vendor-2026.js、data/vendor-2026.js       2025–2026 年的資安廠商研究與群集歸屬的分歧
data/sources-background.js、data/background.js         早期組織、戰略演變與人力估計的背景補充
data/sources-codenames.js、data/codenames.js           廠商代號對照：每個代號由哪一家廠商命名（DPRK.addCodenames）
data/sources-ops-history.js、data/ops-history.js       2009–2024 年補收的重大事件
data/names-ko.js            韓文名稱補充（僅收可在官方韓文來源查證者）
data/era-*.js               四個時代的節點、關係、變化與注意事項
data/_fixture.js            開發用假資料（不載入；validator --fixture 用）
scripts/validate.js         資料驗證器（Node、零相依）
scripts/build-pages.js      產生靜態頁面、index.html 的 <head> 區塊與 en/index.html（Node、零相依）
```

上表 `data/` 各檔的順序就是 `index.html` 的載入順序。每個 `sources-*.js` 只宣告新的來源 id，已在別檔宣告過的 id 直接引用。

## 驗證

需要 Node（任何近期版本）：

```
node scripts/validate.js            # 驗證正式資料，並比對 index.html 的 script 順序
node scripts/validate.js --fixture  # 只驗證開發假資料
```

會印出各時代節點／邊統計；任何錯誤（E 開頭）即 exit 1，警告（W 開頭）不影響結果。代碼說明見 `data/_schema.md`。

瀏覽器端的自我測試：在網址加上 `#selftest=1`（或在主控台執行 `DPRK.app.selfTest()`）。它會逐時代排版並檢查幾何、節點重疊與獨立區塊的方框，透過點擊處理逐一選取每個節點並檢查側欄，切換一次英文介面，再檢查首頁簡介與「瀏覽起點」的連結。全部通過時主控台印出 `SELFTEST OK …`，否則印出 `SELFTEST FAIL` 與失敗清單。

## 靜態頁面

組織圖是單一頁面，單位與時代都放在網址 hash 裡，搜尋引擎不會收錄。所以 `scripts/build-pages.js` 用組織圖同一份資料產生一般的 HTML 頁面：

- `unit/<id>.html`（中文）與 `en/unit/<id>.html`（英文）：名稱、別名、類別、出現的各個時代與當時的上級和備註、說明、制裁、起訴書與官方行動、重大行動與攻擊對象、攻擊手法、威脅情資檔案、惡意程式、外部情資、時間軸、活動地點、相關人員、相關單位與完整參考文獻。每頁都連到互動式組織圖裡的同一單位。不含 JavaScript。
- `units.html` 與 `en/units.html`：全部單位依類別排列，各附一行說明。
- `en/index.html`：`<html lang="en">`、英文 `<head>`、所有相對路徑前加 `../` 的組織圖，開啟時就是英文介面。
- `index.html` `<head>` 裡的 SEO 區塊（標題、描述、Open Graph、JSON-LD），文字來自 `site.json`。

修改 `data/`、`js/i18n.js`、`index.html` 或 `site.json` 之後執行：

```
node scripts/build-pages.js           # 寫入或更新產生的檔案
node scripts/build-pages.js --check   # 不寫檔；有產生檔缺漏、過期或多餘時 exit 1
```

`--check` 可以和 validator 一起跑。連續執行兩次不會有差異；已不存在的單位 id 的頁面會被刪除。不要手動修改產生的檔案。資料有值得讓搜尋引擎知道的更新時，也順手更新 `site.json` 的 `dateModified`。

## 修改資料

1. 先讀 `data/_schema.md` 與 `data/_ids.md`。
2. 在對應的 `data/*.js` 新增或修改；替別人檔案裡的實體補資料用 `DPRK.addPatch(id, {...})`。新增資料檔時，要同時加進 `index.html` 與 `scripts/validate.js` 的檔案清單，兩邊順序一致。
3. 執行 `node scripts/validate.js`，修到零錯誤。
4. 執行 `node scripts/build-pages.js` 更新靜態頁面，再重新整理頁面。

## 來源與信心政策

- 2025 時代的核心架構（55 個節點、56 條關係）整理自多邊制裁監督小組 2025 年 10 月報告（MSMT/2025/2）的組織圖與正文，並引用報告頁碼；該報告是本站的參考來源之一，頁面上以來源清單引用，不另作宣傳。
- 其他時代與補充節點只引用實際開啟過的公開文件：聯合國安理會決議與 1718 委員會名單、專家小組報告、美國司法部起訴書、財政部 OFAC 公告、CISA／FBI 警示、Mandiant／Microsoft／Kaspersky 等廠商報告、HP 2014、US Army ATP 7-100.2、CSIS、主要媒體。
- 「有爭議」表示公開來源互相矛盾（例如 63 研究所隸屬 414 聯絡所或偵察總局直屬、121 局與 110 研究所是否同一單位、180 部隊是否存在），備註會說明誰說了什麼。
- 本站不收錄個人識別資料；提到的個人僅限已被公開起訴或制裁者，且只寫公開文件中的姓名與案由。

## 獨立區塊與爭議內容

- 掛不上組織樹的單位（沒有可考的上級，或根本不是北韓機關）放在組織樹下方的**獨立區塊**：金融管道、上級不明的單位、洗錢與變現服務、境外協力者與掩護、合作的犯罪集團。區塊與組織樹之間不畫線，改用側欄「相關單位」互相連結。
- 歸因或隸屬有爭議、或只有單一媒體／廠商來源的事件與單位照樣收錄，但標為「有爭議」或「有報導」，並在文字裡寫明是誰的說法、誰不同意。
- 境外組織的描述一律寫明是哪個政府或機構認定它與北韓活動有關。

## 已知限制

- 2009 年以前的結構幾乎沒有同時期的官方文件，多數來自 2014–2015 年的回溯分析與脫北者說法。
- 自動排版的結果與原始組織圖相近但不完全相同；節點尺寸依瀏覽器字型即時計算。
- 網站使用 Google Analytics 統計造訪量（評估 ID 在 `site.json` 的 `analyticsId`，拿掉就不會載入）。除此之外只有在 `lib/dagre.min.js` 載入失敗時，才會改從 jsDelivr 載入同一版本。

## 授權

程式碼採 MIT 授權，全文見 [`LICENSE`](LICENSE)。`lib/dagre.min.js` 是第三方程式庫，同樣採 MIT 授權，版權屬原作者，見 `lib/LICENSES.md`。資料內容：所引用的原始文件依各來源之著作權；本站的整理文字可自由引用，請註明出處。

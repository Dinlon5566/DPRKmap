# DPRKmap 資料契約（Data Contract）

> 每個資料 agent 動筆前先讀完本檔與 `data/_ids.md`。
> 驗證：`node scripts/validate.js`（正式資料）／`node scripts/validate.js --fixture`（開發假資料）。任何錯誤 exit 1。
> 參考實作：`data/_fixture.js`（兩個時代、所有欄位的用法）。

## 0. 總則

1. **資料檔是普通 script**：用裸識別字 `DPRK`（**不要**寫 `window.DPRK`），只呼叫 `DPRK.addSources / addEntities / addEra / addPatch / addTimeline / addFacts / addCodenames / addCarried / setKo`。
   同一檔在 node 中先設 `global.DPRK = require('./js/registry.js')` 後即可 `require`。
2. **禁止**：`fetch`、`import`、`export`、`require(`、`module.exports`、`type="module"`、以 `/` 開頭的絕對路徑（validator E15）。網站必須能從 `file://` 雙擊開啟。
3. 可以用 IIFE `(function(){ ... })();` 包住區域變數；不要建立其他全域變數。
4. **依擁有者拆檔、執行期合併**：只寫自己擁有的檔。重複的 entity / source / era id 會讓 registry `throw Error('duplicate entity id: X')`（validator E11）。
   要替別人的實體補資料，用 `DPRK.addPatch(id, {...})`（或 `DPRK.addTimeline(id, [...])`），不要改別人的檔。
5. 載入順序（`index.html` 的 `data/` 部分與 `scripts/validate.js` 的 `DATA_FILES` 相同，為契約，validator E13 會比對）：
   `lib/dagre.min.js` → `js/registry.js` →
   `data/sources-msmt.js` → `data/sources-historical.js` → `data/sources-era3.js` →
   `data/entities-core.js` → `data/entities-historical.js` → `data/entities-era3.js` → `data/entities-additions.js` → `data/entities-groups.js` → `data/entities-clusters.js` →
   `data/sources-intel.js` → `data/sources-corroboration.js` → `data/sources-ops.js` → `data/sources-additions.js` → `data/sources-groups.js` → `data/sources-enrich.js` → `data/sources-clusters.js` → `data/sources-history-apt.js` →
   `data/intel-apt.js` → `data/corroboration.js` → `data/ops.js` → `data/enrich.js` → `data/history-apt.js` →
   `data/sources-reorg.js` → `data/reorg.js` → `data/sources-crypto-2026.js` → `data/crypto-2026.js` → `data/sources-official-2026.js` → `data/official-2026.js` →
   `data/sources-vendor-2026.js` → `data/vendor-2026.js` → `data/sources-background.js` → `data/background.js` → `data/sources-codenames.js` → `data/codenames.js` →
   `data/sources-ops-history.js` → `data/ops-history.js` → `data/names-ko.js` →
   `data/era-1-pre2009.js` → `data/era-2-2009-2015.js` → `data/era-3-2016-2023.js` → `data/era-4-2025.js` →
   `js/i18n.js` → `js/layout.js` → `js/render.js` → `js/panel.js` → `js/app.js`（DOMContentLoaded 時呼叫 `DPRK.finalize()`）。
   新增資料檔時，同時加進 `index.html` 與 `scripts/validate.js` 的 `DATA_FILES`，兩邊順序一致。
6. **雙語**：所有顯示文字都是 `{zh, en}` 物件，兩者皆必填、非空。中文用繁體；英文由作者撰寫（非機翻）。APT 名稱維持英文（`names.zh` 也寫英文）。
7. **日期**一律字串 `"YYYY"`、`"YYYY-MM"` 或 `"YYYY-MM-DD"`（可字典序排序）。
8. **id**：實體 id 見 `data/_ids.md`（小寫 kebab-case）；era id 一律**字串**（`"2025"` 不是 `2025`）。

## 1. 列舉值（`DPRK.enums`）

| 名稱 | 值 |
|---|---|
| `category`（實體類別） | `leader`（最高領導人）、`organ`（機關／部門，灰）、`apt`（惡意網路行動單位，紅）、`it`（IT 工作實體或掩護公司，藍）、`mixed`（IT 工作＋惡意網路活動，紅藍斜紋）、`front`（掩護公司，灰白斜紋）、`university`（大學，綠） |
| `confidence`（信心等級） | `confirmed`（UN／DOJ／官方或 MSMT 報告）、`reported`（可信廠商／媒體／NIS）、`disputed`（來源衝突，**`note` 必須說明誰說什麼**）、`inferred`（推測） |
| edge `kind` | `confirmed`（已確認隸屬，黑實線）、`inferred`（推測隸屬，虛線 `6 4`）、`control`（直接控制，紅線紅箭頭） |
| source `type` | `un`、`doj`、`ofac`、`gov`、`vendor`、`media`、`academic`、`testimony`、`notes` |
| legal `kind` | `indictment`（起訴書）、`complaint`（刑事告訴）、`sanction`（制裁列名）、`advisory`（官方公告／聯合警示）、`reward`（懸賞）、`court`（法院判決／沒收） |
| 來源 id 前綴 | `msmt-` `notes-` `poe-` `unsc-` `doj-` `ofac-` `nis-` `hp-` `army-` `mandiant-` `rf-` `reuters-` `dailynk-` `book-` `other-`（各前綴用途見 `_ids.md` §5） |

注意：edge 的 `kind`（怎麼畫）與 edge 的 `confidence`（多確定）是兩件事。推測的隸屬通常 `kind:"inferred", confidence:"inferred"`；有爭議但照 Figure 1 畫出的邊則是 `kind:"confirmed", confidence:"disputed"` 加 `note`。

## 2. 來源引用（Source reference）

凡是 `sources: [...]` 欄位，每個元素可以是：
- 字串來源 id：`"msmt-2025-2"`
- 或帶位置的物件：`{ id: "msmt-2025-2", loc: "p.16" }`（`loc` 為自由文字：頁碼、段落、表格編號）

前端顯示時以 `id` 查 `DPRK.sources`，有 `loc` 就附在後面。每個 id 都必須存在（E03／E12）。

## 3. Source（`DPRK.addSources({...})`）

物件以來源 id 為 key：

| 欄位 | 必填 | 說明 |
|---|---|---|
| `title` | ✔ | 原文標題 |
| `publisher` | ✔ | 發布機構／媒體／作者 |
| `date` | ✔ | 發布日期 |
| `url` | | 可公開存取的網址（只放真的開過的） |
| `type` | ✔ | 見列舉 |

## 4. Entity（`DPRK.addEntities({...})`）

物件以實體 id 為 key。實體是「跨時代不變」的資訊；隨時代變動的顯示名稱、隸屬、備註放在 era node / edge。

| 欄位 | 必填 | 型別 | 說明 |
|---|---|---|---|
| `names` | ✔ | `{zh, en, ko?}` | 正式名稱；`ko` 不確定就省略（W02） |
| `short` | | `{zh, en}` | 節點上用的短名 |
| `aliases` | | `string[]` | 別名、代號、KPe 編號（供搜尋） |
| `category` | ✔ | enum | 見列舉 |
| `descriptions` | ✔ | `{zh, en}` | 1–3 段；段落間以 `\n\n` 分隔 |
| `sanctions` | | `[{list, ref, date, basis}]` | `list`：`"UN"`／`"OFAC"`／`"EU"`／`"ROK"` 等；`ref`（如 `"KPe.031"`）與 `date` 必填（E02） |
| `founded` / `dissolved` | | 日期 | |
| `sources` | ✔ | 來源引用 `[]`，≥1 | |
| `timeline` | | `[{date, zh, en, sources, confidence}]` | `date/zh/en` 必填（E03）；缺 `sources`／`confidence` 報 W07 |
| `related` | | `string[]` | 相關實體 id（必須存在，E05） |
| `notesRef` | | string | 筆記路徑，如 `"notes/actors.md#rgb"` |
| `ttps` | | `[{id?, name:{zh,en}, note?:{zh,en}, sources:[]}]` | 攻擊手法；`id` 為 MITRE ATT&CK 技術 id（`T1566` 或 `T1566.001`）；`apt` 類實體沒有 ttps 報 W05 |
| `legal` | | `[{kind, title, date, jurisdiction?, sources:[], summary?:{zh,en}}]` | 起訴書／制裁／官方公告等 |
| `intel` | | `[{sources:[], date?, summary:{zh,en}, see?, kind?}]` | 外部情資／廠商報告一行摘要。`see`：實體 id，摘要後接一個可點的單位連結（同一段說明只寫在一個單位，其他單位用短句指過去）。`kind: 'single-source'`：不列在外部情資，改顯示為描述下方一行「目前只找到一份公開來源」 |

`ttps`／`legal`／`intel` 存在時，每項必填欄位與 sources 都會檢查（E12，`sources` 至少一個）。
側欄顯示順序：描述 → 本時代備註 → 制裁 → 起訴書與官方行動（legal）→ 攻擊手法（ttps）→ 外部情資（intel）→ 時間軸 → 參考文獻（本實體所有 sources 去重，含 legal／ttps／intel／timeline 引用的）。

`finalize()` 之後 `aliases / sanctions / related / timeline / ttps / legal / intel` 一定是陣列（缺的補 `[]`），`timeline` 依日期穩定排序。

## 5. 跨檔補丁（`DPRK.addPatch` / `DPRK.addTimeline`）

```
DPRK.addPatch(entityId, { timeline?, ttps?, legal?, intel?, aliases?, related? })
DPRK.addTimeline(entityId, events)   // ≡ DPRK.addPatch(entityId, { timeline: events })
```

- 只能補上列 6 個陣列欄位，其他欄位 throw。
- `finalize()` 時才合併，所以實體可以在別的檔、甚至較晚載入；**完全相同**（JSON 相同）的項目去重。
- `finalize()` 另做**近似重複合併**：`legal` 以 `date + kind`、`ttps` 以 MITRE `id`、`timeline` 以 `date` 為鍵，同鍵只保留第一筆（擁有者檔案裡的那筆），`sources` 取聯集，第一筆缺的 `summary`／`note`／`jurisdiction` 由後者補上。所以同一天的兩個不同事件要寫成一筆（或給不同 `kind`），不要分成兩筆。
- 目標實體不存在 → `DPRK.problems` 記錄、瀏覽器 `console.error`、validator 報 E14。

## 6. Era（`DPRK.addEra({...})`）

| 欄位 | 必填 | 說明 |
|---|---|---|
| `id` | ✔ | 字串：`"pre2009"`、`"2009-2015"`、`"2016-2023"`、`"2025"` |
| `order` | ✔ | 數字 1–4，不可重複；排序依此 |
| `label` | ✔ | `{zh, en}`，時代切換按鈕文字 |
| `dateRange` | ✔ | `{from, to}` 日期字串 |
| `summary` | ✔ | `{zh, en}` 一段 |
| `root` | ✔ | 根節點 id（通常 `"leader"`），必須在 `nodes` 中；不可有非 `control` 入邊（E07） |
| `branches` | ✔ | root 底下由左至右的分支 id，如 `["kpa-supreme-command","sac","kwp-cc"]`；必須都在 `nodes` 中（E04） |
| `nodes` | ✔ | `[{id, label?, category?, note?, confidence?, sources?, extra?, stack?}]` |
| `edges` | ✔ | `[{from, to, kind, note?, label?, sources?, confidence?, layoutReverse?}]` |
| `changesFromPrevious` | 第一個時代以外 ✔ | `[{zh, en, entities[], sources[], confidence}]`（E10） |
| `caveats` | | `[{zh, en}]` 本時代的資料限制說明 |

**Era node**

| 欄位 | 說明 |
|---|---|
| `id` | 實體 id（必須在目錄中，E05；同時代不可重複） |
| `label` | `{zh, en}`，本時代覆寫顯示名（改名用，如 `mnd` 在 ③ 標「人民武力省」） |
| `category` | 本時代覆寫類別 |
| `note` | `{zh, en}`，本時代備註（`disputed` 必須有，W04） |
| `confidence` | 本節點在本時代存在／位置的信心 |
| `sources` | 來源引用 |
| `extra` | `true` = 2025 核心組織圖以外、由報告正文或外部情資補充的節點。僅供資料維護與驗證器使用（這類節點與相連的邊必須附 `sources` 與 `confidence`）；**介面不區分**，一律顯示、外觀與其他節點相同（「只看 Figure 1」開關已移除，讀者不需要知道這層區別）。 |
| `stack` | `true` = 強制把子節點折成直列堆疊（預設：子節點全為葉且 ≥2 時自動堆疊） |

**Era edge**

| 欄位 | 說明 |
|---|---|
| `from`, `to` | 都必須在本時代 `nodes`（E06）；同一 `from→to` 不可重複 |
| `kind` | 見列舉 |
| `note` | `{zh, en}`；有 note 時應有 `confidence`（W03） |
| `label` | `{zh, en}`，畫在邊中點的短字 |
| `sources`, `confidence` | 同 node |
| `layoutReverse` | `true` = 語意上箭頭 `from→to`，但**排版時把 `to` 當父節點**（例：大學→偵察總局 的輸送關係，大學仍畫在下方）。孤兒／環檢查也依此方向。 |

**圖的規則**
- 除 root 外，每個節點都要有至少一個「版面父節點」（任何 kind 的邊，`layoutReverse` 時反過來算），否則 E07。
- 版面方向不可有環（E08）。
- 若非 extra 節點的版面父節點全是 extra 節點，關閉 extras 時會變孤兒（W06）——請再給它一條非 extra 的父邊。

**信心與來源規則（E09）**
- **非 `"2025"` 時代**：每個 node、每條 edge、每個 changesFromPrevious 項目都必須有 `sources`（≥1）與 `confidence`。
- **`"2025"` 時代**：以 Figure 1／MSMT 報告為預設來源，一般節點可省略；但 **`extra: true` 的節點，以及任一端是 extra 節點的邊，一律必須有 `sources` 與 `confidence`**（外部情資一律附來源）。
- 來源彼此矛盾時：以 Figure 1／筆記版本為畫出的邊，另一說寫進 `note` 並設 `confidence: "disputed"`。

## 7. 完整範例

### 7.1 `DPRK.addSources`

```js
DPRK.addSources({
  'msmt-2025-2': {
    title: 'Violation and Evasion of UN Sanctions on the DPRK through Malicious Cyber and IT Worker Activities',
    publisher: 'Multilateral Sanctions Monitoring Team (MSMT)',
    date: '2025-10',
    type: 'gov'
  },
  'doj-2018-09-06-park': {
    title: 'North Korean Regime-Backed Programmer Charged With Conspiracy to Conduct Multiple Cyber Attacks and Intrusions',
    publisher: 'U.S. Department of Justice',
    date: '2018-09-06',
    url: 'https://www.justice.gov/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and',
    type: 'doj'
  }
});
```

### 7.2 `DPRK.addEntities`

```js
DPRK.addEntities({
  'rgb': {
    names: { zh: '偵察總局', en: 'Reconnaissance General Bureau', ko: '정찰총국' },
    short: { zh: '偵察總局（RGB）', en: 'RGB' },
    aliases: ['RGB', 'KPe.031'],
    category: 'organ',
    descriptions: {
      zh: '北韓主要的對外情報機構，負責大部分惡意網路行動。\n\n2009 年由勞動黨作戰部、35 號室與人民軍偵察局整併而成。',
      en: "The DPRK's primary foreign intelligence agency and home of most malicious cyber operations.\n\nFormed in 2009 by merging the WPK Operations Department, Office 35 and the KPA Reconnaissance Bureau."
    },
    sanctions: [{ list: 'UN', ref: 'KPe.031', date: '2016-03-02', basis: 'UNSCR 2270' }],
    founded: '2009-02',
    sources: [{ id: 'msmt-2025-2', loc: 'p.12' }],
    timeline: [
      { date: '2009-02', zh: '整併成立。', en: 'Formed by merger.', sources: ['msmt-2025-2'], confidence: 'reported' }
    ],
    related: ['third-bureau', 'gsd'],
    notesRef: 'notes/actors.md',
    ttps: [
      { id: 'T1566.001', name: { zh: '魚叉式網路釣魚附件', en: 'Spearphishing Attachment' },
        note: { zh: '旗下多個 APT 群集使用。', en: 'Used by several subordinate APT clusters.' },
        sources: [{ id: 'msmt-2025-2', loc: 'p.20' }] }
    ],
    legal: [
      { kind: 'complaint', title: 'United States v. Park Jin Hyok', date: '2018-09-06', jurisdiction: 'US (C.D. Cal.)',
        sources: ['doj-2018-09-06-park'],
        summary: { zh: '起訴書描述偵察總局下屬掩護公司的運作。', en: 'The complaint describes an RGB-linked front company.' } }
    ],
    intel: [
      { date: '2025', sources: ['msmt-2025-2'],
        summary: { zh: 'MSMT 認定偵察總局統籌大部分加密貨幣竊盜。', en: 'MSMT assesses the RGB directs most cryptocurrency theft.' } }
    ]
  }
});
```

### 7.3 `DPRK.addEra`

```js
DPRK.addEra({
  id: '2016-2023',
  order: 3,
  label: { zh: '2016–2023', en: '2016–2023' },
  dateRange: { from: '2016', to: '2023' },
  summary: {
    zh: '國務委員會取代國防委員會；聯合國首次將偵察總局列入制裁。',
    en: 'The State Affairs Commission replaces the NDC; the UN designates the RGB for the first time.'
  },
  root: 'leader',
  branches: ['kpa-supreme-command', 'sac', 'kwp-cc'],
  nodes: [
    { id: 'leader', label: { zh: '金正恩', en: 'Kim Jong Un' }, sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { id: 'kpa-supreme-command', sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { id: 'gsd', sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { id: 'rgb', sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { id: 'moranbong', sources: ['msmt-2025-2'], confidence: 'reported' },
    { id: 'sac', sources: ['msmt-2025-2'], confidence: 'confirmed',
      note: { zh: '2016-06 成立。', en: 'Established June 2016.' } },
    { id: 'kwp-cc', sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { id: 'rc-63', extra: true, sources: [{ id: 'msmt-2025-2', loc: 'p.16' }], confidence: 'disputed',
      note: { zh: '報告正文稱 2015 年起直屬偵察總局，Figure 1 則畫在第 3 局下。',
              en: 'The report text says it has reported directly to the RGB since 2015; Figure 1 draws it under the Third Bureau.' } }
  ],
  edges: [
    { from: 'leader', to: 'kpa-supreme-command', kind: 'confirmed', sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { from: 'leader', to: 'sac', kind: 'confirmed', sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { from: 'leader', to: 'kwp-cc', kind: 'confirmed', sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { from: 'leader', to: 'rgb', kind: 'control', sources: ['msmt-2025-2'], confidence: 'confirmed',
      label: { zh: '直接控制', en: 'direct control' } },
    { from: 'kpa-supreme-command', to: 'gsd', kind: 'confirmed', sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { from: 'gsd', to: 'rgb', kind: 'confirmed', sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { from: 'moranbong', to: 'rgb', kind: 'confirmed', layoutReverse: true, sources: ['msmt-2025-2'], confidence: 'reported',
      note: { zh: '大學向偵察總局輸送人才；版面上畫在偵察總局下方。', en: 'The university supplies personnel to the RGB; drawn below it.' } },
    { from: 'rgb', to: 'rc-63', kind: 'inferred', sources: [{ id: 'msmt-2025-2', loc: 'p.16' }], confidence: 'disputed',
      note: { zh: '見節點備註。', en: 'See node note.' } }
  ],
  changesFromPrevious: [
    { zh: '2016-06 國務委員會取代國防委員會。', en: 'June 2016: the State Affairs Commission replaces the National Defence Commission.',
      entities: ['sac', 'ndc'], sources: ['msmt-2025-2'], confidence: 'confirmed' },
    { zh: '2016-03 UNSCR 2270 將偵察總局列為 KPe.031。', en: 'March 2016: UNSCR 2270 designates the RGB as KPe.031.',
      entities: ['rgb'], sources: ['msmt-2025-2'], confidence: 'confirmed' }
  ],
  caveats: [
    { zh: '2015–2016 公開來源分歧最大。', en: 'Open sources diverge most for 2015–2016.' }
  ]
});
```

### 7.4 `DPRK.addTimeline` / `DPRK.addPatch`

```js
// D（歷史時代）替 C 擁有的 rgb 補 2009 年事件
DPRK.addTimeline('rgb', [
  { date: '2009-02', zh: '作戰部、35 號室與偵察局整併為偵察總局。',
    en: 'The Operations Department, Office 35 and the Reconnaissance Bureau merge into the RGB.',
    sources: ['doj-2018-09-06-park'], confidence: 'reported' }
]);

// E（2016–2023）替 rgb 補官方行動與情資
DPRK.addPatch('rgb', {
  legal: [
    { kind: 'sanction', title: 'UNSCR 2270 Annex II (KPe.031)', date: '2016-03-02', jurisdiction: 'UN',
      sources: ['msmt-2025-2'] }
  ],
  aliases: ['Reconnaissance General Bureau of the KPA']
});
```

## 8. 執行期 API（`js/registry.js`）

| API | 說明 |
|---|---|
| `DPRK.addSources(obj)` / `addEntities(obj)` / `addEra(era)` | 登錄；重複 id throw `duplicate source id: X` / `duplicate entity id: X` / `duplicate era id: X` |
| `DPRK.addPatch(id, patch)` / `addTimeline(id, events)` | 見 §5 |
| `DPRK.finalize()` | 套用補丁、補空陣列、排序 timeline；回傳依 `order` 排序的時代陣列；冪等 |
| `DPRK.erasSorted()` / `DPRK.entity(id)` / `DPRK.era(id)` / `DPRK.source(idOrRef)` | 查詢；找不到回 `null` |
| `DPRK.config` | `{ stacks: true, extras: true, carried: true }`（`carried` 見 §15） |
| `DPRK.enums` | 列舉值（見 §1） |
| `DPRK.sources` / `entities` / `eras` | 目錄物件（唯讀使用） |
| `DPRK.problems` | `finalize()` 發現的非致命問題 |

## 9. Validator 代碼

錯誤：E00 載入失敗／零檔；E01 names/descriptions 缺 zh/en；E02 列舉值、sanctions 缺 ref/date；E03 來源（空、id 不存在、來源缺欄位）、timeline 缺 date/zh/en、日期格式；E04 era 必填欄位、branches ⊄ nodes、root ∉ nodes、order 重複、雙語欄位不完整；E05 實體 id 不在目錄、時代內重複；E06 邊端點／kind／重複邊；E07 孤兒、root 非 control 入邊；E08 環；E09 sources/confidence 規則；E10 changesFromPrevious；E11 跨檔重複 id；E12 ttps/legal/intel/profiles/malware/incidents/targets/locations/people 結構與來源；E13 index.html script 清單不符；E14 addPatch／addFacts 目標不存在；E15 禁用語法；E16 獨立區塊（§12）結構、邊跨越區塊、區塊節點缺 sources/confidence；E17 `addCodenames` 的目標實體不存在、`sources` 為空或含不存在的來源 id、`note` 缺 zh/en（§14）。
警告：W00 資料檔尚未存在；W01 實體未被任何時代使用；W02 缺 `names.ko`；W03 edge note 無 confidence；W04 disputed 無 note；W05 apt 無 ttps；W06 非 extra 節點只掛在 extra 節點下；W07 timeline 事件缺 sources/confidence；W08 來源 id 前綴不在清單；W09 apt 無 profiles；W10 區塊沒有任何節點；W11 跨時代信心升級：同一條 `from→to` 的邊，較晚時代的信心高於它上一次出現時（排序 `inferred` ＜ `disputed` ＜ `reported` ＜ `confirmed`，`"2025"` 時代未寫 confidence 視為 `confirmed`），而較晚時代的那條邊沒有自己的 `sources`；W12 已確認的事件（`incidents` 的 confidence 為 `confirmed` 或未寫，未寫即預設已確認）引用的來源中沒有任何 `un`／`doj`／`ofac`／`gov` 類型；W13 同一實體的同一代號（不分大小寫）被不同的 `by` 登錄。
W14 實體在某個時代缺席、但前後的時代都有。除非有來源指出該單位當時不存在，否則應補上那個時代的節點，並附該時代的來源。
W11、W12 是給維護者的提醒，不一定要改到零：升級若有理由，就在較晚時代那條邊附上支持升級的來源；事件若只有媒體轉述官方說法，就找出官方原文補進 `sources`，找不到時改標 `reported`。

## 10. 威脅情資擴充欄位（2026-12-06 新增）

Entity 新增兩個選填陣列，皆可用 `DPRK.addPatch(id, {...})` 由補充檔追加；`sources` 自此也可 patch（取聯集），讓補充檔替只有單一來源的實體加佐證。

- `profiles: [{ kind, id, name, url, note?:{zh,en}, see? }]` — 外部威脅情資檔案連結。同一個外部頁面掛在多個單位時，完整 note 只寫在一個單位，其他單位用短 note 加 `see`（實體 id）指過去，避免面板間出現一模一樣的段落。`kind` ∈ `mitre | malpedia | etda | misp | other`；`url` 必須是 http(s)。例：
  `{ kind: 'mitre', id: 'G0032', name: 'Lazarus Group', url: 'https://attack.mitre.org/groups/G0032/' }`、
  `{ kind: 'malpedia', id: 'lazarus_group', name: 'Lazarus Group', url: 'https://malpedia.caad.fkie.fraunhofer.de/actor/lazarus_group' }`。
- `malware: [{ name, aliases?:[], kind?, malpedia?, mitre?, note?:{zh,en}, sources:[] }]` — 該單位使用的惡意程式／工具。`kind` ∈ `backdoor | rat | loader | downloader | stealer | ransomware | wiper | tool | other`；`malpedia` 為 Malpedia 家族 id（如 `win.applejeus`），`mitre` 為 ATT&CK 軟體 id（如 `S0421`）；`sources` 必填。
- 驗證：E12 檢查結構與來源 id；`profiles` 以 `kind+id`、`malware` 以 `name` 為鍵做近似重複合併。
- 補充檔命名：`data/sources-intel.js`、`data/intel-apt.js`（APT 的 ATT&CK／Malpedia／惡意程式／TTP 補充）、`data/sources-corroboration.js`、`data/corroboration.js`（替單一來源的機關與掩護公司補佐證）。這些檔只用 `DPRK.addSources` 與 `DPRK.addPatch`，不定義新實體。

## 11. 行動、對象、地點、人員與韓文名（2026-12-06 新增）

Entity 再新增四個選填陣列，皆可 `DPRK.addPatch`：

- `incidents: [{ date, name:{zh,en}, summary:{zh,en}, loss?:{zh,en}, confidence?, sources:[] }]` — 重大行動與事件（竊案、入侵、破壞、間諜行動）。`loss` 為損失或規模的短字串，如 `{zh:'約 15 億美元', en:'about US$1.5 billion'}`。歸因有爭議時設 `confidence:'disputed'|'reported'` 並在 summary 說明是誰歸因。合併鍵：`date`(到月)+`name.en`。
- `targets: [{ kind:'sector'|'region', name:{zh,en}, sources:[] }]` — 攻擊或活動對象（產業、國家／地區）。
- `locations: [{ place:{zh,en}, note?:{zh,en}, sources:[] }]` — 活動地點（IT 工作者派駐城市、辦公地點、基礎設施所在國）。只寫到城市層級，不寫街道地址。
- `people: [{ name, role:{zh,en}, status:'sanctioned'|'indicted'|'both'|'official', sources:[] }]` — **僅限**已被聯合國／各國政府公開制裁、被公開起訴，或官方文件點名的機關首長。不得列入未被點名的個人、受害者、脫北者。只寫姓名與公開文件中的職務與案由；不寫護照號、生日、住址、電郵、錢包位址。
- `DPRK.setKo({ id: '한글' , ... })` — 替沒有 `names.ko` 的實體補韓文名（finalize 時套用，不覆蓋既有值）。只收可在官方韓文來源（南韓外交部制裁公告、國情院、統一部北韓資訊入口、聯合國名單的韓文拼寫）查證者。
- 新檔：`data/sources-ops.js` + `data/ops.js`（行動與對象）、`data/sources-additions.js` + `data/entities-additions.js`（新增單位與其地點／人員）、`data/names-ko.js`（韓文名）。

## 12. 獨立區塊、新類別與背景補充（2026-12-06 新增）

**獨立區塊（era.groups）** — 掛不上組織樹的單位（沒有可考的上級、或根本不是北韓機關）不硬掛，放進獨立區塊：

```js
DPRK.addEra({
  ...,
  groups: [
    { id: 'finance', label: { zh: '金融管道', en: 'Financial channels' },
      note: { zh: '替網路與 IT 工作者收入收款、匯兌的銀行；公開來源沒有說明它們隸屬圖中哪個單位。', en: '...' } }
  ],
  nodes: [
    ...,
    { id: 'ftb', group: 'finance', sources: ['ofac-...'], confidence: 'confirmed' }
  ],
  edges: [ { from: 'ftb', to: 'kkbc', kind: 'confirmed', sources: [...], confidence: 'confirmed' } ]   // 只能連同一區塊內的節點
});
```

- 有 `group` 的節點不需要版面父節點（不算孤兒），但必須有 `sources` 與 `confidence`；不得列入 `branches`。
- 邊不得跨越「區塊 ↔ 組織樹」或「區塊 ↔ 區塊」（E16）；要表達與樹上單位的關係，在實體上用 `related`，並在 `descriptions`／`intel` 寫明。
- 建議的區塊 id：`finance`（金融管道）、`unplaced`（上級不明的北韓單位）、`laundering`（洗錢與變現服務）、`foreign`（境外協力者與掩護）、`partners`（合作的犯罪集團）。每個時代只放該時代有來源的區塊。

**新類別**：`finance`（北韓的銀行與金融機構）、`foreign`（北韓以外的組織：境外公司、混幣器、交易平台、合作的犯罪集團）。`foreign` 實體的描述必須寫清楚它與北韓活動的關係是誰認定的（例如「美國財政部指稱…」），未被官方認定者標 `reported`／`disputed`。

**有爭議的內容照收**：歸因或隸屬有爭議、或只有單一媒體／廠商來源的事件與單位可以收錄，但必須標 `confidence: 'disputed'`（來源互相矛盾）或 `'reported'`（單一非官方來源），並在文字裡寫明是誰的說法、誰不同意。

**背景補充 API**：`DPRK.addFacts(id, { founded?, dissolved?, more?: {zh,en}, sources?: [...] })` — 替別的檔案擁有的實體補成立／解散年份（只補空缺）並在描述後追加一段背景（`more`）。用於內容單薄的機關。

**新檔**：`data/sources-groups.js` + `data/entities-groups.js`（獨立區塊的實體）、`data/sources-enrich.js` + `data/enrich.js`（有爭議事件與單薄機關的補充；只用 addSources / addPatch / addFacts）。

## 13. 歸因檢核清單（2026-12-08 新增）

新增或修改任何「X 是北韓的」「X 隸屬 Y」「事件 Z 是 X 所為」這類資料時，逐項自問：

1. 層級：這句話說的是國家、機關單位、廠商群集，還是惡意程式？來源支持的是哪一層？是否只寫了來源支持的那一層？
2. 誰的認定：作出歸因的是哪個機關或公司、哪一天？（不是轉述的媒體。）媒體轉述官方說法時，是否已找到官方原文並列入 `sources`？
3. 依據：來源是否交代了依據（技術痕跡、人員身分、法律文件），還是只有結論？只有結論時，文字是否寫成「某機關認定」，而非寫成事實？
4. 原話：來源使用「極可能」「中度信心」等估計用語時，文字是否保留了原話，而未壓成「確認」？
5. 獨立性：新加的佐證是否引用了原有的來源，或兩者都引用同一個上游（廠商報告、專家小組報告）？不獨立的來源，是否避免稱為佐證？
6. 衝突：是否有其他來源指向不同的單位或不同的國家？有的話，是否標為 `disputed`，並寫明誰說什麼？
7. 偽旗與共用：證據是否僅有程式碼相似、共用基礎設施、語言或作息？這些痕跡容易偽造，也常被多個群組共用，是否避免單憑這些就標為 `confirmed`？
8. 跨時代：同一條關係在其他時代如何標示？較晚時代的信心較高時，是否附上支持升級的新來源（validator W11）？
9. 傘狀名稱：Lazarus、Kimsuky 這類名稱各家定義不同，是否寫明採用哪一家的定義？
10. 被推翻的歸因：過去曾被提出、後來被推翻的歸因（例如 Olympic Destroyer），是否照樣收錄，並寫明誰先歸因、誰推翻、根據什麼？

事件的 `confidence` 為 `confirmed`（或未寫）時，`sources` 至少要有一份 `un`／`doj`／`ofac`／`gov` 類的官方文件，否則 validator 報 W12。

## 14. 廠商代號、閱讀頁面與 2026-12 的資料檔（2026-12-08 新增）

**`DPRK.addCodenames(entityId, [{ name, by, note?, sources }])`** — 登錄資安廠商替某單位相關活動取的代號，以及命名的廠商。

```js
DPRK.addCodenames('kimsuky', [
  { name: 'Emerald Sleet', by: 'Microsoft', sources: ['...'] },
  { name: 'APT43', by: 'Mandiant', note: { zh: '...', en: '...' }, sources: ['...'] }
]);
```

- `name`、`by` 必填（缺少時 registry 直接 throw）。`by` 寫廠商的通用名稱，同一廠商全站寫法一致（`Microsoft`、`Mandiant`、`CrowdStrike`…），代號對照表依此分組。
- `sources` 至少一個，每個 id 都必須存在；目標實體必須存在（E17）。`note` 選填，必須有 zh 與 en（E17），用於說明範圍不同、已改名等情形。
- 每個代號同時以 `addPatch` 加進該實體的 `aliases`（供搜尋）。靜態單位頁把這些名稱從一般別名中移出，另列「廠商代號」區段。
- 同一實體的同一名稱（不分大小寫）可以被登錄兩次，頁面以 `entityId + name` 去重（`DPRK.codenameList()`：`by` 取聯集、第一個 `note` 優先、`sources` 取聯集）。被不同的 `by` 登錄時 validator 報 W13，請確認是否真的兩家都用同一個名稱。

**閱讀頁面**（`scripts/build-pages.js` 產生，中英各一，不含 JavaScript，列入 sitemap）：

| 頁面 | 內文 | 資料 |
|---|---|---|
| `methods.html`（方法與限制） | `content/methods.<lang>.txt` | 無；文字中提到的案例須與 `data/` 現有內容一致 |
| `codenames.html`（廠商代號對照表） | `content/codenames.<lang>.txt`（開頭說明） | `DPRK.codenames`（依單位、依廠商兩個表）；各廠商命名慣例的說明在 `content/codename-vendors.json`：`{ "<by>": { "zh": "...", "en": "..." } }`，沒有條目或該語言為空字串就不顯示 |
| `flow.html`（資金流向） | `content/flow.<lang>.txt`（各階段說明） | `scripts/build-pages.js` 的 `FLOW_MAP`（實體 id → 階段）；不存在的 id 略過。獨立區塊 `laundering`、`finance` 中未列入 `FLOW_MAP` 的實體，自動列在頁尾「其他相關單位」 |

`content/*.txt` 的格式：開頭幾行 `description: ...`，接一行 `---`，之後是內文。`## 標題 {#id}`、`### 標題 {#id}` 為章節，空行分段，每行以 `- ` 開頭的段落為清單，`[文字](網址)` 為連結（相對路徑從頁面所在資料夾算起），`*文字*` 為斜體，`//` 開頭的行是註解。產生階段的單位清單會掛在同 id 的標題之下。新增洗錢服務或金融管道實體時，在 `FLOW_MAP` 指定階段；未指定者會出現在「其他相關單位」。

**2026-12 新增的資料檔**（成對載入，`sources-*.js` 只宣告新的來源 id）：

| 檔案 | 用途 |
|---|---|
| `data/sources-reorg.js` + `data/reorg.js` | 2025–2026 年的機關改名與改組（偵察情報總局、國家情報局等） |
| `data/sources-crypto-2026.js` + `data/crypto-2026.js` | 2025–2026 年的加密貨幣竊案、洗錢服務與各家統計 |
| `data/sources-official-2026.js` + `data/official-2026.js` | 2023–2026 年的官方行動：起訴、沒收、制裁、警示，以及 IT 工作者相關公告 |
| `data/sources-vendor-2026.js` + `data/vendor-2026.js` | 2025–2026 年的資安廠商研究：惡意程式、行動與群集歸屬的分歧 |
| `data/sources-background.js` + `data/background.js` | 早期組織、戰略演變與人力估計的背景補充 |
| `data/sources-codenames.js` + `data/codenames.js` | 廠商代號對照：每個代號由哪一家廠商命名（`addCodenames`） |
| `data/sources-ops-history.js` + `data/ops-history.js` | 2009–2024 年尚未收錄的重大事件 |

這些檔只用 `addSources`、`addPatch`、`addFacts`、`addEntities`、`addCodenames`、`setKo`，不改別人的檔。

## 15. 沿用的單位（2026-12-09 新增）

各時代原則上只列該時代有來源的單位。部分機關在較早的時代有來源，之後未見撤銷或改編的報導，但較晚的時代沒有來源提及。這類機關以 `DPRK.addCarried` 登錄，集中寫在 `data/carried.js`（排在所有時代檔之後）。

```js
DPRK.addCarried('2016-2023', [
  { id: 'cabinet' },                                   // 上級預設沿用前一次出現時的上級
  { id: 'unit-204', from: 'enemy-collapse-bureau' }    // 也可指定上級
], { note: { zh: '…', en: '…' } });                   // 整批共用的說明，個別項目可用 note 覆寫
DPRK.addCarried('2025', [{ id: 'cabinet', extra: true }], { note: { zh: '…', en: '…' } });   // "2025" 時代須標 extra
```

- `DPRK.config.carried` 為 `true`（預設）時，`finalize()` 將每個項目加入該時代：節點帶 `carried: true`、`confidence: 'inferred'`，來源取自最近一個列有該單位的較早時代，另加一條 `inferred` 的上級邊。設為 `false` 時這些節點與邊完全不出現。介面目前不提供切換。
- 該時代若已有這個單位的節點（有自己的來源），項目自動略過。
- 只收錄有來源顯示後來仍存在、或查無撤銷與改編報導的機關。已撤銷、合併或改名為其他節點的單位不得沿用。
- 沿用的節點不寫入時代檔，時代檔仍只放有該時代來源的單位。
- 錯誤（實體不存在、較早時代沒有這個單位、上級不在該時代）經 `DPRK.problems` 回報，驗證器列為 E14。

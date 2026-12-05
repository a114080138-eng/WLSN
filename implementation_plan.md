# WLSN 精品品牌形象網站｜實作計畫（implementation_plan）

> 文件階段：Phase 1 — Planning／規劃工件  
> 需求依據：`PRD.md`  
> 品牌：WLSN  
> 專案代號：wlsn-luxury  
> 版本：1.0  
> 本文件只規劃實作方式，不代表已建立網站程式碼。

---

## 1. 專案目錄結構（Project Structure）

正式實作階段預計採用以下精簡結構：

```text
wlsn-luxury/
├── PRD.md
├── implementation_plan.md
├── index.html
├── team.html
├── services.html
├── contact.html
├── style.css
├── script.js
└── img/
    ├── wlsn-hero.webp
    ├── wlsn-brand-detail.webp
    ├── selection-accessories.webp
    ├── selection-lifestyle.webp
    ├── selection-signature.webp
    ├── brand-material-detail.webp
    └── contact-editorial.webp
```

### 1.1 結構限制

- 四個 HTML 頁面各自獨立，不使用單頁應用程式路由。
- 全站只共用一份 `style.css`。
- 全站只共用一份原生 `script.js`。
- 所有圖片集中放在 `img/`。
- `PRD.md` 與 `implementation_plan.md` 留在專案根目錄，作為企劃文件。
- 不建立 `package.json`、`node_modules/`、`src/`、`dist/` 或框架專用目錄。
- 不使用任何需要 npm 安裝或編譯的工具鏈。

---

## 2. 全站視覺系統與 RWD 規劃（Design System & Responsive Layout）

### 2.1 CSS `:root` 變數

`style.css` 實作時應集中定義下列變數，避免不同頁面自行設定不一致的顏色：

```css
:root {
  --color-bg: #F7F6F2;
  --color-primary: #242321;
  --color-surface: #E9E6DF;
  --color-accent: #B7A27A;
  --color-text: #5B5852;
  --color-border: #D8D4CC;
  --color-white: #FFFFFF;

  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-body: "Noto Sans TC", Arial, sans-serif;

  --container-width: 1200px;
  --page-gutter: 6vw;
  --section-space: 104px;
  --card-gap: 28px;

  --transition-fast: 180ms ease;
  --transition-normal: 280ms ease;
}
```

以上變數必須與 PRD 第 3 節色彩與字體設定一致。實際 CSS 可依排版需要增加尺寸變數，但不得擅自更換品牌色票。

### 2.2 字體載入

- 英文展示標題使用 Cormorant Garamond。
- 繁體中文與一般介面文字使用 Noto Sans TC。
- 透過外部字體服務載入時，須保留 Georgia、serif、Arial、sans-serif 備援。
- 不可因外部字體無法載入而造成文字消失或版面崩壞。

### 2.3 RWD 斷點與版面行為

| 裝置 | 寬度規劃 | 導覽列 | 主要版面 |
|---|---:|---|---|
| 手機 | ≤ 767px | 漢堡選單 | 單欄、卡片直向排列、縮小區塊間距 |
| 平板 | 768–1023px | 可依空間採精簡導覽 | 兩欄卡片、主視覺調整高度 |
| 桌面 | ≥ 1024px | 完整水平導覽 | 大留白、兩至三欄卡片、寬幅主視覺 |

### 2.4 共用元件規範

- Header：品牌文字標誌、導覽連結、手機選單按鈕。
- Main：每頁只設置一個主要內容區域。
- Section：各頁依 PRD 定義的順序排列。
- CTA：統一主要與次要按鈕樣式。
- Card：統一圖片比例、標題、描述與間距。
- Footer：品牌名稱、頁面導覽、已確認的聯絡資訊。
- Focus：鍵盤操作時必須清楚顯示焦點。
- Active：目前頁面導覽項目使用底線或細緻點綴色，並加上 `aria-current="page"`。

---

## 3. 四個頁面的區塊拆解（Page-by-Page Implementation）

### 3.1 `index.html` — 首頁

區塊順序：

1. `header.site-header`
   - WLSN 文字 Logo。
   - 首頁、品牌故事、精品選品、聯絡我們。
   - 手機版選單按鈕。
2. `main`
   - `section.hero`：主視覺影像、英文標題、中文副標、兩個 CTA。
   - `section.brand-intro`：品牌摘要。
   - `section.featured-selection`：三張精選選品卡片。
   - `section.brand-values`：三項品牌價值。
   - `section.closing-cta`：品牌探索或聯絡引導。
3. `footer.site-footer`

互動與連結：
- 「探索 WLSN」→ `team.html`
- 「瀏覽選品」→ `services.html`
- 選品區 CTA → `services.html`
- Footer 導覽連至四個相對路徑頁面。

### 3.2 `team.html` — 品牌故事

區塊順序：

1. 共用 `header.site-header`，品牌故事設為 active。
2. `main`
   - `section.page-hero`：頁面標題與導言。
   - `section.brand-philosophy`：品牌理念。
   - `section.curation-principles`：選品原則卡片。
   - `section.visual-identity`：品牌字樣、色彩及材質細節影像。
   - `section.closing-cta`：前往精品選品或聯絡頁。
3. 共用 `footer.site-footer`。

內容注意：
- 不建立虛構員工名單、創辦人經歷或專業頭銜。
- 正式品牌故事需由品牌方提供或確認。

### 3.3 `services.html` — 精品選品

區塊順序：

1. 共用 `header.site-header`，精品選品設為 active。
2. `main`
   - `section.page-hero`：選品頁標題。
   - `section.category-overview`：商品分類卡片。
   - `section.featured-products`：商品展示卡片。
   - `section.service-information`：經品牌方確認的服務說明。
   - `section.faq`：常見問題。
   - `section.closing-cta`：聯絡詢問 CTA。
3. 共用 `footer.site-footer`。

內容注意：
- 分類與商品先以待確認資料管理。
- 不顯示假價格、假庫存、假品牌來源或未經確認的政策。
- FAQ 不得自行制定退換貨、付款或配送條款。

### 3.4 `contact.html` — 聯絡我們

區塊順序：

1. 共用 `header.site-header`，聯絡我們設為 active。
2. `main`
   - `section.page-hero`：聯絡標題與說明。
   - `section.contact-information`：已確認的聯絡方式。
   - `section.inquiry-form`：姓名、Email、詢問主題、訊息及同意欄位。
   - `section.social-links`：僅顯示已確認的社群連結。
3. 共用 `footer.site-footer`。

表單行為：
- 使用 HTML 原生 `required`、`type="email"` 等欄位驗證。
- `script.js` 可補充前端驗證與錯誤提示。
- 若沒有後端或第三方表單服務，送出按鈕不得顯示「已成功寄出」；應提示目前為展示表單，尚未連接正式收件系統。

---

## 4. 共用導覽列與 JavaScript 規劃（Navigation & Script）

### 4.1 跨頁連結

所有頁面均使用一致的相對路徑：

| 導覽名稱 | 連結 |
|---|---|
| 首頁 | `index.html` |
| 品牌故事 | `team.html` |
| 精品選品 | `services.html` |
| 聯絡我們 | `contact.html` |

不得使用 `/team.html` 這類站根絕對路徑，以免部署於 GitHub Pages 專案子路徑時連結失效。

### 4.2 Active 狀態

- 每頁目前所在的導覽項目加上 `aria-current="page"`。
- CSS 以底線、字重或少量香檳金呈現目前頁面。
- 不單靠顏色區分，仍須保留文字與語意資訊。

### 4.3 `script.js` 工作範圍

1. 手機版漢堡選單開合。
2. 更新選單按鈕的 `aria-expanded`。
3. 點擊導覽連結後關閉手機選單。
4. 按下 Escape 時關閉選單。
5. 聯絡表單前端欄位檢查與狀態提示。
6. 所有 DOM 操作須先確認對應元素存在，避免某頁沒有表單或選單元素時發生錯誤。
7. 不加入第三方框架或大型動畫函式庫。

HTML 端以 `defer` 載入共用腳本，確保 DOM 可被安全存取。

---

## 5. 圖片素材清單（Image Asset Plan）

| 檔名 | 用途與畫面描述 | 建議比例 | 備註 |
|---|---|---:|---|
| `wlsn-hero.webp` | 首頁主視覺：低調精品氛圍、材質細節、柔和自然光與簡潔構圖 | 16:9 | 不放未授權商標 |
| `wlsn-brand-detail.webp` | 品牌故事頁：包裝、材質或品牌視覺細節 | 3:2 | 待正式品牌素材確認 |
| `selection-accessories.webp` | 配件類別示意圖 | 4:5 | 分類需品牌方確認 |
| `selection-lifestyle.webp` | 生活選物類別示意圖 | 4:5 | 分類需品牌方確認 |
| `selection-signature.webp` | 精選單品類別示意圖 | 4:5 | 不得冒充實際商品 |
| `brand-material-detail.webp` | 材質、縫線、金屬細節或包裝細節特寫 | 1:1 | 需符合品牌實際商品 |
| `contact-editorial.webp` | 聯絡頁輔助形象圖：簡潔桌面或品牌包裝情境 | 3:2 | 避免出現虛構地址 |

### 5.1 圖片品質與使用規範

- 優先使用品牌方提供且可合法使用的原始圖片。
- 建議使用 WebP，並保留適當解析度。
- 使用 `alt` 描述圖片內容；純裝飾圖片可使用空 alt。
- 設定圖片寬高或 `aspect-ratio`，降低版面位移。
- 圖片裁切以商品主體完整、材質清晰為原則。
- 若使用 AI 生成示意圖，須視為概念素材，不得宣稱為實際商品照片。

---

## 6. 未決事項與需確認內容（Open Questions）

以下項目不應由實作者自行杜撰，應在正式內容上線前確認：

1. WLSN 是否有正式英文全名或字母含義？
2. WLSN 的正式品牌故事與核心理念為何？
3. 品牌實際販售哪些商品分類與商品？
4. 是否有正式 Logo 圖檔、字體或品牌識別規範？
5. 商品是否要顯示價格、規格、材質與庫存？
6. 是否提供商品諮詢、送禮包裝、配送或其他服務？
7. 正式聯絡 Email、電話、地址、營業時間與社群帳號為何？
8. 是否有正式退換貨、付款、配送、保固及個資政策？
9. 聯絡表單要連接哪一種收件方式？若無後端，是否僅作為展示介面？
10. 是否有品牌方提供且可合法使用的商品及情境照片？

### 6.1 未決事項處理原則

- 未確認資料以「待品牌方提供」標記。
- 不得自行生成真實聯絡資訊、價格、庫存、認證或政策。
- 若正式內容尚未提供，先以中性且明確標示為示意的文案完成版面規劃。
- 任何影響 PRD 定位、四頁分工、色票或技術護欄的變更，都必須同步更新 PRD 與本計畫書。

---

## 7. 實作順序與驗收清單（Implementation Sequence & QA）

### 7.1 建議實作順序

1. 建立共用 `style.css` 設計變數、重置樣式、字體與容器。
2. 建立共用 Header、Navbar、Footer 樣式與結構。
3. 建立四個 HTML 頁面骨架，確認相對路徑與 active 狀態。
4. 建立首頁主視覺、品牌摘要與精選選品區塊。
5. 建立品牌故事頁內容區塊。
6. 建立精品選品頁分類、商品卡片與 FAQ 區塊。
7. 建立聯絡頁資訊與前端表單介面。
8. 建立 `script.js` 手機選單與表單前端驗證。
9. 放入經確認的圖片素材，補齊 alt 文字。
10. 逐頁檢查桌面、平板與手機版。
11. 以一般瀏覽器測試，並確認可部署至 GitHub Pages。

### 7.2 驗收清單

- [ ] 根目錄僅有四個 HTML、單一 `style.css`、單一 `script.js`、`img/` 與企劃文件。
- [ ] 沒有 `package.json`、`node_modules` 或前端框架。
- [ ] 四個頁面都正確引用共用 CSS 與 JS。
- [ ] 四個頁面導覽列連結均可正常跳轉。
- [ ] 每頁 active 狀態正確。
- [ ] 手機版漢堡選單可開啟、關閉，且鍵盤操作正常。
- [ ] RWD 在手機、平板、桌面均無水平溢位。
- [ ] 圖片路徑正確、比例一致、alt 文字適當。
- [ ] 聯絡表單不會在未串接後端時假稱寄送成功。
- [ ] 沒有虛構品牌資料、商品價格、庫存、政策或聯絡資訊。
- [ ] 色票與字體符合 PRD。
- [ ] 可在一般瀏覽器與 GitHub Pages 靜態環境運作。

---

## 8. Phase 1 範圍界線

本階段交付物為：

- `PRD.md`
- `implementation_plan.md`

本階段不建立 HTML、CSS、JavaScript 網站程式碼，也不執行 Proceed 開始網站實作。下一階段才依照兩份文件進行網站開發。

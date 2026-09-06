# 設計說明

## 觀測基線（2026-09-06）

以 `npm run check`、`npm run build`，以及 Chromium 對 `dist/` 的實機渲染（320×800、390×844、768×1024、1024×768、1440×900，路由 `/`、`/services`、`/about`、`/apply`、`/privacy`、`/404.html`）取得。第 15、17 兩項另以 Cloudflare Pages 預覽部署的實際 HTTP 回應覆核。

### 通過的部分（不需修改，列出以免後續改動誤傷）

- `astro check`：0 errors／0 warnings／0 hints。`astro build` 產出 7 頁，無警告。
- 所有路由在五個尺寸都沒有水平捲動，也沒有超出視窗寬度的元素。
- 每頁剛好一個 `h1`，沒有跳級的標題階層，沒有重複 id。
- 鍵盤操作可用：焦點順序為跳過連結 → 品牌連結 → 選單按鈕 → 內容；行動選單可用 Enter 開啟、Tab 進入三個項目、Escape 關閉並把焦點還給按鈕；所有受測焦點目標都有 3px 實線外框。
- `prefers-reduced-motion: reduce` 下 `scroll-behavior` 正確變為 `auto`。
- 沒有 JavaScript 執行期錯誤。
- `public/og-default.png` 實際是 1200×630 PNG，與 spec 一致。
- 預覽部署覆核：`public/_headers` 的四個標頭確實被送出；不存在的路徑正確回 404；`/contact` 確實回 301 到 `/apply`。

### 失敗或漂移的部分

| # | 觀測 | 量測值 | 相關 spec |
|---|---|---|---|
| 1 | 焦點指示器在深藍區塊 | `#315eff` 對 `#102a43` = 2.91:1（門檻 3:1） | brand-interface / Interaction states |
| 2 | 行動導覽「申請合作」在 `/apply` 的 current 態 | `#2045cf` 對 `#f26633` = 2.39:1（門檻 4.5:1） | brand-interface / Interaction states |
| 3 | `aria-label` 掛在無 role 的 `div` | 首頁「常見的兩種卡點」、服務頁「快速前往服務」 | brand-interface / Interaction states |
| 4 | 可重用元件硬寫 id | `CtaBand` 的 `id="cta-band-title"` | brand-interface / Shared patterns |
| 5 | 中文 `.kicker` 重複用於一般內容分類 | 5 個頁面共 14 個 | brand-interface / Typography |
| 6 | 顯示字體對 CJK 無效 | `Avenir Next Condensed`、`Arial Narrow` 無 CJK 字符；`font-stretch` 對非變數 CJK 字體無效；`Inter` 從未載入 | brand-interface / Typography |
| 7 | 共用行為被複製 | `.scroll-anchor` 在 `index.astro` 與 `services.astro` 各定義一次 | brand-interface / Shared patterns |
| 8 | 元件產生無對應樣式的 class | `ServiceCard` 會產生 `service-card-cobalt`，CSS 只有 `service-card-tangerine` | brand-interface / Shared patterns |
| 9 | 兩套 token 系統 | `tailwind.config.mjs` 的 accent 色階、fontFamily、`darkMode: 'class'` 全部未使用；全站只用到一個 `flex-1` | brand-interface / Shared patterns |
| 10 | Tailwind preflight 成本 | 共用 CSS 19,640 bytes 中有 5,885 bytes 是 preflight 與變數重置 | brand-interface / Shared patterns |
| 11 | 渲染驗收不可攜 | `scripts/qa-keyboard.mjs` 硬編碼 Windows Edge 路徑，未接入 `npm run verify`，倉庫無 CI | brand-interface / Visual completion |
| 12 | 驗收產物入版控 | `.qa-screenshots/` 20 個 PNG，13MB | brand-interface / Visual completion |
| 13 | 表單 URL 三處硬編碼 | `src/site.config.ts`、`.env.example`、`scripts/qa-keyboard.mjs` | website（新增） |
| 14 | 回應標頭無基線宣告 | `public/_headers` 無 CSP、無 HSTS；Nav script 被 inline 為 575 bytes 的 `<script type="module">` | website（新增） |
| 15 | `/contact` 兩套轉址 | `public/_redirects` 的 301 與 `src/pages/contact.astro` 產生的 meta-refresh 頁同時存在 | website / 網站提供聯絡方式 |
| 16 | 主導覽「首頁」判準模糊 | spec 寫「主導覽包含首頁…」，實作只有品牌連結 | website / 網站有共用版型 |

第 15 項的事實依據：Cloudflare 官方文件（Pages 與 Workers static assets 的 Redirects 頁）明載「Redirects are always followed, regardless of whether or not an asset matches the incoming request」，因此線上實際生效的是 `_redirects` 的 301，Astro 產生的 `/contact/index.html` 是死重，只有在不解析 `_redirects` 的主機才會被看到——而那個情況下回應是 200 而非 301，與 spec 要求不符。預覽部署實測 `/contact` 回 301 到 `/apply`，與文件一致。

第 17 項的成因：`astro.config.mjs` 設定 `trailingSlash: 'never'`，但 Astro 的建置格式維持預設的 directory，輸出 `services/index.html`；Cloudflare Pages 對這種目錄式資產會把不帶斜線的請求 308 轉到帶斜線版本。結果是每一條內部連結、sitemap 的每一筆與 canonical 指向的位址都多一次跳轉，而且宣告的 canonical 與最終回 200 的 URL 不同形狀。

## 與研究凍結的關係

`plan-commercial-site-research-program` 已把網站改版實作列為 BREAKING 暫停，並要求研究完成後才另開實作變更。本變更的取捨是：**只收錄無論研究選出哪個視覺方向都仍然成立的項目**。

- 收錄：對比門檻、可及名稱承載方式、元件 id 契約、token 單一來源、驗收可攜性、設定單一正本、轉址正本、標頭基線。
- 不收錄：版面、資訊架構、色票方向、字體選型的最終答案、文案、頁面數量與順序。第 5、6 兩項在本變更只把**門檻寫成可驗證**，實際選哪一套字體與標籤系統留給研究的 `13-art-direction` 與 `14-ui-system` 決定。

## 需要 owner 決策的點

1. **修 token 的方式**：（a）移除 Tailwind、把 `flex-1` 改回 CSS；（b）保留 Tailwind 並把 CSS 變數搬進 tailwind theme，成為單一來源。（a）較小、較快，(b) 較適合之後大改版。建議先做 (a)，因為研究尚未決定是否需要 utility-first。
2. **`/contact` 正本**：（a）刪除 `src/pages/contact.astro`，只留 `_redirects`；（b）保留兩者並在文件說明非 Cloudflare 環境的行為。建議 (a)。
3. **CSP 策略**：要不要現在就上 CSP。上 CSP 需先決定 inline script 用 hash 還是改為外部檔案。若研究階段不想動建置設定，可只在本變更「宣告基線與缺席理由」，把實際導入延到實作變更。
4. **驗收技術選型**：渲染驗收要用 Playwright（需新增 devDependency 與瀏覽器取得步驟），還是沿用現有的 CDP 直連寫法但改為跨平台探測瀏覽器。前者可維護性高，後者不增加相依。
5. **URL 形狀**：（a）把建置格式改為 file，讓不帶斜線的 URL 直接回 200，與現有 `trailingSlash: 'never'`、canonical 與 sitemap 一致；（b）改成全站帶斜線，canonical、sitemap 與內部連結一起改。建議 (a)，因為 canonical、`og:url` 與 sitemap 目前都已經是不帶斜線的形狀，改建置格式的變動面最小。

## 不做什麼

- 不修改任何 `src/` 檔案、部署設定或正式網站內容；本變更只產出 Spectra 文件。
- 不預先決定改版後的視覺方向，也不重寫既有的 commercial-journey 規格。

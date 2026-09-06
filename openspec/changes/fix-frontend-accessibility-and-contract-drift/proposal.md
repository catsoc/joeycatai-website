## Why

現行前端在 `npm run verify`（型別檢查 + 建置）下完全通過，但用實機渲染（Chromium，320／390／768／1024／1440 CSS px，六條路由）檢查後，仍有三類問題同時存在：

1. **可觀察的無障礙缺陷**：焦點指示器 `--focus: #315eff` 對深藍區塊只有 2.91:1，低於 WCAG 2.2 SC 1.4.11 的 3:1；而深藍區塊正好包含 `/apply` 的 Google Form 主按鈕、每頁的 CTA band、`/about` 故事區與整個頁尾。行動版導覽的「申請合作」在 `/apply` 呈現 `#2045cf` 對 `#f26633`＝2.39:1，低於 4.5:1。這兩項直接推翻 brand-interface 的 **Interaction states remain perceivable**，但現有驗收完全看不到。
2. **規格與實作漂移**：brand-interface 要求「裝飾性等幅標籤不得重複用於一般內容分類」，實作卻在五個頁面用了 14 個中文 `.kicker`；要求 display／body／utility 三個字體角色可辨，但 `Avenir Next Condensed`、`Arial Narrow`、等幅字族都不含 CJK 字符，`font-stretch: condensed` 對非變數 CJK 字體無效，且 `Inter` 從未被載入，因此中文標題與內文在幾乎所有裝置上是同一個字體。website spec 寫「主導覽包含首頁、服務、關於與申請」，實作只有品牌連結代表首頁。
3. **驗收與設定基礎設施缺口**：brand-interface 要求「不得只憑建置輸出驗收，必須做渲染審查與四個視窗尺寸截圖」，但唯一的驗收腳本硬編碼 Windows Edge 路徑、沒有接進 `npm run verify`、沒有 CI，13MB 截圖被 commit 進版控；表單 URL 在三個檔案各存一份；對外宣告的 canonical、`og:url` 與 sitemap 都用不帶斜線的路徑，但實際部署對每一個內頁都回 308 轉到帶斜線版本，宣告與送出的形狀不一致；Tailwind 只為了一個 `flex-1` 就讓共用 CSS 多背 5,885／19,640 bytes 的 preflight，且 `tailwind.config.mjs` 的 accent 色階、fontFamily 與 `darkMode: 'class'` 全部未使用，與 CSS 變數形成兩套並行的 token 來源。

`plan-commercial-site-research-program` 已凍結網站改版實作。本變更刻意只處理「無論研究最後選出哪個視覺方向都仍然成立」的缺陷、契約與驗收基礎設施，不決定版面、IA、色彩方向或文案，因此不與研究結論衝突；本變更僅提案，未經 owner 核准不得進入 apply。

## What Changes

- 為焦點指示器與狀態色彩加上可量測的對比門檻：焦點指示器對其**相鄰背景**（含深色區塊）≥ 3:1，互動狀態的前景／背景組合在所有主題區塊 ≥ 4.5:1（大字級 3:1）。
- 要求群組化的導覽與內容區塊必須用原生地標元素或明確 role 承載可及名稱，不得把 `aria-label` 掛在沒有 role 的 `div` 上（目前首頁「常見的兩種卡點」與服務頁「快速前往服務」都會被輔助科技忽略）。
- 要求可重用元件不得產生固定 id（`CtaBand` 目前硬寫 `id="cta-band-title"`，同頁重複使用即產生重複 id）。
- 把字體角色門檻改成在繁體中文下可驗證：每個角色必須由**實際具備 CJK 字符覆蓋**的字體達成，不得只靠未載入的字族或對 CJK 無效的 `font-stretch` 製造差異；等幅裝飾標籤的使用次數與適用類別要可計數。
- 把共用 pattern 契約收緊：單一設計 token 來源，不得同時存在第二套未使用的 token 系統；元件產生的 class 必須有對應樣式（目前 `service-card-cobalt` 無對應規則）；共用行為（例如錨點的 `scroll-margin-top`）不得在多個頁面各自複製。
- 新增可攜、跨平台、接進 `npm run verify` 的渲染驗收要求：四個視窗尺寸的溢出、對比、焦點可見性、鍵盤操作與截圖產出，且截圖產物不得進版控。
- 釐清 `/contact` 轉址正本：Cloudflare 文件明載「Redirects are always followed, regardless of whether or not an asset matches the incoming request」，因此實際生效的是 `public/_redirects` 的 301，`src/pages/contact.astro` 產生的 meta-refresh 頁是死重；spec 要指定唯一正本與非 Cloudflare 環境的行為。
- 釐清「主導覽包含首頁」的判準：品牌連結是否算首頁入口，要在 spec 寫成可驗收的敘述，而不是留給實作解讀。
- 新增站台設定單一正本要求：表單 URL 與服務模型只能有一個來源，驗收腳本必須從同一來源讀取，不得各自硬編碼。
- 新增靜態回應標頭基線要求：明確列出必須輸出的安全標頭，以及 inline script 與內容安全政策的相容策略。
- 新增公開 URL 形狀要求：每條上線路由只有一種送出形狀，canonical、sitemap 與內部連結都用該形狀，不經過中間跳轉。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `brand-interface`: 互動狀態的對比門檻、可及名稱承載方式、字體角色在繁體中文下的可驗證條件、共用 pattern 與 token 單一來源、可執行的渲染驗收。
- `website`: 共用版型的主導覽判準、`/contact` 轉址正本、可建置驗收擴充為含渲染驗收、站台設定單一正本、靜態回應標頭基線、公開 URL 形狀一致。

## Impact

- Affected specs: `openspec/specs/brand-interface/spec.md`、`openspec/specs/website/spec.md`
- Affected application code（apply 階段才動，本提案不修改）: `src/styles/global.css`、`src/components/Nav.astro`、`src/components/CtaBand.astro`、`src/components/ServiceCard.astro`、`src/pages/index.astro`、`src/pages/services.astro`、`src/site.config.ts`、`src/pages/contact.astro`
- Affected configuration: `astro.config.mjs`、`tailwind.config.mjs`、`package.json`、`public/_headers`、`public/_redirects`、`.env.example`
- Affected tooling: `scripts/qa-keyboard.mjs`、`.gitignore`、`.qa-screenshots/`
- Governance: `plan-commercial-site-research-program` 的實作凍結仍然有效；本變更只提案，範圍限縮在與視覺方向無關的缺陷與契約，需 owner 核准才可 apply。

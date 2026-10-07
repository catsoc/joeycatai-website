## Why

網站已輸出 canonical、OG、JSON-LD、robots 與 sitemap，但裸網域、正式安全標頭、真實 Core Web Vitals、搜尋可見性與部署回退尚未形成可驗證的上線閉環。內容正確不代表訪客、搜尋引擎與瀏覽器能穩定且安全地取得它。

2026-10-07 查核 Search Console 後，Google 已把 `/projects/joeycatai-website` 的有、無尾斜線版本列為兩個 404；同時正式 `www` 仍由舊 Cloudflare Pages deployment 提供，而本機新版資源區與 Worker 邊緣行為尚未接到正式流量。這次需同時修正已知入口與部署落差，不能只在本機新增 404 畫面。

同日正式切換查核確認 `joeycatai.com` 的 DNS zone 不在目前 Cloudflare 帳號，Workers Route 與 apex Custom Domain 因 API 10083／10082 無法建立；既有 `www` Pages custom domain 仍正常。因此正式發布改走現有 Pages 專案的可回退 deployment，不把不可成立的 Worker route 留在設定中。

## What Changes

- 讓 apex 與 `www` 使用單一 canonical origin，驗證 DNS、TLS、重新導向與 sitemap。
- 依實際第三方需求收斂 CSP、HSTS、Referrer-Policy、Permissions-Policy 與其他安全標頭。
- 以正式環境 75 百分位資料驗證 LCP、INP、CLS，並處理造成失敗的字型、圖片、CSS 或腳本。
- 驗證 Search Console、結構化資料、分享卡、索引狀態、部署與上一版回退。
- 為 Search Console 已列出的舊專案網址建立精確永久轉向，並讓 Worker、Pages fallback 與回歸測試維持同一份可驗證行為。
- 先驗證 Worker preview，再以既有 Cloudflare Pages 專案直接發布正式 `www`；保留前一個 Pages deployment 作回退，Worker 僅保留獨立預覽與邊緣行為測試。
- 移除目前帳號無法部署的 zone route／apex Custom Domain 設定，明確啟用 `workers.dev` 與 version preview，避免 trigger 部分失敗時默默關閉預覽入口。
- 修補 Astro／Wrangler 建置依賴的已知安全告警；移除未使用 utility／`@apply` 的 Tailwind 3 建置鏈，以明確 CSS reset 與 autoprefixer 保留既有視覺行為，並明列最低 Node 版本。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `website`: SEO、靜態建置與公開路由新增正式網域、效能、安全標頭、索引與回退的可觀察門檻。

## Impact

- Affected specs: `website`
- Affected code and systems: `package.json`, `package-lock.json`, `.node-version`, `astro.config.mjs`, `wrangler.jsonc`, `public/_headers`, `public/_redirects`, `src/worker.ts`, `src/layouts/BaseLayout.astro`, route/SEO tests、production smoke test、靜態資產、Cloudflare Pages Direct Upload、Cloudflare Worker preview、外部 DNS、Google Search Console

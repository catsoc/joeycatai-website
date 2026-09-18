## Why

目前網站的公開身份仍含本名，首頁雖有服務資訊，卻沒有形成一個完整、獨立顧問品牌的官方網站體驗，也沒有把訪客從「辨識問題」清楚帶到「選擇合作入口」；內容、SEO 與部署設定也分散在頁面與平台假設中。現在重做可以一次把品牌形象、品牌邊界、轉換路徑、可持續更新的內容基礎，以及 Cloudflare Worker 部署方式對齊。

## What Changes

- 移除公開頁面、設定與結構化資料中的本名與個人 `Person`／`founder` 聲明，改以文科橘貓品牌身份對外呈現。
- 以單一主要 CTA「申請合作」重排首頁、服務、關於、資源與申請頁；每頁各自承擔品牌主張、服務判斷、信念邊界、長期內容與最後轉換任務。
- 把視覺 token、共用區塊、行銷文案資料、文章內容、SEO metadata 與結構化資料分層，讓日後新增文章不必修改頁面骨架。
- 建立 Astro Content Layer 文章 collection、資源列表／內頁、RSS 與 `llms.txt`，草稿不進入公開頁面或 sitemap。
- 將正式部署從 Cloudflare Pages 轉為 Wrangler 管理的 Cloudflare Workers Static Assets，包含 www canonical redirect、404 行為與安全標頭。
- 加入可重跑的 typecheck、build、route／metadata、Worker 設定與桌機／手機視覺回歸。

## Non-Goals

- 不新增會員、資料庫、付款流程、後台 CMS 或自訂表單 API。
- 不製造客戶推薦、營收成果、案例數字或未經確認的市場驗證。
- 不把 `projects/yuanhong-tea` 子專案或既有未完成 change 混入本次官方站重構。

## Capabilities

### New Capabilities

- `visual-conversion-system`: 以品牌專屬視覺 token 與單一主要 CTA 組成可驗收的銷售漏斗頁面。
- `content-publishing-foundation`: 以 Astro content collection、文章 route、RSS 與 `llms.txt` 支援可持續更新的內容與 SEO。
- `cloudflare-worker-deployment`: 以 Wrangler／Workers Static Assets 提供 canonical redirect、404、標頭與部署驗證。

### Modified Capabilities

- `website`: 更新公開身份、首頁／資源路由、聯絡入口、SEO schema 與靜態建置的正式行為，並移除 V1 不承諾的案例／標籤路由。

## Impact

- 受影響程式：`src/site.config.ts`、`src/data/`、`src/content.config.ts`、`src/content/`、`src/lib/`、`src/components/`、`src/layouts/`、`src/pages/`、`src/styles/`。
- 受影響部署：新增 `wrangler.jsonc`、Worker entrypoint、Workers Static Assets 與正式 host redirect。
- 受影響驗證：`package.json` scripts、site regression tests、SEO／Worker config checks、README 部署說明。

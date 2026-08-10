## Why

目前網站雖提到一人公司，實際內容仍像網站製作與內容整理工作室，且保留空資源、打樣案例與一般聯絡入口，沒有承接已確認的旗艦服務與申請流程。網站需要改成一個可信、可申請、可驗證的輕量商業入口，同時修正 `www` 正式網址與現有 SEO 漂移。

## What Changes

- 將核心客群改為「一人公司，以及正準備把專業變成一人公司的人」。
- 以「從方向到工作系統」六週旗艦共建為主要服務，另保留決策校準與單一 AI 工作流建置兩個入口。
- 將公開導覽收斂為首頁、服務、關於、申請與隱私；以 Google Form 外連取代公開預約與自由洽詢。
- 將案例改為去識別化、可驗證的經驗摘要，移除空資源、Hello World 與網站代工式主張。
- 統一 `https://www.joeycatai.com` canonical、sitemap、robots、社群分享圖與結構化資料。
- 保留 Astro 靜態輸出與 Cloudflare Pages，不新增 Worker、GA4、後端 API、資料庫或會員系統。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `website`: 修改首頁、服務、關於、申請、隱私、導覽、公開內容、SEO 與靜態建置的公開行為。

## Impact

- Affected specs: `website`
- Affected code: `src/pages/`, `src/components/`, `src/layouts/`, `src/site.config.ts`, `astro.config.mjs`, `public/`
- External systems: Cloudflare Pages、Cloudflare Web Analytics、Google Search Console、Google Form、Dynadot DNS、Zoho Mail

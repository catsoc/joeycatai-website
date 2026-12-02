# 文科橘貓官方網站

這是一個可替換商業內容、但固定技術核心的官方網站基底。現有獨立顧問內容是第一個 content pack；網站使用 Astro 產生靜態資產，由 Cloudflare Pages 提供正式站，Worker 保留為獨立 preview。

正式網址固定為 `https://www.joeycatai.com`。

## 開發與驗證

使用 `.node-version` 指定的 Node 22.23.2（package engines 最低 22.19.0）。

```sh
npm install
npm run verify:stop
```

`verify:stop` 先執行 `verify:release` 的 Astro、SEO／redirect、Worker、56 組瀏覽器矩陣與 Wrangler dry-run，再執行 TypeScript、content pack、模組、Stop hook、回退紀錄與 Spectra spec 檢查。這是可離線重跑的 repo gate，不拿尚未部署的程式去探測舊正式站。Claude Code 的 project Stop hook 設定已解除忽略，下一次經明確授權的 commit 必須連同 adapter 一起納入；adapter 只在本 repo 根目錄以固定 npm CLI、無 shell 執行同一個 gate。其他代理與人工維護者直接執行此指令。

正式發布後另執行 `npm run verify:deployed`，一次驗證 Worker preview、Pages production 與目前 `dist/` 對 deployment record 的 SHA-256；本機 Stop 通過不能代替這個線上 gate。

Worker 設定與 bundle 驗證：

```sh
npm run check:worker
npm run deploy:worker:dry
npm run test:worker-preview
npm run verify:deployed
```

`wrangler deploy --dry-run` 只會讀取 `dist/` 並檢查 Worker preview bundle，不會建立 Pages production deployment。正式部署、DNS 與 Search Console 是三種不同狀態，必須分別驗證。

完整瀏覽器回歸會檢查桌機／手機、明暗模式、鍵盤、axe、無 JavaScript、blocked storage、內部連結、metadata、sitemap 與失效頁；畫面與結果存於 `output/playwright/`。

## 架構與更新方式

- `src/commercial/current.ts`：唯一 active content pack selector；換方向只改這個入口。
- `src/content-packs/`：品牌、方案、證據、FAQ、CTA 與頁面文案；選配模組預設關閉。
- `src/foundation/commercial-content.ts`：content pack、公開聲稱與模組 registry 的 fail-closed 契約。
- `src/foundation/ui-labels.ts`：不隨商業方向變動的導覽與可及性介面文字；公開頁面不得直接散落文案。
- `src/components/SectionIntro.astro`、`OfferCard.astro`：共用 section 與服務卡片。
- `src/content.config.ts`：資源文章的 schema 與 glob loader。
- `src/content/resources/*.md`：公開內容正本；新增文章只需新增 Markdown。
- `src/content/resources/drafts/*.md`：草稿可先進 Git，但 `draft: true` 不會產生公開路由、列表、RSS 或 `llms.txt` 項目。
- `src/pages/resources/`：列表、文章頁與 RSS，共用同一個 content collection。
- `src/lib/seo.ts`：文章 JSON-LD 建構器；文章由品牌 Organization 發佈，不建立個人 Person schema。
- `src/styles/brand.css`：品牌 token、版面節奏、conversion surface 與文章閱讀樣式。
- `wrangler.jsonc`：Cloudflare Pages production 設定；`wrangler.worker.jsonc` 與 `src/worker.ts`：獨立 Worker preview。
- `public/.assetsignore`：避免 Pages 遺留的 `_headers`／`_redirects` 被當成公開資產上傳；Worker 會接管這些責任。

日後上內容的最小 frontmatter：

```yaml
---
title: 文章標題
description: 搜尋結果與列表使用的短摘要。
pubDate: 2026-09-19
tags:
  - 決策
  - AI 工作流
type: method
draft: false
---
```

模板會自動提供 canonical、Open Graph、article metadata、JSON-LD Article、sitemap、RSS 與 `llms.txt`。不要在文章內手寫另一套頁面 head 或 schema。

## 公開路由

- `/`：品牌主張、問題辨識、服務入口與申請 CTA。
- `/services`：固定範圍、交付、六週路徑與 FAQ。
- `/resources`：公開內容列表。
- `/resources/:slug`：由 Markdown 產生的文章頁。
- `/resources/rss.xml`：公開資源 RSS。
- `/llms.txt`：供工具與 AI 讀取的網站索引。
- `/about`：品牌方法、原則與工作邊界。
- `/apply`：適配流程與外部 Google Form 入口。
- `/privacy`：隱私說明。
- `/contact`、`/contact.html`：由 Pages／Worker 單次永久導向 `/apply` 的 legacy routes；不產生 contact HTML。
- `/robots.txt`、`/sitemap-index.xml`：搜尋爬蟲入口。

## 申請表

Google Form URL 集中在 active content pack，也可以使用環境變數覆寫：

```text
PUBLIC_APPLICATION_FORM_URL=https://forms.gle/...
```

只接受 `https://forms.gle/` 或 `https://docs.google.com/forms/`。網址無效時，申請頁顯示「尚未開放」與 Email 備援，不輸出假連結。申請階段不收健康／醫療、諮商、家庭私密內容、身分證件、銀行帳戶、信用卡或密碼。

## SEO 與安全邊界

- `SITE.name` 是公開品牌身份；不再輸出本名、個人 author、founder 或 Person schema。
- 每頁只保留一個 canonical、description 與 JSON-LD graph；資源文章額外使用 Article schema。
- Worker 對正式網域統一到 HTTPS／www，對 `/contact` 保留 legacy redirect，對 `/_astro/*` 設長期 immutable cache。
- Worker 與 `public/_headers` 都設定不含 `unsafe-inline` 的 CSP、短期 HSTS、Referrer-Policy、Permissions-Policy、X-Content-Type-Options 與 frame 防護；主題與導覽腳本、Astro CSS 都是同源外部資產。
- `workers.dev` preview 與錯誤回應會加 `X-Robots-Tag: noindex, nofollow`，避免測試網址進索引。
- 沒有 GA4、廣告像素、自訂轉換資料庫或行銷 Cookie；分析與正式索引仍需到 Cloudflare／Google 帳號端另行確認。

完整邊界與換方向步驟見 [`docs/architecture/commercial-foundation.md`](docs/architecture/commercial-foundation.md)；正式發布與回退見 [`docs/operations/rollback.md`](docs/operations/rollback.md)。

## Cloudflare 發布

`wrangler.jsonc` 是 Pages production 設定，`wrangler.worker.jsonc` 是 Worker preview 設定。登入帳號後先建立 preview，不要直接覆蓋正式站：

```sh
npx wrangler whoami
npm run verify:stop
npm run evidence:dist
npm run deploy:worker
```

Worker 與 Pages preview 的路由、404、canonical 與安全標頭通過後，才把 `dist/` Direct Upload 到 `joeycatai-website` Pages production；發布前後都更新 deployment record：

```sh
npx wrangler pages deploy dist --project-name joeycatai-website --branch main
npm run verify:deployed
```

目前 `www` 的 Cloudflare Pages custom domain 是正式來源。失敗時依 `ops/deployments/production.json` 的 `previousVerifiedDeploymentId` 回退；不要先刪除 Pages custom domain 或 CNAME。apex zone 不在目前連線帳號時只記錄 blocked，不嘗試猜測 DNS。

## Git

commit／push 必須另有明確要求；元鴻茶網站位於同層的 `C:\joycatai-website20260222\yuanhong-tea`，任何版本控制操作都不得跨入該獨立專案或混入其他未相關的 Spectra change。

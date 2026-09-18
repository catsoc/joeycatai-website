# 文科橘貓官方網站

這是一個完整獨立顧問品牌的官方網站：首頁負責說清楚問題與合作入口，服務頁負責固定範圍與邊界，資源區負責持續累積可搜尋的公開內容。網站使用 Astro 產生靜態資產，再由 Cloudflare Worker 統一處理 canonical redirect、legacy route、安全標頭與資產回應。

正式網址固定為 `https://www.joeycatai.com`。

## 開發與驗證

使用 `.node-version` 指定的 Node 22.23.2（package engines 最低 22.19.0）。

```sh
npm install
npm run verify
npm run test:site
```

Worker 設定與 bundle 驗證：

```sh
npm run check:worker
npm run deploy:worker:dry
```

`wrangler deploy --dry-run` 只會讀取 `dist/` 並檢查 bundle，不會建立正式 deployment。正式部署前仍需確認正式網域、DNS、Search Console 與表單設定；本次改版不代替使用者執行正式部署。

完整瀏覽器回歸會檢查桌機／手機、明暗模式、鍵盤、axe、無 JavaScript、blocked storage、內部連結、metadata、sitemap 與失效頁；畫面與結果存於 `output/playwright/`。

## 架構與更新方式

- `src/data/marketing.ts`：首頁、服務、品牌方法與申請流程的可重用文案資料。
- `src/components/SectionIntro.astro`、`OfferCard.astro`：共用 section 與服務卡片。
- `src/content.config.ts`：資源文章的 schema 與 glob loader。
- `src/content/resources/*.md`：公開內容正本；新增文章只需新增 Markdown。
- `src/content/resources/drafts/*.md`：草稿可先進 Git，但 `draft: true` 不會產生公開路由、列表、RSS 或 `llms.txt` 項目。
- `src/pages/resources/`：列表、文章頁與 RSS，共用同一個 content collection。
- `src/lib/seo.ts`：文章 JSON-LD 建構器；文章由品牌 Organization 發佈，不建立個人 Person schema。
- `src/styles/brand.css`：品牌 token、版面節奏、conversion surface 與文章閱讀樣式。
- `src/worker.ts` + `wrangler.jsonc`：Cloudflare Worker 入口與靜態資產設定。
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
- `/contact`：由 Worker 301/308 導向 `/apply` 的 legacy route。
- `/robots.txt`、`/sitemap-index.xml`：搜尋爬蟲入口。

## 申請表

Google Form URL 集中在 `src/site.config.ts`，也可以使用環境變數覆寫：

```text
PUBLIC_APPLICATION_FORM_URL=https://forms.gle/...
```

只接受 `https://forms.gle/` 或 `https://docs.google.com/forms/`。網址無效時，申請頁顯示「尚未開放」與 Email 備援，不輸出假連結。申請階段不收健康／醫療、諮商、家庭私密內容、身分證件、銀行帳戶、信用卡或密碼。

## SEO 與安全邊界

- `SITE.name` 是公開品牌身份；不再輸出本名、個人 author、founder 或 Person schema。
- 每頁只保留一個 canonical、description 與 JSON-LD graph；資源文章額外使用 Article schema。
- Worker 對正式網域統一到 HTTPS／www，對 `/contact` 保留 legacy redirect，對 `/_astro/*` 設長期 immutable cache。
- Worker 與 `public/_headers` 都設定 CSP、HSTS、Referrer-Policy、Permissions-Policy、X-Content-Type-Options 與 frame 防護。
- `workers.dev` preview 與錯誤回應會加 `X-Robots-Tag: noindex, nofollow`，避免測試網址進索引。
- 沒有 GA4、廣告像素、自訂轉換資料庫或行銷 Cookie；分析與正式索引仍需到 Cloudflare／Google 帳號端另行確認。

## Cloudflare Worker

Wrangler 設定使用 `wrangler.jsonc`，資產目錄為 `dist/`，binding 為 `ASSETS`，並使用靜態 SSG 的 custom 404。登入帳號後可執行：

```sh
npx wrangler whoami
npm run deploy:worker:dry
npm run deploy:worker
```

`npm run deploy:worker` 會建置後部署；除非明確要上線，請使用 dry-run。正式部署、DNS 切換與 Search Console 提交不在本次本機改版的授權範圍內。

## Git

這次改版完成後會建立一個 scoped commit；不會 push，也不會把 `projects/yuanhong-tea` 或其他未相關的 Spectra 變更混入。

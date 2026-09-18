## Context

這是一個以繁體中文為主的獨立顧問品牌官方網站。現有 Astro 靜態站的頁面內容、SEO、樣式與 Cloudflare Pages 假設分散在各檔案；公開設定仍含本名，首頁也沒有把品牌、服務判斷與申請入口組成一條明確路徑。網站需要同時做到品牌可信、服務邊界可讀、內容可以持續新增，以及可由 Wrangler 管理的 Cloudflare Worker 部署。

## Goals / Non-Goals

**Goals:**

- 以「文科橘貓」作為唯一公開身份，讓文案、footer、metadata 與 JSON-LD 不再暴露本名或虛構個人背書。
- 建立完整獨立顧問官方站：首頁建立認知與導流，服務頁支援購買判斷，關於頁說清楚方法與邊界，資源頁承接長期內容，申請頁完成轉換。
- 用單一主要 CTA「申請合作」與次要 CTA「先看服務範圍」組成可理解的漏斗，不用未驗證 testimonial、數字或保證換取信任。
- 以 Astro content collection、共用 SEO helper 與資料檔分離內容更新和頁面骨架。
- 以 Wrangler 管理 Cloudflare Workers Static Assets，並在 Worker 層處理 canonical redirect、404、preview noindex 與安全標頭。
- 以建置檢查、route／metadata assertions、Worker dry-run、本機 Worker probes 與 Playwright screenshots 做可重跑驗收。

**Non-Goals:**

- 不建立會員、付款、資料庫、客製後台、CMS、表單 API 或長期自動化行銷系統。
- 不新增未經來源確認的客戶案例、推薦、營收、轉換率或市場驗證。
- 不處理 `projects/yuanhong-tea` 子專案，也不把既有未完成 change 的工作混入本次 change。

## Decisions

### Decision: Brand-only identity and schema

所有公開身份欄位只從 `SITE.name` 產生。結構化資料保留 `WebSite` 與 `Organization`，不建立 `Person`、`founder`、`legalName` 或個人 author 欄位。文章 author 以品牌 Organization reference 表示；這與頁面可見文案一致，也避免用空泛的個人履歷製造權威感。

### Decision: Independent consultant information architecture and single CTA

正式導覽維持首頁、服務、資源、關於與申請合作。首頁的順序是品牌主張 → 來訪者卡點 → 最小服務入口 → 合作方式 → 可誠實證明的工作證據 → 適配邊界 → 申請 CTA。服務頁負責範圍與 FAQ，關於頁負責方法與內容方向，資源頁負責可索引文章，申請頁只負責適配與外部表單。視覺上用一個深色 hero／決策工作紙作為記憶點，其他區段以開放式規則線、紙張底色與橘色標記維持節奏，不重複堆卡片。

### Decision: Content collection and SEO module boundaries

文章放在 `src/content/resources/*.md`，frontmatter 由 `src/content.config.ts` 以 schema 驗證；頁面只透過 collection query 取得資料。`src/data/marketing.ts` 放不適合寫成文章的穩定品牌／服務文案，`src/lib/seo.ts` 集中 Article JSON-LD builder，`SEO.astro` 只負責輸出 metadata。資源 route 會自動生成 Article、`/resources/rss.xml` 與 `llms.txt` 入口；draft 不進列表、sitemap 或 syndication。

### Decision: Cloudflare Workers Static Assets with edge redirect

Astro 維持 `output: 'static'`，不引入不需要的 SSR adapter。`wrangler.jsonc` 以 `dist/` 作為 Workers Static Assets，`src/worker.ts` 透過 `env.ASSETS.fetch()` 保留串流，並在 request edge 處理 apex／HTTP canonical redirect、`/contact` legacy redirect、preview `X-Robots-Tag`、安全標頭與 fingerprinted asset cache。`assets.not_found_handling` 使用 `404-page`，`html_handling` 使用 `drop-trailing-slash`；Worker config 是部署 source of truth，`worker-configuration.d.ts` 由 `wrangler types --include-runtime=false` 產生。

### Decision: Browser-first visual and technical gate

完成不以 `astro check` 單獨判定。每個公開 route 必須在桌機與手機 screenshot 中保留 h1、主要 CTA、導覽與文字內容；Playwright 會檢查 overflow、單一 main／h1、canonical、description、JSON-LD、draft exclusion、鍵盤 menu／theme 行為與 no-JS fallback。Worker 另以 `npm run check:worker`、`wrangler deploy --dry-run` 與 handler-level probes 驗證。

## Implementation Contract

### Public behavior

- 公開站的品牌名稱為「文科橘貓」；頁面、footer、metadata、JSON-LD、RSS 與 `llms.txt` 不得輸出本名。
- `/`、`/services`、`/about`、`/resources`、`/resources/<slug>`、`/apply` 與 `/privacy` 是正式內容 route。
- `/contact` 與 `/contact/` 回傳永久重新導向到 `/apply`，並保留 query string；無效路徑回傳自訂 404 且 `noindex`。
- 所有正式頁面有一個 h1、一個 main、brand-only Organization schema、canonical、description、Open Graph 與 Twitter card；文章頁另有 Article schema。
- `/resources/rss.xml` 提供已發布文章，`/llms.txt` 提供品牌、服務與已發布文章索引；draft 文章不出現。

### Interface and data shape

- `src/site.config.ts` 暴露 `SITE`，包含 `name`, `url`, `description`, `navigation`, `socials`, `contact`, `application` 與 `services`，不得包含 `legalName` 或本名 author。
- 文章 frontmatter 必須包含 `title`, `description`, `pubDate`；`tags`, `type`, `draft` 有明確 default；可選 `updatedDate`。
- Worker environment 由 Wrangler 產生的 `Env` 型別描述，至少包含 `ASSETS` static asset binding；Worker 不保存 request-scoped module state。
- `wrangler.jsonc` 的 `assets.directory` 為 `./dist`、`assets.binding` 為 `ASSETS`、`not_found_handling` 為 `404-page`、`html_handling` 為 `drop-trailing-slash`，並啟用 observability。

### Failure modes

- 無效文章 frontmatter 讓 `astro check`／build 失敗，而不是靜默發布不完整內容。
- `draft: true` 文章不會被公開 route、RSS、`llms.txt` 或 sitemap 讀取。
- 無效 Google Form URL 顯示 Email 備援；Worker 無法找到資產時回傳 404，不把所有路徑錯誤地 fallback 到首頁。
- Cloudflare CLI 未登入時只允許完成 local check／dry-run；不假稱已部署。

### Acceptance criteria

- `npm run verify`、`npm run typecheck`、`npm run test:site`、`npm run test:worker` 通過。
- `npm run check:worker` 與 `npx wrangler deploy --dry-run` 通過，且 Worker handler probe 能驗證 canonical redirect、`/contact` redirect、安全標頭、cache policy 與 noindex preview behavior。
- `npm run test:seo`、`npm run test:worker` 與 Playwright screenshot／DOM 回歸在 1440×900、390×844、320 CSS px、淺色與深色模式無水平溢位，主要 CTA 在首屏可見且鍵盤流程可走完。
- `rg` 對 `src/`、`public/`、`README.md` 找不到本名；build HTML／JSON-LD／RSS／`llms.txt` 也找不到本名。

### Scope boundaries

本 change 只處理官方站的品牌、頁面、內容 publishing foundation、SEO、Worker deployment 與驗證；不處理 Cloudflare DNS／zone 實際設定、Search Console 操作、正式 deploy、外部表單內容、付款與 CRM。

## Risks / Trade-offs

- [Worker routing risk] Worker-first 會讓 `_headers` 不一定套用到 Worker 產生的 response → Worker 明確複製必要安全／cache headers，並用本機 probe 驗證。
- [Content drift risk] 文章 frontmatter 與頁面文案可能各自失去一致 → 文章 schema 強制欄位，品牌／服務穩定內容集中在 `src/data/marketing.ts`，build 失敗時不發布。
- [SEO migration risk] 從 Pages 轉 Worker 後 canonical／404 行為可能改變 → 保留單一 `www` origin、明確 redirect、`404-page` 與 build route assertions；正式 DNS rollout 不在本 change 內。
- [Visual density risk] 長頁面容易變成重複卡片 → 使用單一 hero signature、開放式 row／band 節奏，並以 desktop/mobile screenshot 做第二輪刪減。

## Migration Plan

1. 先完成 brand-only code、共用 data／SEO／content layer 與新 route，保留現有申請表 fallback。
2. 在本機用 Astro build、Wrangler check／dry-run 與 Worker probes 驗證；確認 sitemap、RSS、llms 與 metadata。
3. 以 preview／staging Worker 做人工 route smoke test，再由使用者決定是否正式部署與切換 DNS／route。
4. 回退時使用上一個已驗證的 Worker version；未經確認不執行 `wrangler deploy`、DNS 或 Search Console 變更。

## Open Questions

目前沒有會阻塞本次實作的未決問題；正式 Cloudflare domain route、DNS apex redirect 與 Search Console 設定在部署前另行確認。

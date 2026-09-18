## 1. Brand and official-site architecture

- [x] 1.1 完成 Decision: Brand-only identity and schema 與 Brand-only public identity：移除 `SITE.legalName`、個人 author／Person／founder 與 About／Privacy／Footer 的本名輸出，改由品牌 Organization 統一產生；以 `rg` 掃描 source、build HTML、JSON-LD、RSS、`llms.txt` 驗證零本名。
- [x] 1.2 完成 Decision: Independent consultant information architecture and single CTA 與 Primary conversion path：讓 Home、Services、About、Resources、Apply、Privacy 各自承擔品牌認知、服務判斷、方法邊界、長期內容、申請轉換與告知責任；以 route matrix、DOM h1/main assertion 與主要 CTA link assertion 驗證。
- [x] 1.3 完成 Decision: Browser-first visual and technical gate、Visual system and responsive accessible presentation 與 Evidence-bounded trust presentation：建立文科橘貓專屬 token、hero decision worksheet、開放式 section rhythm、共用 button／section primitives，並重排首頁、服務、關於、申請與 404；以 Playwright screenshot、1440×900／390×844／320 CSS px overflow、focus visibility 與 axe assertions 驗證。

## 2. Maintainable content and SEO

- [x] 2.1 完成 Decision: Content collection and SEO module boundaries 與 Maintainable content collections：建立 `src/content.config.ts`、`src/content/resources/` 與 frontmatter schema，讓新增 Markdown 文章不需修改 page route；以 valid article build 與 `npm run check` 驗證。
- [x] 2.2 完成 Draft visibility、Resource route 與 Interface and data shape：建立 `/resources` 與 `/resources/<slug>`，以同一 collection filter 排序已發布文章，draft 不進 route／列表／sitemap；以一篇 published fixture 與一篇 draft fixture 的 build output assertions 驗證。
- [x] 2.3 完成 SEO metadata and schema、Syndication endpoints 與 Public behavior：抽出 `src/lib/seo.ts`，由 published collection 產生 canonical／OG／Twitter／Article、`/resources/rss.xml` 與 `/llms.txt`；以 `npm run test:seo` 的 HTML／XML parser、canonical origin assertion 與 schema parse 驗證。

## 3. Cloudflare Worker deployment

- [x] 3.1 完成 Decision: Cloudflare Workers Static Assets with edge redirect 與 Worker-managed static deployment：建立 `wrangler.jsonc`、`src/worker.ts`、`worker-configuration.d.ts` 與 package scripts，設定 `dist` Workers Static Assets、`404-page`、`drop-trailing-slash`、observability 與 ASSETS binding；以 `npm run check:worker` 和 `npx wrangler deploy --dry-run` 驗證。
- [x] 3.2 完成 Canonical host redirect：Worker 將 apex／HTTP production request 以永久 redirect 導向 HTTPS `www`，將 `/contact` 導向 `/apply` 並保留 query；以 `tests/worker.test.mjs` 的 Worker handler probes 驗證 status、Location、path 與 query。
- [x] 3.3 完成 Security and cache headers、Not-found and preview indexing behavior 與 Failure modes：Worker 回應 CSP、HSTS、frame／referrer／permission headers，fingerprinted assets 使用 immutable cache，未知路徑由 `404-page` 回應，workers.dev 回應 noindex；以 `npm run test:worker` 與 built 404 content 驗證。

## 4. Regression, documentation, and delivery

- [x] 4.1 完成 website delta：同步更新「網站有共用版型」「首頁展示重點內容」「網站提供關於頁」「網站提供資源文章系統」「網站提供聯絡方式」「網站提供 SEO 與分享資訊」「網站提供 RSS 與 llms.txt」「網站可靜態建置」，移除不再承諾的案例／標籤路由；以 `spectra validate rebuild-official-site-worker-funnel` 與 `spectra analyze rebuild-official-site-worker-funnel --json` 驗證 Acceptance criteria 與 Scope boundaries 一致。
- [x] 4.2 完成 Decision: Browser-first visual and technical gate：重跑 desktop／mobile／dark-mode／no-JS／keyboard 流程，保存 `output/playwright/` screenshots 與結果，修正可見溢位、CTA 首屏不可見、console error、heading／metadata drift；以 `npm run verify:site` 與人工 screenshot review 驗證。
- [x] 4.3 完成部署文件與 scoped Git commit：README 說明 content 更新方式、Worker local／dry-run／deploy 邊界與回退方式；只 stage 本次官方站 change 與程式變更，通過 `git diff --cached --check` 後建立 local commit，不 push；以 `git status`、commit stat 與 commit id 驗證。

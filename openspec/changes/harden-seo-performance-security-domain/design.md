## Context

2026-09-12 重新查核：www 正式首頁回 200 且有有效 HTTPS；1.1.1.1 與 8.8.8.8 對裸網域查詢均只有 SOA，未回可連線的 A/AAAA；www 的 CNAME 為 `joeycatai-website.pages.dev`。不得把本機 `_headers` 視為已部署或把正常 www 推論為裸網域也正常。

網站是 Cloudflare Pages 上的靜態 Astro 站，已經有 canonical、OG、JSON-LD、robots、sitemap 與初版 `_headers`／`_redirects`。仍缺的是正式 apex／www 收斂、依實際回應驗證的安全標頭、75 百分位 Core Web Vitals、Search Console 狀態與可演練的部署回退。

2026-10-07 查核顯示：Search Console 的 404 原因共有兩個示例，分別是 `https://www.joeycatai.com/projects/joeycatai-website/` 與無尾斜線版本；正式 Pages deployment 仍是 `a14fca6`，而本機 `48530a1` 已有 `/resources`、自訂 404、Worker、SEO 與瀏覽器回歸但尚未成為正式流量。正式 Pages 對 `/services` 等目錄頁會先 308 到尾斜線版本，頁面 canonical 卻使用無尾斜線；Worker 的 `drop-trailing-slash` 可讓實際網址與既有 canonical 一致。

2026-10-07 正式執行 `wrangler triggers deploy` 時，Cloudflare API 回覆目前帳號不存在 `joeycatai.com` zone（10083），也無法從 apex Custom Domain 推定 zone（10082）；沒有正式 target 建立，`www` 仍由 Pages 回應。該指令同時因 `workers_dev`／`preview_urls` 未明列而關閉預覽入口，故設定必須先恢復為明確的 preview-only Worker，再由既有 Pages 專案承接正式發布。

同日 audit follow-up 已把同一份 `dist/` 先發布到 Pages preview `8363e4d1-9c3f-4260-851d-cfffebb03260`，再發布為 production `9ab47607-5f79-419b-b310-759413c9bee6`；Worker preview version 為 `78b6cf12-36b1-4db7-9672-3e0cb4cd9e2b`。部署紀錄保存 manifest SHA-256 `b08407056c9feeb680a1c4e451f6c50ca61e5204b119856314cec6595de86849`，並把上一個通過驗證的 Pages production `7378f8fb-1573-4f9e-b717-2cdd25cb95c4` 保留為 rollback target。

Search Console 已確認 `https://www.joeycatai.com/` property 的目前帳號為已驗證擁有者，`/sitemap-index.xml` 狀態成功，首頁 URL Inspection 顯示已編入索引且 HTTPS 有效。404 報表仍停留在 2026-10-04 檢索的兩個舊示例；公開網址已成為單次永久轉向，但啟動「驗證修正後的項目」仍須使用者明確確認。Core Web Vitals 報表則明確顯示 mobile 與 desktop 過去 90 天使用資料不足。

## Goals / Non-Goals

**Goals:**

- 讓 apex、www、TLS、redirect、canonical 與 sitemap 對同一正式 origin 一致。
- 讓已知舊網址只經一次永久轉向到最接近的新入口，且未來改路由時由測試阻止 Worker 與 Pages fallback 漂移。
- 讓正式回應具備最小、相容且可驗證的安全標頭。
- 以真實使用資料為主、實驗室資料為診斷，達成 Core Web Vitals good 門檻。
- 每次部署可驗證五路由並能回退到上一個正常版本。

**Non-Goals:**

- 不做投機式 AI SEO、`llms.txt`、買連結、內容農場或未證實 schema。
- 不新增資料庫、會員系統、GA4 或大型監控平台，也不為未知或無關網址建立一律回首頁的廣泛 wildcard redirect。
- 不搬移 nameserver、不新建 Cloudflare zone，也不刪除現有 Pages custom domain 或 CNAME；apex DNS 待取得實際 DNS 管理權限後另行完成。
- 不把沒有足夠流量的 field data 假裝成通過。

## Decisions

### 以安全修補更新建置依賴並保留樣式行為

2026-09-12 相容修補將 24 個套件告警降為 4 個，並將 Astro 更新至 7.3.2、sitemap 更新至 3.7.4。2026-10-07 新公告再次讓 audit 出現 high findings；非破壞性 `npm audit fix` 已更新 Astro、Wrangler 與可安全提升的傳遞依賴，但 Tailwind 3 仍帶入無已發佈修補版的 `braces`，Wrangler 的 Miniflare 則固定到受影響的 Sharp 0.35.4。

來源掃描確認主站沒有 Tailwind utility class 或 `@apply`，只使用 `@tailwind base` 的 reset。因此移除 Tailwind 3、刪除未使用的 config，改在 `global.css` 明列 box sizing、margin、媒體、表單與繼承規則；保留 autoprefixer。以 npm override 將 Sharp 統一到相容修補版 0.35.5。這比 `npm audit fix --force` 升級 Tailwind 4 更小且可驗證，不為了未使用的框架承擔整套遷移。

`compressHTML: true` 保留舊版空白處理，避免新版預設改變相鄰 inline 文字。此次不執行 parked modernization 提案的文案資料拆層；只承接安全與可維護性收斂，舊提案中的版本需求須以此版為準。

安全升級範圍：`package.json`、`package-lock.json`、`astro.config.mjs`、`src/styles/global.css`、移除未使用的 `tailwind.config.mjs`，以及 `.node-version`。驗收為 `npm run verify:release` 通過、audit 無未修補告警，並以修前後 screenshots 確認主要版面未漂移；不能將本機通過當成已完成正式部署。

unifont 0.7.5 帶入 Undici 8.10.2，其有效最低 Node 為 22.19.0；因此以隔離 Node 22.23.2 驗收，並在 `.node-version`、package engines 與 README 記錄此要求。原本電腦上的 Node 安裝維持原狀。正式建置以 22.23.2 為準。

### www 是唯一 canonical 且 apex 只做永久重新導向

所有 metadata、robots 與 sitemap 使用 `https://www.joeycatai.com`；apex 必須有 DNS/TLS 並 301/308 到同路徑 www。拒絕讓兩個 hostname 各自回 200，避免索引與量測分裂。

### 安全標頭依實際資源白名單收斂

本站公開頁沒有遠端 script、stylesheet、icon、preload、modulepreload 或 image subresource，分析、預約、付款等模組也維持關閉。因此 CSP 已由會預先放行 Cloudflare Insights、任意 HTTPS 圖片與外部表單的版本，收斂成 self／data 的必要集合；外部申請僅是使用者主動導覽，不需要放寬 `form-action`。政策先以失敗測試固定差異，再於 preview 與 production 強制啟用，搭配 HSTS、`nosniff`、Referrer-Policy、Permissions-Policy、frame 與 object 防護；正式瀏覽器 console 為零 error／warning。

### Field CWV 決定達標，lab data 負責定位

正式環境 28 天 75 百分位以 LCP≤2.5s、INP≤200ms、CLS≤0.1 為 good；流量不足時明確記為待資料，不以單次 Lighthouse 冒充 field 通過。實驗室測試固定手機與桌機條件，定位字型、圖片、CSS 或 JS 問題。

2026-10-07 Search Console 的 mobile／desktop 狀態均為過去 90 天資料不足，因此正式 field 結論是 `insufficient data`，不是通過或失敗。同日 PageSpeed Insights 13.5.0 的 production lab 結果為 mobile performance 99、LCP 1.0s、TBT 0ms、CLS 0；desktop performance 100、LCP 0.4s、TBT 0ms、CLS 0。沒有 field 或 lab 證據要求再加入 preload、第三方字型或額外 script，本輪不做投機最佳化。

### 部署驗收與回退同屬完成條件

每次發布記錄 commit、Cloudflare deployment 與五路由結果；新版本失敗時先回退上一個已驗證 deployment，再修正，不在壞站上繼續疊改。

### 以精確 legacy redirect 保留已知搜尋入口

只為已知舊站資訊架構建立意圖相近的永久轉向：`/contact` 到 `/apply`、`/projects` 到 `/about`、`/projects/joeycatai-website` 到 `/`、`/blog` 與 `/tags` 到 `/resources`、`/rss.xml` 到 `/resources/rss.xml`。Worker 先移除單一尾斜線再比對，因此有、無尾斜線走同一規則；Pages fallback 明列兩種路徑。拒絕用 `/projects/*` 等廣泛規則把未知網址全部送回首頁，避免 soft 404。

### 以 Pages Direct Upload 正式部署並保留 Worker preview

先在不掛正式 route 的 `workers.dev` version preview 驗證首頁、公開路由、404、redirect、canonical 與安全標頭。`wrangler.worker.jsonc` 明列 `workers_dev: true`、`preview_urls: true`，且不保留目前帳號無法成立的 zone route／Custom Domain，避免 trigger 部分失敗關閉預覽。

正式 `www` 由已綁定 custom domain 的 `joeycatai-website` Pages 專案 Direct Upload。發布前記錄現行 Pages deployment ID，發布後以正式網址 probes 與瀏覽器 smoke test 驗證；失敗時用 Pages rollback 回到前一個已驗證 deployment。Worker preview 與 Pages production 分工明確，不把 preview 通過誤報為正式上線。

## Implementation Contract

- **Behavior**: www 的首頁、服務、資源、文章、關於、申請、隱私、404、robots、sitemap、RSS、`llms.txt` 與分享圖均由 Pages production 透過有效 TLS 回應；canonical 與 schema 使用 www；已知舊網址只經一次永久轉向。apex 在外部 DNS 權限可用前維持未完成，不以 www 正常冒充完成。
- **Headers**: 正式 HTML 回應必須包含經資源盤點驗證的強制 CSP、HSTS、X-Content-Type-Options、Referrer-Policy、Permissions-Policy 與 frame 防護，且頁面 console 無 CSP 阻擋錯誤；未啟用模組的第三方 origin 不得預先列入白名單。
- **Performance**: 有足夠 field data 時三項 CWV 的 75 百分位皆為 good；已確認資料不足時記 `insufficient data`；權限、配額或請求失敗則記 `unverified` 及原因，不推論流量不足。另以固定 lab audit 保存診斷基線。
- **Acceptance**: www TLS／redirect probes、header scan、schema parser、Search Console URL inspection、`npm run verify:release`、Worker tests 與公開路由 smoke test 全部通過；記錄 Worker preview version、dist manifest SHA-256 與前後 Pages deployment ID，並保留可回復的上一個 Pages deployment。apex DNS 另以 `unverified`／`blocked: external DNS zone unavailable` 記錄，不得勾選對應任務。
- **Scope boundary**: 不改服務文案與表單契約；只有效能問題直接要求時才改資產或載入策略。

## Risks / Trade-offs

- HSTS 維持只針對目前 hostname 的短期 86400 秒，不含 `includeSubDomains` 或 preload；apex DNS/TLS 未解決前，不擴大不可逆範圍。
- CSP 為已驗收的強制政策；可執行的主題／導覽 script 與 Astro CSS 已改為同源外部資產，`script-src`／`style-src` 不含 `unsafe-inline`，也不預先放行 Cloudflare Analytics 或其他第三方來源。內嵌 JSON-LD 是非執行 metadata，仍對 `<` 轉義，且 production console 無 CSP 錯誤。
- 相依套件先執行不跨主版本的 `npm audit fix`，保留實際 audit 結果與適用性判讀。未輸入不可信圖片的靜態站，不可因套件公告直接宣稱正式站存在可利用的圖片 RCE。

- [HSTS 或 CSP 設太早造成封鎖] → preview／report-only 驗證後才正式阻擋，保留回退。
- [低流量沒有 CrUX／field data] → 誠實標記資料不足，不用 lab 分數替代。
- [DNS 變更傳播不一致] → 先降低 TTL、逐 resolver 驗證，再切 canonical 與 redirect。
- [Pages Direct Upload 後靜態資產或路由失效] → 正式切換前先驗證 `workers.dev` 與本機 release gate；保留前一個 Pages deployment，必要時立即 rollback。
- [廣泛 redirect 被 Google 視為 soft 404] → 只轉向已知舊路徑，未知路徑維持真 404 與 `noindex`。

## 1. 正式網域與索引

- [ ] 1.1 落實「www 是唯一 canonical 且 apex 只做永久重新導向」與 `Website uses one verified production origin`：apex HTTP/HTTPS 以 301/308 保留 path/query 轉到 www，兩 hostname DNS/TLS 有效；以多 resolver DNS、TLS 與 redirect probes 驗證零 chain／loop。
- [x] 1.2 讓首頁、服務、資源、文章、關於、申請與隱私頁的 canonical、JSON-LD、OG、robots 與 sitemap 全部使用 `https://www.joeycatai.com` 且 `/contact` 不成為獨立索引頁；以 build 後 HTML/XML parser 與公開 URL probes 驗證。
- [x] 1.3 在 Google Search Console 驗證 www property、提交 sitemap 並檢查正式公開路由索引資格；以 URL Inspection 與 sitemap 狀態記錄無 canonical 衝突或阻擋驗證。
- [x] 1.4 依「以精確 legacy redirect 保留已知搜尋入口」完成 `Website preserves known legacy search routes`：讓 `/projects/joeycatai-website` 的有、無尾斜線版本永久轉到 `/`，並為 `/contact`、`/projects`、`/blog`、`/tags`、`/rss.xml` 設定明確目的地；以 Worker unit test、Pages `_redirects` parity assertion、未知路徑 404/noindex 與 query-preservation probes 驗證。
- [x] 1.4a 消除靜態 build 遺留的 `/contact.html` 兩跳 redirect：Pages 與 Worker 都須直接永久轉到 `/apply` 並保留 query，不產生可公開的 contact HTML artifact。
- [ ] 1.5 正式部署後確認 Search Console 列出的兩個示例不再回 404，再啟動「驗證修正後的項目」；以兩個公開 URL 的單次 301/308 probe 與 Search Console 驗證狀態作證據。

## 2. 安全與效能

- [x] 2.1 落實「安全標頭依實際資源白名單收斂」：盤點首頁與四內頁載入的 origin、字型、圖片、CSS、script、form/navigation 目的地，形成最小 CSP 來源集合；先以測試證明過寬來源，再以 preview／production network log、精確 header assertion 與 console 零必要資源違規驗證強制政策。
- [x] 2.2 完成 `Website enforces verified production security headers`：正式 HTML 回應包含 CSP、HSTS、X-Content-Type-Options、Referrer-Policy、Permissions-Policy 與 frame 防護，且功能正常；以五路由 header scan、console 與主要操作 smoke test 驗證。
- [x] 2.2a 移除 CSP 的 `script-src`／`style-src` `unsafe-inline`：主題初始化與導覽互動改為同源外部 script，Astro CSS 不輸出 inline style，HSTS 與尚未掌握 apex zone 的短期政策一致；以 build HTML、Worker、preview、production header 與 console 驗證。
- [x] 2.3 落實「Field CWV 決定達標，lab data 負責定位」與 `Website verifies Core Web Vitals with explicit data states`：有足夠 field data 時 75p LCP≤2.5s、INP≤200ms、CLS≤0.1；已確認資料不足才記 `insufficient data`，權限／配額／請求失敗則記 `unverified`；以 Search Console/CrUX 狀態與固定 mobile/desktop lab audit 驗證。
- [x] 2.4 只修 lab 與 field 證據指出的載入瓶頸，確保字型、首屏圖片、CSS 與 script 不造成 CWV 失敗或版面位移；本輪正式 PageSpeed mobile 99／desktop 100、LCP 1.0s／0.4s、TBT 0ms、CLS 0，沒有需以未證實最佳化換取風險的失敗瓶頸。

## 3. 部署與回退

- [x] 3.0 依「以安全修補更新建置依賴並保留樣式行為」完成 `Website build dependencies are security maintained`：更新 Astro 7.3.2 與 sitemap 3.7.4，以直接 PostCSS 設定保留 Tailwind／autoprefixer 輸出，設定 compressHTML true、Node >=22.19.0，確認 `npm run verify:site` 與 npm audit 通過；不得把本機結果當成正式部署。
- [x] 3.0a 重新處理 2026-10-07 新公告並維持 `Website build dependencies are security maintained`：移除未使用 utility／`@apply` 的 Tailwind 3 建置鏈，以明確 CSS reset 與 autoprefixer 保留視覺，將 Sharp 收斂到 0.35.5；以 `npm audit`、`npm run verify:release`、修前後 screenshots 與 package tree 驗證零未處理告警及零版面回歸。
- [x] 3.0b 依「以 Pages Direct Upload 正式部署並保留 Worker preview」修正不可部署的 Worker trigger 設定：移除目前帳號不存在 zone 的 route／Custom Domain，明列 `workers_dev` 與 `preview_urls`，確保 production URL 不會誤設為 preview；先以會失敗的 config regression test 證明問題，再以 `npm run test:worker`、Worker preview probes 與 `wrangler` 查核驗證預覽恢復。

- [x] 3.1 落實「部署驗收與回退同屬完成條件」及「以 Pages Direct Upload 正式部署並保留 Worker preview」，完成 `Website deployments have a verified rollback path`：記錄 source state、可重算的 dist manifest SHA-256、Worker preview version、正式發布前後 Pages deployment ID 與前一版 rollback target；以 preview → Pages production probes、production smoke test 與可逆回退查核驗證。
- [x] 3.2 驗證分享卡圖片實存、schema 可解析且 visible claims 一致，不含虛構 review/rating；以正式 production 的 Facebook／X／LinkedIn crawler user-agent probes、結構化資料 parser、1200×630 PNG signature／MIME 與 claim contract 驗證。
- [x] 3.2a 發布 audit follow-up build，更新 dist hash、Worker preview／Pages deployment／rollback target，並以單一 deployed gate 驗證 preview、production 與 artifact 一致。
- [x] 3.3 執行 `npm run verify:site`、`npm run test:worker`、`spectra analyze harden-seo-performance-security-domain --json` 與 `spectra validate harden-seo-performance-security-domain`，再重跑 DNS/TLS/header/CWV/current-route/legacy-route checks；Critical／Warning、build error 與 production regression 皆為零才完成。apex DNS 仍以外部 blocked 狀態留在 1.1，不用 www 正常冒充完成。

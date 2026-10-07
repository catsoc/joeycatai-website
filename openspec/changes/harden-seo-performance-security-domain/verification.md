# 正式環境驗收紀錄

日期：2026-10-07。

## 已驗證

- Cloudflare Pages preview `8363e4d1-9c3f-4260-851d-cfffebb03260` 先通過與 production 相同的公開 probe，再將同一份 `dist/` 發布為 production `9ab47607-5f79-419b-b310-759413c9bee6`。
- 同一 release 的 dist manifest SHA-256 為 `b08407056c9feeb680a1c4e451f6c50ca61e5204b119856314cec6595de86849`；Worker preview `https://joeycatai-website.yuanlee0529.workers.dev` 的 version 為 `78b6cf12-36b1-4db7-9672-3e0cb4cd9e2b`。`npm run verify:deployed` 已同時通過 Worker preview、production 與目前 `dist/` 對 record 的精確雜湊。
- `https://www.joeycatai.com` 已通過七個公開 HTML 路由、CSP／HSTS／nosniff／Referrer-Policy／Permissions-Policy、discovery assets、真實 404 與所有已知 legacy redirect；`/projects/joeycatai-website` 的有／無尾斜線版本皆永久導向首頁並保留 query。
- production record 已將上一個通過驗證的 production `7378f8fb-1573-4f9e-b717-2cdd25cb95c4` 保留為 rollback target。source state 是 `48530a1-dirty`，因此本輪以精確 dist hash 作 immutable artifact 證據，不把未 commit 的 source 冒充可由 Git 單獨重建。
- Pages 與 Worker 的 CSP 已收斂到實際使用的 self／data 來源；可執行 script 與 CSS 都是同源外部資產，`script-src`／`style-src` 無 `unsafe-inline`，HSTS 為不含 subdomain／preload 的 86400 秒。`/contact.html` 不產生 artifact，並單次永久轉到 `/apply` 且保留 query。
- production probe 會解析每個公開頁的 JSON-LD，並以 Facebook、X 與 LinkedIn crawler user-agent 取得首頁 OG metadata；正式 crawler response、OG title、OG image、PNG signature／MIME／尺寸均通過。
- audit follow-up 正式站另以隔離的 Microsoft Edge／Playwright CLI session 驗證主題切換與 390px 手機選單；browser console 為 0 error／0 warning，session 已關閉且原 PID 已退出。
- 本機 `npm run verify:release` 通過：Astro 0 error／warning／hint、七頁 SEO／schema／redirect assertions、Worker assertions、56 組 route／viewport／theme 瀏覽器矩陣與 Wrangler dry-run。
- 最終 `npm run verify:stop`、`npm run verify:deployed`、`npm audit --audit-level=moderate`、兩個 Spectra analyze／validate 均通過；foundation 與 hardening 的 Coverage／Consistency／Ambiguity／Gaps 為 Clean，npm 回報 0 vulnerabilities。
- Search Console 已確認目前帳號為 `https://www.joeycatai.com/` 的已驗證擁有者；`/sitemap-index.xml` 狀態成功、探索到 5 個網頁，首頁 URL Inspection 顯示已編入 Google 且 HTTPS 有效。
- Search Console Core Web Vitals 在 mobile 與 desktop 都明確顯示過去 90 天使用資料不足，因此 field 狀態記為 `insufficient data`。2026-10-07 的正式 PageSpeed Insights 13.5.0 lab 基線為 mobile 99（LCP 1.0s、TBT 0ms、CLS 0）與 desktop 100（LCP 0.4s、TBT 0ms、CLS 0）；沒有證據要求額外效能修改。

## 外部狀態與未完成項

- 裸網域 `joeycatai.com` 的 zone 不在目前連線的 Cloudflare 帳號；2026-10-07 18:58 再向 1.1.1.1 查詢，A／AAAA 仍只回 authority SOA、沒有 address，而 www 正常 CNAME 到 Pages。因此 apex DNS／TLS／redirect 仍是 `blocked`，不能用 www 正常代替其驗證。
- Search Console 報表仍顯示 2026-10-04 的兩個舊 404 示例。公開 URL 已修復，但「驗證修正後的項目」屬外部提交，正在等使用者明確確認，尚未冒充已送出。
- 實際 production rollback 操作未演練；dist hash、目前／前一個 deployment ID 與通過 probes 證明可逆目標存在，但不宣稱已真的切換流量再切回。

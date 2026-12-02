# 本輪驗收紀錄

日期：2026-09-12。來源版本 `621809d` 加本輪尚未提交的工作目錄修正。狀態：本機可審查，尚未發布；整站尚未全部驗收。

## 已完成的修正

- 首頁調整標題字級與留白，桌機與手機首屏保留介紹與合作入口；服務名稱、承諾與分流維持現有內容。
- 四個內頁移除巢狀 main；補 skip link 焦點、導航展開狀態、Escape 回焦、跨斷點收合與焦點轉移。
- 修正淡字與橘字對比、深色模式按鈕狀態、反白區塊文字與焦點顏色、窄版內容寬度。
- 手機在 JavaScript 停用時仍有導覽；儲存權限被拒絕時主題仍能切換；Google Form 外連標示新分頁，並提供 Email 備援。
- 移除未確認的 X 帳號 metadata；JSON-LD 轉義 `<`；404 與申請關閉狀態改為訪客可理解的訊息。
- Astro 由 5.17.3 升至 7.3.2，sitemap 升至 3.7.4；保留 Tailwind 3 樣式行為與 HTML 壓縮。以隔離 Node 22.23.2 驗收，最低版本記錄為 22.19.0。

## 本機證據

| 檢查 | 結果與範圍 |
| --- | --- |
| `npm run verify` | Astro check：21 檔、0 errors／warnings／hints；靜態建置成功，包含五個核心頁面、contact 與 404，共 7 頁 |
| 瀏覽器矩陣 | Edge／Playwright；5 路由 × 4 尺寸 × 2 主題，共 40 組；1440×900、390×844、320×800、720×450；沒有水平溢位 |
| axe 自動掃描 | 40 組 critical／serious 皆為 0；自動規則沒有 reported violation；16 組仍有 `aria-prohibited-attr`／`color-contrast` incomplete，不能當成人工可及性認證 |
| 互動 | 桌機 Tab／Shift+Tab 順序、Enter 導航；手機 skip link、Space 開選單、Escape 回焦、跨斷點；主題切換與重新載入；reduced motion；Home → Services → Apply 通過 |
| 容錯與連結 | 停用腳本、拒絕 localStorage、站內連結與錨點、表單外連、新分頁、Email 備援、sitemap 五路由與分享圖、404/noindex/回首頁通過；未提交 Google Form |
| Console | 核心路徑 0 error；刻意請求不存在頁面產生的 HTTP 404 訊息另列，不視為正常頁面錯誤 |
| 套件 audit | 最終 `npm audit --json` exit 0，total 0；只代表查核時已知套件告警，不代表零安全風險 |
| 首頁 lab 效能 | Lighthouse 12.8.2：手機 96、桌機 99；各一次固定預設模擬、序列執行。手機有 CPU 偏慢警告，結果僅作診斷 |
| 視覺複核 | 檢視首頁桌機與手機首屏、明暗模式及申請頁畫面；入口可見，主要閱讀區未見截字與重疊 |
| 規格 | 兩個 change 的 analyze 為 0 Critical／Warning；可及性有 4 項、網域有 2 項 Suggestion（補具體例子）；validate 均通過 |

可重跑入口：`npm run verify:site`。這次先執行完整建置，修正測試對空 class 的判定後，對相同建置重跑瀏覽器套件；後續報告將刻意的 404 訊息獨立保存。

本機詳細結果：`output/playwright/site-results.json`；畫面：`output/playwright/home-*-viewport.png` 與 `apply-*-viewport.png`。完整長頁截圖保存在相同資料夾，輸出檔已忽略於 Git。

### 效能診斷基線

對相同建置的 `http://127.0.0.1:4321/`，使用 Edge、Lighthouse 12.8.2、`simulate` throttling；手機為預設 412×823、CPU slowdown 4，桌機使用 `--preset=desktop`。兩次序列執行，不和網站回歸同時搶 CPU。

| 模式 | Performance | 模擬 LCP | TBT | CLS |
| --- | --- | --- | --- | --- |
| 手機 | 96 | 1,952 ms | 146 ms | 0 |
| 桌機 | 99 | 516 ms | 37 ms | 0 |

手機報告提示本機 CPU 比預期慢；主執行緒成本主要為 Style & Layout（約 2.60 秒），腳本執行約 31 ms；總傳輸約 14 KiB。診斷未指出需要優先移除的大型圖片、字型下載或第三方腳本。保留此基線，後續若正式資料顯示互動問題，再以 trace 定位排版成本，這輪沒有為提高分數重寫版面。

這是各一次本機首頁 lab 診斷，未涵蓋正式 CDN、Google Form 或真實訪客；TBT 不等於 INP，無修前同條件 baseline，不能宣稱效能提升幅度或 field 通過。報告：`output/playwright/lighthouse-mobile.report.{json,html}`、`lighthouse-desktop.report.{json,html}`。

重跑時使用 Node 22.23.2，先啟動 `npm run preview -- --host 127.0.0.1 --port 4321`，設定 `CHROME_PATH` 為本機 Edge，再依序執行：

```sh
npx --yes lighthouse@12.8.2 http://127.0.0.1:4321/ --chrome-flags=--headless --only-categories=performance --output=json --output=html --output-path=output/playwright/lighthouse-mobile
npx --yes lighthouse@12.8.2 http://127.0.0.1:4321/ --preset=desktop --chrome-flags=--headless --only-categories=performance --output=json --output=html --output-path=output/playwright/lighthouse-desktop
```

## 正式站與外部狀態

| 項目 | 實際觀察 | 剩餘驗收 |
| --- | --- | --- |
| www | 公開 HTTPS 首頁回應 200 | 本輪修改尚未部署，需對正式五路由重跑 |
| 裸網域 | 1.1.1.1 與 8.8.8.8 查詢未取得可連線的 A/AAAA；HTTPS probe 無法解析 | 在 Dynadot／Cloudflare 管理入口修復，保留 Zoho 郵件設定；驗證 HTTP、HTTPS、path/query 的永久轉址及 TLS |
| Google Form | 公開作答端 200，標題「文科橘貓｜服務申請」，可讀到問題 | 未驗證送出、通知信或回覆處理；不得算成實際申請成功 |
| 回應標頭 | 正式回應已有 nosniff、frame、referrer、permissions 防護；未見新增 CSP/HSTS | 本輪 `_headers` 加入 CSP Report-Only 與一天 HSTS，尚未部署；沒有回報蒐集端，不宣稱已強制 CSP |
| 真實效能 | PageSpeed API 回 429，配額為 0 | 狀態 `unverified`；不能推論流量不足或 CWV 通過。需 Search Console／CrUX；本機 lab 基線另列於上表 |
| 管理入口 | 本輪無法連接管理瀏覽器 | 尚未部署、做 Search Console 驗證、改 DNS 或演練回退 |

## 保留未完成的門檻

原生 200% 瀏覽器縮放、實際人工鍵盤與焦點遮蔽複核、NVDA／Narrator、觸控目標與 axe incomplete 的人工判定尚未完成。720 CSS px 是重排代理，不能替代原生縮放。瀏覽器自動回歸目前只在 Edge 執行。

五位真實受測者的理解／服務選擇任務、符合服務邊界的申請比例、補問與處理時間皆尚未取得。詳見 `quality-goals.md`。程式測試通過不證明商業成效。

`close-accessibility-responsive-gaps`：6/12 個完整任務完成；`harden-seo-performance-security-domain`：1/11 完成。複合任務中已通過的本機部分保留在本紀錄，未用它取代正式環境或人工條件。這些比例是驗收待辦進度，不是網站品質百分比。

## 依據

- 本機程式、鎖定套件、建置輸出與瀏覽器結果。
- [Astro AVIF 安全公告](https://github.com/withastro/astro/security/advisories/GHSA-26w7-cxv4-gfx2)：依賴修補依據；本站未發現處理不可信圖片的對外端點，未宣稱可被該路徑攻擊。
- [Astro 7 升級說明](https://docs.astro.build/en/guides/upgrade-to/v7/)：保留 HTML 壓縮行為。
- [Google Web Vitals](https://web.dev/articles/vitals)：field／lab 與驗收門檻。
- [Lighthouse CLI](https://github.com/GoogleChrome/lighthouse#using-the-node-cli)：固定模擬參數與診斷報告。
- [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)：部署後另驗證實際回應。

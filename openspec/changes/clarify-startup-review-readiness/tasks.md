## 1. 公開內容與證據邊界

- [x] 1.1 `The public site exposes a verified domain contact`：所有由 active content pack 產生的公開聯絡入口使用 `catsoc@joeycatai.com`；以 content pack 測試與建置後 HTML 搜尋驗證。
- [x] 1.2 `The about page explains the business and bounded Claude usage`：`/about` 清楚顯示服務對象、可重跑顧問工作流、Claude 協助的有限任務、人工覆核與目前非成熟 SaaS／非全自動產品；以頁面測試、靜態建置與人工內容檢查驗證。
- [x] 1.3 `Startup review copy remains evidence bounded`：新文案不聲稱未確認的法定身分、成立日期、募資、營收、客戶成果、API 用量或已發布軟體；以禁詞／必要文字斷言與人工語意審查驗證。

## 2. 整體驗證與公開狀態

- [x] 2.1 完整網站在變更後仍符合既有 SEO、Worker、可及性與建置契約；執行 `npm run verify:stop` 驗證。
- [x] 2.2 正式網站公開更新後，`https://www.joeycatai.com/about` 與公開聯絡入口可取得新內容且回應成功；依現有部署紀錄流程發布並以公開 URL probe 驗證。

## 3. 重新審查所需的可核對資料

- [x] 3.1 `The about page exposes a truthful business fact sheet`：先新增失敗測試，要求 `/about` 顯示 Joey Lee、台灣、2025 年 2 月開始營運但非登記日、登記辦理中、未接受外部募資與網域信箱；再以 `npm run test:seo` 驗證。
- [x] 3.2 `Public evidence links remain bounded and externally verifiable`：先新增失敗測試，要求至少三則第三方 Threads 原文及不代表成效／現況客戶／移交驗證的邊界；再用 active content pack 與既有版型實作，執行 `npm run test:seo` 與人工語意檢查驗證。
- [x] 3.3 `Review facts are machine readable and crawlable`：先新增失敗測試，要求 `/llms.txt` 與 `robots.txt` 出現一致的營運事實、Claude 使用、人工作業邊界及三種 Anthropic crawler 規則；再實作並以建置輸出斷言驗證。
- [x] 3.4 `Public evidence links remain bounded and externally verifiable`：先新增失敗測試，要求四則第三方紀錄各自顯示只限原文可支持的服務活動摘要，再更新 active content pack 與 claim register；以 `npm run test:seo`、四個原始網址人工對照及禁用未證實成果聲稱驗證。

## 4. 重新發布驗證

- [x] 4.1 擴充後的網站維持 SEO、架構、Worker 與可及性契約，且 Spectra artifact 無 Critical／Warning；執行 `spectra analyze clarify-startup-review-readiness --json`、`spectra validate clarify-startup-review-readiness` 與 `npm run verify:stop` 驗證。
- [x] 4.2 新版正式站保留可回退 deployment，且 `/about`、`/llms.txt`、`/robots.txt` 公開內容與本次 build 一致；依 `docs/operations/rollback.md` 更新 `ops/deployments/production.json`、發布、執行 `npm run verify:deployed` 與公開 URL probe 驗證。
- [x] 4.3 補強業務進展證據後的正式站保留可回退 deployment，且 `/about` 的四則來源限定摘要與本次 build 一致；執行 `spectra validate clarify-startup-review-readiness`、`npm run verify:stop`、既有 production 發布流程及 `npm run verify:deployed` 驗證。

## 5. 完整公開佐證索引

- [x] 5.1 `Public evidence links remain bounded and externally verifiable`：先新增失敗測試，要求 `/about` 顯示十個不同第三方帳號的已驗證 Threads 主文、直接連結與來源限定摘要，且不把自帳號轉述、同串延伸或推薦回覆重複計入；以 `npm run test:seo` 確認既有四則版本先失敗。
- [x] 5.2 `Public evidence links remain bounded and externally verifiable`：更新 active content pack 與 claim register，使十則主證據只陳述原文可支持的服務活動，保留不代表量化成效、目前客戶關係或完整移交的邊界；以 `npm run test:seo`、十個原始網址的 Threads 官方 oEmbed 回應與人工語意檢查驗證。
- [x] 5.3 擴充佐證後的正式站維持 SEO、架構、Worker、可及性與可回退部署契約；執行 `spectra analyze clarify-startup-review-readiness --json`、`spectra validate clarify-startup-review-readiness`、`npm run verify:stop`、既有 preview／production 發布流程及 `npm run verify:deployed`，並以公開 URL probe 確認十則連結與本次 build 一致。

## 6. 登記完成與其他營運佐證

- [x] 6.1 `The about page exposes a truthful business fact sheet`：先新增失敗測試，要求 `/about` 與 `/llms.txt` 將登記狀態改為「設立登記已完成（經營者於 2026-10-10 確認）」並保留 2025 年 2 月只是開始營運日期的邊界，同時禁止輸出未提供的法定名稱、統一編號或核准日期；以 `npm run test:seo` 驗證既有「辦理中」版本先失敗。
- [x] 6.2 `The about page exposes bounded public operating records`：在 `/about` 新增 Buy Me a Coffee 會員頁、LINE 公開社群、外部公開講座公告與 Podcast 訪談四筆來源限定紀錄，標示查核／來源日期且不換算營收、客戶、轉換或成效；以 `npm run test:seo`、四個公開網址人工對照及禁用推論斷言驗證。
- [x] 6.3 登記與營運佐證更新後的正式站維持 SEO、架構、Worker、可及性與可回退部署契約；執行 `spectra analyze clarify-startup-review-readiness --json`、`spectra validate clarify-startup-review-readiness`、`npm run verify:stop`、既有 preview／production 發布流程及 `npm run verify:deployed`，並以公開 URL probe 確認新內容與本次 build 一致。

## 7. 設立年月更正

- [x] 7.1 `The about page exposes a truthful business fact sheet`：先新增失敗測試，要求 `/about` 與 `/llms.txt` 將事業身分改為「2025 年 2 月設立並開始營運」，移除「2025 年 2 月不是登記日期」與 2026-10-10 暫定確認文案，且不得輸出未提供的確切核准日；以 `npm run test:seo` 驗證更正前版本先失敗。
- [x] 7.2 `The about page exposes a truthful business fact sheet`：依經營者最新確認更新 active content pack、`/about` 與 `/llms.txt`，使人可讀與機器可讀內容一致顯示 2025 年 2 月設立並開始營運、不聲稱確切核准日；以 `npm run test:seo`、靜態建置內容與人工語意檢查驗證。
- [x] 7.3 設立年月更正後的正式站維持 SEO、架構、Worker、可及性與可回退部署契約；執行 `spectra analyze clarify-startup-review-readiness --json`、`spectra validate clarify-startup-review-readiness`、`npm run verify:stop`、既有 preview／production 發布流程及 `npm run verify:deployed`，並以公開 URL probe 確認 2025 年 2 月設立文案與本次 build 一致。

## 8. 目前營運內容更正與可見性

- [x] 8.1 `The public site leads with the current advisory work`：先新增失敗測試，要求首頁、`/about` 第一個實質區塊、`/about#business-verification` 與 `/llms.txt` 直接說明真實材料、決策缺口、最小驗證、商業／服務診斷、AI 工作流共研及 Claude 的人工作業邊界，並禁止把 API 原型、完整移交或長期獨立重跑寫成已證明能力；以 `npm run test:seo` 驗證現況先失敗。
- [x] 8.2 `The public site leads with the current advisory work`：以 active content pack 更新首頁、關於頁與機器可讀摘要，並將現況工作區塊移到 `/about` 品牌故事之前、在營運 fact sheet 加入目前營運摘要；以 `npm run test:seo`、`npm run test:site`、建置後 HTML 與人工語意檢查驗證。
- [x] 8.3 更正後正式站維持 SEO、架構、Worker、可及性與可回退部署契約；執行 `spectra analyze clarify-startup-review-readiness --json`、`spectra validate clarify-startup-review-readiness`、`npm run verify:stop`、既有 preview／production 發布流程及 `npm run verify:deployed`，並以無快取公開頁面與瀏覽器畫面確認現況文案可見。

## 9. AI 導入核心與 Claude 營運定位更正

- [x] 9.1 `The public site presents AI adoption and operator independence as the core business`：先新增失敗測試，要求首頁、`/about`、`/about#business-verification` 與 `/llms.txt` 明確呈現一人公司／已有主業的知識工作者、AI 應用導入、客戶自行啟動／判斷／修正／維護，以及 Claude 在教學設計、研究驗證、實作與 harness／Skill／plugin 建置中的營運核心角色；並斷言完整移交及長期獨立重跑未被寫成普遍既成成果。
- [x] 9.2 `The public site presents AI adoption and operator independence as the core business`：更新 active content pack 與機器可讀摘要，使商業診斷成為 AI 導入的方法而非主定位，並使首頁、About 首段、營運 fact sheet 與 `/llms.txt` 使用一致敘事；以 `npm run test:seo`、`npm run test:site`、建置後 HTML 與人工語意檢查驗證。
- [x] 9.3 更新 `20261010-Claude-Startups-重新申請證據包.md`，記錄經營者最新修正、知識庫支持與邊界，並提供兩個不超過 500 characters、符合官方 business traction 與 Claude integration／usage 審查因素的申請答案；以字數檢查、網站逐句對照及官方表單欄位核對驗證。
- [x] 9.4 更正後正式站維持 SEO、架構、Worker、可及性與可回退部署契約；執行 `spectra analyze clarify-startup-review-readiness --json`、`spectra validate clarify-startup-review-readiness`、`npm run verify:stop`、既有 preview／production 發布流程及 `npm run verify:deployed`，並以無快取公開頁面確認新核心敘事可見。

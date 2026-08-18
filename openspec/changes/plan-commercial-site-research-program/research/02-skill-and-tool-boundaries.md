# Task 1.3｜Skill 與工具能力邊界清冊

- 查核時間：2026-08-13（Asia/Taipei）
- 狀態：`capability-mapped`
- 查核方式：完整閱讀適用的 `SKILL.md`，再以實際 callable tool、CLI 與 repository dependency 狀態交叉驗證
- 研究 freeze：本清冊只核對能力；未生成圖、未改 application code、未安裝 dependency／plugin、未提交或部署

## 白話判決

目前可以開始外部研究與後續 live website inspection，但不能把「有工具」誤寫成「專業判斷已完成」。`Search`、browser、`frontend-design`、`imagegen` 各自只覆蓋研究、介面觀察、視覺設計引導與 bitmap 產製的一段；商業策略、受眾研究、服務設計、IA、UX、品牌策略、內容、無障礙、法遵與資安仍須使用各自的方法、證據與 owner 決策。

Cloudflare 文件／API connector 可見；Cloudflare 效能 skill 所要求的 Chrome DevTools MCP methods 不可見，Wrangler CLI 也未安裝。GitHub connector 已通過唯讀認證檢查，但本機 `gh` token 失效，因此完整 publish flow 目前不可用。這些缺口不阻擋 task 2–4 的研究，會在對應 assurance／發布工作前成為硬 gate。

## 1. 核心 skill／tool 狀態

| Capability ID | Skill／工具 | 2026-08-13 實測狀態 | 本 change 的正確用途 | 不得代替 | 停機／重開規則 |
|---|---|---|---|---|---|
| `CAP-SEARCH` | `Search` + Exa `web_search_exa`／`web_fetch_exa` | installed；兩個 callable tools 可見；一筆非決策性查詢成功 | 市場樣本發現、第一方頁面定位、語言模式、反例與第二輪 gap search | 不代替 source quality 判斷、owner decision、第一方使用者研究；search snippet 不算 conclusion | Exa 連線失敗時停止該外部研究單元並要求重新連線；不得偷偷換成 generic search 造成 provenance drift |
| `CAP-BROWSER` | `browser:control-in-app-browser`、`browser-use:browser` + Node REPL | skills installed；`mcp__node_repl__js` 可見；browser runtime setup 實測 ready；未開 tab | 觀察 live／localhost 的 rendered DOM、互動、responsive 狀態、screenshots 與 task dry run | 不代替 semantic connector、competitive research、真實使用者訪談、field analytics、WCAG conformance | 每次先查有無專用 connector；runtime／指定 surface 不可用即停止 browser 路徑，不改用不同登入面繞過 |
| `CAP-FRONTEND-DESIGN` | `frontend-design` | installed；`SKILL.md` 可完整讀取 | Task 4.1 在品牌世界、page thesis 與 UX 任務核准後提出真正不同的 art-direction／hero directions；實作期協助避免模板感 | 不代替品牌策略、藝術指導的 owner 選擇、IA、UX research、content truth、無障礙驗證 | 上游決策未核准時不得生成頁面方案或寫 code；只能列為後續方法 |
| `CAP-IMAGEGEN` | `imagegen` + built-in `image_gen` | installed；built-in callable tool 可見；本 change 尚未生成 | 核准 art direction 後製作／編修網站 bitmap asset、探索有限視覺變體 | 不代替 art direction、logo／SVG system、攝影授權、內容正確性或 UI implementation | 未有 approved brief／asset role／rights gate 不生成；project asset 必須落在 workspace 並經視覺與權限驗收 |
| `CAP-CLOUDFLARE` | `cloudflare` + Cloudflare docs／OpenAPI／execute connectors | skill installed；三個 callable tools 可見；未執行 mutation | 讀官方現行文件、唯讀查核 Pages／DNS／deployment provenance；實作後才處理 hosting | 不代替 repo build、browser QA、Lighthouse／field data、release approval | research change 期間禁止 mutation；任何 deploy／DNS／rollback 必須屬於下游 implementation change 且有 release gate |
| `CAP-WEB-PERF` | `web-perf` | skill installed；其必需的 `navigate_page`、`performance_start_trace` 等 Chrome DevTools MCP methods 不可見，故 unavailable | Task 5.1 的 lab trace、CWV 分解、network／accessibility snapshot | 不代替 field RUM、真實 task success、code review 或完整 WCAG audit | 依 skill 規則立即停止該 audit；接上並驗證 Chrome DevTools MCP 前不得宣稱已量測 CWV |
| `CAP-WRANGLER` | `wrangler` | skill installed；global CLI missing；`package.json` 無 wrangler dependency／config | 下游需要 CLI 時作 dry-run、deployment listing、config validation 與 rollback support | 不代替 Cloudflare current docs、account authorization、release decision | 不在研究 change 安裝；若下游方案選 Wrangler，先以 owner 核准的獨立 dependency change 安裝與驗證 v4.x+ |
| `CAP-GITHUB` | `github:yeet` + GitHub connector + local `gh` | skill installed；GitHub connector 唯讀 profile check 成功；`gh` 2.95.0 已安裝但 token invalid | 研究完成且下游 changes 驗收後，按明確 scope stage／commit／push／draft PR | 不代替 Spectra scope、diff review、verification、owner 對 mixed worktree 的確認 | 現在禁止 publish；未修復 `gh` auth、未分離 unrelated changes、未完成 checks 時完整 publish flow 停止 |
| `CAP-SPECTRA` | repo-local `spectra-*` workflow + `spectra` CLI | CLI installed；active change 可 list／validate | 本 change 唯一 task tracker、研究 decision lineage、validate／analyze 與後續 change graph | 不代替研究內容、owner approval、production verification | requirement drift 先 ingest；每次 artifact／task 更新後 validate，Critical／Warning 未清零不得 handoff |

## 2. 專業方法與 skill 不等價

| 研究／實務專業 | 主要執行方式 | 可輔助的 skill／工具 | 明確禁止的錯配 |
|---|---|---|---|
| 商業模型、offer、capacity、網站角色 | canonical business evidence、option contract、owner 單題決策 | Search 只找外部反例 | 不用競品首頁或 CTA 模板決定自身商業目標 |
| 受眾、JTBD、真實語言 | 第一方材料、觸發／替代行為編碼、permission review、必要時訪談／task test | Search 找市場用語；browser 看 public surface | 不把 SEO keyword、persona 猜測或 agency copy 當使用者證據 |
| 競品、相鄰服務、替代行為、跨業標竿 | 分層 sampling、兩輪 search、first-party fetch、counterexample matrix | Search + browser | 不以單一榜單、搜尋排名或漂亮 screenshot 代表市場 |
| 品牌策略與 founder／community architecture | 上游商業與受眾 evidence、brand options、owner decision | frontend-design 僅在視覺轉譯階段 | 不由 palette、logo moodboard 或 imagegen 反推品牌策略 |
| IA、content strategy、繁中 copy | page task、content model、claim-permission review、content walkthrough | browser 驗證 navigation；Search 反查用語 | 不由現有 route、template section 或 SEO 工具自動決定 sitemap |
| 服務設計、UX、顧客旅程 | end-to-end journey、success／abandon／recovery path、task script、認知負荷審查 | browser 執行 prototype dry run | 不以 high-fidelity mockup、動畫或 Lighthouse 分數代替 UX evidence |
| 藝術指導、主視覺、UI | approved brand world + page thesis + comparative directions + design-system review | frontend-design；核准後 imagegen | 不在上游未決時先挑字型、色盤、hero 圖或元件庫 |
| 前端、效能、SEO、a11y、security、privacy、release | repo inspection、官方標準、typed architecture、automated + manual QA、lab／field 分層、rollback rehearsal | Cloudflare、web-perf（接通後）、browser、Wrangler（核准安裝後） | 不把 build pass、單次 screenshot、SEO score 或 deploy success 當完整 assurance |

## 3. 認證、安裝與 plugin 邊界

1. Exa tools 已可實際查詢；搜尋輸出仍須回到原頁，標示來源品質、誘因、日期與反證。
2. Browser runtime 可建立；本 task 未開啟、控制或保留任何 tab，因此沒有 UI state mutation。
3. Cloudflare connector 可見但本 task 未呼叫 write API；帳號操作權不等於 release authorization。
4. Chrome DevTools MCP 未接通，`web-perf` 保持 `blocked-until-tool-available`。
5. Wrangler 不在 global PATH，也不在 project dependency；保持未安裝。
6. GitHub connector 與 `gh` 是兩條認證面：前者可讀，後者 invalid；不得把 connector success 寫成 CLI publish ready。
7. Recommended plugin catalog 保持原狀；本 task 沒有呼叫安裝、沒有編輯 plugin／MCP config。Figma、Semrush、PostHog、Codex Security 等可能相關 plugin 仍是「available but not installed」，不以安裝數量代表專業 coverage。

## 4. 全域停機規則

- Skill 說明與實際 tool visibility 衝突時，以較嚴格狀態為準；例如 `web-perf` installed 但 runtime unavailable。
- Authentication、dependency 或 source access 失敗時，該證據路徑標 `needs-evidence`；不得靜默改來源或降低驗收。
- 任何工具輸出若要成為 recommendation，必須轉成 task 1.2 evidence record，含 quality、bias、permission、expiry 與 `supports／weakens`。
- 沒有專用 skill 不代表刪除該學科；改用明確 professional method、官方標準、人工審查與 owner decision。
- 沒有 owner approved decision，不啟動 image generation、application code、Cloudflare mutation、Git commit／push 或 plugin installation。

## 5. Task 1.3 驗收

- [x] Search、browser、frontend-design、imagegen、Cloudflare、web-perf、Wrangler、GitHub 與 Spectra 逐項核對 skill 與實際工具狀態。
- [x] 每項均列出適用任務、禁止代替的專業、認證／安裝缺口與停機規則。
- [x] Exa query 與 browser runtime setup 已作最小 read-only／non-mutating capability check。
- [x] Cloudflare／GitHub mutation、image generation、application code、dependency installation、commit、push 與 deploy 均未執行。
- [x] Recommended plugins 保持未安裝，沒有為了填表而新增 plugin。

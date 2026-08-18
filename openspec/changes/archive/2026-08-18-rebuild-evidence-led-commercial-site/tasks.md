## 1. Ground truth gate

- [x] 1.1 完成「現況與證據層級」及「Scope boundaries」的 provenance 清單，逐項標出既有程式、未提交改版、生成工具變更與本 change 可動範圍，並依「用逐閘門交付保持可回退」記錄 baseline commit、working-tree owner 與 last-known-good production deployment；以 `git status --short --untracked-files=all`、`git diff --name-status` 與人工 scope review 驗證沒有覆寫或混入不明變更。
- [x] 1.2 依「用可追溯證據契約取代文案印象」建立 typed claim ledger，交付 `Public claims trace to current business evidence` 與可公開／匿名／private／pending 過濾行為；以 contract test 驗證缺 source、permission、last_verified 或 limit 的實質 claim 會使 build／content check 失敗，private／pending claim 不進 visible content、metadata 或 JSON-LD。
- [x] 1.3 依「用 current availability 驅動顧客旅程」建立 S／A／W／B／C 的 `Interface / data shape`、`Public routes follow current availability` 與 `Failure modes`，讓 navigation、CTA、form、footer 與 fallback 從同一狀態派生；以狀態矩陣測試驗證目前只有 S 為 open、無效外部 URL 不可點、A／W／B／C 不會被呈現為公開可買。

## 2. Market gate

- [x] 2.1 依「外部市場初步取樣」與「用四層市場樣本與兩輪飽和規則完成 field scan」完成 `Market research covers competitors and alternatives`：直接競品、相鄰專業服務、替代方案、跨產業標竿各有日期、頁面截圖／URL、原話、承諾、證據、offer state、CTA、IA、visual grammar 與反證；以第二輪未新增高／中影響領域及 research matrix content review 驗證飽和。
- [x] 2.2 依「官方標準基線」與「用六個品質域保持開放式學科覆蓋」建立全域 coverage matrix，讓每個相關領域都有影響、外部依據、競品／替代觀察、反例、網站決策、驗收與 production 證據或明確排除理由；以「Acceptance criteria」人工審查驗證所有高／中影響領域均有 owner、gate 與 test，不含佔位文字或「之後再做」。
- [x] 2.3 依「用 people-first 搜尋策略取代關鍵字頁海」完成受眾搜尋語言、current 客戶原話、競品同質化詞與禁用／限用承諾對照，形成首頁、合作方式、關於、availability、evidence 的 copy brief；以 source-to-copy review 驗證每個主標與 CTA 都是訪客可辨識語言、未抄競品句子、未把 AI 流量詞擴張成未成立產品。

## 3. Journey and content gate

- [x] 3.1 依「用內容先行的 IA 與原型驗證，而非先做高保真畫面」建立 page inventory、每頁唯一工作、entry／exit、content hierarchy 與低保真原型，交付 `Visitor journeys are validated as complete tasks`；以 orientation、S joining、A availability、evidence verification、mobile／keyboard 五個代表任務的 dated test record 驗證，任一高風險 fail 都不得進 brand gate。
- [x] 3.2 以通過的內容原型實作 `網站有共用版型`、`首頁展示重點內容`、`網站提供關於頁`、`網站提供服務頁`、`網站提供申請流程` 與 `網站提供聯絡方式`，讓 S／A／W／B／C 角色、狀態、方法、邊界及下一步在所有頁一致；以 route snapshot、content contract、CTA matrix 與 `/contact` 301 測試驗證，不以畫面相似度代替語意正確。
- [x] 3.3 依「用真實工件與分層揭露建立信任」實作 `Evidence is disclosed by level and limit` 與 `Published assets are authentic and permitted`，只呈現已授權／去識別化見證、真實工件或明示 illustrative 的示意；以 asset manifest、permission review、數字期間／樣本／限制檢查及 private-source negative test 驗證沒有假見證、假 logo、假成效或敏感洩漏。

## 4. Brand gate

- [x] 4.1 依「用三方向視覺探索找出文科橘貓的品牌世界」用同一份真實繁中內容完成三組首頁首屏、證據段與 390px 手機稿，交付 `Visual direction derives from the brand subject`；以 brand origin、category distinctiveness、readability、evidence capacity、mobile behavior、asset cost 六項評分與去 logo 辨識 review 選出唯一方向。
- [x] 4.2 實作選定 design tokens、type system、layout、components、artifacts 與 signature，交付 `Decorative elements carry meaning`、`Traditional Chinese typography remains readable`、`Interface conforms to WCAG 2.2 AA` 與 `Responsive design preserves task priority`；以 320／390／1024／1440 screenshots、200% zoom／reflow、contrast、keyboard、focus、target size、screen-reader semantics 與 reduced-motion 測試驗證，刪除沒有資訊或品牌功能的裝飾。

## 5. Build and production gate

- [x] 5.1 實作 `Search output matches visible commercial truth`、`網站提供 SEO 與分享資訊`、`Performance has lab and field evidence`、`Resource use is intentionally limited`、`網站可靜態建置`，並依移除規格完成 `網站支援主題切換` 的 migration；以 metadata／JSON-LD／robots／sitemap contract、bundle／asset budget、Lighthouse lab、`npm run verify` 與無 theme storage 檢查驗證，無 field data 時只記 lab baseline。
- [x] 5.2 依「用最小資料與明確告知處理轉換」實作 `Personal data collection is minimal and informed`、`網站提供隱私說明` 與 `Static-site security controls are verified`，再依「Deployment is observable and reversible」建立 commit／deployment id／smoke／rollback evidence；以個資法第 8 條欄位 review、form allowlist negative test、HTTPS／headers／external-link／secret／dependency audit 與回退演練驗證。
- [x] 5.3 依「用雙層 QA 與 production 證據定義品質」完成 `Quality assurance combines automation and human review` 與 Implementation Contract 的 `Behavior`，將 build、axe 或等價掃描、鍵盤、縮放／reflow、responsive screenshot、cross-browser、links、visual review、五個 live tasks 與 production smoke 收斂成 dated release report；以所有 blocking checks pass、live CTA／privacy／canonical 正確及 last-known-good rollback 可用驗證。

## 6. Outcome gate

- [x] 6.1 依「用最小量測回看商業結果」實作 `Measurement is minimal and purpose-limited` 與 `網站採最小化數據分析`，上線後分開 aggregate traffic、search、正式加入／申請正本、任務理解、錯誤路由與 qualitative feedback；以 scheduled outcome review 驗證有足夠樣本才下結論，否則維持 `operating-validation`，最後再跑 `spectra analyze rebuild-evidence-led-commercial-site --json`、`spectra validate rebuild-evidence-led-commercial-site` 並只在所有 gate 通過後 archive。

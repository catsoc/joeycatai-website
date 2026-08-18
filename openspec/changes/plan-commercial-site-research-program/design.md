## Context

目前 repo 同時存在正式站、已標為完成的舊 Spectra 變更、未提交的改版草稿與一個暫存的全面重建提案。程式碼已包含首頁 hero、共用 layout、導覽、服務、關於、申請、隱私與全站 CSS；這些證明有可供稽核的材料，不代表商業旅程、UX、UI 或主視覺已被核准。

本變更的利害關係人是網站 owner 李肇原。研究者負責提出證據、反證與可比較選項；owner 負責品牌、商業邊界與方向決策。研究 artifact 是後續實作的唯一核准來源，既有頁面與草稿只能當基線或反例。

## Goals / Non-Goals

**Goals:**

- 建立先研究、再逐項共決、最後另開實作變更的網站工作順序。
- 完整分開並覆蓋會改變網站決策的專業，不把 UI、UX、藝術指導、內容與前端工程混為一談。
- 讓每個研究單元都有正確的 skill／工具、來源品質、反例、輸出格式與明確通過門檻。
- 每次只討論一個可決策問題，將 owner 的核准或否決寫回 Spectra，保留理由與被淘汰選項。
- 研究結束時能直接產出可拆分、可估驗收風險的後續 Spectra 實作變更，而非一個包辦所有工作的模糊 change。

**Non-Goals:**

- 不修改 `src/`、網站內容、CSS、元件、部署設定或 production。
- 不在研究前選定主視覺、色票、字體、頁面架構、CTA 或技術方案。
- 不把 skill 名稱當成專業能力或完成證據；skill 只負責它明確支援的工作。
- 不安裝 Figma、Semrush、PostHog、Codex Security 等推薦 plugin，除非特定研究單元證明必要且 owner 明確同意。
- 不以研究篇數、Lighthouse 分數或 Spectra tasks 勾完代替商業與使用者決策。

## Decisions

### 以兩層 Spectra 變更分開研究與實作

`plan-commercial-site-research-program` 只產生研究 dossier、決策紀錄、網站藍圖與後續變更清單。`rebuild-evidence-led-commercial-site` 保持暫存，待研究完成後只能被拆解、改寫或淘汰，不能直接 apply。

替代方案「直接擴寫原 15 項實作 tasks」被拒絕，因為研究結論與程式工作會互相污染，且 tasks 完成不等於方向已核准。

### 以依賴順序建立十二個研究單元

研究依序進行，前一單元未形成核准決策，後一單元不得把它當既定條件：

1. **現況與 provenance**：分開 production、已提交規格、未提交草稿、知識庫正本、已驗證與未知。
2. **商業目標與網站角色**：網站單一主要任務、目前可公開產品／服務、容量、非目標與成功定義。
3. **受眾、JTBD 與真實語言**：優先受眾、觸發情境、疑慮、決策資訊與實際用語。
4. **市場、競品與替代方案**：直接競品、相鄰專業服務、替代行為、跨產業標竿與同質化語言。
5. **品牌策略與品牌世界**：品牌核心、人格、符號來源、信任方式、禁用語彙與可辨識資產。
6. **資訊架構、內容設計與文案**：頁面任務、內容模型、導覽、訊息層級、證據位置、CTA 語言與內容生命週期。
7. **服務設計、UX 與顧客旅程**：跨頁／跨平台任務、進站前後情境、關鍵路徑、失敗路徑與任務測試。
8. **藝術指導、主視覺與影像策略**：至少三個基於品牌世界的可比較方向，定義 hero thesis、影像來源、獨特 signature 與禁止的模板語法。
9. **UI 與互動設計系統**：色彩、繁中排版、grid、spacing、元件狀態、表單、focus、motion、responsive 與 design tokens。
10. **前端工程與 design-to-code**：Astro 架構、元件邊界、內容資料、瀏覽器支援、資產與字型載入、測試及可維護性。
11. **網站 assurance**：無障礙、SEO、structured data、效能、資安、隱私法遵、可靠性、部署回退、量測與資源永續。
12. **跨學科整合與實作拆分**：衝突決策、網站藍圖、release gates、後續 changes、順序、驗收與停止條件。

任何新發現的高／中影響專業先寫入 coverage map，明確指定插入哪個單元；低影響項目只有在記錄「不處理不會改變哪個網站決策」後才能排除。

### 以內部完整清冊與對話決策介面修正十二單元的過度合併

十二個單元只保留為高階階段，不再被視為完整工作分解。正式進入商業決策前，研究程序 SHALL 先以 `research/04-owner-readable-work-unit-map.md` 維護內部完整清冊，把工作標成 `D` 方向決策、`R` 研究整理、`A` 專業稽核或 `H` 交接產物。這份長清冊用於防漏、排依賴與驗收，不要求 owner 閱讀；只有 `D` 使用一次一題的對話選項流程，`R／A` 由研究者完成並帶回結論，避免把專業查核變成 owner 問卷。

Owner-facing 呈現 SHALL 留在對話：每次只說當下要決定的一件事，以實際產品名稱和白話解釋，控制在一個螢幕內，提供 2–3 個互斥選項；除非 owner 要求展開，不貼完整工作清冊、長術語表或抽象縮寫。`MAP-A` 已於 2026-08-15 核准，詳見 `research/05-map-a-decision.md`。

原研究單元 2 的 A／B／C 網站角色題已退回 `needs-evidence`。修正後的上游順序為：current operating model → 顧問／社群 portfolio map → 兩產品各自 offer contract → 兩者 relationship → channel ecosystem → site role。顧問與社群在 owner 另有決定前 SHALL 分別研究受眾、JTBD、市場、service blueprint、證據與 lifecycle；其中社群 governance、onboarding、retention、moderation、safety 與 exit 不得由一般 CTA 或顧問旅程代替。

這項修正也把原 assurance 大包拆出 content governance、claim substantiation、ethical conversion、asset rights、privacy／data flow、台灣 consumer／advertising issues、security／abuse、reliability／DNS／rollback、analytics／countermetrics、release QA 與 sustainability／maintenance。Accessibility SHALL 從受眾、內容、流程、視覺到 code 貫穿，不得只在發佈前補測。

替代方案「把總圖的每個細項都變成 owner 選擇題」被拒絕，因為效能、安全與 QA 等有客觀專業 gate；替代方案「維持十二大格」暫不採用，因為它已造成兩項產品與網站功能混層，且讓多個高影響產物不可觀察。

### 每個研究單元使用同一份研究契約

每份 dossier 必須包含：

- `decision_id`、研究問題與它會改變的網站決策
- 已知事實、未知、內部 source of truth 與公開權限
- 外部來源、存取日期、來源類型、品質與利益偏誤
- 競品／標竿觀察、替代方案、失敗案例與反證
- 使用的專業方法、skill、工具、skill 是否可用及其限制
- 2–3 個互斥選項；每項列適用條件、代價、風險與反例
- 推薦選項與理由，但不得替 owner 簽核
- owner 的 `approved`／`rejected`／`needs-evidence` 狀態、原話摘要、日期與影響
- 通過條件、未通過時回到哪個研究步驟

研究內容分為 `observed`、`inferred`、`decided`。未有來源的推論不得寫成事實；未經 owner 核准的推薦不得流入設計 brief 或實作 spec。

### 一次只完成一個共決問題

每次討論只提出當前依賴鏈上的一個問題。輸入固定為對話中一個螢幕內可讀的白話證據摘要、反證及 2–3 個具體選項；owner 回覆後先寫回決策紀錄並驗證一致性，再開下一題。不得把內部完整清冊當成必讀材料，也不得一次要求核准整套品牌、整套 UX 或整套 UI。

若 owner 否定全部選項，狀態記為 `needs-evidence`，研究者必須擴增樣本或重新定義問題，不能自行混合選項當答案。

### 研究使用最低樣本與飽和雙門檻

外部市場研究至少覆蓋四類樣本：直接競品、相鄰專業服務、替代行為、跨產業標竿。第一輪建立範疇與比較欄位，第二輪針對缺口與反證搜尋；只有連續兩輪都沒有新增高／中影響決策維度，且每個高／中影響項目都有來源、反例及網站映射時，才可標示飽和。

樣本數只作最低品質地板，不作完成上限：直接競品至少 8 個、相鄰專業服務至少 6 個、替代行為至少 5 類、跨產業標竿至少 6 個；每類至少保留 2 個失敗或不適用案例。所有網站樣本記錄 URL、存取日期、受眾語言、承諾、證據、offer 狀態、CTA、IA、視覺語法、風險與不可照抄處。

### skill 與工具依能力邊界配置

| 研究／驗證工作 | 主要 skill 或工具 | 正確用途 | 不可替代的專業或限制 |
|---|---|---|---|
| 多輪競品、跨產業、語言與來源研究 | `Search`（Exa） | 建立 workstreams、schema、去重、來源品質與反證；若 Exa 未連線，該外部研究單元暫停並明示連線缺口 | 不能只憑搜尋排名判定好壞，也不能替 owner 決定定位 |
| 網站與公開樣本實際檢視 | `browser:control-in-app-browser` | 檢查真實頁面、導覽、可見狀態、互動與截圖 | 不能取代真實受眾訪談或任務測試 |
| 藝術指導、主視覺、字體、版面與獨特性 | `frontend-design` | 先做品牌本位 brief、三方向、token／wireframe、模板感自評，再進 code | 不負責商業定位、UX 研究、可用性結論或 owner 核准 |
| 經核准方向需要點陣影像原型或正式資產 | `imagegen` | 建立或編修 bitmap 視覺；只在藝術方向與授權邊界核准後使用 | 不用來替代 art direction，也不把生成圖當客戶證據 |
| 本機任務、responsive、鍵盤與互動驗證 | `browser-use:browser` 或現有可重現瀏覽器 QA | 檢查 localhost 的實際行為與視覺 | 自動化通過不等於認知理解或真實使用者成功 |
| 前端效能研究 | `cloudflare:web-perf` | 量測 lab Core Web Vitals、網路鏈、layout shift 與資產成本 | lab 不得冒充 production field data |
| Cloudflare Pages／DNS／headers／部署研究 | `cloudflare:cloudflare`；需要 CLI 時才用 `cloudflare:wrangler` | 查核現有 hosting 與可回退部署方案 | 不因 skill 可用就改平台或新增 Worker |
| 後續提交與發布 | `github:yeet` 或 repo 現有 Git 流程 | 只在獨立實作 change 通過後確認 scope、commit、push／PR | 不在本研究 change 使用，也不能取代 Spectra 驗證 |

目前沒有已安裝且足以單獨承擔「使用者研究、服務設計、內容策略、無障礙人工稽核、法律判斷、SEO 策略或資安審查」的專用 skill。這些工作必須用對應專業方法、官方標準、第一方資料與人工判斷完成，並在 coverage map 標示 skill gap；不得拿 browser、Search 或 frontend-design 冒充。

### 研究完成後才建立可實作藍圖

轉入實作前必須同時存在：核准的網站角色與受眾、競品／語言結論、品牌與藝術方向、IA／內容模型、UX 任務、UI 系統、前端架構、assurance 契約、完整 decision log、未解風險與後續 change graph。任何高影響決策為 `needs-evidence`，或任何高／中影響專業沒有網站映射，研究 change 就不能宣告完成。

## Risks / Trade-offs

- [研究範圍持續膨脹] → 以「會改變哪個網站決策」作納入條件，並以雙輪飽和而非無限蒐集停止。
- [逐項討論過慢] → 每題限制為單一決策、一頁證據與 2–3 個互斥選項；不犧牲必要依賴順序。
- [skill 可用就被誤當適用] → 每份 dossier 同時記錄 skill 的用途、限制、缺口與不可替代專業。
- [既有草稿影響判斷] → 先做 provenance，將 production、草稿、規格與 owner 核准決策分層；不以完成勾選或畫面精緻度加權。
- [外部最佳實務壓過品牌與容量] → 每個建議都要列不適用案例，並回到 current business truth、公開權限與一人營運邊界。
- [研究完成但仍無法實作] → 最終整合必須輸出 design brief、頁面／元件範圍、release contract 與可獨立驗收的 change graph。

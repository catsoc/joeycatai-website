## Why

目前正式站與未提交改版草稿都把文科橘貓縮成可公開申請的「商業決策＋AI 工作流」顧問，與 2026-08-12 商業正本中的 S 訂閱、A 商業決策與證據回看、W 經營者 AI 共研，以及目前只有 S 公開加入的狀態不一致。前一輪也把通過建置與有限 QA 誤當成商業網站完成，缺少直接競品、替代方案、真實顧客任務、品牌辨識、production 成效與多學科風險的完整證據鏈。

## What Changes

- **BREAKING**：以 2026-08-12 現行商業正本重寫網站角色、資訊架構、服務狀態與 CTA；停止把 A／B 描述為隨時開放申請。
- 建立「內部正本 → 公開主張 → 頁面／元資料 → 驗收證據」的追溯關係，分開已成立、目前假說、待驗證與不可公開內容。
- 研究直接競品、相鄰顧問、替代方案與跨產業標竿，逐頁比較客群、承諾、證據、用語、IA、CTA、視覺與風險，不只收集靈感網站。
- 以訪客任務重建首頁、服務／參與方式、關於、證據、加入／候補、隱私與必要內容頁，定義每頁唯一工作及跨頁完整旅程。
- 建立源自文科橘貓品牌世界的視覺系統與真實內容資產，不沿用通用 SaaS／顧問模板；同時驗證繁體中文排版、手機、鍵盤、認知可及性與 reduced motion。
- 將內容策略、SEO、結構化資料、效能、隱私法遵、安全、可靠性、量測、可維護性與 web sustainability 納入同一套 production 驗收。
- 以依賴與風險拆成有限批次，逐批研究、規格、實作、本機 QA、production QA 與結果回看；任務勾選、建置成功或單次上線都不得單獨代表完成。
- 審核 `redesign-commercial-site-journey-and-interface` 草稿；只保留有證據支持的部分，其 15/15 不作為本變更的完成證明。

## Capabilities

### New Capabilities

- `commercial-truth-and-journeys`: 公開主張、服務狀態、證據揭露與訪客旅程必須能追溯到現行商業正本及可觀察需求。
- `brand-and-interface-quality`: 網站必須形成可辨識、非模板化且適合繁體中文、多裝置與輔助科技的品牌介面。
- `web-assurance`: 網站必須具備可量測的搜尋、效能、隱私、安全、可靠性、維護與 production 驗證門檻。

### Modified Capabilities

- `website`: 取代過期的一人公司六週旗艦、公開 A／B 申請與主題切換要求，改以現行 S／A／W 產品狀態、證據分層與正確入口為準。

## Impact

- 規格與研究：`openspec/specs/website/spec.md`、本變更的 proposal／design／delta specs／tasks，以及既有重疊 changes 的狀態判讀。
- 網站：`src/site.config.ts`、共用 layout／navigation／footer／components、所有公開 pages、styles、public assets、metadata 與表單入口。
- 驗收：Astro build、鍵盤與 responsive QA、真機／跨瀏覽器、WCAG 2.2、Core Web Vitals、搜尋與結構化資料、隱私／安全 headers、production smoke test、任務測試與最小量測。
- 外部系統：Cloudflare Pages／Analytics、Search Console、Google Form、公開網域與連絡管道；除非另有證據，不新增 CMS、資料庫、會員系統或重型追蹤。

## Why

目前公開網站把「商業決策、真實驗證、AI 工作流移交」綁成六週旗艦方案，並以「一人公司」作主要客群；但知識庫 2026-08-09 的最新產品工作圖已把它們拆成不同購買任務，且明確反證「所有服務都以 AI 工作流為核心」。網站正在把尚未驗證的產品假說說成已定案服務，連帶使品牌主張、關於我、申請表與結構化資料彼此漂移。

## What Changes

- 建立網站內容來源層級：商業正本、最新工作稿、已驗證案例、對外可公開主張各自標示，不讓過期 canonical 或單次價格訊號直接升格成網站事實。
- 將首頁與服務頁改按購買任務分流：一個昂貴而混亂的決策，以及一項高頻重複的 AI 工作流；能力遷移只保留為工作流案的試點／加購，不公開成第三項主產品。
- 移除未獲目前知識庫支持的六週旗艦、固定會議數、梯次容量與「所有案件都要移交工作系統」等主張。
- 重寫品牌主句、About 與服務方法，保留「在未知中共同找路」及證據／反證／共建，但只在工作流案件承諾獨立重跑與移交。
- 讓首頁、服務、申請頁、Google Form、隱私說明、SEO 描述與結構化資料使用同一組服務名稱、適配條件、完成定義與邊界。
- 以去識別化、可追溯的工作證據取代泛稱的能力宣告；不新增客戶名稱、推薦語、營收數字或未驗證成效。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `website`: 修改公開定位、服務資訊架構、About、申請流程、證據呈現、SEO 與外部 Google Form 的一致性要求。

## Impact

- Affected specs: `website`
- Affected code: `src/site.config.ts`, `src/pages/index.astro`, `src/pages/services.astro`, `src/pages/about.astro`, `src/pages/apply.astro`, `src/pages/privacy.astro`, `src/components/`, `src/layouts/`
- External systems: Google Forms、Cloudflare Pages、Google Search Console
- Internal sources: `C:\notes20260216\content\20-Business\_index.md` 與其列出的商業正本／工作稿，以及 `content\00-core` 的品牌與方法論文件

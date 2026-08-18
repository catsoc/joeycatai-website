# 研究單元 10：前端工程與 design-to-code

> Decision ID: `UNIT-10-FE-01`  
> 研究日期：2026-08-15  
> 狀態：`approved`（本 change 不修改 application code）

## 1. 研究契約

| 欄位 | 內容 |
| --- | --- |
| 問題 | 如何把核准的 UX、藝術方向與 claim governance 交給 Astro，而不把網站做成難維護的 CMS／component／animation 堆疊 |
| 現況 | `src/` 是 Astro 靜態站；服務正本在 `src/site.config.ts`；已有共用 layout／元件、robots、sitemap、JSON-LD、security headers 與 `npm run verify` |
| 驗證基線 | 2026-08-15 已執行 `npm run verify`：`astro check` 25 files、0 errors／warnings／hints；`astro build` 產生 7 個靜態頁面與 sitemap；僅有既存 Browserslist data notice |
| 外部依據 | [Astro content collections](https://docs.astro.build/en/guides/content-collections/)、[MDN responsive images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images)、[web.dev Core Web Vitals](https://web.dev/articles/vitals) |
| 限制 | 未在此 research change 引入新 dependency、CMS、analytics 或平台整合；以下是 ADR 與下游 implementation scope |

## 2. 三個技術方案

| 方案 | 內容 | 優點 | 風險／反證 | 結論 |
| --- | --- | --- | --- | --- |
| A. 現有 Astro pages + config | page-level Astro、服務資料放 `site.config.ts`、少量共用元件 | 最小變更、build／rollback 清楚、適合一人維護 | content／claim 可能散在 page；若繼續加頁會 drift | `rejected as long-term default` |
| B. Astro static + typed content／claim registry | 保留靜態輸出；把 service、proof、CTA、permission、更新日期拆成 typed data，再由頁面渲染 | 兼顧現有 deploy、可追溯 claim、可做 schema／content tests；不需要 CMS | 需要先定 schema 與 migration；不能把 type check 當內容真實性 | `approved` |
| C. Headless CMS／外部資料層 | 內容由 CMS、API 或第三方平台即時取回 | 非工程 owner 可更新、可支援多作者 | 增加帳號、權限、preview、cache、供應商依賴與 rollback；目前沒有內容頻率需求證明 | `rejected for now` |

## 3. ADR-10：採用 B，但先做最小遷移

**決策：** 下一個 implementation change 採用「Astro static + typed content／claim registry」。第一版不引入 headless CMS、不把 BMAC webhook 或付款資料接入網站。

### 目標元件邊界

| 邊界 | 責任 | 不應承擔 |
| --- | --- | --- |
| `site.config`／content data | site identity、service contract、navigation、contact、公開狀態 | 私密 capacity、未核准 claim、付款狀態的猜測 |
| `ServiceCard`／comparison | 讓訪客比較 fit、完成條件、not-fit | 做成可愛卡片而不顯示 boundary |
| `EvidenceItem` | 顯示 observed／inferred／decided／permission pending 與來源狀態 | 自動把文字變成 proof |
| `SectionHeading`／layout primitives | heading、landmark、spacing、responsive structure | 依頁面寫一套無法重用的 CSS |
| `CtaBand`／external link | 清楚描述下一步與離站／平台狀態 | 代替服務 fit、隱藏付款或跳轉 |
| form layer | client validation、server／external failure、accessible errors | 保存超出必要範圍的個資 |
| SEO／structured data | metadata、canonical、JSON-LD、sitemap、robots | 發布頁面不可見或不一致的 schema claim |

### 資產、字體與瀏覽器

- 優先使用自有、已授權或系統字體；若引入繁中字體，記錄授權、檔案大小、subset 與 fallback，不以外部 font request 破壞 LCP。
- 真實 artifact 先用 semantic HTML／text；圖片只在它增加證據或辨識時使用，並提供 alt／尺寸／預載策略。
- 以 evergreen browsers 的現代 HTML／CSS 為主；不為尚未觀察到的舊瀏覽器加入大型 polyfill。
- 使用 `prefers-reduced-motion`、`focus-visible`、`color-scheme` 時，需與 committed spec 對照，不讓文件要求的 theme switch 與 live UI 再次 drift。

## 4. 依賴、風險與 rollback

| 依賴／風險 | 防護 | 回退 |
| --- | --- | --- |
| typed content migration 破壞既有 routes | 先保留 route smoke test、每小批執行 `npm run verify` | 還原到 config-backed rendering；不改 deploy provider |
| proof／claim data 過期 | 每筆有 source、permission、review date；build 可檢查缺欄 | 退回 boundary-only copy 或隱藏 claim |
| 字體／圖片造成 LCP／CLS | local asset budget、width／height、field check | 系統字體與純文字 hero |
| 外部 BMAC／Discord 變更 | 外部連結與狀態 gate，不在第一版 import data | 移除 external CTA，保留社群說明 |
| committed spec 要求 theme switch，但 live privacy 文案說沒有 | 開獨立 spec drift change，不在本研究 change 內偷偷補功能 | 以 current live behavior 為准，交接時標為 blocker |

## 5. 驗收與 owner decision

`OWNER-DEC-2026-08-15-FE-B`：採用 B；任何下游 code change 都必須列出 data／component／route／test／rollback 範圍，並追溯至 `09` UI 與 `16` assurance。研究 change 不修改 `src/`，以既有 `npm run verify` 作 baseline。


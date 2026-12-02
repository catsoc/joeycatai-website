## 1. 專案骨架與 Cloudflare Worker

- [x] 1.1 依「Use C3 to scaffold an independent Astro Worker project」建立 `projects/yuanhong-tea/`，讓 Independent Astro Worker project 可從自己的目錄獨立安裝、測試、建置與部署；以子專案的 `package.json`、Worker entry、`wrangler.jsonc`、`npm run build` 與 `npx wrangler deploy --dry-run` 驗證。
- [x] 1.2 依「Serve static-first content through Workers Static Assets」設定 Astro 預建輸出與 Wrangler 靜態資產部署，V1 不新增 KV、D1、R2、Durable Objects 或 Workers AI binding；以 `wrangler.jsonc` 設定檢查、`npm run build` 與 `npx wrangler deploy --dry-run` 驗證輸出可被 Worker 接收。
- [x] 1.3 落實 Implementation Contract 的 Observable behavior 與 Commands and failure modes：子專案提供 install、dev、test、build、deploy／dry-run 指令，失敗會以非零狀態回報而不偽造完成；以 `npm run test`、`npm run build`、`npx wrangler deploy --dry-run` 和故意錯誤設定的 failure assertion 驗證。

## 2. TDD 領域與交易契約

- [x] 2.1 先寫測試再實作「Keep catalog content manually curated and source-bounded」與 Interface and data shape：TeaProduct 必須有 `id`、`name`、`description`、`storeUrl`、`sourceUrl`、`reviewedAt`，可選欄位有明確值才呈現；以 catalog validation tests 驗證核准資料可通過且來源邊界不把未審核聲稱當事實。
- [x] 2.2 先寫測試再實作 Invalid external checkout data is surfaced：缺欄位、空 URL、非 `https://myship.7-11.com.tw/` URL 都以商品 id 與欄位回報失敗，且不產生看似可用的 CTA；以 invalid-fixture tests 驗證非零失敗與錯誤訊息。
- [x] 2.3 先寫測試再實作 Clear external checkout CTA、Keep transaction processing on MyShip 與 No unsupported cart embedding：每個可購買茶品顯示 `前往賣貨便購買`、指向 `storeUrl`、說明結帳在 7-ELEVEN MyShip 完成，且不存在自有購物車、iframe、反向代理或未公開 API；以 rendered HTML assertions、連結目的地測試與 `rg` 靜態檢查驗證。
- [x] 2.4 先寫測試再實作 Core brand routes 與 Responsive semantic presentation 的路由／語意契約：`/`、`/tea`、`/story`、`/contact` 都有共用 header、單一 main、footer、可辨識標題與路由相關 CTA；以 route smoke tests、HTML parser／accessibility assertions 與鍵盤操作測試驗證。

## 3. 品牌頁面與內容實作

- [x] 3.1 依 Core brand routes 實作獨立的 Astro 共用版型、導覽、頁尾與四個核心路由；完成後每頁可讀、可導覽且不依賴既有 Joey Cat AI `src/pages/`；以第 2.4 項路由與語意測試及本機 render 檢查驗證。
- [x] 3.2 依 Source-bounded tea catalog 與「Keep catalog content manually curated and source-bounded」實作 TeaProduct catalog、茶品卡片與來源／檢視日期邊界；只有核准內容進入公開文案，且商品卡的 purchase action 與資料欄位一致；以第 2.1、2.2 項測試與內容 review note 驗證。
- [x] 3.3 依「Keep checkout on the official MyShip storefront」實作外部購買導引：網站只呈現商品資訊與明確的 MyShip 連結，不管理登入、購物車、金流、物流、訂單或庫存狀態；以第 2.3 項測試、瀏覽器外連 smoke test 與原始碼邊界 review 驗證。
- [x] 3.4 依 Responsive semantic presentation 實作桌機與手機的重排、圖片替代文字、焦點狀態、可用導覽與無水平溢出；以固定 desktop／mobile viewport、`scrollWidth <= clientWidth`、鍵盤操作與 route screenshots 驗證。
- [x] 3.5 依「Translate the visual reference into an original Yuanhong Tea system」建立元鴻茶業自己的視覺 token 與版型節奏：暖自然底色、大留白、克制茶綠／茶金、襯線中文展示層級、小型英文輔助標籤與攝影敘事可被辨識，但不使用 BESTEA logo、角色、文案、攝影或克隆版型；以核准素材 content review 與整頁視覺檢查驗證。

## 4. 里程碑與持續視覺 QA

- [x] 4.1 依「Use test-first implementation with recurring full-page visual gates」建立每個主要 UI 里程碑的 test-first 與 review note 流程；測試契約先於對應頁面／元件，視覺缺陷會回到修正而不標記 ready；以 git／檔案時間順序、測試輸出與 review note 驗證。
- [x] 4.2 完成 Milestone full-page visual review：在版型／首頁、茶品／購買引導、故事／聯絡流程三個里程碑各捕捉完整 desktop 與 mobile 頁面，記錄 viewport、finding、fix、pass 或 return-for-fix；以 screenshot evidence index 與人工核對驗證。
- [x] 4.3 完成 Visual review checks whole-screen usability：每次 review 都檢查品牌層級、字體、圖片處理、間距節奏、對齊、換行、CTA、focus、對比與水平溢出；以桌機／手機整頁截圖 checklist 驗證，任何遮擋或失衡都必須重拍。
- [x] 4.4 完成 Reference-informed visual direction remains original 的視覺反方檢查：浮動促銷、聊天元件、密集 overlay 或裝飾不得搶走故事與購買 CTA；以整頁截圖標記遮擋／競爭元素並完成修正後雙 viewport 複查。

## 5. 交付、部署與內容閘門

- [x] 5.1 依 Acceptance criteria 完成全套自動化驗收：SDD 的 `spectra analyze build-yuanhong-tea-site --json` 與 `spectra validate build-yuanhong-tea-site` 無 Critical／Warning，子專案 tests、build、`wrangler check` 或等價部署 dry-run 全部通過；以固定 CLI 輸出與 artifact review note 驗證。
- [x] 5.2 依 Risks / Trade-offs 做交付前風險檢查：重新確認 MyShip URL、易變商品內容、C3／Astro／Wrangler 版本、未核准品牌素材與 V1 無 binding 邊界；以來源／內容 review、lockfile、`wrangler.jsonc` 與 failure-path smoke test 驗證。
- [x] 5.3 依 Migration Plan 建立獨立 Worker preview、對應 source commit 與可回退版本，確認既有 joeycatai.com 部署與公開內容不變；以 preview smoke test、deployment record、rollback rehearsal 或明確的未執行狀態記錄驗證。
- [ ] 5.4 依 Open Questions 完成正式品牌名稱、賣場／系列名稱、logo、攝影、文案與可公開檢測／產地敘述的核准閘門；以元鴻茶業 content approval record 驗證，未核准項目不得進 production copy。
- [x] 5.5 完成 Delivery visual gate：逐一開啟所有 public routes，在 desktop 與 mobile 各看完整頁面，並通過最後一次全站 visual review；以 `/`、`/tea`、`/story`、`/contact` 共八張整頁證據、console／overflow 檢查、automated tests、build 與 Worker dry-run 一併驗證，未解視覺 finding 不得標記 ready。

## 6. 專案目錄分離與 Cloudflare 連續性

- [x] 6.1 依「Relocate Yuanhong Tea as a sibling project without changing Cloudflare identity」建立安全搬移基線：解析並確認來源 `C:\joycatai-website20260222\joeycatai-website\projects\yuanhong-tea` 與目標 `C:\joycatai-website20260222\yuanhong-tea` 都位於指定父目錄、目標不存在，記錄排除 `node_modules` 後所有檔案的 SHA-256、完整目錄檔案數／總大小、`wrangler.jsonc` Worker 身分與最新遠端 deployment；以路徑斷言、雜湊清單及唯讀 Wrangler 查詢驗證，任一條件不符即停止且不覆寫資料。
- [x] 6.2 完成 Independent Astro Worker project 的同磁碟完整目錄搬移，讓元鴻茶網站只存在於 `C:\joycatai-website20260222\yuanhong-tea` 且 joeycatai.com repo 不再包含或列出其 untracked 程式；保留 `.wrangler`、lockfile、部署證據及所有專案檔案，以來源不存在、目標存在、檔案清單、SHA-256、完整目錄檔案數與總大小基線一致驗證。
- [ ] 6.3 完成 Relocation preserves Cloudflare deployment identity 與現行操作入口更新：把 repo 內非歷史性的 `projects/yuanhong-tea` 路徑參照改為同層新路徑，並從新目錄通過 `npm test`、`npm run check`、`npm run build`、`npx wrangler deploy --dry-run`、唯讀 deployment 比對及 joeycatai.com 的相關驗證；最新遠端 deployment 身分必須與搬移前相同，且不得執行 production deploy。

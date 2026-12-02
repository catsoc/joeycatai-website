## Context

既有 repo 是服務 joeycatai.com 的 Astro 靜態網站，根目錄已有自己的建置、部署與未提交變更。元鴻茶業的新站需要能獨立 vibe coding、測試與部署，不應和既有網站的公開內容、Git 工作樹或建置入口混在一起。網站最初建立在 `projects/yuanhong-tea/`，現在要完整搬到同層的 `C:\joycatai-website20260222\yuanhong-tea`。

使用者指定以 Cloudflare CLI／Worker 生態建立新站。Cloudflare 目前的 C3 可直接建立 Astro Worker 專案，Workers Static Assets 也能在同一個 Worker 部署靜態檔案與未來的邊緣邏輯。元鴻茶業目前的交易則由 7-ELEVEN 賣貨便處理，因此 V1 不需要自建金流或訂單後端。

## Goals / Non-Goals

**Goals:**

- 建立可獨立安裝、開發、測試、建置與部署的 Astro + Cloudflare Worker 子專案。
- 讓元鴻茶專案在實體目錄與 Git 邊界上和 joeycatai.com repo 分離，同時維持既有 Cloudflare Worker 身分與線上部署不變。
- 以可核准的品牌內容與茶品資料呈現元鴻茶業，並提供清楚的賣貨便購買入口。
- 以 TDD 驗證路由、內容邊界、外部購買連結與基本可及性。
- 在主要 UI 里程碑、響應式調整與交付前，以桌機／手機整頁截圖進行視覺檢查並記錄修正。

**Non-Goals:**

- V1 不建立自有購物車、金流、訂單、庫存、會員或後台。
- V1 不逆向呼叫、同步或 iframe 嵌入賣貨便的購物車與結帳狀態。
- V1 不使用 KV、D1、R2、Durable Objects 或 Workers AI；沒有實際需求時不增加 Cloudflare binding。
- 不修改既有 joeycatai.com 的 `src/`、根目錄部署設定或既有公開內容。
- 不因本機目錄搬移執行 production deploy、建立新 Worker、修改網域或清除遠端部署版本。

## Decisions

### Use C3 to scaffold an independent Astro Worker project

使用 `npm create cloudflare@latest -- projects/yuanhong-tea --framework=astro` 建立新子專案，保留 C3 產生的 Cloudflare Astro 整合、Worker 入口、`wrangler.jsonc` 與 package scripts。C3 目前預設建立 Workers 專案；只有指定 `--platform=pages` 才走 Pages 路徑。

替代方案是直接複製現有 Astro app 或把新站做成既有 app 的 route。這會讓兩個品牌共用內容、部署與依賴邊界，增加 vibe coding 時誤改既有網站的風險，因此不採用。

### Relocate Yuanhong Tea as a sibling project without changing Cloudflare identity

將完整的 `projects/yuanhong-tea/` 目錄在同一磁碟內移到 `C:\joycatai-website20260222\yuanhong-tea`，保留 `package.json`、lockfile、`wrangler.jsonc`、部署證據、`.wrangler` 本機狀態與其他專案檔案。由於目前整個子專案尚未被 joeycatai.com repo 追蹤，搬移前記錄排除 `node_modules` 後所有檔案的 SHA-256、完整目錄檔案數／總大小、Wrangler 設定中的 Worker 身分與最新遠端 deployment；搬移後以相同清單與唯讀遠端查詢比對。整個流程只允許 deployment dry-run，不執行 production deploy。

替代方案是複製到新目錄後保留舊副本，或重新用 C3 建立專案。前者會留下兩套可被誤改／誤部署的來源，後者可能產生不同 Worker 設定，因此不採用。

### Serve static-first content through Workers Static Assets

網站以 Astro 預先產生內容，使用 Worker 的 Static Assets 部署；只有未來明確加入 API 或邊緣邏輯時才讓 Worker 先處理指定路由。V1 不配置資料庫或其他 binding。

替代方案是保留 Cloudflare Pages。Pages 也能部署 Astro，但不符合使用者希望以 Worker／C3 作為新子專案入口的方向；此站目前又沒有需要 Pages Functions 的動態功能。

### Keep checkout on the official MyShip storefront

茶品資料中的購買入口使用經核准的賣貨便賣場 URL。網站只呈現商品卡與外部連結，瀏覽器直接前往賣貨便完成登入、購物車、金流與物流流程。未取得官方 API 或嵌入元件前，不建立 iframe、隱藏代理、逆向 API 或自有購物車。

這保留交易責任與個資處理在原平台，也避免賣貨便頁面或登入流程變更時，網站產生看似可用但實際不能結帳的假購物車。

### Keep catalog content manually curated and source-bounded

V1 使用明確的茶品資料結構，保存商品名稱、敘述、圖片、購買 URL、可選的價格／庫存標示、來源 URL 與檢視日期。價格、庫存、農藥檢測與產地等易變或需負責任的內容，只有在元鴻茶業核准或有可回查來源時才公開。

替代方案是直接爬取賣貨便 HTML 作為即時商品 API。這會依賴未承諾的頁面結構，也可能把登入、庫存或平台個資邏輯帶進新站，因此不採用。

### Translate the visual reference into an original Yuanhong Tea system

使用者提供的 BESTEA 參考站以實際整頁桌機／手機畫面作為視覺方向參考。可借鑑的是編排原則，不是品牌資產或像素樣式：高級而安靜的編輯感、暖象牙白底色與大量留白、深茶綠內容區塊、低飽和茶金導覽／細節、襯線中文展示標題、克制的無襯線內文與小型英文標籤，以及由大幅攝影、故事段落、產品集合、茶景橫幅和服務承諾組成的節奏。

元鴻茶業的實作 SHALL 以自己的核准 logo、茶園／茶湯／產品素材與品牌故事重新組合；不得複製 BESTEA 的 logo、角色插畫、文案、攝影、元件外觀或逐區塊版型。每個場景以一個主要 CTA 為原則，購買 CTA 明確寫出前往賣貨便，不用浮動優惠視窗或聊天元件遮擋內容。精確色值、字體、圓角、框線與間距 token 留到素材到位後的視覺里程碑決定，並以整頁截圖檢查其在桌機／手機上的層次、呼吸感與可讀性。

### Use test-first implementation with recurring full-page visual gates

先寫測試再完成對應頁面與元件。測試涵蓋路由存在、品牌內容、外部購買連結、無自有購物車承諾與基本可及性。每個主要里程碑都要以整頁截圖檢查桌機與手機，至少檢查版型／首頁、茶品／購買引導、故事／聯絡頁與交付候選版；視覺檢查未通過時，狀態不得標記為 ready。

## Implementation Contract

### Observable behavior

- 新子專案能從自己的目錄啟動開發伺服器、執行測試、產生建置輸出，並以 Wrangler 做部署前檢查。
- 元鴻茶專案只存在於 `C:\joycatai-website20260222\yuanhong-tea`；舊的 `projects/yuanhong-tea/` 不再存在，joeycatai.com repo 不再包含或把元鴻茶網站程式列為 untracked 內容。
- 搬移前後的 Worker 名稱、Wrangler 部署設定與最新遠端 deployment 身分一致，且搬移過程不建立新的 production deployment。
- 首頁提供元鴻茶業品牌介紹、精選茶品與購買 CTA；茶品頁提供可核准的茶品資訊；故事／聯絡頁提供品牌脈絡與官方聯絡入口。
- 每個可購買茶品都提供清楚的賣貨便外部連結；網站不顯示或模擬一個由網站自己管理的購物車數量與結帳狀態。
- 桌機與手機畫面沒有水平溢出，主要標題、茶品資訊、CTA、圖片與頁尾在合理視窗內可讀且不互相遮擋。

### Interface and data shape

目錄資料 SHALL 使用等價於以下欄位的結構：

```ts
type TeaProduct = {
  id: string;
  name: string;
  description: string;
  image?: string;
  storeUrl: string;
  priceLabel?: string;
  availability?: 'available' | 'out-of-stock' | 'unknown';
  sourceUrl: string;
  reviewedAt: string;
};
```

`storeUrl` 必須是核准的 `https://myship.7-11.com.tw/` URL；缺少或格式錯誤的購買 URL 必須在測試／建置階段被指出，不得安靜產生無效 CTA。

### Commands and failure modes

- 子專案必須提供開發、測試與 production build scripts，並提供 C3／Wrangler 產生的 deploy script 或等價的 `wrangler deploy` 入口。
- `npm run build`、測試或 `wrangler check` 失敗時，交付狀態為未完成；不得以只通過視覺截圖取代失敗的自動化驗證。
- 搬移前若目標目錄已存在、來源與目標不在指定父目錄內、Cloudflare 身分無法讀取或檔案雜湊無法對上，流程必須停止且保留唯一可用來源，不得刪除或覆寫任一副本。
- 賣貨便暫時無法連線時，品牌網站仍可呈現已建置的內容；點擊外部 CTA 後由賣貨便處理其自身錯誤，網站不得偽造已加入購物車或已完成訂單。
- 視覺檢查發現溢出、遮擋、不可讀文字、錯誤換行、失衡留白或品牌素材未核准時，該里程碑必須回到修正狀態。

### Acceptance criteria

- SDD artifacts 通過 `spectra analyze build-yuanhong-tea-site --json` 的 Critical／Warning 檢查，並通過 `spectra validate build-yuanhong-tea-site`。
- TDD 測試在對應程式碼完成前先存在，並覆蓋上述路由、資料欄位、CTA、交易邊界與可及性行為。
- 子專案的 build、tests、`wrangler check` 與部署 dry-run 通過。
- 從新路徑執行完整驗證，排除 `node_modules` 後的檔案雜湊及搬移瞬間的完整目錄檔案數／總大小與搬移前一致，且唯讀 Wrangler deployment 查詢顯示最新遠端版本未因搬移而改變。
- 每個主要里程碑都有桌機與手機整頁視覺證據，以及記錄發現、修正與結果的 review note；交付前再做一次全站檢查。

## Risks / Trade-offs

- [賣貨便 URL、商品庫存或頁面規則變更] → 保留來源 URL／檢視日期，採外部導向並在視覺／內容 review 時重新確認；不建立脆弱的同步器。
- [C3／Astro／Wrangler 模板版本漂移] → 版本鎖定於子專案，保留 C3 產生的設定，並把 build、`wrangler check` 與 dry-run 納入驗證。
- [品牌內容或檢測敘述未獲核准] → 使用資料來源欄位與內容核准閘門，未核准內容不進 production copy。
- [Worker 對純靜態站增加部署概念] → V1 只使用 Static Assets，不引入 binding；未來需要動態功能時再以明確 change 擴充。
- [視覺判斷被自動化測試漏掉] → 固定在里程碑與交付前看整頁桌機／手機截圖，視覺未通過不得宣稱完成。
- [搬移後仍有指令、文件或測試指向舊路徑] → 全 repo 搜尋 `projects/yuanhong-tea`，只保留明確標示為歷史紀錄的文字；現行操作入口全部改用同層新路徑。
- [誤把本機目錄調整當成重新部署] → 搬移期間只允許唯讀 deployment 查詢與 `wrangler deploy --dry-run`，以搬移前後 deployment 身分相同比對證明線上狀態未變。

## Migration Plan

網站已先在 `projects/yuanhong-tea/` 建立並以獨立 Worker 名稱完成預覽驗證。目錄分離時，先記錄檔案雜湊、設定與最新遠端 deployment，再把完整目錄移到 `C:\joycatai-website20260222\yuanhong-tea`，更新現行路徑參照，最後從新目錄執行 tests、build、部署 dry-run 與唯讀 deployment 比對。若搬移驗證失敗，停止後續操作並以尚存的唯一完整目錄修復；不得為了修復而建立新 Worker 或改動線上版本。既有 joeycatai.com 的部署不變，正式網域、品牌素材與對外文案仍於交付前由元鴻茶業核准。

## Open Questions

- 對外標題是否以「元鴻茶業」為正式品牌名稱，並把現有賣場標題「元鴻茶間」作為通路／系列名稱，需在 production copy review 確認。
- 元鴻茶業需提供可公開使用的品牌標誌、茶園／茶湯照片與最終文案；未提供前只使用已核准或明確標示來源的素材。

## Why

元鴻茶業目前主要依賴 7-ELEVEN 賣貨便完成交易，已有下單入口，但缺少能完整呈現茶品故事、品牌氣質與選購引導的獨立網站。這個 change 要在不重複金流與訂單責任的前提下，建立一個可持續 vibe coding 與視覺迭代的獨立專案；現有實作也要從 joeycatai.com repo 內移到同層目錄，避免兩個網站繼續共用版本控制邊界。

## What Changes

- 將現有 `projects/yuanhong-tea/` 搬到 `C:\joycatai-website20260222\yuanhong-tea`，成為與 joeycatai.com repo 同層且可獨立運作的網站專案。
- 搬移時保留既有 Cloudflare Worker 名稱、設定、部署紀錄與回退能力；不因目錄調整建立新 Worker 或觸發 production deploy。
- 建立元鴻茶業的品牌首頁、茶品展示、品牌／茶故事、購買引導與聯絡資訊。
- V1 以商品展示與「前往賣貨便購買」為交易入口；不把賣貨便原生購物車當成可嵌入功能。
- 以 SDD 規格作為實作契約，採 TDD 先建立可驗收測試，再實作頁面與元件。
- 將桌機與手機整頁視覺檢查納入每個主要 UI 里程碑、響應式調整與交付前驗收，持續修正品牌視覺、層次、設計感與間距。

## Non-Goals (optional)

- 不在 V1 建立新的金流、訂單、庫存或會員系統。
- 不逆向重建或自行同步賣貨便的購物車與結帳狀態。
- 未取得 7-ELEVEN 官方 API／嵌入元件前，不承諾 iframe 或原生購物車嵌入。
- 不修改既有 joeycatai.com 的公開頁面與服務內容。
- 不在本次目錄搬移中重新建立、重新命名或刪除既有 Cloudflare Worker、網域、route 或 production deployment。

## Capabilities

### New Capabilities

- `yuanhong-tea-brand-site`: 元鴻茶業獨立品牌網站與茶品內容展示。
- `myship-checkout-link`: 從網站清楚導向元鴻茶業既有賣貨便賣場完成購買。
- `responsive-visual-quality`: 以桌機／手機整頁視覺檢查維持可讀性、層次、間距與品牌一致性。

### Modified Capabilities

（無）

## Impact

- 元鴻茶專案實體路徑由 `projects/yuanhong-tea/` 改為 `C:\joycatai-website20260222\yuanhong-tea`；原路徑移除。
- 新增本 change 的 specs、design、tasks 與 verification 文件。
- 使用既有 Astro 生態，但新子專案需有自己的執行與驗證入口。
- 既有 `wrangler.jsonc`、package lock、部署證據與本機 `.wrangler` 狀態隨專案完整保留；Cloudflare 遠端資源身分不變。
- 外部依賴為元鴻茶業提供／核准的品牌內容、圖片、茶品資料，以及 7-ELEVEN 賣貨便公開賣場連結。

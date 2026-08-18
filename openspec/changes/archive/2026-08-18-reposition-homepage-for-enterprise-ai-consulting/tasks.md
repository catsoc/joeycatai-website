## 1. 首頁主訊息改版

- [x] 1.1 依「首頁先講企業痛點，再講價值主張」更新 `src/pages/index.astro` 的 hero 文案，讓「首頁展示重點內容」先呈現企業痛點與價值主張
- [x] 1.2 依「首頁主 CTA 服務企業，次 CTA 保留次要入口」調整 `src/pages/index.astro` 的按鈕文案與連結，滿足「首頁提供主要與次要行動入口」

## 2. 首頁結構與描述對齊

- [x] 2.1 依「精選專案與最新文章改為信任證據」重排 `src/pages/index.astro` 的首頁區塊順序，讓「首頁展示重點內容」以企業敘事為主、內容區塊為輔
- [x] 2.2 依「以最小範圍完成首頁定位轉向」更新 `src/site.config.ts` 與首頁 metadata，讓「網站提供 SEO 與分享資訊」反映企業 AI 導入定位

## 3. 驗收與收尾

- [x] 3.1 手動檢查首頁第一屏、CTA 與 supporting sections 是否符合 proposal、design 與 specs 的定位
- [x] 3.2 執行 `npm run verify`，確認首頁改版未破壞既有檢查與建置

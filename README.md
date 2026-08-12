# 文科橘貓官方網站

Astro 靜態網站，部署於 Cloudflare Pages。正式網址固定為 `https://www.joeycatai.com`。

## 本機驗證

```sh
npm run verify
```

## 正式公開頁面

- `/`
- `/services`
- `/about`
- `/apply`
- `/privacy`

`/contact` 由 Cloudflare Pages 的 `public/_redirects` 永久轉到 `/apply`。Blog、Projects、Tags、RSS 與 llms.txt 目前不在正式網站範圍。

## 申請表設定

正式 Google Form 已建立、公開並核對為目前兩項購買任務；作答網址與已驗證的表單模型集中在 `src/site.config.ts`。如日後更換表單，可在 Cloudflare Pages 用環境變數一起覆寫：

```text
PUBLIC_APPLICATION_FORM_URL=https://forms.gle/...
PUBLIC_APPLICATION_FORM_MODEL=two-purchase-tasks-v1
```

只接受 `https://forms.gle/` 或 `https://docs.google.com/forms/`。網址無效或模型版本與網站不相符時，申請頁會顯示「尚未開放」與 Email 備援，不會輸出舊表單或假連結。

## 數據的單一職責

- Cloudflare Web Analytics：彙總流量與網站效能。
- Google Search Console：索引、搜尋曝光、查詢與點擊。
- Google Form 回覆數：已送出申請的正式數量。

網站沒有載入 GA4、廣告像素、自訂轉換資料庫或行銷 Cookie。

## 帳號端部署設定

下列設定不寫死在程式碼，正式上線時必須在對應帳號確認：

- Cloudflare Pages：啟用 Web Analytics，確認最新 deployment 成功。
- Google Search Console：建立網域資源、以 DNS TXT 驗證，提交 `https://www.joeycatai.com/sitemap-index.xml`。
- Dynadot：保留現有 Zoho MX，將裸網域以 301 轉到 `https://www.joeycatai.com`。
- Google Forms：正式申請表已發布；日後只需檢查回覆與維持表單公開。

本版不需要 Cloudflare Worker、Wrangler、後端 API、資料庫或會員系統。

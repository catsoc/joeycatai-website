# 商業網站底層架構

這個網站把不常變的核心與尚未定案的商業內容分開，避免換方向時重做整站。

## 三層邊界

1. **Stable kernel**：Astro layout、SEO、可及性、安全 headers、route／redirect、CSS tokens、Cloudflare 建置與測試；不隨商業方向改變的介面文字集中在 `src/foundation/ui-labels.ts`。
2. **Active content pack**：`src/commercial/current.ts` 只選擇一個 `src/content-packs/` 內容包；品牌、方案、證據、FAQ、CTA、聯絡、隱私與所有公開頁面文案由內容包提供。
3. **Optional modules**：resources 以外的案例、定價、電子報、分析、預約、付款、會員、搜尋與 CMS 預設關閉。啟用前必須補 owner、routes、evidenceRef、acceptance 與獨立 Spectra change。

## 如何換商業方向

1. 若只是改目前文字，只編輯 `src/content-packs/solo-business.ts`；不要到 `.astro` 頁面補文案。
2. 若是換一個商業方向，複製現有 content pack 成新檔，保留 `schemaVersion: 1`，再到 `src/commercial/current.ts` 更換唯一 selector。
3. 先維持 `stage: 'exploratory'`，只填有來源、可公開的內容；不要加入假案例、假推薦或未驗證成果。
4. 執行 `npm run verify:architecture` 做快速檢查，再執行 `npm run verify:stop`。只有完整通過才可進入 preview／production 發布。

## 如何啟用選配模組

1. 為案例、定價、電子報、分析、預約、付款、會員、搜尋或 CMS 建立獨立 Spectra change，先寫清楚用途、資料來源、隱私邊界與驗收。
2. 實作與測試完成前保持 `{ status: 'disabled' }`。
3. 最後才改為 `enabled`，並同時填入 `owner`、`routes`、`evidenceRef` 與可直接執行的 `acceptance` 命令；少任何一項，架構 gate 都會失敗。

## Stop 與人工品質閘門

`.claude/settings.json` 已解除 `.gitignore`，下一次經明確授權的 commit 必須和 adapter 一起納入；Stop hook 和人工操作共用 `npm run verify:stop`。adapter 忽略外部傳入的 cwd，只在本 repo 根目錄以固定 npm CLI、無 shell 執行；若 hook 回報失敗，依訊息修正並手動重跑此命令，不要略過、縮短或另做完成判準。`stop_hook_active=true` 時 adapter 直接結束，避免無限循環。

`verify:stop` 只判斷目前 repo／artifact 是否可發布，不依賴網路。完成 Cloudflare 發布後必須另跑 `npm run verify:deployed`，驗證 Worker、正式站與 deployment record 的 `dist` 雜湊一致。

頁面保留語意結構與元件組合，不建立任意 section renderer。架構測試禁止公開 renderer 直接嵌入繁體中文文案；跨兩頁以上且結構真的相同時才抽共用元件。

# Cloudflare 發布與回退

正式站使用 Cloudflare Pages；Worker custom hostname 不是正式來源。每次 production 發布前後都要更新 `ops/deployments/production.json`。

## 發布前

1. 執行 `npm run verify:stop`。
2. 執行 `npm run evidence:dist`，將輸出的 SHA-256 寫入 deployment record 的 `distManifestSha256`；這個值綁定排序後的路徑與每個檔案內容。
3. 記錄目前 production deployment ID，將它保留為新的 `previousVerifiedDeploymentId`。
4. 先部署 Worker／Pages preview，執行 `npm run test:worker-preview`，再跑公開路由、SEO、header 與瀏覽器 smoke test。

## 發布後

1. 將 Worker version、Pages preview／production ID、上一個 verified production ID、SHA-256 與驗證時間寫入 record；確認 current 不等於 previous。
2. 執行 `npm run verify:deployed`，同時驗證 Worker preview、`https://www.joeycatai.com` 與 record 對目前 `dist/` 的精確雜湊；任何一步失敗都不算發布完成。
3. DNS、Search Console 與正式 deployment 分開記錄；其中一項未驗證時不可用另一項代替。

## 回退

如果正式 probes 或主要頁面失敗，立刻在 Cloudflare Pages 將 production 回退到 `previousVerifiedDeploymentId`，再重跑 `npm run test:production`。回退完成前不修改 DNS；若 Cloudflare 帳號沒有 apex zone 權限，只記錄 blocked，不猜測或覆寫外部 DNS。

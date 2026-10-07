## Why

目前公開網站已有可用內容與 Cloudflare 部署，但商業目的仍可能調整；若版面、服務文案、導流方式與基礎設施繼續互相綁死，後續每次改方向都容易牽動全站並破壞已驗證行為。現在需要先固定一個不依賴特定商業模式的網站核心，讓目前內容可以保留、未來內容可以替換，且每次變更都有測試與回退證據。

## What Changes

- 建立「穩定核心／可替換內容包／選配功能」三層契約，將品牌、導覽、方案、證據、CTA 與外部連結從頁面組合中分離。
- 建立具型別與執行期驗證的商業網站設定，允許在 `exploratory` 狀態下保留現況，但禁止未核准的案例、價格、成果或功能被誤發布。
- 建立可增量擴充的區塊與功能 registry；新商業目的透過加入或替換模組完成，不複製核心 layout、SEO、路由、安全與部署邏輯。
- 建立共用的品質與發布閘門：架構邊界測試、完整 release gate、可版本控制的 Claude Code Stop hook，以及可查核的 Cloudflare deployment／rollback 紀錄。
- 以 TDD 驗證設定契約、模組邊界、公開輸出與失敗情境；先寫失敗測試，再加入最小實作。

## Capabilities

### New Capabilities

- `commercial-foundation-kernel`: 定義目的未定時的穩定核心、可替換內容包、選配模組與安全發布規則。
- `quality-release-gate`: 定義本機驗證、Stop hook、部署證據與回退能力的共同完成條件。

### Modified Capabilities

<!-- 本 change 不改變目前公開頁面的商業主張；現有內容會先作為可替換的預設內容包。 -->

## Impact

- 主要影響 `src/foundation/`、`src/content-packs/`、`src/commercial/`、共用元件／頁面組合、`tests/`、`scripts/`、`.claude/settings.json` 與維運文件；`src/site.config.ts` 與 `src/data/marketing.ts` 只保留相容轉接。
- 不新增後端、會員、付款、CMS 或新的外部資料收集；Cloudflare Pages 仍是正式站，Worker 仍只作 preview。
- 舊路由、SEO、安全 headers 與已上線 redirect 必須保持相容，任何正式部署仍須保留上一個可回退 deployment。

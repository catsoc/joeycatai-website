## Context

網站目前已能靜態建置並由 Cloudflare Pages 正式發布，但商業內容分散在設定、資料檔與頁面字串中；目前服務定位一旦調整，維護者仍要理解多個 Astro 頁面。另一方面，`verify:release` 已能驗證建置、SEO、Worker 與瀏覽器行為，卻沒有跨代理共用的架構契約，也沒有 Stop hook 強制在工作結束前重跑。

## Goals / Non-Goals

**Goals:**

- 讓目前公開內容成為可替換的 content pack，而不是核心架構本身。
- 以一個具型別與執行期檢查的入口選擇 content pack、商業階段與選配模組。
- 讓頁面負責組合與語意結構，文案、CTA、方案與公開聲稱由 content pack 提供。
- 讓 Claude Code、其他代理與人工維護者共用同一個可重跑品質 gate。
- 用版本化 deployment record 保留正式版本與 rollback target。

**Non-Goals:**

- 不決定最終商業定位、價格、案例策略或轉換工具。
- 不建立 CMS、後端、付款、會員、預約或分析系統。
- 不把所有視覺細節抽象成通用頁面生成器，也不要求一個 hook 取代程式審查。

## Decisions

### 穩定核心只依賴單一 active content pack

新增 `CommercialContentPack` 契約與 `defineCommercialContentPack()`。目前文案搬入一個具名 content pack，`src/commercial/current.ts` 是唯一選擇入口；layout、SEO、元件與頁面只讀取此入口。選擇新方向時替換入口或新增 content pack，不複製核心。保留短期相容 re-export 僅供漸進遷移，架構測試禁止新增頁面依賴舊入口。

相較於建立通用 CMS，這個方案沒有外部服務、資料遷移與編輯介面成本；相較於維持散落常數，它能用 TypeScript 與測試固定邊界。

### 選配模組採 fail-closed registry

content pack 明確宣告 `stage: exploratory | defined` 與固定 module registry。選配模組預設 `disabled`；只有 `enabled` 項目同時提供 owner、routes、evidence reference 與 acceptance command 才能通過驗證。資源系統是目前唯一已啟用內容模組；案例、定價、電子報、分析、預約、付款、會員、搜尋與 CMS 維持關閉。

這比用缺少欄位推測功能是否存在更安全，也讓未來模組可以獨立新增 Spectra change。

### 頁面組合與商業內容分離

頁面保留 HTML 語意、區塊順序與元件組合；品牌名、SEO 文案、區塊標題／說明、方案、證據、FAQ、CTA、聯絡、隱私與頁尾內容移入 active content pack。共用基礎設施字串（例如無障礙操作文字）集中在 `src/foundation/ui-labels.ts`，公開 renderer 不直接嵌入繁體中文文案。

不建立動態 section renderer：目前頁面數量少，顯式 Astro 組合較容易讀、測與局部修改。

### 一個 deterministic gate 同時服務 Stop hook 與人工操作

新增 `npm run verify:architecture` 與 `npm run verify:stop`。後者依序執行 release gate、架構契約與此 Spectra change 的驗證。`.claude/settings.json` 不再被忽略，提交本 change 時必須和 Node adapter 一起納入；`Stop` command hook 只呼叫該 adapter。adapter 從 stdin 讀取官方 Stop JSON，忽略不可信的 cwd，只在本 repo 根目錄以固定 npm CLI 且 `shell: false` 執行 `verify:stop`。`stop_hook_active=true` 時直接結束；成功保持安靜，失敗輸出 `hookSpecificOutput.additionalContext` 要求代理修正。

選擇 command hook 而非 prompt／agent hook，因為完成條件可由確定性命令判斷，且跨平台 Node exec form 不依賴 shell quoting。Stop hook 只整合 Claude Code；其他工具仍以 `npm run verify:stop` 使用同一 gate。

### Deployment record 是回退契約的一部分

使用版本化 JSON 記錄 schema version、環境、production URL、source revision、可重算的 dist manifest SHA-256、Worker preview version、目前 Pages deployment ID、上一個已驗證 rollback deployment ID、驗證時間與執行命令。格式錯誤、雜湊無效、ID 相同或 rollback 欄位空白時架構測試失敗；`npm run verify:deployed` 另把 Worker／production probes 與目前 `dist/` 精確雜湊組成發布後 gate。記錄不宣稱已實際演練 DNS 或外部平台回退。

## Implementation Contract

- **Behavior**：目前公開頁面、redirect、SEO、安全 headers 與視覺結果保持相容；商業資料由 active content pack 提供。未符合契約的 pack 在 build／test 階段明確失敗。
- **Content interface**：`CommercialContentPack` 至少包含 `schemaVersion: 1`、唯一 `id`、`stage`、`site`、`pages`、`offers`、`faq`、`claims` 與固定 `modules`。每個公開 claim 必須是 `verified` 並含非空 source reference；`exploratory` 不代表可以自動發布未驗證內容。
- **Module interface**：module 值是 `{ status: 'disabled' }` 或 `{ status: 'enabled', owner, routes, evidenceRef, acceptance }`。未知 module、空欄位或啟用但無驗收命令皆為錯誤。
- **Gate interface**：`npm run verify:architecture` 只做 repo 契約檢查；`npm run verify:stop` 是停止前完整本機 gate；`npm run verify:deployed` 是發布後 preview／production／artifact gate。任何子命令失敗都回傳非零。
- **Hook interface**：Stop adapter 接受官方 JSON stdin。首次失敗以合法 JSON additional context 要求繼續；`stop_hook_active=true` 時不再阻擋，避免循環。輸入無效或 gate 無法啟動時視為失敗並給可操作訊息；外部 cwd 不得改變執行根目錄。
- **Rollback interface**：production record 使用可機器驗證的 JSON；current 與 previous deployment ID 不得相同，`npm run evidence:dist` 可從排序後的 dist 路徑與檔案內容重算 SHA-256，`npm run verify:evidence` 必須與 record 精確相等。正式部署仍須以公開 URL probe 驗證，記錄存在不等於回退已演練。
- **Acceptance**：新增測試先紅後綠；`npm run verify:stop`、`spectra analyze establish-purpose-agnostic-commercial-foundation --json` 與 `spectra validate establish-purpose-agnostic-commercial-foundation` 全部通過；再以本機瀏覽器矩陣確認既有公開輸出未回歸。
- **Scope**：本 change 完成 content pack、module registry、頁面資料遷移、架構／hook／rollback gate 與文件；不啟用任何新商業模組、不改 DNS、不新增外部資料寫入。

## Risks / Trade-offs

- [內容 schema 變成另一個大型框架] → 只抽取跨頁商業決策與目前頁面實際需要的欄位，不做任意 section DSL。
- [Stop hook 每次跑完整 gate 造成等待] → 只在每個回合停止時執行，不在每次檔案編輯後執行；設定明確 timeout，並保留較快的 `verify:architecture` 供開發中使用。
- [Claude Code hook 無法約束 Codex 或人工修改] → gate 本身是 npm command，CLAUDE.md 與 PRD 將它列為所有工具共同完成條件。
- [內容遷移造成視覺或文字漂移] → 先以字串／路由測試鎖定現況，再搬移來源，最後跑完整瀏覽器矩陣。
- [deployment record 變舊] → 每次正式發布都把更新 record 列為發布驗收；測試只證明格式與可回退目標存在，不冒充雲端現況。

## Migration Plan

1. 先加入 content pack、module registry、hook 與 deployment record 的失敗測試。
2. 建立契約與目前 content pack，逐頁改為從單一入口讀取，不同時改文案與版面。
3. 加入架構 gate、Stop adapter、Cloudflare record 與維運說明，跑完整 release gate。
4. 以 Worker／Pages preview 驗證後才發布 production，更新 record 並執行 `npm run verify:deployed`；若失敗，依 previous Pages deployment 回退，再重新執行公開 probes。

## Open Questions

- 最終商業目的、正式定價、案例發布與轉換工具待真實決策後，以獨立 change 啟用對應 module。

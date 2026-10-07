## 1. 先以測試固定底層契約

- [x] 1.1 以失敗測試定義「穩定核心只依賴單一 active content pack」與 `The site uses one replaceable commercial content pack`：驗證唯一選擇入口、必要資料形狀及頁面不得新增舊資料入口依賴；以 `npm run test:architecture` 的 RED 結果確認測試能抓到現況缺口。
- [x] 1.2 以失敗測試定義「選配模組採 fail-closed registry」與 `The commercial stage and modules fail closed`：覆蓋完整 enabled module、缺少 owner／routes／evidenceRef／acceptance、未知 module 與預設 disabled；以 fixture 測試的預期錯誤訊息驗收。
- [x] 1.3 以失敗測試定義 `Public claims require verification provenance` 與 `Production releases retain a machine-readable rollback target`：未驗證 claim、空 source、相同 deployment ID 或缺少 rollback 欄位都必須失敗；以 `node --test tests/foundation/*.test.mjs` 的 RED 結果驗收。

## 2. 建立可替換內容核心

- [x] 2.1 落實「穩定核心只依賴單一 active content pack」與「選配模組採 fail-closed registry」：建立 `CommercialContentPack`、`defineCommercialContentPack()`、單一 active selector 與目前 content pack，使合法 fixture 通過、非法 fixture fail closed；以 foundation unit tests 與 `npm run typecheck` 驗收。
- [x] 2.2 落實「頁面組合與商業內容分離」及 `Page composition is separate from business copy`：目前品牌、SEO、區塊標題／說明、方案、證據、FAQ、CTA、聯絡與頁尾內容全部由 active pack 提供，頁面只保留語意結構與組合；以 source-boundary test、建置 HTML 字串比對及 review diff 驗收。
- [x] 2.3 落實 `Existing public behavior remains compatible during migration`：公開路由、canonical、redirect、crawl、headers、主題、手機導覽與 viewport 行為不變；以 `npm run verify:release` 的完整矩陣驗收，不新增任何商業模組。

## 3. 建立停止與回退品質閘門

- [x] 3.1 落實「一個 deterministic gate 同時服務 Stop hook 與人工操作」及 `One deterministic stop gate is reusable by every maintainer`：新增 `verify:architecture`、`test:architecture` 與 `verify:stop`，任一子檢查失敗即非零且保留可操作輸出；以成功與注入失敗的 command tests 驗收。
- [x] 3.2 落實 `Claude Code Stop hook enforces the shared gate without looping`：project Stop command hook 用 Node exec form 呼叫共用 adapter，首次失敗回傳合法 additionalContext，成功保持安靜，`stop_hook_active=true` 不重跑；以 stdin fixture 的 pass／fail／active tests 驗收。
- [x] 3.3 落實 `Architecture contracts are executable tests`：架構 gate 同時檢查 active pack、module registry、claim policy、source boundary、hook 設定與 rollback record；逐一 mutation fixture 必須產生可定位契約的失敗訊息。
- [x] 3.4 落實「Deployment record 是回退契約的一部分」：以目前正式 Pages deployment、上一個已驗證 deployment、production URL、source state、可重算 dist manifest SHA-256、Worker preview version、驗證時間與命令建立機器可讀 record；以 JSON schema assertions 與正式 `npm run test:production` 驗收，並明確保留 apex DNS 與 Search Console 為外部狀態。

## 4. 文件與最終驗收

- [x] 4.1 讓非工程維護者能依 PRD 調整內容包、啟用新模組、執行 `npm run verify:stop` 與依 deployment record 回退；以 README／CLAUDE.md 操作步驟逐項 dry run 與連結檢查驗收。
- [x] 4.2 以 `spectra analyze establish-purpose-agnostic-commercial-foundation --json` 消除所有 Critical／Warning、執行 `spectra validate establish-purpose-agnostic-commercial-foundation` 與 `npm run verify:stop`；三者全綠後才標記本 change 完成，且不得把未決商業目的或外部 DNS／Search Console 狀態宣稱完成。

## 5. Adversarial audit follow-up

- [x] 5.1 以失敗測試固定 Stop hook 的 trust boundary：project settings 必須可進版本控制，adapter 只在自己的 repo root 執行固定 npm executable，忽略偽造 cwd 且不使用 shell。
- [x] 5.2 以失敗測試落實 `Public link and contact configuration fails closed` 並固定 content pack 的安全語意：內部連結、HTTPS 外連、Email、module route／owner／evidence／acceptance 必須 fail closed；offers 不得為空，renderer 不得假設一定有 social link。
- [x] 5.3 增加可重跑的 deployed-evidence verifier，將目前 `dist/` manifest SHA-256 與 production record 精確比對，並提供一個明確的 preview＋production＋artifact 驗收命令。
- [x] 5.4 修正後重跑 foundation unit／architecture／release／production gates 與 Spectra audit，確認沒有危險預設、型別混淆或靜默略過。

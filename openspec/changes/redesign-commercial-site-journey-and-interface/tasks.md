<!--
Each task description MUST state:
- the behavior or contract being delivered (what is observably true when the
  task is complete), and
- the verification target that proves completion (test, CLI invocation,
  analyzer check, manual assertion, or content review).

File paths are supporting context for locating the work, never the task
itself. "Edit file X" is not a valid task — it is missing both behavior and
verification.
-->

## 1. 旅程與資料契約

- [x] 1.1 依「以成果與證據優先的客戶旅程取代服務模型優先」與「採用 proof-first studio 的頁面骨架」凍結首頁主張 → 證據 → 服務 → 方法／本人 → CTA 的順序，交付 `Homepage follows a recognition-to-trust journey` 與 `首頁展示重點內容`；以首頁 DOM heading/section 順序斷言及人工內容審查驗證。
- [x] 1.2 將 `SITE.evidence` 改成 problem/action/output/disclosure 證據切片，讓 `Public evidence precedes service claims` 不顯示未授權名稱、引言、標誌或數字；以型別檢查、三筆完整資料斷言及公開揭露審查驗證。
- [x] 1.3 讓兩項服務資料以卡點、結果、輸入、參與者、交付、完成條件與邊界支援 `Service comparison uses visitor-controlled distinctions`；以 `src/site.config.ts` 欄位完整性檢查及服務頁內容斷言驗證。
- [x] 1.4 定義探索、評估、申請三階段的 CTA 名稱與目的地，交付 `Calls to action progress with visitor readiness`；以 `/`、`/services`、`/apply` 的 href、可見文字與外部目的地標示檢查驗證。

## 2. 品牌介面與共用骨架

- [x] 2.1 依「以註解括號作為唯一視覺簽名」建立 cloud/snow/navy/slate/cobalt/tangerine token 與展示／內文／工具字體角色，交付 `Site uses one controlled brand theme`、`Typography creates a clear reading hierarchy` 及 `Brand signature remains singular and meaningful`；以 CSS token 搜尋、色彩對比檢查與 1440/390 首屏截圖審查驗證。
- [x] 2.2 移除 `網站支援主題切換` 的按鈕、初始化 script、dark token 與 localStorage 偏好，同步 `網站提供隱私說明` 不再描述主題儲存；以 DOM 不存在 theme control、程式碼無 theme storage 及隱私頁文字檢查驗證。
- [x] 2.3 依「共用介面元件與狀態取代頁面內重複 CSS」建立 section heading、evidence item、service card、CTA band 與一致按鈕／連結規則，交付 `Shared patterns remain visually consistent`；以跨頁元件引用、重複 selector 檢查與桌機／手機視覺比對驗證。
- [x] 2.4 依「導覽與頁尾依內容狀態漸進開放」重做 `網站有共用版型`、`Navigation exposes only useful destinations`、`Footer acts as the durable site map` 與 `網站提供聯絡方式`，並保留 `/contact` → `/apply`；以空內容狀態下無工作／觀點空連結、頁尾分組、Email/Threads/隱私連結及 redirect 檢查驗證。

## 3. 核心頁面旅程

- [x] 3.1 依「核心頁各自承擔單一任務」重寫首頁，讓首屏先講結果、證據先於服務、註解括號只強調核心句且主 CTA 進入服務評估；以 `Homepage follows a recognition-to-trust journey`、`Public evidence precedes service claims` 的 DOM 斷言及 1440/390 截圖審查驗證。
- [x] 3.2 重寫 `網站提供服務頁`，讓訪客依可辨認卡點比較兩項服務，並在相鄰位置看見支持證據、完成條件與末段申請入口；以服務欄位可見性、內部錨點、單一 h1、CTA 目的地與內容審查驗證。
- [x] 3.3 重寫 `網站提供關於頁`，依本人與品牌脈絡 → 人文／AI 能力 → 工作證據 → 方法 → 邊界排序，主要下一步回到服務評估；以 section 順序、禁用錯誤定位詞、單一 h1 與主要 href 檢查驗證。
- [x] 3.4 重寫 `網站提供申請流程`，依準備條件 → 送出後流程 → 可用表單／Email fallback → 詳細隱私排序，保留 Google Form model gate；以表單開啟與關閉兩種 fixture、外部標示、review time、fallback Email 與敏感資料提醒檢查驗證。

## 4. 響應式、互動與設計驗收

- [x] 4.1 實作 `Core layouts reflow through 320 CSS pixels`，確保首頁、服務、關於、申請、隱私、導覽與頁尾在 320、390、1024、1440 寬度無水平捲動、遮蓋或失序；以擴充後的 route matrix 與四尺寸截圖驗證。
- [x] 4.2 實作 `Interaction states remain perceivable`，讓鍵盤焦點、mobile menu、accessible name、對比與 reduced motion 在核心頁一致可用；以 `node scripts/qa-keyboard.mjs`、鍵盤走查與 reduced-motion emulation 驗證。
- [x] 4.3 依「以跨尺寸截圖與關鍵任務作為設計驗收」執行 `Visual completion requires rendered review`：產出 1440×900、1024×768、390×844、320×800 截圖，逐張修正首屏層級、行長、節奏、CTA、頁尾與元件一致性，再執行 `npm run verify`、`node scripts/qa-keyboard.mjs`、首頁到服務／證據／申請的人工任務走查與 `spectra validate redesign-commercial-site-journey-and-interface`；只有全部通過且沒有空路由、壞連結或假證據時才視為可交付。

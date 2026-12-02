## Context

2026-09-12 本輪現況校正：checkout 為六週旗艦加兩項較小服務。修前 About、Services、Apply、Privacy 存在巢狀 main；首頁 1280×720 畫面中標題把合作入口推到首屏外，因此納入語意、字級與留白調整。

本輪以五個公開路由重新建立瀏覽器回歸，並把人工縮放、讀屏與正式部署驗收分開記錄。修後結果見 `verification.md`；早期工作目錄的通過狀態不沿用。

## Goals / Non-Goals

**Goals:**

- 讓核心閱讀與申請路徑不用滑鼠也能完成。
- 在桌機、手機、200% 縮放與 320 CSS px reflow 下保留內容與操作。
- 把自動檢查與人工鍵盤／讀屏抽查組成可重跑的驗收矩陣。

**Non-Goals:**

- 不重做視覺品牌、不導入大型元件框架、不宣稱所有輔助科技皆已認證。
- 不改服務模型、表單題目、SEO 策略、網域或量測。

## Decisions

### 以核心任務矩陣驗收而非單一分數

以首頁理解分流、Services 比較三項服務、About 判斷邊界、Apply 理解並申請、Privacy 查權利五條任務逐頁驗收。自動掃描只能找可機讀問題，不能取代鍵盤、縮放與至少一種讀屏器抽查。

### 以原生語意和共享元件修復互動

優先修正 landmark、標題、按鈕、連結、`aria-expanded`、狀態文字與 DOM 順序；不以 tabindex 編號或 ARIA 模擬原生控制項。手機選單關閉後焦點回到觸發器，Esc 可關閉。

### WCAG 2.2 AA 作為明確門檻

一般文字對比至少 4.5:1，大字至少 3:1；焦點外觀、非文字對比、觸控目標、減少動態與 200% 縮放依適用成功準則逐項記錄。無法自動驗證者保留人工證據。

## Implementation Contract

- **Behavior**: 五個核心路由在鍵盤、手機與縮放條件下皆可閱讀與操作；焦點順序符合可見順序，手機選單與主題按鈕會回報狀態且不困住焦點。
- **Failure mode**: 任一核心任務出現不可達控制項、不可見焦點、內容截斷、水平雙向捲動或重大對比失敗，即不得標記完成。
- **Acceptance**: `npm run verify` 通過；自動 accessibility 掃描零 critical/serious；1440×900、390×844、320 CSS px reflow 與 200% 縮放矩陣無阻塞；人工鍵盤走完 Home → Services → Apply 與 mobile menu/theme；console 零 error。
- **Scope boundary**: 只修公開 Astro 頁面與共用互動，不擴張到 Google Form 內部無法控制的樣式，也不建立自訂表單後端。

## Risks / Trade-offs

- 本輪同時驗證 JavaScript 停用時仍可使用手機導覽、localStorage 不可用時主題仍可切換，以及手機／桌機斷點轉換後不保留過時選單狀態。新分頁表單明示行為並提供 Email 備援。
- 自動 axe 掃描與 720 CSS px 重排不是 NVDA／Narrator 或原生 200% zoom；缺少這些證據時保留原任務未完成。
- 本輪目標與商業反證見 `quality-goals.md`；執行證據見 `verification.md`。

- [自動工具誤報或漏報] → 每個結果回到 WCAG 準則與人工任務確認。
- [修對比破壞品牌感] → 保留色相與排版，只調整亮度、邊線或狀態呈現到門檻。
- [第三方 Google Form 有自身限制] → 本站只保證外連前的說明、焦點與狀態；第三方缺口另記，不假裝可在本 repo 修復。

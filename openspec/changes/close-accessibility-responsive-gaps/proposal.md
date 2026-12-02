## Why

網站已有主題與手機導覽，但修前存在巢狀 main、文字對比不足及首頁合作入口被大標題推到首屏外的問題；鍵盤、焦點、縮放、動態偏好與表單狀態也尚未完成系統性驗收。這些缺口可能阻礙訪客理解三項服務與完成申請，需要實際任務與可重跑的回歸驗證。

## What Changes

- 建立首頁、Services、About、Apply、Privacy 的桌機、手機、200% 縮放與窄幅 reflow 驗收矩陣。
- 修正語意 landmark、標題層級、鍵盤順序、可見焦點、手機選單、主題控制與 skip link。
- 調整首頁首屏字級與留白，保留原有服務內容；補停用腳本、儲存受限、斷點切換與申請外連備援。
- 以 WCAG 2.2 AA 檢查文字／控制項對比、觸控目標、減少動態效果與狀態訊息。
- 建立可重跑的自動檢查加人工鍵盤／讀屏抽查，保留失敗證據與回歸門檻。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `website`: 公開頁面的共用版型、主題控制、申請流程與內容呈現新增明確的 WCAG 2.2 AA、鍵盤與響應式行為門檻。

## Impact

- Affected specs: `website`
- Affected code: `src/layouts/BaseLayout.astro`, `src/components/Nav.astro`, `src/styles/global.css`, `src/pages/*.astro`, browser QA 與驗收腳本

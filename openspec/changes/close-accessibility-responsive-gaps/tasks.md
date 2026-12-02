## 1. 基線與語意

- [ ] 1.1 落實「以核心任務矩陣驗收而非單一分數」：記錄 Home、Services、About、Apply、Privacy 在 1440×900、390×844、320 CSS px 與 200% zoom 的目前通過／失敗狀態；以 browser screenshots、DOM snapshot、overflow assertion 與 console log 驗證基線可重跑。
- [x] 1.2 落實「以原生語意和共享元件修復互動」：每頁只有一個 `main`，landmark、標題層級、連結與按鈕角色可由 accessibility tree 辨認；以 HTML parser、DOM snapshot 與人工 landmark review 零重複／錯序驗證。

## 2. 鍵盤與呈現

- [ ] 2.1 完成 `Website supports accessible keyboard interaction`：用 Tab、Shift+Tab、Enter、Space、Escape 走完 skip link、Home → Services → Apply、主題與手機選單，焦點順序符合視覺順序且無 focus trap；以 focus-order 記錄與兩種 viewport 人工鍵盤測試驗證。
- [x] 2.2 讓手機選單以原生按鈕回報 `aria-expanded`，Escape 關閉後焦點回到觸發器；以 Playwright keyboard scenario 與 accessibility tree state 驗證。
- [ ] 2.3 完成 `Website preserves content during responsive reflow`：五路由在 1440×900、390×844、320 CSS px 與 200% zoom 保留文字、服務選項、隱私告知與 CTA，且無雙向捲動；以 viewport matrix、`scrollWidth <= clientWidth` 與 screenshots 驗證。
- [ ] 2.4 落實「WCAG 2.2 AA 作為明確門檻」並完成 `Website meets applicable WCAG 2.2 AA presentation criteria`：一般文字至少 4.5:1，大字與必要控制項至少 3:1，focus appearance、target size、狀態訊息皆通過；以 contrast report、人工 focus review 與 target measurements 驗證。
- [x] 2.5 讓 `prefers-reduced-motion: reduce` 停用非必要動畫與平滑捲動且不隱藏內容；以模擬媒體查詢、computed style 與 route screenshots 驗證。

## 3. 回歸與發佈

- [x] 3.1 建立可重跑的 accessibility regression，Home、Services、About、Apply、Privacy 自動掃描為零 critical／serious；以固定 CLI 測試輸出與失敗時非零 exit code 驗證。
- [ ] 3.2 用 NVDA 或 Windows Narrator 抽查 Home → Services → Apply，確認名稱、狀態、標題與申請關閉／開放訊息可理解；以人工測試紀錄零 blocking failure 驗證。
- [ ] 3.3 執行 `npm run verify`、`spectra analyze close-accessibility-responsive-gaps --json` 與 `spectra validate close-accessibility-responsive-gaps`，再對正式五路由重跑矩陣；所有 Critical／Warning、build error、console error 與 blocking failure 為零才完成。

## 4. 本輪補充驗收

- [x] 4.1 依「本輪現況校正」調整首頁字級與首屏留白，1440×900 與 390×844 可看到服務介紹與主要合作入口；以修後 screenshots 與 CTA bounding box 驗證。
- [x] 4.2 腳本停用時手機導航可用；儲存權限被拒絕時主題仍能切換；桌機／手機斷點不保留過期展開狀態；申請表有 Email 備援；以 `npm run test:site` 瀏覽器回歸驗證。

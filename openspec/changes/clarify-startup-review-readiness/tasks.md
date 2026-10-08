## 1. 公開內容與證據邊界

- [x] 1.1 `The public site exposes a verified domain contact`：所有由 active content pack 產生的公開聯絡入口使用 `catsoc@joeycatai.com`；以 content pack 測試與建置後 HTML 搜尋驗證。
- [x] 1.2 `The about page explains the business and bounded Claude usage`：`/about` 清楚顯示服務對象、可重跑顧問工作流、Claude 協助的有限任務、人工覆核與目前非成熟 SaaS／非全自動產品；以頁面測試、靜態建置與人工內容檢查驗證。
- [x] 1.3 `Startup review copy remains evidence bounded`：新文案不聲稱未確認的法定身分、成立日期、募資、營收、客戶成果、API 用量或已發布軟體；以禁詞／必要文字斷言與人工語意審查驗證。

## 2. 整體驗證與公開狀態

- [x] 2.1 完整網站在變更後仍符合既有 SEO、Worker、可及性與建置契約；執行 `npm run verify:stop` 驗證。
- [ ] 2.2 正式網站公開更新後，`https://www.joeycatai.com/about` 與公開聯絡入口可取得新內容且回應成功；依現有部署紀錄流程發布並以公開 URL probe 驗證。

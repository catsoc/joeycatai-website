## 1. 正本與基線

- [x] 1.1 先完成「採用有時效與狀態的公開主張來源層級」：核對兩個既有 done changes、目前公開實作與 `website` base spec，讓 base spec 代表已上線行為後再套用本 change；以 `spectra validate rebrand-official-site`、`spectra validate reposition-site-for-solo-business`、`spectra show spec website` 與 Git diff review 驗證 archive／整理結果沒有遺失現行路由。
- [x] 1.2 落實 `Public claims follow evidence and freshness states`：把共用品牌與服務資料收斂成只含目前穩定交集的模型，並移除六週、四次會議、三次非同步、三案容量與未驗證結果；以 `rg -n "6 週|4 × 75|第一梯次|最多 3 次|最多 3 案|從方向到工作系統" src` 無公開命中及人工來源對照驗證。

## 2. 兩條服務與品牌內容

- [x] 2.1 完成「依購買任務建立兩條公開服務路線」與 `首頁展示重點內容`：首頁首屏說明重要而混亂的工作問題，並同層提供 `商業決策校準`、`AI 工作流建置與移交` 兩條入口；以本機桌機／手機 DOM snapshot、可見文字與 CTA 目標人工驗證。
- [x] 2.2 完成 `網站提供服務頁` 的 A 路線：`商業決策校準` 清楚顯示購買任務、輸入、流程、交付、完成條件、回看規則與排除事項，且不承諾工作流移交；以 Services 頁內容矩陣 review 與所有完成條件逐項比對 spec 驗證。
- [x] 2.3 完成 `網站提供服務頁` 的 B 路線：`AI 工作流建置與移交` 清楚顯示操作者、固定資料來源、品質門檻、未見案例、獨立重跑、恢復路徑與追加範圍，且不把練習週期列成獨立產品；以 Services 頁內容矩陣 review 與 `rg` 搜尋第三項產品／舊旗艦驗證。
- [x] 2.4 完成「讓品牌母主張高於服務交付差異」與 `網站提供關於頁`：About 呈現文科橘貓的人文／社會科學視角、釐清／反證／自學／共建，以及 A、B 不同方法與專業邊界；以 About DOM snapshot、跨頁主張比對和敏感材料名稱零命中驗證。
- [x] 2.5 完成「以證據狀態呈現信任而非製造案例成熟度」：首頁與 Services 分開標示已反覆做過的工作動作及仍待驗證的採用／移交結果，不公開身份、未授權引言或數字成效；以 claim-by-claim 來源 review 與公開 HTML secret／姓名／量化聲稱掃描驗證。

## 3. 申請、隱私與可發現性

- [x] 3.1 完成「同步網站與 Google Form 的服務契約」與 `Application choices match the public service model`：`/apply` 與 Google Form 只提供 `商業決策校準`、`AI 工作流建置與移交`、`請協助判斷`，表單未同步時網站必須關閉 CTA 並顯示 Email；以公開表單 DOM snapshot、三個選項精確比對與關閉狀態測試驗證。
- [x] 3.2 讓申請頁、Privacy 與 Google Form 的資料告知一致，明列蒐集者、目的、資料類別、利用期間／地區／對象／方式、權利、拒絕提供影響及敏感資料禁填；以臺灣個資法第 8 條逐項 checklist 和三個 surface 的文字比對驗證。
- [x] 3.3 完成 `網站提供 SEO 與分享資訊`：title、description、Person jobTitle、Service JSON-LD、canonical、OG 與 sitemap 反映兩條服務且不含舊旗艦或虛構 schema；以 `npm run build` 後解析 `dist` HTML、JSON-LD、robots 與 sitemap 驗證。
- [x] 3.4 完成 `網站提供聯絡方式`：導覽與頁尾使用目前服務／品牌語言，`/contact` 仍永久轉到 `/apply`，申請關閉時 Email 仍可用；以 `_redirects`、本機路由、頁尾 DOM 與公開回應人工驗證。

## 4. 驗收與後續切分

- [x] 4.1 在 1440×900 與 390×844 驗證首頁、Services、About、Apply 的首屏、服務分流、導覽、主 CTA、深色模式與無水平溢位，並用鍵盤走完主要路徑；以 browser screenshots、DOM snapshot、focus order 與 console 零 error 記錄驗證。
- [ ] 4.2 執行 `spectra analyze align-site-with-current-service-model --json`、`spectra validate align-site-with-current-service-model` 與 `npm run verify`，再從 `https://www.joeycatai.com` 重查五個公開路由與正式表單；所有 Critical／Warning、建置錯誤、舊服務命中與公開路由錯誤皆為零才可標記完成。
- [x] 4.3 落實「將後續品質工作拆成可驗收 changes」：只依本次實測殘留建立無障礙／響應式、SEO／效能／安全／網域、量測／真人任務測試三組後續 change，不建立 dashboard 或空泛治理；以每個 change 不超過 15 項可驗收 tasks、`spectra validate <change>` 與 `spectra list --json` 驗證。

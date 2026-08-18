# 研究單元 06：資訊架構、內容設計與文案

> Decision ID: `UNIT-06-IA-01`  
> 研究日期：2026-08-15  
> 狀態：`approved`

## 1. 研究契約

| 欄位 | 內容 |
| --- | --- |
| 問題 | 以訪客任務重組頁面，而不是把舊路由當成 IA；讓服務、證據、限制、申請、社群與隱私各有責任 |
| 上游 | `06` site role、`07` JTBD、`08` competitor language、`10` brand world |
| 外部依據 | [NN/g B2B website research](https://www.nngroup.com/reports/b2b-websites-usability/)、[Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)、[Google AI features](https://developers.google.com/search/docs/appearance/ai-features) |
| 方法 | 三套 sitemap／訊息層級／CTA 方案比較，加上五個代表性訪客問題 walkthrough |
| 限制 | 尚未以真實訪客 tree test；本文件是可實作的內容假說與驗證腳本 |

## 2. 三套 IA 方案

| 方案 | sitemap／任務 | 證據位置 | CTA 與生命週期 | 反例 | 結論 |
| --- | --- | --- | --- | --- | --- |
| A. 商業服務優先、社群 sibling | `/` → `/services` → `/about` → `/apply`；首頁另有 `/community` 外部入口；`/privacy` 獨立 | 首頁先回答做什麼；服務頁回答 fit、流程、完成條件與不做；about 放品牌與方法 | `查看兩條服務`、`申請合作`、`了解橘寶教`；每個 claim 有來源／授權／更新日期 | 社群熟客需要更快直達；可用清楚的 community link 處理 | `approved` |
| B. 統一品牌 portal | 首頁把服務、文章、社群、產品平行排在一起 | 每條線都有 card，但沒有第一優先任務 | `開始探索`、`加入`、`聯絡` 並列 | 入口多但 decision cost 反而更高；「加入」的關係不明 | `rejected` |
| C. 社群／內容 hub | 首頁先是文章、橘寶教、會員 CTA；服務在次級 nav | 以內容頻率與社群活動為主要證據 | `加入社群` 為主 CTA；顧問服務放 footer | 不符合目前公開兩條服務與尚未驗證的會員付款／留存 | `rejected for now` |

### 已採用的頁面任務

| 頁面 | 單一任務 | 必須回答 | 不承擔 |
| --- | --- | --- | --- |
| `/` | 讓人選對入口 | 你做什麼、兩條服務怎麼分、社群在哪裡、下一步 | 不在首屏講完整人生／品牌史 |
| `/services` | 比較服務 fit | 問題、工作方式、完成條件、不做什麼、申請前準備 | 不替訪客判斷人生或保證商業結果 |
| `/about` | 建立可信度與工作方式 | 為何這樣做、如何共同工作、哪些證據可公開 | 不把學歷／角色故事當成服務成果 |
| `/apply` | 讓合適的人提供足夠的 context | 申請哪條線、要處理什麼、資料如何使用、何時不適合 | 不做模糊的免費顧問入口 |
| `/community` 或外部入口 | 讓社群訪客知道這是不同關係 | 社群做什麼、平台、付款／availability 狀態、規則／退出 | 不在本站複製 BMAC 會員後台或社群治理 |
| `/privacy` | 說明資料與外部服務 | 表單、analytics、外部平台、聯絡方式與保存邊界 | 不以一頁隱私政策假裝完成所有法遵 |

## 3. 五個 content walkthrough

| 訪客問題 | 先看哪裡 | 內容答案 | 必須提供的證據／限制 |
| --- | --- | --- | --- |
| 你到底做什麼？ | 首頁 hero + service split | 把重要的事做清楚，再把重複的事交得出去；下面立刻分成「決策」與「工作流」 | 兩條服務的不同完成條件；不要只放抽象 slogan |
| 我該選哪一條？ | services comparison | 如果你卡在一個選擇，選決策校準；如果你已知重複工作且要交接，選 workflow；不確定可請協助判斷 | 反例：不把「想學 AI」自動導向 workflow 建置 |
| 你會不會替我保證結果？ | 每個 service 的 boundary | 不保證商業結果、不保證全自動；交付的是可比較的選項或可重跑／復原的流程 | 明確拒絕 guarantee language；用 completion definition 取代 hype |
| 橘寶教和顧問有什麼關係？ | homepage sibling route + community page | 同一品牌下的不同關係；社群不是顧問服務的折扣漏斗，也不保證職涯／商業成果 | 平台、付款、規則、退出與 availability；BMAC gate 未通過不顯示付費承諾 |
| 我怎麼開始？ | apply | 選一條線、描述一個問題、說明目前狀態；送出前知道會發生什麼與何時不適合 | 表單資料最小化、回應時間以真實 availability 為準、不得虛構名額 |

## 4. Claim 與內容生命週期

| Claim 類別 | 來源正本 | 發布前檢查 | 失效處理 |
| --- | --- | --- | --- |
| 服務契約 | `src/site.config.ts`／批准的 business SOT | offer 名稱、完成條件、不做什麼一致 | 更新 config、頁面與決策 log；不能只改一頁 |
| 案例／成果 | owner 核准的去識別化案例與 permission record | 客戶授權、日期、可驗證指標、不得擴大因果 | 標為 archived／移除；保留變更紀錄 |
| availability／價格 | owner 當期公告或手動更新來源 | 日期、地區、承接量、付款條件 | 過期即隱藏 CTA；不要用永久 evergreen 文案 |
| 外部平台能力 | 官方文件與實際帳號測試 | 文件日期、台灣可用性、失敗處理 | 平台改版即重跑 gate；不以舊截圖做證據 |
| 品牌敘事 | owner-approved brand brief | 不越過 credential、therapy、community／consulting 邊界 | 回到 `10-brand-world` 重審 |


# 研究單元 07：服務設計、UX 與跨頁旅程

> Decision ID: `UNIT-07-UX-01`  
> 研究日期：2026-08-15  
> 狀態：`approved with validation gate`

## 1. 研究契約

| 欄位 | 內容 |
| --- | --- |
| 問題 | 把進站前、站內、外部申請／加入與後續回應串成一個服務，而不是只做漂亮頁面 |
| 上游 | `06` product boundaries、`07` JTBD、`11` IA |
| 外部依據 | [GOV.UK Service Standard](https://www.gov.uk/service-manual/service-standard)、[Queensland service blueprint](https://www.forgov.qld.gov.au/service-design-and-delivery/design-public-services/digital-service-design-playbook/all-plays/service-blueprint)、[W3C WAI involving users](https://www.w3.org/WAI/planning-and-managing-web-accessibility/evaluating-involving-users/) |
| 測試單位 | 五個代表性任務；每一任務要有成功、放棄、錯誤與 recovery path |
| 限制 | 沒有真實受測者；以下是乾跑腳本與 cognitive load／a11y 風險，而不是可用性通過證明 |

## 2. 商業服務旅程

| 階段 | 訪客任務 | 系統／內容要做什麼 | 成功 | 放棄／錯誤與 recovery |
| --- | --- | --- | --- | --- |
| 進站前 | 從轉介、搜尋或社群連結判斷是否值得看 | title、description、分享摘要只說真實 offer，不用空泛 AI claim | 找到與自己問題接近的入口 | 搜尋詞不吻合時仍有清楚 service／about，不用 clickbait |
| 首頁 | 在 10 秒內知道兩條服務差異 | hero thesis + service split + community sibling | 能指出下一個入口 | 不確定時提供「請協助判斷」；不把 visitor 卡在長文 |
| 比較 | 判斷目前問題是不是一個可合作單位 | 顯示 fit、not fit、完成條件、工作方式 | 選定一條線或知道不適合 | 沒有 fit 時給出「先不做／先準備」而非逼申請 |
| 申請 | 提供一個問題與必要 context | 表單只問 routing、問題、現況、聯絡方式；說明資料用途 | 送出後知道後續與可能不回覆原因 | 表單錯誤保留已填資料、指出欄位、可返回；提交失敗給替代聯絡方式 |
| 後續 | 收到真實、可執行的下一步 | owner／顧問依 availability 回應；不讓網站假定 SLA | 訪客知道是否進入下一步 | 無 capacity 時明確拒絕或候補，不用虛構「即將開放」 |

## 3. 橘寶教社群旅程

| 階段 | 訪客任務 | 服務需要交代 | 平台 gate |
| --- | --- | --- | --- |
| 了解 | 知道社群做什麼、不做什麼 | 內容／活動、互動方式、誰適合、退出與安全邊界 | 不能以 BMAC page 存在推論可付款 |
| 進入外部平台 | 確認會離開 joeycatai.com、看到誰收款與何種條款 | 外部連結標示、平台名稱、availability 狀態 | payout、登入、付款、退款／取消都需實測 |
| 會員／參與 | 找到內容與社群入口 | BMAC／Discord 故障時的人工補救、角色移除、內容權限 | webhook／role 同步要有失敗記錄，不能只靠 happy path |
| 退出 | 停止付款、退出 Discord、知道資料怎麼處理 | 取消、退費、內容存取、刪除／保留說明 | 未完成 policy 前不能把「輕鬆退出」寫成 claim |

## 4. 五個 dry-run 任務

1. **新訪客找服務：** 只看首頁 10 秒，說出兩條服務差異與下一步。
2. **高成本決策者：** 從首頁到服務頁，找到完成條件、兩個不適合情況與申請入口。
3. **workflow operator：** 找到「誰會操作、如何重跑、未知時怎麼復原」的答案。
4. **社群熟客：** 從首頁直達橘寶教，不被顧問長文攔住，並知道這是獨立平台／關係。
5. **表單失敗者：** 送出前漏填必要欄位、模擬網路失敗，再用鍵盤完成修正與 recovery。

## 5. 認知負荷與無障礙風險

- 不用三層以上的品牌分類要求訪客先學內部術語；第一層只問「你要完成哪件事」。
- 每個 CTA 只做一件事，動詞在頁面之間一致；`申請合作` 不在下一頁變成含義不同的 `加入`。
- 外部平台、付費與資料流在操作前說清楚；不能把離站、登入、付款藏在 modal 或 iframe 裡。
- 錯誤訊息要指出發生什麼、怎麼修復，並保留輸入；不以顏色作唯一提示。
- 提供跳過重複內容、明顯 focus、可縮放文字、reduced motion；詳細 gate 由 `16-assurance` 管理。


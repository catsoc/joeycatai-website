### Requirement: 網站有共用版型
網站 SHALL 對所有公開上線頁面使用同一個共用版型。

#### Scenario: 顯示公開頁面
- **WHEN** 訪客打開公開上線頁面
- **THEN** 頁面會顯示導覽列、主要內容區與頁尾
- **AND** 主導覽包含首頁、服務、關於與申請
- **AND** 頁尾包含隱私說明與公開商務聯絡管道

#### Scenario: 訪客偏好減少動態效果
- **WHEN** 訪客在作業系統啟用減少動態效果
- **THEN** 網站會停用非必要動畫與平滑捲動

### Requirement: 網站支援主題切換
網站 SHALL 讓使用者切換淺色與深色模式，並保留選擇。

#### Scenario: 使用者切換主題
- **WHEN** 使用者按下主題切換按鈕
- **THEN** 網站會切換明暗模式
- **AND** 下次再打開時會保留設定

### Requirement: 首頁展示重點內容
網站 SHALL 在首頁呈現一人公司定位、旗艦合作、較小範圍方案、適配邊界、證據與申請行動呼籲。

#### Scenario: 訪客打開首頁
- **WHEN** 訪客打開 `/`
- **THEN** 頁面將受眾標示為一人公司，以及準備把專業轉成一人公司的工作者
- **AND** 頁面提出把方向、服務與做事方式整理成可驗證、可執行、可自行維護系統的主張
- **AND** 頁面將 `從方向到工作系統` 標示為旗艦合作
- **AND** 頁面連到服務詳情與申請頁

#### Scenario: 訪客判斷是否適合
- **WHEN** 訪客閱讀首頁的適配區塊
- **THEN** 頁面會分別標示適合與不適合的情況
- **AND** 頁面會區分已驗證經驗與合作承諾交付
- **AND** 頁面不會顯示捏造的見證、客戶標誌或成果數字

### Requirement: 網站提供關於頁
網站 SHALL 提供關於頁，說明創辦者背景、工作信念、服務邊界與證據取向。

#### Scenario: 訪客打開關於頁
- **WHEN** 訪客打開 `/about`
- **THEN** 頁面會呈現文科橘貓的品牌脈絡
- **AND** 頁面會說明創辦者以人文視角處理 AI 輔助工作系統
- **AND** 頁面會說明檢查假設、共建、驗證與移交的工作順序
- **AND** 頁面不會把創辦者描述為泛用軟體外包公司或 Prompt 講師

### Requirement: 網站提供服務頁
網站 SHALL 提供由六週 `從方向到工作系統` 旗艦合作帶領，並包含兩個較小範圍替代方案的服務頁。

#### Scenario: 訪客查看旗艦合作
- **WHEN** 訪客打開 `/services`
- **THEN** 頁面會說明旗艦合作為期六週
- **AND** 頁面會說明包含四次 75 分鐘會議與最多三次書面非同步確認
- **AND** 頁面會說明第一梯次最多承接三案
- **AND** 頁面會列出決策地圖、證據與驗證紀錄、工作流資產、維護邊界與下一步決定
- **AND** 頁面不公開價格，並說明通過申請者會收到一次固定範圍報價

#### Scenario: 訪客查看較小範圍方案
- **WHEN** 訪客繼續閱讀旗艦合作以後的內容
- **THEN** 頁面會將 `一人公司決策校準` 呈現為單一決策合作
- **AND** 頁面會將 `AI 工作流建置與移交` 呈現為固定任務工作流合作
- **AND** 每個替代方案都會說明範圍、輸入、輸出與邊界

#### Scenario: 訪客查看旗艦合作成果
- **WHEN** 訪客閱讀旗艦合作成果區塊
- **THEN** 頁面會把成果定義為一個方向或商業決策、一次真實世界驗證與一套可獨立重做的 AI 輔助工作流
- **AND** 頁面不保證營收、受眾成長或完整事業轉型

### Requirement: 網站提供申請流程
網站 SHALL 為旗艦合作與兩項較小範圍服務提供專用申請頁。

#### Scenario: 訪客查看申請流程
- **WHEN** 訪客打開 `/apply`
- **THEN** 頁面會顯示服務邊界、預期準備事項、五至八分鐘表單填寫時間、三個工作天審閱時間與申請通過後的下一步
- **AND** 頁面會說明通過者先收到固定範圍與一次報價，再收到私人預約連結

#### Scenario: 訪客開始申請
- **GIVEN** 網站已設定有效的 Google Form 網址
- **WHEN** 訪客啟用申請行動呼籲
- **THEN** Google Form 會以外部目的地開啟
- **AND** 行動呼籲會標示訪客即將離開本站

#### Scenario: 申請表單尚未設定
- **GIVEN** 網站未設定有效的 Google Form 網址
- **WHEN** 訪客打開 `/apply`
- **THEN** 頁面會顯示申請尚未開放
- **AND** 頁面會提供公開商務信箱作為替代管道
- **AND** 頁面不會顯示壞掉或佔位用的表單連結

### Requirement: 網站提供隱私說明
網站 SHALL 發布白話隱私說明，涵蓋申請資料、網站分析、Email 傳遞、保存期間、訪客選擇與聯絡方式。

#### Scenario: 訪客查看隱私資訊
- **WHEN** 訪客打開 `/privacy`
- **THEN** 頁面會標示 Google Forms、Cloudflare 與 Zoho 為相關處理者或服務提供者
- **AND** 頁面會說明未轉成合作的申請紀錄最長保存十二個月
- **AND** 頁面會提醒申請者不要提交健康、諮商、家庭、身分證件或金融帳戶資料

#### Scenario: 訪客使用主題控制
- **WHEN** 網站儲存訪客的主題偏好
- **THEN** 隱私頁會說明儲存機制為 local storage
- **AND** 網站不會宣稱設定行銷 Cookie

### Requirement: 網站採最小化數據分析
網站 SHALL 使用由 Cloudflare Web Analytics、Google Search Console 與 Google Form 回覆數組成的最小量測組合。

#### Scenario: 網站記錄彙總流量
- **WHEN** 正式環境已在 Cloudflare 啟用分析
- **THEN** 網站會透過 Cloudflare Web Analytics 記錄彙總流量與網站效能
- **AND** 網站不會載入 Google Analytics 4

#### Scenario: 經營者檢查轉換
- **WHEN** 經營者查看 Google Form 回覆
- **THEN** 回覆數是已送出申請的正本
- **AND** 公開網站不需要自建轉換資料庫

### Requirement: 網站提供聯絡方式
網站 SHALL 把商業洽詢導向申請流程，同時保留公開商務信箱處理例外聯絡。

#### Scenario: 訪客打開舊聯絡路由
- **WHEN** 訪客請求 `/contact`
- **THEN** 伺服器回應會將訪客永久重新導向 `/apply`

#### Scenario: 訪客查看頁尾
- **WHEN** 訪客查看任何公開上線頁面的頁尾
- **THEN** 頁尾會連到申請頁與隱私頁
- **AND** 頁尾會提供公開商務信箱與 Threads 個人頁

### Requirement: 網站提供 SEO 與分享資訊
網站 SHALL 為上線頁面輸出 canonical metadata、社群分享 metadata、結構化資料、robots 指令與 sitemap。

#### Scenario: 上線頁面輸出 metadata
- **WHEN** 上線頁面被渲染
- **THEN** 頁面會有獨立的 title 與 description
- **AND** canonical URL 會使用 `https://www.joeycatai.com` origin
- **AND** Open Graph 與 Twitter metadata 會使用實際存在的 1200×630 PNG 圖片

#### Scenario: 搜尋引擎檢查網站
- **WHEN** 爬蟲請求 `/robots.txt` 或 `/sitemap-index.xml`
- **THEN** robots 會指向 `www` sitemap URL
- **AND** sitemap 只包含真實公開的上線頁面
- **AND** `/contact` 不會被索引為另一個 canonical 頁面

#### Scenario: 搜尋引擎讀取結構化資料
- **WHEN** 爬蟲解析上線頁面
- **THEN** 網站會輸出與可見主張一致的有效 WebSite、Person、Organization 或 Service JSON-LD
- **AND** 結構化資料不會包含捏造的評論或彙總評分

### Requirement: 網站可靜態建置
網站 SHALL 能以不使用 Worker、伺服器 API、資料庫或會員系統的 Cloudflare Pages 靜態 Astro 網站完成建置。

#### Scenario: 執行驗證
- **WHEN** 執行 `npm run verify`
- **THEN** 型別檢查與正式環境建置都會成功
- **AND** 建置輸出首頁、服務、關於、申請、隱私與錯誤頁

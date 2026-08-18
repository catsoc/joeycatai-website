## MODIFIED Requirements

### Requirement: 網站有共用版型
網站 SHALL 對所有公開上線頁面使用同一個共用版型。

#### Scenario: 顯示公開頁面
- **WHEN** 訪客打開公開上線頁面
- **THEN** 頁面會顯示導覽列、主要內容區與頁尾
- **AND** 主導覽包含首頁、合作方式、關於與依 current availability 產生的主要入口
- **AND** 頁尾包含隱私說明、公開商務聯絡管道、current availability 摘要與最後確認日期

#### Scenario: 訪客偏好減少動態效果
- **WHEN** 訪客在作業系統啟用減少動態效果
- **THEN** 網站會停用非必要動畫與平滑捲動

### Requirement: 首頁展示重點內容
網站 SHALL 在首頁呈現文科橘貓的 current S／A／W 組合、方法、公開證據、限制與正確下一步。

#### Scenario: 訪客打開首頁
- **WHEN** 訪客打開 `/`
- **THEN** 頁面會讓訪客辨識這不是泛用 Prompt 教學、軟體外包或單一 AI 導入公司
- **AND** 頁面會分開 S 訂閱、A 商業決策與證據回看、W 經營者 AI 共研，以及 B／C 能力引擎
- **AND** 頁面會清楚標示每一項目前是 open、limited、waitlist、closed 或 evidence-only
- **AND** 頁面只會把 open 項目連到正式加入或申請入口

#### Scenario: 訪客判斷是否可信
- **WHEN** 訪客閱讀首頁的證據區塊
- **THEN** 頁面會分開已成立、目前假說、待驗證與限制
- **AND** 頁面不會顯示捏造或未授權的見證、客戶標誌、成果數字或購買狀態

### Requirement: 網站提供關於頁
網站 SHALL 提供關於頁，說明創辦者背景、文科橘貓／修女橘貓品牌脈絡、實際工作方法、營運邊界與證據取向。

#### Scenario: 訪客打開關於頁
- **WHEN** 訪客打開 `/about`
- **THEN** 頁面會說明法律與社會學訓練如何影響調查現實、攻擊假設、共決／共建與真實案例驗證
- **AND** 頁面會分開個人品牌、橘寶教場域與付費顧問實踐
- **AND** 頁面不會把創辦者描述為泛用軟體外包公司、Prompt 講師、心理治療者或保證商業成果的人

### Requirement: 網站提供服務頁
網站 SHALL 提供 current portfolio 與 availability 頁，說明 S、A、W 及 B／C 能力的購買狀態、成果層級、輸入、邊界與證據缺口。

#### Scenario: 訪客查看 current portfolio
- **WHEN** 訪客打開 `/services`
- **THEN** 頁面會將 S 標示為目前公開加入的訂閱收入流
- **AND** 頁面會將 A 標示為有限、非公開擴客的決策與證據回看工作
- **AND** 頁面會將 W 標示為目前單客 retained-job fit 而非跨客標準方案
- **AND** 頁面會將 B／C 標示為能力引擎而非 current recurring SKU

#### Scenario: 訪客查看成果與限制
- **WHEN** 訪客閱讀任何項目
- **THEN** 頁面會說明客戶買的結果、目前證據、成功驗收與不能推論的成果
- **AND** 頁面不保證營收、流量、全面 AI 轉型或不需人類判斷的自動化

### Requirement: 網站提供申請流程
網站 SHALL 將 `/apply` 作為由 current availability 驅動的加入、有限申請、候補或關閉說明頁。

#### Scenario: S 是唯一 open 項目
- **GIVEN** S 為 `open` 且 A、W、B、C 均非 `open`
- **WHEN** 訪客打開 `/apply`
- **THEN** 頁面會提供已驗證的 S 正式加入入口與必要告知
- **AND** 頁面不會顯示 A／B 舊 Google Form 或可立即預約的暗示

#### Scenario: 有限服務重新開放
- **GIVEN** owner 已將一個有限服務設為 `limited` 或 `open` 並確認網址與日期
- **WHEN** 訪客打開 `/apply`
- **THEN** 頁面會顯示該服務的適配、範圍、審閱方式、資料告知與外部目的地
- **AND** 未開放項目仍不會共用該表單入口

### Requirement: 網站提供隱私說明
網站 SHALL 發布符合 current collection routes 的白話隱私說明，涵蓋實際蒐集者、目的、資料類別、利用期間／地區／對象／方式、訪客權利、不提供的影響、第三方服務、保存與刪除。

#### Scenario: 訪客查看隱私資訊
- **WHEN** 訪客打開 `/privacy`
- **THEN** 頁面會只列出 production 實際使用的 Cloudflare、Search Console、Google Form、Email、訂閱或付款服務
- **AND** 頁面會標示各服務的資料角色與外部目的地
- **AND** 頁面會提醒訪客不要提交健康、諮商、家庭、身分證件、金融帳戶或其他非必要敏感資料

### Requirement: 網站採最小化數據分析
網站 SHALL 使用 Cloudflare Web Analytics、Google Search Console、正式加入或申請平台回覆數與少量任務測試組成的最小量測組合。

#### Scenario: 網站記錄彙總流量
- **WHEN** 正式環境已在 Cloudflare 啟用分析
- **THEN** 網站會記錄彙總流量與網站效能
- **AND** 網站不會載入 Google Analytics 4、廣告像素或不必要的 session replay

#### Scenario: 經營者檢查結果
- **WHEN** 經營者檢查 production outcome
- **THEN** 正式平台紀錄是加入或申請數的正本
- **AND** 網站會把理解正確性、錯誤路由與任務成功和 pageview 分開

### Requirement: 網站提供聯絡方式
網站 SHALL 依 current availability 提供正確主要入口，同時保留公開商務信箱處理例外聯絡。

#### Scenario: 訪客打開舊聯絡路由
- **WHEN** 訪客請求 `/contact`
- **THEN** 伺服器回應會將訪客永久重新導向 `/apply`

#### Scenario: 訪客查看頁尾
- **WHEN** 訪客查看任何公開上線頁面的頁尾
- **THEN** 頁尾會連到 current availability 頁與隱私頁
- **AND** 頁尾會提供公開商務信箱、Threads 個人頁與 availability 最後確認日期

### Requirement: 網站提供 SEO 與分享資訊
網站 SHALL 為上線頁面輸出 canonical metadata、社群分享 metadata、可見主張一致的結構化資料、robots 指令與 sitemap。

#### Scenario: 上線頁面輸出 metadata
- **WHEN** 上線頁面被渲染
- **THEN** 頁面會有獨立且 people-first 的 title 與 description
- **AND** canonical URL 會使用 `https://www.joeycatai.com` origin
- **AND** Open Graph 與 Twitter metadata 會使用實際存在、具替代文字且符合品牌系統的分享圖片

#### Scenario: 搜尋引擎檢查網站
- **WHEN** 爬蟲請求 `/robots.txt` 或 `/sitemap-index.xml`
- **THEN** robots 會指向 `www` sitemap URL
- **AND** sitemap 只包含真實公開的 canonical 頁面
- **AND** redirect、closed form 與 private evidence 不會被索引成另一個產品頁

#### Scenario: 搜尋引擎讀取結構化資料
- **WHEN** 爬蟲解析上線頁面
- **THEN** 網站會輸出與可見 established claims 一致的有效 WebSite、Person、Organization 或 Service JSON-LD
- **AND** 結構化資料不會包含捏造的評論、彙總評分、價格、availability 或 closed offer

### Requirement: 網站可靜態建置
網站 SHALL 能以不使用 Worker、伺服器 API、資料庫或會員系統的 Cloudflare Pages 靜態 Astro 網站完成建置。

#### Scenario: 執行驗證
- **WHEN** 執行 `npm run verify`
- **THEN** Astro 診斷與正式環境建置都會成功
- **AND** 建置會輸出所有 current canonical 頁面、隱私頁與錯誤頁

## REMOVED Requirements

### Requirement: 網站支援主題切換
**Reason**: The manual theme control is not part of the selected brand or a verified visitor task, and it adds state, privacy text, and visual QA cost without current evidence of value.

**Migration**: The rebuilt site SHALL use one accessible brand theme, honor operating-system contrast and reduced-motion preferences, and remove theme preference storage and related privacy claims.

#### Scenario: Manual theme control is removed
- **WHEN** a visitor opens any public page
- **THEN** the page SHALL NOT render a manual theme switch
- **AND** the site SHALL NOT store a theme preference in local storage

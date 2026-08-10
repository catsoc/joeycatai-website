### Requirement: 網站有共用版型
網站 SHALL 使用共用版型來呈現公開頁面。

#### Scenario: 一般頁面顯示
- **WHEN** 使用者打開網站頁面
- **THEN** 頁面會顯示導覽列
- **AND** 頁面會顯示主要內容區
- **AND** 頁面會顯示頁尾

### Requirement: 網站支援主題切換
網站 SHALL 讓使用者切換淺色與深色模式，並保留選擇。

#### Scenario: 使用者切換主題
- **WHEN** 使用者按下主題切換按鈕
- **THEN** 網站會切換明暗模式
- **AND** 下次再打開時會保留設定

### Requirement: 首頁展示重點內容
網站 SHALL 在首頁展示一人公司定位、服務方案、適合對象、合作流程、信任區塊、資源入口與合作 CTA。

#### Scenario: 使用者打開首頁
- **WHEN** 使用者打開 `/`
- **THEN** 頁面會顯示文科橘貓的一人公司服務主張
- **AND** 頁面會顯示服務方案入口
- **AND** 頁面會顯示適合對象
- **AND** 頁面會顯示合作流程
- **AND** 頁面會顯示信任區塊
- **AND** 頁面會顯示免費資源入口
- **AND** 頁面會顯示合作洽詢 CTA

### Requirement: 網站提供關於頁
網站 SHALL 提供關於我頁面來介紹作者背景。

#### Scenario: 使用者打開關於頁
- **WHEN** 使用者打開 `/about`
- **THEN** 頁面會顯示文科橘貓的品牌脈絡
- **AND** 頁面會顯示網站內容方向
- **AND** 頁面會顯示工作原則

### Requirement: 網站提供服務頁
網站 SHALL 提供服務方案頁，說明文科橘貓的一人公司服務、適合對象、合作流程與 FAQ。

#### Scenario: 使用者打開服務頁
- **WHEN** 使用者打開 `/services`
- **THEN** 頁面會顯示服務方案
- **AND** 頁面會顯示適合對象
- **AND** 頁面會顯示合作流程
- **AND** 頁面會顯示 FAQ
- **AND** 頁面會提供聯絡入口

### Requirement: 網站提供資源文章系統
網站 SHALL 從 blog content collection 讀取資源文章並產生列表與內頁。

#### Scenario: 顯示文章列表
- **WHEN** 使用者打開 `/blog`
- **THEN** 頁面會列出已發布文章
- **AND** 草稿文章不會出現在公開列表

#### Scenario: 顯示文章內頁
- **GIVEN** 某篇文章存在
- **WHEN** 使用者打開 `/blog/<slug>`
- **THEN** 頁面會顯示標題、描述、日期、標籤與文章內容

### Requirement: 網站提供案例系統
網站 SHALL 從 projects content collection 讀取案例與打樣並產生列表與內頁。

#### Scenario: 顯示案例列表
- **WHEN** 使用者打開 `/projects`
- **THEN** 頁面會列出案例與打樣
- **AND** 精選案例會優先顯示

#### Scenario: 顯示案例內頁
- **GIVEN** 某個案例存在
- **WHEN** 使用者打開 `/projects/<slug>`
- **THEN** 頁面會顯示標題、描述、日期、狀態與內容

### Requirement: 網站提供標籤瀏覽
網站 SHALL 提供 tags 頁面與 tag 結果頁。

#### Scenario: 顯示標籤索引
- **WHEN** 使用者打開 `/tags`
- **THEN** 頁面會列出所有標籤
- **AND** 每個標籤會顯示數量

#### Scenario: 顯示特定標籤內容
- **GIVEN** 某個 tag 存在
- **WHEN** 使用者打開 `/tags/<tag-slug>`
- **THEN** 頁面會列出該標籤對應的文章與專案

### Requirement: 文章列表支援標籤篩選
網站 SHALL 讓使用者在文章列表頁用 tag 篩選文章。

#### Scenario: 使用者選擇標籤
- **WHEN** 使用者在 `/blog` 點擊某個 tag
- **THEN** 頁面只顯示符合該 tag 的文章

### Requirement: 網站提供聯絡方式
網站 SHALL 在聯絡頁與頁尾提供公開的聯絡資訊。

#### Scenario: 使用者打開聯絡頁
- **WHEN** 使用者打開 `/contact`
- **THEN** 頁面會顯示 email
- **AND** 頁面會顯示社群連結
- **AND** 頁面會顯示適合洽詢的合作方向

#### Scenario: 使用者查看頁尾
- **WHEN** 使用者查看任一公開頁面頁尾
- **THEN** 頁尾會顯示社群連結
- **AND** 頁尾會顯示 RSS 連結

### Requirement: 網站提供 SEO 與分享資訊
網站 SHALL 輸出基本 SEO、Open Graph 與 Twitter metadata。

#### Scenario: 一般頁面輸出 metadata
- **WHEN** 頁面被渲染
- **THEN** 頁面會有 title、description、canonical URL
- **AND** 頁面會有 Open Graph metadata
- **AND** 頁面會有 Twitter metadata

### Requirement: 網站提供 RSS 與 llms.txt
網站 SHALL 提供 RSS feed 與給機器讀取的內容索引。

#### Scenario: RSS feed
- **WHEN** 使用者或工具請求 `/rss.xml`
- **THEN** 會拿到文章 feed

#### Scenario: llms.txt
- **WHEN** 使用者或工具請求 `/llms.txt`
- **THEN** 會拿到文章與專案清單

### Requirement: 網站可靜態建置
網站 SHALL 能以靜態網站方式通過建置。

#### Scenario: 執行驗證
- **WHEN** 執行 `npm run verify`
- **THEN** 專案應能通過檢查與建置

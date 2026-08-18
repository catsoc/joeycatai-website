# website Specification

## Purpose

定義網站作為靜態站台必須輸出什麼：共用版型、六個上線頁面各自的內容義務、SEO 與結構化資料、隱私揭露、數據分析邊界，以及可建置條件。這份規格約束「網站輸出什麼、不輸出什麼」，不涉及視覺樣式（見 [brand-interface](../brand-interface/spec.md)）或旅程順序設計（見 [commercial-journey](../commercial-journey/spec.md)）。

## Requirements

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

### Requirement: 首頁展示重點內容
網站 SHALL 在首頁依序呈現兩種卡點的辨識、工作證據、兩項服務、適配邊界、工作方式與申請行動呼籲。

#### Scenario: 訪客打開首頁
- **WHEN** 訪客打開 `/`
- **THEN** 頁面會把主張標示為把重要的事做清楚、再把重複的事交得出去
- **AND** 頁面會分別描述決定卡住與工作卡住兩種問題狀態
- **AND** 頁面會連到服務詳情與申請頁
- **AND** 頁面不會呈現已移除的六週旗艦合作

#### Scenario: 訪客查看工作證據
- **WHEN** 訪客閱讀首頁的工作證據區塊
- **THEN** 頁面會呈現匿名化的工作動作與留下的產物
- **AND** 頁面會附上說明目前證據範圍與待驗證事項的但書
- **AND** 頁面不會顯示捏造的見證、客戶標誌或成果數字

#### Scenario: 訪客判斷是否適合
- **WHEN** 訪客閱讀首頁的適配區塊
- **THEN** 頁面會分別標示適合與不適合的情況
- **AND** 頁面會區分已驗證經驗與合作承諾交付

### Requirement: 網站提供關於頁
網站 SHALL 提供關於頁，說明創辦者背景、工作信念、服務邊界與證據取向。

#### Scenario: 訪客打開關於頁
- **WHEN** 訪客打開 `/about`
- **THEN** 頁面會呈現文科橘貓的品牌脈絡
- **AND** 頁面會說明創辦者以人文視角處理 AI 輔助工作系統
- **AND** 頁面會說明檢查假設、共建、驗證與移交的工作順序
- **AND** 頁面不會把創辦者描述為泛用軟體外包公司或 Prompt 講師

### Requirement: 網站提供服務頁
The site SHALL provide a service page led by the two current purchase tasks: business decision calibration and AI workflow building and transfer.

#### Scenario: 訪客比較目前服務
- **WHEN** a visitor opens `/services`
- **THEN** the page first explains how to recognize the relevant problem state
- **AND** each service states its outcome, required inputs and participants, work sequence, deliverables, completion condition, and exclusions
- **AND** neither service is presented as a smaller alternative to a six-week flagship engagement
- **AND** the page explains that a fixed scope and quotation follow fit review without inventing a public price

#### Scenario: 訪客查看服務證據與方法
- **WHEN** the visitor continues through `/services`
- **THEN** evidence or method context appears adjacent to the service claims it supports
- **AND** validation caveats do not replace the concrete service result
- **AND** the final primary action links to application readiness and the application page

### Requirement: 網站提供申請流程
The site SHALL provide one application page for business decision calibration, AI workflow building and transfer, or help classifying a concrete problem.

#### Scenario: 訪客查看申請流程
- **WHEN** a visitor opens `/apply`
- **THEN** the page first states who is ready to apply, what material is required, and what happens after submission
- **AND** the page states the five-to-eight-minute form completion time and three-business-day review time
- **AND** the page explains that an accepted applicant receives a proposed scope and quotation before scheduling
- **AND** detailed privacy disclosure remains available without preceding the readiness decision

#### Scenario: 訪客開始申請
- **GIVEN** the site has a valid Google Form URL for the current service model
- **WHEN** the visitor activates the application action
- **THEN** Google Forms opens as an external destination
- **AND** the action identifies the external destination before activation

#### Scenario: 申請表單尚未設定
- **GIVEN** the site does not have a valid Google Form URL for the current service model
- **WHEN** the visitor opens `/apply`
- **THEN** the page states that applications are closed
- **AND** the page provides the public business email as a fallback
- **AND** the page does not render a broken or placeholder form link

### Requirement: 網站提供隱私說明
The site SHALL publish a plain-language privacy notice covering application data, site analytics, email delivery, retention, visitor choices, and contact details.

#### Scenario: 訪客查看隱私資訊
- **WHEN** a visitor opens `/privacy`
- **THEN** the page identifies Google Forms, Cloudflare, and Zoho as relevant processors or service providers
- **AND** the page states that applications not converted to paid work are retained for no longer than twelve months
- **AND** the page warns applicants not to submit health, counseling, family, identity-document, or financial-account data
- **AND** the page does not describe theme-preference storage after the theme control is removed

### Requirement: 網站提供聯絡方式
網站 SHALL 把商業洽詢導向申請流程，同時保留公開商務信箱處理例外聯絡。

#### Scenario: 訪客打開舊聯絡路由
- **WHEN** 訪客請求 `/contact`
- **THEN** 伺服器回應會將訪客永久重新導向 `/apply`

#### Scenario: 訪客查看頁尾
- **WHEN** 訪客查看任何公開上線頁面的頁尾
- **THEN** 頁尾會連到申請頁與隱私頁
- **AND** 頁尾會提供公開商務信箱與 Threads 個人頁

### Requirement: 網站採最小化數據分析
The website SHALL use a minimal measurement stack consisting of Cloudflare Web Analytics, Google Search Console, and Google Form response counts.

#### Scenario: Website records aggregate traffic
- **WHEN** production analytics is enabled in Cloudflare
- **THEN** the site records aggregate traffic and web performance through Cloudflare Web Analytics
- **AND** the website does not load Google Analytics 4

#### Scenario: Business owner reviews conversion
- **WHEN** the business owner reviews Google Form responses
- **THEN** the response count acts as the source of truth for submitted applications
- **AND** the public website does not require a custom conversion database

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

### Requirement: Public claims follow evidence and freshness states
The website SHALL publish only claims that can be traced to a current internal source, a verified work record, and an allowed public-disclosure state.

#### Scenario: A time-bounded canonical source has expired
- **GIVEN** an internal document is marked canonical but its stated operating period has ended
- **WHEN** a public page is generated
- **THEN** the website SHALL NOT present the expired offer, price, duration, or capacity as current
- **AND** the expired document SHALL remain historical evidence rather than the controlling public source

#### Scenario: Current working sources disagree
- **GIVEN** a working draft and a newer working artifact contain conflicting product claims
- **WHEN** the conflict has not been resolved in a verified commercial source
- **THEN** the website SHALL publish only the stable intersection supported by both sources
- **AND** the website SHALL omit the conflicting price, duration, bundle, or outcome claim

#### Scenario: Evidence is presented publicly
- **WHEN** a visitor reads a trust or evidence section
- **THEN** the website SHALL distinguish repeated work actions from verified customer adoption and independent maintenance
- **AND** the website SHALL NOT expose client identity, unapproved quotations, private transcripts, or unverified outcome metrics

##### Example: A repeated action is not presented as a customer outcome
- **GIVEN** public-safe records show that scattered transcripts, notes, and business sources were repeatedly consolidated into reviewable decisions
- **AND** there is no verified record of long-term customer adoption or independent maintenance
- **WHEN** the evidence section is rendered
- **THEN** the website SHALL present source consolidation as an observed work action
- **AND** it SHALL label adoption and maintenance as still under validation

### Requirement: Application choices match the public service model
The website SHALL keep the application page and the external Google Form aligned with the two public purchase tasks.

#### Scenario: The application form is aligned and available
- **GIVEN** the configured Google Form is public and uses the current service model
- **WHEN** a visitor starts an application
- **THEN** the available choices SHALL be `商業決策校準`, `AI 工作流建置與移交`, and `請協助判斷`
- **AND** the form SHALL NOT offer the removed six-week flagship or a standalone practice-cycle product

#### Scenario: The application form is unavailable or outdated
- **GIVEN** the configured Google Form is unavailable or still contains a removed service option
- **WHEN** a visitor opens `/apply`
- **THEN** the website SHALL display that applications are temporarily closed
- **AND** the website SHALL provide `hello@joeycatai.com` as the fallback contact
- **AND** the website SHALL NOT render an active link to the outdated form

#### Scenario: The visitor reviews application data use
- **WHEN** a visitor reads the application page or Google Form introduction
- **THEN** the content SHALL identify the collector, purpose, requested data categories, use period, service providers, user rights, and the effect of not providing required data
- **AND** the content SHALL instruct the visitor not to submit health, counselling, family, identity-document, financial-account, password, or unnecessary third-party data

##### Example: Required application notice remains consistent across surfaces
- **GIVEN** the application requests identity, contact, current-status, problem, material, expected-outcome, constraint, service-choice, and consent data
- **WHEN** a visitor compares `/apply`, `/privacy`, and the Google Form introduction
- **THEN** all three surfaces SHALL identify 李肇原／文科橘貓 as collector and explain the service-fit, reply, quotation, and arrangement purposes
- **AND** all three surfaces SHALL state the use period, regions and providers, human-review and digital-handling methods, statutory rights, refusal consequence, and sensitive-data prohibition

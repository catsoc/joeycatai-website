## ADDED Requirements

### Requirement: Site configuration has a single source of truth

The website SHALL keep each externally-facing configuration value in exactly one authoritative location, and every consumer SHALL read it from that location.

#### Scenario: The application form address is used

- **WHEN** the application page, the environment example, or a verification script needs the application form address or the current service model identifier
- **THEN** each consumer reads the value from the shared site configuration or from the documented environment variable
- **AND** the value SHALL NOT be duplicated as an independent literal in a second file that can drift

#### Scenario: A configuration value changes

- **GIVEN** the application form address or the service model identifier is replaced
- **WHEN** the site is rebuilt and verified
- **THEN** the change takes effect through one edit plus its documented environment override
- **AND** verification fails if any consumer still asserts the previous value

---

### Requirement: Static responses carry a declared header baseline

The website SHALL declare the security and caching headers it serves, and the declared baseline SHALL match what the deployed static host actually returns.

#### Scenario: A public page is served

- **WHEN** a visitor requests a launch page
- **THEN** the response carries the declared content-type, framing, referrer, and permissions policy headers
- **AND** the declared baseline records whether a content security policy and a strict transport policy are served, or records the reason they are deliberately absent

#### Scenario: The site ships inline script

- **GIVEN** the build inlines a component script into the page
- **WHEN** a content security policy is declared
- **THEN** the policy and the inlining strategy are stated together so that one does not silently break the other
- **AND** the site SHALL NOT declare a policy that the rendered output cannot satisfy

---

### Requirement: Public URLs have one served shape

The website SHALL serve each launch route at exactly one URL shape, and the canonical URL, the sitemap entry, and internal links SHALL all use that shape.

#### Scenario: A visitor requests a launch route

- **WHEN** a visitor or a crawler requests a launch route at the shape the site publishes
- **THEN** the host returns the page directly
- **AND** the request SHALL NOT be answered with an intermediate permanent or temporary redirect to a different trailing-slash form

#### Scenario: Metadata declares a route address

- **WHEN** the canonical link, the Open Graph URL, and the sitemap entry are generated for a launch route
- **THEN** all three use the same shape that the host returns with a success status
- **AND** the site SHALL NOT declare one shape while serving another

#### Scenario: The route shape is configured

- **WHEN** the trailing-slash policy and the build output format are set
- **THEN** the two settings agree with each other and with the static host's behaviour for the resulting output
- **AND** the chosen shape is recorded so that later changes do not silently reintroduce a redirect hop

## MODIFIED Requirements

### Requirement: 網站有共用版型
網站 SHALL 對所有公開上線頁面使用同一個共用版型。

#### Scenario: 顯示公開頁面
- **WHEN** 訪客打開公開上線頁面
- **THEN** 頁面會顯示導覽列、主要內容區與頁尾
- **AND** 主導覽的可及名稱涵蓋首頁、服務、關於與申請四個目的地
- **AND** 首頁入口可以由品牌連結承擔，但該連結必須有指向首頁的可及名稱
- **AND** 頁尾包含隱私說明與公開商務聯絡管道

#### Scenario: 訪客偏好減少動態效果
- **WHEN** 訪客在作業系統啟用減少動態效果
- **THEN** 網站會停用非必要動畫與平滑捲動

---

### Requirement: 網站提供聯絡方式
網站 SHALL 把商業洽詢導向申請流程，同時保留公開商務信箱處理例外聯絡，並且只用一個機制處理舊聯絡路由。

#### Scenario: 訪客打開舊聯絡路由
- **WHEN** 訪客請求 `/contact`
- **THEN** 伺服器回應會將訪客永久重新導向 `/apply`
- **AND** 該永久轉址由靜態主機的轉址設定產生，並被記載為唯一正本
- **AND** 建置不會同時輸出第二個 `/contact` HTML 資產作為競爭來源

#### Scenario: 站台被部署到不套用轉址設定的環境
- **GIVEN** 靜態主機不解析專案的轉址設定檔
- **WHEN** 訪客請求 `/contact`
- **THEN** 專案文件說明此環境下 `/contact` 的預期行為
- **AND** 網站不會在沒有說明的情況下回應一個看起來成功、實際不是永久轉址的頁面

#### Scenario: 訪客查看頁尾
- **WHEN** 訪客查看任何公開上線頁面的頁尾
- **THEN** 頁尾會連到申請頁與隱私頁
- **AND** 頁尾會提供公開商務信箱與 Threads 個人頁

---

### Requirement: 網站可靜態建置
網站 SHALL 能以不使用 Worker、伺服器 API、資料庫或會員系統的 Cloudflare Pages 靜態 Astro 網站完成建置，且驗證 SHALL 同時涵蓋型別、建置與渲染結果。

#### Scenario: 執行驗證
- **WHEN** 執行 `npm run verify`
- **THEN** 型別檢查與正式環境建置都會成功
- **AND** 建置輸出首頁、服務、關於、申請、隱私與錯誤頁
- **AND** 渲染驗收會在四個定義的視窗尺寸跑完所有上線路由，並在溢出、對比、焦點可見性或鍵盤操作失敗時讓驗證失敗

#### Scenario: 驗證在乾淨環境執行
- **GIVEN** 一個只安裝專案相依套件的乾淨環境
- **WHEN** 執行驗證
- **THEN** 渲染驗收可以在不指定作業系統、不手動安裝瀏覽器路徑的情況下執行
- **AND** 驗證所需的瀏覽器取得方式被記載在專案文件中

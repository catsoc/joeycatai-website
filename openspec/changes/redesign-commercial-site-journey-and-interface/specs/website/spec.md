## MODIFIED Requirements

### Requirement: 網站有共用版型
The site SHALL use one shared layout for every public page.

#### Scenario: 顯示公開頁面
- **WHEN** a visitor opens a public page
- **THEN** the page displays a navigation region, one main content region, and a footer
- **AND** the brand link returns to the homepage
- **AND** the main navigation includes services, about, and application
- **AND** work or insight links appear only when the corresponding content is published
- **AND** the footer includes the public business contact and privacy information

#### Scenario: 訪客偏好減少動態效果
- **WHEN** the visitor enables reduced motion at operating-system level
- **THEN** the site disables non-essential transitions and smooth scrolling

### Requirement: 首頁展示重點內容
The homepage SHALL present the current value proposition, public work evidence, the two current services, founder or method context, and a progressive next action.

#### Scenario: 訪客打開首頁
- **WHEN** a visitor opens `/`
- **THEN** the hero states that the service helps make important work clear and repeatable work transferable
- **AND** the primary hero action links to service details
- **AND** public work evidence appears before the detailed service comparison
- **AND** decision calibration and AI workflow transfer are presented as two current services of equal level
- **AND** the homepage does not present `從方向到工作系統` as a current flagship service

#### Scenario: 訪客判斷是否適合
- **WHEN** the visitor evaluates evidence, services, and fit information
- **THEN** the page distinguishes observed work from promised deliverables and work still under validation
- **AND** fit boundaries appear near service evaluation rather than replacing the main value proposition
- **AND** the page does not display fabricated testimonials, client logos, case studies, or outcome figures

### Requirement: 網站提供關於頁
The site SHALL provide an about page that establishes the founder's identity, relevant humanistic and AI practice, work method, evidence discipline, and boundaries in that order.

#### Scenario: 訪客打開關於頁
- **WHEN** a visitor opens `/about`
- **THEN** the page explains the 文科橘貓 brand context and identifies 李肇原
- **AND** the page connects humanities, evidence review, AI workflow building, and handoff practice to the two current services
- **AND** the page presents relevant work experience or evidence before detailed exclusions
- **AND** the page does not position the founder as a generic software outsourcing vendor, life coach, or prompt instructor
- **AND** the primary next action links to service evaluation rather than immediate form submission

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
The site SHALL direct commercial enquiries into application readiness while retaining a public business email for exceptional contact.

#### Scenario: 訪客打開舊聯絡路由
- **WHEN** a visitor requests `/contact`
- **THEN** the server permanently redirects the visitor to `/apply`

#### Scenario: 訪客查看頁尾
- **WHEN** a visitor views the footer on a public page
- **THEN** the footer groups service, company, published content, contact, and legal destinations
- **AND** the footer links to the application page and privacy page
- **AND** the footer provides the public business email and Threads profile
- **AND** the footer does not render an empty published-content group

## REMOVED Requirements

### Requirement: 網站支援主題切換
**Reason**: The manual theme switch adds a product-setting control to a professional service navigation and doubles the visual-system surface without supporting the customer's core journey.

**Migration**: Remove the theme button, theme initialization script, and stored theme preference. Use one controlled brand theme with verified contrast and reduced-motion behavior.

#### Scenario: Existing theme preference is retired
- **GIVEN** a returning visitor has an existing theme value in local storage
- **WHEN** the redesigned site loads
- **THEN** the site ignores the legacy value and renders the single brand theme
- **AND** no theme control is displayed

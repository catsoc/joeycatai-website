## ADDED Requirements

### Requirement: 網站提供申請流程
The website SHALL provide a dedicated application page for the flagship engagement and the two scoped services.

#### Scenario: Visitor reviews the application process
- **WHEN** a visitor opens `/apply`
- **THEN** the page displays the service boundaries, expected preparation, five-to-eight-minute form estimate, three-business-day review time, and the next step for accepted applicants
- **AND** the page states that accepted applicants receive a fixed scope and one quotation before receiving a private booking link

#### Scenario: Visitor starts an application
- **GIVEN** a valid Google Form URL is configured
- **WHEN** a visitor activates an application call to action
- **THEN** the Google Form opens as an external destination
- **AND** the call to action identifies that the visitor is leaving the website

#### Scenario: Application form is not configured
- **GIVEN** no valid Google Form URL is configured
- **WHEN** a visitor opens `/apply`
- **THEN** the page displays that applications are not yet open
- **AND** the page provides the public business email as a fallback
- **AND** the page does not render a broken or placeholder form link

### Requirement: 網站提供隱私說明
The website SHALL publish a plain-language privacy page covering application data, website analytics, email delivery, retention, visitor choices, and contact details.

#### Scenario: Visitor reviews privacy information
- **WHEN** a visitor opens `/privacy`
- **THEN** the page identifies Google Forms, Cloudflare, and Zoho as relevant processors or service providers
- **AND** the page states that unconverted application records are retained for no longer than twelve months
- **AND** the page instructs applicants not to submit health, counselling, family, identity-document, or financial-account information

#### Scenario: Visitor uses the theme control
- **WHEN** the website stores the visitor's theme preference
- **THEN** the privacy page identifies local storage as the storage mechanism
- **AND** the website does not claim to set marketing cookies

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

## MODIFIED Requirements

### Requirement: 網站有共用版型
The website SHALL use one shared layout for all public launch pages.

#### Scenario: Public page is displayed
- **WHEN** a visitor opens a public launch page
- **THEN** the page displays a navigation bar, primary content area, and footer
- **AND** the primary navigation contains Home, Services, About, and Apply
- **AND** the footer contains Privacy and the public business contact channel

#### Scenario: Visitor prefers reduced motion
- **WHEN** a visitor has enabled reduced motion at operating-system level
- **THEN** non-essential website animation and smooth scrolling are disabled

### Requirement: 首頁展示重點內容
The website SHALL present the solo-business positioning, flagship engagement, scoped alternatives, fit boundaries, evidence, and application call to action on the homepage.

#### Scenario: Visitor opens the homepage
- **WHEN** a visitor opens `/`
- **THEN** the page identifies the audience as solo businesses and professionals preparing to turn expertise into a solo business
- **AND** the page presents the proposition about turning direction, services, and ways of working into a verifiable, executable, self-maintainable system
- **AND** the page identifies `從方向到工作系統` as the flagship engagement
- **AND** the page links to service details and the application page

#### Scenario: Visitor evaluates fit
- **WHEN** a visitor reads the homepage fit section
- **THEN** the page identifies suitable and unsuitable situations
- **AND** the page distinguishes verified experience from promised engagement outputs
- **AND** the page does not display fabricated testimonials, client logos, or outcome metrics

### Requirement: 網站提供關於頁
The website SHALL provide an About page that explains the founder's background, working belief, service boundaries, and approach to evidence.

#### Scenario: Visitor opens the About page
- **WHEN** a visitor opens `/about`
- **THEN** the page presents the 文科橘貓 brand context
- **AND** the page explains the founder's humanities-based perspective on AI-assisted work systems
- **AND** the page explains the working sequence of examining assumptions, co-building, validating, and handing over
- **AND** the page does not present the founder as a general-purpose coding agency or prompt instructor

### Requirement: 網站提供服務頁
The website SHALL provide a Services page led by the six-week `從方向到工作系統` flagship engagement and followed by two narrower alternatives.

#### Scenario: Visitor reviews the flagship engagement
- **WHEN** a visitor opens `/services`
- **THEN** the page states that the flagship lasts six weeks
- **AND** the page states that it includes four 75-minute meetings and no more than three written asynchronous checks
- **AND** the page states that the first cohort accepts no more than three engagements
- **AND** the page lists the decision map, evidence and validation log, workflow assets, maintenance boundary, and next-step decision as deliverables
- **AND** the page states that public pricing is not displayed and that accepted applicants receive one fixed-scope quotation

#### Scenario: Visitor reviews narrower alternatives
- **WHEN** a visitor reads beyond the flagship section
- **THEN** the page presents `一人公司決策校準` as a single-decision engagement
- **AND** the page presents `AI 工作流建置與移交` as a fixed-task workflow engagement
- **AND** each alternative states its scope, input, output, and boundary

#### Scenario: Visitor reviews the flagship outcome
- **WHEN** a visitor reads the flagship outcome section
- **THEN** the page defines the outcome as one direction or business decision, one real-world validation, and one independently repeatable AI-assisted workflow
- **AND** the page does not guarantee revenue, audience growth, or a complete business transformation

### Requirement: 網站提供聯絡方式
The website SHALL route commercial enquiries through the application flow while retaining a public business email for exceptional contact.

#### Scenario: Visitor opens the legacy contact route
- **WHEN** a visitor requests `/contact`
- **THEN** the server response permanently redirects the visitor to `/apply`

#### Scenario: Visitor views the footer
- **WHEN** a visitor views the footer of any public launch page
- **THEN** the footer links to the application page and privacy page
- **AND** the footer provides the public business email and Threads profile

### Requirement: 網站提供 SEO 與分享資訊
The website SHALL output canonical metadata, social sharing metadata, structured data, robots directives, and a sitemap for the launch pages.

#### Scenario: Launch page outputs metadata
- **WHEN** a launch page is rendered
- **THEN** the page contains a unique title and description
- **AND** the canonical URL uses the `https://www.joeycatai.com` origin
- **AND** Open Graph and Twitter metadata use an existing 1200 by 630 pixel PNG image

#### Scenario: Search engine inspects the site
- **WHEN** a crawler requests `/robots.txt` or `/sitemap-index.xml`
- **THEN** robots points to the `www` sitemap URL
- **AND** the sitemap contains only real public launch pages
- **AND** `/contact` is not indexed as a separate canonical page

#### Scenario: Search engine reads structured data
- **WHEN** a crawler parses a launch page
- **THEN** the site emits valid WebSite, Person, Organization, or Service JSON-LD matching visible claims
- **AND** the structured data does not contain fabricated reviews or aggregate ratings

### Requirement: 網站可靜態建置
The website SHALL build as a static Astro site for Cloudflare Pages without a Worker, server API, database, or member system.

#### Scenario: Verification runs
- **WHEN** `npm run verify` is executed
- **THEN** type checks and the production build complete successfully
- **AND** the build outputs the homepage, services, about, apply, privacy, and error pages

## REMOVED Requirements

### Requirement: 網站提供資源文章系統
**Reason**: The launch has no verified editorial library, and the only article is placeholder content.
**Migration**: Remove the public blog routes and placeholder article. Add an editorial system in a later verified change after publishable articles exist.

#### Scenario: Visitor requests a removed blog route
- **WHEN** a visitor requests `/blog` or a former blog detail path
- **THEN** the launch does not expose a blog index or placeholder article

### Requirement: 網站提供案例系統
**Reason**: The current project entry describes the website itself and does not function as externally verified client evidence.
**Migration**: Replace launch-time case pages with anonymized evidence summaries embedded in the homepage and Services page.

#### Scenario: Visitor looks for evidence
- **WHEN** a visitor reviews the homepage or Services page
- **THEN** the site displays inline anonymized evidence instead of a project catalog

### Requirement: 網站提供標籤瀏覽
**Reason**: Tags have no useful public content after the placeholder collections are removed.
**Migration**: Remove public tag routes until a real editorial library requires taxonomy navigation.

#### Scenario: Visitor requests a removed tag route
- **WHEN** a visitor requests `/tags` or a former tag detail path
- **THEN** the launch does not expose a tag index or tag result page

### Requirement: 文章列表支援標籤篩選
**Reason**: The public article list is removed from the launch scope.
**Migration**: Reintroduce filtering only with a future verified article library.

#### Scenario: Launch navigation is displayed
- **WHEN** a visitor uses the launch website
- **THEN** the site does not present article filtering controls

### Requirement: 網站提供 RSS 與 llms.txt
**Reason**: Both outputs currently expose placeholder or empty content collections.
**Migration**: Reintroduce machine-readable feeds with a future editorial capability backed by real publishable content.

#### Scenario: Crawler requests removed machine-readable feeds
- **WHEN** a crawler requests `/rss.xml` or `/llms.txt`
- **THEN** the launch does not publish placeholder collection feeds

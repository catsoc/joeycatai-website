## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: 首頁展示重點內容
The website SHALL present the current brand proposition, two purchase-task routes, fit boundaries, evidence states, and application call to action on the homepage.

#### Scenario: Visitor opens the homepage
- **WHEN** a visitor opens `/`
- **THEN** the page SHALL describe helping people navigate important and messy work and make the next step verifiable
- **AND** the page SHALL route visitors to `商業決策校準` for one costly decision or `AI 工作流建置與移交` for one repeatable professional task
- **AND** the page SHALL link to the Services and Apply pages

#### Scenario: Visitor evaluates the public offer structure
- **WHEN** a visitor reads the homepage service section
- **THEN** the page SHALL present the two routes at the same hierarchy level
- **AND** the page SHALL NOT present a six-week flagship, fixed meeting count, cohort capacity, or a promise that every decision becomes an AI workflow

##### Example: Two purchase tasks replace the removed flagship
- **GIVEN** the current public model contains `商業決策校準` and `AI 工作流建置與移交` and no verified six-week flagship
- **WHEN** the homepage service section is rendered
- **THEN** both current services SHALL appear as sibling routes with their own destination links
- **AND** no parent offer SHALL add a six-week duration, fixed meeting count, cohort capacity, or mandatory workflow outcome

#### Scenario: Visitor evaluates fit and trust
- **WHEN** a visitor reads the fit and evidence sections
- **THEN** the page SHALL identify the materials and participation required for each route
- **AND** the page SHALL distinguish observed work patterns from outcomes that remain under validation
- **AND** the page SHALL NOT display fabricated testimonials, client logos, or outcome metrics

##### Example: A visitor can distinguish route requirements from evidence limits
- **GIVEN** a visitor has either one costly decision or one repeatable professional task and can provide relevant materials
- **WHEN** the visitor reads the fit and evidence sections
- **THEN** the page SHALL state the inputs and participation required for the matching route
- **AND** repeated work actions SHALL be separated from unverified adoption or maintenance outcomes without logos, testimonials, or metrics

### Requirement: 網站提供關於頁
The website SHALL provide an About page that explains the founder's public background, stable brand belief, working methods, evidence stance, and service boundaries.

#### Scenario: Visitor opens the About page
- **WHEN** a visitor opens `/about`
- **THEN** the page SHALL present the 文科橘貓 brand context and 李肇原's humanities and social-science perspective
- **AND** the page SHALL explain problem clarification, counterevidence, rapid learning, and co-building as observable work actions
- **AND** the page SHALL distinguish `穿透 → 共決 → 驗證` for decision work from `穿透 → 共建 → 測試 → 移交` for workflow work

#### Scenario: Visitor evaluates professional boundaries
- **WHEN** a visitor reads the About page boundaries
- **THEN** the page SHALL state that the founder is not acting as a general-purpose prompt instructor, software agency, life coach, therapist, lawyer, financial adviser, or medical professional
- **AND** the page SHALL NOT use private counselling, family, or identity material as public brand evidence

##### Example: Public identity does not imply regulated or private roles
- **GIVEN** the About page describes humanities and social-science training plus AI workflow practice
- **WHEN** a visitor reaches the professional-boundaries section
- **THEN** the page SHALL explicitly exclude the listed teaching, agency, coaching, therapeutic, legal, financial, and medical roles
- **AND** it SHALL use only public-safe professional evidence rather than counselling, family, or identity material

### Requirement: 網站提供服務頁
The website SHALL provide a Services page organized around one costly decision and one repeatable AI-assisted workflow.

#### Scenario: Visitor reviews business decision calibration
- **WHEN** a visitor reads the `商業決策校準` section
- **THEN** the page SHALL state the purchase task, required evidence, bounded working process, deliverables, completion conditions, review rule, and exclusions
- **AND** completion SHALL require a chosen option, explicitly rejected alternatives, one next action, evidence to collect, and a condition that reopens the decision
- **AND** the service SHALL NOT promise an independently repeatable workflow as its default outcome

#### Scenario: Visitor reviews AI workflow build and handoff
- **WHEN** a visitor reads the `AI 工作流建置與移交` section
- **THEN** the page SHALL state the purchase task, operator, fixed data source, quality threshold, test cases, handoff conditions, support boundary, and exclusions
- **AND** completion SHALL require an unseen-case test, an independent rerun by the named operator, and a documented recovery path
- **AND** a second workflow, operator role, data source, or goal SHALL require a separately scoped engagement

#### Scenario: Visitor reviews unvalidated offers
- **WHEN** a visitor reads the Services page
- **THEN** the page SHALL NOT present the AI practice cycle as a standalone public product
- **AND** the page SHALL NOT publish a general price, fixed six-week duration, meeting count, asynchronous-support count, or cohort capacity without a newer verified source

##### Example: A proposed practice cycle remains subordinate to workflow work
- **GIVEN** the AI practice cycle has proposal or pilot evidence but no verified independent sale and delivery record
- **WHEN** the Services page is rendered
- **THEN** the practice cycle SHALL appear only as an optional pilot or extension within workflow work, if it appears at all
- **AND** it SHALL NOT have a standalone product card, general price, fixed duration, support count, or capacity claim

### Requirement: 網站提供聯絡方式
The website SHALL route commercial enquiries through the application flow while retaining a public business email for exceptional or closed-state contact.

#### Scenario: Visitor opens the legacy contact route
- **WHEN** a visitor requests `/contact`
- **THEN** the response SHALL permanently redirect the visitor to `/apply`

#### Scenario: Visitor views the footer
- **WHEN** a visitor views the footer of any public page
- **THEN** the footer SHALL link to Services, About, Apply, and Privacy
- **AND** the footer SHALL provide `hello@joeycatai.com` and the public Threads profile

### Requirement: 網站提供 SEO 與分享資訊
The website SHALL output canonical metadata, social sharing metadata, and structured data that match the current visible brand and service claims.

#### Scenario: Public page outputs metadata
- **WHEN** a public page is rendered
- **THEN** the page SHALL contain a unique title and description using the current purchase-task model
- **AND** the canonical URL SHALL use `https://www.joeycatai.com`
- **AND** Open Graph and Twitter metadata SHALL use an existing local sharing image

#### Scenario: Search engine reads structured data
- **WHEN** a crawler parses a public page
- **THEN** Person jobTitle and Service structured data SHALL match visible content
- **AND** structured data SHALL NOT contain the removed flagship, fabricated reviews, aggregate ratings, or unverified outcomes

##### Example: Structured services mirror the two visible routes
- **GIVEN** the visible services are `商業決策校準` and `AI 工作流建置與移交`
- **WHEN** a crawler parses the page JSON-LD
- **THEN** the Service names SHALL exactly match those two visible routes and the Person jobTitle SHALL describe the visible consultant and workflow scope
- **AND** the JSON-LD SHALL contain no removed flagship, review, aggregate-rating, or unverified-outcome fields

#### Scenario: Search engine evaluates AI-search support
- **WHEN** the site is prepared for Google Search and generative AI search features
- **THEN** the implementation SHALL rely on crawlable people-first HTML, canonical URLs, sitemap, visible expertise, and current Search Console data
- **AND** the site SHALL NOT add `llms.txt`, AI-only rewrites, inauthentic mentions, or unsupported schema as ranking claims

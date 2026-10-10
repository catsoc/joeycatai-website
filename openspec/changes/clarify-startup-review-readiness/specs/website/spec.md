## ADDED Requirements

### Requirement: The public site exposes a verified domain contact

The website SHALL use `catsoc@joeycatai.com` as its public contact email anywhere the active content pack generates an email link or contact reference.

#### Scenario: Reviewer verifies the company-domain email

- **WHEN** a reviewer opens a public page containing contact information
- **THEN** the page exposes `catsoc@joeycatai.com`
- **AND** the email domain matches `www.joeycatai.com`

### Requirement: The about page explains the business and bounded Claude usage

The website SHALL present 文科橘貓 as an independent advisory service, explain the repeatable decision-to-handoff workflow it is building, identify the bounded tasks performed with Claude, and state that important decisions and externally shared content remain subject to human review.

#### Scenario: Reviewer evaluates what the business is building

- **WHEN** a reviewer opens `/about`
- **THEN** the page identifies the target users and the repeatable advisory workflow
- **AND** the page identifies research, de-identified material analysis, and workflow prototyping as Claude-assisted tasks
- **AND** the page states that the current offering is an advisory service rather than a mature SaaS or fully automated product
- **AND** the page states that important decisions and external outputs receive human review

### Requirement: Startup review copy remains evidence bounded

The website MUST NOT claim an unverified legal entity, incorporation date, funding event, revenue result, customer result, API usage level, or released software product for the purpose of program review.

#### Scenario: Review-readiness content is published

- **WHEN** startup review information is rendered from the active content pack
- **THEN** every business-status and product-stage statement is limited to facts confirmed by the user or existing public service behavior
- **AND** the page does not present the advisory workflow as a released SaaS product

##### Example: Confirmed establishment month without an invented day

- **GIVEN** the operator confirms establishment in February 2025 but provides no exact approval day
- **WHEN** startup review information is rendered
- **THEN** the site states establishment in February 2025 and does not claim a specific day

### Requirement: The about page exposes a truthful business fact sheet

The website SHALL identify Joey Lee as the operator of 文科橘貓, identify Taiwan as the operating location, state that the practice was established and began service operations in February 2025, and state that the practice is bootstrapped with no outside funding. The website MUST NOT invent a legal entity name, registration number, or exact approval day.

#### Scenario: Reviewer checks the business identity

- **WHEN** a reviewer opens `/about`
- **THEN** the page exposes the operator, location, February 2025 establishment and operating start, funding status, and company-domain email
- **AND** the February 2025 establishment month and year are attributed to operator confirmation without claiming an exact approval day
- **AND** no unprovided legal entity name, registration number, or exact approval day is claimed

### Requirement: The about page exposes bounded public operating records

The website SHALL link to the public Buy Me a Coffee membership page, LINE OpenChat page, an external public workshop announcement, and a public podcast episode that identify 文科橘貓 or its operating activity. Each record SHALL state only the facts visible in its source and SHALL include a retrieval date or source-date boundary. The website MUST NOT convert public member counts, prices, purchase counts, audience counts, or appearances into revenue, active-client, conversion, or outcome claims.

#### Scenario: Reviewer checks operating activity beyond testimonials

- **WHEN** a reviewer opens `/about`
- **THEN** four distinct public operating-record links are available
- **AND** the Buy Me a Coffee record reports only the publicly displayed membership and content snapshot
- **AND** the LINE record reports only the publicly displayed community snapshot
- **AND** the workshop and podcast records establish only the named public activity or appearance
- **AND** the section states that these records do not establish revenue, active clients, conversion, or service outcomes

### Requirement: Public evidence links remain bounded and externally verifiable

The website SHALL link to at least ten existing HTTPS Threads main posts published by ten distinct third-party accounts. Each reference SHALL include a source-bounded paraphrase of the service activity described in that original post, and the section SHALL explain that the records do not establish quantified outcomes, current client status, or verified workflow transfer. A self-published testimonial copy, continuation posts from the same author, and recommendation replies in the same thread MUST NOT be counted toward the ten main references.

#### Scenario: Reviewer follows a public evidence link

- **WHEN** a reviewer opens the verification section on `/about`
- **THEN** at least ten links lead directly to public main posts on `www.threads.com`
- **AND** the ten qualifying links identify ten distinct third-party publishing accounts
- **AND** each link identifies the publishing account and summarizes only the service activity stated in the original post
- **AND** each reference asks the reviewer to read the original context
- **AND** self-published testimonial copies, continuation posts, and recommendation replies are not counted as separate main evidence
- **AND** the section contains no quotation, current-client claim, or outcome claim not present in the source

### Requirement: Review facts are machine readable and crawlable

The website SHALL expose the same business facts and bounded Claude usage summary in `/llms.txt`, and `robots.txt` SHALL explicitly allow `ClaudeBot`, `Claude-User`, and `Claude-SearchBot` to access public routes while retaining the `/contact` exclusion.

#### Scenario: Automated reviewer inspects the site

- **WHEN** an automated reviewer fetches `/llms.txt` and `/robots.txt`
- **THEN** `/llms.txt` identifies the operator, operating status, funding status, domain email, Claude-assisted tasks, and human-review boundary
- **AND** `/robots.txt` contains explicit groups for all three documented Anthropic crawlers
- **AND** each crawler group allows `/` and disallows `/contact`

### Requirement: The public site leads with the current advisory work

The website SHALL explain the current paid advisory work before describing future product ambitions. It SHALL identify real service materials as inputs, decision-gap diagnosis and one bounded real-world test as the current work unit, business and service diagnosis plus AI workflow co-research as current operating modes, and Claude as a bounded analysis aid under human judgment. It MUST NOT present an API prototype, complete workflow transfer, long-term independent reruns, or a cross-client software product as a proven current capability.

#### Scenario: A visitor evaluates the operating business

- **WHEN** a visitor opens the homepage or the first substantive section of `/about`
- **THEN** the visitor can identify the real materials reviewed, the diagnostic work performed, and the bounded next experiment produced
- **AND** the visitor can distinguish current business and service diagnosis from AI workflow co-research
- **AND** Claude is described as supporting de-identified evidence review, source tracing, hypothesis comparison, and decision-record preparation under human review
- **AND** unproven API product and workflow-transfer claims are absent

#### Scenario: A reviewer enters at the verification anchor

- **WHEN** a reviewer opens `/about#business-verification`
- **THEN** the verification fact sheet includes a concise current-operations statement
- **AND** the reviewer does not need to scroll backward to understand what the business currently does

### Requirement: The public site presents AI adoption and operator independence as the core business

The website SHALL identify AI application adoption for solo businesses and knowledge professionals with an established practice as the core business. It SHALL state that the engagement aims to leave the owner-operator able to start, review, correct, and maintain the resulting workflow. It SHALL identify Claude as the operating core of Joey Cat AI across instructional design, thinking and research, validation, implementation, and the creation of harnesses, Skills, or plugins when required. The website MUST distinguish this operating goal from unverified universal transfer, long-term independent rerun, and cross-client product claims.

#### Scenario: A prospective client understands the AI adoption promise

- **WHEN** a visitor opens the homepage or the first substantive section of `/about`
- **THEN** the visitor identifies solo businesses and knowledge professionals with an established practice as the target users
- **AND** the visitor identifies AI application adoption and client self-operation as the core service outcome
- **AND** business diagnosis and evidence review are presented as methods inside the adoption work rather than as a replacement core business

#### Scenario: A reviewer evaluates Claude integration and usage

- **WHEN** a reviewer opens `/about`, `/about#business-verification`, or `/llms.txt`
- **THEN** Claude is identified as the operating core of the practice across instructional design, research, validation, implementation, and harness, Skill, or plugin creation
- **AND** the engagement path proceeds from one real operating problem through co-design and real-material testing to guided operator use
- **AND** the site states that complete transfer and long-term independent operation remain subject to case-specific validation

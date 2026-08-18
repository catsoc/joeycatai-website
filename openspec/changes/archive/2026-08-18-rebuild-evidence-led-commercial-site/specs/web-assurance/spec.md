## ADDED Requirements

### Requirement: Search output matches visible commercial truth
Every indexable page SHALL provide unique people-first titles and descriptions, a canonical URL on `https://www.joeycatai.com`, crawlable internal links, and structured data that does not exceed visible verified claims.

#### Scenario: Search metadata is audited
- **WHEN** the production build is audited
- **THEN** each indexable page SHALL have one canonical URL, one descriptive title, and one descriptive main heading
- **AND** closed or evidence-only items SHALL NOT be represented as purchasable offers in structured data

### Requirement: Performance has lab and field evidence
The release SHALL record lab performance for core pages and SHALL record production field data when sufficient field data exists.

#### Scenario: Field data is available
- **WHEN** production 75th-percentile field data is available
- **THEN** LCP SHALL be at most 2.5 seconds
- **AND** INP SHALL be at most 200 milliseconds
- **AND** CLS SHALL be at most 0.1

#### Scenario: Field data is unavailable
- **WHEN** production field data is insufficient
- **THEN** the release record SHALL label the available result as a lab baseline
- **AND** the site SHALL NOT claim field Core Web Vitals compliance

### Requirement: Personal data collection is minimal and informed
Every collection route SHALL limit data to its verified purpose and SHALL present the required collection notice before submission.

#### Scenario: Visitor opens a collection route
- **WHEN** a visitor reaches a form or external joining action
- **THEN** the page SHALL identify the collector, purpose, data categories, use period, region, recipients, methods, visitor rights, and effect of not providing the data
- **AND** the page SHALL identify the external destination before navigation

#### Scenario: No business route is open
- **GIVEN** no route requiring an application is open
- **WHEN** the visitor opens the former application page
- **THEN** the site SHALL NOT expose the previous application form
- **AND** the site SHALL display current availability without collecting unnecessary data

### Requirement: Static-site security controls are verified
The production site SHALL use HTTPS, restrictive security headers compatible with required features, allowlisted external actions, dependency review, and no exposed secrets.

#### Scenario: Production security smoke test runs
- **WHEN** a deployment candidate is tested
- **THEN** HTTPS, CSP or equivalent content restrictions, framing protection, referrer policy, MIME sniffing protection, permissions policy, and external-link protections SHALL have dated results
- **AND** a critical failure SHALL block release

### Requirement: Deployment is observable and reversible
Every production release SHALL record its commit, deployment identifier, verification time, smoke-test result, and last known good rollback target.

#### Scenario: High-risk production regression occurs
- **WHEN** a live CTA, privacy notice, canonical route, or core visitor task fails
- **THEN** the operator SHALL restore the last known good deployment
- **AND** the failed release SHALL remain blocked until its contract passes again

### Requirement: Quality assurance combines automation and human review
The release SHALL combine build checks, automated accessibility checks, keyboard testing, zoom and reflow testing, responsive screenshots, cross-browser smoke tests, link checks, metadata checks, visual review, and representative task tests.

#### Scenario: Automated checks pass but human task fails
- **WHEN** automated checks pass and a representative human task fails
- **THEN** the release SHALL remain failed

### Requirement: Measurement is minimal and purpose-limited
The site SHALL use aggregate traffic, search, official joining or form counts, and qualitative task evidence without advertising pixels or unnecessary person-level tracking.

#### Scenario: Outcome sample is insufficient
- **WHEN** the post-release sample cannot support a conclusion
- **THEN** the outcome status SHALL remain `operating-validation`
- **AND** page views SHALL NOT be reported as proof of commercial success

### Requirement: Resource use is intentionally limited
The site SHALL avoid unnecessary third-party scripts, oversized media, unused code, and decorative motion that increase transfer or execution cost without user value.

#### Scenario: New dependency or media asset is proposed
- **WHEN** a new dependency, script, font, image, video, or animation is added
- **THEN** its user value, transfer cost, privacy impact, fallback, and removal condition SHALL be recorded


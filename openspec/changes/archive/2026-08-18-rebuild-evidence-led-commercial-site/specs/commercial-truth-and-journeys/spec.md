## ADDED Requirements

### Requirement: Public claims trace to current business evidence
The site SHALL render every substantive commercial claim from a record that identifies its source of truth, evidence status, public permission, verification date, page role, and material limitation.

#### Scenario: Established public claim is rendered
- **GIVEN** a claim has `evidence_status=established` and `public_permission=allowed`
- **WHEN** a public page renders the claim
- **THEN** the visible text and its material limitation SHALL match the claim record
- **AND** metadata and structured data SHALL NOT expand the claim beyond the visible text

#### Scenario: Private or pending claim is excluded
- **GIVEN** a claim has `public_permission=private` or `evidence_status=pending`
- **WHEN** the production site is built
- **THEN** the claim SHALL NOT appear in visible content, metadata, alt text, or structured data

### Requirement: Public routes follow current availability
The site SHALL derive navigation labels, calls to action, forms, and fallback messages from one current availability record for each S, A, W, B, and C business item.

#### Scenario: Only S is open
- **GIVEN** S has `status=open` and A, W, B, and C do not have `status=open`
- **WHEN** a visitor follows the primary commercial path
- **THEN** the site SHALL provide the verified S joining destination
- **AND** the site SHALL NOT present A, W, B, or C as immediately purchasable or publicly bookable

#### Scenario: External action is invalid
- **GIVEN** an external joining or application URL is missing, expired, or outside the allowed host list
- **WHEN** the related page renders
- **THEN** the site SHALL omit the actionable link
- **AND** the site SHALL display the current status and a non-sensitive fallback

### Requirement: Evidence is disclosed by level and limit
The site SHALL distinguish verified outcomes, authorized testimonials, anonymized work artifacts, illustrative examples, current hypotheses, and unsupported claims.

#### Scenario: Illustrative artifact is displayed
- **GIVEN** an artifact does not represent a public client outcome
- **WHEN** the artifact is displayed
- **THEN** the page SHALL label it as illustrative
- **AND** the page SHALL state that it is not a client testimonial or outcome claim

#### Scenario: Quantitative evidence is displayed
- **GIVEN** a numerical result is approved for publication
- **WHEN** the numerical result is displayed
- **THEN** the page SHALL identify its period, sample, source category, and interpretation limit

### Requirement: Market research covers competitors and alternatives
The release SHALL include dated research across direct competitors, adjacent professional services, customer alternatives, and cross-industry references before final copy or visual direction is approved.

#### Scenario: Research gate is reviewed
- **WHEN** the market gate is evaluated
- **THEN** each sample SHALL record audience language, promise, evidence, offer state, call to action, information architecture, visual grammar, and counterevidence
- **AND** two independent research waves SHALL add no new high-impact or medium-impact discipline before the field scan is marked saturated

### Requirement: Visitor journeys are validated as complete tasks
The site SHALL validate orientation, S joining, advisory availability, evidence verification, and mobile or keyboard use as end-to-end tasks rather than isolated page checks.

#### Scenario: Representative tasks pass
- **WHEN** the journey gate is completed
- **THEN** all five representative tasks SHALL have a dated pass or fail record
- **AND** a failed high-risk task SHALL block production release


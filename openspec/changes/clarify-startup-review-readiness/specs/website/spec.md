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

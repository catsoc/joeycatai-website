## ADDED Requirements

### Requirement: Brand-only public identity

The public website SHALL identify the business as 文科橘貓 and SHALL NOT expose a personal legal name, personal author name, `Person` schema, or `founder` property in public page content, metadata, feeds, or machine-readable indexes.

#### Scenario: Public identity is rendered

- **WHEN** a visitor loads any public route
- **THEN** visible identity, footer, metadata, and JSON-LD use 文科橘貓 as the public brand
- **AND** no personal legal name appears in the generated HTML

### Requirement: Independent consultant information architecture

The website SHALL present a complete independent-consultant brand journey with separate responsibilities for Home, Services, About, Resources, Apply, and Privacy pages.

#### Scenario: Visitor navigates the official site

- **WHEN** a visitor follows the primary navigation
- **THEN** Home explains the point of view and routes to the offer
- **AND** Services explains scope and fit
- **AND** About explains method and boundaries
- **AND** Resources exposes published thinking
- **AND** Apply handles qualification and the external application action

### Requirement: Primary conversion path

The website SHALL use 申請合作 as the single primary conversion action and SHALL provide a secondary path to inspect service scope before applying.

#### Scenario: Visitor evaluates an offer

- **WHEN** a visitor reads the Home or Services page
- **THEN** a primary 申請合作 action is available
- **AND** a secondary service-scope action is available
- **AND** the page does not present competing primary actions with equal emphasis

### Requirement: Evidence-bounded trust presentation

The website SHALL communicate working method, deliverables, boundaries, and fit without inventing testimonials, client outcomes, revenue numbers, ratings, or market validation.

#### Scenario: Visitor checks credibility

- **WHEN** a visitor reaches a trust or evidence section
- **THEN** the section describes verifiable working practices and handoff behavior
- **AND** it explicitly avoids unsupported client-result claims

### Requirement: Visual system and responsive accessible presentation

The public pages SHALL use shared design tokens and primitives with an intentional brand-specific visual signature, and SHALL preserve readable content, focus visibility, and the primary CTA across desktop and mobile viewports.

#### Scenario: Page is reviewed at supported widths

- **WHEN** a public page is rendered at 1440x900, 390x844, or 320 CSS pixels wide
- **THEN** the page has no horizontal overflow
- **AND** exactly one main landmark and one h1 are present
- **AND** the primary CTA remains discoverable and keyboard focus is visible

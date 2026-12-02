## ADDED Requirements

### Requirement: Milestone full-page visual review

The project SHALL perform and record a full-page visual review at each major UI milestone, after responsive layout changes, and before delivery.

#### Scenario: Major UI milestone is ready for review

- **WHEN** a milestone covering the site shell and homepage, tea collection and purchase flow, or story and contact flow is implemented
- **THEN** the reviewer captures the complete page at a desktop viewport and a mobile viewport
- **AND** the review records the viewport, findings, fixes, and pass or return-for-fix result
- **AND** the milestone is not marked ready without both viewport reviews.

##### Example: Homepage milestone

- **GIVEN** the shared shell and homepage are implemented
- **WHEN** the milestone review runs
- **THEN** it includes a complete desktop screenshot, a complete mobile screenshot, findings, fixes, and a pass or return-for-fix status.

### Requirement: Visual review checks whole-screen usability

Each visual review SHALL check brand hierarchy, typography, image treatment, spacing rhythm, alignment, text wrapping, CTA visibility, focus visibility, contrast, and horizontal overflow across the complete page.

#### Scenario: Whole-screen checklist is applied

- **WHEN** a reviewer audits a desktop or mobile full-page screenshot
- **THEN** the review records findings for hierarchy, typography, image treatment, spacing, alignment, wrapping, CTA visibility, focus, contrast, and overflow.

##### Example: Desktop and mobile evidence

- **GIVEN** the homepage is ready at 1440 CSS px and 390 CSS px
- **WHEN** the reviewer captures both full-page screenshots
- **THEN** the review note contains both viewport sizes and an explicit result for every checklist item.

### Requirement: Reference-informed visual direction remains original

The public site SHALL translate the supplied BESTEA reference's calm, premium editorial qualities into a Yuanhong Tea visual system without copying the reference brand or its assets.

#### Scenario: Visual direction is implemented

- **WHEN** a page uses the reference-informed direction
- **THEN** its hierarchy SHALL use generous whitespace, warm natural neutrals, restrained tea-green or tea-gold accents, serif Chinese display type, small supporting English labels, and photography-led editorial sections
- **AND** the page uses Yuanhong Tea's approved identity, content, and imagery rather than BESTEA's logo, illustrations, copy, photography, or cloned section treatment
- **AND** the primary purchase CTA remains visually clear and points to the approved MyShip URL.

##### Example: Original reference-informed homepage

- **GIVEN** approved Yuanhong Tea photography and copy are available
- **WHEN** the homepage is rendered
- **THEN** it uses the approved Yuanhong assets with the reference-informed editorial hierarchy and a visible MyShip purchase CTA, without BESTEA assets or copied text.

#### Scenario: Reference review reveals distracting UI patterns

- **WHEN** a review finds promotional popups, chat widgets, dense overlays, or decorative elements competing with the brand story or purchase CTA
- **THEN** those elements are removed, reduced, or repositioned before the milestone can pass
- **AND** the desktop and mobile full-page review is repeated.

##### Example: CTA-obscuring overlay

- **GIVEN** a floating promotion covers the main purchase CTA on mobile
- **WHEN** the reviewer records the finding
- **THEN** the overlay is removed, reduced, or repositioned and both viewport reviews are repeated before pass.

#### Scenario: Visual defect is found

- **WHEN** a screenshot review finds clipped content, unexpected wrapping, overlapping elements, weak contrast, unbalanced whitespace, or a visually unclear CTA
- **THEN** the implementation returns to the corresponding test-and-fix cycle
- **AND** a fresh desktop and mobile full-page review is completed after the fix.

##### Example: Mobile overflow defect

- **GIVEN** the tea collection screenshot shows horizontal overflow caused by a product rail
- **WHEN** the defect is found
- **THEN** the rail is fixed and fresh desktop and mobile full-page evidence is captured.

#### Scenario: Visual review passes

- **WHEN** the complete page remains readable and coherent at the required desktop and mobile viewports
- **THEN** the review records a pass with the screenshots or their evidence locations
- **AND** the page proceeds to the next milestone or delivery audit.

##### Example: Passed story page

- **GIVEN** the story page is readable at both required viewport classes
- **WHEN** the review finds no blocking visual defect
- **THEN** the review note records a pass and links or identifies the two screenshot artifacts.

### Requirement: Delivery visual gate

The final delivery SHALL include a fresh visual review of every public route at desktop and mobile sizes in addition to automated tests and build checks.

#### Scenario: Delivery candidate is audited

- **WHEN** the implementation is proposed as complete
- **THEN** every public route is opened and viewed as a complete page at both required viewport classes
- **AND** no route is declared complete solely because automated tests or the Worker deployment check passed
- **AND** unresolved visual findings keep the delivery candidate in a not-ready state.

##### Example: Four-route delivery audit

- **GIVEN** `/`, `/tea`, `/story`, and `/contact` are public routes
- **WHEN** the delivery candidate is audited
- **THEN** eight full-page screenshots are reviewed, covering every route at desktop and mobile, before delivery is marked ready.

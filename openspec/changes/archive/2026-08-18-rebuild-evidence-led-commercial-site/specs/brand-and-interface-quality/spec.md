## ADDED Requirements

### Requirement: Visual direction derives from the brand subject
The interface SHALL use a selected visual system derived from Wenke Orange Cat's evidence practice, sociological observation, boutique operating model, and Orange Cat identity rather than a generic consulting or SaaS theme.

#### Scenario: Visual direction is selected
- **WHEN** the brand gate is evaluated
- **THEN** three directions using real Traditional Chinese content SHALL be compared for brand origin, category distinctiveness, readability, evidence capacity, mobile behavior, and asset cost
- **AND** exactly one direction SHALL be selected for implementation

#### Scenario: Brand recognition is reviewed without the logo
- **WHEN** the selected desktop and mobile compositions are reviewed with the logo removed
- **THEN** at least two consistent information-bearing signature elements SHALL remain identifiable across the home, services, and about experiences

### Requirement: Decorative elements carry meaning
Visual signatures, numbering, brackets, labels, dividers, motion, and imagery SHALL encode a real content relationship or brand concept.

#### Scenario: Decorative element has no content role
- **WHEN** a recurring decorative element has no documented information or brand function
- **THEN** it SHALL be removed before release

### Requirement: Published assets are authentic and permitted
The site SHALL use only owned, licensed, generated-for-purpose, or explicitly authorized visual and testimonial assets, with anonymization applied before publication.

#### Scenario: Client-related asset lacks permission
- **GIVEN** a client-related image, quote, logo, transcript excerpt, or artifact lacks recorded public permission
- **WHEN** production assets are assembled
- **THEN** the asset SHALL NOT be published

### Requirement: Traditional Chinese typography remains readable
The interface SHALL maintain readable Traditional Chinese line length, line height, weight, punctuation, and heading breaks at 320, 390, 1024, and 1440 CSS pixel viewport widths.

#### Scenario: Heading wraps on mobile
- **WHEN** a core page is rendered at 320 CSS pixels
- **THEN** the main heading SHALL preserve phrase-level meaning without clipped glyphs, single-character orphan lines, or horizontal scrolling

#### Scenario: Body content is zoomed
- **WHEN** a visitor zooms text or the page to 200 percent
- **THEN** core content and actions SHALL remain readable and operable without two-dimensional scrolling

### Requirement: Interface conforms to WCAG 2.2 AA
All public experiences SHALL conform to applicable WCAG 2.2 Level A and AA success criteria.

#### Scenario: Keyboard navigation is used
- **WHEN** a visitor completes a representative task using only a keyboard
- **THEN** focus order SHALL follow the visual and semantic order
- **AND** focus SHALL remain visible and unobscured
- **AND** every interactive target SHALL expose an accessible name, role, and state

#### Scenario: Reduced motion is requested
- **WHEN** `prefers-reduced-motion: reduce` is active
- **THEN** non-essential animation and smooth scrolling SHALL be disabled

### Requirement: Responsive design preserves task priority
Responsive layouts SHALL preserve content order, evidence context, action state, and task completion across supported viewport classes.

#### Scenario: Mobile layout is rendered
- **WHEN** a core page is rendered at 390 by 844 CSS pixels
- **THEN** the primary purpose, evidence level, availability state, and next action SHALL remain visible in a coherent reading order
- **AND** the page SHALL have no horizontal overflow


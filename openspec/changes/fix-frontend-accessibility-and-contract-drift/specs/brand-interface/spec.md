## MODIFIED Requirements

### Requirement: Typography creates a clear reading hierarchy

The interface SHALL use distinct display, body, and utility roles with controlled line length, weight, spacing, and fallback behavior for Traditional Chinese, and each role SHALL remain distinguishable when rendered with fonts that actually cover CJK characters.

#### Scenario: Visitor scans a core page

- **WHEN** the visitor scans headings, body copy, annotations, and controls
- **THEN** each role is visually distinguishable without relying on color alone
- **AND** body paragraphs remain within a readable line length at desktop widths

#### Scenario: A type role is rendered in Traditional Chinese

- **WHEN** a display, body, or utility role renders Traditional Chinese text
- **THEN** the role's distinction is produced by a font that has CJK coverage, or by size, weight, spacing, or case that survives CJK fallback
- **AND** the role SHALL NOT depend on a font family that is never loaded and is absent from common target systems
- **AND** the role SHALL NOT depend on `font-stretch` or a Latin-only condensed family as its only source of difference for CJK text

#### Scenario: Decorative utility labels are counted

- **WHEN** the interface uses the monospace utility label as a decorative eyebrow
- **THEN** the label is reserved for a named, enumerated set of uses recorded in the interface contract
- **AND** it is not applied as the default label style for ordinary content categories across core pages
- **AND** any label rendered in Traditional Chinese does not rely on uppercase transformation or Latin letter-spacing for its effect

---

### Requirement: Interaction states remain perceivable

All interactive controls SHALL expose visible keyboard focus, sufficient color contrast, stable accessible names, and restrained motion, measured against the surface the control actually sits on.

#### Scenario: Visitor navigates by keyboard

- **WHEN** the visitor presses Tab through navigation, content links, and actions
- **THEN** each focused control has a visible focus indicator
- **AND** focus order follows the visible reading order
- **AND** mobile navigation can be opened, traversed, and closed without a pointer

#### Scenario: Focus indicator sits on a dark section

- **GIVEN** a control is placed on a dark brand surface such as the call-to-action band, the application section, the founder story section, or the footer
- **WHEN** the control receives keyboard focus
- **THEN** the focus indicator has a contrast ratio of at least 3:1 against the background immediately adjacent to it
- **AND** the indicator remains at least 3:1 on every other supported surface

#### Scenario: A control renders an active or hover state

- **WHEN** a navigation item, button, or link renders its active, current, or hover state on any brand surface
- **THEN** the state's text has a contrast ratio of at least 4.5:1, or 3:1 for large text, against that state's own background
- **AND** the state does not inherit a foreground color that was chosen for a different background

#### Scenario: A grouped region needs an accessible name

- **WHEN** a region such as a navigation group, an in-page jump list, or a recognition panel needs an accessible name
- **THEN** the name is carried by a native landmark element or by an element with an explicit role
- **AND** an `aria-label` is not placed on a generic element that exposes no role to assistive technology

#### Scenario: Visitor prefers reduced motion

- **WHEN** the operating system reports `prefers-reduced-motion: reduce`
- **THEN** non-essential transitions and animated scrolling are disabled
- **AND** no information depends on animation to become available

---

### Requirement: Shared patterns remain visually consistent

Repeated interface patterns SHALL use shared component and token contracts rather than page-specific copies with diverging styles, and the interface SHALL keep exactly one source of design tokens.

#### Scenario: Same pattern appears on multiple pages

- **WHEN** a section heading, evidence item, service card, button, text link, or call-to-action band appears on multiple pages
- **THEN** it uses the same typography, spacing, state, and responsive behavior
- **AND** page-specific CSS only controls composition unique to that page
- **AND** shared behavior such as anchor offset for the sticky header is defined once rather than copied into each page's scoped styles

#### Scenario: The interface declares design tokens

- **WHEN** the interface defines color, type, spacing, or radius tokens
- **THEN** exactly one token source is authoritative for the rendered site
- **AND** a second token system SHALL NOT be configured and shipped without being used
- **AND** a styling dependency SHALL NOT be included when the site consumes no meaningful part of its output

#### Scenario: A component generates a style hook

- **WHEN** a component composes a class name from a prop or variant
- **THEN** every class name the component can generate has a corresponding style rule
- **AND** a reusable component SHALL NOT emit a fixed element id that would collide if the component appears more than once on a page

---

### Requirement: Visual completion requires rendered review

The redesign SHALL NOT be accepted from build output alone and MUST be reviewed as rendered pages at defined viewport sizes, using a check that any contributor can run from the repository on any supported operating system.

#### Scenario: Implementer prepares the redesign for review

- **WHEN** the implementation is ready for acceptance
- **THEN** screenshots exist for 1440×900, 1024×768, 390×844, and 320×800 viewports
- **AND** the homepage, services, about, application, navigation, and footer are reviewed at desktop and mobile sizes
- **AND** any clipped content, weak hierarchy, broken rhythm, hidden action, or incoherent component treatment is fixed before completion

#### Scenario: A contributor runs the rendered check

- **WHEN** a contributor runs the project's verification command
- **THEN** the rendered check runs the four defined viewports over every launch route without requiring a specific operating system or a manually installed browser path
- **AND** the check fails on horizontal overflow, on a focus or state contrast ratio below the interface thresholds, on a missing visible focus indicator, and on mobile navigation that cannot be opened, traversed, and closed by keyboard
- **AND** the check reports which route, viewport, and element produced each failure

#### Scenario: The rendered check produces artifacts

- **WHEN** the rendered check writes screenshots or reports
- **THEN** the artifacts are written to an ignored output location
- **AND** the artifacts are not committed to version control

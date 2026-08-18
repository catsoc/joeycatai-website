# brand-interface Specification

## Purpose

定義網站的視覺語言與介面規則：單一淺色品牌主題、色彩與字體的使用邊界、版面節奏、互動狀態，以及繁體中文排版與無障礙門檻。這份規格約束「網站看起來與操作起來如何」，不涉及頁面要說什麼內容（見 [commercial-journey](../commercial-journey/spec.md)）或站台技術輸出（見 [website](../website/spec.md)）。

## Requirements

### Requirement: Site uses one controlled brand theme

The site SHALL use one light brand theme with a cool neutral surface, navy text, cobalt interaction states, and restrained tangerine brand accents.

#### Scenario: Public page renders

- **WHEN** any public page renders
- **THEN** the page uses the shared brand color tokens
- **AND** page-local styles do not introduce an independent brand palette
- **AND** no manual light or dark theme control is displayed

---
### Requirement: Typography creates a clear reading hierarchy

The interface SHALL use distinct display, body, and utility roles with controlled line length, weight, spacing, and fallback behavior for Traditional Chinese.

#### Scenario: Visitor scans a core page

- **WHEN** the visitor scans headings, body copy, annotations, and controls
- **THEN** each role is visually distinguishable without relying on color alone
- **AND** decorative monospace labels are not repeated across ordinary content categories
- **AND** body paragraphs remain within a readable line length at desktop widths

---
### Requirement: Brand signature remains singular and meaningful

The interface SHALL use the orange annotation bracket as its single signature motif and SHALL NOT repeat unrelated decorative systems.

#### Scenario: Homepage hero renders

- **WHEN** the homepage hero is visible
- **THEN** the annotation bracket emphasizes the core outcome statement
- **AND** the bracket does not cover text or controls at any supported viewport
- **AND** heavy hard shadows, ornamental numbering, neon grids, and generic floating decorations are absent

#### Scenario: Interior page renders

- **WHEN** a visitor opens a core interior page
- **THEN** any reuse of the annotation motif identifies evidence or explanatory context
- **AND** the motif does not compete with the page heading or primary action

---
### Requirement: Core layouts reflow through 320 CSS pixels

Every core public page SHALL reflow without two-dimensional scrolling, clipped text, overlapping controls, or loss of information at viewport widths from 320 CSS pixels upward.

#### Scenario: Visitor uses a 320 CSS pixel viewport

- **WHEN** the viewport is 320 CSS pixels wide
- **THEN** all core content fits within the viewport width
- **AND** service comparisons, evidence slices, actions, navigation, and footer groups stack into a readable order
- **AND** no essential content requires horizontal scrolling

#### Scenario: Visitor uses tablet or desktop widths

- **WHEN** the viewport is 1024 or 1440 CSS pixels wide
- **THEN** the layout uses the available width without producing excessively long text lines
- **AND** visual hierarchy and section rhythm remain consistent with the mobile reading order

---
### Requirement: Interaction states remain perceivable

All interactive controls SHALL expose visible keyboard focus, sufficient color contrast, stable accessible names, and restrained motion.

#### Scenario: Visitor navigates by keyboard

- **WHEN** the visitor presses Tab through navigation, content links, and actions
- **THEN** each focused control has a visible focus indicator
- **AND** focus order follows the visible reading order
- **AND** mobile navigation can be opened, traversed, and closed without a pointer

#### Scenario: Visitor prefers reduced motion

- **WHEN** the operating system reports `prefers-reduced-motion: reduce`
- **THEN** non-essential transitions and animated scrolling are disabled
- **AND** no information depends on animation to become available

---
### Requirement: Visual completion requires rendered review

The redesign SHALL NOT be accepted from build output alone and MUST be reviewed as rendered pages at defined viewport sizes.

#### Scenario: Implementer prepares the redesign for review

- **WHEN** the implementation is ready for acceptance
- **THEN** screenshots exist for 1440×900, 1024×768, 390×844, and 320×800 viewports
- **AND** the homepage, services, about, application, navigation, and footer are reviewed at desktop and mobile sizes
- **AND** any clipped content, weak hierarchy, broken rhythm, hidden action, or incoherent component treatment is fixed before completion

---
### Requirement: Shared patterns remain visually consistent

Repeated interface patterns SHALL use shared component and token contracts rather than page-specific copies with diverging styles.

#### Scenario: Same pattern appears on multiple pages

- **WHEN** a section heading, evidence item, service card, button, text link, or call-to-action band appears on multiple pages
- **THEN** it uses the same typography, spacing, state, and responsive behavior
- **AND** page-specific CSS only controls composition unique to that page


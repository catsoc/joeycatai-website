## ADDED Requirements

### Requirement: Website supports accessible keyboard interaction
The website SHALL allow visitors to complete the primary service-discovery and application path with a keyboard and SHALL expose programmatic names and states for interactive controls.

#### Scenario: Visitor navigates the primary path without a pointer
- **WHEN** a visitor uses Tab, Shift+Tab, Enter, Space, and Escape from the homepage through Services and Apply
- **THEN** every required control SHALL receive a visible focus indicator in the same order as the visible content
- **AND** the visitor SHALL be able to operate the skip link, navigation links, mobile menu, theme control, and primary calls to action
- **AND** no component SHALL trap focus

#### Scenario: Visitor opens and closes the mobile menu
- **WHEN** a keyboard visitor toggles the mobile menu
- **THEN** the trigger SHALL expose its expanded state
- **AND** Escape SHALL close the menu
- **AND** focus SHALL return to the menu trigger after closing

### Requirement: Website preserves content during responsive reflow
The website SHALL preserve all public content and controls at 1440×900, 390×844, 320 CSS pixels wide, and 200 percent browser zoom without requiring two-dimensional scrolling.

#### Scenario: Visitor reads a core route at a constrained viewport
- **WHEN** a visitor opens Home, Services, About, Apply, or Privacy at a required viewport or zoom level
- **THEN** headings, body content, navigation, service choices, privacy information, and calls to action SHALL remain visible and operable
- **AND** the page SHALL NOT have horizontal overflow except inside a component that intrinsically requires it and has an accessible label

#### Scenario: Visitor reaches the homepage's primary action
- **WHEN** a visitor opens Home at 1440 by 900 or 390 by 844 CSS pixels
- **THEN** the primary service-discovery action SHALL be visible in the initial viewport with the introductory content
- **AND** reducing the heading size SHALL NOT remove any service claim or destination

#### Scenario: Browser capabilities are restricted
- **GIVEN** JavaScript is disabled on a 320 CSS pixel viewport
- **WHEN** a visitor opens Home
- **THEN** the mobile navigation links SHALL remain available without a script-dependent trigger
- **AND** when JavaScript is available but localStorage throws, the theme control SHALL still operate for the current page

#### Scenario: Visitor changes the viewport while the mobile navigation is open
- **WHEN** the viewport crosses from mobile to desktop while focus is in the mobile navigation
- **THEN** the mobile navigation SHALL close and its trigger SHALL expose a collapsed state
- **AND** focus SHALL move to the visible current-page desktop navigation link
- **AND** returning to the mobile viewport SHALL NOT reopen the menu

### Requirement: Website meets applicable WCAG 2.2 AA presentation criteria
The website SHALL meet applicable WCAG 2.2 Level AA criteria for text contrast, non-text contrast, focus appearance, target size, reduced motion, semantic structure, and status communication on public pages.

#### Scenario: Automated and manual accessibility checks are run
- **WHEN** the release candidate is audited
- **THEN** the automated audit SHALL report zero critical or serious violations
- **AND** applicable contrast thresholds SHALL be at least 4.5:1 for normal text and 3:1 for large text and essential interface components
- **AND** manual keyboard, zoom, reduced-motion, and screen-reader checks SHALL contain no blocking failure on the primary path

## MODIFIED Requirements

### Requirement: 首頁展示重點內容
The website SHALL present the homepage as an enterprise-oriented landing page instead of a personal introduction page.

#### Scenario: Visitor opens homepage

- **WHEN** a visitor opens `/`
- **THEN** the page shows an enterprise-focused pain statement for teams that already use AI but still rely on manual review by key people
- **AND** the page shows a value proposition about turning key judgment into a team-maintainable AI workflow
- **AND** the page shows featured projects and recent posts as supporting proof rather than the primary homepage narrative

### Requirement: 網站提供 SEO 與分享資訊
The website SHALL output homepage metadata that matches the current homepage positioning.

#### Scenario: Homepage outputs aligned metadata

- **WHEN** `/` is rendered
- **THEN** the page title and description reflect the enterprise AI consulting positioning of the homepage
- **AND** the metadata SHALL NOT describe the homepage only as a generic personal site for sharing projects and articles

## ADDED Requirements

### Requirement: 首頁提供主要與次要行動入口
The website SHALL provide a primary enterprise-oriented call to action and a secondary non-enterprise entry point on the homepage.

#### Scenario: Visitor sees homepage actions

- **WHEN** a visitor opens `/`
- **THEN** the homepage shows one primary call to action for enterprise visitors
- **AND** the homepage shows one secondary call to action for a non-enterprise or content-oriented path
- **AND** the secondary action SHALL NOT compete with the primary enterprise action as the main homepage goal

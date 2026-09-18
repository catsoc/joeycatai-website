## MODIFIED Requirements

### Requirement: 網站有共用版型

The website SHALL use a shared layout and shared visual primitives for every public route.

#### Scenario: A public route is rendered

- **WHEN** a visitor opens a public route
- **THEN** the page contains the shared navigation, one main landmark, and the shared footer
- **AND** the page uses the shared brand tokens and SEO component

### Requirement: 首頁展示重點內容

The home page SHALL present the independent consultant brand thesis, visitor problem signals, service entry points, working method, evidence-bounded trust, fit boundaries, resource entry, and the primary application CTA.

#### Scenario: Home page is opened

- **WHEN** a visitor opens `/`
- **THEN** the page explains what 文科橘貓 helps with
- **AND** the page routes the visitor through problem recognition, offer selection, fit judgment, and application
- **AND** the page links to published resources without inventing case results

### Requirement: 網站提供關於頁

The About page SHALL explain the brand context, humanities-oriented working perspective, content direction, method, and service boundaries without exposing a personal legal name.

#### Scenario: About page is opened

- **WHEN** a visitor opens `/about`
- **THEN** the page explains the brand method and boundaries
- **AND** the generated output contains no personal legal name

### Requirement: 網站提供資源文章系統

The website SHALL load resources from the typed `resources` content collection and expose published entries under `/resources` and `/resources/<slug>`.

#### Scenario: Resource index and article are opened

- **WHEN** a visitor opens `/resources`
- **THEN** only published resources are listed

- **WHEN** a visitor opens `/resources/<slug>` for a published entry
- **THEN** title, description, date, tags, and article body are rendered

### Requirement: 網站提供聯絡方式

The website SHALL provide email, social, and application entry points in the shared footer and application flow; `/contact` SHALL be a legacy redirect rather than an independently indexed page.

#### Scenario: Visitor needs a contact path

- **WHEN** a visitor views the footer or opens `/apply`
- **THEN** the visitor can find the public email and Threads link
- **AND** the visitor can reach the application flow

- **WHEN** a visitor opens `/contact`
- **THEN** the request redirects permanently to `/apply`

### Requirement: 網站提供 SEO 與分享資訊

The website SHALL emit normalized canonical, basic metadata, Open Graph, Twitter cards, and brand-only JSON-LD for every public page.

#### Scenario: Public metadata is inspected

- **WHEN** a page is built
- **THEN** title, description, canonical, Open Graph, Twitter, and JSON-LD are present
- **AND** canonical URLs use `https://www.joeycatai.com`
- **AND** structured data does not expose a personal name or unsupported claim

### Requirement: 網站提供 RSS 與 llms.txt

The website SHALL provide `/resources/rss.xml` and `llms.txt` indexes derived from the same published resource collection.

#### Scenario: Machine-readable indexes are requested

- **WHEN** a client requests `/resources/rss.xml` or `/llms.txt`
- **THEN** the response lists the brand and published resources
- **AND** draft resources are absent

### Requirement: 網站可靜態建置

The website SHALL build as a static Astro site and SHALL be deployable through Wrangler Workers Static Assets.

#### Scenario: Build and Worker checks run

- **WHEN** an operator runs `npm run verify`, `npm run check:worker`, and `npx wrangler deploy --dry-run`
- **THEN** type checking, static generation, and Worker asset configuration pass

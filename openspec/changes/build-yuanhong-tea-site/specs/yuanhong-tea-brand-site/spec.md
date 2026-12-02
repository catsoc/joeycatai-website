## ADDED Requirements

### Requirement: Independent Astro Worker project

The Yuanhong Tea website SHALL be independently installable, testable, buildable, and deployable from its own sibling project directory outside the Joey Cat AI repository without requiring the existing Joey Cat AI public pages or Git worktree.

#### Scenario: Isolated project build

- **WHEN** an operator runs the documented install, test, and build commands from the Yuanhong Tea project directory
- **THEN** the project produces its own build output
- **AND** the existing site's `src/pages/` content is not required to render the Yuanhong Tea routes
- **AND** the project exposes a Cloudflare Worker deployment check through Wrangler.

#### Scenario: Project is relocated outside the official-site repository

- **WHEN** an operator completes the approved same-volume relocation
- **THEN** the Yuanhong Tea project exists at `C:\joycatai-website20260222\yuanhong-tea`
- **AND** the previous `projects/yuanhong-tea/` directory no longer exists inside the Joey Cat AI repository
- **AND** the relocated project retains its own package manifest, lockfile, source, tests, Wrangler configuration, and deployment evidence.

### Requirement: Relocation preserves Cloudflare deployment identity

Relocating the local Yuanhong Tea project SHALL preserve the existing Cloudflare Worker identity, deployment configuration, remote deployment history, and rollback ability without creating a production deployment.

#### Scenario: Operator verifies Cloudflare continuity after relocation

- **WHEN** the operator compares the pre-relocation and post-relocation Wrangler configuration and read-only deployment query
- **THEN** the Worker identity and latest remote deployment identifier remain unchanged
- **AND** the project passes its tests, production build, and Wrangler deployment dry-run from the new directory
- **AND** no production deploy, Worker recreation, route change, or domain change occurs during relocation.

#### Scenario: Relocation preflight detects an unsafe target

- **WHEN** the destination already exists, either resolved path falls outside `C:\joycatai-website20260222`, or the tracked-file integrity baseline cannot be verified
- **THEN** the relocation stops before overwriting or deleting project data
- **AND** the existing Cloudflare deployment remains untouched.

### Requirement: Core brand routes

The website SHALL provide a homepage, a tea collection page, a brand story page, and a contact or purchase-help page using semantic HTML and a shared visual system.

#### Scenario: Visitor navigates the core routes

- **WHEN** a visitor opens the homepage, tea collection, story, or contact/purchase-help route
- **THEN** the requested page renders with a consistent header, main content region, and footer
- **AND** the page identifies Yuanhong Tea using the approved public brand name
- **AND** the page provides a clear next action relevant to the route.

##### Example: Core route navigation

- **GIVEN** the project is served locally
- **WHEN** a visitor opens `/`, `/tea`, `/story`, and `/contact`
- **THEN** each route returns a rendered page with the shared header and footer and at least one route-relevant action.

### Requirement: Source-bounded tea catalog

The website SHALL render tea products from an explicit catalog data structure containing an identifier, name, description, store URL, source URL, and review date; image, price label, and availability SHALL be optional fields with explicit values when shown.

#### Scenario: Approved product appears in the collection

- **WHEN** a catalog item has a reviewed name, description, valid store URL, source URL, and review date
- **THEN** the tea collection renders that item with its approved content
- **AND** the item exposes its review/source boundary to the implementation or content reviewer
- **AND** the page does not present unreviewed claims as verified facts.

##### Example: Reviewed tea product

- **GIVEN** catalog item `dawu-ling-2026-spring` has all required fields and a reviewed date
- **WHEN** a visitor opens the tea collection
- **THEN** the item name, description, source-bounded content, and configured purchase link are rendered.

#### Scenario: Required catalog data is invalid

- **WHEN** a catalog item is missing a required field or has an invalid store URL
- **THEN** the test or build check fails with the item identifier and invalid field
- **AND** the item is not published with a misleading or nonfunctional purchase action.

##### Example: Missing checkout URL

- **GIVEN** catalog item `dawu-ling-2026-spring` has an empty `storeUrl`
- **WHEN** catalog validation runs
- **THEN** validation fails and names `dawu-ling-2026-spring` and `storeUrl`.

### Requirement: Responsive semantic presentation

The website SHALL preserve readable hierarchy, usable controls, meaningful image alternatives, keyboard focus, and stable layout across desktop and mobile viewports.

#### Scenario: Visitor views the site on a narrow viewport

- **WHEN** a visitor opens each core route on a mobile viewport
- **THEN** the page has no horizontal scrolling caused by the implementation
- **AND** headings, product information, buttons, navigation, and footer remain readable and usable
- **AND** images include meaningful alternative text when they convey information.

##### Example: Mobile collection page

- **GIVEN** the tea collection is opened at a 390 CSS px viewport
- **WHEN** the page is viewed from top to bottom
- **THEN** the collection, purchase links, navigation, and footer fit within the viewport width and informational images have meaningful `alt` text.

#### Scenario: Visitor uses keyboard navigation

- **WHEN** a visitor moves through links, buttons, navigation controls, and disclosure controls with a keyboard
- **THEN** the focused control has a visible focus indicator
- **AND** the navigation order follows the visual reading order
- **AND** no control requires a pointer-only interaction.

##### Example: Keyboard purchase path

- **GIVEN** a visitor starts on the tea collection page
- **WHEN** they use `Tab` and `Enter` to reach and activate a purchase link
- **THEN** each focused control is visibly indicated and the activation reaches the configured MyShip URL without requiring a pointer.

## ADDED Requirements

### Requirement: Website build dependencies are security maintained
The website SHALL use patched build dependencies and SHALL preserve existing page content, URLs, metadata, and CSS reset behavior during the security upgrade.

#### Scenario: Build dependencies are upgraded
- **WHEN** Astro is upgraded to version 7.3.2 or a compatible patched release
- **THEN** the static build and browser regression suite SHALL pass
- **AND** npm audit SHALL contain no unresolved dependency vulnerability
- **AND** the site SHALL use an explicit audited CSS reset and autoprefixer without retaining an unused Tailwind build dependency
- **AND** the rendered layout, typography, navigation, controls, and responsive behavior SHALL remain visually equivalent across the verified viewport matrix
- **AND** the deployment environment SHALL meet the effective Node.js minimum of 22.19.0 before production release

### Requirement: Website uses one verified production origin
The website SHALL use `https://www.joeycatai.com` as its only canonical origin and SHALL permanently redirect the apex hostname to the same path on that origin.

#### Scenario: Visitor requests the apex hostname
- **WHEN** a visitor requests an HTTP or HTTPS URL on `joeycatai.com`
- **THEN** the response SHALL permanently redirect to the same path and query on `https://www.joeycatai.com`
- **AND** both hostnames SHALL have valid DNS and TLS coverage

#### Scenario: Crawler inspects production discovery files
- **WHEN** a crawler reads canonical metadata, structured data, `robots.txt`, or the sitemap
- **THEN** every absolute site URL SHALL use `https://www.joeycatai.com`
- **AND** each indexable route SHALL resolve successfully without a redirect chain

#### Scenario: Social crawler requests a public page
- **WHEN** a Facebook, X, or LinkedIn crawler requests a public page
- **THEN** the response SHALL contain parseable Open Graph metadata and JSON-LD
- **AND** the referenced share image SHALL be a reachable 1200 by 630 PNG
- **AND** structured data SHALL NOT contain an unverified Review or AggregateRating claim

### Requirement: Website enforces verified production security headers
The website SHALL return a resource-compatible Content Security Policy and SHALL return HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and frame-embedding protection on production HTML responses.

#### Scenario: Production headers are audited
- **WHEN** Home, Services, About, Apply, and Privacy are requested from production
- **THEN** each HTML response SHALL contain the required security headers
- **AND** permitted source lists SHALL match resources the pages actually load
- **AND** the browser console SHALL contain no policy violation that breaks content or interaction
- **AND** executable scripts and styles SHALL be served from the same origin without `unsafe-inline`

##### Example: Disabled third-party modules do not expand CSP
- **GIVEN** analytics, booking, payment, membership, newsletter, search, and CMS modules are disabled
- **WHEN** `https://www.joeycatai.com/services` is requested
- **THEN** its enforced CSP SHALL limit scripts, styles, connections, forms, fonts, and images to the audited self or data sources
- **AND** the response SHALL NOT pre-authorize a Cloudflare Insights script, an arbitrary HTTPS image, or an external form submission

#### Scenario: The apex zone is not yet controlled
- **GIVEN** the connected Cloudflare account cannot verify apex DNS and TLS
- **WHEN** HSTS is returned by the verified `www` origin
- **THEN** it SHALL use a bounded max-age without `includeSubDomains` or `preload`
- **AND** the policy SHALL NOT imply that unverified hostnames are ready for irreversible preload

### Requirement: Website verifies Core Web Vitals with explicit data states
The website SHALL target a 75th percentile LCP of at most 2.5 seconds, INP of at most 200 milliseconds, and CLS of at most 0.1 on production origins.

#### Scenario: Sufficient field data exists
- **GIVEN** the production origin has sufficient 28-day field data
- **WHEN** Core Web Vitals are reviewed
- **THEN** each metric SHALL meet its good threshold at the 75th percentile on the measured device class

#### Scenario: Field data is insufficient
- **GIVEN** the production origin does not have sufficient field data
- **WHEN** performance is reported
- **THEN** the result SHALL be recorded as `insufficient data`
- **AND** a repeatable mobile and desktop laboratory audit SHALL be retained as diagnostic evidence rather than reported as field success

#### Scenario: Field data cannot be retrieved
- **GIVEN** the field data provider is inaccessible because of missing account access, quota, or a request failure
- **WHEN** performance is reported
- **THEN** the result SHALL be recorded as `unverified` with the observed access failure
- **AND** the report SHALL NOT infer insufficient traffic or successful field performance from that failure

### Requirement: Website deployments have a verified rollback path
The website SHALL associate a production release with a recorded source state and immutable build evidence, SHALL deploy the `www` production origin through the existing Cloudflare Pages project when the DNS zone is unavailable to Workers, and SHALL support restoring the previous verified Cloudflare Pages deployment.

#### Scenario: Production DNS zone is unavailable to Workers
- **GIVEN** the Cloudflare account does not contain the `joeycatai.com` DNS zone
- **WHEN** a release is prepared for the existing `www` Pages custom domain
- **THEN** production SHALL be deployed through the existing Cloudflare Pages project
- **AND** Worker configuration SHALL NOT retain an undeployable zone route or apex Custom Domain
- **AND** `workers.dev` and version preview URLs SHALL remain explicitly enabled for isolated validation

#### Scenario: Release validation fails
- **WHEN** a new deployment fails a build, route, header, metadata, or browser smoke test
- **THEN** the deployment SHALL NOT be accepted as the verified production release
- **AND** the operator SHALL be able to restore the previous verified Pages deployment before applying another production change

##### Example: A broken route is rejected before acceptance
- **GIVEN** Pages deployment `B` is a candidate and deployment `A` is the recorded previous verified release
- **WHEN** `/privacy` on `B` does not return the expected HTML response
- **THEN** `B` SHALL NOT replace the verified production record
- **AND** `A` SHALL remain the rollback target while the candidate is repaired

#### Scenario: Release evidence is recorded
- **WHEN** preview and production probes accept a release
- **THEN** the production record SHALL contain the source state, a reproducible SHA-256 of the sorted dist manifest, the Worker preview version, the Pages preview deployment, the accepted production deployment, and a distinct previous verified deployment

### Requirement: Website preserves known legacy search routes
The website SHALL permanently redirect each known retired public route to the closest current destination and SHALL leave unknown routes as real non-indexable 404 responses.

#### Scenario: Google revisits the retired website project page
- **WHEN** a crawler requests `/projects/joeycatai-website` with or without a trailing slash
- **THEN** the response SHALL permanently redirect to `https://www.joeycatai.com/`
- **AND** the redirect SHALL complete without a loop or an intermediate 404

#### Scenario: A known retired section is requested
- **WHEN** a visitor requests `/contact`, `/projects`, `/blog`, `/tags`, or `/rss.xml`
- **THEN** the response SHALL permanently redirect to its explicitly configured current destination
- **AND** Worker production behavior and the Cloudflare Pages fallback redirect manifest SHALL remain regression-tested for equivalent destinations

#### Scenario: A crawler requests the generated contact filename
- **WHEN** a visitor requests `/contact.html`
- **THEN** the response SHALL permanently redirect directly to `/apply` in one hop
- **AND** no standalone contact HTML artifact SHALL remain in the release bundle

#### Scenario: An unknown route is requested
- **WHEN** a visitor requests a path that is neither current nor listed as a known retired route
- **THEN** the website SHALL return HTTP 404
- **AND** the response SHALL be marked `noindex, nofollow`

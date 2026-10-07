## ADDED Requirements

### Requirement: The site uses one replaceable commercial content pack

The website SHALL select all public business content through one typed active content pack while the layout, SEO, accessibility, security, routing, and deployment kernel remain independent of a specific business purpose.

#### Scenario: Maintainer changes the business direction

- **WHEN** a maintainer selects another valid content pack
- **THEN** pages and shared components SHALL read brand, offer, evidence, call-to-action, contact, and footer content from that pack
- **AND** the maintainer SHALL NOT need to duplicate the layout, SEO, routing, security, or deployment kernel

##### Example: Replacing the exploratory pack

- **GIVEN** `src/commercial/current.ts` selects `soloBusinessContentPack`
- **WHEN** the selector is changed to another pack that satisfies `CommercialContentPack`
- **THEN** the same public page renderers SHALL build with the replacement brand, offers, calls to action, contact, privacy, and footer content

### Requirement: The commercial stage and modules fail closed

The active content pack SHALL declare an explicit commercial stage and a complete module registry. Optional commercial modules SHALL be disabled by default and an enabled module MUST declare its owner, routes, evidence reference, and acceptance command.

#### Scenario: An exploratory content pack is validated

- **WHEN** the active pack has stage `exploratory`
- **THEN** resources SHALL remain enabled only with a complete contract
- **AND** cases, pricing, newsletter, analytics, booking, payment, membership, search, and CMS SHALL remain disabled unless each has its own complete enabled contract

#### Scenario: An incomplete module is enabled

- **WHEN** an optional module is marked enabled without a non-empty owner, routes, evidence reference, or acceptance command
- **THEN** the architecture verification SHALL fail with the module identifier and missing contract field

##### Example: Pricing lacks acceptance

- **GIVEN** `pricing` is `{ status: 'enabled', owner: 'src/modules/pricing', routes: ['/pricing'], evidenceRef: 'change-id' }`
- **WHEN** content-pack validation runs
- **THEN** it SHALL fail with `module "pricing" requires field "acceptance"`

### Requirement: Public claims require verification provenance

The content pack SHALL NOT expose an unverified outcome, testimonial, customer case, revenue figure, adoption statement, or performance claim. Every published claim entry MUST have verified status and a non-empty source reference.

#### Scenario: An unverified claim enters the content pack

- **WHEN** a claim has any status other than `verified` or lacks a source reference
- **THEN** content-pack validation SHALL fail before the site can pass the release gate

### Requirement: Public link and contact configuration fails closed

The content pack SHALL distinguish internal paths, HTTPS external links, email addresses, repository evidence paths, and executable acceptance commands at runtime rather than treating each as an unchecked string.

#### Scenario: A maintainer enters an unsafe or ambiguous target

- **WHEN** navigation, social, CTA, module, or contact configuration contains `javascript:`, `data:`, protocol-relative, insecure HTTP, credential-bearing, traversal, shell-composed, or malformed values
- **THEN** content validation SHALL fail before rendering or command execution
- **AND** the error SHALL identify the invalid semantic field

#### Scenario: A content pack has no social link

- **WHEN** `site.socials` is empty
- **THEN** public renderers SHALL omit the optional social action without throwing or rendering an undefined URL

#### Scenario: A commercial content pack has no offer

- **WHEN** `offers` is empty
- **THEN** content validation SHALL fail because the existing Services composition requires one flagship offer

### Requirement: Page composition is separate from business copy

Public page files SHALL own semantic structure and component composition while the active content pack owns mutable business copy and calls to action. Accessibility control labels that describe stable interaction behavior SHALL be supplied by the stable foundation UI labels rather than duplicated in page renderers.

#### Scenario: Architecture boundaries are checked

- **WHEN** `npm run verify:architecture` runs
- **THEN** it SHALL detect public pages that import a legacy business-content source or introduce a second active content pack
- **AND** it SHALL detect Traditional Chinese copy embedded directly in public page, layout, or component renderers

### Requirement: Existing public behavior remains compatible during migration

The foundation migration SHALL preserve the currently published routes, canonical URLs, exact legacy redirects, crawl directives, security headers, and responsive interaction behavior.

#### Scenario: The foundation migration is verified

- **WHEN** the release verification and browser matrix run after migration
- **THEN** all existing public route, SEO, redirect, security, accessibility, and viewport assertions SHALL pass without a new production feature being enabled

##### Example: Existing matrix remains green

- **GIVEN** the active pack contains the migrated public copy and only `resources` is enabled
- **WHEN** `npm run verify:release` runs
- **THEN** seven public SEO pages and 56 route／viewport／theme combinations SHALL pass while pricing, booking, payment, membership, analytics, search, and CMS remain disabled

## ADDED Requirements

### Requirement: Clear external checkout CTA

Each purchasable tea product SHALL provide a visible, descriptive link to the approved Yuanhong Tea 7-ELEVEN MyShip storefront or product checkout URL.

#### Scenario: Visitor chooses a purchasable tea

- **WHEN** a visitor selects the purchase action for an available tea product
- **THEN** the page exposes a clearly labelled action such as `前往賣貨便購買`
- **AND** the action points to the configured `storeUrl`
- **AND** the action identifies that checkout continues on 7-ELEVEN MyShip.

### Requirement: Keep transaction processing on MyShip

The website SHALL treat the MyShip URL as an external checkout boundary and SHALL NOT claim ownership of MyShip login, cart, payment, shipping, order, or inventory state.

#### Scenario: Visitor starts checkout

- **WHEN** a visitor activates a product purchase CTA
- **THEN** the browser navigates to the configured MyShip URL
- **AND** the website does not create or display a site-owned cart line item or checkout confirmation
- **AND** MyShip remains responsible for its own login, cart, payment, and delivery flow.

##### Example: External purchase navigation

- **GIVEN** a product card has `storeUrl` set to `https://myship.7-11.com.tw/general/detail/GM2505107785719`
- **WHEN** the visitor activates `前往賣貨便購買`
- **THEN** the browser opens that MyShip URL and the Yuanhong Tea page does not render a local cart count or order confirmation.

### Requirement: No unsupported cart embedding

The V1 website SHALL NOT embed, proxy, reverse-engineer, or synchronize the MyShip native shopping cart without an explicitly approved official API or embed contract.

#### Scenario: Reviewer checks the commerce implementation

- **WHEN** a reviewer inspects the V1 purchase flow
- **THEN** the implementation contains product-to-MyShip links rather than a copied MyShip cart state
- **AND** no iframe or undocumented MyShip cart API is required for the purchase CTA to work
- **AND** the site explains the external checkout boundary where the context could otherwise be ambiguous.

### Requirement: Invalid external checkout data is surfaced

The website SHALL fail its catalog validation when a purchasable item has a missing, malformed, or unapproved MyShip checkout URL.

#### Scenario: Product checkout URL is invalid

- **WHEN** a purchasable catalog item has a URL outside the approved MyShip origin or has no URL
- **THEN** the test or build check reports the item identifier and URL validation failure
- **AND** the site does not publish a purchase CTA that appears functional but cannot reach the approved checkout.

##### Example: Unapproved checkout origin

- **GIVEN** a purchasable catalog item uses `https://example.com/checkout`
- **WHEN** checkout-link validation runs
- **THEN** validation fails for that item and no apparently functional purchase CTA is published.

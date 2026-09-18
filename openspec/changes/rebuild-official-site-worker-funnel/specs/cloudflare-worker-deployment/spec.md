## ADDED Requirements

### Requirement: Worker-managed static deployment

The website SHALL deploy the Astro `dist/` output through a versioned Wrangler configuration using Cloudflare Workers Static Assets.

#### Scenario: Worker configuration is checked

- **WHEN** an operator runs `npm run check:worker` or `npx wrangler deploy --dry-run`
- **THEN** Wrangler validates the configuration without requiring a production deploy
- **AND** the asset directory is `./dist`

### Requirement: Canonical host redirect

The Worker SHALL redirect apex and insecure production requests to the HTTPS `www.joeycatai.com` origin with a permanent redirect while preserving path and query string.

#### Scenario: Apex request is received

- **WHEN** the Worker receives a request for `joeycatai.com/path?query=1`
- **THEN** it returns a permanent redirect to `https://www.joeycatai.com/path?query=1`

#### Scenario: Legacy contact request is received

- **WHEN** the Worker receives `/contact` or `/contact/`
- **THEN** it returns a permanent redirect to `/apply`
- **AND** it preserves the query string

### Requirement: Security and cache headers

Worker-served responses SHALL include security headers appropriate to the static site and SHALL apply long-lived immutable caching only to fingerprinted Astro assets.

#### Scenario: Public response headers are inspected

- **WHEN** a public HTML or asset response is returned
- **THEN** it includes CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, and HSTS headers
- **AND** `/_astro/*` responses use immutable caching

### Requirement: Not-found and preview indexing behavior

The Worker SHALL return the built 404 page with a 404 status for unknown paths and SHALL mark Workers preview hosts as noindex.

#### Scenario: Unknown path is requested

- **WHEN** a request does not match a built asset
- **THEN** the response status is 404
- **AND** the response does not serve the home page as a 200 fallback

#### Scenario: Preview host is requested

- **WHEN** a request is served on a `workers.dev` host
- **THEN** the response includes `X-Robots-Tag: noindex`

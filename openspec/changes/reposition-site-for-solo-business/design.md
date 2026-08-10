## Context

The Astro site is already deployed as a static Cloudflare Pages project, but its public structure still behaves like a generic website-and-content studio. It exposes placeholder blog and project material, sends visitors to a broad contact page, uses the bare domain in metadata, and does not describe the newly selected flagship service.

The launch audience is now fixed as solo businesses and professionals preparing to turn expertise into a solo business. The business needs a credible lightweight commercial site, not an application platform. The implementation must remain understandable and maintainable by a non-engineer, preserve the current Cloudflare Pages deployment, keep `www` as the canonical hostname, and avoid collecting sensitive material on the website.

## Goals / Non-Goals

**Goals:**

- Make `從方向到工作系統` the clear flagship engagement.
- Explain the flagship scope, outputs, capacity, fit boundaries, and application sequence without inflated claims.
- Provide one external Google Form application entry with a safe unconfigured state.
- Reduce the public information architecture to five useful destinations.
- Establish consistent `www` SEO metadata, sharing media, structured data, sitemap, and robots directives.
- Deliver a distinctive, accessible, text-led visual system that can be maintained without a design framework migration.
- Keep analytics minimal and assign one source of truth to traffic, search, and application counts.

**Non-Goals:**

- Creating a member system, CRM, database, custom form backend, or public calendar.
- Adding a Cloudflare Worker, Wrangler deployment process, Google Analytics 4, or marketing automation.
- Migrating authoritative DNS nameservers from Dynadot to Cloudflare.
- Publishing public pricing, client identities, testimonials, or unverified business outcomes.
- Launching a blog, resources library, project catalog, enterprise consulting line, or general life-direction offer.

## Decisions

### Build the five-route commercial information architecture

The public launch routes are `/`, `/services`, `/about`, `/apply`, and `/privacy`, plus the existing error page. `/contact` becomes a permanent redirect to `/apply`. Blog, project, tag, RSS, and llms routes and their placeholder entries are deleted because they imply maturity the current content cannot support.

Alternative considered: hide old routes only from navigation. This leaves thin pages discoverable by crawlers and creates two competing content models, so the launch removes them from the build while retaining recoverability in Git history.

### Centralize business and application configuration

Brand URLs, contact details, form URL, service labels, and navigation live in `src/site.config.ts`. The Google Form destination is supplied by `PUBLIC_APPLICATION_FORM_URL` or a checked-in valid URL after the form exists. URL validation accepts only Google Forms hosts. An absent or invalid value produces an explicit closed state and email fallback, never a placeholder link.

Alternative considered: hard-code links in every page. That increases drift and makes a future form replacement error-prone.

### Present evidence without manufacturing a case-study system

The homepage and Services page use short, anonymized evidence statements that distinguish observed working patterns from promised outputs. They describe work-system handoff, bounded validation, and internal adoption without naming clients or inventing metrics.

Alternative considered: keep the current website project as a case. A self-referential site build is weak evidence for the flagship service and can mislead visitors about completed client outcomes.

### Use an orange decision-desk visual system

The visual direction is a calm working desk: strong native typography, generous margins, ink-like rules, an orange annotation accent, and a recurring decision trace from direction through counterevidence, validation, and handoff. Pages use native system fonts and semantic HTML. Motion is limited to functional state changes and respects reduced-motion preferences.

Alternative considered: preserve the current generic cards and remote Google Fonts. The existing presentation does not express the service method, and remote fonts add an avoidable request and privacy disclosure burden.

### Generate canonical SEO from one www origin

Astro `site`, site configuration, canonical links, robots, sitemap, Open Graph URLs, and JSON-LD all use `https://www.joeycatai.com`. The launch includes a local 1200 by 630 PNG social image. Structured data is limited to WebSite, Person, Organization, and visible Service facts.

Alternative considered: switch the canonical origin to the bare domain. The functioning public hostname is already `www`, and changing it adds DNS and indexing risk without commercial benefit.

### Keep measurement minimal and externally owned

Cloudflare Web Analytics owns aggregate traffic and performance, Google Search Console owns search visibility, and Google Form response counts own applications. The static site contains no GA4 client, conversion database, or analytics abstraction. Search Console and Cloudflare activation remain dashboard settings because their tokens and account authority are not site content.

Alternative considered: install GA4 or PostHog for event tracking. The launch has one conversion action and low data volume, so a third behavioral system increases consent, maintenance, and interpretation cost.

### Preserve static Cloudflare Pages deployment

The implementation stays within Astro static output and existing headers. No Worker or server endpoint is introduced. Cloudflare handles CDN delivery, TLS, aggregate analytics, and deployment; Dynadot continues to own authoritative DNS and mail records.

Alternative considered: add a Worker for redirects, form handling, or analytics. Astro and the Pages redirect file cover current routing, while Google Forms covers intake; a Worker has no justified launch responsibility.

## Risks / Trade-offs

- [The external Google Form does not yet exist or its URL is unavailable] → Ship an honest closed state, keep the URL in one validated configuration field, and enable the CTA only after the real form is supplied.
- [An anonymized evidence statement is read as a quantified case study] → Label evidence as observed working experience, avoid client names and numerical outcome claims, and distinguish it from engagement deliverables.
- [Removing blog and project routes breaks old inbound links] → The only published entries are placeholders; preserve recovery in Git and use the custom 404 page for unexpected visits.
- [The apex domain remains unreachable until DNS forwarding is configured] → Keep all generated links on `www`; add a Dynadot 301 only after verifying the exact apex target and preserving Zoho MX records.
- [Search Console and Web Analytics are not active from code alone] → Treat account dashboard activation as a deployment checklist item and do not simulate analytics with unverified tokens.

## Migration Plan

1. Add the centralized site, application, and service configuration.
2. Replace the shared navigation, footer, layout, visual tokens, metadata, and structured data.
3. Rebuild the homepage, Services, About, Apply, Privacy, and error pages.
4. Add the `/contact` permanent redirect and remove placeholder content routes and entries.
5. Add the local Open Graph image, `www` robots rules, and filtered sitemap behavior.
6. Run Astro checks, production build, route-output inspection, metadata checks, and desktop/mobile visual review.
7. Deploy through the existing Cloudflare Pages connection.
8. Enable Cloudflare Web Analytics, add the Search Console domain verification record, submit the `www` sitemap, and configure the Dynadot apex 301 after account access is confirmed.

Rollback uses the prior Git commit or Cloudflare Pages deployment rollback. DNS changes are independent and must preserve the existing Zoho MX records.

## Open Questions

- The final Google Form URL remains unavailable and must be supplied or created before applications can open.
- Cloudflare and Google account access must be confirmed before dashboard analytics and Search Console verification can be completed.

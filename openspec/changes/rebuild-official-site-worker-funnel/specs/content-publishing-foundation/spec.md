## ADDED Requirements

### Requirement: Maintainable content collections

The website SHALL load published resources from a typed Astro content collection whose frontmatter schema requires title, description, publication date, tags, and draft state.

#### Scenario: Author adds a resource

- **WHEN** an author adds a Markdown file under `src/content/resources/` with valid frontmatter
- **THEN** the build discovers the entry without editing a page route
- **AND** the rendered entry exposes the validated title, description, date, tags, and body

### Requirement: Draft visibility

Draft resources SHALL remain unavailable from public resource lists, article routes, sitemap, RSS, and `llms.txt`.

#### Scenario: Draft is present during a build

- **GIVEN** an article has `draft: true`
- **WHEN** the site is built
- **THEN** the draft is excluded from every public index and syndication output

### Requirement: Resource route

The website SHALL provide a `/resources` index and a `/resources/<slug>` article route generated from the content collection.

#### Scenario: Published resources are requested

- **WHEN** a visitor opens `/resources`
- **THEN** published resources are listed in descending publication order
- **AND** each listed resource links to its article route

- **WHEN** a visitor opens `/resources/<slug>` for a published entry
- **THEN** the page renders the article title, description, publication date, tags, and body

### Requirement: SEO metadata and schema

Every public page SHALL receive metadata from a shared SEO component and SHALL use one normalized `https://www.joeycatai.com` canonical origin.

#### Scenario: Standard page metadata is emitted

- **WHEN** a public page is built
- **THEN** it contains title, description, canonical, Open Graph, and Twitter card metadata
- **AND** its JSON-LD uses only visible brand or article facts

#### Scenario: Article metadata is emitted

- **WHEN** a published article is built
- **THEN** it contains Article JSON-LD
- **AND** its author reference identifies 文科橘貓 rather than a personal name

### Requirement: Syndication endpoints

The website SHALL publish `/resources/rss.xml` and `/llms.txt` from the same filtered published-resource source.

#### Scenario: Syndication is requested

- **WHEN** a client requests `/resources/rss.xml` or `/llms.txt`
- **THEN** the response includes the brand and published resource index
- **AND** draft resources are absent

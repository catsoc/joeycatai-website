## ADDED Requirements

### Requirement: Research precedes application implementation
The program SHALL complete and validate the commercial-site research artifacts before any website implementation change is applied.

#### Scenario: Existing redesign is available
- **GIVEN** an existing redesign, screenshot set, completed task list, or parked implementation proposal is available
- **WHEN** the research program begins
- **THEN** the material SHALL be classified as baseline evidence or a design hypothesis
- **AND** application code, production content, and deployment configuration SHALL remain unchanged by this research change

### Requirement: Discipline coverage remains open and decision-linked
The research program SHALL maintain a coverage map for every discipline that has a high or medium causal effect on a commercial, content, experience, visual, engineering, assurance, or operating decision for the site.

#### Scenario: A new discipline is discovered
- **WHEN** research identifies a discipline that can change a high-impact or medium-impact website decision
- **THEN** the coverage map SHALL add the discipline, its causal path, research unit, evidence requirement, and acceptance gate before saturation is declared

#### Scenario: A discipline is excluded
- **WHEN** a discipline is excluded from the program
- **THEN** the coverage map SHALL record the specific website decisions that remain unchanged by the exclusion and the evidence supporting the low-impact classification

### Requirement: Internal work-unit coverage and conversational owner view are distinct
The program SHALL maintain a complete internal work-unit registry that separates owner decisions, researcher-owned synthesis, professional assurance, and handoff artifacts, while presenting the owner only the current decision in concise plain language before a product, site-role, brand, experience, visual, or engineering decision is approved.

#### Scenario: Broad disciplines hide distinct work
- **WHEN** one research unit combines multiple products, professional methods, lifecycle stages, or acceptance gates
- **THEN** the internal registry SHALL split them into observable work units with a decision question, artifact, dependency, owner role, and completion evidence
- **AND** only genuine direction trade-offs SHALL be presented as owner decisions

#### Scenario: The complete registry is too long for the owner-facing view
- **WHEN** the internal registry is comprehensive but cannot be read comfortably in one conversational screen
- **THEN** the program SHALL keep the registry as backstage governance evidence
- **AND** the owner-facing conversation SHALL show only one current question, actual product names, a concise evidence summary, and 2–3 mutually exclusive options
- **AND** unexplained abbreviations, long glossaries, or the full registry SHALL NOT be required reading

#### Scenario: An option label is not understandable
- **WHEN** the owner cannot explain what an option means or how it relates to the actual products
- **THEN** the decision SHALL return to `needs-evidence`
- **AND** the program SHALL correct the conversational wording, product model, and dependency order before presenting replacement options

### Requirement: Product lines precede the site-role decision
The program SHALL model consulting and community as distinct product lines until the owner approves another relationship, and SHALL define each product's offer, audience, lifecycle, governance, evidence, availability, and operating boundary before deciding the site's role.

#### Scenario: Consulting and community coexist
- **GIVEN** the current business includes a consulting product and a paid community product
- **WHEN** the program prepares a site-role or homepage-role decision
- **THEN** it SHALL first produce separate consulting and community product contracts
- **AND** it SHALL record whether the products are independent siblings, mutually supportive under one brand, or intentionally arranged as a funnel
- **AND** the website SHALL NOT be represented as a third product

#### Scenario: Community appears on the site
- **WHEN** a membership join, benefit, proof, onboarding, or exit path is proposed
- **THEN** the program SHALL cover community governance, participation, retention, moderation, safety, support, and exit responsibilities
- **AND** a generic conversion CTA or consulting customer journey SHALL NOT satisfy that coverage

### Requirement: Cross-cutting assurance begins upstream
Accessibility, content governance, claim substantiation, ethical conversion, asset rights, privacy, consumer and advertising issues, security, reliability, measurement, release quality, sustainability, and maintenance SHALL be mapped to the earliest decision they can change and SHALL NOT be deferred solely to a final launch audit.

#### Scenario: An upstream choice creates downstream risk
- **WHEN** an audience, offer, content, service-flow, visual, asset, form, platform, tracking, or third-party choice changes an assurance obligation
- **THEN** the affected assurance unit SHALL add requirements and evidence before the upstream choice is approved
- **AND** the launch audit SHALL verify those requirements rather than invent them after implementation

### Requirement: Design disciplines remain separate
The program SHALL research and decide business strategy, audience research, information architecture, content design, service design, user experience, interaction design, user interface design, brand identity, art direction and hero imagery, frontend architecture, and assurance as separate disciplines with explicit dependencies.

#### Scenario: A visual direction is considered
- **WHEN** an art direction or hero concept is proposed
- **THEN** approved brand-world evidence and page purpose SHALL already exist
- **AND** the proposal SHALL NOT be treated as an approved user journey, information architecture, UI system, or frontend implementation

#### Scenario: A frontend approach is considered
- **WHEN** a component, CSS, animation, asset, or rendering approach is proposed
- **THEN** the relevant approved UX, UI, art-direction, accessibility, performance, and maintenance decisions SHALL be identified

### Requirement: Every research unit has a complete contract
Each research unit SHALL define its decision question, causal site impact, internal evidence, external evidence, counterevidence, source-quality method, professional method, skill and tool mapping, skill limitations, output schema, mutually exclusive options, decision owner, acceptance gate, and failure return path.

#### Scenario: A research unit is ready for discussion
- **WHEN** a research unit is presented to the owner
- **THEN** its evidence summary SHALL distinguish observed facts, inferences, and prior decisions
- **AND** it SHALL include two or three concrete options with applicability, cost, risk, and counterexample for each option

### Requirement: Skills are verified and capability-matched
Every named skill or tool SHALL be verified as available before use and SHALL be assigned only to work explicitly supported by its instructions.

#### Scenario: A required skill is unavailable
- **WHEN** a research unit requires a skill or connected app that is unavailable or unauthenticated
- **THEN** the unit SHALL record the gap and remain incomplete
- **AND** an unrelated skill or generic tool SHALL NOT be represented as an equivalent substitute

#### Scenario: A skill has a limited role
- **WHEN** `frontend-design`, `Search`, a browser skill, `imagegen`, or a Cloudflare skill is used
- **THEN** the research record SHALL state the supported task, unsupported judgments, and human decision that remains necessary

### Requirement: Decisions are made one at a time
The program SHALL discuss only one current dependency-chain decision at a time and SHALL record the owner's response before opening the next dependent decision.

#### Scenario: The owner accepts one option
- **WHEN** the owner selects an option
- **THEN** the decision record SHALL store `approved`, the selected option, rationale, date, affected downstream units, and rejected alternatives

#### Scenario: The owner rejects all options
- **WHEN** the owner rejects all presented options
- **THEN** the decision SHALL store `needs-evidence`
- **AND** the research unit SHALL expand evidence or redefine the question before another option set is presented

### Requirement: Research includes source quality and counterevidence
Substantive research conclusions SHALL cite dated sources, classify source type and incentive, distinguish observation from inference, and include evidence that could weaken or reverse the recommendation.

#### Scenario: Competitor language appears repeatedly
- **WHEN** the same promise or phrase appears across sampled competitor sites
- **THEN** the program SHALL test whether the phrase is audience language, category convention, or unsupported imitation before recommending its use

#### Scenario: A first-party claim conflicts with observable evidence
- **WHEN** a source's marketing claim conflicts with its visible offer state, evidence disclosure, interaction, or another authoritative source
- **THEN** the conflict SHALL be recorded and the unsupported claim SHALL NOT be used as a benchmark conclusion

### Requirement: Market research uses floors and saturation
Market research SHALL cover direct competitors, adjacent professional services, customer alternatives, and cross-industry benchmarks using both a minimum sample floor and a two-wave saturation gate.

#### Scenario: Market coverage is evaluated
- **WHEN** the market unit is reviewed for completion
- **THEN** it SHALL contain at least eight direct competitors, six adjacent professional services, five alternative-behavior categories, and six cross-industry benchmarks
- **AND** each category SHALL include at least two failed or inapplicable examples
- **AND** two consecutive independent research waves SHALL add no new high-impact or medium-impact decision dimension

### Requirement: User and internal evidence respects permission boundaries
Internal notes, customer language, testimonials, artifacts, analytics, and interview material SHALL be used only within their verified access and publication permissions.

#### Scenario: Private evidence informs a decision
- **WHEN** private or anonymized-only evidence informs a research conclusion
- **THEN** the decision record SHALL describe the minimum necessary finding without publishing identifying content
- **AND** the evidence SHALL NOT be copied into public website recommendations as publishable proof

### Requirement: Research handoff is implementation-ready
The research change SHALL produce an approved site role, audience and language conclusion, market synthesis, brand strategy, art-direction brief, information architecture and content model, UX task map, UI system brief, frontend architecture brief, assurance contract, decision log, unresolved-risk register, and decomposed Spectra implementation change graph before handoff.

#### Scenario: Research is declared complete
- **WHEN** the research program is evaluated for handoff
- **THEN** every high-impact and medium-impact coverage item SHALL have an approved decision or an evidence-backed exclusion
- **AND** no high-impact decision SHALL remain `needs-evidence`
- **AND** `spectra analyze plan-commercial-site-research-program --json` and `spectra validate plan-commercial-site-research-program` SHALL pass without Critical or Warning findings

#### Scenario: Implementation changes are proposed
- **WHEN** the approved research is decomposed into implementation changes
- **THEN** each change SHALL identify its upstream decision records, application scope, observable acceptance criteria, dependencies, rollback boundary, and excluded adjacent work

# commercial-journey Specification

## Purpose

定義訪客從辨識問題到送出申請的完整旅程：每個頁面承擔的唯一任務、頁面之間的銜接順序、行動呼籲的位置與措辭，以及證據要在旅程的哪一步出現。這份規格約束「訪客依什麼順序理解什麼」，不涉及視覺呈現（見 [brand-interface](../brand-interface/spec.md)）或站台技術輸出（見 [website](../website/spec.md)）。

## Requirements

### Requirement: Homepage follows a recognition-to-trust journey

The homepage SHALL move a first-time visitor from problem recognition to evidence, service evaluation, founder context, and a next step without requiring knowledge of internal service terminology.

#### Scenario: First-time visitor reads the homepage

- **WHEN** a visitor opens `/`
- **THEN** the first viewport identifies the type of work, the practical outcome, and a primary link to service details
- **AND** the homepage presents evidence before the detailed service comparison
- **AND** the homepage presents the final application action only after evidence, services, and method or founder context

#### Scenario: Visitor follows the primary homepage path

- **WHEN** a visitor activates the primary hero action
- **THEN** the site opens `/services`
- **AND** the service page explains both current purchase tasks in visitor-recognizable language

---
### Requirement: Public evidence precedes service claims

The site SHALL present only evidence that can be publicly disclosed and SHALL distinguish observed work from promises, proposals, and validation still in progress.

#### Scenario: Visitor reviews evidence on the homepage

- **WHEN** a visitor reaches the evidence section
- **THEN** the site presents at least three evidence slices
- **AND** each slice identifies a starting problem, an action performed, and an observable output
- **AND** no slice uses an unauthorized client name, quotation, logo, revenue figure, or outcome claim

#### Scenario: No authorized case study exists

- **GIVEN** there is no authorized named case study
- **WHEN** the evidence section renders
- **THEN** the site renders concrete anonymized work evidence
- **AND** the site does not render an empty logo wall, a coming-soon case card, or fabricated social proof

---
### Requirement: Service comparison uses visitor-controlled distinctions

The site SHALL distinguish decision calibration from AI workflow transfer by the visitor's current problem, expected result, required inputs, deliverables, and completion condition.

#### Scenario: Visitor compares the two services

- **WHEN** a visitor reads the homepage service section or `/services`
- **THEN** each service names a recognizable stuck state and a concrete result
- **AND** each service lists the material and participant required from the client
- **AND** each service lists the delivered artifacts and an observable completion condition
- **AND** the comparison does not require the visitor to understand implementation terms before identifying the relevant service

#### Scenario: Visitor cannot select a service

- **WHEN** a visitor remains uncertain after comparing the services
- **THEN** the site provides a path to request help classifying the problem
- **AND** the site still requires the visitor to state one concrete problem and available material

---
### Requirement: Calls to action progress with visitor readiness

The site SHALL use different primary actions for exploration, evaluation, and application, and each action SHALL state the destination or outcome.

#### Scenario: Visitor is on the homepage

- **WHEN** the visitor sees the hero
- **THEN** the primary action invites the visitor to view how the services work
- **AND** a secondary action moves to the evidence section

#### Scenario: Visitor completes service evaluation

- **WHEN** the visitor reaches the end of `/services`
- **THEN** the primary action opens `/apply`
- **AND** the action states that the visitor will review readiness or begin an application

#### Scenario: Visitor reaches an external form

- **WHEN** an open application action links to Google Forms
- **THEN** the link states that it opens an external form
- **AND** the page explains what happens after submission before the visitor activates the link

---
### Requirement: Navigation exposes only useful destinations

The main navigation and footer SHALL expose only live routes with useful published content.

#### Scenario: Content collections are empty

- **GIVEN** there are no published work or insight entries
- **WHEN** the navigation and footer render
- **THEN** they do not show links to empty work or insight indexes
- **AND** the core service, about, application, contact, and legal paths remain available

#### Scenario: Published content becomes available

- **GIVEN** at least one work or insight entry is published
- **WHEN** the navigation, homepage content module, and footer render
- **THEN** the corresponding public content destination becomes available
- **AND** the label uses customer-facing language rather than an implementation collection name

---
### Requirement: Footer acts as the durable site map

The footer SHALL group destinations by customer purpose and SHALL remain useful when work and insight content are added later.

#### Scenario: Visitor reaches the footer

- **WHEN** a visitor reaches the footer on any public page
- **THEN** the footer groups service, company, content, contact, and legal destinations
- **AND** the footer includes the public business email and Threads profile
- **AND** empty groups and duplicate links are not rendered


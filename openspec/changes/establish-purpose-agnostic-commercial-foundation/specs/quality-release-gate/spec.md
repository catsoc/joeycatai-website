## ADDED Requirements

### Requirement: One deterministic stop gate is reusable by every maintainer

The repository SHALL provide `npm run verify:stop` as the complete local stop gate and `npm run verify:architecture` as its bounded architecture check. The stop gate MUST compose the existing release verification, architecture verification, and Spectra validation without relying on model judgment.

#### Scenario: The stop gate passes

- **WHEN** all build, browser, SEO, worker, architecture, and specification checks succeed
- **THEN** `npm run verify:stop` SHALL exit with code zero

#### Scenario: A child check fails

- **WHEN** any child verification command fails
- **THEN** `npm run verify:stop` SHALL exit non-zero and preserve actionable failure output

### Requirement: Claude Code Stop hook enforces the shared gate without looping

The project Claude Code settings SHALL run a version-controlled Node command hook on the `Stop` event. The adapter SHALL read the official Stop JSON input, run the shared gate once, and honor `stop_hook_active`.

#### Scenario: Initial Stop gate failure

- **GIVEN** `stop_hook_active` is false
- **WHEN** the shared gate fails
- **THEN** the adapter SHALL return valid Stop `additionalContext` that tells the agent which command failed and to continue fixing

#### Scenario: Stop hook continuation reaches Stop again

- **GIVEN** `stop_hook_active` is true
- **WHEN** the adapter receives another Stop event
- **THEN** it SHALL exit successfully without running or blocking again

#### Scenario: Stop gate succeeds

- **GIVEN** `stop_hook_active` is false
- **WHEN** the shared gate succeeds
- **THEN** the adapter SHALL exit successfully without adding transcript noise

#### Scenario: Stop input supplies a different working directory

- **WHEN** Stop input contains a cwd outside the repository that owns the adapter
- **THEN** the adapter SHALL ignore that cwd and run the fixed gate only from its own repository root
- **AND** command execution SHALL NOT invoke a shell

##### Example: Spoofed external cwd is ignored

- **GIVEN** the adapter belongs to `C:\repo` and Stop input contains `cwd: C:\other-repo`
- **WHEN** the adapter starts the shared gate
- **THEN** the child process SHALL use `C:\repo` and the fixed npm CLI arguments with `shell: false`

#### Scenario: A clean checkout installs project settings

- **WHEN** repository files are checked out
- **THEN** `.claude/settings.json` SHALL be included rather than excluded by `.gitignore`
- **AND** the version-controlled Stop hook SHALL point only to the version-controlled adapter

### Requirement: Architecture contracts are executable tests

The architecture verification SHALL test the active content pack contract, complete module registry, verified claim policy, source-of-truth boundary, Stop hook configuration, and rollback record format.

#### Scenario: A contract regresses

- **WHEN** a required field, module state, source boundary, hook command, or rollback field becomes invalid
- **THEN** `npm run verify:architecture` SHALL fail with a message that identifies the broken contract

### Requirement: Production releases retain a machine-readable rollback target

The repository SHALL keep a versioned production deployment record containing schema version, environment, public URL, source revision, reproducible dist manifest SHA-256, Worker preview version, current deployment ID, previous verified rollback deployment ID, verification timestamp, and acceptance command.

#### Scenario: Release metadata is validated

- **WHEN** architecture verification reads the production deployment record
- **THEN** all required fields SHALL be non-empty
- **AND** current and previous deployment IDs SHALL be different
- **AND** the public URL SHALL use HTTPS
- **AND** the dist manifest SHA-256 SHALL be a 64-character lowercase hexadecimal digest produced from sorted file paths and content hashes

##### Example: Current and rollback IDs are distinct

- **GIVEN** `currentDeploymentId` is `4f30e695-c57d-408e-8664-732fe7ff5f0b`
- **AND** `previousVerifiedDeploymentId` is `50679ba4-35f1-49fc-98ce-4ea8a11bccc3`
- **WHEN** architecture verification reads the record
- **THEN** it SHALL accept the distinct non-empty IDs and HTTPS production URL

#### Scenario: A future production deployment completes

- **WHEN** the production deployment passes public probes
- **THEN** the deployment record SHALL be updated with the new current ID and the previously verified deployment as rollback target before the release is declared complete

##### Example: A verified preview is promoted

- **GIVEN** deployment `A` is the current verified production and deployment `B` passes preview and production probes
- **WHEN** `B` becomes production
- **THEN** the record SHALL set `currentDeploymentId` to `B` and `previousVerifiedDeploymentId` to `A`

#### Scenario: Deployed evidence is verified

- **WHEN** the post-deployment gate runs
- **THEN** it SHALL probe both Worker preview and Pages production
- **AND** it SHALL recompute the current dist manifest SHA-256 and fail if it differs from the production record

<!-- SPECTRA:START v1.0.2 -->

# Spectra Instructions

This project uses Spectra for Spec-Driven Development(SDD). Specs live in `openspec/specs/`, change proposals in `openspec/changes/`.

## Use `$spectra-*` skills when:

- A discussion needs structure before coding → `$spectra-discuss`
- User wants to plan, propose, or design a change → `$spectra-propose`
- Tasks are ready to implement → `$spectra-apply`
- There's an in-progress change to continue → `$spectra-ingest`
- User asks about specs or how something works → `$spectra-ask`
- Implementation is done → `$spectra-archive`
- Commit only files related to a specific change → `$spectra-commit`

## Workflow

discuss? → propose → apply ⇄ ingest → archive

- `discuss` is optional — skip if requirements are clear
- Requirements change mid-work? `ingest` → resume `apply`

## Parked Changes

Changes can be parked（暫存）— temporarily moved out of `openspec/changes/`. Parked changes won't appear in `spectra list` but can be found with `spectra list --parked`. To restore: `spectra unpark <name>`. The `$spectra-apply` and `$spectra-ingest` skills handle parked changes automatically.

<!-- SPECTRA:END -->

## Codex App Spectra Note

- In the Codex app, project-local Spectra slash commands may not be auto-registered as `/spectra:*` UI commands even though the generated skill files exist in the repo.
- When the user asks to use a Spectra workflow in Codex, manually read the matching skill file under `.agents/skills/spectra-*/SKILL.md` or `.agents/workflows/spectra-*.md`, then follow it with the `spectra` CLI.
- For example, treat "用 /spectra:discuss" as: read `.agents/skills/spectra-discuss/SKILL.md`, stay in discussion mode, do not edit application code, and use `spectra list/status/validate` as required.
- Always run `spectra validate <change>` after changing Spectra/OpenSpec artifacts.

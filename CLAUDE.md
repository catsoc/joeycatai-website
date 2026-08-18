<!-- SPECTRA:START v1.0.2 -->

# Spectra Instructions

This project uses Spectra for Spec-Driven Development(SDD). Specs live in `openspec/specs/`, change proposals in `openspec/changes/`.

## Use `/spectra-*` skills when:

- A discussion needs structure before coding → `/spectra-discuss`
- User wants to plan, propose, or design a change → `/spectra-propose`
- Tasks are ready to implement → `/spectra-apply`
- There's an in-progress change to continue → `/spectra-ingest`
- User asks about specs or how something works → `/spectra-ask`
- Implementation is done → `/spectra-archive`
- Commit only files related to a specific change → `/spectra-commit`

## Workflow

discuss? → propose → apply ⇄ ingest → archive

- `discuss` is optional — skip if requirements are clear
- Requirements change mid-work? Plan mode → `ingest` → resume `apply`

## Parked Changes

Changes can be parked（暫存）— temporarily moved out of `openspec/changes/`. Parked changes won't appear in `spectra list` but can be found with `spectra list --parked`. To restore: `spectra unpark <name>`. The `/spectra-apply` and `/spectra-ingest` skills handle parked changes automatically.

<!-- SPECTRA:END -->

## Codex App Spectra Note

- In the Codex app, project-local Spectra slash commands may not be auto-registered as `/spectra:*` UI commands even though the generated skill files exist in the repo.
- When the user asks to use a Spectra workflow in Codex, manually read the matching skill file under `.agents/skills/spectra-*/SKILL.md` or `.agents/workflows/spectra-*.md`, then follow it with the `spectra` CLI.
- For example, treat "用 /spectra:discuss" as: read `.agents/skills/spectra-discuss/SKILL.md`, stay in discussion mode, do not edit application code, and use `spectra list/status/validate` as required.
- Always run `spectra validate <change>` after changing Spectra/OpenSpec artifacts.

繁體中文回應

<!-- BEGIN GENERATED MCP GUIDANCE - mcp-sync -->
## MCP Source of Truth

- The only canonical MCP config is `C:\Users\yuanl\.mcp\servers.json`.
- Never edit `C:\Users\yuanl\.codex\config.toml` manually for MCP changes.
- Never edit `C:\Users\yuanl\.claude.json` manually for MCP changes.
- For routine MCP changes, use `pwsh C:\Users\yuanl\.mcp\mcp.ps1` instead of editing `C:\Users\yuanl\.mcp\servers.json` directly.
- Only edit `C:\Users\yuanl\.mcp\servers.json` directly for emergency recovery if the manager script is broken.
- After any MCP change, run `pwsh C:\Users\yuanl\.mcp\sync.ps1`.
- When unsure whether Codex and Claude Code are aligned, run `pwsh C:\Users\yuanl\.mcp\check.ps1` before changing anything else.
- If MCP tools still look stale after syncing, restart the session before making more changes.
<!-- END GENERATED MCP GUIDANCE - mcp-sync -->

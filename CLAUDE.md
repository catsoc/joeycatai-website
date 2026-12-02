<!-- SPECTRA:START v1.0.1 -->

# Spectra Instructions

This project uses Spectra for Spec-Driven Development(SDD). Specs live in `openspec/specs/`, change proposals in `openspec/changes/`.

## Use `/spectra:*` skills when:

- A discussion needs structure before coding → `/spectra:discuss`
- User wants to plan, propose, or design a change → `/spectra:propose`
- Tasks are ready to implement → `/spectra:apply`
- There's an in-progress change to continue → `/spectra:ingest`
- User asks about specs or how something works → `/spectra:ask`
- Implementation is done → `/spectra:archive`

## Workflow

discuss? → propose → apply ⇄ ingest → archive

- `discuss` is optional — skip if requirements are clear
- Requirements change mid-work? Plan mode → `ingest` → resume `apply`

## Parked Changes

Changes can be parked（暫存）— temporarily moved out of `openspec/changes/`. Parked changes won't appear in `spectra list` but can be found with `spectra list --parked`. To restore: `spectra unpark <name>`. The `/spectra:apply` and `/spectra:ingest` skills handle parked changes automatically.

<!-- SPECTRA:END -->

## Codex App Spectra Note

- In the Codex app, project-local Spectra slash commands may not be auto-registered as `/spectra:*` UI commands even though the generated skill files exist in the repo.
- When the user asks to use a Spectra workflow in Codex, manually read the matching skill file under `.agents/skills/spectra-*/SKILL.md` or `.agents/workflows/spectra-*.md`, then follow it with the `spectra` CLI.
- For example, treat "用 /spectra:discuss" as: read `.agents/skills/spectra-discuss/SKILL.md`, stay in discussion mode, do not edit application code, and use `spectra list/status/validate` as required.
- Always run `spectra validate <change>` after changing Spectra/OpenSpec artifacts.

繁體中文回應

## Site Architecture Guardrails

- `src/commercial/current.ts` 是唯一 active content pack selector；品牌、導覽、聯絡、方案、證據、FAQ、CTA、隱私與公開頁面文案放在 `src/content-packs/`，不隨商業方向變動的介面文字放在 `src/foundation/ui-labels.ts`，公開長文放在 `src/content/resources/`。頁面與共用元件不得直接嵌入繁體中文文案，也不得重新依賴 `src/site.config.ts` 或 `src/data/marketing.ts`。
- 新頁面先沿用 `BaseLayout`、`SectionIntro`、`OfferCard` 與既有 brand tokens；只有真的跨兩頁重用時才新增共用元件或全域樣式。
- 公開路由異動必須同步檢查 `astro.config.mjs` sitemap filter、`src/worker.ts` legacy map、`public/_redirects` Pages fallback、navigation、`tests/seo.test.mjs`、`tests/site.test.mjs` 與 `tests/worker.test.mjs`。
- 代理停止與發布前唯一完整 gate 是 `npm run verify:stop`；`verify:release` 是其中的建置／瀏覽器子 gate。正式版本先用 Worker 或 Pages preview 驗證；production 使用 Pages Direct Upload，發布前後更新 `ops/deployments/production.json`，不得移除現有 Pages custom domain 或 rollback target。
- `C:\joycatai-website20260222\yuanhong-tea` 是位於本 repo 同層的獨立專案；官方站建置、測試與部署不得跨入該目錄或混入其他未相關 Spectra change。
- 本機 build、Worker preview 與正式 `www` 是三種不同狀態；只有公開 URL probes 通過後才能宣稱上線。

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

import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const GUIDANCE_BLOCK_START = '<!-- BEGIN GENERATED MCP GUIDANCE - mcp-sync -->';
export const GUIDANCE_BLOCK_END = '<!-- END GENERATED MCP GUIDANCE - mcp-sync -->';
export const CLAUDE_IMPORT_BLOCK_START = '<!-- BEGIN GENERATED MCP IMPORT - mcp-sync -->';
export const CLAUDE_IMPORT_BLOCK_END = '<!-- END GENERATED MCP IMPORT - mcp-sync -->';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeText(value) {
  return (value ?? '').replace(/\r\n/g, '\n');
}

function upsertBlock(existingText, startMarker, endMarker, body) {
  const normalized = normalizeText(existingText);
  const nextBlock = `${startMarker}\n${body}\n${endMarker}\n`;
  const blockPattern = new RegExp(
    `${escapeRegExp(startMarker)}[\\s\\S]*?${escapeRegExp(endMarker)}\\n?`,
    'm',
  );

  if (blockPattern.test(normalized)) {
    return normalized.replace(blockPattern, nextBlock);
  }

  const trimmed = normalized.trimEnd();
  if (trimmed.length === 0) {
    return nextBlock;
  }

  return `${trimmed}\n\n${nextBlock}`;
}

export function renderMcpReadme(homeDir = os.homedir()) {
  const sourceOfTruthPath = path.join(homeDir, '.mcp', 'servers.json');
  const manageScriptPath = path.join(homeDir, '.mcp', 'mcp.ps1');
  const syncScriptPath = path.join(homeDir, '.mcp', 'sync.ps1');
  const checkScriptPath = path.join(homeDir, '.mcp', 'check.ps1');
  const codexConfigPath = path.join(homeDir, '.codex', 'config.toml');
  const claudeConfigPath = path.join(homeDir, '.claude.json');

  return [
    '# MCP Source of Truth',
    '',
    `- The only canonical MCP config is \`${sourceOfTruthPath}\`.`,
    `- Never edit \`${codexConfigPath}\` manually for MCP changes.`,
    `- Never edit \`${claudeConfigPath}\` manually for MCP changes.`,
    `- For routine MCP changes, never edit \`${sourceOfTruthPath}\` directly. Use \`pwsh ${manageScriptPath}\` instead.`,
    `- Direct edits to \`${sourceOfTruthPath}\` are only for emergency recovery if the manager script is broken.`,
    `- After any MCP change, run \`pwsh ${syncScriptPath}\`.`,
    `- To verify Codex and Claude Code are still aligned with the source of truth, run \`pwsh ${checkScriptPath}\`.`,
    '- If a tool is missing after sync, restart the Codex or Claude Code session so it reloads the updated MCP configuration.',
  ].join('\n');
}

export function renderAgentGuidance(homeDir = os.homedir()) {
  const sourceOfTruthPath = path.join(homeDir, '.mcp', 'servers.json');
  const manageScriptPath = path.join(homeDir, '.mcp', 'mcp.ps1');
  const syncScriptPath = path.join(homeDir, '.mcp', 'sync.ps1');
  const checkScriptPath = path.join(homeDir, '.mcp', 'check.ps1');
  const codexConfigPath = path.join(homeDir, '.codex', 'config.toml');
  const claudeConfigPath = path.join(homeDir, '.claude.json');

  return [
    '## MCP Source of Truth',
    '',
    `- The only canonical MCP config is \`${sourceOfTruthPath}\`.`,
    `- Never edit \`${codexConfigPath}\` manually for MCP changes.`,
    `- Never edit \`${claudeConfigPath}\` manually for MCP changes.`,
    `- For routine MCP changes, use \`pwsh ${manageScriptPath}\` instead of editing \`${sourceOfTruthPath}\` directly.`,
    `- Only edit \`${sourceOfTruthPath}\` directly for emergency recovery if the manager script is broken.`,
    `- After any MCP change, run \`pwsh ${syncScriptPath}\`.`,
    `- When unsure whether Codex and Claude Code are aligned, run \`pwsh ${checkScriptPath}\` before changing anything else.`,
    '- If MCP tools still look stale after syncing, restart the session before making more changes.',
  ].join('\n');
}

export function upsertRepoClaude(existingText, homeDir = os.homedir()) {
  return upsertBlock(existingText, GUIDANCE_BLOCK_START, GUIDANCE_BLOCK_END, renderAgentGuidance(homeDir));
}

export function upsertCodexAgents(existingText, homeDir = os.homedir()) {
  return upsertBlock(existingText, GUIDANCE_BLOCK_START, GUIDANCE_BLOCK_END, renderAgentGuidance(homeDir));
}

export function upsertClaudeHomeMemory(existingText) {
  const normalized = normalizeText(existingText);
  const body = [
    '# MCP Source of Truth',
    '',
    '@~/.mcp/README.md',
  ].join('\n');

  return upsertBlock(normalized, CLAUDE_IMPORT_BLOCK_START, CLAUDE_IMPORT_BLOCK_END, body);
}

async function readFileOrDefault(filePath, fallback) {
  try {
    return await fs.readFile(filePath, 'utf8');
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return fallback;
    }

    throw error;
  }
}

export async function syncGuidanceFiles({
  repoClaudePath,
  codexAgentsPath = path.join(os.homedir(), '.codex', 'AGENTS.md'),
  claudeHomePath = path.join(os.homedir(), '.claude', 'CLAUDE.md'),
  mcpReadmePath = path.join(os.homedir(), '.mcp', 'README.md'),
  homeDir = os.homedir(),
} = {}) {
  if (!repoClaudePath) {
    throw new Error('repoClaudePath is required.');
  }

  const [repoClaudeText, codexAgentsText, claudeHomeText] = await Promise.all([
    readFileOrDefault(repoClaudePath, ''),
    readFileOrDefault(codexAgentsPath, ''),
    readFileOrDefault(claudeHomePath, ''),
  ]);

  const nextRepoClaude = upsertRepoClaude(repoClaudeText, homeDir);
  const nextCodexAgents = upsertCodexAgents(codexAgentsText, homeDir);
  const nextClaudeHome = upsertClaudeHomeMemory(claudeHomeText);
  const nextMcpReadme = `${renderMcpReadme(homeDir)}\n`;

  await fs.mkdir(path.dirname(codexAgentsPath), { recursive: true });
  await fs.mkdir(path.dirname(claudeHomePath), { recursive: true });
  await fs.mkdir(path.dirname(mcpReadmePath), { recursive: true });

  await Promise.all([
    fs.writeFile(repoClaudePath, nextRepoClaude, 'utf8'),
    fs.writeFile(codexAgentsPath, nextCodexAgents, 'utf8'),
    fs.writeFile(claudeHomePath, nextClaudeHome, 'utf8'),
    fs.writeFile(mcpReadmePath, nextMcpReadme, 'utf8'),
  ]);

  return {
    repoClaudePath,
    codexAgentsPath,
    claudeHomePath,
    mcpReadmePath,
  };
}

function parseCliArgs(argv) {
  const options = {};

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    const value = argv[index + 1];

    switch (token) {
      case '--repo-claude':
        options.repoClaudePath = value;
        index += 1;
        break;
      case '--codex-agents':
        options.codexAgentsPath = value;
        index += 1;
        break;
      case '--claude-home':
        options.claudeHomePath = value;
        index += 1;
        break;
      case '--mcp-readme':
        options.mcpReadmePath = value;
        index += 1;
        break;
      case '--home':
        options.homeDir = value;
        index += 1;
        break;
      default:
        throw new Error(`Unknown argument: ${token}`);
    }
  }

  return options;
}

async function main() {
  const summary = await syncGuidanceFiles(parseCliArgs(process.argv.slice(2)));
  process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main().catch((error) => {
    process.stderr.write(`${error.stack ?? error.message}\n`);
    process.exitCode = 1;
  });
}

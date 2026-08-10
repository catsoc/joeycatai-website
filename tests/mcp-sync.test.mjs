import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import {
  checkFiles,
  GENERATED_BLOCK_END,
  GENERATED_BLOCK_START,
  renderCodexManagedBlock,
  syncClaudeUserConfig,
  syncFiles,
  upsertCodexManagedBlock,
} from '../scripts/mcp-sync.mjs';
import {
  CLAUDE_IMPORT_BLOCK_END,
  CLAUDE_IMPORT_BLOCK_START,
  GUIDANCE_BLOCK_END,
  GUIDANCE_BLOCK_START,
  renderMcpReadme,
  syncGuidanceFiles,
  upsertClaudeHomeMemory,
  upsertCodexAgents,
  upsertRepoClaude,
} from '../scripts/mcp-guidance.mjs';
import { listServers, mutateServers } from '../scripts/mcp-manage.mjs';

const canonical = {
  schemaVersion: 1,
  servers: {
    context7: {
      type: 'stdio',
      command: 'npx',
      args: ['-y', '@upstash/context7-mcp'],
      env: {
        CONTEXT7_LOG: 'warn',
      },
    },
    openaiDeveloperDocs: {
      type: 'http',
      url: 'https://developers.openai.com/mcp',
      enabled: true,
    },
  },
};

async function runTest(name, callback) {
  try {
    await callback();
    process.stdout.write(`ok - ${name}\n`);
  } catch (error) {
    process.stderr.write(`not ok - ${name}\n`);
    process.stderr.write(`${error.stack ?? error.message}\n`);
    process.exitCode = 1;
  }
}

await runTest('renderCodexManagedBlock emits stable TOML for stdio and http servers', () => {
  const block = renderCodexManagedBlock(canonical);

  assert.match(block, /\[mcp_servers\.context7\]/);
  assert.match(block, /command = "npx"/);
  assert.match(block, /args = \["-y", "@upstash\/context7-mcp"\]/);
  assert.match(block, /\[mcp_servers\.context7\.env\]/);
  assert.match(block, /CONTEXT7_LOG = "warn"/);
  assert.match(block, /\[mcp_servers\.openaiDeveloperDocs\]/);
  assert.match(block, /url = "https:\/\/developers\.openai\.com\/mcp"/);
  assert.match(block, /enabled = true/);
});

await runTest('upsertCodexManagedBlock replaces only the generated MCP section', () => {
  const existing = [
    'model = "gpt-5.4"',
    '',
    `${GENERATED_BLOCK_START}`,
    '[mcp_servers.legacy]',
    'command = "legacy"',
    `${GENERATED_BLOCK_END}`,
    '',
    '[plugins."google-drive@openai-curated"]',
    'enabled = true',
    '',
  ].join('\n');

  const next = upsertCodexManagedBlock(existing, canonical);

  assert.match(next, /model = "gpt-5\.4"/);
  assert.doesNotMatch(next, /\[mcp_servers\.legacy\]/);
  assert.match(next, /\[mcp_servers\.context7\]/);
  assert.match(next, /\[plugins\."google-drive@openai-curated"\]/);
  assert.equal(next.match(new RegExp(GENERATED_BLOCK_START, 'g'))?.length, 1);
  assert.equal(next.match(new RegExp(GENERATED_BLOCK_END, 'g'))?.length, 1);
});

await runTest('syncClaudeUserConfig preserves unrelated state and wraps npx for Claude on Windows', () => {
  const existing = {
    numStartups: 71,
    nested: {
      keep: true,
    },
    mcpServers: {
      legacy: {
        type: 'stdio',
        command: 'legacy',
      },
    },
  };

  const next = syncClaudeUserConfig(existing, canonical, { platform: 'win32' });

  assert.equal(next.numStartups, 71);
  assert.deepEqual(next.nested, { keep: true });
  assert.deepEqual(Object.keys(next.mcpServers).sort(), ['context7', 'openaiDeveloperDocs']);
  assert.deepEqual(next.mcpServers.context7, {
    type: 'stdio',
    command: 'cmd',
    args: ['/c', 'npx', '-y', '@upstash/context7-mcp'],
    env: {
      CONTEXT7_LOG: 'warn',
    },
  });
  assert.deepEqual(next.mcpServers.openaiDeveloperDocs, {
    type: 'http',
    url: 'https://developers.openai.com/mcp',
  });
});

await runTest('syncFiles updates both user-level targets from one canonical source', async () => {
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'mcp-sync-'));
  const sourcePath = path.join(tempRoot, 'servers.json');
  const codexConfigPath = path.join(tempRoot, '.codex', 'config.toml');
  const claudeConfigPath = path.join(tempRoot, '.claude.json');

  await fs.writeFile(sourcePath, `${JSON.stringify(canonical, null, 2)}\n`);
  await fs.mkdir(path.dirname(codexConfigPath), { recursive: true });
  await fs.writeFile(codexConfigPath, 'model = "gpt-5.4"\n');
  await fs.writeFile(
    claudeConfigPath,
    `${JSON.stringify({ numStartups: 1, mcpServers: { stale: { type: 'http', url: 'https://old.example.com' } } }, null, 2)}\n`,
  );

  const summary = await syncFiles({
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    platform: 'win32',
  });

  const codexText = await fs.readFile(codexConfigPath, 'utf8');
  const claudeText = await fs.readFile(claudeConfigPath, 'utf8');
  const claudeJson = JSON.parse(claudeText);

  assert.equal(summary.serverCount, 2);
  assert.match(codexText, /\[mcp_servers\.openaiDeveloperDocs\]/);
  assert.match(codexText, /\[mcp_servers\.context7\]/);
  assert.equal(claudeJson.numStartups, 1);
  assert.deepEqual(Object.keys(claudeJson.mcpServers).sort(), ['context7', 'openaiDeveloperDocs']);
  assert.equal(claudeJson.mcpServers.context7.command, 'cmd');
});

await runTest('upsertRepoClaude appends a generated guidance block without removing existing instructions', () => {
  const existing = [
    '# Existing Rules',
    '',
    '- Respond in Traditional Chinese.',
    '',
  ].join('\n');

  const next = upsertRepoClaude(existing, 'C:\\Users\\yuanl');

  assert.match(next, /# Existing Rules/);
  assert.match(next, /Respond in Traditional Chinese/);
  assert.match(next, /C:\\Users\\yuanl\\\.mcp\\servers\.json/);
  assert.equal(next.match(new RegExp(GUIDANCE_BLOCK_START, 'g'))?.length, 1);
  assert.equal(next.match(new RegExp(GUIDANCE_BLOCK_END, 'g'))?.length, 1);
});

await runTest('upsertCodexAgents replaces existing generated guidance cleanly', () => {
  const existing = [
    '# Global Agent Rules',
    '',
    `${GUIDANCE_BLOCK_START}`,
    'old content',
    `${GUIDANCE_BLOCK_END}`,
    '',
  ].join('\n');

  const next = upsertCodexAgents(existing, 'C:\\Users\\yuanl');

  assert.doesNotMatch(next, /old content/);
  assert.match(next, /`pwsh C:\\Users\\yuanl\\\.mcp\\sync\.ps1`/);
  assert.equal(next.match(new RegExp(GUIDANCE_BLOCK_START, 'g'))?.length, 1);
});

await runTest('upsertClaudeHomeMemory installs one import block that points Claude Code at the MCP README', () => {
  const next = upsertClaudeHomeMemory('');

  assert.match(next, /@~\/\.mcp\/README\.md/);
  assert.equal(next.match(new RegExp(CLAUDE_IMPORT_BLOCK_START, 'g'))?.length, 1);
  assert.equal(next.match(new RegExp(CLAUDE_IMPORT_BLOCK_END, 'g'))?.length, 1);
});

await runTest('renderMcpReadme documents the single source of truth and sync command', () => {
  const readme = renderMcpReadme('C:\\Users\\yuanl');

  assert.match(readme, /The only canonical MCP config is `C:\\Users\\yuanl\\\.mcp\\servers\.json`\./);
  assert.match(readme, /Never edit `C:\\Users\\yuanl\\\.codex\\config\.toml` manually/);
  assert.match(readme, /Never edit `C:\\Users\\yuanl\\\.claude\.json` manually/);
  assert.match(readme, /pwsh C:\\Users\\yuanl\\\.mcp\\sync\.ps1/);
});

await runTest('syncGuidanceFiles writes repo, Codex, Claude, and MCP guidance files', async () => {
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'mcp-guidance-'));
  const repoClaudePath = path.join(tempRoot, 'repo', 'CLAUDE.md');
  const codexAgentsPath = path.join(tempRoot, '.codex', 'AGENTS.md');
  const claudeHomePath = path.join(tempRoot, '.claude', 'CLAUDE.md');
  const mcpReadmePath = path.join(tempRoot, '.mcp', 'README.md');

  await fs.mkdir(path.dirname(repoClaudePath), { recursive: true });
  await fs.mkdir(path.dirname(codexAgentsPath), { recursive: true });
  await fs.writeFile(repoClaudePath, '繁體中文回應\n');
  await fs.writeFile(codexAgentsPath, '# Global Agent Rules\n', 'utf8');

  const summary = await syncGuidanceFiles({
    repoClaudePath,
    codexAgentsPath,
    claudeHomePath,
    mcpReadmePath,
    homeDir: tempRoot,
  });

  const [repoClaude, codexAgents, claudeHome, mcpReadme] = await Promise.all([
    fs.readFile(repoClaudePath, 'utf8'),
    fs.readFile(codexAgentsPath, 'utf8'),
    fs.readFile(claudeHomePath, 'utf8'),
    fs.readFile(mcpReadmePath, 'utf8'),
  ]);

  assert.equal(summary.repoClaudePath, repoClaudePath);
  assert.match(repoClaude, /繁體中文回應/);
  assert.match(repoClaude, /The only canonical MCP config is/);
  assert.match(codexAgents, /The only canonical MCP config is/);
  assert.match(claudeHome, /@~\/\.mcp\/README\.md/);
  assert.match(mcpReadme, /\.mcp\\servers\.json/);
});

await runTest('checkFiles reports drift before sync and clean state after sync', async () => {
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'mcp-check-'));
  const sourcePath = path.join(tempRoot, 'servers.json');
  const codexConfigPath = path.join(tempRoot, '.codex', 'config.toml');
  const claudeConfigPath = path.join(tempRoot, '.claude.json');

  await fs.writeFile(sourcePath, `${JSON.stringify(canonical, null, 2)}\n`);
  await fs.mkdir(path.dirname(codexConfigPath), { recursive: true });
  await fs.writeFile(codexConfigPath, 'model = "gpt-5.4"\n');
  await fs.writeFile(claudeConfigPath, `${JSON.stringify({ mcpServers: { stale: { type: 'http', url: 'https://stale.example.com' } } }, null, 2)}\n`);

  const drift = await checkFiles({
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    platform: 'win32',
  });

  assert.equal(drift.isInSync, false);
  assert.equal(drift.codex.inSync, false);
  assert.equal(drift.claude.inSync, false);

  await syncFiles({
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    platform: 'win32',
  });

  const clean = await checkFiles({
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    platform: 'win32',
  });

  assert.equal(clean.isInSync, true);
  assert.equal(clean.codex.inSync, true);
  assert.equal(clean.claude.inSync, true);
});

await runTest('syncFiles writes backups before overwriting drifted targets', async () => {
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'mcp-backup-'));
  const sourcePath = path.join(tempRoot, 'servers.json');
  const codexConfigPath = path.join(tempRoot, '.codex', 'config.toml');
  const claudeConfigPath = path.join(tempRoot, '.claude.json');
  const backupRoot = path.join(tempRoot, '.mcp', 'backups');

  await fs.writeFile(sourcePath, `${JSON.stringify(canonical, null, 2)}\n`);
  await fs.mkdir(path.dirname(codexConfigPath), { recursive: true });
  await fs.writeFile(codexConfigPath, 'model = "gpt-5.4"\n');
  await fs.writeFile(claudeConfigPath, `${JSON.stringify({ mcpServers: { stale: { type: 'http', url: 'https://stale.example.com' } } }, null, 2)}\n`);

  const summary = await syncFiles({
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    backupDir: backupRoot,
    platform: 'win32',
  });

  assert.equal(summary.backupCreated, true);
  assert.ok(summary.backupPath);

  const backupFiles = await fs.readdir(summary.backupPath);
  assert.deepEqual(backupFiles.sort(), ['claude.json', 'codex-config.toml']);
});

await runTest('mutateServers add-http updates canonical source and syncs targets', async () => {
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'mcp-manage-http-'));
  const sourcePath = path.join(tempRoot, '.mcp', 'servers.json');
  const codexConfigPath = path.join(tempRoot, '.codex', 'config.toml');
  const claudeConfigPath = path.join(tempRoot, '.claude.json');

  await fs.mkdir(path.dirname(sourcePath), { recursive: true });
  await fs.mkdir(path.dirname(codexConfigPath), { recursive: true });
  await fs.writeFile(sourcePath, `${JSON.stringify({ schemaVersion: 1, servers: {} }, null, 2)}\n`);
  await fs.writeFile(codexConfigPath, 'model = "gpt-5.4"\n');
  await fs.writeFile(claudeConfigPath, `${JSON.stringify({ mcpServers: {} }, null, 2)}\n`);

  const summary = await mutateServers({
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    backupDir: path.join(tempRoot, '.mcp', 'backups'),
    platform: 'win32',
    operation: 'add-http',
    payload: {
      name: 'docs',
      url: 'https://example.com/mcp',
      enabled: true,
    },
  });

  const sourceJson = JSON.parse(await fs.readFile(sourcePath, 'utf8'));
  const codexText = await fs.readFile(codexConfigPath, 'utf8');
  const claudeJson = JSON.parse(await fs.readFile(claudeConfigPath, 'utf8'));

  assert.equal(summary.operation, 'add-http');
  assert.equal(sourceJson.servers.docs.url, 'https://example.com/mcp');
  assert.match(codexText, /\[mcp_servers\.docs\]/);
  assert.equal(claudeJson.mcpServers.docs.url, 'https://example.com/mcp');
});

await runTest('mutateServers add-stdio and remove keep the source-of-truth workflow intact', async () => {
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'mcp-manage-stdio-'));
  const sourcePath = path.join(tempRoot, '.mcp', 'servers.json');
  const codexConfigPath = path.join(tempRoot, '.codex', 'config.toml');
  const claudeConfigPath = path.join(tempRoot, '.claude.json');

  await fs.mkdir(path.dirname(sourcePath), { recursive: true });
  await fs.mkdir(path.dirname(codexConfigPath), { recursive: true });
  await fs.writeFile(sourcePath, `${JSON.stringify({ schemaVersion: 1, servers: {} }, null, 2)}\n`);
  await fs.writeFile(codexConfigPath, 'model = "gpt-5.4"\n');
  await fs.writeFile(claudeConfigPath, `${JSON.stringify({ mcpServers: {} }, null, 2)}\n`);

  await mutateServers({
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    backupDir: path.join(tempRoot, '.mcp', 'backups'),
    platform: 'win32',
    operation: 'add-stdio',
    payload: {
      name: 'context7',
      command: 'npx',
      args: ['-y', '@upstash/context7-mcp'],
    },
  });

  let listed = await listServers({ sourcePath });
  let claudeJson = JSON.parse(await fs.readFile(claudeConfigPath, 'utf8'));
  assert.deepEqual(listed.serverNames, ['context7']);
  assert.equal(claudeJson.mcpServers.context7.command, 'cmd');

  await mutateServers({
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    backupDir: path.join(tempRoot, '.mcp', 'backups'),
    platform: 'win32',
    operation: 'remove',
    payload: {
      name: 'context7',
    },
  });

  listed = await listServers({ sourcePath });
  claudeJson = JSON.parse(await fs.readFile(claudeConfigPath, 'utf8'));
  assert.deepEqual(listed.serverNames, []);
  assert.deepEqual(Object.keys(claudeJson.mcpServers), []);
});

if (process.exitCode && process.exitCode !== 0) {
  process.stderr.write('mcp-sync tests failed\n');
} else {
  process.stdout.write('mcp-sync tests passed\n');
}

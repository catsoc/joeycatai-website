import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const GENERATED_BLOCK_START = '# BEGIN GENERATED MCP SERVERS - mcp-sync';
export const GENERATED_BLOCK_END = '# END GENERATED MCP SERVERS - mcp-sync';

function compareKeys([left], [right]) {
  return left.localeCompare(right);
}

function assertObject(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${label} must be an object.`);
  }
}

export function validateCanonical(raw) {
  assertObject(raw, 'Canonical MCP config');
  if (raw.schemaVersion !== 1) {
    throw new Error(`Unsupported schemaVersion: ${raw.schemaVersion}`);
  }

  assertObject(raw.servers, 'Canonical MCP config servers');

  for (const [name, server] of Object.entries(raw.servers)) {
    assertObject(server, `Server "${name}"`);

    if (server.type !== 'stdio' && server.type !== 'http') {
      throw new Error(`Server "${name}" must declare type "stdio" or "http".`);
    }

    if (server.type === 'stdio' && typeof server.command !== 'string') {
      throw new Error(`STDIO server "${name}" must declare a string command.`);
    }

    if (server.type === 'http' && typeof server.url !== 'string') {
      throw new Error(`HTTP server "${name}" must declare a string url.`);
    }
  }

  return raw;
}

function renderTomlKey(key) {
  return /^[A-Za-z0-9_-]+$/.test(key) ? key : JSON.stringify(key);
}

function renderTomlPath(...segments) {
  return segments.map(renderTomlKey).join('.');
}

function renderTomlValue(value) {
  if (typeof value === 'string') {
    return JSON.stringify(value);
  }

  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }

  if (Array.isArray(value)) {
    return `[${value.map(renderTomlValue).join(', ')}]`;
  }

  throw new Error(`Unsupported TOML value: ${String(value)}`);
}

function pushIfDefined(lines, key, value) {
  if (value !== undefined) {
    lines.push(`${key} = ${renderTomlValue(value)}`);
  }
}

function renderCodexServer(name, server) {
  const lines = [`[${renderTomlPath('mcp_servers', name)}]`];

  if (server.type === 'stdio') {
    lines.push(`command = ${renderTomlValue(server.command)}`);
    pushIfDefined(lines, 'args', server.args);
    pushIfDefined(lines, 'cwd', server.cwd);
    pushIfDefined(lines, 'env_vars', server.envVars);
  } else {
    lines.push(`url = ${renderTomlValue(server.url)}`);
    pushIfDefined(lines, 'bearer_token_env_var', server.bearerTokenEnvVar);
  }

  pushIfDefined(lines, 'startup_timeout_sec', server.startupTimeoutSec);
  pushIfDefined(lines, 'tool_timeout_sec', server.toolTimeoutSec);
  pushIfDefined(lines, 'enabled', server.enabled);
  pushIfDefined(lines, 'required', server.required);
  pushIfDefined(lines, 'enabled_tools', server.enabledTools);
  pushIfDefined(lines, 'disabled_tools', server.disabledTools);

  if (server.env && Object.keys(server.env).length > 0) {
    lines.push('', `[${renderTomlPath('mcp_servers', name, 'env')}]`);
    for (const [envKey, envValue] of Object.entries(server.env).sort(compareKeys)) {
      lines.push(`${renderTomlKey(envKey)} = ${renderTomlValue(envValue)}`);
    }
  }

  if (server.headers && Object.keys(server.headers).length > 0) {
    lines.push('', `[${renderTomlPath('mcp_servers', name, 'http_headers')}]`);
    for (const [headerKey, headerValue] of Object.entries(server.headers).sort(compareKeys)) {
      lines.push(`${renderTomlKey(headerKey)} = ${renderTomlValue(headerValue)}`);
    }
  }

  if (server.envHeaders && Object.keys(server.envHeaders).length > 0) {
    lines.push('', `[${renderTomlPath('mcp_servers', name, 'env_http_headers')}]`);
    for (const [headerKey, envVarName] of Object.entries(server.envHeaders).sort(compareKeys)) {
      lines.push(`${renderTomlKey(headerKey)} = ${renderTomlValue(envVarName)}`);
    }
  }

  return lines.join('\n');
}

export function renderCodexManagedBlock(rawCanonical) {
  const canonical = validateCanonical(rawCanonical);

  return Object.entries(canonical.servers)
    .sort(compareKeys)
    .map(([name, server]) => renderCodexServer(name, server))
    .join('\n\n');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function upsertCodexManagedBlock(existingConfig, rawCanonical) {
  const managedBody = renderCodexManagedBlock(rawCanonical);
  const managedBlock = `${GENERATED_BLOCK_START}\n${managedBody}\n${GENERATED_BLOCK_END}\n`;
  const normalized = (existingConfig ?? '').replace(/\r\n/g, '\n');
  const blockPattern = new RegExp(
    `${escapeRegExp(GENERATED_BLOCK_START)}[\\s\\S]*?${escapeRegExp(GENERATED_BLOCK_END)}\\n?`,
    'm',
  );

  if (blockPattern.test(normalized)) {
    return normalized.replace(blockPattern, managedBlock);
  }

  const trimmed = normalized.trimEnd();
  if (trimmed.length === 0) {
    return managedBlock;
  }

  return `${trimmed}\n\n${managedBlock}`;
}

function toClaudeHeaderValueFromEnv(envVarName) {
  return `\${${envVarName}}`;
}

function wrapClaudeWindowsNpx(server, platform) {
  const command = server.command;
  const args = Array.isArray(server.args) ? [...server.args] : [];
  const shouldWrap = platform === 'win32' && String(command).toLowerCase() === 'npx';

  if (!shouldWrap) {
    return { command, args };
  }

  return {
    command: 'cmd',
    args: ['/c', command, ...args],
  };
}

export function buildClaudeMcpServers(rawCanonical, { platform = process.platform } = {}) {
  const canonical = validateCanonical(rawCanonical);
  const servers = {};

  for (const [name, server] of Object.entries(canonical.servers).sort(compareKeys)) {
    if (server.type === 'stdio') {
      const wrapped = wrapClaudeWindowsNpx(server, platform);
      const claudeServer = {
        type: 'stdio',
        command: wrapped.command,
      };

      if (wrapped.args.length > 0) {
        claudeServer.args = wrapped.args;
      }

      if (server.env && Object.keys(server.env).length > 0) {
        claudeServer.env = server.env;
      }

      servers[name] = claudeServer;
      continue;
    }

    const claudeServer = {
      type: 'http',
      url: server.url,
    };

    const headers = { ...(server.headers ?? {}) };
    for (const [headerKey, envVarName] of Object.entries(server.envHeaders ?? {}).sort(compareKeys)) {
      headers[headerKey] = toClaudeHeaderValueFromEnv(envVarName);
    }

    if (server.bearerTokenEnvVar && headers.Authorization === undefined) {
      headers.Authorization = `Bearer ${toClaudeHeaderValueFromEnv(server.bearerTokenEnvVar)}`;
    }

    if (Object.keys(headers).length > 0) {
      claudeServer.headers = headers;
    }

    servers[name] = claudeServer;
  }

  return servers;
}

export function syncClaudeUserConfig(existingConfig, rawCanonical, options = {}) {
  const current = existingConfig && typeof existingConfig === 'object' ? existingConfig : {};

  return {
    ...current,
    mcpServers: buildClaudeMcpServers(rawCanonical, options),
  };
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

function normalizeText(value) {
  return (value ?? '').replace(/\r\n/g, '\n');
}

function normalizeJson(value) {
  return JSON.stringify(value);
}

async function ensureBackup(backupPath, fileName, contents) {
  await fs.mkdir(backupPath, { recursive: true });
  await fs.writeFile(path.join(backupPath, fileName), contents, 'utf8');
}

export async function checkFiles({
  sourcePath = path.join(os.homedir(), '.mcp', 'servers.json'),
  codexConfigPath = path.join(os.homedir(), '.codex', 'config.toml'),
  claudeConfigPath = path.join(os.homedir(), '.claude.json'),
  platform = process.platform,
} = {}) {
  const canonicalText = await fs.readFile(sourcePath, 'utf8');
  const canonical = validateCanonical(JSON.parse(canonicalText));
  const existingCodexConfig = await readFileOrDefault(codexConfigPath, '');
  const existingClaudeConfigText = await readFileOrDefault(claudeConfigPath, '{}\n');
  const nextCodexConfig = upsertCodexManagedBlock(existingCodexConfig, canonical);
  const existingClaudeConfig = JSON.parse(existingClaudeConfigText);
  const nextClaudeConfig = syncClaudeUserConfig(existingClaudeConfig, canonical, { platform });

  const codexInSync = normalizeText(existingCodexConfig) === normalizeText(nextCodexConfig);
  const claudeInSync =
    normalizeJson(existingClaudeConfig.mcpServers ?? {}) === normalizeJson(nextClaudeConfig.mcpServers ?? {});

  return {
    isInSync: codexInSync && claudeInSync,
    codex: {
      inSync: codexInSync,
      path: codexConfigPath,
    },
    claude: {
      inSync: claudeInSync,
      path: claudeConfigPath,
    },
  };
}

export async function syncFiles({
  sourcePath = path.join(os.homedir(), '.mcp', 'servers.json'),
  codexConfigPath = path.join(os.homedir(), '.codex', 'config.toml'),
  claudeConfigPath = path.join(os.homedir(), '.claude.json'),
  backupDir,
  platform = process.platform,
} = {}) {
  const canonicalText = await fs.readFile(sourcePath, 'utf8');
  const canonical = validateCanonical(JSON.parse(canonicalText));
  const resolvedBackupDir = backupDir ?? path.join(path.dirname(sourcePath), 'backups');
  const existingCodexConfig = await readFileOrDefault(codexConfigPath, '');
  const existingClaudeConfigText = await readFileOrDefault(claudeConfigPath, '{}\n');
  const nextCodexConfig = upsertCodexManagedBlock(existingCodexConfig, canonical);
  const existingClaudeConfig = JSON.parse(existingClaudeConfigText);
  const nextClaudeConfig = syncClaudeUserConfig(existingClaudeConfig, canonical, { platform });
  const codexChanged = normalizeText(existingCodexConfig) !== normalizeText(nextCodexConfig);
  const claudeChanged =
    normalizeJson(existingClaudeConfig) !== normalizeJson(nextClaudeConfig);
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(resolvedBackupDir, timestamp);

  await fs.mkdir(path.dirname(codexConfigPath), { recursive: true });
  if (codexChanged && existingCodexConfig.length > 0) {
    await ensureBackup(backupPath, 'codex-config.toml', existingCodexConfig);
  }
  if (claudeChanged && existingClaudeConfigText.length > 0) {
    await ensureBackup(backupPath, 'claude.json', existingClaudeConfigText);
  }
  await fs.writeFile(codexConfigPath, nextCodexConfig, 'utf8');
  await fs.writeFile(claudeConfigPath, `${JSON.stringify(nextClaudeConfig, null, 2)}\n`, 'utf8');

  return {
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    serverCount: Object.keys(canonical.servers).length,
    backupCreated: codexChanged || claudeChanged,
    backupPath: codexChanged || claudeChanged ? backupPath : null,
  };
}

function parseCliArgs(argv) {
  const options = {};

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    const value = argv[index + 1];

    switch (token) {
      case '--source':
        options.sourcePath = value;
        index += 1;
        break;
      case '--codex-config':
        options.codexConfigPath = value;
        index += 1;
        break;
      case '--claude-config':
        options.claudeConfigPath = value;
        index += 1;
        break;
      case '--platform':
        options.platform = value;
        index += 1;
        break;
      case '--backup-dir':
        options.backupDir = value;
        index += 1;
        break;
      case '--check':
        options.check = true;
        break;
      default:
        throw new Error(`Unknown argument: ${token}`);
    }
  }

  return options;
}

async function main() {
  const options = parseCliArgs(process.argv.slice(2));
  const summary = options.check ? await checkFiles(options) : await syncFiles(options);
  process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
  if (options.check && !summary.isInSync) {
    process.exitCode = 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main().catch((error) => {
    process.stderr.write(`${error.stack ?? error.message}\n`);
    process.exitCode = 1;
  });
}

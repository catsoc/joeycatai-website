import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { syncFiles, validateCanonical } from './mcp-sync.mjs';

async function readJsonOrDefault(filePath, fallback) {
  try {
    const text = await fs.readFile(filePath, 'utf8');
    return JSON.parse(text);
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return fallback;
    }

    throw error;
  }
}

function canonicalPathRoot(sourcePath) {
  return path.dirname(sourcePath);
}

async function backupSourceIfPresent(sourcePath, backupDir) {
  try {
    const current = await fs.readFile(sourcePath, 'utf8');
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(backupDir, stamp);
    await fs.mkdir(backupPath, { recursive: true });
    await fs.writeFile(path.join(backupPath, 'servers.json'), current, 'utf8');
    return backupPath;
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return null;
    }

    throw error;
  }
}

function ensureCanonicalShape(raw) {
  const next = raw && typeof raw === 'object' && !Array.isArray(raw) ? { ...raw } : {};

  if (next.schemaVersion === undefined) {
    next.schemaVersion = 1;
  }

  if (!next.servers || typeof next.servers !== 'object' || Array.isArray(next.servers)) {
    next.servers = {};
  }

  return validateCanonical(next);
}

function parseJsonFlag(value, label, fallback = undefined) {
  if (value === undefined) {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch (error) {
    throw new Error(`${label} must be valid JSON.`);
  }
}

function requireString(value, label) {
  if (!value || typeof value !== 'string') {
    throw new Error(`${label} is required.`);
  }

  return value;
}

function parseCliArgs(argv) {
  const options = {};
  const positional = [];

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];

    if (!token.startsWith('--')) {
      positional.push(token);
      continue;
    }

    if (token === '--enabled') {
      options.enabled = true;
      continue;
    }

    if (token === '--disabled') {
      options.enabled = false;
      continue;
    }

    const value = argv[index + 1];
    options[token.slice(2)] = value;
    index += 1;
  }

  options.command = positional[0];
  return options;
}

export async function listServers({
  sourcePath = path.join(os.homedir(), '.mcp', 'servers.json'),
} = {}) {
  const canonical = ensureCanonicalShape(await readJsonOrDefault(sourcePath, { schemaVersion: 1, servers: {} }));

  return {
    sourcePath,
    serverNames: Object.keys(canonical.servers).sort(),
    servers: canonical.servers,
  };
}

export async function mutateServers({
  sourcePath = path.join(os.homedir(), '.mcp', 'servers.json'),
  codexConfigPath = path.join(os.homedir(), '.codex', 'config.toml'),
  claudeConfigPath = path.join(os.homedir(), '.claude.json'),
  backupDir,
  platform = process.platform,
  operation,
  payload,
} = {}) {
  const resolvedBackupDir = backupDir ?? path.join(canonicalPathRoot(sourcePath), 'backups');
  const canonical = ensureCanonicalShape(await readJsonOrDefault(sourcePath, { schemaVersion: 1, servers: {} }));
  const sourceBackupPath = await backupSourceIfPresent(sourcePath, resolvedBackupDir);

  switch (operation) {
    case 'add-http':
      canonical.servers[requireString(payload.name, 'name')] = {
        type: 'http',
        url: requireString(payload.url, 'url'),
        ...(payload.enabled !== undefined ? { enabled: payload.enabled } : {}),
        ...(payload.headers ? { headers: payload.headers } : {}),
        ...(payload.envHeaders ? { envHeaders: payload.envHeaders } : {}),
        ...(payload.bearerTokenEnvVar ? { bearerTokenEnvVar: payload.bearerTokenEnvVar } : {}),
      };
      break;
    case 'add-stdio':
      canonical.servers[requireString(payload.name, 'name')] = {
        type: 'stdio',
        command: requireString(payload.command, 'command'),
        ...(payload.args ? { args: payload.args } : {}),
        ...(payload.env ? { env: payload.env } : {}),
        ...(payload.cwd ? { cwd: payload.cwd } : {}),
        ...(payload.enabled !== undefined ? { enabled: payload.enabled } : {}),
      };
      break;
    case 'remove':
      delete canonical.servers[requireString(payload.name, 'name')];
      break;
    default:
      throw new Error(`Unsupported operation: ${operation}`);
  }

  validateCanonical(canonical);
  await fs.mkdir(path.dirname(sourcePath), { recursive: true });
  await fs.writeFile(sourcePath, `${JSON.stringify(canonical, null, 2)}\n`, 'utf8');

  const syncSummary = await syncFiles({
    sourcePath,
    codexConfigPath,
    claudeConfigPath,
    backupDir: resolvedBackupDir,
    platform,
  });

  return {
    operation,
    sourcePath,
    sourceBackupPath,
    ...syncSummary,
  };
}

async function main() {
  const options = parseCliArgs(process.argv.slice(2));

  switch (options.command) {
    case 'list': {
      const summary = await listServers({
        sourcePath: options.source,
      });
      process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
      return;
    }
    case 'add-http': {
      const summary = await mutateServers({
        sourcePath: options.source,
        codexConfigPath: options['codex-config'],
        claudeConfigPath: options['claude-config'],
        backupDir: options['backup-dir'],
        platform: options.platform,
        operation: 'add-http',
        payload: {
          name: options.name,
          url: options.url,
          enabled: options.enabled,
          headers: parseJsonFlag(options.headers, 'headers'),
          envHeaders: parseJsonFlag(options['env-headers'], 'env-headers'),
          bearerTokenEnvVar: options['bearer-token-env-var'],
        },
      });
      process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
      return;
    }
    case 'add-stdio': {
      const summary = await mutateServers({
        sourcePath: options.source,
        codexConfigPath: options['codex-config'],
        claudeConfigPath: options['claude-config'],
        backupDir: options['backup-dir'],
        platform: options.platform,
        operation: 'add-stdio',
        payload: {
          name: options.name,
          command: options.run,
          args: parseJsonFlag(options.args, 'args'),
          env: parseJsonFlag(options.env, 'env'),
          cwd: options.cwd,
          enabled: options.enabled,
        },
      });
      process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
      return;
    }
    case 'remove': {
      const summary = await mutateServers({
        sourcePath: options.source,
        codexConfigPath: options['codex-config'],
        claudeConfigPath: options['claude-config'],
        backupDir: options['backup-dir'],
        platform: options.platform,
        operation: 'remove',
        payload: {
          name: options.name,
        },
      });
      process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
      return;
    }
    default:
      throw new Error('Usage: mcp-manage.mjs <list|add-http|add-stdio|remove> [options]');
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main().catch((error) => {
    process.stderr.write(`${error.stack ?? error.message}\n`);
    process.exitCode = 1;
  });
}

import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const STOP_COMMAND = 'npm run verify:stop';
export const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const NPM_EXECUTABLE = process.execPath;
export const NPM_ARGUMENTS = [
  path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js'),
  'run',
  'verify:stop',
];

function conciseFailure(output) {
  const lines = output
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const relevant = lines.slice(-8).join(' | ');
  return relevant.length > 700 ? `${relevant.slice(0, 697)}...` : relevant;
}

export function runSharedGate(cwd, spawnCommand = spawn) {
  return new Promise((resolve) => {
    const child = spawnCommand(NPM_EXECUTABLE, NPM_ARGUMENTS, {
      cwd,
      env: process.env,
      shell: false,
      windowsHide: true,
    });
    let output = '';

    child.stdout.on('data', (chunk) => {
      output += chunk.toString();
    });
    child.stderr.on('data', (chunk) => {
      output += chunk.toString();
    });
    child.on('error', (error) => {
      resolve({ ok: false, summary: `${STOP_COMMAND} 無法啟動：${error.message}` });
    });
    child.on('close', (code) => {
      resolve({
        ok: code === 0,
        summary: code === 0 ? '' : conciseFailure(output) || `${STOP_COMMAND} 以狀態碼 ${code} 結束`,
      });
    });
  });
}

export async function evaluateStop(input, gateRunner = runSharedGate) {
  if (
    !input ||
    typeof input !== 'object' ||
    input.hook_event_name !== 'Stop' ||
    typeof input.stop_hook_active !== 'boolean'
  ) {
    return {
      hookSpecificOutput: {
        hookEventName: 'Stop',
        additionalContext:
          'Stop hook 輸入無效；請先執行 npm run verify:stop，確認完整品質閘門通過再回報完成。',
      },
    };
  }

  if (input.stop_hook_active) return null;

  let result;
  try {
    result = await gateRunner(PROJECT_ROOT);
  } catch (error) {
    result = {
      ok: false,
      summary: `${STOP_COMMAND} 無法完成：${error instanceof Error ? error.message : String(error)}`,
    };
  }

  if (result.ok) return null;
  const summary = result.summary?.trim() || `${STOP_COMMAND} 未通過`;
  return {
    hookSpecificOutput: {
      hookEventName: 'Stop',
      additionalContext:
        `停止前品質閘門失敗：${summary}。請修正後重跑 npm run verify:stop，再回報完成。`,
    },
  };
}

async function main() {
  let input;
  try {
    const chunks = [];
    for await (const chunk of process.stdin) chunks.push(chunk);
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    input = null;
  }

  const output = await evaluateStop(input);
  if (output) process.stdout.write(JSON.stringify(output));
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) {
  await main();
}

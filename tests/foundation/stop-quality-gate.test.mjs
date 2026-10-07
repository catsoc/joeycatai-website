import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import test from 'node:test';

import {
  NPM_EXECUTABLE,
  NPM_ARGUMENTS,
  PROJECT_ROOT,
  evaluateStop,
  runSharedGate,
} from '../../scripts/stop-quality-gate.mjs';

function commandFixture({ code = 0, stdout = '', stderr = '', error = null } = {}) {
  return (command, args, options) => {
    assert.equal(command, NPM_EXECUTABLE);
    assert.deepEqual(args, NPM_ARGUMENTS);
    assert.equal(options.cwd, 'C:/fixture');
    assert.equal(options.windowsHide, true);
    assert.equal(options.shell, false);

    const child = new EventEmitter();
    child.stdout = new PassThrough();
    child.stderr = new PassThrough();
    queueMicrotask(() => {
      if (stdout) child.stdout.write(stdout);
      if (stderr) child.stderr.write(stderr);
      child.stdout.end();
      child.stderr.end();
      if (error) child.emit('error', error);
      child.emit('close', code);
    });
    return child;
  };
}

test('shared command gate is silent on success and preserves an actionable failure tail', async () => {
  assert.deepEqual(
    await runSharedGate('C:/fixture', commandFixture()),
    { ok: true, summary: '' },
  );

  const failed = await runSharedGate(
    'C:/fixture',
    commandFixture({ code: 1, stderr: 'architecture contract failed\nfix content selector\n' }),
  );
  assert.equal(failed.ok, false);
  assert.match(failed.summary, /architecture contract failed/);
  assert.match(failed.summary, /fix content selector/);
});

test('shared command gate reports a launch failure', async () => {
  const failed = await runSharedGate(
    'C:/fixture',
    commandFixture({ code: null, error: new Error('npm missing') }),
  );
  assert.equal(failed.ok, false);
  assert.match(failed.summary, /npm run verify:stop 無法啟動：npm missing/);
});

test('does not rerun or block during a stop-hook continuation', async () => {
  let calls = 0;
  const result = await evaluateStop(
    { hook_event_name: 'Stop', stop_hook_active: true },
    async () => {
      calls += 1;
      return { ok: false, summary: 'must not run' };
    },
  );

  assert.equal(calls, 0);
  assert.equal(result, null);
});

test('stays silent when the shared gate passes', async () => {
  let receivedCwd;
  const result = await evaluateStop(
    { hook_event_name: 'Stop', stop_hook_active: false, cwd: 'C:/attacker-controlled' },
    async (cwd) => {
      receivedCwd = cwd;
      return { ok: true, summary: '' };
    },
  );

  assert.equal(result, null);
  assert.equal(receivedCwd, PROJECT_ROOT);
});

test('returns valid non-error Stop feedback when the shared gate fails', async () => {
  const result = await evaluateStop(
    { hook_event_name: 'Stop', stop_hook_active: false },
    async () => ({ ok: false, summary: 'test:architecture failed' }),
  );

  assert.deepEqual(result, {
    hookSpecificOutput: {
      hookEventName: 'Stop',
      additionalContext:
        '停止前品質閘門失敗：test:architecture failed。請修正後重跑 npm run verify:stop，再回報完成。',
    },
  });
});

test('turns malformed Stop input into actionable feedback', async () => {
  const result = await evaluateStop(null, async () => ({ ok: true, summary: '' }));
  assert.match(result.hookSpecificOutput.additionalContext, /Stop hook 輸入無效/);
});

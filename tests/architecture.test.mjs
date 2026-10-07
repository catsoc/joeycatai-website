import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const root = process.cwd();
const readJson = async (relativePath) => JSON.parse(await readFile(path.join(root, relativePath), 'utf8'));

async function filesUnder(relativeDirectory, extensions) {
  const base = path.join(root, relativeDirectory);
  const entries = await readdir(base, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const relative = path.join(relativeDirectory, entry.name);
    if (entry.isDirectory()) return filesUnder(relative, extensions);
    return extensions.some((extension) => entry.name.endsWith(extension)) ? [relative] : [];
  }));
  return nested.flat();
}

test('public renderers use the one active content entrypoint', async () => {
  const files = [
    ...(await filesUnder('src/pages', ['.astro', '.ts'])),
    ...(await filesUnder('src/components', ['.astro', '.ts'])),
    ...(await filesUnder('src/layouts', ['.astro', '.ts'])),
  ];
  const violations = [];

  for (const file of files) {
    const source = await readFile(path.join(root, file), 'utf8');
    if (source.includes("@/site.config") || source.includes("@/data/marketing")) violations.push(file);
  }

  assert.deepEqual(violations, [], `legacy business-content imports: ${violations.join(', ')}`);
  const selector = await readFile(path.join(root, 'src/commercial/current.ts'), 'utf8');
  const pack = await readFile(path.join(root, 'src/content-packs/solo-business.ts'), 'utf8');
  assert.match(selector, /soloBusinessContentPack/);
  assert.doesNotMatch(pack, /@\/(?:site\.config|data\/marketing)/);
});

test('public renderers contain no embedded Traditional Chinese copy', async () => {
  const files = [
    ...(await filesUnder('src/pages', ['.astro', '.ts'])),
    ...(await filesUnder('src/components', ['.astro', '.ts'])),
    ...(await filesUnder('src/layouts', ['.astro', '.ts'])),
  ];
  const violations = [];

  for (const file of files) {
    const lines = (await readFile(path.join(root, file), 'utf8')).split(/\r?\n/);
    lines.forEach((line, index) => {
      if (/\p{Script=Han}/u.test(line)) violations.push(`${file}:${index + 1}`);
    });
  }

  assert.deepEqual(
    violations,
    [],
    `move public copy to the active content pack or stable labels to foundation/ui-labels.ts: ${violations.join(', ')}`,
  );
});

test('package scripts expose one reusable architecture and stop gate', async () => {
  const packageJson = await readJson('package.json');
  assert.equal(packageJson.scripts.check, 'astro check --force');
  assert.equal(packageJson.scripts.build, 'astro build --force');
  assert.match(packageJson.scripts['test:foundation'], /commercial-content\.ts/);
  assert.match(packageJson.scripts['test:foundation'], /application-form\.ts/);
  assert.match(packageJson.scripts['test:foundation'], /application-form\.test\.mjs/);
  assert.match(packageJson.scripts['test:architecture'], /architecture\.test\.mjs/);
  assert.equal(packageJson.scripts['verify:architecture'], 'npm run typecheck && npm run test:architecture');
  assert.match(packageJson.scripts['verify:stop'], /verify:release/);
  assert.match(packageJson.scripts['verify:stop'], /verify:architecture/);
  assert.match(packageJson.scripts['verify:stop'], /spectra validate establish-purpose-agnostic-commercial-foundation/);
  assert.equal(packageJson.scripts['evidence:dist'], 'node scripts/hash-dist.mjs');
  assert.equal(packageJson.scripts['verify:evidence'], 'node scripts/verify-deployment-evidence.mjs');
  assert.equal(packageJson.scripts['verify:deployed'], 'npm run test:worker-preview && npm run test:production && npm run verify:evidence');
});

test('project Stop hook calls the version-controlled Node adapter in exec form', async () => {
  const settings = await readJson('.claude/settings.json');
  const handlers = settings.hooks?.Stop?.flatMap((group) => group.hooks ?? []) ?? [];
  assert.equal(handlers.length, 1);
  assert.deepEqual(handlers[0], {
    type: 'command',
    command: 'node',
    args: ['${CLAUDE_PROJECT_DIR}/scripts/stop-quality-gate.mjs'],
    timeout: 600,
    statusMessage: '驗證網站架構、測試與回退契約…',
  });
});

test('project Stop settings are not excluded from version control', async () => {
  const gitignore = (await readFile(path.join(root, '.gitignore'), 'utf8')).split(/\r?\n/).map((line) => line.trim());
  assert.equal(gitignore.includes('.claude/'), false, '.claude directory-wide ignore hides the Stop hook');
  assert.equal(gitignore.includes('.claude/*'), true);
  assert.equal(gitignore.includes('!.claude/settings.json'), true);
});

test('production record retains a distinct verified rollback target', async () => {
  const record = await readJson('ops/deployments/production.json');
  assert.equal(record.schemaVersion, 1);
  assert.equal(record.environment, 'production');
  assert.equal(new URL(record.publicUrl).protocol, 'https:');
  for (const key of [
    'sourceRevision',
    'distManifestSha256',
    'workerPreviewUrl',
    'workerPreviewVersionId',
    'workerPreviewAcceptanceCommand',
    'previewDeploymentId',
    'currentDeploymentId',
    'previousVerifiedDeploymentId',
    'verifiedAt',
    'acceptanceCommand',
  ]) {
    assert.equal(typeof record[key], 'string', `${key} must be a string`);
    assert.ok(record[key].trim(), `${key} must not be empty`);
  }
  assert.notEqual(record.currentDeploymentId, record.previousVerifiedDeploymentId);
  assert.notEqual(record.currentDeploymentId, record.previewDeploymentId);
  assert.match(record.distManifestSha256, /^[a-f0-9]{64}$/);
  assert.equal(new URL(record.workerPreviewUrl).hostname.endsWith('.workers.dev'), true);
  assert.equal(record.workerPreviewAcceptanceCommand, 'npm run test:worker-preview');
  assert.equal(record.acceptanceCommand, 'npm run verify:deployed');
});

test('renderers do not assume an optional social link exists', async () => {
  const files = [
    ...(await filesUnder('src/pages', ['.astro', '.ts'])),
    ...(await filesUnder('src/components', ['.astro', '.ts'])),
    ...(await filesUnder('src/layouts', ['.astro', '.ts'])),
  ];
  const violations = [];
  for (const file of files) {
    const source = await readFile(path.join(root, file), 'utf8');
    if (/SITE\.socials\s*\[\s*0\s*\]/.test(source)) violations.push(file);
  }
  assert.deepEqual(violations, [], `optional socials accessed by index: ${violations.join(', ')}`);
});

test('foundation operations documentation is linked from maintainer entrypoints', async () => {
  const [readme, claude, architecture, rollback] = await Promise.all([
    readFile(path.join(root, 'README.md'), 'utf8'),
    readFile(path.join(root, 'CLAUDE.md'), 'utf8'),
    readFile(path.join(root, 'docs/architecture/commercial-foundation.md'), 'utf8'),
    readFile(path.join(root, 'docs/operations/rollback.md'), 'utf8'),
  ]);

  assert.match(readme, /verify:stop/);
  assert.match(readme, /commercial-foundation\.md/);
  assert.match(claude, /verify:stop/);
  assert.match(architecture, /active content pack/i);
  assert.match(rollback, /previousVerifiedDeploymentId/);
});

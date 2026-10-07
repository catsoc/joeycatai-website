import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { hashDist } from './hash-dist.mjs';

const recordPath = path.resolve('ops/deployments/production.json');
const record = JSON.parse(await readFile(recordPath, 'utf8'));
const actualHash = await hashDist(path.resolve('dist'));
const expectedHash = record.distManifestSha256;

if (typeof expectedHash !== 'string' || !/^[a-f0-9]{64}$/.test(expectedHash)) {
  throw new Error('production record distManifestSha256 is missing or invalid');
}

if (actualHash !== expectedHash) {
  throw new Error(
    `deployed artifact evidence mismatch: record=${expectedHash} current-dist=${actualHash}`,
  );
}

console.log(`PASS: production record matches dist manifest ${actualHash}`);

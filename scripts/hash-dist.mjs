import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

async function filesUnder(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const absolutePath = path.join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(absolutePath) : [absolutePath];
  }));
  return nested.flat();
}

export async function hashDist(distDirectory = path.resolve('dist')) {
  const files = (await filesUnder(distDirectory))
    .map((absolutePath) => ({
      absolutePath,
      relativePath: path.relative(distDirectory, absolutePath).split(path.sep).join('/'),
    }))
    .sort((left, right) => left.relativePath.localeCompare(right.relativePath, 'en'));

  const manifest = [];
  for (const file of files) {
    const contents = await readFile(file.absolutePath);
    const fileHash = createHash('sha256').update(contents).digest('hex');
    manifest.push(`${file.relativePath}\0${fileHash}`);
  }

  return createHash('sha256')
    .update(`dist-manifest-v1\n${manifest.join('\n')}\n`)
    .digest('hex');
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) {
  process.stdout.write(`${await hashDist(path.resolve(process.argv[2] || 'dist'))}\n`);
}

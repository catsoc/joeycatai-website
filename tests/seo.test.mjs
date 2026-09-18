import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve('dist');
const publicPages = [
  'index.html',
  'services/index.html',
  'resources/index.html',
  'resources/decision-before-tool/index.html',
  'about/index.html',
  'apply/index.html',
  'privacy/index.html',
];
const forbiddenIdentity = ['李肇原', '"@type":"Person"', '"founder"', 'legalName'];

for (const file of publicPages) {
  const html = await readFile(resolve(dist, file), 'utf8');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${file}: exactly one h1`);
  assert.equal((html.match(/<link rel="canonical"/g) ?? []).length, 1, `${file}: exactly one canonical`);
  assert.equal((html.match(/<meta name="description"/g) ?? []).length, 1, `${file}: exactly one description`);
  assert.ok(html.includes('https://www.joeycatai.com'), `${file}: canonical host`);
  for (const term of forbiddenIdentity) assert.equal(html.includes(term), false, `${file}: forbidden identity ${term}`);

  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((match) => JSON.parse(match[1]));
  assert.ok(schemas.length > 0, `${file}: JSON-LD exists`);
  assert.equal(schemas.some((schema) => schema['@graph']?.some((item) => item['@type'] === 'Organization' && item.name === '文科橘貓')), true, `${file}: brand organization schema`);
  if (file.startsWith('resources/decision-before-tool')) {
    assert.equal(schemas.some((schema) => schema['@graph']?.some((item) => item['@type'] === 'Article')), true, `${file}: article schema`);
  }
}

const sitemap = await readFile(resolve(dist, 'sitemap-0.xml'), 'utf8');
assert.ok(sitemap.includes('https://www.joeycatai.com/resources/decision-before-tool'));
assert.equal(sitemap.includes('/contact'), false);

const resourceIndex = await readFile(resolve(dist, 'resources/index.html'), 'utf8');
assert.ok(resourceIndex.includes('在找工具以前，先把要決定的事寫成一句話'));
assert.equal(resourceIndex.includes('草稿：如何判斷一個流程值得自動化'), false);

const rss = await readFile(resolve(dist, 'resources/rss.xml'), 'utf8');
assert.ok(rss.includes('<rss'));
assert.equal(rss.includes('草稿：如何判斷一個流程值得自動化'), false);

const assetsIgnore = await readFile(resolve(dist, '.assetsignore'), 'utf8');
assert.ok(assetsIgnore.includes('_headers') && assetsIgnore.includes('_redirects'));

console.log(`PASS: ${publicPages.length} public pages have brand-only identity, canonical, metadata, and JSON-LD; sitemap/RSS/draft filters passed.`);

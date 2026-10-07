import assert from 'node:assert/strict';

const baseUrl = new URL(
  process.env.WORKER_PREVIEW_URL || 'https://joeycatai-website.yuanlee0529.workers.dev',
);
const canonicalOrigin = 'https://www.joeycatai.com';
const expectedCsp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');
const publicRoutes = [
  '/',
  '/services',
  '/resources',
  '/resources/decision-before-tool',
  '/about',
  '/apply',
  '/privacy',
];

async function request(path) {
  return fetch(new URL(path, baseUrl), {
    redirect: 'manual',
    signal: AbortSignal.timeout(15_000),
  });
}

function canonicalFrom(html) {
  return html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
}

for (const route of publicRoutes) {
  const response = await request(route);
  assert.equal(response.status, 200, `${route}: preview response`);
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow', `${route}: preview noindex`);
  assert.equal(response.headers.get('content-security-policy'), expectedCsp, `${route}: minimal CSP`);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff', `${route}: nosniff`);
  assert.ok(response.headers.get('referrer-policy'), `${route}: referrer policy`);
  assert.ok(response.headers.get('permissions-policy'), `${route}: permissions policy`);
  assert.equal(response.headers.get('x-frame-options'), 'DENY', `${route}: frame protection`);
  const html = await response.text();
  assert.equal(
    canonicalFrom(html),
    `${canonicalOrigin}${route === '/' ? '/' : route}`,
    `${route}: production canonical retained`,
  );
}

for (const [source, destination] of [
  ['/contact', '/apply'],
  ['/contact.html?from=old', '/apply?from=old'],
  ['/projects', '/about'],
  ['/projects/joeycatai-website/?from=gsc', '/?from=gsc'],
  ['/blog', '/resources'],
  ['/tags', '/resources'],
  ['/rss.xml', '/resources/rss.xml'],
]) {
  const response = await request(source);
  assert.equal(response.status, 308, `${source}: permanent preview redirect`);
  assert.equal(
    new URL(response.headers.get('location'), baseUrl).href,
    new URL(destination, baseUrl).href,
    `${source}: preview redirect target`,
  );
}

for (const route of ['/scripts/theme-init.js', '/scripts/site-controls.js']) {
  const response = await request(route);
  assert.equal(response.status, 200, `${route}: same-origin executable asset`);
  assert.match(response.headers.get('content-type') || '', /javascript/i, `${route}: JavaScript MIME`);
}

const missing = await request('/definitely-missing-worker-preview-route');
assert.equal(missing.status, 404, 'unknown preview route: real 404');
assert.equal(missing.headers.get('x-robots-tag'), 'noindex, nofollow', 'unknown preview route: header noindex');
assert.match(await missing.text(), /content=["']noindex,nofollow["']/i, 'unknown preview route: meta noindex');

console.log(`PASS: isolated Worker preview checks for ${baseUrl.origin}`);

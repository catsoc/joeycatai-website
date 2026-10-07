import assert from 'node:assert/strict';

const baseUrl = new URL(process.env.SITE_BASE_URL || 'https://www.joeycatai.com');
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

async function request(path, init = {}) {
  return fetch(new URL(path, baseUrl), {
    redirect: 'manual',
    signal: AbortSignal.timeout(15_000),
    ...init,
  });
}

function canonicalFrom(html) {
  return html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
}

function propertyFrom(html, property) {
  return html.match(new RegExp(`<meta[^>]+property=["']${property}["'][^>]+content=["']([^"']+)["']`, 'i'))?.[1];
}

function schemasFrom(html) {
  return [...html.matchAll(/<script type=["']application\/ld\+json["']>(.*?)<\/script>/gs)]
    .map((match) => JSON.parse(match[1]));
}

for (const route of publicRoutes) {
  const response = await request(route);
  assert.equal(response.status, 200, `${route}: direct production response`);
  assert.match(response.headers.get('content-type') || '', /^text\/html\b/, `${route}: HTML content type`);
  assert.equal(response.headers.get('content-security-policy'), expectedCsp, `${route}: minimal CSP`);
  assert.equal(response.headers.get('strict-transport-security'), 'max-age=86400', `${route}: bounded HSTS`);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff', `${route}: nosniff`);
  assert.ok(response.headers.get('referrer-policy'), `${route}: referrer policy`);
  assert.ok(response.headers.get('permissions-policy'), `${route}: permissions policy`);
  const html = await response.text();
  const canonicalPath = route === '/' ? '/' : route;
  assert.equal(canonicalFrom(html), `${canonicalOrigin}${canonicalPath}`, `${route}: canonical`);
  assert.equal(propertyFrom(html, 'og:image'), `${canonicalOrigin}/og-default.png`, `${route}: OG image`);
  assert.ok(propertyFrom(html, 'og:title'), `${route}: OG title`);
  assert.ok(propertyFrom(html, 'og:description'), `${route}: OG description`);
  const schemas = schemasFrom(html);
  assert.ok(schemas.length > 0, `${route}: parseable JSON-LD`);
  assert.equal(schemas.some((schema) => JSON.stringify(schema).includes('"@type":"Review"')), false, `${route}: no fabricated Review schema`);
  assert.equal(schemas.some((schema) => JSON.stringify(schema).includes('"@type":"AggregateRating"')), false, `${route}: no fabricated rating schema`);
}

for (const userAgent of ['facebookexternalhit/1.1', 'Twitterbot/1.0', 'LinkedInBot/1.0']) {
  const response = await request('/', { headers: { 'user-agent': userAgent } });
  assert.equal(response.status, 200, `${userAgent}: crawler receives homepage`);
  const html = await response.text();
  assert.ok(propertyFrom(html, 'og:title'), `${userAgent}: OG title`);
  assert.equal(propertyFrom(html, 'og:image'), `${canonicalOrigin}/og-default.png`, `${userAgent}: OG image`);
}

const redirects = [
  ['/contact', '/apply'],
  ['/contact.html?from=old', '/apply?from=old'],
  ['/projects', '/about'],
  ['/projects/joeycatai-website', '/'],
  ['/projects/joeycatai-website/?from=gsc', '/?from=gsc'],
  ['/blog', '/resources'],
  ['/tags', '/resources'],
  ['/rss.xml', '/resources/rss.xml'],
];

for (const [source, destination] of redirects) {
  const response = await request(source);
  assert.ok([301, 308].includes(response.status), `${source}: permanent redirect`);
  const expected = new URL(destination, baseUrl).href;
  assert.equal(new URL(response.headers.get('location'), baseUrl).href, expected, `${source}: redirect target`);
}

for (const route of ['/robots.txt', '/sitemap-index.xml', '/resources/rss.xml', '/llms.txt', '/scripts/theme-init.js', '/scripts/site-controls.js']) {
  const response = await request(route);
  assert.equal(response.status, 200, `${route}: discovery asset`);
}

const ogImage = await request('/og-default.png');
assert.equal(ogImage.status, 200, '/og-default.png: discovery asset');
assert.equal(ogImage.headers.get('content-type'), 'image/png', '/og-default.png: MIME');
const ogBytes = Buffer.from(await ogImage.arrayBuffer());
assert.deepEqual([...ogBytes.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], '/og-default.png: PNG signature');
assert.equal(ogBytes.readUInt32BE(16), 1200, '/og-default.png: width');
assert.equal(ogBytes.readUInt32BE(20), 630, '/og-default.png: height');

const missing = await request('/definitely-missing-production-route');
assert.equal(missing.status, 404, 'unknown route: real 404');
assert.match(await missing.text(), /content=["']noindex,nofollow["']/i, 'unknown route: noindex');

console.log(`PASS: production smoke checks for ${baseUrl.origin}`);

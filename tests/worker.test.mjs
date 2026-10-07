import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import worker from '../.worker-test/worker.js';

const pagesWrangler = JSON.parse(await readFile(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
const workerWrangler = JSON.parse(await readFile(new URL('../wrangler.worker.jsonc', import.meta.url), 'utf8'));
const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const astroConfig = await readFile(new URL('../astro.config.mjs', import.meta.url), 'utf8');
const globalCss = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const pagesHeaders = await readFile(new URL('../public/_headers', import.meta.url), 'utf8');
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
assert.equal(pagesWrangler.pages_build_output_dir, './dist', 'Pages owns the production build output');
assert.equal('main' in pagesWrangler, false, 'Pages config does not contain a Worker entrypoint');
assert.equal(workerWrangler.workers_dev, true, 'workers.dev remains available for isolated validation');
assert.equal(workerWrangler.preview_urls, true, 'version preview URLs remain available');
assert.equal('routes' in workerWrangler, false, 'undeployable production routes are not retained');
assert.equal(workerWrangler.assets.html_handling, 'drop-trailing-slash');
assert.match(packageJson.scripts['check:worker'], /--config wrangler\.worker\.jsonc$/);
assert.equal(
  packageJson.scripts['verify:release'],
  'npm run verify && npm run test:seo && npm run test:worker && npm run test:site && npm run check:worker',
);
assert.equal(packageJson.dependencies.tailwindcss, undefined);
assert.equal(packageJson.overrides.sharp, '0.35.5');
assert.equal(astroConfig.includes("from 'tailwindcss'"), false);
assert.match(astroConfig, /inlineStylesheets:\s*'never'/);
assert.equal(globalCss.includes('@tailwind'), false);
assert.ok(globalCss.includes('box-sizing: border-box'));

const env = {
  ASSETS: {
    async fetch(request) {
      return new Response(`<html data-path="${new URL(request.url).pathname}">ok</html>`, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    },
  },
};

const asset = await worker.fetch(new Request('https://www.joeycatai.com/'), env);
assert.equal(asset.status, 200);
assert.equal(asset.headers.get('Content-Security-Policy'), expectedCsp);
const pagesCsp = pagesHeaders.match(/^\s*Content-Security-Policy:\s*(.+)$/m)?.[1]?.trim();
assert.equal(pagesCsp, expectedCsp, 'Pages and Worker use the same minimal CSP');
assert.doesNotMatch(expectedCsp, /cloudflareinsights|https:\*/);
assert.equal(asset.headers.get('Strict-Transport-Security'), 'max-age=86400');

const canonical = await worker.fetch(new Request('http://joeycatai.com/services?from=old'), env);
assert.equal(canonical.status, 308);
assert.equal(canonical.headers.get('Location'), 'https://www.joeycatai.com/services?from=old');

const legacyRedirects = [
  ['/contact?from=old', '/apply?from=old'],
  ['/contact.html?from=old', '/apply?from=old'],
  ['/projects', '/about'],
  ['/projects/', '/about'],
  ['/projects/joeycatai-website', '/'],
  ['/projects/joeycatai-website/?from=gsc', '/?from=gsc'],
  ['/blog', '/resources'],
  ['/tags/', '/resources'],
  ['/rss.xml', '/resources/rss.xml'],
];

for (const [source, destination] of legacyRedirects) {
  const legacy = await worker.fetch(new Request(`https://www.joeycatai.com${source}`), env);
  assert.equal(legacy.status, 308, `${source}: permanent redirect`);
  assert.equal(
    legacy.headers.get('Location'),
    `https://www.joeycatai.com${destination}`,
    `${source}: closest current destination`,
  );
}

const preview = await worker.fetch(new Request('https://joeycatai.workers.dev/'), env);
assert.equal(preview.headers.get('X-Robots-Tag'), 'noindex, nofollow');

const hashedAsset = await worker.fetch(new Request('https://www.joeycatai.com/_astro/app.js'), {
  ASSETS: {
    async fetch() {
      return new Response('console.log(1)', { headers: { 'Content-Type': 'text/javascript' } });
    },
  },
});
assert.equal(hashedAsset.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');

console.log('PASS: Worker canonical/legacy redirects, preview noindex, security headers, and asset cache policy.');

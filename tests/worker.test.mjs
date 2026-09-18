import assert from 'node:assert/strict';
import worker from '../.worker-test/worker.js';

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
assert.match(asset.headers.get('Content-Security-Policy'), /default-src 'self'/);
assert.equal(asset.headers.get('Strict-Transport-Security'), 'max-age=31536000; includeSubDomains; preload');

const canonical = await worker.fetch(new Request('http://joeycatai.com/services?from=old'), env);
assert.equal(canonical.status, 308);
assert.equal(canonical.headers.get('Location'), 'https://www.joeycatai.com/services?from=old');

const legacy = await worker.fetch(new Request('https://www.joeycatai.com/contact?from=old'), env);
assert.equal(legacy.status, 308);
assert.equal(legacy.headers.get('Location'), 'https://www.joeycatai.com/apply?from=old');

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

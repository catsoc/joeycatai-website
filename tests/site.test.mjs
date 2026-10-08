import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

// Test the built site; this server does not simulate Cloudflare deployment settings.
const dist = resolve('dist');
await stat(resolve(dist, 'index.html'));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname === '/contact') {
      res.writeHead(301, { Location: '/apply' }).end();
      return;
    }
    const candidate = resolve(dist, `.${pathname}`);
    if (candidate !== dist && !candidate.startsWith(dist + sep)) {
      res.writeHead(403).end();
      return;
    }
    const file = extname(candidate)
      ? candidate
      : pathname === '/'
        ? resolve(dist, 'index.html')
        : resolve(dist, `.${pathname}.html`);
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(await readFile(resolve(dist, '404.html')));
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const output = resolve('output/playwright');
await mkdir(output, { recursive: true });
let browser;
const routes = ['/', '/services', '/resources', '/resources/decision-before-tool', '/about', '/apply', '/privacy'];
const errors = [];
let checks = 0;

async function launchBrowser() {
  if (process.env.PLAYWRIGHT_CHANNEL) {
    return chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  }

  try {
    return await chromium.launch();
  } catch (error) {
    const missingBundledBrowser = String(error).includes("Executable doesn't exist");
    if (process.platform !== 'win32' || !missingBundledBrowser) throw error;
    return chromium.launch({ channel: 'msedge' });
  }
}

try {
  browser = await launchBrowser();
  const context = await browser.newContext();
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const matrix = [];
  const accessibilityFailures = [];
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 800 }, { width: 720, height: 450 }]) {
    await page.setViewportSize(viewport);
    for (const theme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme: theme });
      for (const route of routes) {
        const response = await page.goto(base + route);
        assert.equal(response.status(), 200, route);
        const state = await page.evaluate(() => ({
          mains: document.querySelectorAll('main').length,
          h1s: document.querySelectorAll('h1').length,
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          canonical: document.querySelector('link[rel="canonical"]')?.href,
          description: document.querySelector('meta[name="description"]')?.content,
          schema: [...document.querySelectorAll('script[type="application/ld+json"]')].map(el => JSON.parse(el.textContent)),
          headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(el => Number(el.tagName[1])),
          lang: document.documentElement.lang,
        }));
        assert.equal(state.mains, 1, `${route}: main landmark`);
        assert.equal(state.h1s, 1, `${route}: page heading`);
        assert.equal(state.overflow, false, `${route} ${viewport.width} ${theme}: overflow`);
        assert.equal(state.canonical, `https://www.joeycatai.com${route === '/' ? '/' : route}`);
        assert.equal(state.lang, 'zh-TW');
        assert.ok(state.description && state.schema.length);
        if (route === '/' && [390, 1440].includes(viewport.width)) {
          const cta = await page.getByRole('link', { name: '先說你的問題' }).boundingBox();
          assert.ok(cta && cta.y + cta.height <= viewport.height, `${viewport.width}: primary CTA below first viewport`);
        }
        if (route === '/about' && viewport.width === 1440 && theme === 'light') {
          const buildingTitle = await page.getByRole('heading', { name: '把顧問現場反覆發生的判斷，做成能重跑、能移交的 AI 協作工作流。' }).boundingBox();
          assert.ok(buildingTitle && buildingTitle.width >= 240 && buildingTitle.height <= 320, 'about: startup review heading stays readable on desktop');
        }
        assert.ok(state.headings.every((level, index, list) => index === 0 || level <= list[index - 1] + 1), `${route}: skipped heading level`);
        const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        const violations = axe.violations.filter(v => ['critical', 'serious'].includes(v.impact));
        if (violations.length) accessibilityFailures.push({ route, width: viewport.width, theme, violations: violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })) });
        matrix.push({ route, viewport, theme, overflow: state.overflow, violations: axe.violations.map(v => v.id), incomplete: axe.incomplete.map(v => v.id) });
        checks++;
        console.log(`Checked ${route} ${viewport.width}px ${theme}`);
        if ((viewport.width === 390 || viewport.width === 1440) && (route === '/' || route === '/apply')) {
          await page.screenshot({ path: resolve(output, `${route === '/' ? 'home' : 'apply'}-${viewport.width}-${theme}.png`), fullPage: true });
          await page.screenshot({ path: resolve(output, `${route === '/' ? 'home' : 'apply'}-${viewport.width}-${theme}-viewport.png`) });
        }
        if (viewport.width === 1440 && theme === 'light') {
          const visualSnapshotNames = new Map([
            ['/services', 'services-1440.png'],
            ['/resources', 'resources-1440.png'],
            ['/resources/decision-before-tool', 'resource-article-1440.png'],
          ]);
          const snapshotName = visualSnapshotNames.get(route);
          if (snapshotName) await page.screenshot({ path: resolve(output, snapshotName), fullPage: true });
        }
      }
    }
  }

  assert.deepEqual(accessibilityFailures, [], 'accessibility failures');

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base);
  const desktopTabOrder = [];
  for (let index = 0; index < 8; index++) {
    await page.keyboard.press('Tab');
    desktopTabOrder.push(await page.locator(':focus').evaluate(el => el.id || el.getAttribute('href')));
  }
  assert.deepEqual(desktopTabOrder, ['#main-content', '/', '/', '/services', '/resources', '/about', '/apply', 'theme-toggle']);
  await page.getByRole('navigation', { name: '主要導覽' }).getByRole('link', { name: '服務', exact: true }).focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(base + '/services');
  await page.getByRole('link', { name: '閱讀申請方式' }).focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(base + '/apply');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').innerText(), '跳到主要內容');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'main-content');
  const menu = page.locator('#mobile-menu-button');
  await menu.focus();
  await page.keyboard.press('Space');
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').getAttribute('href'), '/');
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'mobile-menu-button');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'mobile-menu-button');
  await page.keyboard.press('Enter');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForFunction(() => document.querySelector('#mobile-menu-button')?.getAttribute('aria-expanded') === 'false');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.getByRole('navigation', { name: '主要導覽' }).getByRole('link', { name: '首頁', exact: true }).getAttribute('aria-current'), 'page');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => document.querySelector('#mobile-menu-button')?.getAttribute('aria-expanded') === 'false');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');

  await page.getByRole('button', { name: '切換淺色模式' }).click();
  await page.reload();
  assert.equal(await page.locator('html').evaluate(el => el.classList.contains('dark')), false);
  await page.getByRole('button', { name: '切換深色模式' }).click();
  await page.reload();
  assert.equal(await page.getByRole('button', { name: '切換淺色模式' }).count(), 1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  assert.ok(await page.locator('.btn-primary').first().evaluate(el => parseFloat(getComputedStyle(el).transitionDuration) <= 0.00001));

  await menu.click();
  await page.getByRole('navigation', { name: '手機導覽' }).getByRole('link', { name: '服務' }).focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(base + '/services');
  await page.getByRole('link', { name: '閱讀申請方式' }).focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(base + '/apply');
  const form = page.getByRole('link', { name: '開始填申請表' });
  assert.match(await form.getAttribute('href'), /^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/);
  assert.equal(await form.getAttribute('target'), '_blank');

  // All site links and anchors resolve in the built output; no third-party submission.
  for (const route of routes) {
    await page.goto(base + route);
    const links = await page.locator('a[href]').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')).filter(href => href.startsWith('/') || href.startsWith('#')));
    for (const href of new Set(links)) {
      const url = new URL(href, base + route);
      const linked = await context.request.get(url.href);
      assert.equal(linked.status(), 200, `${route} -> ${href}`);
      if (url.hash) assert.ok((await linked.text()).includes(`id="${url.hash.slice(1)}"`), `missing anchor ${href}`);
    }
  }
  const sitemap = await (await context.request.get(base + '/sitemap-0.xml')).text();
  const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1].replace(/\/$/, ''));
  assert.deepEqual(sitemapUrls.sort(), routes.map(route => `https://www.joeycatai.com${route === '/' ? '' : route}`).sort());
  assert.equal((await context.request.get(base + '/og-default.png')).status(), 200);
  assert.equal((await context.request.get(base + '/resources/rss.xml')).status(), 200);
  assert.equal((await context.request.get(base + '/llms.txt')).status(), 200);
  const resourceIndex = await (await context.request.get(base + '/resources')).text();
  assert.ok(resourceIndex.includes('在找工具以前，先把要決定的事寫成一句話'));
  assert.ok(!resourceIndex.includes('草稿：如何判斷一個流程值得自動化'));

  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
  const staticPage = await noJs.newPage();
  await staticPage.goto(base);
  const staticNav = staticPage.getByRole('navigation', { name: '手機導覽' });
  assert.equal(await staticNav.isVisible(), true);
  assert.equal(await staticPage.getByRole('button').count(), 0);
  await staticNav.getByRole('link', { name: '申請合作' }).click();
  assert.equal(await staticPage.getByRole('link', { name: '開始填申請表' }).isVisible(), true);
  await noJs.close();

  const noStorage = await browser.newContext({ colorScheme: 'dark' });
  await noStorage.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage unavailable'); } });
  });
  const restrictedPage = await noStorage.newPage();
  restrictedPage.on('pageerror', error => errors.push(error.message));
  await restrictedPage.goto(base);
  await restrictedPage.getByRole('button', { name: '切換淺色模式' }).click();
  assert.equal(await restrictedPage.getByRole('button', { name: '切換深色模式' }).count(), 1);
  await noStorage.close();
  assert.deepEqual(errors, [], 'browser errors');
  const primaryBrowserErrors = [...errors];
  // A missing page is expected to report HTTP 404, so test it after the clean-console assertion.
  const missing = await page.goto(base + '/missing-page');
  assert.equal(missing.status(), 404);
  assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex,nofollow');
  assert.equal(await page.getByRole('link', { name: '回首頁', exact: true }).count(), 1);
  const { writeFile } = await import('node:fs/promises');
  await writeFile(resolve(output, 'site-results.json'), JSON.stringify({ date: new Date().toISOString(), checks, matrix, browserErrors: primaryBrowserErrors, missingPageConsoleMessages: errors.slice(primaryBrowserErrors.length), limitation: '720 CSS px is a reflow proxy for 1440px at 200%; native browser zoom and screen reader still require manual verification.' }, null, 2));
  console.log(`PASS: ${checks} route/viewport/theme combinations; keyboard, menu, theme, reduced motion, links, metadata, no-JS, blocked storage, and 404.`);
} finally {
  await browser?.close();
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}

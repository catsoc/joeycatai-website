import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { mkdtemp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';

const EDGE_PATHS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];
const DIST_ROOT = resolve('dist');
const DEBUG_PORT = Number(process.env.QA_EDGE_DEBUG_PORT || 9333);
const SCREENSHOT_DIR = process.env.QA_SCREENSHOT_DIR || join(tmpdir(), 'joeycatai-site-qa');
const EXPECTED_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdHmqYyGozI5oqlZ8LigkxMJjTHF1ur3YGW9BM6BobF5TX4pg/viewform';

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function delay(ms) {
  return new Promise((resolveDelay) => setTimeout(resolveDelay, ms));
}

async function firstExisting(paths) {
  for (const path of paths) {
    try {
      await stat(path);
      return path;
    } catch {
      // Try the next known installation path.
    }
  }
  throw new Error('Microsoft Edge executable was not found.');
}

async function resolveStaticFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const relative = normalize(decoded).replace(/^([/\\])+/, '');
  const candidates = [
    join(DIST_ROOT, relative),
    join(DIST_ROOT, relative, 'index.html'),
  ];

  if (!relative || decoded.endsWith('/')) candidates.unshift(join(DIST_ROOT, relative, 'index.html'));

  for (const candidate of candidates) {
    const resolved = resolve(candidate);
    if (!resolved.startsWith(DIST_ROOT)) continue;
    try {
      const details = await stat(resolved);
      if (details.isFile()) return resolved;
    } catch {
      // Continue to the next route-shaped candidate.
    }
  }

  return join(DIST_ROOT, '404.html');
}

async function startStaticServer() {
  const server = createServer(async (request, response) => {
    try {
      const file = await resolveStaticFile(request.url || '/');
      const body = await readFile(file);
      response.writeHead(file.endsWith('404.html') ? 404 : 200, {
        'Content-Type': MIME_TYPES[extname(file)] || 'application/octet-stream',
      });
      response.end(body);
    } catch (error) {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end(String(error));
    }
  });

  await new Promise((resolveListen, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolveListen);
  });

  return server;
}

async function waitForJson(url, attempts = 80) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {
      // Edge has not exposed its debugging endpoint yet.
    }
    await delay(100);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CdpClient {
  constructor(socket) {
    this.socket = socket;
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];

    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(message.error.message));
        else pending.resolve(message.result);
        return;
      }

      this.events.push(message);
    };
  }

  call(method, params = {}) {
    const id = this.nextId;
    this.nextId += 1;
    return new Promise((resolveCall, reject) => {
      this.pending.set(id, { resolve: resolveCall, reject });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.socket.close();
  }
}

async function connectCdp(webSocketDebuggerUrl) {
  const socket = new WebSocket(webSocketDebuggerUrl);
  await new Promise((resolveOpen, reject) => {
    socket.onopen = resolveOpen;
    socket.onerror = reject;
  });
  return new CdpClient(socket);
}

async function evaluate(cdp, expression) {
  const result = await cdp.call('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || 'Runtime evaluation failed');
  return result.result.value;
}

async function pressKey(cdp, key, modifiers = 0) {
  const details = {
    Tab: { code: 'Tab', virtualKeyCode: 9 },
    Enter: { code: 'Enter', virtualKeyCode: 13 },
    Escape: { code: 'Escape', virtualKeyCode: 27 },
  }[key];
  assert(details, `Unsupported key: ${key}`);

  for (const type of ['keyDown', 'keyUp']) {
    await cdp.call('Input.dispatchKeyEvent', {
      type,
      key,
      code: details.code,
      text: type === 'keyDown' && key === 'Enter' ? '\r' : undefined,
      unmodifiedText: type === 'keyDown' && key === 'Enter' ? '\r' : undefined,
      windowsVirtualKeyCode: details.virtualKeyCode,
      nativeVirtualKeyCode: details.virtualKeyCode,
      modifiers,
    });
  }
  await delay(40);
}

async function activeElement(cdp) {
  return evaluate(cdp, `(() => {
    const element = document.activeElement;
    const rect = element?.getBoundingClientRect();
    const style = element ? getComputedStyle(element) : null;
    return {
      tag: element?.tagName || null,
      id: element?.id || null,
      text: element?.textContent?.trim().replace(/\\s+/g, ' ').slice(0, 100) || '',
      label: element?.getAttribute('aria-label'),
      href: element?.href || null,
      expanded: element?.getAttribute('aria-expanded'),
      pressed: element?.getAttribute('aria-pressed'),
      visible: Boolean(rect && rect.width > 0 && rect.height > 0),
      outlineStyle: style?.outlineStyle || null,
      outlineWidth: style?.outlineWidth || null,
    };
  })()`);
}

async function setViewport(cdp, width, height, mobile = false) {
  await cdp.call('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
    screenWidth: width,
    screenHeight: height,
  });
}

async function navigate(cdp, url) {
  const navigation = await cdp.call('Page.navigate', { url });
  if (navigation.errorText) throw new Error(`Navigation failed for ${url}: ${navigation.errorText}`);

  const expectedUrl = new URL(url).href;
  let lastState = null;
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      lastState = await evaluate(cdp, `({ href: location.href, readyState: document.readyState })`);
      if (lastState.href === expectedUrl && lastState.readyState === 'complete') {
        await delay(100);
        return;
      }
    } catch (error) {
      lastState = { error: String(error) };
    }
    await delay(100);
  }

  throw new Error(`Timed out waiting for document readiness at ${url}: ${JSON.stringify(lastState)}`);
}

async function waitForLocation(cdp, predicate, label) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const location = await evaluate(cdp, `({ pathname: location.pathname, hash: location.hash })`);
    if (predicate(location)) return location;
    await delay(100);
  }
  throw new Error(`Timed out waiting for navigation: ${label}`);
}

async function focusUntil(cdp, predicate, maxTabs = 60) {
  for (let index = 0; index < maxTabs; index += 1) {
    await pressKey(cdp, 'Tab');
    const active = await activeElement(cdp);
    if (predicate(active)) return active;
  }
  throw new Error('Expected focus target was not reached with Tab.');
}

async function captureScreenshot(cdp, name) {
  const { contentSize } = await cdp.call('Page.getLayoutMetrics');
  const screenshot = await cdp.call('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    fromSurface: true,
    clip: {
      x: 0,
      y: 0,
      width: Math.ceil(contentSize.width),
      height: Math.ceil(contentSize.height),
      scale: 1,
    },
  });
  const path = join(SCREENSHOT_DIR, name);
  await writeFile(path, Buffer.from(screenshot.data, 'base64'));
  return path;
}

async function runAudit(cdp, baseUrl) {
  const result = {
    desktop: {},
    mobile: {},
    primaryPath: [],
    routeMatrix: {},
    screenshots: {},
  };

  await setViewport(cdp, 1440, 900);
  await navigate(cdp, `${baseUrl}/`);
  result.desktop.metrics = await evaluate(cdp, `({
    innerWidth,
    innerHeight,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    mainCount: document.querySelectorAll('main').length,
    nestedMain: document.querySelectorAll('main main').length,
  })`);
  assert(result.desktop.metrics.innerWidth === 1440, 'Desktop viewport is not exactly 1440 CSS pixels wide.');
  assert(result.desktop.metrics.innerHeight === 900, 'Desktop viewport is not exactly 900 CSS pixels high.');
  assert(!result.desktop.metrics.overflow, 'Desktop homepage has horizontal overflow.');
  assert(result.desktop.metrics.mainCount === 1 && result.desktop.metrics.nestedMain === 0, 'Desktop landmarks are invalid.');

  await pressKey(cdp, 'Tab');
  result.desktop.skipLink = await activeElement(cdp);
  assert(result.desktop.skipLink.text === '跳到主要內容', 'First desktop focus target is not the skip link.');
  assert(result.desktop.skipLink.visible, 'Skip link is not visible when focused.');
  await pressKey(cdp, 'Enter');
  result.desktop.skipTarget = await activeElement(cdp);
  assert(result.desktop.skipTarget.id === 'main-content', 'Skip link did not move focus to main-content.');

  await navigate(cdp, `${baseUrl}/`);
  result.desktop.focusOrder = [];
  for (let index = 0; index < 6; index += 1) {
    await pressKey(cdp, 'Tab');
    result.desktop.focusOrder.push(await activeElement(cdp));
  }
  const desktopLabels = result.desktop.focusOrder.map((item) => item.label || item.text);
  assert(desktopLabels[0] === '跳到主要內容', 'Desktop focus order does not start with the skip link.');
  assert(desktopLabels[1] === '文科橘貓首頁', 'Brand link is not second in desktop focus order.');
  assert(desktopLabels.slice(2, 5).join('|') === '服務|關於|申請合作', 'Desktop navigation focus order is incorrect.');
  assert(desktopLabels[5] === '看兩種合作怎麼進行', 'Homepage primary CTA does not follow navigation.');
  assert(result.desktop.focusOrder.every((item) => item.visible), 'A desktop focus target is not visible.');
  result.desktop.themeControlCount = await evaluate(cdp, `document.querySelectorAll('#theme-toggle').length`);
  assert(result.desktop.themeControlCount === 0, 'Retired theme control is still rendered.');

  const viewports = [
    { name: 'desktop-1440x900', width: 1440, height: 900, mobile: false },
    { name: 'tablet-1024x768', width: 1024, height: 768, mobile: false },
    { name: 'mobile-390x844', width: 390, height: 844, mobile: true },
    { name: 'mobile-320x800', width: 320, height: 800, mobile: true },
  ];
  const routes = ['/', '/services', '/about', '/apply', '/privacy'];

  for (const viewport of viewports) {
    result.routeMatrix[viewport.name] = [];
    result.screenshots[viewport.name] = {};
    await setViewport(cdp, viewport.width, viewport.height, viewport.mobile);
    for (const route of routes) {
      await navigate(cdp, `${baseUrl}${route}`);
      const routeResult = await evaluate(cdp, `({
        path: location.pathname,
        h1: document.querySelector('h1')?.textContent?.trim() || null,
        h1Count: document.querySelectorAll('h1').length,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        mainCount: document.querySelectorAll('main').length,
        nestedMain: document.querySelectorAll('main main').length,
        footerCount: document.querySelectorAll('footer.site-footer').length,
      })`);
      assert(!routeResult.overflow, `${viewport.name} ${route} has horizontal overflow.`);
      assert(routeResult.mainCount === 1 && routeResult.nestedMain === 0, `${viewport.name} ${route} has invalid main landmarks.`);
      assert(routeResult.h1 && routeResult.h1Count === 1, `${viewport.name} ${route} does not have exactly one h1.`);
      assert(routeResult.footerCount === 1, `${viewport.name} ${route} does not have exactly one site footer.`);
      result.routeMatrix[viewport.name].push(routeResult);
      const routeName = route === '/' ? 'home' : route.slice(1);
      result.screenshots[viewport.name][routeName] = await captureScreenshot(
        cdp,
        `${viewport.name}-${routeName}.png`,
      );
    }
  }

  result.internalLinks = [];
  const internalDestinations = new Map();
  await setViewport(cdp, 1440, 900);
  for (const route of routes) {
    await navigate(cdp, `${baseUrl}${route}`);
    const hrefs = await evaluate(cdp, `[...document.querySelectorAll('a[href]')].map((link) => link.href)`);
    for (const href of hrefs) {
      const destination = new URL(href);
      if (destination.origin !== baseUrl) continue;
      internalDestinations.set(`${destination.pathname}${destination.hash}`, destination);
    }
  }
  for (const destination of internalDestinations.values()) {
    const response = await fetch(`${baseUrl}${destination.pathname}`);
    const body = await response.text();
    const targetId = destination.hash ? decodeURIComponent(destination.hash.slice(1)) : null;
    const targetExists = !targetId || body.includes(`id="${targetId}"`);
    const record = {
      href: `${destination.pathname}${destination.hash}`,
      status: response.status,
      targetExists,
    };
    result.internalLinks.push(record);
    assert(response.status === 200, `Internal link ${record.href} returned ${record.status}.`);
    assert(targetExists, `Internal fragment ${record.href} does not resolve to an element id.`);
  }
  const redirects = await readFile(join(DIST_ROOT, '_redirects'), 'utf8');
  result.contactRedirect = redirects
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.startsWith('/contact')) || null;
  assert(
    /^\/contact\s+\/apply\s+301$/.test(result.contactRedirect || ''),
    'The deployed redirect contract does not permanently route /contact to /apply.',
  );

  await setViewport(cdp, 1440, 900);
  await navigate(cdp, `${baseUrl}/`);
  result.homepageContract = await evaluate(cdp, `(() => {
    const journey = [...document.querySelectorAll('[data-journey]')].map((node) => node.dataset.journey);
    const evidence = [...document.querySelectorAll('.evidence-item')].map((node) => ({
      heading: node.querySelector('h3')?.textContent?.trim() || '',
      labels: [...node.querySelectorAll('dt')].map((item) => item.textContent?.trim() || ''),
      hasDisclosure: Boolean(node.querySelector('.evidence-disclosure')?.textContent?.trim()),
    }));
    const links = [...document.querySelectorAll('header a, footer a')].map((link) => link.getAttribute('href'));
    return {
      journey,
      evidence,
      hasThemeStorage: document.documentElement.outerHTML.includes('localStorage'),
      emptyContentLinks: links.filter((href) => ['/blog', '/projects', '/work', '/insights'].includes(href)),
      footerHeadings: [...document.querySelectorAll('.footer-heading')].map((node) => node.textContent?.trim()),
    };
  })()`);
  assert(
    result.homepageContract.journey.join('|') === 'recognition|evidence|services|method-founder|next-step',
    `Homepage journey order is incorrect: ${result.homepageContract.journey.join('|')}`,
  );
  assert(result.homepageContract.evidence.length === 3, 'Homepage does not render exactly three evidence slices.');
  assert(
    result.homepageContract.evidence.every(({ labels, hasDisclosure }) =>
      labels.join('|') === '一開始|實際做法|留下什麼' && hasDisclosure),
    'An evidence slice is missing problem/action/output/disclosure content.',
  );
  assert(!result.homepageContract.hasThemeStorage, 'Rendered homepage still includes theme localStorage behavior.');
  assert(result.homepageContract.emptyContentLinks.length === 0, 'Navigation exposes an empty content destination.');
  assert(
    result.homepageContract.footerHeadings.join('|') === '服務|認識|聯絡|法務',
    'Footer groups do not match the empty-content information architecture.',
  );

  await navigate(cdp, `${baseUrl}/services`);
  result.serviceContract = await evaluate(cdp, `(() => {
    const details = ['decision', 'workflow'].map((id) => {
      const section = document.getElementById(id);
      const text = section?.textContent || '';
      return {
        id,
        hasRecognition: text.includes('你可能卡在'),
        hasOutcome: text.includes('合作後要得到'),
        hasInputs: text.includes('你要帶來什麼'),
        hasParticipants: text.includes('誰需要參與'),
        hasDeliverables: text.includes('會留下什麼'),
        hasCompletion: text.includes('完成條件'),
        hasBoundary: text.includes('範圍邊界'),
      };
    });
    return { details };
  })()`);
  assert(
    result.serviceContract.details.every((item) =>
      item.hasRecognition && item.hasOutcome && item.hasInputs && item.hasParticipants &&
      item.hasDeliverables && item.hasCompletion && item.hasBoundary),
    'A service is missing a required comparison field.',
  );

  await navigate(cdp, `${baseUrl}/`);
  const serviceCta = await focusUntil(cdp, (item) => item.text === '看兩種合作怎麼進行');
  result.primaryPath.push({ from: '/', target: serviceCta.text, href: serviceCta.href });
  await pressKey(cdp, 'Enter');
  await waitForLocation(cdp, ({ pathname }) => pathname === '/services', 'service exploration CTA');
  const applyCta = await focusUntil(cdp, (item) => item.text === '檢查是否適合申請');
  result.primaryPath.push({ from: '/services', target: applyCta.text, href: applyCta.href });
  await pressKey(cdp, 'Enter');
  await waitForLocation(cdp, ({ pathname }) => pathname === '/apply', 'Apply CTA');
  result.primaryPath.push({ arrived: '/apply' });
  result.application = await evaluate(cdp, `(() => {
    const formLink = document.querySelector('a.application-button');
    const bodyText = document.body.textContent || '';
    return {
      status: document.querySelector('.application-status')?.textContent?.trim() || null,
      href: formLink?.href || null,
      target: formLink?.target || null,
      rel: formLink?.rel || null,
      label: formLink?.textContent?.trim().replace(/\s+/g, ' ') || null,
      hasDecision: bodyText.includes('商業決策校準'),
      hasWorkflow: bodyText.includes('AI 工作流建置與移交'),
      hasAssist: bodyText.includes('請協助判斷'),
      hasOldFlagship: bodyText.includes('從方向到工作系統'),
      hasOldDecision: bodyText.includes('一人公司決策校準'),
    };
  })()`);
  assert(result.application.status === '目前開放申請', 'Apply page does not expose the open state.');
  assert(result.application.href === EXPECTED_FORM_URL, 'Apply page does not link to the verified Google Form.');
  assert(result.application.target === '_blank', 'Google Form link must open in a new tab.');
  assert(result.application.rel.split(/\s+/).includes('noopener'), 'Google Form link is missing noopener.');
  assert(result.application.rel.split(/\s+/).includes('noreferrer'), 'Google Form link is missing noreferrer.');
  assert(
    result.application.hasDecision && result.application.hasWorkflow && result.application.hasAssist,
    'Apply page does not expose all three current application choices.',
  );
  assert(!result.application.hasOldFlagship && !result.application.hasOldDecision, 'Apply page still exposes an old offer.');
  assert(result.application.label.includes('前往 Google Form'), 'External application CTA is not explicit.');

  await cdp.call('Emulation.setEmulatedMedia', {
    media: 'screen',
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  });
  await navigate(cdp, `${baseUrl}/`);
  result.reducedMotion = await evaluate(cdp, `(() => {
    const button = document.querySelector('.btn');
    return {
      matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
      transitionDuration: button ? getComputedStyle(button).transitionDuration : null,
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    };
  })()`);
  assert(result.reducedMotion.matches, 'Reduced-motion emulation did not activate.');
  assert(result.reducedMotion.scrollBehavior === 'auto', 'Reduced motion does not disable smooth scrolling.');
  assert(
    Number.parseFloat(result.reducedMotion.transitionDuration) < 0.001,
    `Reduced motion leaves a long transition: ${result.reducedMotion.transitionDuration}`,
  );
  await cdp.call('Emulation.setEmulatedMedia', { media: 'screen', features: [] });

  await setViewport(cdp, 390, 844, true);
  await navigate(cdp, `${baseUrl}/`);
  result.mobile.metrics = await evaluate(cdp, `({
    innerWidth,
    innerHeight,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  })`);
  assert(result.mobile.metrics.innerWidth === 390, 'Mobile viewport is not exactly 390 CSS pixels wide.');
  assert(result.mobile.metrics.innerHeight === 844, 'Mobile viewport is not exactly 844 CSS pixels high.');
  assert(!result.mobile.metrics.overflow, 'Mobile homepage has horizontal overflow.');

  result.mobile.focusOrder = [];
  for (let index = 0; index < 3; index += 1) {
    await pressKey(cdp, 'Tab');
    result.mobile.focusOrder.push(await activeElement(cdp));
  }
  const mobileLabels = result.mobile.focusOrder.map((item) => item.label || item.text);
  assert(mobileLabels[0] === '跳到主要內容', 'Mobile focus order does not start with the skip link.');
  assert(mobileLabels[1] === '文科橘貓首頁', 'Brand link is not second in mobile focus order.');
  assert(result.mobile.focusOrder[2].id === 'mobile-menu-button', 'Menu control is not third in mobile focus order.');

  await pressKey(cdp, 'Enter');
  result.mobile.menuOpen = await activeElement(cdp);
  assert(result.mobile.menuOpen.expanded === 'true', 'Mobile menu did not expose expanded state.');
  await pressKey(cdp, 'Tab');
  result.mobile.firstMenuLink = await activeElement(cdp);
  assert(result.mobile.firstMenuLink.text.startsWith('服務'), 'First mobile menu link is not reachable after opening.');
  await pressKey(cdp, 'Escape');
  result.mobile.menuClosed = await activeElement(cdp);
  assert(result.mobile.menuClosed.id === 'mobile-menu-button', 'Escape did not return focus to the mobile menu button.');
  assert(result.mobile.menuClosed.expanded === 'false', 'Escape did not close the mobile menu.');

  const runtimeErrors = cdp.events.filter(({ method, params }) =>
    method === 'Runtime.exceptionThrown' ||
    (method === 'Log.entryAdded' && ['error', 'warning'].includes(params?.entry?.level)),
  );
  assert(runtimeErrors.length === 0, `Browser console/runtime errors: ${JSON.stringify(runtimeErrors)}`);
  result.runtimeErrorCount = runtimeErrors.length;

  return result;
}

let server;
let edge;
let cdp;
let profileDir;

try {
  await stat(join(DIST_ROOT, 'index.html'));
  await mkdir(SCREENSHOT_DIR, { recursive: true });
  server = await startStaticServer();
  const address = server.address();
  const sitePort = typeof address === 'object' && address ? address.port : null;
  assert(sitePort, 'Static server did not expose a port.');
  const baseUrl = `http://127.0.0.1:${sitePort}`;

  profileDir = await mkdtemp(join(tmpdir(), 'joeycatai-edge-'));
  const edgePath = await firstExisting(EDGE_PATHS);
  edge = spawn(edgePath, [
    '--headless=new',
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${profileDir}`,
    '--no-first-run',
    '--disable-default-apps',
    '--disable-extensions',
    'about:blank',
  ], {
    stdio: 'ignore',
    windowsHide: true,
  });

  const pages = await waitForJson(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
  const page = pages.find(({ type }) => type === 'page');
  assert(page?.webSocketDebuggerUrl, 'Edge did not expose a debuggable page.');
  cdp = await connectCdp(page.webSocketDebuggerUrl);
  await cdp.call('Page.enable');
  await cdp.call('Runtime.enable');
  await cdp.call('Log.enable');

  const result = await runAudit(cdp, baseUrl);
  console.log(JSON.stringify({ ok: true, ...result }, null, 2));
} catch (error) {
  console.error(JSON.stringify({ ok: false, error: error.stack || String(error) }, null, 2));
  process.exitCode = 1;
} finally {
  cdp?.close();
  if (edge && edge.exitCode === null) {
    edge.kill();
    await Promise.race([once(edge, 'exit'), delay(3000)]);
  }
  if (server) await new Promise((resolveClose) => server.close(resolveClose));
  if (profileDir) {
    try {
      await rm(profileDir, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 });
    } catch (error) {
      console.error(`Temporary Edge profile could not be removed: ${error.message}`);
    }
  }
}

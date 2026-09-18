const CANONICAL_HOST = 'www.joeycatai.com';
const LEGACY_ROUTES = new Map([['/contact', '/apply']]);

const SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://cloudflareinsights.com https://*.cloudflareinsights.com",
    "base-uri 'self'",
    "form-action 'self' https://forms.gle https://docs.google.com",
    "frame-ancestors 'none'",
    "object-src 'none'",
    'upgrade-insecure-requests',
  ].join('; '),
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
};

function withQuery(pathname: string, search: string): string {
  return `${pathname}${search}`;
}

function redirectResponse(url: URL, location: string, status = 308): Response {
  return new Response(null, {
    status,
    headers: { Location: new URL(location, url).toString() },
  });
}

function isProductionHost(hostname: string): boolean {
  return hostname === CANONICAL_HOST || hostname === 'joeycatai.com';
}

function addResponseHeaders(response: Response, requestUrl: URL): Response {
  const headers = new Headers(response.headers);
  Object.entries(SECURITY_HEADERS).forEach(([name, value]) => headers.set(name, value));

  if (requestUrl.hostname === CANONICAL_HOST) {
    headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  }

  if (requestUrl.hostname.endsWith('.workers.dev') || response.status >= 400) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  if (requestUrl.pathname.startsWith('/_astro/')) {
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (requestUrl.pathname.endsWith('.html') || response.headers.get('Content-Type')?.includes('text/html')) {
    headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (isProductionHost(url.hostname) && (url.protocol !== 'https:' || url.hostname !== CANONICAL_HOST)) {
      return redirectResponse(url, `https://${CANONICAL_HOST}${withQuery(url.pathname, url.search)}`);
    }

    const normalizedPath = url.pathname.replace(/\/$/, '') || '/';
    const legacyPath = LEGACY_ROUTES.get(normalizedPath);
    if (legacyPath) {
      return redirectResponse(url, withQuery(legacyPath, url.search));
    }

    // Use the asset binding's dedicated origin so local Wrangler and the
    // production asset service cannot re-enter the Worker route.
    const assetRequest = new Request(`https://assets.local${url.pathname}${url.search}`, request);
    const response = await env.ASSETS.fetch(assetRequest);
    return addResponseHeaders(response, url);
  },
};

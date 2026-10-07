export const COMMERCIAL_MODULE_IDS = [
  'resources',
  'cases',
  'pricing',
  'newsletter',
  'analytics',
  'booking',
  'payment',
  'membership',
  'search',
  'cms',
] as const;

export const REQUIRED_COMMERCIAL_PAGE_IDS = [
  'home',
  'services',
  'about',
  'application',
  'resources',
  'resourceDetail',
  'privacy',
  'notFound',
  'llms',
] as const;

export type CommercialModuleId = (typeof COMMERCIAL_MODULE_IDS)[number];
export type CommercialStage = 'exploratory' | 'defined';

export type DisabledCommercialModule = {
  readonly status: 'disabled';
};

export type EnabledCommercialModule = {
  readonly status: 'enabled';
  readonly owner: string;
  readonly routes: readonly string[];
  readonly evidenceRef: string;
  readonly acceptance: string;
};

export type CommercialModule = DisabledCommercialModule | EnabledCommercialModule;
export type CommercialModuleRegistry = {
  readonly [Key in CommercialModuleId]: CommercialModule;
};

export type PublicClaim = {
  readonly id: string;
  readonly text: string;
  readonly status: 'verified';
  readonly source: string;
};

export type CommercialOffer = {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly fit: string;
  readonly deliverables: readonly string[];
  readonly boundary: string;
};

export type NavigationItem = {
  readonly href: string;
  readonly label: string;
};

export type SocialLink = {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly handle: string;
};

export type SiteIdentity = {
  readonly name: string;
  readonly url: string;
  readonly description: string;
  readonly navigation: readonly NavigationItem[];
  readonly socials: readonly SocialLink[];
  readonly contact: {
    readonly email: string;
  };
  readonly [key: string]: unknown;
};

export type CommercialContentPack = {
  readonly schemaVersion: 1;
  readonly id: string;
  readonly stage: CommercialStage;
  readonly site: SiteIdentity;
  readonly pages: Readonly<Record<string, unknown>>;
  readonly offers: readonly unknown[];
  readonly faq: readonly unknown[];
  readonly claims: readonly PublicClaim[];
  readonly modules: CommercialModuleRegistry;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function requireRecord(value: unknown, label: string): Record<string, unknown> {
  if (!isRecord(value)) throw new Error(`${label} must be an object`);
  return value;
}

function requireText(value: unknown, label: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${label} must be a non-empty string`);
  }
  return value;
}

const CONTROL_CHARACTER = /[\u0000-\u001f\u007f]/;
const DANGEROUS_SCHEME = /^(?:javascript|vbscript|data|file):/i;

function requireInternalPath(value: unknown, label: string): string {
  const target = requireText(value, label);
  if (
    !target.startsWith('/') ||
    target.startsWith('//') ||
    target.includes('\\') ||
    CONTROL_CHARACTER.test(target)
  ) {
    throw new Error(`${label} must be a safe internal path`);
  }
  return target;
}

function requireHttpsUrl(value: unknown, label: string): URL {
  const target = requireText(value, label);
  let url: URL;
  try {
    url = new URL(target);
  } catch {
    throw new Error(`${label} must be a valid HTTPS URL`);
  }
  if (
    url.protocol !== 'https:' ||
    url.username !== '' ||
    url.password !== '' ||
    CONTROL_CHARACTER.test(target)
  ) {
    throw new Error(`${label} must be a credential-free HTTPS URL`);
  }
  return url;
}

function requireSafeHref(value: unknown, label: string): string {
  const target = requireText(value, label);
  if (target.startsWith('/') && !target.startsWith('//')) return requireInternalPath(target, label);
  if (target.startsWith('#') && /^#[A-Za-z][A-Za-z0-9:._-]*$/.test(target)) return target;
  try {
    requireHttpsUrl(target, label);
    return target;
  } catch {
    throw new Error(`${label} must be a safe internal path or HTTPS URL`);
  }
}

function requireEmail(value: unknown, label: string): string {
  const email = requireText(value, label);
  if (
    email.length > 254 ||
    CONTROL_CHARACTER.test(email) ||
    !/^[^\s@/?#]+@[^\s@/?#]+\.[^\s@/?#]+$/.test(email)
  ) {
    throw new Error(`${label} must be a valid email address`);
  }
  return email;
}

function requireRepositoryPath(value: unknown, label: string): string {
  const repositoryPath = requireText(value, label);
  const segments = repositoryPath.split('/');
  if (
    repositoryPath.startsWith('/') ||
    repositoryPath.includes('\\') ||
    /^[A-Za-z]:/.test(repositoryPath) ||
    DANGEROUS_SCHEME.test(repositoryPath) ||
    CONTROL_CHARACTER.test(repositoryPath) ||
    segments.some((segment) => segment === '' || segment === '.' || segment === '..')
  ) {
    throw new Error(`${label} must be a repository-relative path without traversal`);
  }
  return repositoryPath;
}

function validatePublicTargets(value: unknown, label: string, seen = new WeakSet<object>()): void {
  if (typeof value === 'string') {
    const target = value.trim();
    if (DANGEROUS_SCHEME.test(target) || target.startsWith('//')) {
      throw new Error(`${label} must not contain an unsafe URL scheme`);
    }
    if (/^https?:\/\//i.test(target)) requireHttpsUrl(target, label);
    return;
  }
  if (typeof value !== 'object' || value === null || seen.has(value)) return;
  seen.add(value);
  if (Array.isArray(value)) {
    value.forEach((item, index) => validatePublicTargets(item, `${label}[${index}]`, seen));
    return;
  }
  for (const [key, child] of Object.entries(value)) {
    const childLabel = `${label}.${key}`;
    if (/href$/i.test(key)) requireSafeHref(child, childLabel);
    else validatePublicTargets(child, childLabel, seen);
  }
}

function validateSite(siteValue: unknown): void {
  const site = requireRecord(siteValue, 'site');
  requireText(site.name, 'site.name');
  const siteUrl = requireText(site.url, 'site.url');
  const parsedUrl = requireHttpsUrl(siteUrl, 'site.url');
  if (parsedUrl.pathname !== '/' || parsedUrl.search !== '' || parsedUrl.hash !== '') {
    throw new Error('site.url must be an HTTPS origin without path, query, or fragment');
  }
  requireText(site.description, 'site.description');
  if (!Array.isArray(site.navigation) || site.navigation.length === 0) {
    throw new Error('site.navigation must contain at least one item');
  }
  site.navigation.forEach((value, index) => {
    const item = requireRecord(value, `site.navigation[${index}]`);
    requireInternalPath(item.href, `site.navigation[${index}].href`);
    requireText(item.label, `site.navigation[${index}].label`);
  });
  if (!Array.isArray(site.socials)) throw new Error('site.socials must be an array');
  site.socials.forEach((value, index) => {
    const item = requireRecord(value, `site.socials[${index}]`);
    requireText(item.id, `site.socials[${index}].id`);
    requireText(item.label, `site.socials[${index}].label`);
    requireHttpsUrl(item.href, `site.socials[${index}].href`);
    requireText(item.handle, `site.socials[${index}].handle`);
  });
  const contact = requireRecord(site.contact, 'site.contact');
  requireEmail(contact.email, 'site.contact.email');
  validatePublicTargets(site, 'site');
}

function validateModules(modulesValue: unknown): void {
  const modules = requireRecord(modulesValue, 'modules');
  const known = new Set<string>(COMMERCIAL_MODULE_IDS);

  for (const id of Object.keys(modules)) {
    if (!known.has(id)) throw new Error(`unknown module "${id}"`);
  }

  for (const id of COMMERCIAL_MODULE_IDS) {
    if (!(id in modules)) throw new Error(`missing module "${id}"`);
    const moduleValue = requireRecord(modules[id], `module "${id}"`);
    if (moduleValue.status === 'disabled') continue;
    if (moduleValue.status !== 'enabled') {
      throw new Error(`module "${id}" status must be "disabled" or "enabled"`);
    }

    requireRepositoryPath(moduleValue.owner, `module "${id}" requires field "owner"`);
    if (!Array.isArray(moduleValue.routes) || moduleValue.routes.length === 0) {
      throw new Error(`module "${id}" requires field "routes"`);
    }
    for (const route of moduleValue.routes) {
      requireInternalPath(route, `module "${id}" routes`);
      if (route.includes('?') || route.includes('#')) throw new Error(`module "${id}" routes must contain internal paths without query or fragment`);
    }
    requireRepositoryPath(moduleValue.evidenceRef, `module "${id}" requires field "evidenceRef"`);
    const acceptance = requireText(moduleValue.acceptance, `module "${id}" requires field "acceptance"`);
    if (!/^npm run [a-z0-9:_-]+$/i.test(acceptance)) {
      throw new Error(`module "${id}" requires field "acceptance" to be a single npm script`);
    }
  }
}

function validateClaims(claimsValue: unknown): void {
  if (!Array.isArray(claimsValue)) throw new Error('claims must be an array');
  for (const value of claimsValue) {
    const claim = requireRecord(value, 'claim');
    const id = requireText(claim.id, 'claim.id');
    requireText(claim.text, `claim "${id}" text`);
    if (claim.status !== 'verified') {
      throw new Error(`claim "${id}" must have verified status`);
    }
    requireText(claim.source, `claim "${id}" requires a source`);
  }
}

export function defineCommercialContentPack<const Pack extends CommercialContentPack>(pack: Pack): Pack {
  const value = requireRecord(pack, 'commercial content pack');
  if (value.schemaVersion !== 1) throw new Error('schemaVersion must be 1');
  requireText(value.id, 'id');
  if (value.stage !== 'exploratory' && value.stage !== 'defined') {
    throw new Error('stage must be "exploratory" or "defined"');
  }
  validateSite(value.site);
  const pages = requireRecord(value.pages, 'pages');
  for (const page of REQUIRED_COMMERCIAL_PAGE_IDS) {
    if (!(page in pages)) throw new Error(`pages.${page} is required`);
    requireRecord(pages[page], `pages.${page}`);
  }
  validatePublicTargets(pages, 'pages');
  if (!Array.isArray(value.offers) || value.offers.length === 0) {
    throw new Error('offers must contain at least one offer');
  }
  if (!Array.isArray(value.faq)) throw new Error('faq must be an array');
  validateClaims(value.claims);
  validateModules(value.modules);
  return pack;
}

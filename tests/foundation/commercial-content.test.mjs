import assert from 'node:assert/strict';
import test from 'node:test';

import {
  COMMERCIAL_MODULE_IDS,
  REQUIRED_COMMERCIAL_PAGE_IDS,
  defineCommercialContentPack,
} from '../../.foundation-test/commercial-content.js';

function validPack() {
  const modules = Object.fromEntries(
    COMMERCIAL_MODULE_IDS.map((id) => [id, { status: 'disabled' }]),
  );
  modules.resources = {
    status: 'enabled',
    owner: 'src/content/resources',
    routes: ['/resources'],
    evidenceRef: 'openspec/changes/rebuild-official-site-worker-funnel',
    acceptance: 'npm run test:seo',
  };

  return {
    schemaVersion: 1,
    id: 'fixture-v1',
    stage: 'exploratory',
    site: {
      name: 'Fixture',
      url: 'https://example.com',
      description: 'A valid test content pack.',
      navigation: [{ href: '/', label: 'Home' }],
      socials: [],
      contact: { email: 'hello@example.com' },
    },
    pages: {
      home: { title: 'Home' },
      services: { title: 'Services' },
      about: { title: 'About' },
      application: { title: 'Apply' },
      resources: { title: 'Resources' },
      resourceDetail: { title: 'Resource' },
      privacy: { title: 'Privacy' },
      notFound: { title: 'Not found' },
      llms: { title: 'Machine-readable index' },
    },
    offers: [{ id: 'fixture-offer' }],
    faq: [],
    claims: [
      {
        id: 'method-1',
        text: 'The method keeps an explicit source boundary.',
        status: 'verified',
        source: 'docs/architecture/commercial-foundation.md',
      },
    ],
    modules,
  };
}

test('accepts one complete exploratory content pack', () => {
  const pack = validPack();
  assert.equal(defineCommercialContentPack(pack), pack);
});

test('rejects every enabled module with an incomplete contract', () => {
  for (const field of ['owner', 'routes', 'evidenceRef', 'acceptance']) {
    const pack = validPack();
    pack.modules.resources = { ...pack.modules.resources };
    delete pack.modules.resources[field];

    assert.throws(
      () => defineCommercialContentPack(pack),
      new RegExp(`module "resources".*${field}`, 'i'),
    );
  }
});

test('rejects unknown or missing module identifiers', () => {
  const withUnknown = validPack();
  withUnknown.modules.storefront = { status: 'disabled' };
  assert.throws(() => defineCommercialContentPack(withUnknown), /unknown module "storefront"/i);

  const withMissing = validPack();
  delete withMissing.modules.pricing;
  assert.throws(() => defineCommercialContentPack(withMissing), /missing module "pricing"/i);
});

test('rejects a content pack missing or corrupting any public page contract', () => {
  for (const page of REQUIRED_COMMERCIAL_PAGE_IDS) {
    const missing = validPack();
    delete missing.pages[page];
    assert.throws(
      () => defineCommercialContentPack(missing),
      new RegExp(`pages\\.${page} is required`, 'i'),
    );

    const invalid = validPack();
    invalid.pages[page] = null;
    assert.throws(
      () => defineCommercialContentPack(invalid),
      new RegExp(`pages\\.${page} must be an object`, 'i'),
    );
  }
});

test('rejects unverified or unsourced public claims', () => {
  const unverified = validPack();
  unverified.claims[0].status = 'hypothesis';
  assert.throws(() => defineCommercialContentPack(unverified), /claim "method-1".*verified/i);

  const unsourced = validPack();
  unsourced.claims[0].source = '   ';
  assert.throws(() => defineCommercialContentPack(unsourced), /claim "method-1".*source/i);
});

test('rejects an unsafe site URL and unsupported schema state', () => {
  const unsafe = validPack();
  unsafe.site.url = 'http://example.com';
  assert.throws(() => defineCommercialContentPack(unsafe), /site\.url.*https/i);

  const unsupported = validPack();
  unsupported.stage = 'launched';
  assert.throws(() => defineCommercialContentPack(unsupported), /stage.*exploratory.*defined/i);
});

test('rejects unsafe public links, contact values, and non-origin site URLs', () => {
  const unsafeNavigation = validPack();
  unsafeNavigation.site.navigation[0].href = 'javascript:alert(1)';
  assert.throws(() => defineCommercialContentPack(unsafeNavigation), /site\.navigation\[0\]\.href.*internal path/i);

  const insecureSocial = validPack();
  insecureSocial.site.socials = [{ id: 'social', label: 'Social', href: 'http://example.com', handle: '@fixture' }];
  assert.throws(() => defineCommercialContentPack(insecureSocial), /site\.socials\[0\]\.href.*https/i);

  const injectedEmail = validPack();
  injectedEmail.site.contact.email = 'hello@example.com?bcc=other@example.com';
  assert.throws(() => defineCommercialContentPack(injectedEmail), /site\.contact\.email.*email/i);

  const nonOriginSite = validPack();
  nonOriginSite.site.url = 'https://example.com/path?query=1';
  assert.throws(() => defineCommercialContentPack(nonOriginSite), /site\.url.*origin/i);

  const unsafePageCta = validPack();
  unsafePageCta.pages.home = { href: '//evil.example' };
  assert.throws(() => defineCommercialContentPack(unsafePageCta), /pages\.home\.href.*safe internal path or HTTPS URL/i);
});

test('rejects ambiguous module paths, routes, commands, and an empty offer set', () => {
  const unsafeRoute = validPack();
  unsafeRoute.modules.resources.routes = ['//evil.example'];
  assert.throws(() => defineCommercialContentPack(unsafeRoute), /module "resources" routes.*internal path/i);

  const traversalOwner = validPack();
  traversalOwner.modules.resources.owner = '../outside';
  assert.throws(() => defineCommercialContentPack(traversalOwner), /module "resources" requires field "owner".*repository-relative/i);

  const shellCommand = validPack();
  shellCommand.modules.resources.acceptance = 'npm run test:seo && echo bypass';
  assert.throws(() => defineCommercialContentPack(shellCommand), /module "resources" requires field "acceptance".*single npm script/i);

  const noOffers = validPack();
  noOffers.offers = [];
  assert.throws(() => defineCommercialContentPack(noOffers), /offers.*at least one/i);
});

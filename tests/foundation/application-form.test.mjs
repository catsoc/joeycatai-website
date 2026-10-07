import assert from 'node:assert/strict';
import test from 'node:test';

import {
  DEFAULT_APPLICATION_FORM_URL,
  resolveApplicationFormUrl,
} from '../../.foundation-test/application-form.js';

test('accepts only HTTPS Google Forms URLs', () => {
  assert.equal(
    resolveApplicationFormUrl(' https://forms.gle/example '),
    'https://forms.gle/example',
  );
  assert.equal(
    resolveApplicationFormUrl('https://docs.google.com/forms/d/e/example/viewform'),
    'https://docs.google.com/forms/d/e/example/viewform',
  );
  assert.match(DEFAULT_APPLICATION_FORM_URL, /^https:\/\/docs\.google\.com\/forms\//);
});

test('fails closed for missing, malformed, insecure, or non-form URLs', () => {
  for (const value of [
    undefined,
    '',
    'not a URL',
    'http://forms.gle/example',
    'https://example.com/form',
    'https://docs.google.com/document/d/example',
    'https://forms.gle.evil.example/form',
  ]) {
    assert.equal(resolveApplicationFormUrl(value), null, String(value));
  }
});

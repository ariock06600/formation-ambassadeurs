import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldShowIntro } from './intro.ts';

test('shows intro on fresh visit to root landing page', () => {
  assert.equal(shouldShowIntro({ hash: '', search: '', alreadySeen: false }), true);
  assert.equal(shouldShowIntro({ hash: '#/', search: '', alreadySeen: false }), true);
});

test('skips intro when autostart=1 query param is present', () => {
  assert.equal(shouldShowIntro({ hash: '', search: '?autostart=1', alreadySeen: false }), false);
  assert.equal(shouldShowIntro({ hash: '#/', search: '?foo=bar&autostart=1', alreadySeen: false }), false);
});

test('skips intro when already seen in session or navigating directly to a minisite', () => {
  assert.equal(shouldShowIntro({ hash: '', search: '', alreadySeen: true }), false);
  assert.equal(shouldShowIntro({ hash: '#/cyber', search: '', alreadySeen: false }), false);
  assert.equal(shouldShowIntro({ hash: '#/badges', search: '', alreadySeen: false }), false);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isLauncherHidden, isLauncherRoute } from './launcherState.ts';

test('the launcher is hidden only on /demo routes', () => {
  assert.equal(isLauncherRoute('/'), true);
  assert.equal(isLauncherRoute('/privacidad'), true);
  assert.equal(isLauncherRoute('/demo'), false);
  assert.equal(isLauncherRoute('/demo/'), false);
  assert.equal(isLauncherRoute('/demo/x'), false);
  assert.equal(isLauncherRoute('/demostraciones'), true);
  assert.equal(isLauncherRoute(null), true);
});

test('the launcher stays hidden until the CTA is confirmed off screen', () => {
  assert.equal(isLauncherHidden({ isOpen: false, ctaPosition: 'unknown' }), true);
  assert.equal(isLauncherHidden({ isOpen: false, ctaPosition: 'on-screen' }), true);
  assert.equal(isLauncherHidden({ isOpen: false, ctaPosition: 'off-screen' }), false);
  assert.equal(isLauncherHidden({ isOpen: true, ctaPosition: 'off-screen' }), true);
});

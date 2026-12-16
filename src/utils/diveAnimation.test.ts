import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DIVE_DURATION_SEC,
  evaluateEspressoShotDive,
  shouldBypassIntro,
} from './diveAnimation';

test('evaluateEspressoShotDive enforces exact 0 and 1 boundary clamping', () => {
  const beforeStart = evaluateEspressoShotDive(-1.5);
  assert.equal(beforeStart.progress, 0);
  assert.equal(beforeStart.claspProgress, 0);
  assert.equal(beforeStart.lockAngleDeg, 0);
  assert.equal(beforeStart.pourProgress, 0);
  assert.equal(beforeStart.zoomFactor, 1);
  assert.equal(beforeStart.veilOpacity, 0);
  assert.equal(beforeStart.isComplete, false);

  const atZero = evaluateEspressoShotDive(0);
  assert.equal(atZero.progress, 0);
  assert.equal(atZero.lockAngleDeg, 0);

  const atEnd = evaluateEspressoShotDive(DIVE_DURATION_SEC);
  assert.equal(atEnd.progress, 1);
  assert.equal(atEnd.veilOpacity, 1);
  assert.equal(atEnd.isComplete, true);

  const pastEnd = evaluateEspressoShotDive(DIVE_DURATION_SEC + 4);
  assert.equal(pastEnd.progress, 1);
  assert.equal(pastEnd.veilOpacity, 1);
  assert.equal(pastEnd.isComplete, true);
});

test('portafilter lock opens past 90 degrees before camera plunge starts', () => {
  // Plunge begins at progress = 0.56 (~1.372s)
  const beforePlunge = evaluateEspressoShotDive(DIVE_DURATION_SEC * 0.52);
  assert.ok(beforePlunge.lockAngleDeg > 90, `Expected lockAngleDeg > 90, got ${beforePlunge.lockAngleDeg}`);
  assert.equal(beforePlunge.zoomFactor, 1);
  assert.ok(beforePlunge.pourProgress > 0.6, 'Espresso extraction should be pouring before plunge');
  assert.ok(beforePlunge.cremaBloom > 0.5, 'Golden crema should bloom before plunge');

  const midPlunge = evaluateEspressoShotDive(DIVE_DURATION_SEC * 0.85);
  assert.ok(midPlunge.zoomFactor > 2.2, 'Camera should zoom into crema vortex during plunge');
  assert.ok(midPlunge.ringExpansion > 0.7, 'Concentric golden rings should expand during plunge');
});

test('shouldBypassIntro honors ?autostart=1 and prefers-reduced-motion', () => {
  assert.equal(shouldBypassIntro('?autostart=1', false), true);
  assert.equal(shouldBypassIntro('?foo=bar&autostart=1', false), true);
  assert.equal(shouldBypassIntro('', true), true);
  assert.equal(shouldBypassIntro('?autostart=0', false), false);
  assert.equal(shouldBypassIntro('', false), false);
});

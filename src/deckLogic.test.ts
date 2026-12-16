import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRICING_TIERS,
  FINANCIAL_YEARS,
  HOTSPOT_COORDS,
  clampSlideIndex,
  formatSlideCounter,
  formatTierPrice,
  calculateNetProfit,
  calculateMarketSizing,
  computeCampusPath,
  cycleTransitionMode,
  computeFlipTransform,
  decodeTextAtProgress,
  formatManuscriptCue,
} from './deckLogic';

test('slide navigation clamps boundaries and formats counter cleanly', () => {
  assert.equal(clampSlideIndex(-5), 0);
  assert.equal(clampSlideIndex(0), 0);
  assert.equal(clampSlideIndex(3), 3);
  assert.equal(clampSlideIndex(99), 10);
  assert.equal(formatSlideCounter(0), '01 / 11');
  assert.equal(formatSlideCounter(3), '04 / 11');
  assert.equal(formatSlideCounter(10), '11 / 11');
});

test('currency pricing conversion at PHP 64 = USD 1 matches deck figures', () => {
  const [freemium, starter, pro, enterprise] = PRICING_TIERS;
  assert.equal(formatTierPrice(freemium, 'USD'), '$0');
  assert.equal(formatTierPrice(freemium, 'PHP'), '₱0');
  assert.equal(formatTierPrice(starter, 'USD'), '$4,800/yr');
  assert.equal(formatTierPrice(starter, 'PHP'), '₱307K/yr');
  assert.equal(formatTierPrice(pro, 'USD'), '$10,000/yr');
  assert.equal(formatTierPrice(pro, 'PHP'), '₱640K/yr');
  assert.equal(formatTierPrice(enterprise, 'USD'), '$18,000+/yr');
  assert.equal(formatTierPrice(enterprise, 'PHP'), '₱1.15M+/yr');
});

test('3-year financial projections net profit math is exact', () => {
  assert.equal(calculateNetProfit(FINANCIAL_YEARS[0]), -0.7);
  assert.equal(calculateNetProfit(FINANCIAL_YEARS[1]), 5.2);
  assert.equal(calculateNetProfit(FINANCIAL_YEARS[2]), 13.5);
});

test('TAM / SAM / SOM calculations reconcile with SOM formula', () => {
  const sizing = calculateMarketSizing();
  assert.equal(sizing.tamUsdBillions, 182.5);
  assert.equal(sizing.samUsd, 25_000_000);
  assert.equal(sizing.somSchools, 25);
  assert.equal(sizing.somUsd, 250_000);
  assert.equal(sizing.somPhp, 16_000_000);
});

test('campus avatar pathfinding uses orthogonal walkways between diagonal buildings', () => {
  const path = computeCampusPath(HOTSPOT_COORDS.replica, 'multiplayer');
  assert.equal(path.length, 3);
  assert.deepEqual(path[0], { x: 185, y: 200 });
  assert.deepEqual(path[1], { x: 465, y: 200 });
  assert.deepEqual(path[2], HOTSPOT_COORDS.multiplayer);

  const sameRowPath = computeCampusPath(HOTSPOT_COORDS.replica, 'quests');
  assert.equal(sameRowPath.length, 1);
  assert.deepEqual(sameRowPath[0], HOTSPOT_COORDS.quests);
});

test('transition mode cycles cleanly through morph, wipe, parallax, shutter, and portal', () => {
  assert.equal(cycleTransitionMode('morph'), 'wipe');
  assert.equal(cycleTransitionMode('wipe'), 'parallax');
  assert.equal(cycleTransitionMode('parallax'), 'shutter');
  assert.equal(cycleTransitionMode('shutter'), 'portal');
  assert.equal(cycleTransitionMode('portal'), 'morph');
});

test('FLIP morph transform math computes exact origin translation and scale ratios', () => {
  const delta = computeFlipTransform(
    { left: 100, top: 80, width: 400, height: 200 },
    { left: 300, top: 180, width: 800, height: 400 }
  );
  assert.deepEqual(delta, { dx: -200, dy: -100, sx: 0.5, sy: 0.5 });
});

test('kinetic text decoder locks progressively and resolves cleanly at 1.0', () => {
  assert.equal(decodeTextAtProgress('WANDERCAMPUS', 1), 'WANDERCAMPUS');
  const mid = decodeTextAtProgress('WANDERCAMPUS', 0.5);
  assert.equal(mid.length, 12);
  assert.equal(mid.startsWith('WANDER'), true);
});

test('manuscript cue formatter normalizes interactive talking point headers', () => {
  const cue = formatManuscriptCue('  shield 01 // webgl  ', '  Runs under 2MB on rural 3G/4G networks.  ');
  assert.deepEqual(cue, {
    label: 'SHIELD 01 // WEBGL',
    text: 'Runs under 2MB on rural 3G/4G networks.',
  });
});



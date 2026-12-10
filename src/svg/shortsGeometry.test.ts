import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getShortsPaths,
  getShortsViewHeight,
  PANTS_VIEWBOX_HEIGHT,
  SHORTS_VIEWBOX_HEIGHT,
} from './shortsGeometry';

test('getShortsPaths generates distinct silhouettes per cut and side', () => {
  const basketFront = getShortsPaths('basket', 'front');
  const runningFront = getShortsPaths('running', 'front');
  const cyclingBack = getShortsPaths('cycling', 'back');

  assert.notEqual(basketFront.fullClipPath, runningFront.fullClipPath);
  assert.notEqual(basketFront.drawstringPath, '');
  assert.equal(cyclingBack.drawstringPath, '');
  assert.notEqual(cyclingBack.chamoisSeamPath, '');
  assert.notEqual(cyclingBack.backYokePath, '');
});

test('getShortsPaths supports expanded shorts cuts', () => {
  const proSplit = getShortsPaths('pro-split', 'front');
  const tight = getShortsPaths('compression-tight', 'front');
  const streetCourt = getShortsPaths('street-court', 'front');

  assert.notEqual(proSplit.fullClipPath, tight.fullClipPath);
  assert.notEqual(streetCourt.fullClipPath, tight.fullClipPath);
  assert.equal(tight.drawstringPath, '');
  assert.notEqual(streetCourt.drawstringPath, '');
});

test('getShortsPaths supports skort, 2-in-1 double-layer shorts, and long training pants', () => {
  const skortFront = getShortsPaths('skort', 'front');
  assert.equal(skortFront.viewHeight, SHORTS_VIEWBOX_HEIGHT);
  assert.ok(skortFront.innerShortsPath && skortFront.innerShortsPath.length > 0);
  assert.ok(skortFront.detailSeamPaths.length >= 2);
  assert.equal(skortFront.centerSeamPath, '');

  const doubleFront = getShortsPaths('double-layer', 'front');
  assert.equal(doubleFront.viewHeight, SHORTS_VIEWBOX_HEIGHT);
  assert.ok(doubleFront.innerShortsPath && doubleFront.innerShortsPath.length > 0);
  assert.notEqual(doubleFront.centerSeamPath, '');

  const pantsFront = getShortsPaths('training-pants', 'front');
  const pantsBack = getShortsPaths('training-pants', 'back');
  assert.equal(getShortsViewHeight('training-pants'), PANTS_VIEWBOX_HEIGHT);
  assert.equal(pantsFront.viewHeight, PANTS_VIEWBOX_HEIGHT);
  assert.equal(pantsFront.innerShortsPath, undefined);
  assert.ok(pantsFront.detailSeamPaths.length >= 4);
  assert.ok(pantsBack.detailSeamPaths.length >= 3);
});


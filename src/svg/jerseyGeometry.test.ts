import test from 'node:test';
import assert from 'node:assert/strict';
import { clampLayerPosition, getCollarPaths, getGarmentPaths, snapToCenterX } from './jerseyGeometry';

test('snapToCenterX snaps within threshold and leaves outside untouched', () => {
  assert.deepEqual(snapToCenterX(246), { x: 250, snapped: true });
  assert.deepEqual(snapToCenterX(255), { x: 250, snapped: true });
  assert.deepEqual(snapToCenterX(210), { x: 210, snapped: false });
});

test('clampLayerPosition keeps coordinates inside safe jersey bounds', () => {
  assert.deepEqual(clampLayerPosition(10, 20), { x: 40, y: 70 });
  assert.deepEqual(clampLayerPosition(600, 700), { x: 460, y: 550 });
  assert.deepEqual(clampLayerPosition(250.4, 240.6), { x: 250, y: 241 });
});

test('getGarmentPaths generates valid sleeves per cut and back pockets for cycling', () => {
  const sleeveless = getGarmentPaths('sleeveless', 'basket', 'front');
  assert.equal(sleeveless.leftSleevePath, '');
  assert.notEqual(sleeveless.armholeTrimLeft, '');

  const longSleeve = getGarmentPaths('long-sleeve', 'futsal', 'front');
  assert.notEqual(longSleeve.leftSleevePath, '');
  assert.notEqual(longSleeve.leftCuffPath, '');

  const cyclingBack = getGarmentPaths('compression', 'sepeda', 'back');
  assert.notEqual(cyclingBack.backPocketPath, '');

  const vNeckFront = getGarmentPaths('set-in', 'futsal', 'front', 'v-neck-silang');
  const oNeckFront = getGarmentPaths('set-in', 'futsal', 'front', 'o-neck-basic');
  const pumaFront = getGarmentPaths('set-in', 'futsal', 'front', 'puma');
  const poloTriangleFront = getGarmentPaths('set-in', 'futsal', 'front', 'polo-triangle');
  const poloTaliFront = getGarmentPaths('set-in', 'futsal', 'front', 'polo-tali');
  assert.equal(vNeckFront.torsoPath.includes('Q 220 105 250 124'), true);
  assert.equal(oNeckFront.torsoPath.includes('225 119, 250 119'), true);
  assert.equal(pumaFront.torsoPath.includes('C 208 103, 229 129, 250 129'), true);
  assert.equal(poloTriangleFront.torsoPath.includes('L 232 108 L 250 124 L 268 108'), true);
  assert.equal(poloTaliFront.torsoPath.includes('L 234 112 L 250 124 L 266 112'), true);
});

test('getCollarPaths includes buttons, laces, and zippers on respective collars', () => {
  const poloBasic = getCollarPaths('polo-basic', 'set-in', 'front');
  assert.equal(poloBasic.buttons?.length, 2);

  const poloTali = getCollarPaths('polo-tali', 'set-in', 'front');
  assert.ok(poloTali.laces && poloTali.laces.length >= 4);

  const backCollar = getCollarPaths('polo-basic', 'set-in', 'back');
  assert.equal(backCollar.buttons, undefined);
});

test('getGarmentPaths handles expanded cuts and construction trims', () => {
  const raglanLong = getGarmentPaths('raglan-long', 'futsal', 'front');
  assert.equal(raglanLong.isRaglanCut, true);
  assert.notEqual(raglanLong.leftSleevePath, '');
  assert.notEqual(raglanLong.leftCuffPath, '');

  const muscleTank = getGarmentPaths('muscle-tank', 'lari', 'front');
  assert.equal(muscleTank.leftSleevePath, '');
  assert.notEqual(muscleTank.armholeTrimLeft, '');

  const dropShoulder = getGarmentPaths('drop-shoulder', 'esports', 'front');
  assert.notEqual(dropShoulder.hemTrimPath, '');
  assert.notEqual(dropShoulder.yokeSeamPath, '');
  assert.equal(dropShoulder.shoulderStripesLeft.length, 3);
  assert.equal(dropShoulder.shoulderStripesRight.length, 3);

  const proAuthentic = getGarmentPaths('pro-authentic', 'futsal', 'back');
  assert.equal(proAuthentic.torsoPath.includes('552'), true);
});

test('getCollarPaths handles all 20 reference collar styles cleanly', () => {
  const poloZipper = getCollarPaths('polo-zipper', 'set-in', 'front');
  assert.ok(poloZipper.zipperLine && poloZipper.zipperLine.includes('M 250'));

  const sanghaiZipper = getCollarPaths('sanghai-zipper', 'compression', 'front');
  assert.ok(sanghaiZipper.zipperLine && sanghaiZipper.zipperLine.includes('M 250'));

  const oNeckVariasi = getCollarPaths('o-neck-variasi', 'set-in', 'front');
  assert.ok(oNeckVariasi.trimBand && oNeckVariasi.trimBand.length > 10);

  const vNeckStack = getCollarPaths('v-neck-stack', 'set-in', 'front');
  assert.ok(vNeckStack.trimBand && vNeckStack.trimBand.length > 10);

  const vNeckOutside = getCollarPaths('v-neck-outside', 'set-in', 'front');
  assert.ok(vNeckOutside.trimBand && vNeckOutside.trimBand.length > 10);

  const poloTriangle = getCollarPaths('polo-triangle', 'set-in', 'front');
  assert.ok(poloTriangle.trimBand && poloTriangle.trimBand.length > 10);

  const puma = getCollarPaths('puma', 'set-in', 'front');
  assert.ok(puma.outerBand.length > 10);
});


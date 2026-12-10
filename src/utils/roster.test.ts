import assert from 'node:assert/strict';
import test from 'node:test';
import type { TypographyConfig } from '../types/kit';
import {
  addRosterPlayer,
  applyRosterPlayerToTypography,
  createRosterPlayer,
  removeRosterPlayer,
  updateRosterPlayer,
} from './roster.ts';

const baseTypography: TypographyConfig = {
  playerName: 'PRATAMA',
  backNumber: '10',
  frontNumber: '10',
  shortsNumber: '10',
  showPlayerName: true,
  showBackNumber: true,
  showFrontNumber: false,
  fontId: 'barlow',
  fillColor: '#FFFFFF',
  strokeColor: '#000000',
  strokeWidth: 2,
  archedName: true,
  uppercaseName: true,
  backNameY: 168,
  backNameScale: 1,
  backNumberY: 318,
  backNumberScale: 1,
  frontNumberX: 250,
  frontNumberY: 356,
  frontNumberScale: 0.9,
};

test('create, add, update, and remove roster players cleanly', () => {
  const first = createRosterPlayer({ name: 'BUDI', backNumber: '7', size: 'M' });
  assert.equal(first.name, 'BUDI');
  assert.equal(first.backNumber, '7');
  assert.equal(first.frontNumber, '7');
  assert.equal(first.shortsNumber, '7');
  assert.equal(first.size, 'M');

  const list1 = addRosterPlayer([first], { name: 'RIZKY', backNumber: '9', size: 'XL' });
  assert.equal(list1.length, 2);

  const list2 = updateRosterPlayer(list1, first.id, { name: 'SANTOSO', backNumber: '11' });
  assert.equal(list2[0].name, 'SANTOSO');
  assert.equal(list2[0].backNumber, '11');

  const list3 = removeRosterPlayer(list2, first.id);
  assert.equal(list3.length, 1);
  assert.equal(list3[0].name, 'RIZKY');
});

test('applyRosterPlayerToTypography updates back name and numbers onto jersey state', () => {
  const player = createRosterPlayer({
    name: 'Maulana',
    backNumber: '99',
    frontNumber: '99',
    shortsNumber: '99',
    size: 'L',
  });
  const next = applyRosterPlayerToTypography(
    { ...baseTypography, showPlayerName: false, showBackNumber: false },
    player
  );
  assert.equal(next.playerName, 'Maulana');
  assert.equal(next.backNumber, '99');
  assert.equal(next.frontNumber, '99');
  assert.equal(next.shortsNumber, '99');
  assert.equal(next.showPlayerName, true);
  assert.equal(next.showBackNumber, true);
});

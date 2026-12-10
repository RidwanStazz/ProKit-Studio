import test from 'node:test';
import assert from 'node:assert/strict';
import { formatRgbString, getContrastTextColor, hexToRgb, isValidHex, normalizeHex } from './color';

test('normalizeHex expands 3-char hex and uppercases', () => {
  assert.equal(normalizeHex('#f0a'), '#FF00AA');
  assert.equal(normalizeHex('1d4ed8'), '#1D4ED8');
  assert.equal(normalizeHex('xyz', '#111827'), '#111827');
});

test('isValidHex validates 3-digit and 6-digit hex strings', () => {
  assert.equal(isValidHex('#FFF'), true);
  assert.equal(isValidHex('06B6D4'), true);
  assert.equal(isValidHex('#GGGGGG'), false);
  assert.equal(isValidHex('#12345'), false);
});

test('hexToRgb and formatRgbString convert accurately', () => {
  assert.deepEqual(hexToRgb('#DC2626'), { r: 220, g: 38, b: 38 });
  assert.equal(formatRgbString('#0F172A'), 'RGB(15, 23, 42)');
});

test('getContrastTextColor picks legible foreground', () => {
  assert.equal(getContrastTextColor('#F8FAFC'), '#0F172A');
  assert.equal(getContrastTextColor('#111827'), '#FFFFFF');
});

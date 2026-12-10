import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BLEND_MODE_OPTIONS,
  COLLAR_OPTIONS,
  CUT_OPTIONS,
  FONT_OPTIONS,
  KIT_PRESETS,
  LOGO_SLOT_LABELS,
  PATTERN_OPTIONS,
  PATTERN_TARGET_OPTIONS,
  PLACEMENT_PRESETS,
  PRINT_METHODS,
  SHORTS_CUT_OPTIONS,
  SPORT_OPTIONS,
} from '../data/presets';
import {
  EN_BLEND_LABELS,
  EN_COLLAR_LABELS,
  EN_CUT_TEXT,
  EN_FONT_TEXT,
  EN_LOGO_SLOT_LABELS,
  EN_PATTERN_LABELS,
  EN_PLACEMENT_LABELS,
  EN_PRESET_LABELS,
  EN_PRINT_METHODS,
  EN_SHORTS_CUT_TEXT,
  EN_SPORT_TEXT,
  EN_TARGET_LABELS,
  normalizeLanguage,
  UI_STRINGS,
} from './translations';

test('normalizeLanguage defaults unknown inputs to id and preserves en', () => {
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('id'), 'id');
  assert.equal(normalizeLanguage(null), 'id');
  assert.equal(normalizeLanguage(undefined), 'id');
  assert.equal(normalizeLanguage('fr'), 'id');
});

test('UI_STRINGS id and en dictionaries have identical key coverage', () => {
  const idKeys = Object.keys(UI_STRINGS.id).sort();
  const enKeys = Object.keys(UI_STRINGS.en).sort();
  assert.deepEqual(idKeys, enKeys);
});

test('English option dictionaries cover every preset, sport, cut, collar, shorts cut, pattern, font, slot, and print method', () => {
  SPORT_OPTIONS.forEach((opt) => assert.ok(EN_SPORT_TEXT[opt.id]?.label));
  CUT_OPTIONS.forEach((opt) => assert.ok(EN_CUT_TEXT[opt.id]?.label));
  SHORTS_CUT_OPTIONS.forEach((opt) => assert.ok(EN_SHORTS_CUT_TEXT[opt.id]?.label));
  COLLAR_OPTIONS.forEach((opt) => assert.ok(EN_COLLAR_LABELS[opt.id]));
  PATTERN_OPTIONS.forEach((opt) => assert.ok(EN_PATTERN_LABELS[opt.id]));
  BLEND_MODE_OPTIONS.forEach((opt) => assert.ok(EN_BLEND_LABELS[opt.id]));
  PATTERN_TARGET_OPTIONS.forEach((opt) => assert.ok(EN_TARGET_LABELS[opt.id]));
  FONT_OPTIONS.forEach((opt) => assert.ok(EN_FONT_TEXT[opt.id]?.label));
  Object.keys(LOGO_SLOT_LABELS).forEach((slot) =>
    assert.ok(EN_LOGO_SLOT_LABELS[slot as keyof typeof LOGO_SLOT_LABELS])
  );
  PLACEMENT_PRESETS.forEach((p) => assert.ok(EN_PLACEMENT_LABELS[p.label]));
  KIT_PRESETS.forEach((p) => assert.ok(EN_PRESET_LABELS[p.id]));
  PRINT_METHODS.forEach((pm) => assert.ok(EN_PRINT_METHODS[pm]));
});

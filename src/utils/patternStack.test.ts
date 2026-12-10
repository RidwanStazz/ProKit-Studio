import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addPatternLayer,
  clampPatternOpacity,
  createCustomPatternLayer,
  createPatternLayer,
  getPatternDisplayName,
  MAX_PATTERN_LAYERS,
  movePatternLayer,
  removePatternLayer,
} from './patternStack';

test('patternStack enforces min 1 and max MAX_PATTERN_LAYERS and reorders cleanly', () => {
  const p1 = createPatternLayer('stripes', '#111111', '#222222', { id: 'p1' });
  const p2 = createPatternLayer('halftone', '#333333', '#444444', { id: 'p2' });
  const p3 = createPatternLayer('batik', '#555555', '#666666', { id: 'p3' });
  const p4 = createPatternLayer('lightning', '#777777', '#888888', { id: 'p4' });
  const p5 = createPatternLayer('wave', '#999999', '#AAAAAA', { id: 'p5' });

  let stack = [p1];
  assert.equal(removePatternLayer(stack, 'p1').length, 1);

  stack = addPatternLayer(stack, p2);
  stack = addPatternLayer(stack, p3);
  stack = addPatternLayer(stack, p4);
  stack = addPatternLayer(stack, p5);
  assert.equal(stack.length, MAX_PATTERN_LAYERS);

  stack = movePatternLayer(stack, 'p1', 'up');
  assert.equal(stack[1].id, 'p1');
  assert.equal(stack[0].id, 'p2');

  stack = removePatternLayer(stack, 'p2');
  assert.equal(stack.length, 3);
});

test('createCustomPatternLayer stores uploaded image metadata, repeat mode, and clamped opacity', () => {
  const custom = createCustomPatternLayer(
    'data:image/png;base64,iVBORw0KGgo=',
    'batik-parang',
    '#FFFFFF',
    '#38BDF8',
    { opacity: 0.35, customRepeat: 'cover' }
  );

  assert.equal(custom.type, 'custom');
  assert.equal(custom.customImageSrc, 'data:image/png;base64,iVBORw0KGgo=');
  assert.equal(custom.customImageName, 'batik-parang');
  assert.equal(custom.customRepeat, 'cover');
  assert.equal(custom.opacity, 0.35);
  assert.equal(custom.visible, true);

  assert.equal(clampPatternOpacity(0.01), 0.05);
  assert.equal(clampPatternOpacity(1.4), 1);
  assert.equal(clampPatternOpacity(0.45), 0.45);

  assert.equal(
    getPatternDisplayName(custom, [{ id: 'stripes', label: 'Garis Vertikal' }]),
    'Upload: batik-parang'
  );
  assert.equal(
    getPatternDisplayName(
      createPatternLayer('stripes', '#000', '#fff'),
      [{ id: 'stripes', label: 'Garis Vertikal' }]
    ),
    'Garis Vertikal'
  );
});

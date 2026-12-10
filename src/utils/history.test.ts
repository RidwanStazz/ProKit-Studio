import test from 'node:test';
import assert from 'node:assert/strict';
import { canRedo, canUndo, createHistory, pushHistory, redoHistory, undoHistory } from './history';

test('history tracks push, undo, and redo cleanly', () => {
  let h = createHistory({ count: 1 });
  assert.equal(canUndo(h), false);
  assert.equal(canRedo(h), false);

  h = pushHistory(h, { count: 2 });
  h = pushHistory(h, { count: 3 });
  assert.equal(h.present.count, 3);
  assert.equal(canUndo(h), true);

  h = undoHistory(h);
  assert.equal(h.present.count, 2);
  assert.equal(canRedo(h), true);

  h = redoHistory(h);
  assert.equal(h.present.count, 3);
  assert.equal(canRedo(h), false);

  // Pushing after undo clears redo future
  h = undoHistory(h);
  h = pushHistory(h, { count: 99 });
  assert.equal(canRedo(h), false);
  assert.equal(h.present.count, 99);
});

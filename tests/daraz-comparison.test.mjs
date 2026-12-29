import { test } from 'node:test';
import assert from 'node:assert/strict';
import { channelExample, compareChannels } from '../webstore/src/scripts/daraz-comparison.ts';

const compare = changes => compareChannels({ ...channelExample, ...changes });

test('the 20-order example includes the subscription only once', () => {
  const result = compare({});
  assert.equal(result.daraz, 'Rs. 10,000');
  assert.equal(result.store, 'Rs. 9,000');
  assert.equal(result.summary, 'Your store costs Rs. 1,000 less');
  assert.match(result.threshold, /15 kept orders cover/);
});

test('break-even uses whole orders and rounds up only when necessary', () => {
  assert.equal(compare({ orders: 14 }).summary, 'Daraz costs Rs. 200 less');
  assert.equal(compare({ orders: 15 }).summary, 'Both channels cost the same');
  assert.equal(compare({ orders: 16 }).summary, 'Your store costs Rs. 200 less');
  assert.match(compare({ fixed: 3001 }).threshold, /16 kept orders cover/);
  assert.match(compare({ fixed: 199 }).threshold, /1 kept order covers/);
});

test('zero orders leave only the extra fixed cost', () => {
  const result = compare({ orders: 0 });
  assert.equal(result.summary, 'Daraz costs Rs. 3,000 less');
  assert.equal(result.daraz, 'Rs. 0');
  assert.equal(result.store, 'Rs. 3,000');
});

test('equal or higher store costs per order cannot offset a positive fixed cost', () => {
  for (const store of [500, 501]) {
    assert.match(compare({ store }).threshold, /no saving per order/);
    assert.match(compare({ store }).summary, /^Daraz costs/);
  }
});

test('without an extra fixed cost either channel can win or tie', () => {
  assert.match(compare({ fixed: 0 }).threshold, /^Your store costs less/);
  assert.match(compare({ fixed: 0, store: 501 }).threshold, /^Daraz costs less/);
  assert.match(compare({ fixed: 0, store: 500 }).threshold, /match at every order volume/);
});

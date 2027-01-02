// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { isOldFormat, itemList, orderList, toMap, changes } from './sync.js';
import { addItem, toggleItem, setQty, removeItem, clearDone } from './list.js';
import { saveOrder } from './orders.js';

const GONE = Symbol('gone');
// What Firestore does with setDoc(..., { merge: true }): only the fields sent are touched.
function merge(stored, patch) {
  const out = { ...stored };
  for (const [key, value] of Object.entries(patch ?? {})) {
    if (value === GONE) delete out[key];
    else out[key] = value && typeof value === 'object' && !Array.isArray(value) ? merge(out[key], value) : value;
  }
  return out;
}
const names = ['Milk', 'Bread', 'Eggs', 'Tuna'];
const start = names.reduce((list, n) => addItem(list, n), []);
const id = name => start.find(i => i.name === name).id;

test('two phones changing the list apart from each other lose nothing', () => {
  let mum = toggleItem(toggleItem(start, id('Milk')), id('Bread'));
  mum = addItem(setQty(mum, id('Tuna'), 4), 'Mum item');
  let dad = addItem(toggleItem(start, id('Tuna')), 'Dad item');
  const dadOrders = saveOrder([], dad);
  dad = removeItem(clearDone(dad), id('Eggs'));
  const sent = [{ items: changes(start, dad, GONE), orders: changes([], dadOrders, GONE) }, { items: changes(start, mum, GONE) }];
  for (const order of [sent, [...sent].reverse()]) {
    const doc = order.reduce(merge, { items: toMap(start), orders: {} });
    const left = itemList(doc.items);
    // Tuna was bought and put in an order by Dad, so Mum's late quantity doesn't bring it back.
    assert.deepEqual(left.map(i => i.name).sort(), ['Bread', 'Dad item', 'Milk', 'Mum item']);
    assert.deepEqual(left.filter(i => i.done).map(i => i.name).sort(), ['Bread', 'Milk']);
    assert.equal(orderList(doc.orders)[0].items.length, 5);
  }
});

test('a check mark on one phone and a quantity on the other are both kept', () => {
  const a = changes(start, toggleItem(start, id('Tuna')), GONE);
  const b = changes(start, setQty(start, id('Tuna'), 3), GONE);
  const tuna = itemList(merge(merge(toMap(start), a), b)).find(i => i.name === 'Tuna');
  assert.deepEqual([tuna.done, tuna.qty], [true, 3]);
});

test('only what changed is sent', () => {
  assert.equal(changes(start, start, GONE), undefined);
  assert.equal(changes(start, start.map(i => ({ ...i })), GONE), undefined);
  assert.deepEqual(changes(start, toggleItem(start, id('Milk')), GONE), { [id('Milk')]: { done: true } });
  assert.deepEqual(changes(start, removeItem(start, id('Milk')), GONE), { [id('Milk')]: GONE });
});

test('an older list is carried over whole', () => {
  const order = { id: 'o', date: '2026-12-01', items: [{ name: 'Milk', qty: 1, done: true }], shufersal: { milk: { avg: 5 } } };
  const old = {
    items: [...start, { ...start[0], name: 'Same id' }, { name: 'No id', qty: 2, done: false }],
    orders: [order, { ...order, id: 'p', date: '2026-12-31' }],
  };
  assert.ok(isOldFormat(old));
  const stored = { items: toMap(old.items), orders: toMap(old.orders) };
  assert.equal(isOldFormat(stored), false);
  assert.deepEqual(itemList(stored.items).map(i => i.name).sort(), [...names, 'No id', 'Same id'].sort());
  assert.deepEqual(orderList(stored.orders), [old.orders[1], order]);
});

test('lists keep their order and empty documents are fine', () => {
  assert.deepEqual(itemList({ b: { name: 'B', at: '2' }, c: { name: 'C', at: '3' }, a: { name: 'A' } }).map(i => i.name), ['A', 'B', 'C']);
  assert.deepEqual([itemList(undefined), orderList({}), isOldFormat(undefined)], [[], [], false]);
});

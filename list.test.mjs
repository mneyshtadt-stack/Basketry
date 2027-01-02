// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { addItem, toggleItem, removeItem, setQty, clearDone, groupByCategory, suggestNames, suggestMatches, displayName, cleanCode, codeStep } from './list.js';

test('displayName shows the Hebrew in brackets when known', () => {
  assert.equal(displayName({ name: 'Potatoes', he: 'תפוחי אדמה' }), 'Potatoes [תפוחי אדמה]');
  assert.equal(displayName({ name: 'Soap' }), 'Soap');
});

test('addItem stores the Hebrew name only when given', () => {
  assert.equal(addItem([], 'Potatoes', 'Fruits', 1, 'תפוחי אדמה')[0].he, 'תפוחי אדמה');
  assert.equal('he' in addItem([], 'Soap')[0], false);
});

test('suggestMatches finds substrings, ignores case, returns nothing for empty query', () => {
  const names = ['Tomatoes', 'Potatoes', 'Milk'];
  assert.deepEqual(suggestMatches(names, 'toma'), ['Tomatoes']);
  assert.deepEqual(suggestMatches(names, 'TO'), ['Tomatoes', 'Potatoes']);
  assert.deepEqual(suggestMatches(names, '  '), []);
});

test('suggestNames dedupes case-insensitively, capitalizes, sorts', () => {
  assert.deepEqual(suggestNames(['tomatoes', 'Milk', 'milk', ' ', 'Apples']), ['Apples', 'Milk', 'Tomatoes']);
});

test('addItem trims name, defaults qty and category', () => {
  const items = addItem([], '  Milk  ');
  assert.equal(items.length, 1);
  assert.equal(items[0].name, 'Milk');
  assert.equal(items[0].qty, 1);
  assert.equal(items[0].category, 'Other');
  assert.equal(items[0].done, false);
});

test('addItem capitalizes the first letter', () => {
  assert.equal(addItem([], 'milk')[0].name, 'Milk');
  assert.equal(addItem([], 'פיצה')[0].name, 'פיצה');
});

test('addItem ignores blank names', () => {
  assert.equal(addItem([], '   ').length, 0);
});

test('addItem falls back to Other for unknown category and clamps qty', () => {
  const [item] = addItem([], 'Soap', 'Nonsense', 0);
  assert.equal(item.category, 'Other');
  assert.equal(item.qty, 1);
});

test('addItem does not mutate the input array', () => {
  const before = [];
  addItem(before, 'Eggs', 'Dairy & Eggs', 12);
  assert.equal(before.length, 0);
});

test('toggleItem flips done only on the matching item', () => {
  let items = addItem(addItem([], 'A'), 'B');
  const [a, b] = items;
  items = toggleItem(items, a.id);
  assert.equal(items[0].done, true);
  assert.equal(items[1].done, false);
  assert.equal(items[1].id, b.id);
});

test('removeItem and clearDone', () => {
  let items = addItem(addItem(addItem([], 'A'), 'B'), 'C');
  items = toggleItem(items, items[0].id);
  items = toggleItem(items, items[2].id);
  assert.deepEqual(clearDone(items).map(i => i.name), ['B']);
  assert.equal(removeItem(items, items[1].id).length, 2);
});

test('groupByCategory follows category order and skips empty groups', () => {
  let items = addItem([], 'Bread', 'Bakery');
  items = addItem(items, 'Apples', 'Fruits');
  const groups = groupByCategory(items);
  assert.deepEqual(groups.map(g => g.category), ['Fruits', 'Bakery']);
});

test('addItem records who added the item', () => {
  assert.equal(addItem([], 'Milk', 'Dairy & Eggs', 1, undefined, 'Dana')[0].by, 'Dana');
  assert.equal('by' in addItem([], 'Milk')[0], false);
});

test('adding the same product again makes one row with the quantities added', () => {
  let items = addItem([], 'Breadcrumbs', 'Pantry', 1, 'פירורי לחם', 'Michael');
  items = addItem(items, 'breadcrumbs', 'Pantry', 2, 'פירורי לחם', 'Dana');
  assert.equal(items.length, 1);
  assert.equal(items[0].qty, 3);
  assert.equal(items[0].by, 'Michael');
});

test('a bought product added again is due again', () => {
  let items = addItem([], 'Milk');
  items = toggleItem(items, items[0].id);
  items = addItem(setQty(items, items[0].id, 2), 'Milk', 'Other', 1);
  assert.equal(items[0].done, false);
  assert.equal(items[0].qty, 1); // the 2 already bought are not due again
});

test('decimal quantities are kept in both places, without rounding noise', () => {
  let items = addItem(addItem([], 'Flour', 'Pantry', '1.1'), 'Flour', 'Pantry', 2.2);
  assert.equal(items[0].qty, 3.3);
  items = setQty(items, items[0].id, '0.5');
  assert.equal(items[0].qty, 0.5);
});

test('setQty changes one row; zero becomes 1', () => {
  let items = addItem(addItem([], 'Milk'), 'Bread');
  items = setQty(items, items[1].id, '4');
  assert.deepEqual(items.map(i => i.qty), [1, 4]);
  items = setQty(items, items[1].id, '0');
  assert.equal(items[1].qty, 1);
});

test('addItem stores when a new item was added', () => {
  const before = Date.now();
  const [item] = addItem([], 'Milk', 'Dairy & Eggs', 1, '', 'Dana');
  assert.equal(item.by, 'Dana');
  assert.ok(Date.parse(item.at) >= before);
});

test('cleanCode ignores case, spaces around and slashes', () => {
  assert.equal(cleanCode('  Cohen/Home '), 'cohen-home');
});

test('codeStep never moves a list onto a code that is in use', () => {
  const list = { items: [], orders: [] };
  assert.equal(codeStep('old', 'old', list, true), 'same');
  assert.equal(codeStep('green-lemon-42', 'old', undefined, true), 'move');
  assert.equal(codeStep('green-lemon-42', 'old', list, true), 'join');
  assert.equal(codeStep('green-lemon-42', 'old', { ...list, moved: true }, true), 'retired');
  assert.equal(codeStep('old', 'old', { ...list, moved: true }, false), 'retired');
  assert.equal(codeStep('short', 'old', undefined, true), 'short');
  assert.equal(codeStep('green-lemon-42', 'old', undefined, false), 'missing');
});

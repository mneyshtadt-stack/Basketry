// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { applyProducts, findProduct, productKey, productProblem } from './products.js';
import { HE_TO_EN, bilingual, groupOf, hebrewOf } from './translate.js';
import { ICON_FOR } from './icons.js';

const PIC = 'data:image/jpeg;base64,AAAA';
const capers = { en: 'capers', he: 'צלפים', group: 'Pantry', pic: PIC };

test('a family product gets its names, group and picture, and is gone again without it', () => {
  const before = JSON.stringify([HE_TO_EN, ICON_FOR]);
  applyProducts([capers]);
  assert.deepEqual(bilingual('צלפים'), { name: 'capers', he: 'צלפים' });
  assert.equal(groupOf('Capers'), 'Pantry');
  assert.equal(ICON_FOR.capers, PIC);
  applyProducts([]);
  assert.equal(findProduct('capers'), undefined);
  assert.equal(JSON.stringify([HE_TO_EN, ICON_FOR]), before);
});

test('a changed built-in product shows the family version and keeps its other Hebrew labels', () => {
  applyProducts([{ en: 'sugar', he: 'סוכר לבן', group: 'Household', pic: PIC }]);
  assert.equal(hebrewOf('sugar'), 'סוכר לבן');
  assert.equal(bilingual('סוכר').name, 'sugar');
  assert.equal(groupOf('sugar'), 'Household');
  assert.equal(ICON_FOR.sugar, PIC);
});

test('a removed product disappears, built-in or not', () => {
  applyProducts([{ en: 'sugar', removed: true }, { en: 'capers', removed: true }]);
  assert.equal(findProduct('sugar'), undefined);
  assert.equal(bilingual('סוכר').name, 'סוכר');
  assert.equal(findProduct('brown sugar').he, 'סוכר חום');
});

test('a change or removal also reaches the plural name of the product', () => {
  applyProducts([{ en: 'banana', he: '', group: 'Fruits', pic: PIC }, { en: 'strawberry', removed: true }]);
  assert.equal(ICON_FOR.bananas, PIC);
  assert.equal(findProduct('strawberries'), undefined);
  assert.ok(ICON_FOR.potatoes);
});

test('pictures from other sites and broken records are ignored', () => {
  applyProducts([{ ...capers, pic: 'https://example.com/a.jpg' }, null, {}, { en: 5 }]);
  assert.equal(ICON_FOR.capers, undefined);
  assert.equal(groupOf('capers'), 'Pantry');
});

test('productProblem catches names in the wrong box and names already taken', () => {
  applyProducts([capers]);
  assert.equal(productProblem({ en: 'vinegar', he: 'חומץ' }), '');
  assert.equal(productProblem({ en: 'vinegar', he: '' }), '');
  assert.notEqual(productProblem({ en: '', he: 'חומץ' }), '');
  assert.notEqual(productProblem({ en: 'חומץ', he: '' }), '');
  assert.notEqual(productProblem({ en: 'vinegar', he: 'vinegar' }), '');
  assert.match(productProblem({ en: 'white sugar', he: 'סוכר' }), /sugar/);
  assert.equal(productProblem({ en: 'pickled capers', he: 'צלפים' }, 'capers'), ''); // a rename keeps its Hebrew
  assert.notEqual(productProblem({ en: 'sugar', he: 'צלפים' }, 'capers'), '');
});

test('productKey compares names without case or extra spaces', () => {
  assert.equal(productKey('  Dijon   Mustard '), 'dijon mustard');
});

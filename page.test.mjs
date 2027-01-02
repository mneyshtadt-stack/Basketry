// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const page = fs.readFileSync('grocery.html', 'utf8');

test('index.html is an identical copy of grocery.html', () => {
  assert.equal(fs.readFileSync('index.html', 'utf8'), page);
});

test('every element the script looks up by id is on the page', () => {
  const ids = new Set([...page.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
  const missing = [...page.matchAll(/getElementById\('([^']+)'\)/g)].map(m => m[1]).filter(id => !ids.has(id));
  assert.deepEqual(missing, []);
});

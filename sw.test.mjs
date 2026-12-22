// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync('sw.js', 'utf8');

// Loads sw.js with a fake cache; returns what a fetch of `url` stored after the page read the body.
async function storedAfterFetch(url, response) {
  const handlers = {};
  const stored = new Map();
  const waits = [];
  vm.runInNewContext(source, {
    URL, location: { origin: 'https://app.test' }, fetch: async () => response,
    self: { addEventListener: (type, fn) => { handlers[type] = fn; } },
    caches: { open: async () => ({ put: async (req, res) => { stored.set(req.url, await res.text()); } }), match: async () => undefined },
  });
  let reply;
  handlers.fetch({ request: { url, method: 'GET' }, respondWith: p => { reply = p; }, waitUntil: p => waits.push(p) });
  if (reply) await (await reply).text();
  await Promise.all(waits);
  return stored.get(url);
}

test('an online load refreshes the offline copy', async () => {
  assert.equal(await storedAfterFetch('https://app.test/list.js', new Response('new')), 'new');
});

test('error pages and Firebase data requests are not cached', async () => {
  assert.equal(await storedAfterFetch('https://app.test/list.js', new Response('oops', { status: 404 })), undefined);
  assert.equal(await storedAfterFetch('https://firestore.googleapis.com/x', new Response('data')), undefined);
});

test('the offline copy uses the same Firebase version as the page', () => {
  const version = fs.readFileSync('grocery.html', 'utf8').match(/firebasejs\/([\d.]+)\//)[1];
  assert.ok(source.includes(`\${FIREBASE}${version}/`));
});

// How the list and the saved orders are stored, pure logic, no DOM and no Firebase.
// The family document holds { items: { <id>: item }, orders: { <id>: order } }, so a save sends only the
// fields that changed and two phones never overwrite each other. Older documents hold arrays.

export function isOldFormat(data) {
  return Array.isArray(data?.items) || Array.isArray(data?.orders);
}

// A stored field as a list, whichever format it is in. Leftovers are skipped: a late change to an item
// that another phone deleted leaves only the changed field behind.
function toList(field, whole, before) {
  const list = Array.isArray(field) ? field : Object.entries(field ?? {}).map(([id, value]) => ({ ...value, id }));
  return list.filter(whole).sort((a, b) => (before(a, b) ? -1 : before(b, a) ? 1 : 0));
}

// Oldest first, the order in which they were added.
export function itemList(field) {
  return toList(field, i => i?.name, (a, b) => (a.at ?? '') < (b.at ?? '') || ((a.at ?? '') === (b.at ?? '') && a.id < b.id));
}

// Newest first.
export function orderList(field) {
  return toList(field, o => o?.date && Array.isArray(o.items), (a, b) => a.date > b.date || (a.date === b.date && a.id > b.id));
}

// The stored form of a list. Every entry gets an id of its own, or one would replace another.
export function toMap(list) {
  const map = {};
  (Array.isArray(list) ? list : Object.values(list ?? {})).forEach((entry, n) => {
    const id = entry.id && !Object.hasOwn(map, entry.id) ? entry.id : `old${n}`;
    map[id] = { ...entry, id };
  });
  return map;
}

// Only what changed between two lists, by id; `gone` marks what to remove. Undefined when nothing changed.
export function changes(before, after, gone) {
  const old = new Map(before.map(x => [x.id, x]));
  const patch = {};
  for (const x of after) {
    const was = old.get(x.id) ?? {};
    old.delete(x.id);
    if (was === x) continue;
    const fields = Object.entries(x).filter(([key, value]) => JSON.stringify(value) !== JSON.stringify(was[key]));
    const removed = Object.keys(was).filter(key => !Object.hasOwn(x, key)).map(key => [key, gone]);
    if (fields.length || removed.length) patch[x.id] = Object.fromEntries([...fields, ...removed]);
  }
  for (const id of old.keys()) patch[id] = gone;
  return Object.keys(patch).length ? patch : undefined;
}

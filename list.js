// Pure list logic, no DOM, so it can be tested with node.
export const CATEGORIES = [
  'Fruits', 'Vegetables', 'Dairy & Eggs', 'Meat & Fish', 'Bakery', 'Pantry',
  'Frozen', 'Drinks', 'Household', 'Other',
];

// A quantity as stored: decimals are fine (1.5), at most two; anything that is not above zero becomes 1.
function amountOf(qty) {
  const n = Math.round(Number(qty) * 100) / 100;
  return n > 0 ? n : 1;
}

export function addItem(items, name, category = 'Other', qty = 1, he, by) {
  const trimmed = String(name ?? '').trim();
  if (!trimmed) return items;
  const clean = trimmed[0].toUpperCase() + trimmed.slice(1);
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const amount = amountOf(qty);
  // Same product already on the list: one row, quantities add up. When it was already bought, only the new quantity is due.
  const same = items.find(i => i.name.toLowerCase() === clean.toLowerCase());
  if (same) return items.map(i => (i.id === same.id ? { ...i, qty: i.done ? amount : amountOf(i.qty + amount), done: false } : i));
  const cat = CATEGORIES.includes(category) ? category : 'Other';
  const hebrew = he ? { he: String(he).trim() } : {};
  const author = by ? { by: String(by).trim() } : {};
  return [...items, { id, name: clean, qty: amount, category: cat, done: false, ...hebrew, ...author, at: new Date().toISOString() }];
}

// "Potatoes [תפוחי אדמה]" when the Hebrew is known, otherwise just the name.
export function displayName(item) {
  return item.he ? `${item.name} [${item.he}]` : item.name;
}

export function toggleItem(items, id) {
  return items.map(i => (i.id === id ? { ...i, done: !i.done } : i));
}

// Sets one row's quantity.
export function setQty(items, id, qty) {
  return items.map(i => (i.id === id ? { ...i, qty: amountOf(qty) } : i));
}

export function removeItem(items, id) {
  return items.filter(i => i.id !== id);
}

export function clearDone(items) {
  return items.filter(i => !i.done);
}

// Unique names for the suggestion list, capitalized, sorted, case-insensitive dedupe.
export function suggestNames(names) {
  const seen = new Map();
  for (const n of names) {
    const t = String(n ?? '').trim();
    if (!t) continue;
    const cap = t[0].toUpperCase() + t.slice(1);
    if (!seen.has(cap.toLowerCase())) seen.set(cap.toLowerCase(), cap);
  }
  return [...seen.values()].sort((a, b) => a.localeCompare(b));
}

// Names that contain the query (case-insensitive), at most `limit`. Empty query gives none.
export function suggestMatches(names, query, limit = 6) {
  const q = String(query ?? '').trim().toLowerCase();
  if (!q) return [];
  return names.filter(n => n.toLowerCase().includes(q)).slice(0, limit);
}

// Groups items by category in CATEGORIES order, skipping empty groups.
export function groupByCategory(items) {
  return CATEGORIES
    .map(category => ({ category, items: items.filter(i => i.category === category) }))
    .filter(g => g.items.length > 0);
}

// Family code as stored: trimmed, lower case, no slash (Firestore uses the code as a document name).
export function cleanCode(text) {
  return String(text ?? '').trim().toLowerCase().replace(/\//g, '-');
}

// What entering a new family code should do. `target` is the document under that code (undefined if none);
// `canMove` is false when this phone has no list of its own to move.
export function codeStep(code, current, target, canMove) {
  if (target?.moved) return 'retired';
  if (code === current) return 'same';
  if (target) return 'join';
  if (!canMove) return 'missing';
  return code.length < 10 ? 'short' : 'move';
}

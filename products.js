// The family's own products, kept in the database and laid over the built-in ones. Pure logic, no DOM.
// A product is { en, he, group, pic }, with en in lower case; { en, removed: true } hides a product, built-in ones too.
import { HE_TO_EN, GROUP_FOR, hebrewOf } from './translate.js';
import { ICON_FOR } from './icons.js';

const BUILT_IN = { he: { ...HE_TO_EN }, pics: { ...ICON_FOR }, groups: Object.entries(GROUP_FOR) };
const HEBREW = /[\u0590-\u05FF]/;

// "banana" gives "bananas", "potatoes" and "strawberries" style plurals; some built-in pictures are also listed under the plural.
const plurals = en => [`${en}s`, `${en}es`, en.replace(/y$/, 'ies')].filter(n => n !== en);
const isPluralPic = n => n in BUILT_IN.pics && !BUILT_IN.groups.some(([, names]) => names.includes(n));

// How a name is stored and compared: lower case, single spaces.
export function productKey(name) {
  return String(name ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function refill(target, entries) {
  for (const key of Object.keys(target)) delete target[key];
  Object.assign(target, entries);
}

// Rebuilds the dictionary, groups and pictures: the built-in ones with the family's changes on top.
export function applyProducts(products) {
  const changed = new Map(products.filter(p => p && typeof p.en === 'string' && p.en).map(p => [p.en, p]));
  const own = [...changed.values()].filter(p => !p.removed);
  const gone = en => changed.get(en)?.removed;
  const he = Object.fromEntries(own.filter(p => p.he).map(p => [p.he, p.en]));
  // The family's Hebrew comes first, because the first label of a product is the one shown.
  refill(HE_TO_EN, { ...he, ...Object.fromEntries(Object.entries(BUILT_IN.he).filter(([, en]) => !gone(en))), ...he });
  // Only pictures made by this app or shipped with it, never an address of another site.
  const pics = own.filter(p => /^(data:image\/|photos\/)/.test(p.pic))
    .flatMap(p => [p.en, ...plurals(p.en).filter(isPluralPic)].map(en => [en, p.pic]));
  const goneToo = new Set([...changed.values()].filter(p => p.removed).flatMap(p => [p.en, ...plurals(p.en).filter(isPluralPic)]));
  refill(ICON_FOR, Object.fromEntries([...Object.entries(BUILT_IN.pics).filter(([en]) => !goneToo.has(en)), ...pics]));
  for (const [group, names] of BUILT_IN.groups) {
    GROUP_FOR[group] = [...names.filter(en => !changed.has(en)), ...own.filter(p => p.group === group).map(p => p.en)];
  }
}

// The product as it is now, built-in or the family's own; undefined when there is none.
export function findProduct(en) {
  const group = Object.keys(GROUP_FOR).find(g => GROUP_FOR[g].includes(en));
  const he = hebrewOf(en);
  const pic = ICON_FOR[en];
  return group || he || pic ? { en, he, group: group ?? 'Other', pic: pic ?? '' } : undefined;
}

// Why a product can't be saved, or ''. `editing` is the name it had before, '' for a new one.
export function productProblem({ en, he }, editing = '') {
  if (!en) return 'Type the English name.';
  if (HEBREW.test(en)) return 'The English name has Hebrew letters in it.';
  if (he && !HEBREW.test(he)) return 'The Hebrew name has no Hebrew letters in it.';
  if (editing && editing !== en && findProduct(en)) return 'Another product already has this English name.';
  const taken = he && HE_TO_EN[he];
  if (taken && taken !== en && taken !== editing) return `${he} is already the Hebrew name of "${taken}".`;
  return '';
}

# Basketry

## Location and backup (15 Dec 2026)
- Lives in `C:\Dev\Basketry` (moved out of OneDrive 15 Dec 2026; the folder was named GroceryApp until it was renamed the same day).
- Remotes: `origin` = public repo Basketry (unchanged); `private` = https://github.com/mneyshtadt-stack/Basketry-private (all branches, incl. `backup-before-rewrite`, plus branch `private-files` = main + files kept out of the public repo, e.g. the items-with-pictures xlsx). Push `main` to both remotes; `private-files` is a snapshot, rebuild it when untracked files change.
- History rewritten 2027-01-02 (author identity and trailers only; files, dates and titles unchanged), main and `private-files` force-pushed: old commit ids are no longer valid, and older clones must be cloned again. Backup of the old history: `old-backups/` (git-excluded, never push). Commit as mneyshtadt@gmail.com only.

Brand: **Basketry**. Colours: green `#2e7d32` (accent), off-white `#f6f7f4` (background). Logo: `icon.svg`. Check the name is free before publishing.

A shared grocery list for the family, as an installable web app (PWA). Works offline.

## Status

v1 with Firebase sync: the list and saved orders live in one Firestore document, `families/<family code>`. Each phone signs in anonymously and remembers the family code (localStorage `basketry.family`). Offline edits are kept and sent later.

## Files

- `grocery.html` - the app: UI, styles and page logic (ES module).
- `list.js` - pure list logic: add (first letter capitalized, optional Hebrew `he`, and who added it `by` plus the time `at`, shown on a line under the name as "by Name · dd/mm/yyyy HH:MM" (24-hour clock). All dates in the app show as dd/mm/yyyy (month headings in the saved orders show the month name); times are 24-hour; an order is dated by the phone's local day, not UTC), displayName ("Potatoes [תפוחי אדמה]"), toggle, remove, clear checked, group by category, suggestion names. No DOM.
- `translate.js` - Hebrew to English dictionary for common grocery words (offline). `bilingual()` gives English name plus Hebrew (either direction). Unknown words are kept as typed. Add words to `HE_TO_EN`. When two Hebrew spellings map to the same English name, the one listed first is the one shown for that English name (`hebrewOf`), so put the preferred spelling first. The list shows the Hebrew from this dictionary for a known English name (so older items pick up changes); the Hebrew saved on the item is only a fallback. In the list the Hebrew sits in a `<bdi class="he">` that never splits across lines, and the "by Name · date" line wraps instead of running under the quantity on phones. Touch screens get ▲/▼ buttons beside the quantity (`.steps`, shown only under `(hover: none) and (pointer: coarse)`), since phones draw no arrows on a number box; desktop keeps the browser's own arrows.
- `orders.js` - saved orders: snapshot the list (`saveOrder`), find one, copy one back into the list (`copyOrderToList`), split last 7 days from older (`splitRecent`).
- `list.test.mjs`, `translate.test.mjs`, `orders.test.mjs`, `icons.test.mjs`, `sw.test.mjs` - unit tests (node:test).
- `firestore.rules` - Firestore security rules. Paste into Firebase console → Firestore → Rules. They allow get, create and update only: no list (it would reveal every family code), no delete, and no update to a code the family has moved away from (`moved: true`).
- `functions/` - Firebase Cloud Function `fetchShufersalPrices` (region europe-west1). When you tap "Get Shufersal prices" on a saved order, it fetches prices for the bought items from openisraelisupermarkets.co.il (Shufersal only: chain code 7290027600007) and the page shows the total. `prices.js` holds `PRODUCT_MAP` (our English name -> product id, add entries to price more items) and the summary logic; `prices.test.mjs` tests it (`npm test` in the root runs it too, or inside `functions/`). The API token is a Firebase secret named `OPEN_SUPERMARKETS_TOKEN`, never in the code or the page.
- `firebase.json`, `.firebaserc` - Firebase project config (project `basketry-28d9d`). Deploy the function with `firebase deploy --only functions`; it needs the Blaze plan, `firebase login`, and the secret set once with `firebase functions:secrets:set OPEN_SUPERMARKETS_TOKEN`.
- `index.html` - identical copy of `grocery.html`, so the GitHub Pages root opens the app. Copy `grocery.html` over it whenever the app changes (`cp grocery.html index.html`).
- `sw.js` - service worker: network-first; the cached app shell is used only when offline.
- `manifest.webmanifest` - PWA metadata (name, colours, standalone display, icons). Chrome needs a PNG icon of at least 192 px to offer install, so `icon-512.png` is listed first.
- `icon-512.png` - app icon (512 px PNG), drawn to match `icon.svg`.
- The owner's own photos (`photos/potato-own.jpg`, `photos/tomato-own.jpg`, `photos/cherry-tomato-own.jpg`, `photos/chili-pepper-own.jpg`, `photos/grapes-own.jpg`, `photos/clementine-own.jpg`, `photos/laundry-detergent-own.jpg`, `photos/oil-own.jpg`, `photos/parmesan-own.jpg`, `photos/sweet-potato-own.jpg`, `photos/cheese-own.jpg`, `photos/cottage-own.jpg`, `photos/clupeidae-own.jpg`, `photos/tuna-own.jpg`, `photos/cream-cheese-own.jpg`, `photos/ground-meat-own.jpg`, `photos/turkey-breast-own.jpg`, `photos/chicken-breast-own.jpg`, `photos/drumsticks-own.jpg`, `photos/leg-quarters-own.jpg`, `photos/spelt-bread-own.jpg`, `photos/salmon-own.jpg`, `photos/smoked-salmon-own.jpg`, `photos/baguette-own.jpg`, `photos/plum-own.jpg`, `photos/celery-own.jpg`, `photos/celery-hearts-own.jpg`, `photos/kiwi-own.jpg`, `photos/hummus-own.jpg`, `photos/tahini-own.jpg`, `photos/buckwheat-own.jpg`, `photos/ginger-own.jpg`, `photos/mackerel-own.jpg`, `photos/mayonnaise-own.jpg`, `photos/ketchup-own.jpg`, `photos/chicken-own.jpg`, `photos/sausage-own.jpg`, `photos/feta-sheep-cheese-own.jpg`, `photos/white-cheese-own.jpg`, `photos/chicken-liver-own.jpg`, `photos/beef-liver-own.jpg`, `photos/soda-water-own.jpg`, `photos/rigatoni-pasta-own.jpg`, `photos/broccoli-own.jpg`, `photos/cauliflower-own.jpg`, `photos/dorade-fish-own.jpg`, `photos/grapefruit-own.jpg`, `photos/soup-croutons-own.jpg`, `photos/frozen-french-fries-own.jpg`, `photos/cup-a-soup-own.jpg`, `photos/mushrooms-own.jpg`, `photos/rice-paper-own.jpg`, `photos/sushi-nori-own.jpg`, `photos/courgette-own.jpg`, `photos/zucchini-own.jpg`, `photos/barramundi-own.jpg`, `photos/cooking-cream-own.jpg`, `photos/pomegranate-own.jpg`, `photos/breadcrumbs-own.jpg`, `photos/panko-own.jpg`, `photos/brown-sugar-own.jpg`, `photos/sugar-own.jpg`, `photos/dijon-mustard-own.jpg`, `photos/pickled-cucumber-own.jpg`, `photos/turkish-coffee-own.jpg`).
- The list shows the English name from the Hebrew label when known (`englishName` in grocery.html), so older rows update without re-adding.
- Pictures are looked up by the English name (`bilingual(name).name`), so Hebrew suggestions get pictures too.
- English item names are singular (Cucumber, Tomato, Apple); the quantity box handles counts.
- Onion words: בצל יבש and בצל = Onion (English name is Onion, with the yellow onion photo), בצל ירוק = green onion, בצל אדום = red onion. Typing English "onion" gives no Hebrew.
- `icons.js` - `ICON_FOR` maps each lowercase English name to a photo in `photos/` (about 4.5 MB in all; photos from Wikimedia Commons, plus the owner's own photos: onions (yellow, green, red), eggs, peaches, oranges, lactose-free milk, challah, radish, romaine and iceberg lettuce, granulated garlic, dark chocolate, date honey, Bamba, tissue, bell pepper, paper towels, Martini Rosso). Names without a photo show a letter circle. `photos/CREDITS.md` lists each photo's author and licence; keep it with the photos.
- `icon.svg` - app logo and icon (green basket with a leaf). Used by the header, the browser tab and the installed app.
- `README.md` - the public GitHub project page (features, how it works, structure, adding a product, deployment, photo credits). It names no family members or personal data; keep it that way, the repo is public.
- `package.json` - `npm test` and `npm start` scripts. No dependencies.
- `.gitignore` - ignores `node_modules/`.

## Git

- Repo: https://github.com/mneyshtadt-stack/Basketry (public, branch `main`). Local folder is the same repo: `origin` points there, and `private` points to Basketry-private (see Location and backup).
- Push: `git push origin main` and `git push private main` from this folder. The GitHub repo was created with a README, so the history was merged once.

## Run and test

- Test: `npm test` (Node 20.11+, uses the built-in test runner).
- Run: the page uses ES modules and a service worker, so it must be served over HTTP, not opened as a file:
  - `npm start` (runs `npx serve .`), or
  - `npx http-server .`, or
  - the "basketry" preview (`python -m http.server 8766 --directory C:/Dev/Basketry`), defined in this project's `.claude/launch.json` (for sessions in `C:\Dev\Basketry`) and in the OneDrive workspace's `.claude/launch.json` (for sessions there).
- The join screen hides the list until a family code is entered, so a local check of the list layout needs a family code or a mock row built in the browser console.
- Open the URL on a phone, then "Add to Home Screen" to install it.

## Deploy

Planned: GitHub Pages from `main` (root). Live address: `https://mneyshtadt-stack.github.io/Basketry/`. Pages must be switched on in repo Settings → Pages.
Firebase: the new domain must be listed under Authentication → Settings → Authorized domains, or anonymous sign-in is refused there.
No build step: deploy the folder as-is.

## Conventions and gotchas

- Put pure logic in `list.js` and keep DOM code in `grocery.html`, so logic stays testable.
- Data: one Firestore document per family, `families/<code>`, holding `{ items, orders }`. Saves are blocked until the first snapshot has loaded (`loaded` / `persist()` in grocery.html), so an empty copy on a fresh device cannot overwrite the orders. An empty snapshot that comes from the cache does not count as loaded (offline with no local copy looks the same as a new family); only the server can say a family has no list yet. Until then the + button is disabled and the list area shows a loading or connection message. Each save writes the whole document. Changing the item shape is safe; old items just lack new fields.
- Family code is the only secret: anyone who knows it can read and change that list. Firebase config values are public identifiers; the rules protect the data.
- `shortcut:` two phones editing at the same moment: last save wins. Upgrade to per-item writes if this bites.
- A family code is typed once per device (join form on first visit; the list, tabs, add row and footer stay hidden until then, via `body.joining`).
- Changing the family code ("Family code" at the bottom on phones, in the sidebar on wide screens; `codeStep` in list.js decides what a typed code does): one transaction copies the document to the new code and leaves `{ items: [], orders: [], moved: true }` under the old one. Other phones see `moved`, stop saving and ask for the new code. A code already in use is joined, never overwritten; new codes need 10+ characters.
- Storage writes are wrapped in try/catch: private mode or blocked storage degrades to an in-memory list.
- On screens 900 px and wider, a sidebar (current list, saved orders, family code) sits beside the list; its saved orders are the folds described under Orders, and "Open" shows one order in full beside it (`aside.side`, `renderSidebar()`). The Hebrew subtitle sits in the sidebar; on narrower screens the sidebar is hidden and the Saved orders tab shows the same folds.
- Background: a mint-to-cream gradient (`--page`, fixed on the body; deep green-black in dark mode) with a faint food doodle pattern on top (`--pattern`, an inline SVG; no network request).
- Tap a picture in the list to see it full size (a `<dialog>`; tap anywhere to close). The click is stopped so it doesn't tick the item.
- Install on Android needs `icon-512.png` (SVG alone is not enough for the install prompt). Keep it in the manifest.
- Service worker is network-first: online loads fetch the latest files and refresh the cache; the cache is used only when offline. Users get updates on reload without a hard refresh. Bump `CACHE` in `sw.js` (currently `grocery-v19`) only when the offline fallback's file list (`SHELL`) changes. `SHELL` includes the Firebase SDK files; their version must match the imports in grocery.html (`sw.test.mjs` checks this).
- Orders: "Save as order" (hidden when the list is empty or on the Saved orders tab) snapshots every item on the list with its `done` flag and no ids, then removes only the bought items from the current list; unbought items stay on the list and are saved too, shown with a "not bought" tag. An empty list is not saved. Saved-order rows show the checkbox only, with no strike-through; an unbought row in an old order gets a red "not bought" tag under its name (the `li.done` style applies to the current list only). Two tabs at the top (`#tab-current`, `#tab-orders`) switch between the current list and saved orders. An order opened in full (wide screens) is read-only and shows a summary card (date, item and not-bought counts) with "Copy to my list" (adds its items as new, unchecked) and "Delete this order" (tap twice); bought items show ticked (disabled boxes). Order labels read "date · N items · M not bought". The list of orders (`renderOrders()`, used by the sidebar and by the Saved orders tab below 900 px, where `view` is `ALL_ORDERS`) shows "Last 7 days" first (`splitRecent`), then year > month > order folds (`ordersByYear`, `ordersByMonth`). The newest year and month open by default; your choice is kept in localStorage `basketry.yearState` (keys `2026` and `2026-12`), and "Close all" shuts everything. One order unfolds at a time: not-bought items, then bought ones (the first 5, then "Show N more"), then its buttons. The search box filters by item name, English or Hebrew (`searchOrders`), and says how many orders match; up to 12 older matches show unfolded, and folds changed during a search are not remembered. Orders are stored in the family document, which Firestore caps at 1 MiB; archive old orders before that matters.
- Suggestions: a floating card under the add box (`#suggest`, styled like a search dropdown: top 3 as tiles, rest as rows with an arrow that fills the box; one tile or row per English product (`uniqueByName` in translate.js, so two Hebrew labels for celery show once), and the card scrolls at 60vh). It filters as you type, built from the grocery dictionary and from names already used in lists and orders (typing "toma" offers "Tomatoes"). A product removed from the dictionary goes in `REMOVED` in grocery.html too, or old orders keep suggesting it. Tap a suggestion to fill the box, or use the up/down arrows and Enter; Escape closes the card.
- Quantities: adding a product already on the list merges it into that row (quantities add up; a bought item becomes due again). The `× N` pill is a number box you can edit (`setQty` in list.js; read-only on saved orders).
- Phone list rows (480 px and narrower): the "by …" name moves to its own line under the item so the name keeps the width; the picture is 44 px. Rules are in the `@media (max-width: 480px)` block, which must stay after the base rules or they override it. At 360 px and narrower the quantity and remove buttons move under the name.
- Groups: each product has a group (`GROUP_FOR` / `groupOf` in translate.js: Fruits, Vegetables, Dairy & Eggs, Meat & Fish, Bakery, Pantry, Frozen, Drinks, Household). New items get their group automatically (`groupOf` also tries the singular, so Bananas is Fruits). Items saved as "Other" are regrouped from their name when the list shows. The add box is a row: group, quantity, and a pill holding the item box with a round "+" button inside it. On phones (480px and narrower) group and quantity sit on the first line and the pill takes the full second line. The placeholder is "Search or add an item", and the English/Hebrew hint is the aria-label. The + button stays disabled until a name is typed. With a group chosen, the search box suggests only that group's products (English and Hebrew); with no group, it searches everything. The group never hides items already on the list. Suggestions come from the dictionary, the group lists and the photo names, so a product with only a photo (like yellow onion) still suggests. Names that share one photo (Banana and Bananas) suggest once, using the shortest name (`shortestPerPhoto`). A plural is dropped when its singular is also suggested (`dropPlurals`), so Bananas, Peaches and Eggs don't repeat. Each suggestion shows its Hebrew name on a second line when one is known. Typing exactly "fish" lists every fish (`FISH_NAMES` in grocery.html), including mackerel and tuna, whose names don't contain "fish". Typing Hebrew suggests each English product once (`matchHebrew`), so several Hebrew spellings don't repeat it. Items added before the groups existed stay under Other until re-added. Categories are defined in `CATEGORIES` in list.js.
- `shortcut:` translation is a dictionary, not machine translation. A free online API (MyMemory) mistranslated single words (חלב became "Aleppo"), so it was not used.

## Planned next steps

1. Firebase is set up and saving works (tested in one browser). Still to do: test on two phones with the same family code.
   Setup steps: Firestore Database created, Rules published from `firestore.rules`, Authentication → Anonymous enabled.
2. Category picker or name-based guessing; "staples" list for quick re-adding.

- The current list shows its item count ("Current list (N)") in the dropdown and the sidebar, and "N items · M to buy" under the header; the count includes checked items, "to buy" excludes them.
- Who added: each phone enters a name on join (localStorage `basketry.name`); new items show "by <name>".

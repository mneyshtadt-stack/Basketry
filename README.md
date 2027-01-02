<p align="center">
  <img src="icon-512.png" alt="Basketry logo" width="96" height="96">
</p>

<h1 align="center">Basketry</h1>

<p align="center">
  <strong>A shared family grocery list, in English and Hebrew.</strong><br>
  רשימת קניות משפחתית משותפת
</p>

<p align="center">
  <a href="https://mneyshtadt-stack.github.io/Basketry/"><strong>Open the app →</strong></a>
</p>

<p align="center">
  <img alt="Installable web app" src="https://img.shields.io/badge/PWA-installable-2e7d32">
  <img alt="Works offline" src="https://img.shields.io/badge/works-offline-2e7d32">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-2e7d32">
  <img alt="Tests" src="https://img.shields.io/badge/tests-node%3Atest-2e7d32">
</p>

---

Basketry is a grocery list the whole family shares. Everyone who joins with the same family code sees the same list, live, on any phone or computer. Type an item in Hebrew or English and it shows up in both, with a picture, filed under the right aisle.

## Features

- **One list for the family.** Changes sync instantly between phones. Each item shows who added it and when.
- **Bilingual.** Type `עגבניות` or `tomato` and you get *Tomato [עגבנייה]*. The built-in dictionary covers about 150 products and 170 Hebrew spellings, and it works offline.
- **Pictures.** 150+ product photos, most of them taken by us, so each item is easy to spot. Tap a picture to see it full size.
- **Grouped by aisle.** Items file themselves under Fruits, Vegetables, Dairy & Eggs, Meat & Fish, Bakery, Pantry, Frozen, Drinks or Household.
- **Smart suggestions.** As you type, matching products appear with their picture and Hebrew name. Adding an item that's already on the list adds to its quantity instead of creating a duplicate.
- **Saved orders.** "Save as order" keeps a record of each shopping trip, including what wasn't bought. Search past orders by item, copy one back into the list, or browse them by date: last 7 days first, older ones folded by year and month. Tap an order to unfold its items.
- **Store prices.** A saved order can fetch current Shufersal prices for its items and show the total.
- **Installable and offline.** Add it to your home screen like an app. It keeps working without a connection and syncs when you're back online.
- **Light and dark mode**, follows your phone's setting.

## Getting started

1. Open **https://mneyshtadt-stack.github.io/Basketry/** on your phone.
2. Enter your **family code** and **your name**. Everyone in the family uses the same code.
3. Install it: in Chrome choose **Add to Home screen**; in Safari tap **Share → Add to Home Screen**.

> The family code is the key to your list: anyone who knows it can read and edit that list. Pick something that isn't easy to guess. To change it later, tap **Family code**: the list and saved orders move to the new code, and everyone else enters it once.

## How it works

| Part | Technology |
| --- | --- |
| App | One page of plain HTML, CSS and JavaScript (ES modules). No framework, no build step. |
| Hosting | GitHub Pages, served straight from the `main` branch. |
| Sync | Firebase Firestore: one document per family (`families/<code>`) holding the list and saved orders, each item under its own id. A save sends only what changed, so two phones never overwrite each other, even after being offline. Each device signs in anonymously. |
| Offline | A network-first service worker caches the app; Firestore keeps offline edits and sends them later. |
| Prices | A Firebase Cloud Function looks up Shufersal prices; the API token is kept as a server-side secret. |

## Project structure

```
index.html            The app (a copy of grocery.html, so the site root opens it)
grocery.html          The app: page, styles and UI code
list.js               List logic: add, merge, tick, quantities, grouping
translate.js          Hebrew ↔ English dictionary and product groups
icons.js              Which photo goes with which product
products.js           The family's own products, added in the app
sync.js               How the list is stored, and what a save sends
orders.js             Saved orders: save, search, copy, group by date
photos/               Product photos, with index.json and CREDITS.md
sw.js                 Service worker (offline support)
manifest.webmanifest  Install details: name, colours, icons
firestore.rules       Database security rules
functions/            Cloud Function for Shufersal prices
*.test.mjs            Unit tests
```

## Development

Requirements: [Node.js](https://nodejs.org/) 20.11 or newer. There are no dependencies to install.

```bash
npm test     # run the unit tests
npm start    # serve the app locally
```

The app must be served over HTTP (not opened as a file), because it uses ES modules and a service worker.

After changing `grocery.html`, copy it over `index.html` so both stay identical.

### Adding a product

In the app, tap **Add or delete products**: picture, English name, Hebrew name, group. Every phone in the family gets it at once, with no deploy. The **Change or delete** tab finds any product, built-in ones too.

To build a product in for everyone who uses the code:

1. **Translation:** add the Hebrew spelling to `HE_TO_EN` in `translate.js`. The first spelling listed for a product is the one shown.
2. **Group:** add the English name to the right group in `GROUP_FOR`.
3. **Picture:** put the photo in `photos/`, map it in `ICON_FOR` in `icons.js`, and record its source in `photos/index.json` and `photos/CREDITS.md`.
4. Run `npm test`.

## Deployment

- **App:** push to `main`. GitHub Pages publishes it within a minute or two.
- **Price function:** `firebase deploy --only functions` (requires the Firebase Blaze plan and the `OPEN_SUPERMARKETS_TOKEN` secret).
- **Database rules:** publish `firestore.rules` from the Firebase console.

## Photo credits

Most product photos are our own. The rest come from [Wikimedia Commons](https://commons.wikimedia.org/) under their authors' Creative Commons licences. Each photo's author and licence is listed in [`photos/CREDITS.md`](photos/CREDITS.md).

// Hebrew grocery words to English. Offline, no network calls.
// Unknown words are kept as typed (a wrong guess is worse than the original).
// shortcut: only the words listed here translate, add more as they come up.
export const HE_TO_EN = {
  'חלב': 'milk', 'חלב סויה': 'soy milk', 'חלב דל לקטוז': 'lactose-free milk', 'לחם': 'bread', 'חלה': 'challah bread', 'פיתה': 'pita', 'פיתות': 'pita',
  'ביצה': 'egg', 'ביצים': 'egg', 'גבינה': 'cheese', 'גבינה צהובה': 'cheese', 'פרמזן': 'parmesan', 'סרדיניים': 'clupeidae', 'סרדינים': 'clupeidae', 'טונה': 'tuna', 'גבינה לבנה': 'white cheese', 'גבינת שמנת': 'cream cheese', 'בשר טחון': 'ground meat', 'חזה הודו': 'turkey breast', 'חזה עוף': 'chicken breast', 'שוקיים עוף': 'chicken drumsticks', 'כרעיים עוף': 'chicken leg quarters', 'לחם כוסמין': 'spelt bread', 'סלמון': 'salmon', 'סלמון מעושן': 'smoked salmon', 'בגט': 'baguette', 'שזיף': 'plum', 'קוטג\'': 'cottage cheese', 'קוטג': 'cottage cheese', 'קוטג׳': 'cottage cheese', 'קוטג\'5%': 'cottage cheese','קוטג 5%': 'cottage cheese',
  'יוגורט': 'yogurt', 'חמאה': 'butter', 'שמנת': 'cream', 'גלידה': 'ice cream',
  'עגבנייה': 'tomato', 'עגבניות שרי': 'cherry tomato', 'עגבניות': 'tomato', 'מלפפון': 'cucumber', 'צ\'יה': 'chia seed', 'צ׳יה': 'chia seed', 'סודה לשתייה': 'baking soda', 'כרוב לבן': 'white cabbage', 'כרוב אדום': 'red cabbage', 'קפסולות למדיח': 'dishwasher pods', 'טבליות למדיח': 'dishwasher pods', 'מלפפונים': 'cucumber',
  'בצל יבש': 'onion', 'בצל': 'onion', 'שום': 'garlic', 'שום גבישי': 'granulated garlic','תפוח': 'apple', 'תפוחים': 'apple',
  'תפוח אדמה': 'potato', 'בטטה': 'sweet potato', 'תפוחי אדמה': 'potato', 'בננה': 'banana', 'בננות': 'banana',
  'תפוז': 'orange', 'תפוזים': 'orange', 'לימון': 'lemon', 'קלמנטינה': 'clementine', 'גזר': 'carrot', 'צנונית': 'radish', 'סלרי': 'celery', 'סלרי חתוך': 'celery hearts', 'כוסמת': 'buckwheat',
  'חסה': 'lettuce', 'חסה ערבית': 'romaine lettuce', 'חסה אייסברג': 'iceberg lettuce', 'פלפל': 'bell pepper', 'פלפל חריף': 'chili pepper', 'אבוקדו': 'avocado', 'משמש': 'apricot',
  'משמשים': 'apricot', 'מישמש': 'apricot', 'תות': 'strawberry', 'ענבים': 'grapes',
  'תותים': 'strawberry', 'תירס': 'corn', 'פטרוזיליה': 'parsley', 'כוסברה': 'coriander',
  'שמיר': 'dill', 'בשר': 'meat', 'סטייק': 'steak', 'מנדרינה': 'mandarin orange', 'חציל': 'eggplant','אמנון': 'tilapia (st. peter\'s fish)','סלק': 'beet','עוף': 'chicken', 'נקניקיות': 'sausage',
  'אורז': 'rice', 'פסטה': 'pasta', 'קמח': 'flour', 'סוכר': 'sugar', 'סוכר חום': 'brown sugar', 'מלח': 'salt',
  'שמן': 'oil', 'שמן זית': 'olive oil', 'קפה': 'coffee', 'תה': 'tea', 'מים': 'water',
  'מיץ': 'juice', 'סודה': 'soda water', 'ריגטוני': 'rigatoni pasta', 'ברוקולי': 'broccoli', 'תערובת אגוזים': 'mixed nuts', 'אצבעות מוצרלה': 'mozzarella sticks', 'אגס': 'pear', 'שוקולד חלב': 'milk chocolate', 'שוקולד מריר': 'dark chocolate', 'סילאן': 'date honey', 'במבה': 'bamba (peanut puffs)','שמנת מתוקה': 'whipping cream', 'גבינה מגורדת': 'grated cheese', 'גריסי פנינה': 'pearl barley', 'רסק עגבניות': 'tomato paste', 'ויטמינצ\'יק פטל': 'raspberry syrup', 'פריכיות תירס': 'corn thins', 'פטל': 'raspberry', 'לברק': 'sea bass (branzino fish)', 'גבינת בוראטה': 'burrata cheese', 'תה אינגליש ברקפסט': 'english breakfast tea', 'חלה קטנה': 'small challah', 'כרובית': 'cauliflower', 'דניס': 'dorade (sea bream fish)', 'אשכולית': 'grapefruit', 'שקדי מרק': 'soup croutons', 'צ\'יפס קפוא': 'frozen french fries', 'אצות': 'sushi nori', 'דפי אורז': 'rice paper', 'פתריות': 'mushrooms', 'פטריות': 'mushrooms', 'נמס בכוס מרק': 'cup-a-soup', 'קולה': 'cola', 'מרטיני רוסו': 'martini rosso', 'עוגיות': 'cookie', 'ביסקוויטים': 'biscuit',
  'שוקולד': 'chocolate', 'חטיף': 'snack', 'קטשופ': 'ketchup', 'מיונז': 'mayonnaise', 'קפה טורקי': 'turkish coffee', 'מלפפונים במלח': 'pickled cucumber', 'חרדל דיז\'ון חלק': 'dijon mustard', 'חרדל דיז׳ון חלק': 'dijon mustard',
  'חומוס': 'hummus', 'טחינה': 'tahini', 'זיתים': 'olive', 'סבון': 'soap',
  'נייר טואלט': 'toilet paper', 'טישו': 'tissue', 'מגבות נייר': 'paper towels', 'שמפו': 'shampoo', 'משחת שיניים': 'toothpaste',
  'אבקת כביסה': 'laundry detergent', 'סוללות': 'batteries', 'רוטב צ\'ילי מתוק': 'sweet chili sauce',
  'פיצה': 'pizza', 'פיצה קפואה': 'frozen pizza',
  'אפרסק': 'peach', 'אפרסקים': 'peach', 'קיווי': 'kiwi', 'ג\'ינג\'ר': 'ginger', 'מקרל': 'mackerel', 'קישואים': 'courgette', 'זוקיני': 'zucchini', 'ברמונדי': 'barramundi (sea bass fish)', 'שמנת לבישול': 'cooking cream', 'רימונים': 'pomegranate', 'רימון': 'pomegranate', 'פירורי לחם': 'breadcrumbs', 'פנקו': 'panko', 'פטה כבשים': 'feta sheep cheese', 'פטה כבשים 20% פיראוס': 'feta sheep cheese', 'כבד עוף': 'chicken liver', 'כבד עןף': 'chicken liver', 'כבד בקר': 'beef liver',
  'בצל אדום': 'red onion', 'בצל ירוק': 'green onion',
};

const HEBREW = /[֐-׿]/;

// English word to Hebrew (first match wins, so 'Potatoes' gives 'תפוחי אדמה').
const EN_TO_HE = {};
for (const [he, en] of Object.entries(HE_TO_EN)) {
  if (!(en in EN_TO_HE)) EN_TO_HE[en] = he;
}

// Hebrew label for an English name, or '' when unknown.
export function hebrewOf(en) {
  return EN_TO_HE[String(en).toLowerCase()] ?? '';
}

// Returns { name, he } where name is English and he is the Hebrew, when known.
export function bilingual(input) {
  const clean = String(input ?? '').trim();
  if (!HEBREW.test(clean)) {
    const he = EN_TO_HE[clean.toLowerCase()];
    return he ? { name: clean, he } : { name: clean };
  }
  const stripped = clean.replace(/^['"]+/, '').trim();
  const key = HE_TO_EN[clean] ? clean : stripped;
  const en = HE_TO_EN[key];
  if (!en) return { name: clean };
  return { name: en, he: key };
}

// Returns the English name for a Hebrew item, or the input unchanged.
export function translateItem(name) {
  return bilingual(name).name;
}

// Product group for each English name; used to file items and to filter the list.
export const GROUP_FOR = {
  'Fruits': ['grapefruit', 'pear', 'raspberry', 'apple', 'banana', 'orange', 'lemon', 'clementine', 'mandarin orange', 'apricot', 'strawberry', 'grapes', 'peach', 'plum', 'avocado', 'kiwi', 'pomegranate'],
  'Vegetables': ['mushrooms', 'broccoli', 'cauliflower', 'tomato', 'cherry tomato', 'cucumber', 'onion', 'red onion', 'green onion', 'garlic', 'potato', 'sweet potato', 'carrot', 'radish', 'beet', 'eggplant', 'celery', 'celery hearts', 'ginger', 'courgette', 'zucchini', 'lettuce', 'romaine lettuce', 'iceberg lettuce', 'bell pepper', 'chili pepper', 'corn', 'parsley', 'coriander', 'dill', 'white cabbage', 'red cabbage'],
  'Dairy & Eggs': ['milk', 'soy milk', 'lactose-free milk', 'egg', 'cheese', 'grated cheese', 'mozzarella sticks', 'burrata cheese', 'parmesan', 'cream cheese', 'whipping cream', 'white cheese', 'feta sheep cheese', 'cottage cheese', 'yogurt', 'butter', 'cream', 'cooking cream'],
  'Meat & Fish': ['barramundi (sea bass fish)', 'dorade (sea bream fish)', 'sea bass (branzino fish)', 'mackerel', 'chicken liver', 'beef liver', 'meat', 'ground meat', 'steak', 'tilapia (st. peter\'s fish)','chicken','chicken breast', 'chicken drumsticks', 'chicken leg quarters', 'turkey breast', 'salmon', 'smoked salmon', 'tuna', 'clupeidae', 'sausage'],
  'Bakery': ['bread', 'challah bread', 'small challah', 'pita', 'baguette', 'spelt bread'],
  'Pantry': ['rice', 'rice paper', 'sushi nori', 'mixed nuts', 'milk chocolate', 'dark chocolate', 'date honey', 'bamba (peanut puffs)', 'pearl barley', 'tomato paste', 'corn thins', 'english breakfast tea', 'pasta', 'rigatoni pasta', 'soup croutons', 'cup-a-soup', 'breadcrumbs', 'panko', 'buckwheat', 'chia seed', 'baking soda', 'flour', 'sugar', 'brown sugar', 'salt', 'granulated garlic', 'oil', 'olive oil', 'ketchup', 'sweet chili sauce', 'mayonnaise', 'dijon mustard', 'pickled cucumber', 'turkish coffee', 'hummus', 'tahini', 'olive', 'cookie', 'biscuit', 'chocolate', 'snack', 'coffee', 'tea'],
  'Frozen': ['frozen french fries', 'frozen pizza', 'pizza', 'ice cream'],
  'Drinks': ['water', 'soda water', 'juice', 'cola', 'raspberry syrup', 'martini rosso'],
  'Household': ['soap', 'toilet paper', 'tissue', 'paper towels', 'shampoo', 'toothpaste', 'laundry detergent', 'batteries', 'dishwasher pods'],
};

// One name per English product: 'סלרי' and a second label for the same product both give celery, so only the first is kept.
export function uniqueByName(names) {
  const seen = new Set();
  return names.filter(n => {
    const key = bilingual(n).name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// The group for an English product name, or 'Other'.
export function groupOf(name) {
  const n = String(name ?? '').toLowerCase();
  // Try the name as typed, then without a plural ending (Bananas -> banana, Peaches -> peach, Strawberries -> strawberry).
  for (const form of [n, n.replace(/ies$/, 'y'), n.replace(/es$/, ''), n.replace(/s$/, '')]) {
    for (const [group, names] of Object.entries(GROUP_FOR)) {
      if (names.includes(form)) return group;
    }
  }
  return 'Other';
}

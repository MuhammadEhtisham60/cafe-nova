#!/usr/bin/env node
/**
 * CAFÉ NOVA — Official Menu Dish Photography Generator (94 dishes)
 *
 * Uses your Gemini API key (Google AI Studio) to generate dish-specific
 * photorealistic food photography for every item in src/data/menuData.js
 * and saves them directly to public/images/menu/<id>.webp (4:5 portrait).
 *
 * Usage (Windows PowerShell):
 *   $env:GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
 *   node scripts/generate-menu-images.mjs
 *
 * Optional flags:
 *   --category=beef-steak   Generate only one category
 *   --limit=10              Generate at most N missing images
 *   --dry-run               Print exact prompts without calling the API
 *   --model=imagen-3.0-generate-002   Override image model
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { MENU_ITEMS, getCategoryById } from '../src/data/menuData.js';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'images', 'menu');
fs.mkdirSync(OUT_DIR, { recursive: true });

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const categoryArg = args.find((a) => a.startsWith('--category='))?.split('=')[1];
const limitArg = Number(args.find((a) => a.startsWith('--limit='))?.split('=')[1] || 0);
const modelArg =
  args.find((a) => a.startsWith('--model='))?.split('=')[1] ||
  'gemini-2.0-flash-exp-image-generation';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey && !dryRun) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  console.error('Set it in PowerShell with: $env:GEMINI_API_KEY="YOUR_KEY"');
  process.exit(1);
}

// Tailored visual descriptions for realistic, appetizing, dish-accurate plating
const DISH_VISUALS = {
  // Beef Steak
  'bone-marrow-steak': 'juicy seared prime beef steak beside a halved roasted beef bone marrow oozing glossy herb marrow, dark jus drizzle',
  'brazilian-chimichuri-steak': 'sliced charcoal-grilled beef steak topped with vibrant fresh green parsley-garlic chimichurri sauce',
  'steak-fries-with-bernaise': 'grilled prime beef steak next to crisp golden herb fries and a small copper pourer of silky yellow béarnaise sauce',
  'portobello-mushroom-steak': 'seared beef steak crowned with thick caramelized grilled portobello mushrooms and savory mushroom reduction',

  // Desserts
  'molten-lava': 'warm dark chocolate molten lava cake cut open with glossy liquid chocolate flowing out, dusted lightly with cocoa',
  'brownie-with-ice-cream': 'warm fudgy dark chocolate brownie square topped with a melting scoop of creamy vanilla bean ice cream and dark chocolate drizzle',
  'nova-special-ice-cream': 'luxury tall coupe of ice cream layered with cocktail chocolate syrup, strawberry syrup, whipped cream, and a crisp golden waffle',
  'basbusa': 'golden-baked semolina basbusa squares soaked lightly in glistening syrup with a blanched almond resting on top',
  'butter-croissant': 'flaky laminated golden-brown butter croissant showing crisp honeycomb pastry layers on a cream ceramic plate',
  'nutteka-stuff-croissant': 'golden flaky croissant lightly dusted and gently split to reveal a rich glossy chocolate-hazelnut cream filling',
  'cookies': 'stack of thick bakery-style golden chocolate chunk cookies with soft centers and crisp edges',
  'ice-cream-2-scoop': 'two generous artisanal scoops of creamy vanilla and chocolate ice cream in a chilled fluted glass bowl',
  'ice-cream-3-scoop': 'three artfully plated scoops of creamy assorted ice cream in a chilled vintage coupe bowl',

  // Burgers & Sandwiches
  'all-american-cheese-burger': 'double-layer gourmet beef burger with melted cheddar cheese, crisp lettuce, ripe tomato, toasted brioche bun',
  'double-smash-beef-burger': 'double crispy-edged lacy smashed beef patties with melted American cheese in a glossy toasted brioche bun',
  'butter-milk-burger': 'thick crispy golden buttermilk fried chicken burger with creamy slaw and pickles on a soft toasted brioche bun',
  'chicken-petty-burger': 'juicy golden-seared gourmet chicken patty burger with melted cheese and crisp greens on a toasted bun',
  'multi-grain-sandwich': 'neatly sliced gourmet sandwich layered on hearty seeded multi-grain bread with grilled filling and crisp greens',
  'club-sandwich': 'tall triple-layer toasted club sandwich pinned with fine wooden picks, neatly halved showing layered fillings and golden fries beside it',
  'steak-mashroom-panini': 'pressed char-grilled artisan panini sliced diagonally revealing tender seared steak strips, mushrooms, and melted cheese',

  // Pizza
  'bone-fire-pizza': 'wood-fired gourmet artisan pizza with blistered crust, smoky grilled chicken toppings, melted mozzarella, charred herbs',
  'peperoni-pizza': 'classic oven-baked pepperoni pizza with crisp curling beef pepperoni slices, melted golden mozzarella, blistered crust',
  'royal-crust-pizza': 'loaded luxury oven-baked pizza with a thick golden stuffed royal crust, bubbling cheese, and rich savory toppings',
  'margrita-pizza': 'classic Neapolitan-style margherita pizza with vibrant San Marzano tomato sauce, fresh melted mozzarella pools, basil leaves',
  'mallai-boti-pizza': 'Pakistani fusion gourmet pizza topped with tender charred creamy malai boti chicken pieces, melted cheese, red onion ribbons, cilantro',

  // Pasta
  'permezan-alfredo-pasta': 'silky creamy parmesan Alfredo pasta coated in glossy cheese sauce with freshly grated aged parmesan shavings and cracked black pepper',
  'baked-pene-arabiata': 'oven-baked penne arrabbiata in a dark ceramic gratin dish with blistered golden bubbling mozzarella crust and rich tomato basil sauce',
  'fettuccine-alfredo-pasta': 'twirled ribbon fettuccine Alfredo coated in velvety white cream sauce, sliced grilled chicken option, fresh parsley',

  // Continental
  'cordon-bleu': 'golden-crusted chicken Cordon Bleu sliced open revealing melted Swiss cheese and savory smoky filling beside silky sauce',
  'smokey-turkey-bacon': 'refined continental plated entrée with crisped smoky turkey bacon, herb jus, and elegant roasted vegetable garnish',
  'pistachio-crusted-fish': 'delicate pan-seared white fish fillet wearing an emerald-green toasted pistachio crust on silky cream sauce',
  'swiss-polo': 'elegant continental grilled chicken breast draped in creamy Swiss-style mushroom and melted cheese sauce',
  'three-cheese-stick': 'stack of golden crisp breaded cheese sticks, one gently pulled apart showing rich melted three-cheese center, dipping ramekin',
  'loaded-schnitzel-chicken': 'crisp golden breaded chicken schnitzel richly topped with savory melted cheese and velvety sauce',
  'tarragone-chicken': 'pan-seared chicken breast bathed in delicate creamy French tarragon herb sauce',
  'moroccone-chicken': 'warmly spiced Moroccan-style golden seared chicken plated with rich aromatic crimson-spiced sauce and herb garnish',

  // Rice & Noodles
  'nova-special-rice': 'glistening restaurant-style special fried rice with fluffy grains, delicate egg ribbons, spring onions, and crisp garnish in a ceramic bowl',
  'chicken-fried-rice': 'classic wok-tossed chicken fried rice with golden diced chicken, fluffy jasmine rice, egg, and fresh chopped scallions',
  'egg-fried-rice': 'aromatic golden egg fried rice with silky scrambled egg ribbons and fine green onion confetti',
  'masala-fried-rice': 'vibrant spiced masala fried rice with warm reddish-amber grains, toasted spices, and fresh herb garnish',
  'chicken-chowmein': 'steaming wok-tossed chicken chowmein noodles glossy with savory sauce, tender chicken strips, julienned vegetables',
  'prawns-chowmein': 'glossy wok-tossed chowmein noodles crowned with plump seared pink prawns and crisp green scallions',
  'beef-chowmein': 'steaming dark glossy beef chowmein noodles with tender sliced seared beef and crisp bell pepper strips',

  // Chinese
  'thai-cashew-nutt': 'glossy wok-tossed Thai cashew nut stir-fry with golden roasted cashews, charred red peppers, and rich amber glaze',
  'wuhu-special': 'elegant Chinese Wuhu Special stir-fry with glossy crimson-brown glaze, crisp vegetables, and tender morsels',
  'sun-tzu': 'refined Chinese Sun Tzu wok dish glistening with deep savory sauce, toasted sesame, and scallion curls',
  'kung-pao': 'classic Kung Pao wok stir-fry with glossy dark sauce, roasted peanuts, dried red chilies, crisp peppers',
  'chilli-dry': 'bold Chinese dry chili stir-fry tossed with julienned green chilies, crispy ginger, scallions, and glossy glaze',
  'hot-garlic': 'fragrant Chinese hot garlic wok dish in bright crimson-amber garlic sauce with caramelized garlic slivers',
  'red-dragon': 'dramatic deep red Chinese Red Dragon stir-fry with glossy spicy glaze and charred red chili garnish',
  'manchurian': 'classic glossy deep-amber Chinese Manchurian dish in velvety tangy sauce garnished with fine spring onions',
  'black-pepper': 'savory Chinese black pepper stir-fry with cracked peppercorns, dark glossy sauce, bell peppers, and onions',
  'beef-chilli-dry': 'tender crispy-edged seared beef strips tossed dry with sliced green chilies, ginger julienne, and dark wok glaze',

  // Tandoor
  'cheese-naan': 'bubbling golden tandoor-baked naan torn slightly to show warm melted cheese inside, brushed lightly with butter',
  'rogni-naan': 'soft golden-brown traditional roghni naan brushed with ghee and sprinkled with toasted sesame seeds',
  'garlic-naan': 'blistered warm tandoor garlic naan glistening with melted butter, minced roasted garlic, and fresh chopped cilantro',
  'kalvanji-naan': 'fluffy clay-oven naan speckled with aromatic black kalonji seeds and warm butter sheen',
  'tandoori-paratha': 'crisp flaky golden multi-layered paratha fresh from the clay tandoor with warm ghee highlights',
  'per-head-roti': 'soft freshly baked whole-wheat tandoori roti with delicate oven char spots served warm in a linen-lined basket',

  // Raita & Salads
  'russian-salad': 'chilled creamy classic Russian salad neatly composed in a fine cream ceramic bowl',
  'fresh-salad': 'crisp chilled seasonal cucumber, tomato, onion, and lemon wedge fresh salad plated with editorial precision',
  'kachumar-salad': 'vibrant finely diced kachumar salad of tomato, cucumber, red onion, fresh cilantro, and bright lime wedge',
  'mint-raita': 'smooth chilled pale-green mint yogurt raita garnished with fresh mint leaf sprig and delicate swirl',
  'zeera-raita': 'creamy chilled yogurt raita flecked with toasted cumin seeds (zeera) and subtle paprika dust',
  'thai-crunchy-salad': 'vibrant Thai crunchy continental salad with crisp cabbage ribbons, julienned greens, toasted nuts, and glossy dressing',
  'classic-ceaser-salad': 'crisp chilled romaine Classic Caesar salad with golden garlic croutons, shaved parmesan curls, creamy dressing',

  // Espresso & Hot Beverages
  'cafe-nova-sp-coffee': 'signature luxury hot specialty coffee in a handmade cream ceramic cup with velvety crema art, brass spoon, saucer',
  'moccaccino': 'rich layered hot moccaccino with dark chocolate cocoa dust over silky espresso foam in a fine ceramic cup',
  'hot-chocolate': 'decadent steaming rich hot chocolate crowned with velvety micro-foam and delicate dark chocolate shavings',
  'mix-tea-doodh-pati': 'rich creamy golden-amber South Asian Doodh Pati milk tea steaming inside an elegant porcelain teacup and saucer',
  'nova-sp-tea': 'fragrant warm house special brewed tea glowing deep amber inside refined cream porcelain cup with brass spoon',
  'cardimom-tea': 'aromatic steaming cardamom milk tea with a subtle green cardamom pod resting beside the cream saucer',
  'green-tea': 'clear golden-jade steeped green tea in a refined glass or cream porcelain teacup with delicate steam',
  'cappuccino': 'classic Italian cappuccino with thick domed velvety milk foam and rosetta art in a warm cream ceramic cup',
  'latte': 'silky café latte displaying crisp heart latte art in a wide warm cream ceramic cup on dark marble',
  'americano': 'rich dark hot Americano coffee with delicate golden crema layer in a minimalist cream porcelain cup',
  'flat-white': 'smooth flat white coffee with ultra-fine glossy micro-foam tulip art in a refined small ceramic cup',
  'espresso-shot': 'single concentrated shot of dark espresso topped with thick tiger-striped golden crema in a tiny warm demitasse cup',

  // Cold Bar & Cold Drinks
  'mint-margarita': 'frosty blended emerald-green Mint Margarita mocktail in a tall crystal coupe with fresh mint sprig and lime wheel, condensation droplets',
  'blue-lagoon': 'vibrant crystal-clear sapphire Blue Lagoon sparkling mocktail over clear ice cubes with citrus slice in tall cut glass',
  'pina-colada': 'creamy chilled tropical Piña Colada mocktail in a tall crystal glass garnished with a golden pineapple wedge',
  'orange-colada': 'silky sunset-orange chilled Orange Colada mocktail in a crystal glass with fresh orange wheel garnish',
  'chiller': 'icy layered fruit chiller mocktail in a sleek frosted glass with glistening crushed ice and fresh berry garnish',
  'cold-coffee': 'smooth iced blended cold coffee swirled delicately with cream and espresso froth in a tall clear crystal glass',
  'kitkat-shake': 'thick indulgent chocolate KitKat milkshake topped with whipped cream and crisp chocolate wafer piece in tall glass',
  'lotus-shake': 'velvety caramelized golden Lotus Biscoff milkshake with biscuit crumb rim and cream swirl in tall crystal glass',
  'oreo-shake': 'thick cookies-and-cream Oreo milkshake topped with whipped cream and crushed dark cookie crumble',
  'dark-choco-shake': 'deep rich dark chocolate milkshake glistening in a tall crystal glass with dark chocolate curls',
  'mojito': 'sparkling crystal mojito over crushed ice with fresh mint leaves and vibrant berry infusion inside tall cut glass',
  'vanilla-shake': 'timeless creamy ivory vanilla bean milkshake topped softly with velvety froth in a tall crystal glass',
  'caramel-shake': 'luscious cold caramel milkshake showing golden caramel ribbons running down the inside of a tall clear glass',
  'water-large': 'tall chilled glass bottle of still mineral water with crisp condensation beside a clear crystal tumbler on dark marble',
  'water-small': 'compact chilled glass bottle of still mineral water with delicate condensation beside a small crystal glass',
  'tin-pack': 'sleek chilled unbranded aluminum beverage can beaded with water droplets next to a crystal glass filled with clear ice',
};

function buildPrompt(item) {
  const cat = getCategoryById(item.category);
  const specific = DISH_VISUALS[item.id] || `professionally plated ${item.name}`;
  return [
    `Photorealistic Michelin-star editorial food photography (4:5 vertical portrait) of ${specific}.`,
    `Category: ${cat.name}.`,
    `Styling: handmade warm cream or matte charcoal ceramic plate, dark walnut or polished marble table, subtle deep burgundy (#780000) linen accent in background, warm directional evening restaurant sidelighting, natural soft shadows, crisp realistic textures, shallow depth of field, five-star luxury hotel hospitality magazine look.`,
    `Strictly NO text, NO logos, NO labels, NO menus, NO price tags, NO watermarks.`,
  ].join(' ');
}

function saveAsWebp4x5(inputPath, outputPath) {
  const py = `
from PIL import Image
im = Image.open(r"${inputPath}").convert("RGB")
w, h = im.size
target_ratio = 4 / 5
if w / h > target_ratio:
    nw = int(h * target_ratio)
    left = (w - nw) // 2
    im = im.crop((left, 0, left + nw, h))
else:
    nh = int(w / target_ratio)
    top = (h - nh) // 2
    im = im.crop((0, top, w, top + nh))
im = im.resize((800, 1000), Image.Resampling.LANCZOS)
im.save(r"${outputPath}", "WEBP", quality=86)
`;
  execFileSync('python', ['-c', py], { stdio: 'inherit' });
}

async function generateOne(item) {
  const prompt = buildPrompt(item);
  const outWebp = path.join(OUT_DIR, `${item.id}.webp`);
  const tmpRaw = path.join(OUT_DIR, `.tmp-${item.id}.png`);

  if (dryRun) {
    console.log(`[DRY RUN] ${item.id}.webp -> ${prompt}`);
    return;
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelArg}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HTTP ${res.status} for ${item.id}: ${body.slice(0, 300)}`);
  }

  const data = await res.json();
  const part = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!part) {
    throw new Error(`No image returned for ${item.id}`);
  }

  fs.writeFileSync(tmpRaw, Buffer.from(part.inlineData.data, 'base64'));
  saveAsWebp4x5(tmpRaw, outWebp);
  fs.unlinkSync(tmpRaw);
  console.log(`Saved ${path.relative(ROOT, outWebp)}`);
}

async function main() {
  let queue = MENU_ITEMS.filter((item) => {
    if (categoryArg && item.category !== categoryArg) return false;
    const outPath = path.join(OUT_DIR, `${item.id}.webp`);
    return !fs.existsSync(outPath);
  });

  if (limitArg > 0) queue = queue.slice(0, limitArg);

  console.log(`Total pending menu images: ${queue.length}`);
  for (const item of queue) {
    await generateOne(item);
    // Gentle pause to respect rate limits
    if (!dryRun) await new Promise((r) => setTimeout(r, 1500));
  }
  console.log('Done.');
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

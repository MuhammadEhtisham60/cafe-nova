# CAFÉ NOVA — Visual Asset Guide

All components automatically load local images from `public/images/` and render refined archival luxury frames until each asset is placed. No code edits are needed when adding assets.

## 1. Official Brand Logo
Place transparent PNG/WebP versions preserving the original Phoenix emblem proportions:
- `public/images/brand/cafe-nova-logo-light.png` (for dark hero & footer backgrounds)
- `public/images/brand/cafe-nova-logo-dark.png` (for solid cream scrolled navbar & loader)

## 2. Founder Portrait (Bisma)
Place Bisma’s original, unmodified portrait photograph at:
- `public/images/founder/bisma-portrait.jpg`

(Do **not** replace with an AI-generated portrait.)

## 3. Hero & Editorial Photography (16:9 / 4:5)
Already generated & optimized:
- `public/images/hero/hero-dining.webp` (1344×756, 16:9) — **DONE**

Pending once image generation quota resets:
- `public/images/hero/hero-menu.webp` (16:9)
- `public/images/ambience/ambience-hall.webp` (16:9)
- `public/images/editorial/brand-intro-table.webp` (4:5)
- `public/images/editorial/brand-intro-coffee.webp` (4:5)
- `public/images/editorial/passion-for-food.webp` (4:5)
- `public/images/experiences/exp-fine-dining.webp` (4:5)
- `public/images/experiences/exp-cuisine.webp` (4:5)
- `public/images/experiences/exp-family.webp` (4:5)
- `public/images/experiences/exp-birthdays.webp` (4:5)
- `public/images/experiences/exp-celebrations.webp` (4:5)

## 4. Official Menu Dish Photography (94 dishes — 4:5 WebP)
Every dish in `src/data/menuData.js` maps to `public/images/menu/<id>.webp`:
- **Espresso & Hot Beverages:** `cafe-nova-sp-coffee.webp`, `moccaccino.webp`, `hot-chocolate.webp`, `mix-tea-doodh-pati.webp`, `nova-sp-tea.webp`, `cardimom-tea.webp`, `green-tea.webp`, `cappuccino.webp`, `latte.webp`, `americano.webp`, `flat-white.webp`, `espresso-shot.webp`
- **Cold Drinks:** `water-large.webp`, `water-small.webp`, `tin-pack.webp`
- **Cold Bar:** `mint-margarita.webp`, `blue-lagoon.webp`, `pina-colada.webp`, `orange-colada.webp`, `chiller.webp`, `cold-coffee.webp`, `kitkat-shake.webp`, `lotus-shake.webp`, `oreo-shake.webp`, `dark-choco-shake.webp`, `mojito.webp`, `vanilla-shake.webp`, `caramel-shake.webp`
- **Desserts:** `ice-cream-2-scoop.webp`, `ice-cream-3-scoop.webp`, `nova-special-ice-cream.webp`, `cookies.webp`, `brownie-with-ice-cream.webp`, `molten-lava.webp`, `basbusa.webp`, `butter-croissant.webp`, `nutteka-stuff-croissant.webp`
- **Rice & Noodles:** `nova-special-rice.webp`, `chicken-fried-rice.webp`, `egg-fried-rice.webp`, `masala-fried-rice.webp`, `chicken-chowmein.webp`, `prawns-chowmein.webp`, `beef-chowmein.webp`
- **Tandoor:** `cheese-naan.webp`, `rogni-naan.webp`, `garlic-naan.webp`, `kalvanji-naan.webp`, `tandoori-paratha.webp`, `per-head-roti.webp`
- **Raita / Salad:** `russian-salad.webp`, `fresh-salad.webp`, `kachumar-salad.webp`, `mint-raita.webp`, `zeera-raita.webp`
- **Continental:** `cordon-bleu.webp`, `smokey-turkey-bacon.webp`, `pistachio-crusted-fish.webp`, `swiss-polo.webp`, `three-cheese-stick.webp`, `loaded-schnitzel-chicken.webp`, `tarragone-chicken.webp`, `moroccone-chicken.webp`
- **Pizza:** `bone-fire-pizza.webp`, `peperoni-pizza.webp`, `royal-crust-pizza.webp`, `margrita-pizza.webp`, `mallai-boti-pizza.webp`
- **Burger & Sandwich:** `all-american-cheese-burger.webp`, `double-smash-beef-burger.webp`, `butter-milk-burger.webp`, `chicken-petty-burger.webp`, `multi-grain-sandwich.webp`, `club-sandwich.webp`, `steak-mashroom-panini.webp`
- **Chinese:** `thai-cashew-nutt.webp`, `wuhu-special.webp`, `sun-tzu.webp`, `kung-pao.webp`, `chilli-dry.webp`, `hot-garlic.webp`, `red-dragon.webp`, `manchurian.webp`, `black-pepper.webp`, `beef-chilli-dry.webp`
- **Continental Salad:** `thai-crunchy-salad.webp`, `classic-ceaser-salad.webp`
- **Beef Steak:** `bone-marrow-steak.webp`, `brazilian-chimichuri-steak.webp`, `steak-fries-with-bernaise.webp`, `portobello-mushroom-steak.webp`
- **Pasta:** `permezan-alfredo-pasta.webp`, `baked-pene-arabiata.webp`, `fettuccine-alfredo-pasta.webp`

## 5. Configuration Checklist
Update `src/data/siteConfig.js` with verified:
- Street address & Google Maps embed URL
- Phone number & WhatsApp number (international format, digits only)
- Contact email & official opening hours
- Social media links

Replace sample testimonials in `src/data/testimonialsData.js` with verified guest reviews.

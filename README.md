# Blue Ox Cannabis Co. — Website Demo Concepts

Five static demo sites for Blue Ox Cannabis Co. (Detroit Lakes, MN), hosted on GitHub Pages.

| Concept | Path | Vibe |
|---|---|---|
| 1. Lake Country Retro | `/lakeside/` | 1970s Minnesota lake-resort poster, postcard categories |
| 2. Northwoods Lodge | `/northwoods/` | Navy, gold and pine; snowy lodge storefront hero |
| 3. Modern Apothecary | `/modern/` | Cream and cobalt, botanical line art, education-first |
| 4. The Grand Parlor | `/deco/` | 1920s Art Deco: black, gold foil, sunbursts, skyline; all ornament is CSS/SVG. Three pages: home, `shop.html` storefront and `about.html` |
| 5. The Gold Certificate | `/gold/` | Engraved bank-note certificate (direction picked from the Codex mockups in `gold/mockups/`, PR #2). The hero is the engraved plate artwork (`gold/art/`) with real links over its lettering; on phones it switches to a cropped plate plus HTML buttons. Everything below is HTML/CSS/SVG styled to match: guilloché paper, certificate panels, engraved oxblood buttons |
| 6. Simple Launchpad | `/simple/` | Extremely simple single page. Hero: artwork (`simple/img/`) with links to each Flowhub menu category (All Products, Deals, Flower, Preroll, Vapes, Edibles, Concentrates, CBD, Accessories, Apparel). Below it, an ad band: tax included in every advertised price, plus a big Shop Now button. Brand colors #6998b5 and #8ebcd7, with navy #011838 for text and contrast |
| 7. The Blue Certificate | `/bluecert/` | Concept 6's layout and links with Concept 5's styling: the certificate frame, plaques and bell (`bluecert/art/`) are the gold artwork recoloured to the brand blues #6998b5/#8ebcd7 with navy #011838 ink; guilloché, rosettes and engraved buttons from the Gold Certificate. The hero artwork is printed straight onto the plate: `bluecert/art/build/blend_hero.py` turns its parchment white and feathers the edges, and the page draws it with `mix-blend-mode: multiply` |

The root `index.html` is a picker page that links to all five.

## Features (all concepts)
- 21+ age gate (remembered per browser via localStorage)
- Responsive layout with a mobile nav
- Category filtering on a sample menu (concept 3 adds search and a cart drawer)
- Hours, visit, FAQ (MN purchase-limit and consumption notes) and an email signup (demo only)
- Cannabis compliance footer

## Concept 4 storefront (demo)
`deco/shop.html` has search, category tabs, strain filters and sorting over the full menu, a product detail view, a cart that persists per browser and tracks Minnesota daily limits (2 oz flower, 8 g concentrate, 800 mg edible THC), and a reserve-for-pickup checkout (details, review, confirmation). No payment is collected and nothing is sent anywhere. Shared header, footer, cart and checkout live in `deco/deco.js`; styles in `deco/deco.css`.

## Stack
Plain HTML, CSS and JS. One self-contained `index.html` per concept, no build step. Fonts come from Google Fonts.

## Placeholders to replace before going live
- Address, phone, hours, email
- Product names, prices and the promo (concept 3)
- Map embed
- Live menu integration (Dutchie, Jane, Leafly, etc.)
- Final compliance review against Minnesota OCM advertising rules

## Local preview
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Shared data
`assets/menu.js` holds the menu snapshot (88 items from Blue Ox's Flowhub storefront, pulled 2026-11-30) and store facts
(address, phone, hours Mon–Sat 11–7, Flowhub link, OCM license). All five concepts read it, so updating it updates every site.
`assets/photos/` has product photos (Flowhub, NativeCare, Trailhead, Northern Cultivators); `assets/logos/` has Blue Ox and grower logos.

## Live site
Enable GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.
Then: https://redtronguy.github.io/blueox-demo-sites/

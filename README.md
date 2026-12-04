# Blue Ox Cannabis Co. — Website Demo Concepts

Four static demo sites for Blue Ox Cannabis Co. (Detroit Lakes, MN), hosted on GitHub Pages.

| Concept | Path | Vibe |
|---|---|---|
| 1. Lake Country Retro | `/lakeside/` | 1970s Minnesota lake-resort poster, postcard categories |
| 2. Northwoods Lodge | `/northwoods/` | Navy, gold and pine; snowy lodge storefront hero |
| 3. Modern Apothecary | `/modern/` | Cream and cobalt, botanical line art, education-first |
| 4. The Grand Parlor | `/deco/` | 1920s Art Deco: black, gold foil, sunbursts, skyline; all ornament is CSS/SVG |

The root `index.html` is a picker page that links to all four.

## Features (all concepts)
- 21+ age gate (remembered per browser via localStorage)
- Responsive layout with a mobile nav
- Category filtering on a sample menu (concept 3 adds search and a cart drawer)
- Hours, visit, FAQ (MN purchase-limit and consumption notes) and an email signup (demo only)
- Cannabis compliance footer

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
(address, phone, hours Mon–Sat 11–7, Flowhub link, OCM license). All four concepts read it, so updating it updates every site.
`assets/photos/` has product photos (Flowhub, NativeCare, Trailhead, Northern Cultivators); `assets/logos/` has Blue Ox and grower logos.

## Live site
Enable GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.
Then: https://redtronguy.github.io/blueox-demo-sites/

# Blue Ox Cannabis Co. — Website Demo Concepts

Three static demo sites for Blue Ox Cannabis Co. (Detroit Lakes, MN), hosted on GitHub Pages.

| Concept | Path | Vibe |
|---|---|---|
| 1. Lake Country Retro | `/lakeside/` | 1970s Minnesota lake-resort poster with a desktop homepage mockup |
| 2. Northwoods Lodge | `/northwoods/` | Rugged, plaid, slab type. Leans into the blue ox legend |
| 3. Modern / Shop-first | `/modern/` | App-like. Search, cart and order-ahead first |

The root `index.html` is a picker page that links to all three.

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

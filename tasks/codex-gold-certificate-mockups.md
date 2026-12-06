# Task for Codex: mockups for Concept 5, "The Gold Certificate"

**Owner:** Red · **Repo:** `redtronguy/blueox-demo-sites` · **Status:** open

## Goal
Design **3 or 4 distinct homepage mockups** for Concept 5 of the Blue Ox Cannabis Company demo site and render each one to PNG. Red will judge the mockups and pick a direction. The live `gold/index.html` is then rebuilt to match the pick.

This is a design exploration. **Do not change `gold/index.html`, the other concepts, `index.html` or `assets/menu.js`.**

## The client
Blue Ox Cannabis Company, a craft dispensary at 1112 Jackson Ave, Detroit Lakes, MN 56501. Open Mon–Sat 11am–7pm, closed Sunday. Phone (218) 997-9859. Adults 21+ only. Real store facts and an 88-item menu snapshot are in `assets/menu.js` (`window.BLUEOX_STORE`, `window.BLUEOX_MENU`). The logo is `assets/logos/blueox-store-logo.webp` and product photos are in `assets/photos/`.

## The style: Victorian Old West saloon signage + 1920s gold certificate
The look comes from the shop's own door signs: `gold/reference/door-sign-adults-only.webp` and `gold/reference/door-sign-ring-the-bell.webp`. The shop's walls are the robin's-egg blue you can see in those photos.

- **Saloon signage (about 1885):** decorative Tuscan and Clarendon display type with inline hatching, a cream outline and an oxblood drop shadow. Mixed wood-type sizes stacked and centered, a rococo gilt frame with acanthus scrolls, a fleur-de-lis cartouche, ribbon banners and fine flourish dividers.
- **1920s gold certificate (banknote / stock certificate):** precise intaglio engraving with guilloché rosettes, wave-line borders, corner seals and medallions, serial numbers, microtext lines, oversized numerals and a formal symmetrical layout. Gold-certificate orange-gold ink on cream banknote paper.
- **Palette:** aged gilt `#B8913A`/`#7A5A1E`, certificate ink `#D98C1F`, oxblood `#6E1E1A`, brown-black ink `#1F1A14`, banknote cream `#F5EEDB`, parchment `#E8C99A`, robin's-egg blue `#A9CDE6`.

## What went wrong so far (read this)
- `gold/reference/current-v2-gilt-frame-hero.webp` is the current direction: gilt frame, acanthus corners, wax seal, rosettes. The structure is OK, but it reads more "web template" than real printed ephemera.
- `gold/reference/current-v3-hand-drawn-REJECTED.webp` is **rejected**. Red asked for a "hand-drawn" feel and got wobbly, jittered lines and blobby pen flourishes. It **looked like a kid drew it.**
- **What Red actually wants:** it should look like a skilled engraver or sign painter made each certificate by hand. That means **precise, crafted, professional** work: crisp fine-line engraving, confident symmetrical ornament and real gold-leaf sign painting. "Hand made" means masterful, not shaky. No wobble filters, no random jitter, no cartoon flourishes.

## Directions to explore (one mockup each; a 4th of your own is welcome)
1. **Engraved Bank Note:** an American Bank Note Company-style intaglio look. Dense, precise guilloché borders, an engraved vignette of the ox in a medallion, fine cross-hatched shading, counters in the corners, red serial numbers. The most "money" of the set (but see the rule on currency below).
2. **Gilded Saloon Showcard:** reverse-glass gold-leaf lettering and sign-painter craft. Burnished gilt with a crisp outline and shade, a dark or oxblood field with the robin's-egg blue as the room color, and pinstripe scrolls like a real hand-painted pub sign.
3. **Stock Certificate, Refined:** lighter and more editorial. Cream paper, a single elegant engraved border, generous whitespace, very legible, restrained ornament. The most "upscale shop" of the set.
4. *(Optional)* Your own synthesis of the above.

## Each mockup should cover
- The 21+ age gate (based on the "Adults Only" door sign).
- A hero with the certificate concept, the "Blue Ox Cannabis Company" headline and the CTAs "View the Menu" and "Plan a Visit".
- A "Please Ring the Bell" band with hours and phone.
- Category cards (Flower, Live Rosin, Pre-Rolls, Vapes, Edibles, Hemp Drinks, Accessories), product cards from the real menu, grower cards (Northern Cultivators, Trailhead, NativeCare), House Rules (21+ with ID, MN daily limits of 2 oz flower / 8 g concentrate / 800 mg edible THC, consume at home) and a visit/hours section.
- The compliance footer (copy it from `gold/index.html`).

## Deliverables
- `gold/mockups/<direction-slug>/index.html`: a self-contained static mockup per direction (HTML/CSS/SVG, Google Fonts OK, no build step). It can share data via `../../../assets/menu.js`.
- `gold/mockups/renders/<direction-slug>-desktop.png` (1440 px wide, full page) and `<direction-slug>-mobile.png` (390 px wide, full page).
- `gold/mockups/README.md`: one paragraph per direction covering the idea, fonts and palette, plus what you'd refine next.
- Open a PR titled "Concept 5 mockups for review". Don't merge it to `main`.

## Rules
- Ornament should be crisp vector work (SVG / CSS), symmetrical and precise. Use high-quality engraving-style detail, not raster clip art.
- **Not currency.** Borrow the visual language (guilloché, seals, serials) but don't copy any real banknote's layout or portraits, and don't use "United States", "Federal Reserve", dollar denominations or "legal tender" wording.
- No real people's likenesses, and no product imagery beyond what's in `assets/photos/`.
- Keep it accessible: readable body text (16 px or larger), good contrast, mobile layouts that actually work.
- Cannabis advertising: no imagery aimed at minors, no health claims, keep the 21+ messaging and warnings.

# Plate assets

Everything in `gold/art/` is cut from the engraved artwork at
`gold/mockups/engraved-bank-note-image-build/engraving.png` (1487 × 1058).

- `build_hero.py`: `hero.webp`, the full plate with the painted placeholder categories erased. The page sets the real categories in that bar.
- `build_art.py`: `frame.png` (a 9-slice of the plate's own frame, used as `border-image` on every section), the `plaque-*.png` 3-slice used for section headings, and `bell.png`.

```bash
python3 gold/art/build/build_art.py  gold/mockups/engraved-bank-note-image-build/engraving.png gold/art
python3 gold/art/build/build_hero.py gold/mockups/engraved-bank-note-image-build/engraving.png gold/art
```

Hotspot boxes in `gold/index.html` (`data-box="x0,y0,x1,y1"`) are in the artwork's source pixels, measured from the lettering. Nav links use the word bounds plus 16 px on each side and share one height.

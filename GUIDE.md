# Asian Press Website — Maintenance Guide

## Pages
- `index.html` — Combined D2C + B2B homepage, product showcase, presses in motion, heritage/story section, FAQ, and two-step quote builder.
- `press-explore.html` — Interactive scroll-driven Offset Press Cycle diagram (`1-Colour` and `4-Colour CMYK`).
- `quote-confirm.html` — Step 2 quote summary confirmation with WhatsApp & Email dispatch.

## Media Assets
- `assets/ap-logo.png` — Unclipped high-resolution Asian Press monogram emblem.
- `assets/catalog/` — Product category photography (`books.jpg`, `brochures.jpg`, `workbooks.jpg`, `planners.jpg`, `multilingual.jpg`, `trade-sheets.jpg`).
- `assets/presses/` — Real machine photos (`perle-127.jpg`, `perle.jpg`, `newkony-l37.jpg`, `heidelberg-offset.jpg`) and full-HD muted `.mp4` preview clips (`p127-*.mp4`, `clip-*.mp4`, `hd-*.mp4`).

## Customizing Content
- **Heritage / Established Year / Leadership:** Search for `EST. [YEAR]` and `#story` inside `index.html` to plug in exact founding year, founder name, and Managing Director / Proprietor name.
- **Shopfloor Photo:** Replace the `.shopfloor-slot` box inside `index.html` with `<img src="assets/shopfloor.jpg" ... />`.
- **Adding Press Videos / Adjusting Clip Speed:** Add comma-separated `.mp4` paths to `data-video-playlist`, step titles to `data-video-labels`, and playback multipliers to `data-video-speeds`.

## Local Preview & Build
```bash
npm run dev
npm run build
```

# Asian Press Website — Maintenance Guide

## Pages
- `index.html` — Combined D2C + B2B homepage, product showcase, presses in motion, heritage/story section, FAQ, and two-step quote builder.
- `press-explore.html` — Interactive scroll-driven Offset Press Cycle diagram (`1-Colour` and `4-Colour CMYK`).
- `quote-confirm.html` — Step 2 quote summary confirmation with WhatsApp & Email dispatch.

## Media Assets
- `assets/ap-logo.png` — Unclipped high-resolution Asian Press monogram emblem.
- `assets/catalog/` — Product category photography (`books.jpg`, `brochures.jpg`, `workbooks.jpg`, `planners.jpg`, `multilingual.jpg`, `trade-sheets.jpg`).
- `assets/presses/` — Real machine photos (`perle-127.jpg`, `perle.jpg`, `newkony-l37.jpg`, `heidelberg-offset.jpg`) and seamless `720p` muted `.mp4` reels (`perle-127-reel.mp4`, `newkony-l37-reel.mp4`, `heidelberg-reel.mp4`).

## Customizing Content
- **Heritage / Established Year / Leadership:** Check `#story` inside `index.html` (`Est. 1996 · 2 Generations`, `Founder (Late): Aboo Abdullah`, `Managing Director: Abdul Rahman`).
- **Shopfloor Photo:** Replace the `.shopfloor-slot` box inside `index.html` with `<img src="assets/shopfloor.jpg" ... />`.
- **Adding Press Reels:** Set `<video class="press-video" src="..." loop muted playsinline preload="auto">` inside `.press-media` and define `start|end|Label;` timestamps in `data-video-segments`.

## Local Preview & Build
```bash
npm run dev
npm run build
```

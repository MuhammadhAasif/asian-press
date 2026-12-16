# Asian Press — Website Developer & Editing Guide

## 1. Tech Stack Overview
This website uses a lightweight, zero-framework stack designed for speed, easy editing, and instant deployment on **Vercel**, **GitHub Pages**, or **Netlify**:
- **Runtime & Bundler:** Node.js + **Vite** (`package.json`, `vite.config.js`)
- **Markup:** Clean semantic **HTML5** multi-page architecture (6 pages)
- **Styling:** Single modular **CSS3** design system (`css/styles.css`) using CSS custom properties (tokens)
- **Interactivity:** Plain **JavaScript (ES modules)** with zero external JS framework dependencies

---

## 2. Directory Structure

```text
asian-press/
├── index.html              # Homepage (Hero, Scroll Press Cycle, Bento, Split Showcase, Quote, Stories)
├── pressroom.html          # Offset Printing (1C / 4C), Demy / Double Demy / Double Cap & Multilingual Specs
├── bindery.html            # Cover Binding (Soft, Hard, Wiro, Saddle, Section Sewn) & 3-Side Trim
├── templates.html          # Interactive SVG Dieline Generator & Pre-Press Checklist
├── quote.html              # Sheet, Signature, Spine & Weight Estimator + WhatsApp/Email Dispatch
├── about.html              # Workshop Workflow & Tiruchirappalli Contact Info
│
├── css/
│   └── styles.css          # All colors, typography, layout, Bento cards & responsive breakpoints (9:16–21:9)
│
├── js/
│   ├── data.js             # ★ CENTRAL CONTENT FILE (Contact info, Heritage, Photo paths, Specs)
│   ├── layout.js           # Shared Header, Geo-Location Bar, Search Modal, Photo Hydrator & Footer
│   └── press-simulator.js  # Scroll-driven 4-Unit CMYK / 1-Colour Offset Press cutaway SVG
│
├── public/
│   └── assets/
│       ├── ap-logo.png     # Transparent AP emblem (served at /assets/ap-logo.png)
│       └── photos/         # ★ DROP YOUR REAL PRESSROOM & BOOK PHOTOS HERE
│
├── figma-tokens.json       # Design tokens synced with Figma
├── package.json            # npm scripts (dev, build, preview)
└── vite.config.js          # Multi-page Vite build entry configuration
```

---

## 3. How to Add or Change Images (No HTML Edits Needed)
1. Save your `.jpg`, `.png`, or `.webp` photos inside **`public/assets/photos/`** (for example: `public/assets/photos/hero.jpg`).
2. Open **`js/data.js`** and find `ASIAN_PRESS.images`.
3. Paste the path next to the slot name:
   ```js
   images: {
     hero: "assets/photos/hero.jpg",
     splitOffset: "assets/photos/offset-press.jpg",
     bentoBinding: "assets/photos/hardcover.jpg",
     // ...leave any slot as "" to keep the clean studio placeholder
   }
   ```
`js/layout.js` (`hydratePhotoSlots()`) automatically replaces the placeholder frame with your photo across the site.

---

## 4. Where to Change Common Content
- **Founding Year, Founder Name & Quote:** `js/data.js` → `ASIAN_PRESS.heritage`
- **Phone, WhatsApp, Email & Address:** `js/data.js` → `ASIAN_PRESS.brand`
- **Paper Sizes, Folding & Binding Specs:** `js/data.js` → `sheetSizes`, `bindingMethods`, `printLanguages`
- **Brand Colors & Fonts:** `css/styles.css` → `:root { --ap-indigo: #0E0A6B; --ap-magenta: #FF008C; ... }`
- **Header Navigation & Footer Links:** `js/layout.js`

---

## 5. Local Commands & Deployment
```bash
# 1. Start local preview server (http://localhost:8123)
npm run dev

# 2. Build production bundle into dist/
npm run build

# 3. Push updates to GitHub (auto-deploys if connected to Vercel / GitHub Pages)
git add .
git commit -m "Update photos and copy"
git push
```

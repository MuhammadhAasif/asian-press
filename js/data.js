/**
 * ASIAN PRESS — Central Specification & Business Data
 * Edit HERITAGE fields below whenever you are ready to add your
 * founding year, founder name, and exact press machine models.
 */

window.ASIAN_PRESS = {
  brand: {
    name: "Asian Press",
    shortName: "AP",
    tagline: "All you need in one place",
    address: "33/68, Kiledhar Street, Tiruchirappalli - 620 002",
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    pincode: "620002",
    phoneLandline: "0431-2700888",
    phoneDisplay: "2700888",
    cells: ["89254 97313", "93451 54415"],
    whatsappNumber: "918925497313",
    email: "asiantry2@gmail.com",
    logoPath: "assets/ap-logo.png",
    logoFallbackPath: "assets/ap-logo-raw.jpg"
  },

  /**
   * Centralized Photo Map
   * Drop your .jpg/.png/.webp files into public/assets/photos/
   * and set the path below (e.g. "assets/photos/hero.jpg") to replace placeholders.
   */
  images: {
    hero: "",
    splitOffset: "",
    splitFolding: "",
    splitBookMaking: "",
    splitBinding: "",
    splitAll: "",
    bentoOffset: "",
    bentoFolding: "",
    bentoTrimming: "",
    bentoBinding: "",
    quoteWorkshop: "",
    pressroomMono: "",
    pressroomCmyk: "",
    binderyTrim: "",
    aboutWorkshop: ""
  },

  /**
   * Editable Heritage & Machine Profile
   * Update these strings anytime to populate the About page & Quote block.
   */
  heritage: {
    establishedYear: "Tiruchirappalli", // e.g. "Est. 1984" when ready
    founderName: "Asian Press, Tiruchirappalli", // e.g. "Founder Name"
    quoteText:
      "\"EVERY SHEET ENTERS WITH PURPOSE — CALIBRATED INK, TRUE PLATE-TO-BLANKET TRANSFER, CRISP FOLDING, AND BINDING BUILT TO OUTLAST THE EDITION.\"",
    machinesSlotNote: "Offset Press & Bindery Lineup — Add machine models in js/data.js"
  },

  regions: {
    trichy_tn: {
      id: "trichy_tn",
      label: "Tiruchirappalli & Tamil Nadu (India)",
      shortLabel: "Tiruchirappalli / TN",
      unitNote: "Standard Demy, Double Demy & Double Cap sheets · Local press pickup & TN courier",
      suggestedLanguages: ["Tamil", "English", "Tamil + English Bilingual", "Sanskrit / Grantha"],
      dispatchNote: "Direct workshop pickup at Kiledhar Street, Tiruchirappalli or same-day Tamil Nadu transport."
    },
    india_national: {
      id: "india_national",
      label: "Rest of India (Pan-India)",
      shortLabel: "Pan-India",
      unitNote: "Indian Commercial Sheets (Demy, D/Demy, Double Cap) · Bulk parcel & freight dispatch",
      suggestedLanguages: ["English", "Hindi", "Tamil", "Malayalam", "Telugu", "Kannada", "Urdu / Arabic"],
      dispatchNote: "Moisture-wrapped pallet/bundle dispatch across India via surface transport & courier."
    },
    international: {
      id: "international",
      label: "International / Export Print",
      shortLabel: "International",
      unitNote: "Dual Inch & Metric (mm) specs · Custom export packaging & air/sea freight coordination",
      suggestedLanguages: ["English", "Arabic", "Tamil", "Malay / Indonesian", "Multi-Language Edition"],
      dispatchNote: "Export-grade shrink-wrapped cartons with ISO & commercial sheet conversion support."
    }
  },

  printLanguages: [
    "English",
    "Tamil (தமிழ்)",
    "Tamil + English Bilingual",
    "Hindi (हिन्दी)",
    "Arabic (العربية)",
    "Sanskrit / Devanagari",
    "Malayalam (മലയാളം)",
    "Telugu (తెలుగు)",
    "Kannada (ಕನ್ನಡ)",
    "Urdu (اردو)",
    "Other / Multi-Script Edition"
  ],

  illustrationTypes: [
    "Text & Typography Only",
    "Line Art, Technical Diagrams & Vector Illustrations",
    "Halftone Black & White Photography",
    "Full-Colour Illustrations & Editorial Artwork",
    "Mixed Text, Charts, Equations & Colour Plates"
  ],

  sheetSizes: [
    {
      id: "demy",
      name: "Demy",
      altNames: "Dimmy / Standard Demy",
      inches: "17.5\" × 22.5\" (up to 18\" × 23\")",
      mm: "445 × 572 mm (up to 457 × 584 mm)",
      widthMm: 457,
      heightMm: 584,
      gripperMm: 12,
      maxPrintAreaMm: "435 × 560 mm",
      typicalUse: "Textbooks, 1/8 Demy novels (~5.5\" × 8.5\"), institutional journals, single-colour & 4-colour brochures.",
      foldedSizes: [
        { sig: "4pp (1 Fold)", trimmed: "11.0\" × 17.0\"" },
        { sig: "8pp (2 Folds)", trimmed: "8.5\" × 11.0\"" },
        { sig: "16pp (3 Folds)", trimmed: "5.5\" × 8.5\" (1/8 Demy)" },
        { sig: "32pp (4 Folds)", trimmed: "4.25\" × 5.5\" (Pocket 1/16)" }
      ]
    },
    {
      id: "double_demy",
      name: "Double Demy",
      altNames: "D/Dimmy / D-Demy",
      inches: "22.5\" × 35\" (up to 23\" × 36\")",
      mm: "572 × 889 mm (up to 584 × 914 mm)",
      widthMm: 584,
      heightMm: 914,
      gripperMm: 14,
      maxPrintAreaMm: "560 × 886 mm",
      typicalUse: "High-volume book publishing, 16pp/32pp machine signatures, gatefold brochures, annual reports, catalogs.",
      foldedSizes: [
        { sig: "8pp (2 Folds)", trimmed: "11.0\" × 17.0\"" },
        { sig: "16pp (3 Folds)", trimmed: "8.5\" × 11.0\" (A4/Demy Quarto)" },
        { sig: "32pp (4 Folds)", trimmed: "5.5\" × 8.5\" (1/8 Demy Book)" }
      ]
    },
    {
      id: "double_cap",
      name: "Double Cap",
      altNames: "Double Foolscap",
      inches: "17\" × 27\"",
      mm: "432 × 686 mm",
      widthMm: 432,
      heightMm: 686,
      gripperMm: 12,
      maxPrintAreaMm: "410 × 662 mm",
      typicalUse: "Registers, ledgers, academic workbooks, multi-fold pamphlets, booklets, forms & ruled editions.",
      foldedSizes: [
        { sig: "4pp (1 Fold)", trimmed: "13.25\" × 16.5\"" },
        { sig: "8pp (2 Folds)", trimmed: "8.25\" × 13.25\" (Foolscap Folio)" },
        { sig: "16pp (3 Folds)", trimmed: "6.5\" × 8.25\" (1/8 Cap)" }
      ]
    }
  ],

  pressStages: [
    {
      code: "[A]",
      title: "Paper Entering (Feed Board)",
      short: "Sheet Intake",
      detail:
        "Blank Demy, Double Demy, or Double Cap sheets feed from the pile onto the feed board and register cleanly into the first Impression Cylinder grippers.",
      spec: "Tolerance: ±0.05 mm · Gripper Margin: 12–14 mm"
    },
    {
      code: "[B]",
      title: "Ink & Dampening Units",
      short: "C·M·Y·K Inks",
      detail:
        "Each printing tower meters ink and dampening solution — either a single Black/Pantone unit or four dedicated Cyan, Magenta, Yellow, and Black units.",
      spec: "Modes: 1-Colour Unit or 4-Tower CMYK"
    },
    {
      code: "[C]",
      title: "Plate Cylinders (Image Carriers)",
      short: "PS / CTP Plates",
      detail:
        "Right-reading aluminium plates carry sharp multilingual typography and 175–200 LPI halftones, transferring ink downward onto each Offset Blanket.",
      spec: "Resolution: 175–200 LPI · Any Script & Artwork"
    },
    {
      code: "[D]",
      title: "Offset Blankets (Plate → Blanket Mesh)",
      short: "Blanket Mesh",
      detail:
        "Rubber offset blankets mesh against each Plate Cylinder above, picking up a crisp wrong-reading ink image ready to kiss the paper below.",
      spec: "Offset Transfer: Plate → Rubber Blanket"
    },
    {
      code: "[E]",
      title: "Impression Side Nip (Paper Printing)",
      short: "Impression Nip",
      detail:
        "Carried on the Impression Cylinders underneath the blankets, the sheet passes through each Blanket-to-Impression nip — layering C, M, Y, and K in one pass.",
      spec: "Stock Range: 60 GSM Maplitho to 350 GSM Card"
    },
    {
      code: "[F]",
      title: "Sheet Exiting (Delivery Stack)",
      short: "Delivery Exit",
      detail:
        "Chain grippers carry the fully printed sheet from the final Impression Cylinder onto the delivery pile, ready for folding, trimming, and binding.",
      spec: "Next Stage: 4pp–32pp Folding & Bindery"
    }
  ],

  splitShowcase: [
    {
      id: "offset",
      label: "OFFSET PRINTING",
      tag: "1-COLOUR & 4-COLOUR CMYK",
      headline: "High-definition lithography for books, brochures & commercial editions.",
      summary:
        "Sharp text in any language paired with crisp illustrations, halftones, and process colour across 60–350 GSM stocks.",
      specs: ["Single Colour (Black / Spot Pantone)", "Multicolour (4-Colour CMYK)", "Any Script & Illustration Artwork"],
      photoKey: "splitOffset",
      photoSlot: "PHOTO SLOT 01 — Offset Press Cylinders & Printed Sheets (4:3)",
      href: "pressroom.html"
    },
    {
      id: "folding",
      label: "SIGNATURE FOLDING",
      tag: "DEMY · DOUBLE DEMY · DOUBLE CAP",
      headline: "Square, crisp signatures folded from press sheet to book block.",
      summary:
        "Precision buckle and knife folding across Demy, Double Demy, and Double Cap formats into 4pp, 8pp, 16pp, and 32pp sections.",
      specs: ["Demy (17.5\"×22.5\" / 18\"×23\")", "Double Demy (22.5\"×35\" / 23\"×36\")", "Double Cap (17\"×27\") · 4pp to 32pp"],
      photoKey: "splitFolding",
      photoSlot: "PHOTO SLOT 02 — Folded Signatures & Paper Stacks (4:3)",
      href: "pressroom.html#folding"
    },
    {
      id: "bookmaking",
      label: "BOOK MAKING",
      tag: "COLLATING · SEWING · 3-SIDE TRIM",
      headline: "Complete edition assembly from raw signatures to clean-edged blocks.",
      summary:
        "Gathering, section sewing, spine milling, and three-side hydraulic guillotine trimming for razor-straight book edges.",
      specs: ["Signature Gathering & Section Sewing", "3-Side Hydraulic Guillotine Trimming", "Creasing, Scoring & Gatefolds"],
      photoKey: "splitBookMaking",
      photoSlot: "PHOTO SLOT 03 — Trimmed Book Blocks & Guillotine Edge (4:3)",
      href: "bindery.html"
    },
    {
      id: "binding",
      label: "COVER BINDING",
      tag: "SOFT · HARD · WIRO · CENTER-PIN",
      headline: "Durable cover architecture engineered for daily handling.",
      summary:
        "From flexible PUR/EVA softcovers and cloth-wrapped hardbound cases to lay-flat Wiro spirals and saddle-stitched brochures.",
      specs: ["Softcover (Perfect Bound PUR / EVA)", "Hardcover (Case Bound / Board & Cloth)", "Wiro, Spiral & Saddle Stitch"],
      photoKey: "splitBinding",
      photoSlot: "PHOTO SLOT 04 — Softcover, Hardcover & Wiro Bound Editions (4:3)",
      href: "bindery.html#binding-types"
    },
    {
      id: "all",
      label: "ALL SERVICES",
      tag: "PRE-PRESS TO PACKED CARTONS",
      headline: "Everything under one roof at Kiledhar Street, Tiruchirappalli.",
      summary:
        "Download press-sheet dielines, run an instant sheet & spine estimator, or dispatch your job spec directly to our press team.",
      specs: ["Downloadable Demy / D-Demy / D-Cap Dielines", "Instant Sheet & Spine Width Estimator", "Direct WhatsApp & Email Dispatch"],
      photoKey: "splitAll",
      photoSlot: "PHOTO SLOT 05 — Asian Press Workshop Overview (4:3)",
      href: "quote.html"
    }
  ],

  sheetCallouts: [
    {
      code: "[A]",
      title: "PRESS SHEET FORMAT",
      spec: "Demy / D-Demy / D-Cap",
      detail: "17.5\"×22.5\", 22.5\"×35\", or 17\"×27\" stock with 12–14 mm gripper edge."
    },
    {
      code: "[B]",
      title: "MULTILINGUAL & ART PLATES",
      spec: "Any Script + 300 DPI",
      detail: "Tamil, English, Hindi, Arabic & complex illustrations with crisp 175–200 LPI screening."
    },
    {
      code: "[C]",
      title: "SIGNATURE FOLDING",
      spec: "4pp / 8pp / 16pp / 32pp",
      detail: "Pre-scored grain-aligned folds keeping page creep and folio alignment tight."
    },
    {
      code: "[D]",
      title: "COVER & SPINE BINDING",
      spec: "Soft / Hard / Wiro",
      detail: "Calculated spine bulk + creasing, PUR/EVA adhesive, case board, or wire-O punch."
    },
    {
      code: "[E]",
      title: "3-SIDE GUILLOTINE TRIM",
      spec: "3 mm Bleed Allowance",
      detail: "Head, foot, and fore-edge trimmed clean after binding for flush studio finish."
    }
  ],

  bindingMethods: [
    {
      id: "softcover",
      name: "Softcover (Perfect Binding)",
      code: "BND-01",
      badge: "BOOKS & CATALOGS",
      summary:
        "Flexible wrap-around card cover (250–350 GSM) laminated matte or gloss, milled and spine-bound with high-strength EVA or PUR adhesive.",
      bestFor: "Novels, textbooks, annual reports, thick brochures (48–800+ pages).",
      specs: ["Cover: 250–350 GSM Art Card", "Finish: Matte / Gloss Lamination + Spine Crease", "Adhesive: Hot-Melt EVA or PUR"]
    },
    {
      id: "hardcover",
      name: "Hardcover (Case Binding)",
      code: "BND-02",
      badge: "ARCHIVAL EDITIONS",
      summary:
        "Section-sewn text block cased into rigid greyboard (1.5–3.0 mm) wrapped in printed laminated paper, book cloth, or textured buckram with endpapers.",
      bestFor: "Commemorative volumes, encyclopedias, religious texts, hardcover diaries.",
      specs: ["Block: Thread Section-Sewn", "Board: 1.5 mm – 3.0 mm Rigid Greyboard", "Endpapers & Head/Tail Bands Optional"]
    },
    {
      id: "wiro",
      name: "Wiro & Spiral Binding",
      code: "BND-03",
      badge: "LAY-FLAT 360°",
      summary:
        "Twin-loop metal wire-O or PVC spiral coil binding that opens completely flat or folds 360° back-to-back without cracking the spine.",
      bestFor: "Training manuals, planners, notebooks, technical reference guides, calendars.",
      specs: ["Double-Loop Wire-O (Black / White / Silver)", "3:1 or 2:1 Pitch Punching", "Optional Polypropylene Frost Cover"]
    },
    {
      id: "saddle",
      name: "Saddle Stitch (Center-Pin)",
      code: "BND-04",
      badge: "BROCHURES & BOOKLETS",
      summary:
        "Nested folded signatures stapled neatly along the center spine with twin wire stitches and trimmed square on three sides.",
      bestFor: "Brochures, company profiles, event souvenirs, booklets (8–64 pages).",
      specs: ["Page Count: Multiples of 4pp", "Wire: Dual Rust-Resistant Staples", "Fast Turnaround · Cost-Effective"]
    },
    {
      id: "section_sewn",
      name: "Section Sewing (Thread Sewn)",
      code: "BND-05",
      badge: "HIGH DURABILITY",
      summary:
        "Each folded signature is stitched through the fold with archival cotton/nylon thread before softcover or hardcover casing.",
      bestFor: "Heavy textbooks, dictionaries, reference books opened repeatedly.",
      specs: ["Zero Page Pull-Out", "Opens Wider Than Mill-Only Binding", "Pairs With Soft or Hard Covers"]
    },
    {
      id: "trimming",
      name: "3-Side Trimming & Finishing",
      code: "FIN-06",
      badge: "PRECISION POST-PRESS",
      summary:
        "Hydraulic programmable guillotine trimming on head, foot, and fore-edge, alongside thermal lamination, creasing, perforating, and folding.",
      bestFor: "Every bound book, brochure, flyer, and custom folded insert.",
      specs: ["Hydraulic 3-Side Trimming", "Matte / Gloss Thermal Lamination", "Creasing, Scoring & Packaging"]
    }
  ]
};

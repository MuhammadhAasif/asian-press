/**
 * ASIAN PRESS — Shared Shell: Geo-Location Bar, Apple Nav, Search Modal, Giant Footer
 */

(function () {
  const STORAGE_KEY_REGION = "asian_press_region";
  const STORAGE_KEY_CONFIRMED = "asian_press_region_confirmed";

  function detectDefaultRegion() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      const lang = (navigator.language || "").toLowerCase();
      if (lang.startsWith("ta") || tz === "Asia/Kolkata" || tz === "Asia/Calcutta") {
        // Default local bias for Trichy / Tamil Nadu when IST or Tamil locale detected
        return lang.startsWith("ta") ? "trichy_tn" : "trichy_tn";
      }
      return "international";
    } catch (e) {
      return "trichy_tn";
    }
  }

  window.getAsianPressRegion = function () {
    const saved = localStorage.getItem(STORAGE_KEY_REGION);
    const regions = window.ASIAN_PRESS.regions;
    if (saved && regions[saved]) return regions[saved];
    const detected = detectDefaultRegion();
    return regions[detected] || regions.trichy_tn;
  };

  window.setAsianPressRegion = function (regionId, confirm) {
    if (!window.ASIAN_PRESS.regions[regionId]) return;
    localStorage.setItem(STORAGE_KEY_REGION, regionId);
    if (confirm) localStorage.setItem(STORAGE_KEY_CONFIRMED, "1");
    window.dispatchEvent(new CustomEvent("ap:region-change", { detail: window.ASIAN_PRESS.regions[regionId] }));
    updateRegionReadouts();
  };

  window.showToast = function (msg) {
    let toast = document.getElementById("ap-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "ap-toast";
      toast.className = "ap-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
  };

  function updateRegionReadouts() {
    const region = window.getAsianPressRegion();
    document.querySelectorAll("[data-region-label]").forEach((el) => {
      el.textContent = region.shortLabel;
    });
    document.querySelectorAll("[data-region-unit]").forEach((el) => {
      el.textContent = region.unitNote;
    });
    document.querySelectorAll("[data-region-dispatch]").forEach((el) => {
      el.textContent = region.dispatchNote;
    });
  }

  function renderHeader() {
    const data = window.ASIAN_PRESS;
    const currentPage = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const activeRegion = window.getAsianPressRegion();
    const isConfirmed = localStorage.getItem(STORAGE_KEY_CONFIRMED) === "1";

    const headerMount = document.getElementById("site-header-mount");
    if (!headerMount) return;

    const regionOptionsHtml = Object.values(data.regions)
      .map(
        (r) =>
          `<option value="${r.id}" ${r.id === activeRegion.id ? "selected" : ""}>${r.label}</option>`
      )
      .join("");

    headerMount.innerHTML = `
      <!-- Apple-style Geo-Location Preference Bar -->
      <div class="region-bar ${isConfirmed ? "is-hidden" : ""}" id="ap-region-bar" role="region" aria-label="Regional preferences">
        <div class="region-bar-inner">
          <div class="region-bar-copy">
            <span>📍</span>
            <span>Choose your location to tailor sheet standards, dispatch notes &amp; print-matter language presets (English UI):</span>
          </div>
          <div class="region-bar-controls">
            <select class="region-select" id="ap-region-select" aria-label="Select region">
              ${regionOptionsHtml}
            </select>
            <button type="button" class="region-confirm-btn" id="ap-region-confirm">Confirm</button>
            <button type="button" class="region-dismiss-btn" id="ap-region-dismiss" aria-label="Dismiss location bar">×</button>
          </div>
        </div>
      </div>

      <!-- Sticky Apple-Style Navigation -->
      <header class="site-header">
        <div class="nav-inner">
          <a href="index.html" class="nav-brand" aria-label="Asian Press Home">
            <div class="nav-logo-wrap">
              <img src="${data.brand.logoPath}" onerror="this.src='${data.brand.logoFallbackPath}'" alt="Asian Press AP Logo" />
            </div>
          </a>

          <ul class="nav-links">
            <li class="nav-item">
              <a href="index.html" class="nav-link ${currentPage === "index.html" || currentPage === "" ? "is-active" : ""}">Overview</a>
            </li>
            <li class="nav-item">
              <a href="pressroom.html" class="nav-link ${currentPage === "pressroom.html" ? "is-active" : ""}">Pressroom ▾</a>
              <div class="nav-dropdown">
                <div class="nav-dropdown-label">Offset &amp; Paper</div>
                <a href="pressroom.html#offset-printing">1-Colour &amp; 4-Colour CMYK</a>
                <a href="pressroom.html#sheet-sizes">Demy, Double Demy &amp; Double Cap</a>
                <a href="pressroom.html#folding">Signature Folding (4pp–32pp)</a>
                <a href="pressroom.html#multilingual">All Languages &amp; Illustrations</a>
              </div>
            </li>
            <li class="nav-item">
              <a href="bindery.html" class="nav-link ${currentPage === "bindery.html" ? "is-active" : ""}">Bindery ▾</a>
              <div class="nav-dropdown">
                <div class="nav-dropdown-label">Book Making &amp; Covers</div>
                <a href="bindery.html#binding-types">Softcover (Perfect Bound)</a>
                <a href="bindery.html#binding-types">Hardcover (Case Bound)</a>
                <a href="bindery.html#binding-types">Wiro, Spiral &amp; Saddle Stitch</a>
                <a href="bindery.html#trimming">3-Side Hydraulic Trimming</a>
              </div>
            </li>
            <li class="nav-item">
              <a href="templates.html" class="nav-link ${currentPage === "templates.html" ? "is-active" : ""}">Templates</a>
            </li>
            <li class="nav-item">
              <a href="about.html" class="nav-link ${currentPage === "about.html" ? "is-active" : ""}">About</a>
            </li>
          </ul>

          <div class="nav-actions">
            <button type="button" class="nav-icon-btn" id="ap-region-pill" title="Change geographical preference">
              🌐 <span data-region-label>${activeRegion.shortLabel}</span>
            </button>
            <button type="button" class="nav-icon-btn" id="ap-search-open" aria-label="Search specs">
              ⌕ Search
            </button>
            <a href="quote.html" class="nav-cta-pill">Get Quote</a>
            <button type="button" class="mobile-menu-btn" id="ap-mobile-toggle" aria-label="Toggle menu">Menu</button>
          </div>
        </div>

        <div class="mobile-drawer" id="ap-mobile-drawer">
          <a href="index.html">Overview</a>
          <a href="pressroom.html">Pressroom — Offset, Sheet Sizes &amp; Folding</a>
          <a href="bindery.html">Bindery — Soft, Hard, Wiro &amp; Trimming</a>
          <a href="templates.html">Pre-Press &amp; Downloadable Templates</a>
          <a href="quote.html">Interactive Quote &amp; Sheet Estimator</a>
          <a href="about.html">About Asian Press &amp; Contact</a>
        </div>
      </header>

      <!-- Quick Spec Search Modal -->
      <div class="search-modal-backdrop" id="ap-search-modal" aria-hidden="true">
        <div class="search-modal" role="dialog" aria-label="Search Asian Press capabilities">
          <div class="search-input-wrap">
            <span>⌕</span>
            <input type="text" id="ap-search-input" placeholder="Search Demy, Double Cap, Hardcover, Wiro, CMYK, Tamil, Spine..." />
            <button type="button" class="region-dismiss-btn" id="ap-search-close">×</button>
          </div>
          <div class="search-results" id="ap-search-results"></div>
        </div>
      </div>
    `;

    // Bind region controls
    const regionBar = document.getElementById("ap-region-bar");
    const regionSelect = document.getElementById("ap-region-select");
    document.getElementById("ap-region-confirm").addEventListener("click", () => {
      window.setAsianPressRegion(regionSelect.value, true);
      regionBar.classList.add("is-hidden");
      window.showToast("Region preference saved: " + window.getAsianPressRegion().shortLabel);
    });
    document.getElementById("ap-region-dismiss").addEventListener("click", () => {
      localStorage.setItem(STORAGE_KEY_CONFIRMED, "1");
      regionBar.classList.add("is-hidden");
    });
    document.getElementById("ap-region-pill").addEventListener("click", () => {
      regionBar.classList.toggle("is-hidden");
    });

    // Mobile drawer
    document.getElementById("ap-mobile-toggle").addEventListener("click", () => {
      document.getElementById("ap-mobile-drawer").classList.toggle("is-open");
    });

    // Search Modal
    const modal = document.getElementById("ap-search-modal");
    const searchInput = document.getElementById("ap-search-input");
    const resultsBox = document.getElementById("ap-search-results");
    const searchCatalog = [
      { title: "Scroll-Driven Offset Press Cutaway (Feed → Blanket → Exit)", tag: "Pressroom", href: "index.html#press-simulator" },
      { title: "Single-Colour & 4-Colour CMYK Offset Printing", tag: "Pressroom", href: "pressroom.html#offset-printing" },
      { title: "Demy (17.5\"×22.5\" / 18\"×23\") Sheet Specs & Folds", tag: "Paper", href: "pressroom.html#sheet-sizes" },
      { title: "Double Demy (22.5\"×35\" / 23\"×36\") Book Signatures", tag: "Paper", href: "pressroom.html#sheet-sizes" },
      { title: "Double Cap / Foolscap (17\"×27\") Sheets", tag: "Paper", href: "pressroom.html#sheet-sizes" },
      { title: "All Languages & Illustrations Printing (Tamil, English, Hindi, Arabic...)", tag: "Multilingual", href: "pressroom.html#multilingual" },
      { title: "Softcover Perfect Binding (EVA / PUR)", tag: "Bindery", href: "bindery.html#binding-types" },
      { title: "Hardcover Case Binding & Section Sewing", tag: "Bindery", href: "bindery.html#binding-types" },
      { title: "Wiro, Spiral & Saddle Stitch Center-Pin", tag: "Bindery", href: "bindery.html#binding-types" },
      { title: "3-Side Hydraulic Guillotine Trimming", tag: "Finishing", href: "bindery.html#trimming" },
      { title: "Downloadable Demy / Double Demy / Double Cap SVG Templates", tag: "Templates", href: "templates.html" },
      { title: "Quote & Sheet / Spine Width Estimator", tag: "Quote", href: "quote.html" },
      { title: "Workshop Address & Contact (Kiledhar Street, Trichy)", tag: "Contact", href: "about.html" }
    ];

    function renderSearch(query) {
      const q = (query || "").trim().toLowerCase();
      const filtered = q
        ? searchCatalog.filter((item) => item.title.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q))
        : searchCatalog.slice(0, 7);
      resultsBox.innerHTML = filtered.length
        ? filtered
            .map(
              (item) => `
            <a class="search-result-item" href="${item.href}">
              <span>${item.title}</span>
              <span class="spec-chip">${item.tag}</span>
            </a>`
            )
            .join("")
        : `<p style="padding:12px;color:#76767C;font-size:13px;">No matching specs found. Try "Demy", "Hardcover", or "Quote".</p>`;
    }

    document.getElementById("ap-search-open").addEventListener("click", () => {
      modal.classList.add("is-open");
      renderSearch("");
      setTimeout(() => searchInput.focus(), 50);
    });
    document.getElementById("ap-search-close").addEventListener("click", () => modal.classList.remove("is-open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("is-open");
    });
    searchInput.addEventListener("input", (e) => renderSearch(e.target.value));
  }

  function renderFooter() {
    const data = window.ASIAN_PRESS;
    const footerMount = document.getElementById("site-footer-mount");
    if (!footerMount) return;

    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inquiry-bar">
          <div class="container footer-inquiry-inner">
            <form class="footer-inquiry-form" id="ap-footer-callback-form">
              <input type="text" id="ap-footer-quick-note" placeholder="Phone, email, or job spec (e.g. 1,000 Demy books)..." required />
              <button type="submit" class="btn-pill btn-pill-outline-light" style="padding:8px 16px;font-size:12px;white-space:nowrap;flex-shrink:0;">SEND TO WHATSAPP</button>
            </form>
            <div style="font-family:var(--font-mono);font-size:11.5px;color:rgba(255,255,255,0.65);">
              Region: <strong data-region-label style="color:#fff;"></strong>
            </div>
          </div>
        </div>

        <div class="container">
          <div class="footer-giant-wordmark">Asian Press</div>

          <div class="footer-columns">
            <div>
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
                <img src="${data.brand.logoPath}" onerror="this.src='${data.brand.logoFallbackPath}'" alt="AP Seal" style="width:44px;height:44px;border-radius:50%;background:#fff;" />
                <div>
                  <div style="font-weight:700;font-size:15px;">${data.brand.name}</div>
                  <div style="font-family:var(--font-serif);font-style:italic;font-size:13px;color:var(--ap-magenta-soft);">${data.brand.tagline}</div>
                </div>
              </div>
              <p style="font-size:13px;color:rgba(255,255,255,0.72);line-height:1.6;margin:0 0 10px;">
                ${data.brand.address}
              </p>
              <p style="font-family:var(--font-mono);font-size:12px;color:rgba(255,255,255,0.85);margin:0;">
                Ph: ${data.brand.phoneLandline}<br/>
                Cell: +91 ${data.brand.cells.join(" / +91 ")}<br/>
                Email: ${data.brand.email}
              </p>
            </div>

            <div>
              <h4 class="footer-col-title">Pressroom</h4>
              <ul class="footer-links">
                <li><a href="pressroom.html#offset-printing">Single-Colour Offset</a></li>
                <li><a href="pressroom.html#offset-printing">4-Colour CMYK Offset</a></li>
                <li><a href="pressroom.html#sheet-sizes">Demy &amp; Double Demy</a></li>
                <li><a href="pressroom.html#sheet-sizes">Double Cap Sheets</a></li>
                <li><a href="pressroom.html#multilingual">All Languages &amp; Art</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-col-title">Bindery</h4>
              <ul class="footer-links">
                <li><a href="bindery.html#binding-types">Softcover (Perfect Bound)</a></li>
                <li><a href="bindery.html#binding-types">Hardcover (Case Bound)</a></li>
                <li><a href="bindery.html#binding-types">Wiro &amp; Spiral Binding</a></li>
                <li><a href="bindery.html#binding-types">Saddle Stitch &amp; Sewing</a></li>
                <li><a href="bindery.html#trimming">3-Side Hydraulic Trim</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-col-title">Tools &amp; Specs</h4>
              <ul class="footer-links">
                <li><a href="index.html#press-simulator">Press Mechanism Sim</a></li>
                <li><a href="templates.html">Downloadable Dielines</a></li>
                <li><a href="templates.html#checklist">Pre-Press Checklist</a></li>
                <li><a href="quote.html">Sheet &amp; Spine Estimator</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-col-title">Connect</h4>
              <ul class="footer-links">
                <li><a href="https://wa.me/${data.brand.whatsappNumber}" target="_blank" rel="noopener">WhatsApp: 89254 97313</a></li>
                <li><a href="tel:+919345154415">Call: 93451 54415</a></li>
                <li><a href="tel:04312700888">Landline: 0431-2700888</a></li>
                <li><a href="mailto:${data.brand.email}">${data.brand.email}</a></li>
                <li><a href="about.html">Workshop &amp; Heritage</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} Asian Press, Tiruchirappalli. All rights reserved.</span>
            <span data-region-unit></span>
          </div>
        </div>
      </footer>
    `;

    document.getElementById("ap-footer-callback-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const note = document.getElementById("ap-footer-quick-note").value.trim();
      if (!note) return;
      const msg = encodeURIComponent(`Hello Asian Press, quick inquiry (${window.getAsianPressRegion().shortLabel}): ${note}`);
      window.open(`https://wa.me/${data.brand.whatsappNumber}?text=${msg}`, "_blank", "noopener");
      window.showToast("Opening WhatsApp with your inquiry...");
    });
  }

  window.hydratePhotoSlots = function () {
    const imgs = (window.ASIAN_PRESS && window.ASIAN_PRESS.images) || {};
    document.querySelectorAll("[data-photo-slot]").forEach((el) => {
      const key = el.getAttribute("data-photo-slot");
      const src = imgs[key];
      if (src) {
        el.classList.add("has-photo");
        el.innerHTML = `<img src="${src}" alt="Asian Press — ${key}" loading="lazy" />`;
      }
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    updateRegionReadouts();
    window.hydratePhotoSlots();
  });
})();

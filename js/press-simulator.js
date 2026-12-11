/**
 * ASIAN PRESS — Seamless Borderless Scroll-Driven Offset Press Cutaway
 * Mechanically accurate geometry:
 * - 4-Colour CMYK renders 4 inline printing units (C -> M -> Y -> K) with transfer drums
 * - 1-Colour renders 1 printing unit (Black / Spot)
 * - Paper always enters onto the Impression Cylinder side (BOTTOM nip of Blanket Cylinder)
 *   and exits cleanly from the final Impression Cylinder to the delivery pile.
 */

(function () {
  window.initPressSimulator = function (mountId) {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    const stages = window.ASIAN_PRESS.pressStages;
    let colorMode = "cmyk"; // 'cmyk' | 'mono'
    let lastProgress = 0;

    const cmykUnits = [
      { code: "C", name: "CYAN", color: "#00AEEF", plateTint: "#D9F2FC", x: 245 },
      { code: "M", name: "MAGENTA", color: "#FF008C", plateTint: "#FFE0F0", x: 405 },
      { code: "Y", name: "YELLOW", color: "#F5B800", plateTint: "#FFF6D6", x: 565 },
      { code: "K", name: "BLACK", color: "#111111", plateTint: "#E4E4E7", x: 725 }
    ];

    function build4ColorSvg() {
      const unitsSvg = cmykUnits
        .map((u, idx) => {
          const transferSvg =
            idx < cmykUnits.length - 1
              ? `<g transform="translate(${u.x + 80}, 258)">
                   <circle cx="0" cy="0" r="38" fill="#F4F4F1" stroke="#A1A1AA" stroke-width="1.5" stroke-dasharray="4 3" />
                   <g class="rot-ccw">
                     <line x1="-29" y1="0" x2="29" y2="0" stroke="#A1A1AA" stroke-width="1.2" />
                     <line x1="0" y1="-29" x2="0" y2="29" stroke="#A1A1AA" stroke-width="1.2" />
                   </g>
                 </g>`
              : "";

          return `
            <g class="press-unit" transform="translate(${u.x}, 0)">
              <!-- Unit Column Label -->
              <text x="0" y="22" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="14" fill="${u.color}">UNIT ${idx + 1} · ${u.name}</text>

              <!-- Ink & Dampening Rollers -->
              <circle cx="-22" cy="52" r="11" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.4" />
              <circle cx="0" cy="44" r="13" fill="${u.color}" stroke="#111" stroke-width="1.2" />
              <circle cx="22" cy="54" r="11" fill="${u.color}" stroke="#111" stroke-width="1.2" opacity="0.85" />

              <!-- Plate Cylinder (Top, CW) -->
              <g transform="translate(0, 102)">
                <circle cx="0" cy="0" r="38" fill="${u.plateTint}" stroke="#0E0A6B" stroke-width="2" />
                <g class="rot-cw">
                  <line x1="-30" y1="0" x2="30" y2="0" stroke="#0E0A6B" stroke-width="1.2" opacity="0.4" />
                  <line x1="0" y1="-30" x2="0" y2="30" stroke="#0E0A6B" stroke-width="1.2" opacity="0.4" />
                  <path d="M -24 -24 A 34 34 0 0 1 24 -24" stroke="${u.color}" stroke-width="4" fill="none" />
                </g>
                <circle cx="0" cy="0" r="6" fill="#FFF" stroke="#0E0A6B" stroke-width="1.5" />
              </g>

              <!-- Offset Blanket Cylinder (Middle, CCW) — Bottom edge at y = 218 -->
              <g transform="translate(0, 180)">
                <circle cx="0" cy="0" r="38" fill="#18181B" stroke="${u.color}" stroke-width="2.4" />
                <g class="rot-ccw">
                  <line x1="-30" y1="0" x2="30" y2="0" stroke="#FFF" stroke-width="1.2" opacity="0.35" />
                  <line x1="0" y1="-30" x2="0" y2="30" stroke="#FFF" stroke-width="1.2" opacity="0.35" />
                  <path d="M -24 24 A 34 34 0 0 1 24 24" stroke="${u.color}" stroke-width="4" fill="none" />
                </g>
                <circle cx="0" cy="0" r="6" fill="#FFF" stroke="${u.color}" stroke-width="1.5" />
              </g>

              <!-- Impression Cylinder (Bottom, CW) — Top edge at y = 220 -->
              <g transform="translate(0, 262)">
                <circle cx="0" cy="0" r="42" fill="#E4E4E7" stroke="#111111" stroke-width="2" />
                <g class="rot-cw">
                  <line x1="-33" y1="0" x2="33" y2="0" stroke="#111" stroke-width="1.2" opacity="0.3" />
                  <line x1="0" y1="-33" x2="0" y2="33" stroke="#111" stroke-width="1.2" opacity="0.3" />
                </g>
                <circle cx="0" cy="0" r="7" fill="#111111" />
              </g>
            </g>
            ${transferSvg}
          `;
        })
        .join("");

      return `
        <svg class="sim-svg" viewBox="0 0 1000 355" xmlns="http://www.w3.org/2000/svg" aria-label="4-Colour CMYK Offset Press Schematic">
          <rect x="0" y="0" width="1000" height="355" fill="#FFFFFF" />

          <!-- Feed Stack (Aligned cleanly at Impression Nip height y = 220) -->
          <g transform="translate(18, 222)">
            <rect x="0" y="0" width="110" height="76" rx="3" fill="#F7F7F5" stroke="#111111" stroke-width="1.5" />
            <line x1="0" y1="15" x2="110" y2="15" stroke="#DCDCD8" />
            <line x1="0" y1="30" x2="110" y2="30" stroke="#DCDCD8" />
            <line x1="0" y1="45" x2="110" y2="45" stroke="#DCDCD8" />
            <line x1="0" y1="60" x2="110" y2="60" stroke="#DCDCD8" />
            <text x="55" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#76767C">FEED STACK</text>
            <text x="55" y="-12" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="700" font-size="13" fill="#0E0A6B">PAPER ENTERING →</text>
          </g>

          <!-- Feed Board Guide straight into Unit 1 Impression Nip (y = 220) -->
          <line x1="128" y1="220" x2="210" y2="220" stroke="#111111" stroke-width="2" stroke-dasharray="4 3" />

          <!-- 4 Inline CMYK Towers + Transfer Cylinders -->
          ${unitsSvg}

          <!-- Left-Side Cylinder Role Labels (Clear of Unit 1) -->
          <text x="188" y="106" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#0E0A6B">PLATE →</text>
          <text x="188" y="184" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#FF008C">BLANKET →</text>
          <text x="188" y="268" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#111111">IMPRESSION →</text>

          <!-- Delivery Exit Guide from Unit 4 Impression Nip (x=765, y=220) -->
          <line x1="765" y1="220" x2="862" y2="210" stroke="#111111" stroke-width="2" stroke-dasharray="4 3" />

          <!-- Delivery Pile (Right) -->
          <g transform="translate(866, 208)">
            <rect x="0" y="0" width="114" height="86" rx="3" fill="#F7F7F5" stroke="#111111" stroke-width="1.6" />
            <rect id="exit-top-bar" x="6" y="4" width="102" height="5" rx="1" fill="#0E0A6B" opacity="0.2" />
            <line x1="0" y1="18" x2="114" y2="18" stroke="#DCDCD8" />
            <line x1="0" y1="34" x2="114" y2="34" stroke="#DCDCD8" />
            <line x1="0" y1="50" x2="114" y2="50" stroke="#DCDCD8" />
            <line x1="0" y1="66" x2="114" y2="66" stroke="#DCDCD8" />
            <text x="57" y="-12" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="13" fill="#0E0A6B">SHEET EXITING →</text>
            <text x="57" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#111111" id="sim-sheet-counter">DELIVERY PILE</text>
          </g>

          <!-- Traveling Sheet (Always travels along y = 220 on the Impression side of every Blanket!) -->
          <g id="traveling-sheet" transform="translate(74, 220)">
            <rect x="-42" y="-3" width="84" height="7" rx="1.5" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" />
            <!-- Progressive CMYK ink stripes on TOP face of paper (contacting Blanket) -->
            <rect id="ink-layer-c" x="-36" y="-3" width="18" height="3" fill="#00AEEF" opacity="0" />
            <rect id="ink-layer-m" x="-18" y="-3" width="18" height="3" fill="#FF008C" opacity="0" />
            <rect id="ink-layer-y" x="0" y="-3" width="18" height="3" fill="#F5B800" opacity="0" />
            <rect id="ink-layer-k" x="18" y="-3" width="18" height="3" fill="#111111" opacity="0" />
          </g>

          <!-- Interactive [A]-[F] Callout Badges -->
          <g class="sim-pin" data-idx="0" transform="translate(152, 200)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#0E0A6B" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[A]</text>
          </g>
          <g class="sim-pin" data-idx="1" transform="translate(325, 48)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#111111" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[B]</text>
          </g>
          <g class="sim-pin" data-idx="2" transform="translate(405, 102)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#111111" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[C]</text>
          </g>
          <g class="sim-pin" data-idx="3" transform="translate(485, 180)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#FF008C" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[D]</text>
          </g>
          <g class="sim-pin" data-idx="4" transform="translate(565, 326)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#111111" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[E]</text>
          </g>
          <g class="sim-pin" data-idx="5" transform="translate(814, 198)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#111111" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[F]</text>
          </g>
        </svg>
      `;
    }

    function build1ColorSvg() {
      return `
        <svg class="sim-svg" viewBox="0 0 920 355" xmlns="http://www.w3.org/2000/svg" aria-label="Single-Colour Offset Press Schematic">
          <rect x="0" y="0" width="920" height="355" fill="#FFFFFF" />

          <!-- Feed Stack aligned at Nip height y = 216 -->
          <g transform="translate(46, 218)">
            <rect x="0" y="0" width="144" height="82" rx="3" fill="#F7F7F5" stroke="#111111" stroke-width="1.5" />
            <line x1="0" y1="16" x2="144" y2="16" stroke="#DCDCD8" />
            <line x1="0" y1="32" x2="144" y2="32" stroke="#DCDCD8" />
            <line x1="0" y1="48" x2="144" y2="48" stroke="#DCDCD8" />
            <line x1="0" y1="64" x2="144" y2="64" stroke="#DCDCD8" />
            <text x="72" y="102" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#76767C">FEED STACK</text>
            <text x="72" y="-14" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="700" font-size="15" fill="#0E0A6B">1. PAPER ENTERING →</text>
          </g>

          <line x1="190" y1="216" x2="410" y2="216" stroke="#111111" stroke-width="2" stroke-dasharray="5 4" />

          <!-- Single-Colour Ink & Dampening Train -->
          <circle cx="385" cy="52" r="15" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6" />
          <circle cx="452" cy="34" r="15" fill="#27272A" stroke="#111" stroke-width="1.4" />
          <circle cx="492" cy="40" r="15" fill="#3F3F46" stroke="#111" stroke-width="1.4" />
          <circle cx="520" cy="68" r="15" fill="#111111" stroke="#111" stroke-width="1.4" />
          <text x="460" y="13" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#525257">SINGLE-COLOUR INK UNIT (BLACK / SPOT)</text>

          <!-- Plate Cylinder (y=94, r=40, CW) -->
          <g transform="translate(460, 94)">
            <circle cx="0" cy="0" r="40" fill="#E4E4E7" stroke="#0E0A6B" stroke-width="2.2" />
            <g class="rot-cw">
              <line x1="-32" y1="0" x2="32" y2="0" stroke="#0E0A6B" stroke-width="1.3" opacity="0.4" />
              <line x1="0" y1="-32" x2="0" y2="32" stroke="#0E0A6B" stroke-width="1.3" opacity="0.4" />
              <path d="M -26 -26 A 36 36 0 0 1 26 -26" stroke="#111111" stroke-width="4.5" fill="none" />
            </g>
            <circle cx="0" cy="0" r="7" fill="#FFF" stroke="#0E0A6B" stroke-width="1.6" />
            <text x="-60" y="5" text-anchor="end" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="16" fill="#0E0A6B">PLATE CYLINDER</text>
          </g>

          <!-- Offset Blanket Cylinder (y=174, r=40, CCW -> bottom edge = 214) -->
          <g transform="translate(460, 174)">
            <circle cx="0" cy="0" r="40" fill="#18181B" stroke="#FF008C" stroke-width="2.4" />
            <g class="rot-ccw">
              <line x1="-32" y1="0" x2="32" y2="0" stroke="#FFF" stroke-width="1.3" opacity="0.35" />
              <line x1="0" y1="-32" x2="0" y2="32" stroke="#FFF" stroke-width="1.3" opacity="0.35" />
              <path d="M -26 26 A 36 36 0 0 1 26 26" stroke="#111111" stroke-width="4.5" fill="none" />
            </g>
            <circle cx="0" cy="0" r="7" fill="#FFF" stroke="#FF008C" stroke-width="1.6" />
            <text x="-60" y="5" text-anchor="end" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="16" fill="#FF008C">OFFSET BLANKET</text>
            <text x="64" y="-36" font-family="JetBrains Mono, monospace" font-size="10" fill="#FF008C">← PLATE / BLANKET MESH</text>
          </g>

          <!-- Impression Cylinder (y=266, r=48, CW -> top edge = 218) -->
          <g transform="translate(460, 266)">
            <circle cx="0" cy="0" r="48" fill="#E4E4E7" stroke="#111111" stroke-width="2.2" />
            <g class="rot-cw">
              <line x1="-38" y1="0" x2="38" y2="0" stroke="#111" stroke-width="1.3" opacity="0.3" />
              <line x1="0" y1="-38" x2="0" y2="38" stroke="#111" stroke-width="1.3" opacity="0.3" />
            </g>
            <circle cx="0" cy="0" r="8" fill="#111111" />
            <text x="-64" y="6" text-anchor="end" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="16" fill="#111111">IMPRESSION CYLINDER</text>
            <text x="64" y="-28" font-family="JetBrains Mono, monospace" font-size="10" fill="#0E0A6B">← PAPER NIP (IMPRESSION SIDE)</text>
          </g>

          <!-- Delivery Exit along Impression Side -->
          <line x1="505" y1="216" x2="726" y2="208" stroke="#111111" stroke-width="2" stroke-dasharray="5 4" />
          <g transform="translate(730, 206)">
            <rect x="0" y="0" width="144" height="86" rx="3" fill="#F7F7F5" stroke="#111111" stroke-width="1.6" />
            <rect id="exit-top-bar" x="8" y="4" width="128" height="5" rx="1" fill="#111111" opacity="0.2" />
            <line x1="0" y1="18" x2="144" y2="18" stroke="#DCDCD8" />
            <line x1="0" y1="34" x2="144" y2="34" stroke="#DCDCD8" />
            <line x1="0" y1="50" x2="144" y2="50" stroke="#DCDCD8" />
            <line x1="0" y1="66" x2="144" y2="66" stroke="#DCDCD8" />
            <text x="72" y="-14" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="15" fill="#0E0A6B">3. SHEET EXITING →</text>
            <text x="72" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#111111" id="sim-sheet-counter">DELIVERY PILE</text>
          </g>

          <!-- Traveling Sheet strictly along Impression Side y = 216 -->
          <g id="traveling-sheet" transform="translate(118, 216)">
            <rect x="-48" y="-3" width="96" height="7" rx="1.5" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" />
            <rect id="ink-layer-mono" x="-40" y="-3" width="80" height="3" fill="#111111" opacity="0" />
          </g>

          <!-- Interactive [A]-[F] Pins -->
          <g class="sim-pin" data-idx="0" transform="translate(226, 196)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#0E0A6B" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[A]</text>
          </g>
          <g class="sim-pin" data-idx="1" transform="translate(460, 34)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#111111" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[B]</text>
          </g>
          <g class="sim-pin" data-idx="2" transform="translate(514, 94)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#111111" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[C]</text>
          </g>
          <g class="sim-pin" data-idx="3" transform="translate(514, 174)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#FF008C" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[D]</text>
          </g>
          <g class="sim-pin" data-idx="4" transform="translate(522, 266)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#111111" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[E]</text>
          </g>
          <g class="sim-pin" data-idx="5" transform="translate(682, 192)" style="cursor:pointer;">
            <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#111111" />
            <text x="0" y="3.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5" fill="#FFF">[F]</text>
          </g>
        </svg>
      `;
    }

    mount.innerHTML = `
      <div class="press-scroll-track" id="press-scroll-track">
        <div class="press-sticky-stage">
          <div class="press-stage-head">
            <div>
              <h2 class="section-condensed-title" style="font-size:clamp(28px,3.6vw,42px);">Offset Press Cycle</h2>
            </div>
            <div class="sim-controls-group">
              <button type="button" class="sim-btn ${colorMode === "mono" ? "is-active" : ""}" data-ink="mono">1-Colour (1 Unit)</button>
              <button type="button" class="sim-btn is-magenta ${colorMode === "cmyk" ? "is-active" : ""}" data-ink="cmyk">4-Colour CMYK (4 Units)</button>
            </div>
          </div>

          <div class="press-stage-visual" id="press-svg-host"></div>

          <div class="press-stage-foot">
            <p class="press-active-caption" id="press-active-caption"></p>
            <div class="scroll-progress-rail" aria-hidden="true">
              <div class="scroll-progress-fill" id="press-progress-fill"></div>
            </div>
            <div class="press-pills-row" id="press-pills-row"></div>
          </div>
        </div>
      </div>
    `;

    const track = document.getElementById("press-scroll-track");
    const svgHost = document.getElementById("press-svg-host");
    const progressFill = document.getElementById("press-progress-fill");
    const pillsRow = document.getElementById("press-pills-row");
    const captionEl = document.getElementById("press-active-caption");

    pillsRow.innerHTML = stages
      .map(
        (st, idx) => `
        <button type="button" class="press-step-pill ${idx === 0 ? "is-active" : ""}" data-step="${idx}">
          <span class="press-step-pill-code">${st.code}</span>
          <span class="press-step-pill-title">${st.short}</span>
        </button>`
      )
      .join("");

    pillsRow.querySelectorAll(".press-step-pill").forEach((btn) => {
      btn.addEventListener("click", () => jumpToStage(Number(btn.dataset.step)));
    });

    function renderSvg() {
      svgHost.innerHTML = colorMode === "cmyk" ? build4ColorSvg() : build1ColorSvg();
      svgHost.querySelectorAll(".sim-pin").forEach((pin) => {
        pin.addEventListener("click", () => jumpToStage(Number(pin.dataset.idx)));
      });
      updateFromProgress(lastProgress);
    }

    function highlightStage(idx) {
      pillsRow.querySelectorAll(".press-step-pill").forEach((el, i) => el.classList.toggle("is-active", i === idx));
      svgHost.querySelectorAll(".sim-pin rect").forEach((rect, i) => {
        rect.setAttribute("fill", i === idx ? "#FF008C" : i === 0 ? "#0E0A6B" : "#111111");
      });
      const st = stages[idx];
      captionEl.innerHTML = `<strong>${st.code} ${st.title}</strong> — ${st.detail}`;
    }

    function jumpToStage(idx) {
      const rect = track.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 200);
      const targetProgress = (idx + 0.5) / stages.length;
      window.scrollTo({ top: trackTop + scrollable * targetProgress, behavior: "smooth" });
      highlightStage(idx);
    }

    function updateFromProgress(p) {
      const clamped = Math.max(0, Math.min(1, p));
      lastProgress = clamped;
      progressFill.style.width = `${(clamped * 100).toFixed(1)}%`;

      // Rotate all meshed cylinders consistently
      const angle = clamped * 640;
      svgHost.querySelectorAll(".rot-cw").forEach((g) => g.setAttribute("transform", `rotate(${angle.toFixed(1)})`));
      svgHost.querySelectorAll(".rot-ccw").forEach((g) => g.setAttribute("transform", `rotate(${(-angle).toFixed(1)})`));

      const sheetEl = document.getElementById("traveling-sheet");
      const counterEl = document.getElementById("sim-sheet-counter");
      const exitTopBar = document.getElementById("exit-top-bar");
      if (!sheetEl) return;

      if (colorMode === "cmyk") {
        // Sheet moves smoothly left->right along y=220 (Impression side of all 4 Blankets)
        // Units sit at x=245 (C), 405 (M), 565 (Y), 725 (K); Delivery at x=920
        const sx = 74 + clamped * (922 - 74);
        const sy = clamped < 0.85 ? 220 : 220 - ((clamped - 0.85) / 0.15) * 8;
        sheetEl.setAttribute("transform", `translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`);

        document.getElementById("ink-layer-c").setAttribute("opacity", sx >= 245 ? "1" : "0");
        document.getElementById("ink-layer-m").setAttribute("opacity", sx >= 405 ? "1" : "0");
        document.getElementById("ink-layer-y").setAttribute("opacity", sx >= 565 ? "1" : "0");
        document.getElementById("ink-layer-k").setAttribute("opacity", sx >= 725 ? "1" : "0");
        exitTopBar.setAttribute("opacity", clamped > 0.88 ? "1" : "0.2");
        counterEl.textContent = clamped > 0.88 ? "CMYK DELIVERED ✓" : "DELIVERY PILE";
      } else {
        // 1-Colour Unit at x=460, nip at y=216
        const sx = 118 + clamped * (802 - 118);
        const sy = clamped < 0.82 ? 216 : 216 - ((clamped - 0.82) / 0.18) * 6;
        sheetEl.setAttribute("transform", `translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`);
        document.getElementById("ink-layer-mono").setAttribute("opacity", sx >= 460 ? "1" : "0");
        exitTopBar.setAttribute("opacity", clamped > 0.85 ? "1" : "0.2");
        counterEl.textContent = clamped > 0.85 ? "DELIVERED ✓" : "DELIVERY PILE";
      }

      const stageIdx = Math.min(stages.length - 1, Math.floor(clamped * stages.length));
      highlightStage(stageIdx);
    }

    function onScroll() {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      const progress = -rect.top / scrollable;
      updateFromProgress(progress);
    }

    mount.querySelectorAll("[data-ink]").forEach((btn) => {
      btn.addEventListener("click", () => {
        colorMode = btn.dataset.ink;
        mount.querySelectorAll("[data-ink]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderSvg();
      });
    });

    renderSvg();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  };
})();

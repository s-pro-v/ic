// ========================================================
// IKON GLASS - LOGIKA STEROWANIA I DOKOWANY PANEL USTAWIEŃ
// W 100% generowany i zarządzany przez JavaScript (Zero-Radius Brutalism)
// ========================================================

// Przyciemnianie koloru HEX dla gradientu
function shadeColor(color, percent) {
  let R = parseInt(color.substring(1, 3), 16);
  let G = parseInt(color.substring(3, 5), 16);
  let B = parseInt(color.substring(5, 7), 16);

  R = parseInt(Math.max(0, Math.min(255, R + (R * (percent / 100)))));
  G = parseInt(Math.max(0, Math.min(255, G + (G * (percent / 100)))));
  B = parseInt(Math.max(0, Math.min(255, B + (B * (percent / 100)))));

  const RR = R.toString(16).padStart(2, "0");
  const GG = G.toString(16).padStart(2, "0");
  const BB = B.toString(16).padStart(2, "0");

  return "#" + RR + GG + BB;
}

// Konwersja HEX na RGBA dla cienia
function hexToRgba(hex, opacity) {
  let r = parseInt(hex.substring(1, 3), 16);
  let g = parseInt(hex.substring(3, 5), 16);
  let b = parseInt(hex.substring(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity / 100})`;
}

// Aktualizacja głównych zmiennych CSS dla całej strony
function updateColors() {
  const normalColorEl = document.getElementById("normal-color");
  const glassColorEl = document.getElementById("glass-color");
  const shadowColorEl = document.getElementById("shadow-color");
  const shadowOpacityEl = document.getElementById("shadow-opacity");
  const shadowBlurEl = document.getElementById("shadow-blur");
  const shadowOffsetXEl = document.getElementById("shadow-offset-x");
  const shadowOffsetYEl = document.getElementById("shadow-offset-y");

  if (!normalColorEl || !glassColorEl) return;

  const normalColor = normalColorEl.value;
  const glassColor = glassColorEl.value;
  const shadowColor = shadowColorEl.value;
  const shadowOpacity = shadowOpacityEl.value;
  const shadowBlur = shadowBlurEl.value;
  const shadowOffsetX = shadowOffsetXEl.value;
  const shadowOffsetY = shadowOffsetYEl.value;

  document.documentElement.style.setProperty("--normal-color-start", normalColor);
  document.documentElement.style.setProperty("--normal-color-end", shadeColor(normalColor, -40));
  document.documentElement.style.setProperty("--glass-color-start", glassColor + "99");
  document.documentElement.style.setProperty("--glass-color-end", shadeColor(glassColor, -20) + "99");
  document.documentElement.style.setProperty("--icon-shadow", hexToRgba(shadowColor, shadowOpacity));
  document.documentElement.style.setProperty("--icon-shadow-blur", shadowBlur + "px");
  document.documentElement.style.setProperty("--icon-shadow-offset-x", shadowOffsetX + "px");
  document.documentElement.style.setProperty("--icon-shadow-offset-y", shadowOffsetY + "px");
}

// Kopiowanie do schowka
function copyToClipboard(text, buttonElement) {
  navigator.clipboard.writeText(text)
    .then(() => {
      const originalText = buttonElement.textContent;
      buttonElement.textContent = "ok!";
      buttonElement.classList.add("btn-copied");

      setTimeout(() => {
        buttonElement.textContent = originalText;
        buttonElement.classList.remove("btn-copied");
      }, 1500);
    })
    .catch((err) => console.error("Błąd kopiowania:", err));
}

// Globalny stan aktywnej ikony w dokowanym panelu
let activeIconItem = null;

// Presety kolorystyczne
const panelPresets = {
  amber: {
    'bg': 'rgba(0, 0, 0, 0)',
    'glass-11': 'rgba(255, 127, 0, 0.49)',
    'glass-12': 'rgba(0, 0, 0, 1)',
    'glass-21': 'rgba(255, 255, 255, 0.41)',
    'glass-22': 'rgba(43, 43, 43, 0.76)',
    'glass-light': 'rgba(255, 255, 255, 0.47)'
  },
  ice: {
    'bg': 'rgba(0, 10, 25, 0.3)',
    'glass-11': 'rgba(0, 212, 255, 0.65)',
    'glass-12': 'rgba(5, 20, 50, 0.95)',
    'glass-21': 'rgba(220, 245, 255, 0.6)',
    'glass-22': 'rgba(20, 45, 80, 0.8)',
    'glass-light': 'rgba(255, 255, 255, 0.85)'
  },
  neon: {
    'bg': 'rgba(20, 0, 30, 0.3)',
    'glass-11': 'rgba(168, 85, 247, 0.7)',
    'glass-12': 'rgba(40, 5, 60, 0.95)',
    'glass-21': 'rgba(240, 180, 255, 0.55)',
    'glass-22': 'rgba(60, 20, 85, 0.8)',
    'glass-light': 'rgba(255, 230, 255, 0.8)'
  },
  emerald: {
    'bg': 'rgba(0, 25, 15, 0.3)',
    'glass-11': 'rgba(16, 185, 129, 0.68)',
    'glass-12': 'rgba(4, 40, 25, 0.95)',
    'glass-21': 'rgba(210, 255, 235, 0.55)',
    'glass-22': 'rgba(15, 60, 40, 0.8)',
    'glass-light': 'rgba(255, 255, 255, 0.8)'
  },
  ruby: {
    'bg': 'rgba(30, 0, 5, 0.3)',
    'glass-11': 'rgba(239, 68, 68, 0.68)',
    'glass-12': 'rgba(50, 10, 15, 0.95)',
    'glass-21': 'rgba(255, 220, 220, 0.55)',
    'glass-22': 'rgba(70, 20, 25, 0.8)',
    'glass-light': 'rgba(255, 255, 255, 0.85)'
  },
  gold: {
    'bg': 'rgba(25, 18, 0, 0.3)',
    'glass-11': 'rgba(245, 158, 11, 0.7)',
    'glass-12': 'rgba(45, 25, 0, 0.95)',
    'glass-21': 'rgba(255, 245, 210, 0.6)',
    'glass-22': 'rgba(75, 50, 15, 0.8)',
    'glass-light': 'rgba(255, 255, 255, 0.85)'
  },
  mono: {
    'bg': 'rgba(0, 0, 0, 0.2)',
    'glass-11': 'rgba(255, 255, 255, 0.25)',
    'glass-12': 'rgba(15, 15, 18, 0.95)',
    'glass-21': 'rgba(255, 255, 255, 0.45)',
    'glass-22': 'rgba(40, 42, 50, 0.75)',
    'glass-light': 'rgba(255, 255, 255, 0.75)'
  }
};

let panelCurrentColors = { ...panelPresets.amber };
let panelRotate = 0;
let panelFlipH = false;
let panelFlipV = false;
const panelPickrInstances = {};

// Normalizacja i dodanie znaczników glass do linearGradient w SVG
function ensureGlassStopsOnSvg(svgEl) {
  const hasTags = svgEl.querySelector('stop[data-glass-11="on"]');
  if (hasTags) return;

  const grads = svgEl.querySelectorAll('linearGradient');
  grads.forEach((g, idx) => {
    const stops = g.querySelectorAll('stop');
    if (stops.length >= 2) {
      if (idx === 0) {
        stops[0].setAttribute('data-glass-11', 'on');
        stops[1].setAttribute('data-glass-12', 'on');
      } else if (idx === 1) {
        stops[0].setAttribute('data-glass-21', 'on');
        stops[1].setAttribute('data-glass-22', 'on');
      } else if (idx === 2) {
        stops[0].setAttribute('data-glass-light', 'on');
        if (stops[1]) stops[1].setAttribute('data-glass-light', 'on');
      } else {
        stops[0].setAttribute('data-glass-11', 'on');
        stops[1].setAttribute('data-glass-12', 'on');
      }
    }
  });
}

// ========================================================
// GENEROWANIE DOKOWANEGO PANELU W JAVASCRIPT (DOM INJECTION)
// ========================================================
function createSettingsPanelDOM() {
  if (document.getElementById("settings-panel-overlay")) return;

  const overlay = document.createElement("div");
  overlay.id = "settings-panel-overlay";
  overlay.innerHTML = `
    <div id="settings-panel">
      <!-- HUD Reticle Corners -->
      <div class="hud-corner tl"></div>
      <div class="hud-corner tr"></div>
      <div class="hud-corner bl"></div>
      <div class="hud-corner br"></div>

      <!-- PANEL HEADER -->
      <div class="panel-header-brutal select-none">
        <div class="panel-header-title">
          <span class="panel-pulse-sq"></span>
          <span>[ EDYTOR IKONY:</span>
          <span id="panel-icon-title">nazwa-ikony.svg</span>
          <span>]</span>
          <span class="panel-header-status">[STATUS: AKTYWNY]</span>
        </div>

        <div class="btn-bg inset-tray">
          <button id="panel-reset-btn" type="button" class="btn btn-brutal" title="Zresetuj do oryginalnych parametrów">
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
              <path d="M3 3v5h5"></path>
            </svg>
            <span>RESET</span>
          </button>
          <button id="panel-close-btn" type="button" class="btn btn-brutal" title="Zamknij panel">
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            <span>ZAMKNIJ</span>
          </button>
        </div>
      </div>

      <!-- PRESETY SZYBKICH PALET -->
      <div class="presets-bar select-none">
        <span class="presets-label">PALETY:</span>
        <div class="inset-tray presets-tray">
          <button class="preset-pill active" data-preset="amber">
            <span class="preset-dot amber"></span> BURSZTYN
          </button>
          <button class="preset-pill" data-preset="ice">
            <span class="preset-dot ice"></span> BŁĘKIT
          </button>
          <button class="preset-pill" data-preset="neon">
            <span class="preset-dot neon"></span> CYBERPUNK
          </button>
          <button class="preset-pill" data-preset="emerald">
            <span class="preset-dot emerald"></span> SZMARAGD
          </button>
          <button class="preset-pill" data-preset="ruby">
            <span class="preset-dot ruby"></span> RUBIN
          </button>
          <button class="preset-pill" data-preset="gold">
            <span class="preset-dot gold"></span> ZŁOTO
          </button>
          <button class="preset-pill" data-preset="mono">
            <span class="preset-dot mono"></span> KRYSZTAŁ
          </button>
        </div>
        <div id="panel-readout">
          LIVE SVG SYNC [ON]
        </div>
      </div>

      <!-- GŁÓWNY UKŁAD PANELU -->
      <div class="panel-grid-brutal">
        <!-- PODGLĄD NA ŻYWO W PANELU -->
        <div class="panel-col-preview">
          <div class="preview-container-brutal inset-tray">
            <div id="panel-preview-bg">
              <div id="panel-svg-host">
                <!-- Klon SVG wstawiany dynamicznie -->
              </div>
            </div>
          </div>
          <div class="panel-preview-caption">
            PODGLĄD IKONY
          </div>
        </div>

        <!-- KONTROLKI KOLORÓW I GEOMETRII -->
        <div class="panel-col-controls">
          <!-- 1. PRÓBNIKI KOLORÓW DLA GRADIENTÓW SZKŁA -->
          <div>
            <div class="panel-section-title">
              <span>WARSTWY KOLORYSTYCZNE SZKŁA (GLASS GRADIENT STOPS):</span>
              <span class="panel-section-subtitle">KLIKNIJ PRÓBNIK, ABY ZMIENIĆ RGBA</span>
            </div>

            <div class="panel-swatches-row">
              <!-- TŁO -->
              <div class="panel-swatch-item" data-tooltip="Tło podglądu">
                <span class="panel-swatch-label">TŁO</span>
                <div class="btn-bg">
                  <div class="color-slot">
                    <div id="panel-picker-bg" class="panel-pickr-target" data-color-id="bg" data-default="rgba(0, 0, 0, 0)"></div>
                  </div>
                </div>
              </div>

              <div class="panel-divider-v"></div>

              <!-- G1 Start -->
              <div class="panel-swatch-item" data-tooltip="Akcent - góra gradientu">
                <span class="panel-swatch-label">G1-GÓRA</span>
                <div class="btn-bg">
                  <div class="color-slot">
                    <div id="panel-picker-g11" class="panel-pickr-target" data-color-id="glass-11" data-default="rgba(255, 127, 0, 0.49)"></div>
                  </div>
                </div>
              </div>

              <!-- G1 End -->
              <div class="panel-swatch-item" data-tooltip="Akcent - dół gradientu">
                <span class="panel-swatch-label">G1-DÓŁ</span>
                <div class="btn-bg">
                  <div class="color-slot">
                    <div id="panel-picker-g12" class="panel-pickr-target" data-color-id="glass-12" data-default="rgba(0, 0, 0, 1)"></div>
                  </div>
                </div>
              </div>

              <div class="panel-divider-v"></div>

              <!-- G2 Start -->
              <div class="panel-swatch-item" data-tooltip="Szkło - górny blask">
                <span class="panel-swatch-label">G2-SZKŁO</span>
                <div class="btn-bg">
                  <div class="color-slot">
                    <div id="panel-picker-g21" class="panel-pickr-target" data-color-id="glass-21" data-default="rgba(255, 255, 255, 0.41)"></div>
                  </div>
                </div>
              </div>

              <!-- G2 End -->
              <div class="panel-swatch-item" data-tooltip="Szkło - dolna głębia">
                <span class="panel-swatch-label">G2-GŁĘBIA</span>
                <div class="btn-bg">
                  <div class="color-slot">
                    <div id="panel-picker-g22" class="panel-pickr-target" data-color-id="glass-22" data-default="rgba(43, 43, 43, 0.76)"></div>
                  </div>
                </div>
              </div>

              <div class="panel-divider-v"></div>

              <!-- Light -->
              <div class="panel-swatch-item" data-tooltip="Refleks światła na szkle">
                <span class="panel-swatch-label">ŚWIATŁO</span>
                <div class="btn-bg">
                  <div class="color-slot">
                    <div id="panel-picker-light" class="panel-pickr-target" data-color-id="glass-light" data-default="rgba(255, 255, 255, 0.47)"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 2. GEOMETRIA: ROZMIAR, PADDING, OBRÓT, FLIP -->
          <div class="panel-geometry-row">
            <div class="panel-input-group">
              <label for="panel-size-input" class="panel-input-label">ROZMIAR (PX)</label>
              <div class="btn-bg">
                <input id="panel-size-input" class="input-brutal" type="number" min="16" max="256" value="48">
              </div>
            </div>

            <div class="panel-input-group">
              <label for="panel-padding-input" class="panel-input-label">PADDING (PX)</label>
              <div class="btn-bg">
                <input id="panel-padding-input" class="input-brutal" type="number" min="0" max="64" value="0">
              </div>
            </div>

            <div class="panel-input-group">
              <label for="panel-rotate-input" class="panel-input-label">OBRÓT (DEG)</label>
              <div class="btn-bg">
                <input id="panel-rotate-input" class="input-brutal" type="number" min="0" max="360" value="0">
              </div>
            </div>

            <div class="panel-input-group">
              <span class="panel-input-label">ODBICIE</span>
              <div class="btn-bg">
                <button id="panel-flip-h" type="button" class="btn btn-brutal" title="Odbij poziomo">
                  <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
                    <line x1="12" y1="2" x2="12" y2="22" stroke-dasharray="2 2"></line>
                    <path d="M4 18l6-6-6-6v12z" fill="currentColor"></path>
                    <path d="M20 18l-6-6 6-6v12z" fill="currentColor"></path>
                  </svg>
                </button>
                <button id="panel-flip-v" type="button" class="btn btn-brutal" title="Odbij pionowo">
                  <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
                    <line x1="2" y1="12" x2="22" y2="12" stroke-dasharray="2 2"></line>
                    <path d="M18 4l-6 6-6-6h12z" fill="currentColor"></path>
                    <path d="M18 20l-6-6-6 6h12z" fill="currentColor"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- 3. AKCJE EKSPORTU -->
          <div class="panel-actions-row">
            <div class="inset-tray panel-format-tray">
              <span class="panel-format-label">FORMAT:</span>
              <select id="panel-format" class="input-brutal">
                <option value="svg" selected>SVG (KOD ZE STYLAMI)</option>
                <option value="tsx">REACT TSX</option>
              </select>
            </div>

            <div class="btn-bg inset-tray">
              <button id="panel-copy-btn" type="button" class="btn btn-brutal btn-accent">
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="0" ry="0"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                <span id="panel-copy-text">KOPIUJ</span>
              </button>
              <button id="panel-download-btn" type="button" class="btn btn-brutal">
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>POBIERZ</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  if (!document.getElementById("toast")) {
    const toast = document.createElement("div");
    toast.id = "toast";
    toast.textContent = "Powiadomienie";
    document.body.appendChild(toast);
  }
}

// Otwieranie dokowanego panelu ustawień po kliknięciu ikony
function openSettingsPanel(icon, tileEl, svgContainerEl) {
  const overlay = document.getElementById("settings-panel-overlay");
  const titleEl = document.getElementById("panel-icon-title");
  const hostEl = document.getElementById("panel-svg-host");
  const sizeInput = document.getElementById("panel-size-input");
  const paddingInput = document.getElementById("panel-padding-input");
  const rotateInput = document.getElementById("panel-rotate-input");
  const flipHBtn = document.getElementById("panel-flip-h");
  const flipVBtn = document.getElementById("panel-flip-v");

  if (!overlay || !hostEl) return;

  // 1. Zaznaczenie kafelka w siatce
  document.querySelectorAll(".tile").forEach((t) => t.classList.remove("tile-selected"));
  tileEl.classList.add("tile-selected");

  activeIconItem = {
    icon,
    tileEl,
    svgContainerEl,
    initialCode: icon.svg_code
  };

  // 2. Tytuł ikony w nagłówku
  if (titleEl) titleEl.textContent = icon.filename;

  // 3. Wstrzyknięcie SVG do podglądu panelu
  hostEl.innerHTML = "";
  const parser = new DOMParser();
  const doc = parser.parseFromString(icon.svg_code, "image/svg+xml");
  const svgNode = doc.documentElement;

  ensureGlassStopsOnSvg(svgNode);
  hostEl.appendChild(svgNode);

  // 4. Reset geometrii
  const curW = parseInt(svgNode.getAttribute("width")) || 48;
  if (sizeInput) sizeInput.value = curW;
  if (paddingInput) paddingInput.value = 0;
  if (rotateInput) rotateInput.value = 0;
  panelRotate = 0;
  panelFlipH = false;
  panelFlipV = false;
  if (flipHBtn) flipHBtn.classList.remove("active");
  if (flipVBtn) flipVBtn.classList.remove("active");
  updatePanelTransform();

  // 5. Odczytanie kolorów ze znaczników SVG
  readColorsFromSvgNode(svgNode);

  // 6. Wyświetlenie panelu
  overlay.classList.add("open");

  showToast(`WYBRANO: ${icon.filename}`);
}

function closeSettingsPanel() {
  const overlay = document.getElementById("settings-panel-overlay");
  if (overlay) {
    overlay.classList.remove("open");
  }
  if (typeof panelPickrInstances !== "undefined") {
    Object.values(panelPickrInstances).forEach((p) => {
      if (p && typeof p.hide === "function") p.hide();
    });
  }
  document.querySelectorAll(".tile").forEach((t) => t.classList.remove("tile-selected"));
  activeIconItem = null;
}

function readColorsFromSvgNode(svgEl) {
  const normalColor = document.getElementById("normal-color")?.value || "#575757";
  const glassColor = document.getElementById("glass-color")?.value || "#e3e3e5";

  const getCleanColor = (stopEl, fallback) => {
    if (!stopEl) return fallback;
    const col = stopEl.getAttribute("stop-color");
    if (!col) return fallback;
    if (col === "var(--normal-color-start)" || col === "#575757") return normalColor;
    if (col === "var(--normal-color-end)" || col === "#151515") return shadeColor(normalColor, -40);
    if (col === "var(--glass-color-start)" || col === "#E3E3E599") return glassColor + "99";
    if (col === "var(--glass-color-end)" || col === "#BBBBC099") return shadeColor(glassColor, -20) + "99";
    if (col.startsWith("var(")) return fallback;
    return col;
  };

  const s11 = svgEl.querySelector('stop[data-glass-11="on"]');
  const s12 = svgEl.querySelector('stop[data-glass-12="on"]');
  const s21 = svgEl.querySelector('stop[data-glass-21="on"]');
  const s22 = svgEl.querySelector('stop[data-glass-22="on"]');
  const sLight = svgEl.querySelector('stop[data-glass-light="on"]');

  applyColorToActiveSvg("glass-11", getCleanColor(s11, panelCurrentColors["glass-11"]), true, false);
  applyColorToActiveSvg("glass-12", getCleanColor(s12, panelCurrentColors["glass-12"]), true, false);
  applyColorToActiveSvg("glass-21", getCleanColor(s21, panelCurrentColors["glass-21"]), true, false);
  applyColorToActiveSvg("glass-22", getCleanColor(s22, panelCurrentColors["glass-22"]), true, false);
  applyColorToActiveSvg("glass-light", getCleanColor(sLight, panelCurrentColors["glass-light"]), true, false);
}

function applyColorToActiveSvg(colorId, colorValue, updatePickr = false, syncToTile = true) {
  panelCurrentColors[colorId] = colorValue;

  const previewBg = document.getElementById("panel-preview-bg");
  if (colorId === "bg" && previewBg) {
    previewBg.style.backgroundColor = colorValue;
  }

  const hostEl = document.getElementById("panel-svg-host");
  const svg = hostEl ? hostEl.querySelector("svg") : null;
  if (svg) {
    if (colorId === "glass-11") {
      svg.querySelectorAll('stop[data-glass-11="on"]').forEach((s) => s.setAttribute("stop-color", colorValue));
    } else if (colorId === "glass-12") {
      svg.querySelectorAll('stop[data-glass-12="on"]').forEach((s) => s.setAttribute("stop-color", colorValue));
    } else if (colorId === "glass-21") {
      svg.querySelectorAll('stop[data-glass-21="on"]').forEach((s) => s.setAttribute("stop-color", colorValue));
    } else if (colorId === "glass-22") {
      svg.querySelectorAll('stop[data-glass-22="on"]').forEach((s) => s.setAttribute("stop-color", colorValue));
    } else if (colorId === "glass-light") {
      svg.querySelectorAll('stop[data-glass-light="on"]').forEach((s) => s.setAttribute("stop-color", colorValue));
    }
  }

  // Zaktualizuj styl swatcha
  const targetEl = document.querySelector(`.panel-pickr-target[data-color-id="${colorId}"]`);
  if (targetEl) {
    targetEl.style.setProperty("--pcr-color", colorValue);
    const btn = targetEl.querySelector(".pcr-button");
    if (btn) btn.style.backgroundColor = colorValue;
  }

  // Zaktualizuj kontrolkę Pickr
  if (updatePickr && panelPickrInstances[colorId]) {
    panelPickrInstances[colorId].setColor(colorValue, true);
  }

  // Synchronizacja z kafelkiem w siatce
  if (syncToTile && activeIconItem) {
    syncActiveSvgToTile();
  }
}

function syncActiveSvgToTile() {
  if (!activeIconItem) return;
  const hostEl = document.getElementById("panel-svg-host");
  const svg = hostEl ? hostEl.querySelector("svg") : null;
  if (!svg) return;

  const newSvgCode = new XMLSerializer().serializeToString(svg);
  activeIconItem.icon.svg_code = newSvgCode;

  if (activeIconItem.svgContainerEl) {
    activeIconItem.svgContainerEl.innerHTML = newSvgCode;
  }
}

function updatePanelTransform() {
  const hostEl = document.getElementById("panel-svg-host");
  if (!hostEl) return;
  const svg = hostEl.querySelector("svg");
  const scaleX = panelFlipH ? -1 : 1;
  const scaleY = panelFlipV ? -1 : 1;

  if (svg) {
    let wrapper = svg.querySelector("g.nc-icon-wrapper") || svg.querySelector("g");
    if (wrapper) {
      wrapper.style.transformOrigin = "12px 12px";
      wrapper.style.transform = `rotate(${panelRotate}deg) scale(${scaleX}, ${scaleY})`;
    } else {
      svg.style.transformOrigin = "center";
      svg.style.transform = `rotate(${panelRotate}deg) scale(${scaleX}, ${scaleY})`;
    }
  }
  syncActiveSvgToTile();
}

// Inicjalizacja próbników Pickr w dokowanym panelu
function initPanelPickr() {
  const targets = document.querySelectorAll(".panel-pickr-target");
  targets.forEach((el) => {
    const colorId = el.getAttribute("data-color-id");
    const initialColor = el.getAttribute("data-default") || "rgba(255, 127, 0, 0.49)";

    if (typeof Pickr !== "undefined") {
      const pickr = Pickr.create({
        el: el,
        theme: "nano",
        default: initialColor,
        swatches: [
          "rgba(255, 127, 0, 0.49)",
          "rgba(0, 0, 0, 1)",
          "rgba(0, 212, 255, 0.65)",
          "rgba(168, 85, 247, 0.7)",
          "rgba(16, 185, 129, 0.68)",
          "rgba(239, 68, 68, 0.68)",
          "rgba(255, 255, 255, 0.5)"
        ],
        components: {
          preview: true,
          opacity: true,
          hue: true,
          interaction: {
            hex: true,
            rgba: true,
            input: true,
            clear: false,
            save: false
          }
        }
      });

      pickr.on("change", (color) => {
        const rgbaStr = color.toRGBA().toString(0);
        applyColorToActiveSvg(colorId, rgbaStr, false, true);
      });

      panelPickrInstances[colorId] = pickr;
    }
  });
}

function showToast(msg) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

// Renderowanie kafelków w siatce
function renderTiles(data) {
  const grid = document.getElementById("icon-grid");
  grid.innerHTML = "";

  if (!data || !data.icons) return;

  data.icons.forEach((icon) => {
    const tile = document.createElement("div");
    tile.className = "tile";

    const svgContainer = document.createElement("div");
    svgContainer.className = "tile-svg";

    let svgCode = icon.svg_code;

    // Podmiana statycznych kolorów na CSS Variables
    svgCode = svgCode.replace(/stop-color="#575757"/gi, 'stop-color="var(--normal-color-start)"');
    svgCode = svgCode.replace(/stop-color="#151515"/gi, 'stop-color="var(--normal-color-end)"');
    svgCode = svgCode.replace(/stop-color="#E3E3E599"/gi, 'stop-color="var(--glass-color-start)"');
    svgCode = svgCode.replace(/stop-color="#BBBBC099"/gi, 'stop-color="var(--glass-color-end)"');

    svgContainer.innerHTML = svgCode;

    const label = document.createElement("span");
    label.className = "tile-name";
    label.textContent = icon.filename;

    const actions = document.createElement("div");
    actions.className = "tile-actions btn-bg";

    // 1. Przycisk Edytuj (Otwiera panel ustawień)
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edytuj";
    editBtn.className = "btn btn-settings";
    editBtn.title = "Otwórz panel ustawień i edycji dla tej ikony";
    editBtn.onclick = (e) => {
      e.stopPropagation();
      openSettingsPanel(icon, tile, svgContainer);
    };

    // 2. Kopiuj nazwę
    const copyNameBtn = document.createElement("button");
    copyNameBtn.textContent = "nazwę";
    copyNameBtn.className = "btn";
    copyNameBtn.onclick = (e) => {
      e.stopPropagation();
      copyToClipboard(icon.filename, copyNameBtn);
    };

    // 3. Kopiuj SVG
    const copySvgBtn = document.createElement("button");
    copySvgBtn.textContent = "SVG";
    copySvgBtn.className = "btn";
    copySvgBtn.onclick = (e) => {
      e.stopPropagation();
      const normalColor = document.getElementById("normal-color").value;
      const glassColor = document.getElementById("glass-color").value;
      const shadowColor = document.getElementById("shadow-color").value;
      const shadowOpacity = document.getElementById("shadow-opacity").value;
      const shadowBlur = document.getElementById("shadow-blur").value;
      const shadowOffsetX = document.getElementById("shadow-offset-x").value;
      const shadowOffsetY = document.getElementById("shadow-offset-y").value;

      const normalColorStart = normalColor;
      const normalColorEnd = shadeColor(normalColor, -40);
      const glassColorStart = glassColor + "99";
      const glassColorEnd = shadeColor(glassColor, -20) + "99";
      const shadowRgba = hexToRgba(shadowColor, shadowOpacity);
      const dropShadowFilter = `drop-shadow(${shadowOffsetX}px ${shadowOffsetY}px ${shadowBlur}px ${shadowRgba})`;

      let dynamicSvg = icon.svg_code;
      dynamicSvg = dynamicSvg.replace('<svg', `<svg style="filter: ${dropShadowFilter};"`);
      dynamicSvg = dynamicSvg.replace(/stop-color="#575757"/gi, `stop-color="${normalColorStart}"`);
      dynamicSvg = dynamicSvg.replace(/stop-color="#151515"/gi, `stop-color="${normalColorEnd}"`);
      dynamicSvg = dynamicSvg.replace(/stop-color="#E3E3E599"/gi, `stop-color="${glassColorStart}"`);
      dynamicSvg = dynamicSvg.replace(/stop-color="#BBBBC099"/gi, `stop-color="${glassColorEnd}"`);

      copyToClipboard(dynamicSvg, copySvgBtn);
    };

    actions.appendChild(editBtn);
    actions.appendChild(copyNameBtn);
    actions.appendChild(copySvgBtn);

    tile.appendChild(svgContainer);
    tile.appendChild(label);
    tile.appendChild(actions);

    tile.onclick = () => {
      openSettingsPanel(icon, tile, svgContainer);
    };

    grid.appendChild(tile);
  });
}

// Inicjalizacja zdarzeń panelu
function getCleanSvgWithCurrentShadow(svg) {
  const clone = svg.cloneNode(true);
  const shadowColor = document.getElementById("shadow-color")?.value || "#000000";
  const shadowOpacity = document.getElementById("shadow-opacity")?.value || "25";
  const shadowBlur = document.getElementById("shadow-blur")?.value || "8";
  const shadowOffsetX = document.getElementById("shadow-offset-x")?.value || "0";
  const shadowOffsetY = document.getElementById("shadow-offset-y")?.value || "6";
  const shadowRgba = hexToRgba(shadowColor, shadowOpacity);
  const dropShadowFilter = `drop-shadow(${shadowOffsetX}px ${shadowOffsetY}px ${shadowBlur}px ${shadowRgba})`;

  let rawSvg = new XMLSerializer().serializeToString(clone);
  if (!rawSvg.includes("filter:")) {
    rawSvg = rawSvg.replace('<svg', `<svg style="filter: ${dropShadowFilter};"`);
  }
  return rawSvg;
}

function setupSettingsPanelEvents() {
  const overlay = document.getElementById("settings-panel-overlay");
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeSettingsPanel();
      }
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSettingsPanel();
    }
  });

  const panelCloseBtn = document.getElementById("panel-close-btn");
  if (panelCloseBtn) panelCloseBtn.addEventListener("click", closeSettingsPanel);

  const panelResetBtn = document.getElementById("panel-reset-btn");
  if (panelResetBtn) {
    panelResetBtn.addEventListener("click", () => {
      if (!activeIconItem) return;
      const hostEl = document.getElementById("panel-svg-host");
      if (!hostEl) return;

      const parser = new DOMParser();
      const doc = parser.parseFromString(activeIconItem.initialCode, "image/svg+xml");
      const initialSvg = doc.documentElement;
      ensureGlassStopsOnSvg(initialSvg);

      hostEl.innerHTML = "";
      hostEl.appendChild(initialSvg);

      Object.keys(panelPresets.amber).forEach((id) => {
        applyColorToActiveSvg(id, panelPresets.amber[id], true, true);
      });

      const sizeInput = document.getElementById("panel-size-input");
      if (sizeInput) sizeInput.value = 48;
      const paddingInput = document.getElementById("panel-padding-input");
      if (paddingInput) paddingInput.value = 0;
      const rotateInput = document.getElementById("panel-rotate-input");
      if (rotateInput) rotateInput.value = 0;
      panelRotate = 0;
      panelFlipH = false;
      panelFlipV = false;
      const flipHBtn = document.getElementById("panel-flip-h");
      const flipVBtn = document.getElementById("panel-flip-v");
      if (flipHBtn) flipHBtn.classList.remove("active");
      if (flipVBtn) flipVBtn.classList.remove("active");
      updatePanelTransform();

      document.querySelectorAll(".preset-pill").forEach((p) => p.classList.remove("active"));
      const firstPreset = document.querySelector(".preset-pill");
      if (firstPreset) firstPreset.classList.add("active");

      showToast("ZRESETOWANO DO POCZĄTKOWYCH!");
    });
  }

  // Presety
  document.querySelectorAll(".preset-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".preset-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      const presetKey = pill.getAttribute("data-preset");
      const selected = panelPresets[presetKey];
      if (selected) {
        Object.keys(selected).forEach((id) => {
          applyColorToActiveSvg(id, selected[id], true, true);
        });
        showToast(`PALETA: ${pill.textContent.trim()}`);
      }
    });
  });

  // Geometria
  const sizeInput = document.getElementById("panel-size-input");
  if (sizeInput) {
    sizeInput.addEventListener("input", (e) => {
      const val = parseInt(e.target.value) || 48;
      const hostEl = document.getElementById("panel-svg-host");
      const svg = hostEl ? hostEl.querySelector("svg") : null;
      if (svg) {
        svg.setAttribute("width", `${val}px`);
        svg.setAttribute("height", `${val}px`);
        syncActiveSvgToTile();
      }
    });
  }

  const paddingInput = document.getElementById("panel-padding-input");
  if (paddingInput) {
    paddingInput.addEventListener("input", (e) => {
      const val = parseInt(e.target.value) || 0;
      const hostEl = document.getElementById("panel-svg-host");
      const svg = hostEl ? hostEl.querySelector("svg") : null;
      if (svg) {
        svg.style.padding = `${val}px`;
        syncActiveSvgToTile();
      }
    });
  }

  const rotateInput = document.getElementById("panel-rotate-input");
  if (rotateInput) {
    rotateInput.addEventListener("input", (e) => {
      panelRotate = parseInt(e.target.value) || 0;
      updatePanelTransform();
    });
  }

  const flipHBtn = document.getElementById("panel-flip-h");
  if (flipHBtn) {
    flipHBtn.addEventListener("click", () => {
      panelFlipH = !panelFlipH;
      flipHBtn.classList.toggle("active", panelFlipH);
      updatePanelTransform();
    });
  }

  const flipVBtn = document.getElementById("panel-flip-v");
  if (flipVBtn) {
    flipVBtn.addEventListener("click", () => {
      panelFlipV = !panelFlipV;
      flipVBtn.classList.toggle("active", panelFlipV);
      updatePanelTransform();
    });
  }

  // Kopiowanie z panelu
  const copyBtn = document.getElementById("panel-copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      if (!activeIconItem) return;
      const hostEl = document.getElementById("panel-svg-host");
      const svg = hostEl ? hostEl.querySelector("svg") : null;
      if (!svg) return;

      const rawSvg = getCleanSvgWithCurrentShadow(svg);
      const formatSelect = document.getElementById("panel-format");
      const format = formatSelect ? formatSelect.value : "svg";
      let textToCopy = rawSvg;

      if (format === "tsx") {
        const compName = activeIconItem.icon.filename.replace(".svg", "").replace(/[^a-zA-Z0-9]/g, "");
        textToCopy = `export const ${compName || "Icon"} = (props: React.SVGProps<SVGSVGElement>) => (\n  ${rawSvg.replace(/class=/g, "className=")}\n);`;
      }

      navigator.clipboard.writeText(textToCopy).then(() => {
        const copyTextEl = document.getElementById("panel-copy-text");
        if (copyTextEl) copyTextEl.textContent = "ok";
        showToast("SKOPIOWANO KOD DO SCHOWKA!");
        setTimeout(() => {
          if (copyTextEl) copyTextEl.textContent = "KOPIUJ";
        }, 2000);
      });
    });
  }

  // Pobieranie z panelu
  const downloadBtn = document.getElementById("panel-download-btn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      if (!activeIconItem) return;
      const hostEl = document.getElementById("panel-svg-host");
      const svg = hostEl ? hostEl.querySelector("svg") : null;
      if (!svg) return;

      const rawSvg = getCleanSvgWithCurrentShadow(svg);
      const blob = new Blob([rawSvg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = activeIconItem.icon.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`POBRANO PLIK: ${activeIconItem.icon.filename}`);
    });
  }
}

// Główna inicjalizacja po załadowaniu DOM
document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamiczne wygenerowanie panelu ustawień i toastu przez JS
  createSettingsPanelDOM();
  setupSettingsPanelEvents();
  initPanelPickr();

  // 2. Nasłuchiwacze dla głównego panelu sterowania na górze
  const inputs = [
    "normal-color",
    "glass-color",
    "shadow-color",
    "shadow-opacity",
    "shadow-blur",
    "shadow-offset-x",
    "shadow-offset-y",
  ];

  inputs.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updateColors);
  });

  // 3. Pobieranie danych ikon
  fetch("glass_icons.json")
    .then((response) => response.json())
    .then((data) => {
      renderTiles(data);
      updateColors();
    })
    .catch((error) => console.error("Błąd pobierania JSON:", error));

  // 4. Przełącznik motywu
  const themeToggleBtn = document.getElementById("theme-toggle");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      document.documentElement.classList.add("theme-switching");
      const currentTheme = document.documentElement.getAttribute("data-theme");

      if (currentTheme === "dark") {
        document.documentElement.removeAttribute("data-theme");
        document.documentElement.removeAttribute("theme");
        themeToggleBtn.innerHTML = "Ciemny";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        document.documentElement.setAttribute("theme", "dark");
        themeToggleBtn.innerHTML = "Jasny";
      }

      window.getComputedStyle(document.documentElement).cssText;
      setTimeout(() => {
        document.documentElement.classList.remove("theme-switching");
      }, 50);
    });
  }
});

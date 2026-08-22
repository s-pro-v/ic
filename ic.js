// Poprawiona funkcja do przyciemniania koloru HEX, aby zachować efekt gradientu
// Zapewnia poprawne ograniczenie do 0-255 i generowanie 2-cyfrowych kodów HEX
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

// Konwersja HEX na RGBA, co pozwala obsługiwać przezroczystość cienia
function hexToRgba(hex, opacity) {
  let r = parseInt(hex.substring(1, 3), 16);
  let g = parseInt(hex.substring(3, 5), 16);
  let b = parseInt(hex.substring(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity / 100})`;
}

// Funkcja aktualizująca zmienne CSS na podstawie wybranych wartości (Tokeny)
function updateColors() {
  const normalColor = document.getElementById("normal-color").value;
  const glassColor = document.getElementById("glass-color").value;
  const shadowColor = document.getElementById("shadow-color").value;
  const shadowOpacity = document.getElementById("shadow-opacity").value;
  const shadowBlur = document.getElementById("shadow-blur").value;
  const shadowOffsetX = document.getElementById("shadow-offset-x").value;
  const shadowOffsetY = document.getElementById("shadow-offset-y").value;

  // Aktualizacja kolorów normalnych
  document.documentElement.style.setProperty(
    "--normal-color-start",
    normalColor,
  );
  document.documentElement.style.setProperty(
    "--normal-color-end",
    shadeColor(normalColor, -40),
  );

  // Aktualizacja kolorów szkła
  document.documentElement.style.setProperty(
    "--glass-color-start",
    glassColor + "99",
  );
  document.documentElement.style.setProperty(
    "--glass-color-end",
    shadeColor(glassColor, -20) + "99",
  );

  // Aktualizacja cienia (kolor i intensywność)
  document.documentElement.style.setProperty(
    "--icon-shadow",
    hexToRgba(shadowColor, shadowOpacity),
  );

  // Aktualizacja parametrów rozmycia i dystansu (dodajemy px)
  document.documentElement.style.setProperty(
    "--icon-shadow-blur",
    shadowBlur + "px",
  );
  document.documentElement.style.setProperty(
    "--icon-shadow-offset-x",
    shadowOffsetX + "px",
  );
  document.documentElement.style.setProperty(
    "--icon-shadow-offset-y",
    shadowOffsetY + "px",
  );
}

// Funkcja pomocnicza do kopiowania z efektem wizualnym
function copyToClipboard(text, buttonElement) {
  navigator.clipboard.writeText(text)
    .then(() => {
      const originalText = buttonElement.textContent;
      buttonElement.textContent = "Skopiowano!";
      buttonElement.style.backgroundColor = "#4caf50"; // Opcjonalna zmiana koloru na sukces

      setTimeout(() => {
        buttonElement.textContent = originalText;
        buttonElement.style.backgroundColor = ""; // Powrót do domyślnego
      }, 1500);
    })
    .catch((err) => console.error("Błąd kopiowania:", err));
}

// Zaktualizowana funkcja renderująca kafelki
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

    // Podmiana statycznych kolorów na CSS Variables (Tokeny) dla podglądu w przeglądarce
    svgCode = svgCode.replace(/stop-color="#575757"/gi, 'stop-color="var(--normal-color-start)"');
    svgCode = svgCode.replace(/stop-color="#151515"/gi, 'stop-color="var(--normal-color-end)"');
    svgCode = svgCode.replace(/stop-color="#E3E3E599"/gi, 'stop-color="var(--glass-color-start)"');
    svgCode = svgCode.replace(/stop-color="#BBBBC099"/gi, 'stop-color="var(--glass-color-end)"');

    svgContainer.innerHTML = svgCode;

    const label = document.createElement("span");
    label.className = "tile-name";
    label.textContent = icon.filename;

    // Kontener na przyciski kopiowania
    const actions = document.createElement("div");
    actions.className = "tile-actions";

    // Przycisk kopiowania nazwy
    const copyNameBtn = document.createElement("button");
    copyNameBtn.textContent = "nazwę";
    copyNameBtn.onclick = () => copyToClipboard(icon.filename, copyNameBtn);

    // Przycisk kopiowania SVG - Kopiuje dynamiczny kod z wklejonymi wartościami
    const copySvgBtn = document.createElement("button");
    copySvgBtn.textContent = "SVG";
    copySvgBtn.onclick = () => {
      // 1. Pobierz aktualne wartości z inputów
      const normalColor = document.getElementById("normal-color").value;
      const glassColor = document.getElementById("glass-color").value;
      const shadowColor = document.getElementById("shadow-color").value;
      const shadowOpacity = document.getElementById("shadow-opacity").value;
      const shadowBlur = document.getElementById("shadow-blur").value;
      const shadowOffsetX = document.getElementById("shadow-offset-x").value;
      const shadowOffsetY = document.getElementById("shadow-offset-y").value;

      // 2. Oblicz konkretne wartości kolorów i cienia
      const normalColorStart = normalColor;
      const normalColorEnd = shadeColor(normalColor, -40);
      const glassColorStart = glassColor + "99";
      const glassColorEnd = shadeColor(glassColor, -20) + "99";
      const shadowRgba = hexToRgba(shadowColor, shadowOpacity);

      // 3. Stwórz ciąg filtra drop-shadow
      const dropShadowFilter = `drop-shadow(${shadowOffsetX}px ${shadowOffsetY}px ${shadowBlur}px ${shadowRgba})`;

      // 4. Generuj dynamiczny kod SVG, wklejając obliczone wartości
      let dynamicSvg = icon.svg_code;

      // Wklejanie filtra jako stylu inline bezpośrednio do elementu SVG
      dynamicSvg = dynamicSvg.replace('<svg', `<svg style="filter: ${dropShadowFilter};"`);

      // Wklejanie konkretnych kolorów w miejsce statycznych
      dynamicSvg = dynamicSvg.replace(/stop-color="#575757"/gi, `stop-color="${normalColorStart}"`);
      dynamicSvg = dynamicSvg.replace(/stop-color="#151515"/gi, `stop-color="${normalColorEnd}"`);
      dynamicSvg = dynamicSvg.replace(/stop-color="#E3E3E599"/gi, `stop-color="${glassColorStart}"`);
      dynamicSvg = dynamicSvg.replace(/stop-color="#BBBBC099"/gi, `stop-color="${glassColorEnd}"`);

      // 5. Kopiuj wygenerowany, dynamiczny kod do schowka
      copyToClipboard(dynamicSvg, copySvgBtn);
    };

    actions.appendChild(copyNameBtn);
    actions.appendChild(copySvgBtn);

    tile.appendChild(svgContainer);
    tile.appendChild(label);
    tile.appendChild(actions); // Dodajemy przyciski do kafelka

    grid.appendChild(tile);
  });
}
// Inicjalizacja i nasłuchiwacze zdarzeń
document.addEventListener("DOMContentLoaded", () => {
  // Rejestrowanie nasłuchiwaczy dla wszystkich wejść w panelu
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
    document.getElementById(id).addEventListener("input", updateColors);
  });

  // Pobieranie danych z JSON
  fetch("glass_icons.json")
    .then((response) => response.json())
    .then((data) => {
      renderTiles(data);
      updateColors(); // Początkowa aktualizacja tokenów
    })
    .catch((error) => console.error("Błąd pobierania JSON:", error));

  // Obsługa przełącznika motywów
  // Obsługa przełącznika motywów z blokadą animacji
  const themeToggleBtn = document.getElementById("theme-toggle");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      // 1. Dodaj klasę blokującą tranzycje
      document.documentElement.classList.add("theme-switching");

      const currentTheme = document.documentElement.getAttribute("data-theme");

      if (currentTheme === "dark") {
        document.documentElement.removeAttribute("data-theme");
        themeToggleBtn.innerHTML = "Ciemny";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        themeToggleBtn.innerHTML = "Jasny";
      }

      // 2. Wymuś reflow (przeliczenie stylów), aby przeglądarka od razu zaaplikowała brak tranzycji
      window.getComputedStyle(document.documentElement).cssText;

      // 3. Zdejmij klasę po minimalnym opóźnieniu
      setTimeout(() => {
        document.documentElement.classList.remove("theme-switching");
      }, 50);
    });
  }
});
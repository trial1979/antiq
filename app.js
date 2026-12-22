const translations = {
  pl: {
    scanPrompt: "Fotografuj i eksploruj z Antiq",
    cameraBtn: "📷 Zrób zdjęcie",
    galleryBtn: "🖼️ Galeria / dysk",
    scanHint: "Lub przeciągnij i upuść zdjęcie tutaj",
    invalidFile: "Wybierz plik graficzny (JPG, PNG, WEBP).",
    tldrTitle: "Skrótowy opis i wycena",
    aboutTitle: "O przedmiocie",
    priceTitle: "Szacowana cena rynkowa",
    historyTitle: "Szczegóły wyceny",
    analyzing: "Analizowanie antyku przez Antiq AI...",
    copyBtn: "📋 Kopiuj opis",
    copiedBtn: "✅ Skopiowano",
    downloadBtn: "⬇️ Pobierz .txt",
    copiedMsg: "Opis skopiowany do schowka.",
    downloadedMsg: "Pobrano raport .txt.",
    nothingToExport: "Brak gotowego opisu do wyeksportowania.",
    copyError: "Nie udało się skopiować do schowka.",
    defaultTldr: "Krótki werdykt i widełki pojawią się po analizie.",
    defaultName: "Przedmiot antyczny",
    defaultPrice: "Do wyceny indywidualnej",
    defaultHistory: "Brak opisu historii.",
    errorTitle: "Błąd analizy rzeczoznawcy",
    errorPrefix: "Szczegóły błędu: ",
  },
  en: {
    scanPrompt: "Capture & Explore with Antiq",
    cameraBtn: "📷 Take photo",
    galleryBtn: "🖼️ Gallery / disk",
    scanHint: "Or drag and drop an image here",
    invalidFile: "Please select an image file (JPG, PNG, WEBP).",
    tldrTitle: "Quick Summary & Value",
    aboutTitle: "About Item",
    priceTitle: "Estimated Market Value",
    historyTitle: "Appraisal Breakdown",
    analyzing: "Analyzing antique via Antiq AI...",
    copyBtn: "📋 Copy description",
    copiedBtn: "✅ Copied",
    downloadBtn: "⬇️ Download .txt",
    copiedMsg: "Description copied to clipboard.",
    downloadedMsg: "Downloaded .txt report.",
    nothingToExport: "No completed analysis available to export.",
    copyError: "Could not copy to clipboard.",
    defaultTldr: "Quick verdict and range will appear after analysis.",
    defaultName: "Antique object",
    defaultPrice: "Requires individual appraisal",
    defaultHistory: "No history analysis available.",
    errorTitle: "Appraiser analysis error",
    errorPrefix: "Error details: ",
  },
};

let currentLang =
  localStorage.getItem("app_lang") ||
  (navigator.language && navigator.language.startsWith("pl") ? "pl" : "en");

let lastAnalysisResult = null;

document.addEventListener("DOMContentLoaded", () => {
  const langSelect = document.getElementById("lang-select");
  if (langSelect) {
    langSelect.value = currentLang;
  }
  applyLanguageTexts();
  setupDragAndDrop();
});

function changeLanguage(lang) {
  currentLang = lang === "en" ? "en" : "pl";
  localStorage.setItem("app_lang", currentLang);
  applyLanguageTexts();
}

function applyLanguageTexts() {
  const t = translations[currentLang];
  document.getElementById("ui-scan-prompt").innerText = t.scanPrompt;
  document.getElementById("btn-camera").innerText = t.cameraBtn;
  document.getElementById("btn-gallery").innerText = t.galleryBtn;
  document.getElementById("ui-scan-hint").innerText = t.scanHint;
  const tldrLabel = document.getElementById("ui-tldr-label");
  if (tldrLabel) tldrLabel.innerText = t.tldrTitle;
  document.getElementById("ui-title-label").innerText = t.aboutTitle;
  document.getElementById("ui-price-label").innerText = t.priceTitle;
  document.getElementById("ui-history-label").innerText = t.historyTitle;
  document.getElementById("btn-copy").innerText = t.copyBtn;
  document.getElementById("btn-download").innerText = t.downloadBtn;
}

function setExportStatus(message) {
  const statusEl = document.getElementById("export-status");
  if (statusEl) {
    statusEl.innerText = message || "";
  }
}

function setupDragAndDrop() {
  const scannerBox = document.getElementById("scanner-box");
  if (!scannerBox) return;

  scannerBox.addEventListener("dragover", (event) => {
    event.preventDefault();
    scannerBox.classList.add("is-dragover");
  });

  scannerBox.addEventListener("dragleave", () => {
    scannerBox.classList.remove("is-dragover");
  });

  scannerBox.addEventListener("drop", (event) => {
    event.preventDefault();
    scannerBox.classList.remove("is-dragover");
    const file =
      event.dataTransfer &&
      event.dataTransfer.files &&
      event.dataTransfer.files[0];
    if (file) {
      processImageFile(file);
    }
  });
}

// Zmniejsza zdjęcie (maks. 1024 px po dłuższym boku) i zamienia na JPEG.
function resizeImage(dataUrl, maxSize = 1024) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => reject(new Error("Nie udało się wczytać zdjęcia."));
    img.src = dataUrl;
  });
}

// Obsługa wyboru pliku z inputów (aparat lub galeria/dysk)
function handleImageSelection(event) {
  const file = event.target.files && event.target.files[0];
  if (file) {
    processImageFile(file);
  }
  event.target.value = "";
}

function safeText(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value).trim();
  }
  return "";
}

function getFieldLabels(lang) {
  if (lang === "en") {
    return {
      cat: "Category",
      era: "Period / Era",
      origin: "Origin",
      cond: "Condition & risks",
      check: "What to check in person",
      verdict: "Buying verdict",
    };
  }
  return {
    cat: "Kategoria",
    era: "Okres / Epoka",
    origin: "Pochodzenie",
    cond: "Stan i ryzyka",
    check: "Co sprawdzić na żywo",
    verdict: "Szybki werdykt zakupowy",
  };
}

function buildHistoryRows(result, labels) {
  return [
    [labels.cat, result.kategoria],
    [labels.era, result.okres],
    [labels.origin, result.pochodzenie],
    [labels.cond, result.stan_ryzyka],
    [labels.check, result.co_sprawdzic],
    [labels.verdict, result.werdykt],
  ]
    .map(([label, value]) => [label, safeText(value)])
    .filter(([, value]) => value.length > 0);
}

function isGraphicResult(result) {
  const blob = [
    safeText(result.nazwa),
    safeText(result.kategoria),
    safeText(result.tldr),
  ]
    .join(" ")
    .toLowerCase();
  return (
    blob.includes("grafik") ||
    blob.includes("non-antique") ||
    blob.includes("digital graphic")
  );
}

function renderHistoryBreakdown(container, result, labels, fallbackText) {
  const rows = buildHistoryRows(result, labels);
  container.innerHTML = "";

  if (!rows.length) {
    const p = document.createElement("p");
    p.style.margin = "0";
    p.style.lineHeight = "1.5";
    p.textContent = fallbackText;
    container.appendChild(p);
    return;
  }

  rows.forEach(([label, value], index) => {
    const p = document.createElement("p");
    p.style.margin = index === rows.length - 1 ? "0" : "0 0 14px 0";
    p.style.lineHeight = "1.5";

    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;

    p.appendChild(strong);
    p.appendChild(document.createTextNode(value));
    container.appendChild(p);
  });
}

function setTldrState(text, isGraphic = false) {
  const tldrEl = document.getElementById("res-tldr");
  const tldrCard = document.getElementById("tldr-card");
  if (tldrEl) {
    tldrEl.innerText = text;
  }
  if (tldrCard) {
    tldrCard.classList.toggle("is-graphic", Boolean(isGraphic));
  }
}

function renderAnalysisState(mode, payload = {}) {
  const t = translations[currentLang];
  const resultsSection = document.getElementById("results-section");
  const nameEl = document.getElementById("res-name");
  const priceEl = document.getElementById("res-price");
  const historyEl = document.getElementById("res-history");

  if (resultsSection) resultsSection.style.display = "block";

  if (mode === "loading") {
    setTldrState("⏳ ...", false);
    nameEl.innerText = t.analyzing;
    priceEl.innerText = "⏳ ...";
    historyEl.innerHTML = "";
    historyEl.innerText = "⏳ ...";
    return;
  }

  if (mode === "error") {
    setTldrState("—", false);
    nameEl.innerText = t.errorTitle;
    priceEl.innerText = "—";
    historyEl.innerHTML = "";
    historyEl.innerText = t.errorPrefix + safeText(payload.message);
    return;
  }

  const { result, normalized, labels } = payload;
  setTldrState(normalized.tldr, isGraphicResult(result));
  nameEl.innerText = normalized.nazwa;
  priceEl.innerText = normalized.cena;
  renderHistoryBreakdown(
    historyEl,
    result,
    labels,
    safeText(result.historia) || t.defaultHistory,
  );
}

// Wspólna funkcja przetwarzania i analizy zdjęcia
function processImageFile(file) {
  const t = translations[currentLang];

  if (!file.type || !file.type.startsWith("image/")) {
    alert(t.invalidFile);
    return;
  }

  const reader = new FileReader();
  reader.onload = async function (e) {
    lastAnalysisResult = null;
    setExportStatus("");
    renderAnalysisState("loading");

    try {
      const base64Image = await resizeImage(e.target.result);
      document.getElementById("image-preview").src = base64Image;

      const result = await analyzeImageWithAI(base64Image);
      const labels = getFieldLabels(currentLang);
      const rows = buildHistoryRows(result, labels);

      const formattedHistory = rows.length
        ? rows.map(([label, value]) => `${label}: ${value}`).join("\n\n")
        : safeText(result.historia) || t.defaultHistory;

      const tldrText =
        safeText(result.tldr) ||
        safeText(result.werdykt) ||
        t.defaultTldr;

      const normalized = {
        tldr: tldrText,
        nazwa: safeText(result.nazwa) || t.defaultName,
        cena: safeText(result.cena) || t.defaultPrice,
        historia: formattedHistory,
        lang: currentLang,
        timestamp: new Date().toISOString(),
      };

      lastAnalysisResult = normalized;
      renderAnalysisState("success", { result, normalized, labels });
    } catch (error) {
      console.error("Błąd podczas analizy:", error);
      lastAnalysisResult = null;
      renderAnalysisState("error", {
        message: error && error.message ? error.message : String(error),
      });
    }
  };
  reader.readAsDataURL(file);
}

function getApiEndpoint() {
  if (
    typeof window !== "undefined" &&
    window.ANTIQ_CONFIG &&
    typeof window.ANTIQ_CONFIG.apiUrl === "string" &&
    window.ANTIQ_CONFIG.apiUrl.trim()
  ) {
    return window.ANTIQ_CONFIG.apiUrl.trim();
  }
  return "/api/analyze";
}

function buildSystemPrompt(lang) {
  if (lang === "en") {
    return `You are an accomplished appraiser and expert in antiques, fine art, and curiosities.
Your analyses are precise, concise, and practical for buyers and collectors.
Answer exclusively in English.

CRITICAL IMAGE VERIFICATION RULE:
Before appraising anything, determine whether the image is a genuine photograph of a physical object.
If the image is 2D/3D graphic design, an illustration, AI render, screenshot, meme, logo, digital sketch, or flat web graphic:
- DO NOT appraise it and DO NOT state an era as certain,
- set "tldr" to "Not a physical object — skip appraisal.",
- set "nazwa" to "Graphic / non-antique (no physical object)",
- set "cena" to "No valuation",
- set "kategoria" to "Digital graphic / non-antique",
- set "okres" to "N/A",
- set "pochodzenie" to "N/A",
- set "stan_ryzyka" to "Digital file, not a physical object.",
- set "co_sprawdzic" to "Upload a real photo of the physical item.",
- set "werdykt" to "Skip (not an antique).".

Return the response EXCLUSIVELY as raw JSON (no markdown fences such as \`\`\`json):
{
  "tldr": "1 short mobile summary sentence: verdict + value range (e.g. Skip repro; worth under £80).",
  "nazwa": "Short item name (max 1 line)",
  "cena": "Short market range (e.g. £50 - £90) or No valuation",
  "kategoria": "e.g. Porcelain / Silver / Furniture / Watch",
  "okres": "Estimated period / era (max 1 line)",
  "pochodzenie": "Likely country / region / manufactory",
  "stan_ryzyka": "Visible condition & main risks (1-2 short sentences)",
  "co_sprawdzic": "What to verify in person, e.g. maker's mark, base, patina (1-2 short sentences)",
  "werdykt": "Quick buying verdict: e.g. Worth checking / Buy below £X / Caution (repro risk)"
}`;
  }

  return `Jesteś wybitnym rzeczoznawcą i ekspertem ds. antyków, dzieł sztuki oraz osobliwości.
Twoje analizy są precyzyjne, zwięzłe i praktyczne dla kupujących i kolekcjonerów.
Odpowiedz wyłącznie w języku polskim.

ZASADA WERYFIKACJI OBRAZU (KRYTYCZNA):
Zanim ocenisz obiekt, oceń czy obraz to prawdziwe zdjęcie fizycznego przedmiotu.
Jeśli obraz jest grafiką 2D/3D, ilustracją, renderem AI, zrzutem ekranu, memem, logotypem, szkicem cyfrowym lub płaską grafiką z internetu:
- NIE wyceniaj obiektu i NIE podawaj epoki jako pewnej,
- w polu "tldr" wpisz "To nie jest fizyczny obiekt — pomiń wycenę.",
- w polu "nazwa" wpisz "Grafika / nie-antyk (brak fizycznego obiektu)",
- w polu "cena" wpisz "Brak wyceny",
- w polu "kategoria" wpisz "Grafika cyfrowa / nie-antyk",
- w polu "okres" wpisz "Nie dotyczy",
- w polu "pochodzenie" wpisz "Nie dotyczy",
- w polu "stan_ryzyka" wpisz "Plik graficzny, brak obiektu fizycznego.",
- w polu "co_sprawdzic" wpisz "Wgraj prawdziwe zdjęcie przedmiotu.",
- w polu "werdykt" wpisz "Pominąć (to nie jest antyk).".

Zwróć odpowiedź WYŁĄCZNIE w czystym formacie JSON (bez bloków kodowych typu \`\`\`json):
{
  "tldr": "1 krótkie zdanie pod telefon: werdykt + widełki (np. Reprodukcja; brać tylko poniżej 350 PLN).",
  "nazwa": "Krótka nazwa przedmiotu (max 1 linia)",
  "cena": "Krótkie widełki rynkowe (np. 250 - 450 PLN lub £50 - £90) lub Brak wyceny",
  "kategoria": "np. Porcelana / Srebro / Meble / Zegarek",
  "okres": "Szacowany okres / epoka (max 1 linia)",
  "pochodzenie": "Prawdopodobny kraj / region / wytwórnia",
  "stan_ryzyka": "Widoczny stan i główne ryzyka (1–2 krótkie zdania)",
  "co_sprawdzic": "Co sprawdzić na żywo, np. sygnatura, spód, patyna (1–2 krótkie zdania)",
  "werdykt": "Szybki werdykt zakupowy, np. Warto obejrzeć / Brać poniżej X / Ostrożnie (ryzyko kopii)"
}`;
}

function normalizeJsonCandidate(raw) {
  return raw
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .replace(/,\s*([}\]])/g, "$1")
    .trim();
}

function parseFallbackFields(text) {
  const extract = (key) => {
    const doubleQuoted = text.match(
      new RegExp(`"${key}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "i"),
    );
    if (doubleQuoted) {
      return doubleQuoted[1].replace(/\\"/g, '"').replace(/\\n/g, "\n");
    }
    const singleQuoted = text.match(
      new RegExp(`'${key}'\\s*:\\s*'((?:[^'\\\\]|\\\\.)*)'`, "i"),
    );
    if (singleQuoted) {
      return singleQuoted[1].replace(/\\'/g, "'").replace(/\\n/g, "\n");
    }
    const unclosed = text.match(
      new RegExp(`"${key}"\\s*:\\s*"([^"\\r\\n]+)`, "i"),
    );
    return unclosed ? unclosed[1].replace(/\\n/g, "\n") : "";
  };

  const fallback = {
    tldr: extract("tldr"),
    nazwa: extract("nazwa"),
    cena: extract("cena"),
    kategoria: extract("kategoria"),
    okres: extract("okres"),
    pochodzenie: extract("pochodzenie"),
    stan_ryzyka: extract("stan_ryzyka"),
    co_sprawdzic: extract("co_sprawdzic"),
    werdykt: extract("werdykt"),
    historia: extract("historia"),
  };

  const hasAnyValue = Object.values(fallback).some(
    (v) => safeText(v).length > 0,
  );
  return hasAnyValue ? fallback : null;
}

// Komunikacja z backendem Antiq (/api/analyze lub skonfigurowanym endpointem)
async function analyzeImageWithAI(base64Image) {
  const mimeType = base64Image.split(";")[0].split(":")[1] || "image/jpeg";
  const base64Data = base64Image.split(",")[1];
  const systemPrompt = buildSystemPrompt(currentLang);

  const response = await fetch(getApiEndpoint(), {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mimeType,
                data: base64Data,
              },
            },
            {
              type: "text",
              text:
                currentLang === "pl"
                  ? "Dokonaj eksperckiej ekspertyzy i wyceny tego antyku po polsku."
                  : "Provide an expert appraisal and historical/style analysis of this antique in English.",
            },
          ],
        },
      ],
    }),
  });

  const rawBody = await response.text();
  let responseData;
  try {
    responseData = JSON.parse(rawBody);
  } catch (e) {
    throw new Error(
      `Niepoprawna odpowiedź serwera (HTTP ${response.status}): ${rawBody.slice(0, 200)}`,
    );
  }

  if (!response.ok) {
    throw new Error(
      responseData.error?.message ||
        responseData.message ||
        `Błąd API HTTP ${response.status}`,
    );
  }

  let textResponse = "";
  if (responseData.content && Array.isArray(responseData.content)) {
    const textBlock = responseData.content.find(
      (block) => block.type === "text",
    );
    if (textBlock && textBlock.text) {
      textResponse = textBlock.text;
    }
  }

  if (!textResponse) {
    throw new Error("API nie zwróciło odpowiedzi tekstowej.");
  }

  const cleanedText = normalizeJsonCandidate(textResponse);
  const start = cleanedText.indexOf("{");
  const end = cleanedText.lastIndexOf("}");
  const jsonString =
    start !== -1 && end !== -1 && end > start
      ? cleanedText.slice(start, end + 1)
      : cleanedText;

  try {
    const parsed = JSON.parse(jsonString);
    if (parsed && typeof parsed === "object") {
      return parsed;
    }
  } catch (parseError) {
    console.warn("Uruchamiam parsowanie awaryjne...", parseError.message);
  }

  const fallback = parseFallbackFields(jsonString);
  if (fallback) {
    return fallback;
  }

  throw new Error(
    "Odpowiedź nie zawiera poprawnego JSON-a. Surowy tekst: " +
      textResponse.slice(0, 250),
  );
}

function formatAnalysisForExport(data) {
  const lang = data.lang === "en" ? "en" : "pl";
  const t = translations[lang];
  const dateFormatted = new Date(data.timestamp || Date.now()).toLocaleString(
    lang === "pl" ? "pl-PL" : "en-GB",
  );

  if (lang === "en") {
    return [
      "ANTIQ — AI ANTIQUE APPRAISAL",
      `Date: ${dateFormatted}`,
      "",
      `${t.tldrTitle}:`,
      safeText(data.tldr) || t.defaultTldr,
      "",
      `${t.aboutTitle}:`,
      safeText(data.nazwa) || t.defaultName,
      "",
      `${t.priceTitle}:`,
      safeText(data.cena) || t.defaultPrice,
      "",
      `${t.historyTitle}:`,
      safeText(data.historia) || t.defaultHistory,
      "",
    ].join("\n");
  }

  return [
    "ANTIQ — EKSPERTYZA ANTYKU AI",
    `Data: ${dateFormatted}`,
    "",
    `${t.tldrTitle}:`,
    safeText(data.tldr) || t.defaultTldr,
    "",
    `${t.aboutTitle}:`,
    safeText(data.nazwa) || t.defaultName,
    "",
    `${t.priceTitle}:`,
    safeText(data.cena) || t.defaultPrice,
    "",
    `${t.historyTitle}:`,
    safeText(data.historia) || t.defaultHistory,
    "",
  ].join("\n");
}

async function copyAnalysisText() {
  const t = translations[currentLang];
  if (!lastAnalysisResult) {
    setExportStatus(t.nothingToExport);
    return;
  }

  const textToCopy = formatAnalysisForExport(lastAnalysisResult);
  const copyBtn = document.getElementById("btn-copy");

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(textToCopy);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = textToCopy;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    copyBtn.innerText = t.copiedBtn;
    setExportStatus(t.copiedMsg);
    setTimeout(() => {
      copyBtn.innerText = translations[currentLang].copyBtn;
    }, 2000);
  } catch (err) {
    console.error("Błąd kopiowania:", err);
    setExportStatus(t.copyError);
  }
}

function sanitizeFilenamePart(str) {
  return (
    (safeText(str) || "antiq-ekspertyza")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "antiq-ekspertyza"
  );
}

function downloadAnalysisTxt() {
  const t = translations[currentLang];
  if (!lastAnalysisResult) {
    setExportStatus(t.nothingToExport);
    return;
  }

  const content = formatAnalysisForExport(lastAnalysisResult);
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const safeName = sanitizeFilenamePart(lastAnalysisResult.nazwa);
  const link = document.createElement("a");
  link.href = url;
  link.download = `antiq-${safeName}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  setExportStatus(t.downloadedMsg);
}
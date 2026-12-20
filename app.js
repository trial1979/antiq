const translations = {
  pl: {
    scanPrompt: "Fotografuj i eksploruj z Antiq",
    cameraBtn: "📷 Zrób zdjęcie",
    galleryBtn: "🖼️ Galeria / dysk",
    scanHint: "Lub przeciągnij i upuść zdjęcie tutaj",
    invalidFile: "Wybierz plik graficzny (JPG, PNG, WEBP).",
    aboutTitle: "O przedmiocie",
    priceTitle: "Szacowana cena rynkowa",
    historyTitle: "Historia i analiza stylu",
    analyzing: "Analizowanie antyku przez Antiq AI...",
    copyBtn: "📋 Kopiuj opis",
    copiedBtn: "✅ Skopiowano",
    downloadBtn: "⬇️ Pobierz .txt",
    copiedMsg: "Opis skopiowany do schowka.",
    downloadedMsg: "Pobrano raport .txt.",
    nothingToExport: "Brak gotowego opisu do wyeksportowania.",
    copyError: "Nie udało się skopiować do schowka.",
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
    aboutTitle: "About Item",
    priceTitle: "Estimated Market Value",
    historyTitle: "History & Style Analysis",
    analyzing: "Analyzing antique via Antiq AI...",
    copyBtn: "📋 Copy description",
    copiedBtn: "✅ Copied",
    downloadBtn: "⬇️ Download .txt",
    copiedMsg: "Description copied to clipboard.",
    downloadedMsg: "Downloaded .txt report.",
    nothingToExport: "No completed analysis available to export.",
    copyError: "Could not copy to clipboard.",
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
    const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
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

    document.getElementById("results-section").style.display = "block";
    document.getElementById("res-name").innerText = t.analyzing;
    document.getElementById("res-price").innerText = "⏳ ...";
    document.getElementById("res-history").innerText = "⏳ ...";

    try {
      const base64Image = await resizeImage(e.target.result);
      document.getElementById("image-preview").src = base64Image;

      const result = await analyzeImageWithAI(base64Image);
      const normalized = {
        nazwa: (result.nazwa || t.defaultName).trim(),
        cena: (result.cena || t.defaultPrice).trim(),
        historia: (result.historia || t.defaultHistory).trim(),
        lang: currentLang,
        timestamp: new Date().toISOString(),
      };

      lastAnalysisResult = normalized;

      document.getElementById("res-name").innerText = normalized.nazwa;
      document.getElementById("res-price").innerText = normalized.cena;
      document.getElementById("res-history").innerText = normalized.historia;
    } catch (error) {
      console.error("Błąd podczas analizy:", error);
      lastAnalysisResult = null;
      document.getElementById("res-name").innerText = t.errorTitle;
      document.getElementById("res-price").innerText = "—";
      document.getElementById("res-history").innerText =
        t.errorPrefix + (error && error.message ? error.message : String(error));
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

// Komunikacja z backendem Antiq (/api/analyze lub skonfigurowanym endpointem)
async function analyzeImageWithAI(base64Image) {
  const mimeType = base64Image.split(";")[0].split(":")[1] || "image/jpeg";
  const base64Data = base64Image.split(",")[1];

  const languagePrompt =
    currentLang === "pl"
      ? "Odpowiedz wyłącznie w języku polskim."
      : "Answer exclusively in English.";

  const systemPrompt = `Jesteś wybitnym rzeczoznawcą i ekspertem ds. antyków, dzieł sztuki oraz osobliwości.
Twoje analizy są niezwykle precyzyjne, eleganckie i dostojne.
${languagePrompt}

Zwróć odpowiedź WYŁĄCZNIE w czystym formacie JSON (bez bloków kodowych typu \`\`\`json):
{
  "nazwa": "Precyzyjna nazwa przedmiotu, jego styl, epoka oraz przewidywane pochodzenie",
  "cena": "Szacowana wartość rynkowa (np. 250 - 450 PLN lub £50 - £90)",
  "historia": "Ekspercka analiza rzeczoznawcy: materiał, technika wykonania, cechy stylu, patyna, ocena rzadkości i unikalne detale."
}`;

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
      `Niepoprawna odpowiedź serwera (HTTP ${response.status}): ${rawBody.slice(0, 200)}`
    );
  }

  if (!response.ok) {
    throw new Error(
      responseData.error?.message ||
        responseData.message ||
        `Błąd API HTTP ${response.status}`
    );
  }

  let textResponse = "";
  if (responseData.content && Array.isArray(responseData.content)) {
    const textBlock = responseData.content.find(
      (block) => block.type === "text"
    );
    if (textBlock && textBlock.text) {
      textResponse = textBlock.text;
    }
  }

  if (!textResponse) {
    throw new Error("API nie zwróciło odpowiedzi tekstowej.");
  }

  const cleanedText = textResponse
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  const start = cleanedText.indexOf("{");
  const end = cleanedText.lastIndexOf("}");

  if (start === -1 || end === -1) {
    throw new Error(
      "Odpowiedź nie zawiera poprawnego JSON-a. Surowy tekst: " + textResponse
    );
  }

  const jsonString = cleanedText.slice(start, end + 1);

  try {
    return JSON.parse(jsonString);
  } catch (parseError) {
    console.warn("Uruchamiam parsowanie awaryjne...");

    const nazwaMatch = jsonString.match(/"nazwa"\s*:\s*"((?:[^"\\]|\\.)*)"/);
    const cenaMatch = jsonString.match(/"cena"\s*:\s*"((?:[^"\\]|\\.)*)"/);
    const historiaMatch = jsonString.match(
      /"historia"\s*:\s*"((?:[^"\\]|\\.)*)"/
    );

    if (nazwaMatch && cenaMatch && historiaMatch) {
      return {
        nazwa: nazwaMatch[1].replace(/\\"/g, '"').replace(/\\n/g, "\n"),
        cena: cenaMatch[1].replace(/\\"/g, '"').replace(/\\n/g, "\n"),
        historia: historiaMatch[1].replace(/\\"/g, '"').replace(/\\n/g, "\n"),
      };
    }

    throw new Error("Błąd parsowania JSON-a: " + parseError.message);
  }
}

function formatAnalysisForExport(data) {
  const lang = data.lang === "en" ? "en" : "pl";
  const t = translations[lang];
  const dateFormatted = new Date(data.timestamp || Date.now()).toLocaleString(
    lang === "pl" ? "pl-PL" : "en-GB"
  );

  if (lang === "en") {
    return [
      "ANTIQ — AI ANTIQUE APPRAISAL",
      `Date: ${dateFormatted}`,
      "",
      `${t.aboutTitle}:`,
      data.nazwa,
      "",
      `${t.priceTitle}:`,
      data.cena,
      "",
      `${t.historyTitle}:`,
      data.historia,
      "",
    ].join("\n");
  }

  return [
    "ANTIQ — EKSPERTYZA ANTYKU AI",
    `Data: ${dateFormatted}`,
    "",
    `${t.aboutTitle}:`,
    data.nazwa,
    "",
    `${t.priceTitle}:`,
    data.cena,
    "",
    `${t.historyTitle}:`,
    data.historia,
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
    (str || "antiq-ekspertyza")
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
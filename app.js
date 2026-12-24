const translations = {
  pl: {
    scanPrompt: "Fotografuj i eksploruj z Antiq",
    cameraBtn: "📷 Zrób zdjęcie",
    galleryBtn: "🖼️ Galeria / dysk",
    scanHint: "Lub przeciągnij i upuść zdjęcie tutaj",
    hubDb: "Baza",
    hubPlaces: "Miejsca",
    invalidFile: "Wybierz plik graficzny (JPG, PNG, WEBP).",
    tldrTitle: "Skrótowy opis i wycena",
    aboutTitle: "O przedmiocie",
    priceTitle: "Szacowana cena rynkowa",
    historyTitle: "Szczegóły wyceny",
    marketLinksTitle: "Wizualne dopasowania (bez API)",
    visualHint:
      "Zapisz zdjęcie skanu i otwórz Google Lens albo Bing Visual Search, aby wyszukać po obrazie.",
    saveImgBtn: "⬇️ Zapisz zdjęcie do Lens",
    showAllBtn: "Pokaż wszystko",
    collapseBtn: "Zwiń",
    searchBtn: "Szukaj",
    analyzing: "Analizowanie antyku przez Antiq AI...",
    copyBtn: "📋 Kopiuj opis",
    copiedBtn: "✅ Skopiowano",
    downloadBtn: "⬇️ Pobierz .txt",
    shareBtn: "📤 Udostępnij (WhatsApp / Mail)",
    sharedMsg: "Udostępniono opis.",
    copiedMsg: "Opis skopiowany do schowka.",
    downloadedMsg: "Pobrano raport .txt.",
    savedImgMsg: "Pobrano zdjęcie skanu — wrzuć je w Google Lens lub Bing Visual.",
    nothingToExport: "Brak gotowego opisu do wyeksportowania.",
    copyError: "Nie udało się skopiować do schowka.",
    defaultTldr: "Krótki werdykt i widełki pojawią się po analizie.",
    defaultName: "Przedmiot antyczny",
    defaultPrice: "Do wyceny indywidualnej",
    defaultHistory: "Brak opisu historii.",
    errorTitle: "Błąd analizy rzeczoznawcy",
    errorPrefix: "Szczegóły błędu: ",
    settingsTitle: "Ustawienia",
    setLang: "Język",
    setCurrency: "Waluta",
    setMarket: "Rynek ofert",
    marketAuto: "Auto (wg języka)",
    marketUK: "UK (eBay, Etsy, Vinted, Gumtree)",
    marketPL: "PL (Allegro, OLX, Vinted, Etsy)",
    marketAll: "UK + PL",
    setAccountMode: "Konto i tryb analizy",
    setAccountSub: "Podgląd lokalny — test trybu szybkiego (Haiku) i pełnego (Ekspert)",
    modeFreeFast: "Bezpłatne · Szybki",
    modeProExpert: "Płatne · Ekspert (bez reklam)",
    pillFree: "FREE",
    pillPro: "PRO",
    setContact: "Kontakt",
    guideTitle: "Poradnik i checklista",
    guidePhotoLabel: "Jak robić zdjęcia",
    guidePhotoText:
      "1. Cały obiekt w równym świetle.\n2. Sygnatura, spód lub punce z bliska.\n3. Widoczne uszkodzenia i łączenia.",
    guideCheckLabel: "Checklista przed zakupem",
    resetBtn: "Resetuj",
    check1: "Fizyczny obiekt (nie grafika / reprodukcja)",
    check2: "Stan, naprawy i ubytki pasują do ceny",
    check3: "Zostaje bezpieczny margines po kosztach",
    dbTitle: "Baza antyków",
    backScanner: "← Skaner",
    clearDb: "Wyczyść",
    dbEmpty: "Brak zapisanych skanów.",
    placesTitle: "Miejsca",
    addPlace: "+ Dodaj",
    placesEmpty: "Brak zapisanych miejsc.",
    openBtn: "Otwórz",
    deleteBtn: "Usuń",
    confirmClearDb: "Usunąć wszystkie zapisane skany?",
  },
  en: {
    scanPrompt: "Capture & Explore with Antiq",
    cameraBtn: "📷 Take photo",
    galleryBtn: "🖼️ Gallery / disk",
    scanHint: "Or drag and drop an image here",
    hubDb: "Base",
    hubPlaces: "Places",
    invalidFile: "Please select an image file (JPG, PNG, WEBP).",
    tldrTitle: "Quick Summary & Value",
    aboutTitle: "About Item",
    priceTitle: "Estimated Market Value",
    historyTitle: "Appraisal Breakdown",
    marketLinksTitle: "Visual matches (no API)",
    visualHint:
      "Save the scan photo and open Google Lens or Bing Visual Search to search by image.",
    saveImgBtn: "⬇️ Save photo for Lens",
    showAllBtn: "Show all",
    collapseBtn: "Show less",
    searchBtn: "Search",
    analyzing: "Analyzing antique via Antiq AI...",
    copyBtn: "📋 Copy description",
    copiedBtn: "✅ Copied",
    downloadBtn: "⬇️ Download .txt",
    shareBtn: "📤 Share (WhatsApp / Mail)",
    sharedMsg: "Shared description.",
    copiedMsg: "Description copied to clipboard.",
    downloadedMsg: "Downloaded .txt report.",
    savedImgMsg: "Saved scan photo — upload it in Google Lens or Bing Visual.",
    nothingToExport: "No completed analysis available to export.",
    copyError: "Could not copy to clipboard.",
    defaultTldr: "Quick verdict and range will appear after analysis.",
    defaultName: "Antique object",
    defaultPrice: "Requires individual appraisal",
    defaultHistory: "No history analysis available.",
    errorTitle: "Appraiser analysis error",
    errorPrefix: "Error details: ",
    settingsTitle: "Settings",
    setLang: "Language",
    setCurrency: "Currency",
    setMarket: "Marketplaces",
    marketAuto: "Auto (by language)",
    marketUK: "UK (eBay, Etsy, Vinted, Gumtree)",
    marketPL: "PL (Allegro, OLX, Vinted, Etsy)",
    marketAll: "UK + PL",
    setAccountMode: "Account & analysis mode",
    setAccountSub: "Local preview — testing fast (Haiku) vs full (Expert) mode",
    modeFreeFast: "Free · Fast",
    modeProExpert: "Paid · Expert (ad-free)",
    pillFree: "FREE",
    pillPro: "PRO",
    setContact: "Contact",
    guideTitle: "Guide & checklist",
    guidePhotoLabel: "How to take photos",
    guidePhotoText:
      "1. Full item in even lighting.\n2. Maker's mark, base, or hallmarks close up.\n3. Visible damage and joints.",
    guideCheckLabel: "Pre-buy checklist",
    resetBtn: "Reset",
    check1: "Physical object (not graphic / reproduction)",
    check2: "Condition, repairs, and wear match the price",
    check3: "Safe margin remains after costs",
    dbTitle: "Antiques Base",
    backScanner: "← Scanner",
    clearDb: "Clear",
    dbEmpty: "No saved scans yet.",
    placesTitle: "Places",
    addPlace: "+ Add",
    placesEmpty: "No places saved yet.",
    openBtn: "Open",
    deleteBtn: "Delete",
    confirmClearDb: "Delete all saved scans?",
  },
};

const DB_NAME = "antiq_db";
const DB_VERSION = 1;
const STORE_SCANS = "scans";
const PLACES_KEY = "antiq_places_v1";
const CURRENCY_KEY = "antiq_currency";
const MARKET_REGION_KEY = "antiq_market_region";
const ACCOUNT_MODE_KEY = "antiq_account_mode";
const CHECKLIST_KEY = "antiq_checklist_v1";

let currentLang =
  localStorage.getItem("app_lang") ||
  (navigator.language && navigator.language.startsWith("pl") ? "pl" : "en");

let currentCurrency = localStorage.getItem(CURRENCY_KEY) || "GBP";
let currentMarketRegion = localStorage.getItem(MARKET_REGION_KEY) || "auto";
let currentAccountMode =
  localStorage.getItem(ACCOUNT_MODE_KEY) === "pro_expert"
    ? "pro_expert"
    : "free_fast";

let lastAnalysisResult = null;
let lastAnalysisRaw = null;
let lastAnalysisImage = "";
let dbInstance = null;
let similarExpanded = false;
let currentCustomQuery = "";

document.addEventListener("DOMContentLoaded", async () => {
  const langSelect = document.getElementById("lang-select");
  const currencySelect = document.getElementById("currency-select");
  const marketSelect = document.getElementById("market-select");
  const modeSelect = document.getElementById("account-mode-select");
  if (langSelect) langSelect.value = currentLang;
  if (currencySelect) currencySelect.value = currentCurrency;
  if (marketSelect) marketSelect.value = currentMarketRegion;
  if (modeSelect) modeSelect.value = currentAccountMode;

  applyLanguageTexts();
  syncAccountPill();
  loadChecklist();
  setupDragAndDrop();

  try {
    dbInstance = await openAntiqDb();
    await refreshDbBadge();
  } catch (err) {
    console.warn("IndexedDB niedostępne:", err);
  }
  renderPlaces();
});

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.innerText = value;
}

function syncAccountPill() {
  const t = translations[currentLang];
  setText("account-pill", currentAccountMode === "pro_expert" ? t.pillPro : t.pillFree);
}

function syncSimilarToggleLabel() {
  const t = translations[currentLang];
  setText("btn-toggle-similar", similarExpanded ? t.collapseBtn : t.showAllBtn);
}

function applyLanguageTexts() {
  const t = translations[currentLang];
  setText("ui-scan-prompt", t.scanPrompt);
  setText("btn-camera", t.cameraBtn);
  setText("btn-gallery", t.galleryBtn);
  setText("ui-scan-hint", t.scanHint);
  setText("ui-hub-db", t.hubDb);
  setText("ui-hub-places", t.hubPlaces);
  setText("ui-tldr-label", t.tldrTitle);
  setText("ui-title-label", t.aboutTitle);
  setText("ui-price-label", t.priceTitle);
  setText("ui-history-label", t.historyTitle);
  setText("ui-market-links-label", t.marketLinksTitle);
  setText("ui-visual-hint", t.visualHint);
  setText("btn-save-scan-img", t.saveImgBtn);
  setText("btn-refresh-similar", t.searchBtn);
  syncSimilarToggleLabel();
  setText("btn-copy", t.copyBtn);
  setText("btn-download", t.downloadBtn);
  setText("btn-share", t.shareBtn);
  setText("ui-settings-title", t.settingsTitle);
  setText("ui-set-lang", t.setLang);
  setText("ui-set-currency", t.setCurrency);
  setText("ui-set-market", t.setMarket);
  setText("ui-set-account-mode", t.setAccountMode);
  setText("ui-set-account-sub", t.setAccountSub);
  setText("ui-set-contact", t.setContact);
  setText("ui-guide-title", t.guideTitle);
  setText("ui-guide-photo-label", t.guidePhotoLabel);
  setText("ui-guide-photo-text", t.guidePhotoText);
  setText("ui-guide-check-label", t.guideCheckLabel);
  setText("btn-reset-check", t.resetBtn);
  setText("ui-check-1", t.check1);
  setText("ui-check-2", t.check2);
  setText("ui-check-3", t.check3);
  setText("ui-db-title", t.dbTitle);
  setText("btn-back-db", t.backScanner);
  setText("btn-clear-db", t.clearDb);
  setText("ui-places-title", t.placesTitle);
  setText("btn-back-places", t.backScanner);
  setText("btn-add-place", t.addPlace);

  const marketSelect = document.getElementById("market-select");
  if (marketSelect && marketSelect.options.length === 4) {
    marketSelect.options[0].text = t.marketAuto;
    marketSelect.options[1].text = t.marketUK;
    marketSelect.options[2].text = t.marketPL;
    marketSelect.options[3].text = t.marketAll;
  }

  const modeSelect = document.getElementById("account-mode-select");
  if (modeSelect && modeSelect.options.length === 2) {
    modeSelect.options[0].text = t.modeFreeFast;
    modeSelect.options[1].text = t.modeProExpert;
  }
  syncAccountPill();

  if (lastAnalysisRaw) {
    renderMarketLinks(lastAnalysisRaw);
  }
}

function changeLanguage(lang) {
  currentLang = lang === "en" ? "en" : "pl";
  localStorage.setItem("app_lang", currentLang);
  applyLanguageTexts();
}

function changeCurrency(currency) {
  currentCurrency = ["GBP", "PLN", "EUR", "USD"].includes(currency) ? currency : "GBP";
  localStorage.setItem(CURRENCY_KEY, currentCurrency);
}

function changeMarketRegion(region) {
  currentMarketRegion = ["auto", "UK", "PL", "ALL"].includes(region) ? region : "auto";
  localStorage.setItem(MARKET_REGION_KEY, currentMarketRegion);
  if (lastAnalysisRaw) {
    renderMarketLinks(lastAnalysisRaw);
  }
}

function changeAccountMode(mode) {
  currentAccountMode = mode === "pro_expert" ? "pro_expert" : "free_fast";
  localStorage.setItem(ACCOUNT_MODE_KEY, currentAccountMode);
  syncAccountPill();
}

function showView(name) {
  document.querySelectorAll(".view").forEach((el) => el.classList.remove("is-active"));
  const view = document.getElementById(`view-${name}`);
  if (view) view.classList.add("is-active");
  if (name === "db") renderDbList();
  if (name === "places") renderPlaces();
}

function openSettingsModal() {
  const modal = document.getElementById("settings-modal");
  if (modal) modal.hidden = false;
}

function closeSettingsModal() {
  const modal = document.getElementById("settings-modal");
  if (modal) modal.hidden = true;
}

function openGuideModal() {
  const modal = document.getElementById("guide-modal");
  if (modal) modal.hidden = false;
}

function closeGuideModal() {
  const modal = document.getElementById("guide-modal");
  if (modal) modal.hidden = true;
}

function handleBackdropClose(event, id) {
  if (event.target && event.target.id === id) {
    document.getElementById(id).hidden = true;
  }
}

function loadChecklist() {
  let state = {};
  try {
    state = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "{}");
  } catch {
    state = {};
  }
  document.querySelectorAll("input[data-check]").forEach((el) => {
    el.checked = Boolean(state[el.getAttribute("data-check")]);
  });
}

function saveChecklist() {
  const state = {};
  document.querySelectorAll("input[data-check]").forEach((el) => {
    state[el.getAttribute("data-check")] = el.checked;
  });
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
}

function resetChecklist() {
  document.querySelectorAll("input[data-check]").forEach((el) => {
    el.checked = false;
  });
  localStorage.removeItem(CHECKLIST_KEY);
}

function setExportStatus(message) {
  const statusEl = document.getElementById("export-status");
  if (statusEl) statusEl.innerText = message || "";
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
    if (file) processImageFile(file);
  });
}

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

function handleImageSelection(event) {
  const file = event.target.files && event.target.files[0];
  if (file) processImageFile(file);
  event.target.value = "";
}

function safeText(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value).trim();
  return "";
}

function cleanQueryPart(value) {
  const text = safeText(value);
  if (!text) return "";
  const lower = text.toLowerCase();
  const skipTokens = ["n/a", "nie dotyczy", "brak", "unknown", "nieznan", "brak wyceny", "no valuation"];
  if (skipTokens.some((token) => lower === token || lower.startsWith(token))) return "";
  return text.replace(/[^\p{L}\p{N}\s\-]/gu, " ").replace(/\s+/g, " ").trim();
}

function getEffectiveMarketRegion() {
  if (currentMarketRegion === "UK" || currentMarketRegion === "PL" || currentMarketRegion === "ALL") {
    return currentMarketRegion;
  }
  return currentLang === "pl" ? "PL" : "UK";
}

function buildSearchQuery(result) {
  if (currentCustomQuery) {
    return currentCustomQuery.split(" ").slice(0, 7).join(" ");
  }
  const visualTags = Array.isArray(result && result.wizual_tagi)
    ? result.wizual_tagi.slice(0, 2).map(cleanQueryPart).filter(Boolean)
    : [cleanQueryPart(result && result.wizual_tagi)].filter(Boolean);

  const parts = [
    cleanQueryPart(result && result.nazwa),
    cleanQueryPart(result && result.okres),
    ...visualTags,
  ].filter(Boolean);

  return parts.join(" ").trim().split(" ").slice(0, 7).join(" ");
}

function buildMarketLinks(result) {
  if (!result || isGraphicResult(result)) {
    return { query: "", region: getEffectiveMarketRegion(), links: [] };
  }

  const query = buildSearchQuery(result);
  const region = getEffectiveMarketRegion();
  if (!query) {
    return { query: "", region, links: [] };
  }

  const q = encodeURIComponent(query);
  const qSlug = encodeURIComponent(query.replace(/\s+/g, "-"));

  const ukLinks = [
    { id: "ebay_uk", label: "eBay UK", url: `https://www.ebay.co.uk/sch/i.html?_nkw=${q}` },
    { id: "ebay_uk_sold", label: "eBay Sold", url: `https://www.ebay.co.uk/sch/i.html?_nkw=${q}&LH_Sold=1&LH_Complete=1` },
    { id: "etsy_uk", label: "Etsy", url: `https://www.etsy.com/uk/search?q=${q}` },
    { id: "vinted_uk", label: "Vinted UK", url: `https://www.vinted.co.uk/catalog?search_text=${q}` },
    { id: "gumtree_uk", label: "Gumtree UK", url: `https://www.gumtree.com/search?search_category=all&q=${q}` },
  ];

  const plLinks = [
    { id: "allegro", label: "Allegro", url: `https://allegro.pl/listing?string=${q}` },
    { id: "olx", label: "OLX", url: `https://www.olx.pl/oferty/q-${qSlug}/` },
    { id: "vinted_pl", label: "Vinted PL", url: `https://www.vinted.pl/catalog?search_text=${q}` },
    { id: "etsy_pl", label: "Etsy", url: `https://www.etsy.com/search?q=${q}` },
  ];

  let selected = [];
  if (region === "UK") selected = ukLinks;
  else if (region === "PL") selected = plLinks;
  else selected = [...ukLinks, ...plLinks.filter((l) => l.id !== "etsy_pl")];

  return { query, region, links: selected };
}

function getSimilarEndpoint() {
  return getApiEndpoint().replace(/\/api\/analyze\/?$/, "/api/similar");
}

function toggleSimilarExpanded() {
  similarExpanded = !similarExpanded;
  const strip = document.getElementById("similar-matches-list");
  if (strip) strip.classList.toggle("is-expanded", similarExpanded);
  syncSimilarToggleLabel();
}

function refreshSimilarFromInput() {
  const input = document.getElementById("market-query-input");
  const raw = input ? safeText(input.value) : "";
  currentCustomQuery = raw;
  const base = {
    ...(lastAnalysisRaw || {}),
    nazwa: raw || (lastAnalysisRaw && lastAnalysisRaw.nazwa) || "",
  };
  renderMarketLinks(base);
}

function downloadScanImage() {
  if (!lastAnalysisImage) {
    setExportStatus(translations[currentLang].nothingToExport);
    return;
  }
  const link = document.createElement("a");
  link.href = lastAnalysisImage;
  link.download = `antiq-scan-${sanitizeFilenamePart((lastAnalysisResult && lastAnalysisResult.nazwa) || "item")}.jpg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setExportStatus(translations[currentLang].savedImgMsg);
}

function renderSimilarMatches(items) {
  const strip = document.getElementById("similar-matches-list");
  if (!strip) return;
  strip.innerHTML = "";
  strip.classList.toggle("is-expanded", similarExpanded);

  const validItems = (Array.isArray(items) ? items : []).filter(
    (item) => item && typeof item.url === "string" && /^https?:\/\//i.test(item.url),
  );
  if (!validItems.length) return;

  validItems.forEach((item) => {
    const a = document.createElement("a");
    a.className = "similar-card";
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const title = document.createElement("div");
    title.className = "similar-title";
    title.textContent = item.title || item.source || "";
    a.appendChild(title);

    const meta = document.createElement("div");
    meta.className = "similar-meta";
    const left = document.createElement("span");
    left.textContent = item.price || "—";
    const right = document.createElement("span");
    right.textContent = `${item.source || ""} ↗`;
    meta.appendChild(left);
    meta.appendChild(right);
    a.appendChild(meta);

    strip.appendChild(a);
  });
}

async function loadSimilarMatches(query, region) {
  if (!query) {
    renderSimilarMatches([]);
    return;
  }
  try {
    const res = await fetch(getSimilarEndpoint(), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        q: query,
        region: region === "ALL" ? "UK" : region,
      }),
    });
    if (!res.ok) throw new Error("similar failed");
    const data = await res.json();
    renderSimilarMatches(data.items || []);
  } catch {
    renderSimilarMatches([]);
  }
}

function renderMarketLinks(result) {
  const card = document.getElementById("market-links-card");
  const list = document.getElementById("market-links-list");
  const inputEl = document.getElementById("market-query-input");
  const pillEl = document.getElementById("market-region-pill");
  if (!card || !list) return;

  const { query, region, links } = buildMarketLinks(result);
  if (!links.length) {
    card.style.display = "none";
    list.innerHTML = "";
    return;
  }

  if (pillEl) pillEl.innerText = region === "ALL" ? "UK + PL" : region;
  if (inputEl && document.activeElement !== inputEl) {
    inputEl.value = query;
  }

  list.innerHTML = "";
  links.forEach((item) => {
    const a = document.createElement("a");
    a.className = "market-link";
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const nameSpan = document.createElement("span");
    nameSpan.textContent = item.label;

    const extSpan = document.createElement("span");
    extSpan.className = "market-link-ext";
    extSpan.textContent = "↗";

    a.appendChild(nameSpan);
    a.appendChild(extSpan);
    list.appendChild(a);
  });

  card.style.display = "block";
  loadSimilarMatches(query, region);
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
  const blob = [safeText(result.nazwa), safeText(result.kategoria), safeText(result.tldr)]
    .join(" ")
    .toLowerCase();
  return blob.includes("grafik") || blob.includes("non-antique") || blob.includes("digital graphic");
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
  if (tldrEl) tldrEl.innerText = text;
  if (tldrCard) tldrCard.classList.toggle("is-graphic", Boolean(isGraphic));
}

function renderAnalysisState(mode, payload = {}) {
  const t = translations[currentLang];
  const resultsSection = document.getElementById("results-section");
  const nameEl = document.getElementById("res-name");
  const priceEl = document.getElementById("res-price");
  const historyEl = document.getElementById("res-history");
  const marketCard = document.getElementById("market-links-card");

  if (resultsSection) resultsSection.style.display = "block";

  if (mode === "loading") {
    setTldrState("⏳ ...", false);
    nameEl.innerText = t.analyzing;
    priceEl.innerText = "⏳ ...";
    historyEl.innerText = "⏳ ...";
    if (marketCard) marketCard.style.display = "none";
    return;
  }

  if (mode === "error") {
    setTldrState("—", false);
    nameEl.innerText = t.errorTitle;
    priceEl.innerText = "—";
    historyEl.innerText = t.errorPrefix + safeText(payload.message);
    if (marketCard) marketCard.style.display = "none";
    return;
  }

  const { result, normalized, labels } = payload;
  setTldrState(normalized.tldr, isGraphicResult(result));
  nameEl.innerText = normalized.nazwa;
  priceEl.innerText = normalized.cena;
  renderHistoryBreakdown(historyEl, result, labels, safeText(result.historia) || t.defaultHistory);
  renderMarketLinks(result);
}

function processImageFile(file) {
  const t = translations[currentLang];
  if (!file.type || !file.type.startsWith("image/")) {
    alert(t.invalidFile);
    return;
  }

  const reader = new FileReader();
  reader.onload = async function (e) {
    lastAnalysisResult = null;
    lastAnalysisRaw = null;
    lastAnalysisImage = "";
    currentCustomQuery = "";
    similarExpanded = false;
    setExportStatus("");
    renderAnalysisState("loading");

    try {
      const base64Image = await resizeImage(e.target.result);
      lastAnalysisImage = base64Image;
      document.getElementById("image-preview").src = base64Image;

      const result = await analyzeImageWithAI(base64Image);
      const labels = getFieldLabels(currentLang);
      const rows = buildHistoryRows(result, labels);
      const formattedHistory = rows.length
        ? rows.map(([label, value]) => `${label}: ${value}`).join("\n\n")
        : safeText(result.historia) || t.defaultHistory;

      const normalized = {
        tldr: safeText(result.tldr) || safeText(result.werdykt) || t.defaultTldr,
        nazwa: safeText(result.nazwa) || t.defaultName,
        cena: safeText(result.cena) || t.defaultPrice,
        historia: formattedHistory,
        currency: currentCurrency,
        accountMode: currentAccountMode,
        lang: currentLang,
        timestamp: new Date().toISOString(),
      };

      lastAnalysisResult = normalized;
      lastAnalysisRaw = result;
      renderAnalysisState("success", { result, normalized, labels });
      await saveScanRecord(normalized, result, base64Image);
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

function buildSystemPrompt(lang, currency, accountMode) {
  const depthHint =
    accountMode === "pro_expert"
      ? lang === "en"
        ? "Provide fuller stylistic, maker, and risk notes."
        : "Podaj pełniejsze uwagi stylistyczne, warsztatowe i ryzyka."
      : lang === "en"
        ? "Keep notes extra brief and mobile-first."
        : "Trzymaj notatki maksymalnie zwięźle pod telefon.";

  if (lang === "en") {
    return `You are an accomplished appraiser and expert in antiques, fine art, and curiosities.
Your analyses are precise, concise, and practical for buyers and collectors.
Answer exclusively in English. Prefer ${currency} for valuation ranges. ${depthHint}

Return the response EXCLUSIVELY as raw JSON (no markdown fences):
{
  "tldr": "1 short mobile summary sentence: verdict + value range in ${currency}.",
  "nazwa": "Short item name (max 1 line)",
  "cena": "Short market range in ${currency} or No valuation",
  "kategoria": "e.g. Porcelain / Silver / Furniture / Watch",
  "okres": "Estimated period / era (max 1 line)",
  "pochodzenie": "Likely country / region / manufactory",
  "wizual_tagi": ["2-3 short visual traits: color, shape, motif"],
  "stan_ryzyka": "Visible condition & main risks (1-2 short sentences)",
  "co_sprawdzic": "What to verify in person (1-2 short sentences)",
  "werdykt": "Quick buying verdict"
}`;
  }

  return `Jesteś wybitnym rzeczoznawcą i ekspertem ds. antyków, dzieł sztuki oraz osobliwości.
Twoje analizy są precyzyjne, zwięzłe i praktyczne dla kupujących i kolekcjonerów.
Odpowiedz wyłącznie w języku polskim. Preferowana waluta wyceny: ${currency}. ${depthHint}

Zwróć odpowiedź WYŁĄCZNIE w czystym formacie JSON:
{
  "tldr": "1 krótkie zdanie pod telefon: werdykt + widełki w ${currency}.",
  "nazwa": "Krótka nazwa przedmiotu (max 1 linia)",
  "cena": "Krótkie widełki rynkowe w ${currency} lub Brak wyceny",
  "kategoria": "np. Porcelana / Srebro / Meble / Zegarek",
  "okres": "Szacowany okres / epoka (max 1 linia)",
  "pochodzenie": "Prawdopodobny kraj / region / wytwórnia",
  "wizual_tagi": ["2-3 krótkie cechy wizualne: kolor, kształt, motyw"],
  "stan_ryzyka": "Widoczny stan i główne ryzyka (1–2 krótkie zdania)",
  "co_sprawdzic": "Co sprawdzić na żywo (1–2 krótkie zdania)",
  "werdykt": "Szybki werdykt zakupowy"
}`;
}

function normalizeJsonCandidate(raw) {
  return raw.replace(/```json/gi, "").replace(/```/g, "").replace(/,\s*([}\]])/g, "$1").trim();
}

function parseFallbackFields(text) {
  const extract = (key) => {
    const m = text.match(new RegExp(`"${key}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "i"));
    return m ? m[1].replace(/\\"/g, '"').replace(/\\n/g, "\n") : "";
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
  return Object.values(fallback).some((v) => safeText(v).length > 0) ? fallback : null;
}

async function analyzeImageWithAI(base64Image) {
  const mimeType = base64Image.split(";")[0].split(":")[1] || "image/jpeg";
  const base64Data = base64Image.split(",")[1];
  const systemPrompt = buildSystemPrompt(currentLang, currentCurrency, currentAccountMode);

  const response = await fetch(getApiEndpoint(), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      tier: currentAccountMode === "pro_expert" ? "expert" : "fast",
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: mimeType, data: base64Data } },
            {
              type: "text",
              text:
                currentLang === "pl"
                  ? `Dokonaj eksperckiej ekspertyzy i wyceny tego antyku po polsku (waluta: ${currentCurrency}).`
                  : `Provide an expert appraisal in English (currency: ${currentCurrency}).`,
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
  } catch {
    throw new Error(`Niepoprawna odpowiedź serwera (HTTP ${response.status}): ${rawBody.slice(0, 200)}`);
  }

  if (!response.ok) {
    throw new Error(responseData.error?.message || responseData.message || `Błąd API HTTP ${response.status}`);
  }

  const textBlock = Array.isArray(responseData.content)
    ? responseData.content.find((b) => b.type === "text")
    : null;
  const textResponse = textBlock && textBlock.text ? textBlock.text : "";
  if (!textResponse) throw new Error("API nie zwróciło odpowiedzi tekstowej.");

  const cleaned = normalizeJsonCandidate(textResponse);
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  const jsonString = start !== -1 && end !== -1 && end > start ? cleaned.slice(start, end + 1) : cleaned;

  try {
    const parsed = JSON.parse(jsonString);
    if (parsed && typeof parsed === "object") return parsed;
  } catch {}

  const fallback = parseFallbackFields(jsonString);
  if (fallback) return fallback;
  throw new Error("Odpowiedź nie zawiera poprawnego JSON-a.");
}

function formatAnalysisForExport(data) {
  const lang = data.lang === "en" ? "en" : "pl";
  const t = translations[lang];
  const dateFormatted = new Date(data.timestamp || Date.now()).toLocaleString(
    lang === "pl" ? "pl-PL" : "en-GB",
  );
  return [
    lang === "en" ? "ANTIQ — AI ANTIQUE APPRAISAL" : "ANTIQ — EKSPERTYZA ANTYKU AI",
    `${lang === "en" ? "Date" : "Data"}: ${dateFormatted}`,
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
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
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
  const link = document.createElement("a");
  link.href = url;
  link.download = `antiq-${sanitizeFilenamePart(lastAnalysisResult.nazwa)}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  setExportStatus(t.downloadedMsg);
}

async function shareAnalysis() {
  const t = translations[currentLang];
  if (!lastAnalysisResult) {
    setExportStatus(t.nothingToExport);
    return;
  }
  const text = formatAnalysisForExport(lastAnalysisResult);
  if (navigator.share) {
    try {
      await navigator.share({ title: lastAnalysisResult.nazwa || "Antiq", text });
      setExportStatus(t.sharedMsg);
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  await copyAnalysisText();
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

function openAntiqDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_SCANS)) {
        db.createObjectStore(STORE_SCANS, { keyPath: "id", autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveScanRecord(normalized, raw, image) {
  if (!dbInstance) return;
  const tx = dbInstance.transaction(STORE_SCANS, "readwrite");
  tx.objectStore(STORE_SCANS).add({ ...normalized, raw: raw || null, image: image || "" });
  await new Promise((res, rej) => {
    tx.oncomplete = res;
    tx.onerror = () => rej(tx.error);
  });
  await refreshDbBadge();
}

function getAllScans() {
  return new Promise((resolve) => {
    if (!dbInstance) return resolve([]);
    const tx = dbInstance.transaction(STORE_SCANS, "readonly");
    const req = tx.objectStore(STORE_SCANS).getAll();
    req.onsuccess = () => resolve((req.result || []).reverse());
    req.onerror = () => resolve([]);
  });
}

async function refreshDbBadge() {
  const scans = await getAllScans();
  setText("db-count-badge", String(scans.length));
}

async function renderDbList() {
  const t = translations[currentLang];
  const container = document.getElementById("db-list");
  if (!container) return;
  const scans = await getAllScans();
  setText("db-count-badge", String(scans.length));

  if (!scans.length) {
    container.innerHTML = `<div class="card">${t.dbEmpty}</div>`;
    return;
  }
  container.innerHTML = "";
  scans.forEach((item) => {
    const card = document.createElement("div");
    card.className = "item-card";
    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.className = "item-thumb";
      img.alt = item.nazwa || "";
      card.appendChild(img);
    }
    const body = document.createElement("div");
    body.className = "item-body";
    body.innerHTML = `<div class="item-title">${escapeHtml(item.nazwa || t.defaultName)}</div><div class="item-sub">${escapeHtml(item.cena || "")}</div>`;
    card.appendChild(body);

    const actions = document.createElement("div");
    actions.className = "item-actions";
    const openBtn = document.createElement("button");
    openBtn.className = "btn-mini";
    openBtn.innerText = t.openBtn;
    openBtn.onclick = () => reopenScan(item);
    const delBtn = document.createElement("button");
    delBtn.className = "btn-mini";
    delBtn.innerText = t.deleteBtn;
    delBtn.onclick = () => deleteScan(item.id);
    actions.appendChild(openBtn);
    actions.appendChild(delBtn);
    card.appendChild(actions);
    container.appendChild(card);
  });
}

function reopenScan(item) {
  currentCustomQuery = "";
  similarExpanded = false;
  lastAnalysisResult = {
    tldr: item.tldr,
    nazwa: item.nazwa,
    cena: item.cena,
    historia: item.historia,
    currency: item.currency || currentCurrency,
    accountMode: item.accountMode || currentAccountMode,
    lang: item.lang || currentLang,
    timestamp: item.timestamp || new Date().toISOString(),
  };
  lastAnalysisRaw = item.raw || { nazwa: item.nazwa };
  lastAnalysisImage = item.image || "";
  if (item.image) document.getElementById("image-preview").src = item.image;
  renderAnalysisState("success", {
    result: lastAnalysisRaw,
    normalized: lastAnalysisResult,
    labels: getFieldLabels(currentLang),
  });
  showView("home");
}

async function deleteScan(id) {
  if (!dbInstance) return;
  const tx = dbInstance.transaction(STORE_SCANS, "readwrite");
  tx.objectStore(STORE_SCANS).delete(id);
  await new Promise((res) => { tx.oncomplete = res; });
  await renderDbList();
}

async function clearAllScans() {
  if (!dbInstance) return;
  if (!confirm(translations[currentLang].confirmClearDb)) return;
  const tx = dbInstance.transaction(STORE_SCANS, "readwrite");
  tx.objectStore(STORE_SCANS).clear();
  await new Promise((res) => { tx.oncomplete = res; });
  await renderDbList();
}

function loadPlaces() {
  try {
    const p = JSON.parse(localStorage.getItem(PLACES_KEY) || "[]");
    return Array.isArray(p) ? p : [];
  } catch {
    return [];
  }
}

function savePlaces(places) {
  localStorage.setItem(PLACES_KEY, JSON.stringify(places));
}

function addPlace(event) {
  event.preventDefault();
  const nameEl = document.getElementById("place-name");
  const typeEl = document.getElementById("place-type");
  const noteEl = document.getElementById("place-note");
  const name = safeText(nameEl.value);
  if (!name) return;

  const places = loadPlaces();
  places.unshift({ id: Date.now(), name, type: typeEl.value, note: safeText(noteEl.value) });
  savePlaces(places);
  nameEl.value = "";
  noteEl.value = "";
  renderPlaces();
}

function deletePlace(id) {
  savePlaces(loadPlaces().filter((p) => p.id !== id));
  renderPlaces();
}

function renderPlaces() {
  const t = translations[currentLang];
  const places = loadPlaces();
  setText("places-count-badge", String(places.length));
  const container = document.getElementById("places-list");
  if (!container) return;

  if (!places.length) {
    container.innerHTML = `<div class="card">${t.placesEmpty}</div>`;
    return;
  }
  container.innerHTML = "";
  places.forEach((p) => {
    const card = document.createElement("div");
    card.className = "item-card";
    const body = document.createElement("div");
    body.className = "item-body";
    body.innerHTML = `<div class="item-title">${escapeHtml(p.name)}</div><div class="item-sub">${escapeHtml(p.type)}${p.note ? " · " + escapeHtml(p.note) : ""}</div>`;
    const delBtn = document.createElement("button");
    delBtn.className = "btn-mini";
    delBtn.innerText = t.deleteBtn;
    delBtn.onclick = () => deletePlace(p.id);
    card.appendChild(body);
    card.appendChild(delBtn);
    container.appendChild(card);
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function extractText(apiData) {
  if (!apiData || !Array.isArray(apiData.content)) {
    return "";
  }
  return apiData.content
    .filter(
      (item) => item && item.type === "text" && typeof item.text === "string",
    )
    .map((item) => item.text)
    .join("\n");
}

function normalizeMaxTokens(rawMaxTokens) {
  const defaultTokens = 1500;
  const minTokens = 256;
  const maxTokens = 2000;
  if (typeof rawMaxTokens !== "number" || !Number.isFinite(rawMaxTokens)) {
    return defaultTokens;
  }
  return Math.min(Math.max(Math.round(rawMaxTokens), minTokens), maxTokens);
}

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders,
    },
  });
}

function buildQuickMarketItems(query, region) {
  const q = encodeURIComponent(query);
  const qSlug = encodeURIComponent(query.replace(/\s+/g, "-"));
  if (region === "PL") {
    return [
      { title: `${query} — Allegro`, price: "", source: "allegro.pl", url: `https://allegro.pl/listing?string=${q}` },
      { title: `${query} — OLX`, price: "", source: "olx.pl", url: `https://www.olx.pl/oferty/q-${qSlug}/` },
      { title: `${query} — Vinted PL`, price: "", source: "vinted.pl", url: `https://www.vinted.pl/catalog?search_text=${q}` },
      { title: `${query} — Etsy`, price: "", source: "etsy.com", url: `https://www.etsy.com/search?q=${q}` },
    ];
  }
  return [
    { title: `${query} — eBay UK`, price: "", source: "ebay.co.uk", url: `https://www.ebay.co.uk/sch/i.html?_nkw=${q}` },
    { title: `${query} — eBay Sold`, price: "", source: "ebay.co.uk", url: `https://www.ebay.co.uk/sch/i.html?_nkw=${q}&LH_Sold=1&LH_Complete=1` },
    { title: `${query} — Etsy UK`, price: "", source: "etsy.com", url: `https://www.etsy.com/uk/search?q=${q}` },
    { title: `${query} — Vinted UK`, price: "", source: "vinted.co.uk", url: `https://www.vinted.co.uk/catalog?search_text=${q}` },
  ];
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);

    if (url.pathname === "/favicon.ico") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method === "GET" && url.pathname === "/") {
      return jsonResponse({
        status: "ok",
        endpoints: ["/api/analyze", "/api/similar"],
        note: "Backend Antiq działa.",
      });
    }

    if (
      (request.method === "GET" || request.method === "POST") &&
      url.pathname === "/api/similar"
    ) {
      let q = "";
      let region = "UK";

      if (request.method === "POST") {
        const body = await request.json().catch(() => ({}));
        q = String(body.q || "").trim().slice(0, 120);
        region = String(body.region || "UK").toUpperCase();
      } else {
        q = (url.searchParams.get("q") || "").trim().slice(0, 120);
        region = (url.searchParams.get("region") || "UK").toUpperCase();
      }

      if (!q) {
        return jsonResponse({ items: [], mode: "direct-links" });
      }

      return jsonResponse(
        {
          query: q,
          region,
          items: buildQuickMarketItems(q, region),
          mode: "direct-links",
        },
        200,
        { "Cache-Control": "public, max-age=21600" },
      );
    }

    if (request.method === "GET" && url.pathname === "/api/analyze") {
      return jsonResponse({
        info: "Endpoint działa. Wyślij żądanie POST ze zdjęciem z aplikacji Antiq.",
      });
    }

    if (request.method !== "POST" || url.pathname !== "/api/analyze") {
      return jsonResponse(
        { error: { message: "Nieprawidłowy endpoint lub metoda." } },
        404,
      );
    }

    if (!env || !env.ANTHROPIC_API_KEY) {
      return jsonResponse(
        {
          error: {
            message:
              "Brak sekretu ANTHROPIC_API_KEY w Workerze. Uruchom: wrangler secret put ANTHROPIC_API_KEY",
          },
        },
        500,
      );
    }

    try {
      const body = await request.json();
      const systemPrompt = typeof body.system === "string" ? body.system : "";
      const messages = Array.isArray(body.messages) ? body.messages : [];
      const model =
        (env && env.ANTHROPIC_MODEL) ||
        (typeof body.model === "string" && body.model) ||
        "claude-sonnet-5-5";

      const payload = {
        model,
        max_tokens: normalizeMaxTokens(body.max_tokens),
        messages,
      };

      if (systemPrompt) {
        payload.system = systemPrompt;
      }

      const anthropicResponse = await fetch(
        "https://api.anthropic.com/v1/messages",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": env.ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify(payload),
        },
      );

      const data = await anthropicResponse.json();

      if (!anthropicResponse.ok) {
        const message =
          (data && data.error && data.error.message) ||
          `Błąd API Anthropic (${anthropicResponse.status})`;
        return jsonResponse({ error: { message } }, anthropicResponse.status);
      }

      const text = extractText(data);

      return jsonResponse({
        content: [{ type: "text", text }],
      });
    } catch (err) {
      return jsonResponse(
        {
          error: {
            message: err && err.message ? err.message : "Błąd Workera.",
          },
        },
        500,
      );
    }
  },
};
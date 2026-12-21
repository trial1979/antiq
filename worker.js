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
      return new Response(
        JSON.stringify({
          status: "ok",
          endpoint: "/api/analyze",
          note: "Backend Antiq działa. Wyślij POST na /api/analyze lub otwórz front w osobnym projekcie.",
        }),
        {
          status: 200,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json; charset=utf-8",
          },
        },
      );
    }

    if (request.method === "GET" && url.pathname === "/api/analyze") {
      return new Response(
        JSON.stringify({
          info: "Endpoint działa. Wyślij żądanie POST ze zdjęciem z aplikacji Antiq.",
        }),
        {
          status: 200,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json; charset=utf-8",
          },
        },
      );
    }

    if (request.method !== "POST" || url.pathname !== "/api/analyze") {
      return new Response(
        JSON.stringify({
          error: { message: "Nieprawidłowy endpoint lub metoda." },
        }),
        {
          status: 404,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json; charset=utf-8",
          },
        },
      );
    }

    if (!env || !env.ANTHROPIC_API_KEY) {
      return new Response(
        JSON.stringify({
          error: {
            message:
              "Brak sekretu ANTHROPIC_API_KEY w Workerze. Uruchom: wrangler secret put ANTHROPIC_API_KEY",
          },
        }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json; charset=utf-8",
          },
        },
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
        return new Response(JSON.stringify({ error: { message } }), {
          status: anthropicResponse.status,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json; charset=utf-8",
          },
        });
      }

      const text = extractText(data);

      return new Response(
        JSON.stringify({
          content: [{ type: "text", text }],
        }),
        {
          status: 200,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json; charset=utf-8",
          },
        },
      );
    } catch (err) {
      return new Response(
        JSON.stringify({
          error: {
            message: err && err.message ? err.message : "Błąd Workera.",
          },
        }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json; charset=utf-8",
          },
        },
      );
    }
  },
};

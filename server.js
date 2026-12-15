const http = require("http");
const fs = require("fs");
const path = require("path");
const https = require("https");

// Proste wczytanie .env bez zewnętrznych paczek (nie nadpisuje już ustawionych zmiennych)
function loadDotEnv(envPath = path.join(__dirname, ".env")) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadDotEnv();

const PORT = Number(process.env.PORT) || 3000;
const ANTHROPIC_API_KEY = (process.env.ANTHROPIC_API_KEY || "").trim();
const ANTHROPIC_MODEL = (
  process.env.ANTHROPIC_MODEL || "claude-opus-5-5"
).trim();
const ANTHROPIC_WORKSPACE_ID = (process.env.ANTHROPIC_WORKSPACE_ID || "").trim();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(payload));
}

http
  .createServer((req, res) => {
    const urlPath = (req.url || "/").split("?")[0];

    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "content-type",
      });
      res.end();
      return;
    }

    // Serwowanie plików statycznych z ochroną przed path traversal
    if (req.method === "GET") {
      if (urlPath === "/favicon.ico") {
        res.writeHead(204);
        res.end();
        return;
      }

      const relativePath =
        urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
      const resolvedPath = path.resolve(__dirname, relativePath);

      if (
        !resolvedPath.startsWith(__dirname + path.sep) &&
        resolvedPath !== __dirname
      ) {
        res.writeHead(403);
        res.end("Zabroniony dostęp");
        return;
      }

      const extname = path.extname(resolvedPath).toLowerCase();
      const contentType = MIME_TYPES[extname] || "application/octet-stream";

      fs.readFile(resolvedPath, (error, content) => {
        if (!error) {
          res.writeHead(200, { "Content-Type": contentType });
          res.end(content);
        } else {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Nie znaleziono pliku");
        }
      });
      return;
    }

    // Proxy do Anthropic Messages API
    if (req.method === "POST" && urlPath === "/api/analyze") {
      if (!ANTHROPIC_API_KEY) {
        sendJson(res, 500, {
          error: {
            message:
              "Brak ANTHROPIC_API_KEY w środowisku lub pliku .env na serwerze.",
          },
        });
        return;
      }

      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
        if (body.length > 25 * 1024 * 1024) {
          req.destroy();
        }
      });

      req.on("end", () => {
        let data;
        try {
          data = JSON.parse(body);
        } catch (err) {
          sendJson(res, 400, {
            error: { message: "Nieprawidłowy JSON w żądaniu." },
          });
          return;
        }

        if (!Array.isArray(data.messages) || data.messages.length === 0) {
          sendJson(res, 400, {
            error: { message: "Brak tablicy messages w żądaniu." },
          });
          return;
        }

        const payload = JSON.stringify({
          model: data.model || ANTHROPIC_MODEL,
          max_tokens: 4096,
          system: data.system,
          messages: data.messages,
        });

        const headers = {
          "x-api-key": ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
          "content-length": Buffer.byteLength(payload),
        };

        if (ANTHROPIC_WORKSPACE_ID) {
          headers["anthropic-workspace-id"] = ANTHROPIC_WORKSPACE_ID;
        }

        const options = {
          hostname: "api.anthropic.com",
          port: 443,
          path: "/v1/messages",
          method: "POST",
          headers,
        };

        const proxyReq = https.request(options, (proxyRes) => {
          let responseData = "";
          proxyRes.on("data", (chunk) => (responseData += chunk));
          proxyRes.on("end", () => {
            console.log(
              `[Antiq Proxy] model=${data.model || ANTHROPIC_MODEL} status=${proxyRes.statusCode}`
            );
            res.writeHead(proxyRes.statusCode || 502, {
              "Content-Type": "application/json; charset=utf-8",
            });
            res.end(responseData);
          });
        });

        proxyReq.on("error", (e) => {
          console.error(
            "[Antiq Proxy] Błąd połączenia z Anthropic:",
            e.message
          );
          sendJson(res, 502, {
            error: { message: `Błąd połączenia z API: ${e.message}` },
          });
        });

        proxyReq.write(payload);
        proxyReq.end();
      });
      return;
    }

    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Nie znaleziono endpointu");
  })
  .listen(PORT, () => {
    console.log(`🚀 Serwer Antiq działa pod adresem: http://localhost:${PORT}`);
    console.log(
      `🔑 Klucz ANTHROPIC_API_KEY: ${ANTHROPIC_API_KEY ? "wykryty" : "BRAK (dodaj do .env)"}`
    );
    console.log(`🤖 Model: ${ANTHROPIC_MODEL}`);
  });
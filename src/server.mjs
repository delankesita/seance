// Séance — minimal server scaffold.
// Serves the séance-room UI and stubs the /api/seance endpoints.
// The real archaeology engine (src/archaeology.mjs) is Milestone 2 in
// .kiro/specs/seance-archaeology/tasks.md.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";

const PORT = process.env.PORT || 3000;
const PUBLIC = new URL("../public/", import.meta.url).pathname;

const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json" };

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (url.pathname === "/api/seance" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      res.writeHead(501, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "not-implemented", note: "Milestone 2: archaeology engine" }));
    });
    return;
  }

  const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
  try {
    const data = await readFile(join(PUBLIC, file));
    res.writeHead(200, { "Content-Type": MIME[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("not found");
  }
});

server.listen(PORT, () => console.log(`Séance listening on http://localhost:${PORT}`));

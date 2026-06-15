import express from "express";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { existsSync } from "node:fs";
import { loadEnvFile } from "./load-env.mjs";
import { resolveContacts } from "./contacts-handler.mjs";
import { resolvePhoto } from "./photo-handler.mjs";

const here = dirname(fileURLToPath(import.meta.url));
// Local dev: pull contacts from a .env file. On prod env comes from the platform.
loadEnvFile(join(here, "..", ".env"));
const distDir = join(here, "..", "dist");
const PORT = process.env.PORT || 8080;
// Path prefix the app is hosted under (matches Vite `base`). "/" = root.
const RAW = process.env.BASE_PATH ?? "/rinat.chalimov";
const BASE = RAW === "/" ? "" : RAW.replace(/\/$/, "");

const app = express();
app.disable("x-powered-by");

// Health probe — unauthenticated, independent of BASE_PATH and the static build,
// so Docker/Coolify can check liveness cheaply. Registered first so nothing
// (SPA fallback, static middleware) can swallow it.
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

// Private contact data — lives only here, gated by the URL token (?k=...).
app.get(`${BASE}/api/contacts`, (req, res) => {
  const k = typeof req.query.k === "string" ? req.query.k : "";
  const { status, body } = resolveContacts(k);
  res.set("Cache-Control", "no-store");
  res.status(status).json(body);
});

// Private portrait — same token gate as contacts.
app.get(`${BASE}/api/photo`, (req, res) => {
  const k = typeof req.query.k === "string" ? req.query.k : "";
  const r = resolvePhoto(k);
  if (r.status !== 200) return res.status(r.status).end();
  res.set("Cache-Control", "no-store");
  res.type(r.contentType);
  res.sendFile(r.path);
});

if (existsSync(distDir)) {
  app.use(BASE || "/", express.static(distDir));
  // SPA fallback so deep links / refreshes still serve the app.
  app.get(`${BASE}/*`, (_req, res) => res.sendFile(join(distDir, "index.html")));
  if (BASE) app.get("/", (_req, res) => res.redirect(BASE + "/"));
} else {
  console.warn("[server] dist/ not found — run `npm run build` first.");
}

app.listen(PORT, () => {
  console.log(`resume-site listening on http://localhost:${PORT}${BASE}/`);
});

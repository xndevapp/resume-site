import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createReadStream } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
// @ts-expect-error — plain .mjs helpers, no type declarations needed
import { loadEnvFile } from "./server/load-env.mjs";
// @ts-expect-error — plain .mjs helpers, no type declarations needed
import { resolveContacts } from "./server/contacts-handler.mjs";
// @ts-expect-error — plain .mjs helpers, no type declarations needed
import { resolvePhoto } from "./server/photo-handler.mjs";

// Dev parity: load the same .env the prod server reads, so the token-gated
// contacts endpoint returns real data during `npm run dev`. Absolute path so it
// works regardless of the process cwd.
loadEnvFile(join(dirname(fileURLToPath(import.meta.url)), ".env"));

// Dev runs at root (clean /process URLs); the production build is hosted under
// the resume subpath to match https://resume.clanvelt.com/rinat.chalimov.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/rinat.chalimov/" : "/",
  plugins: [
    react(),
    // Dev parity for the private, token-gated endpoints the prod server exposes.
    {
      name: "private-api-dev",
      configureServer(server) {
        server.middlewares.use("/api/contacts", (req, res) => {
          const k = new URL(req.url || "", "http://localhost").searchParams.get("k") || "";
          const { status, body } = resolveContacts(k);
          res.statusCode = status;
          res.setHeader("content-type", "application/json");
          res.setHeader("cache-control", "no-store");
          res.end(JSON.stringify(body));
        });
        server.middlewares.use("/api/photo", (req, res) => {
          const k = new URL(req.url || "", "http://localhost").searchParams.get("k") || "";
          const r = resolvePhoto(k);
          if (r.status !== 200) {
            res.statusCode = r.status;
            res.end();
            return;
          }
          res.setHeader("content-type", r.contentType);
          res.setHeader("cache-control", "no-store");
          createReadStream(r.path).pipe(res);
        });
      },
    },
  ],
}));

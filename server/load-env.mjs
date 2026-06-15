import { readFileSync, existsSync } from "node:fs";

/**
 * Minimal .env loader (no dependency, works on any Node version). Reads
 * KEY=VALUE lines from the given file into process.env WITHOUT overriding
 * variables that are already set — so real platform env (Docker / Coolify)
 * always wins over a local .env file. On prod there is no .env: env comes
 * straight from the platform.
 */
export function loadEnvFile(path) {
  if (!existsSync(path)) return;
  for (const raw of readFileSync(path, "utf8").split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq < 0) continue;
    const key = line.slice(0, eq).trim();
    if (!key || process.env[key] !== undefined) continue;
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    process.env[key] = val;
  }
}

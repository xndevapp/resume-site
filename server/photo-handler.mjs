import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContacts } from "./load-contacts.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const CANDIDATES = [
  ["photo.jpg", "image/jpeg"],
  ["photo.jpeg", "image/jpeg"],
  ["photo.png", "image/png"],
  ["photo.webp", "image/webp"],
];

/**
 * Resolve the private portrait, gated by the SAME token as contacts.
 * Drop your photo at server/photo.jpg (or .png / .webp). Returns
 * { status, path, contentType }.
 */
export function resolvePhoto(providedToken) {
  const required = loadContacts().token || "";
  if (required && providedToken !== required) return { status: 403 };
  for (const [f, contentType] of CANDIDATES) {
    const p = join(here, f);
    if (existsSync(p)) return { status: 200, path: p, contentType };
  }
  return { status: 404 };
}

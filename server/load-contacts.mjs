/**
 * Private contacts come from environment variables only:
 *   CONTACT_EMAIL, CONTACT_PHONE, CONTACT_TELEGRAM, CONTACT_TELEGRAM_URL, CONTACTS_TOKEN
 *
 * On prod these are real platform env vars (e.g. set in Coolify). For local dev
 * put them in a .env file (see .env.example) — it is loaded into process.env at
 * startup. Nothing is read from disk here and nothing is bundled into the
 * static frontend. If CONTACT_EMAIL is unset, contacts stay empty (locked).
 */
export function loadContacts() {
  return {
    email: process.env.CONTACT_EMAIL ?? "",
    phone: process.env.CONTACT_PHONE ?? "",
    telegram: process.env.CONTACT_TELEGRAM ?? "",
    telegramUrl: process.env.CONTACT_TELEGRAM_URL ?? "",
    token: process.env.CONTACTS_TOKEN ?? "",
  };
}

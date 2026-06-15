import { loadContacts } from "./load-contacts.mjs";

/**
 * Resolve contacts for a request, gated by a URL token (?k=...).
 * The link holder — whoever has the URL with the right token — gets the
 * contacts; identity is irrelevant. If no token is configured, contacts are
 * open (gate disabled).
 *
 * Returns { status, body }. On a missing/wrong token: 403 { locked: true }.
 */
export function resolveContacts(providedToken) {
  const all = loadContacts();
  const required = all.token || "";
  if (required && providedToken !== required) {
    return { status: 403, body: { locked: true } };
  }
  // strip the secret before sending data to the client
  const { token, ...data } = all;
  void token;
  return { status: 200, body: data };
}

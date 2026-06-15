import { links, projectDetails, type Contacts, type Locale } from "../data/resume";

/** Current résumé URL (pointing at the human page, not the /ats view) so a
 *  downloaded or forwarded copy links back to the live page. Carries the ?k=
 *  token if the viewer has it. */
export function resumeUrl(): string | null {
  try {
    const u = new URL(window.location.href);
    u.pathname = u.pathname.replace(/\/ats\/?$/, "");
    return u.toString();
  } catch {
    return null;
  }
}

/** Prefix a bare host/path with https:// (leaves already-absolute URLs alone). */
function https(u: string): string {
  return /^https?:\/\//i.test(u) ? u : "https://" + u;
}

/**
 * Build the machine-readable plain-text résumé (the AI / ATS view).
 *
 * Structured for plain-text targets like hh.ru: a ═ header bar, ─ section
 * dividers, a labelled contacts block, indentation and symbol bullets
 * (■ entries · ▸ skill groups · • items) so the block stays visually
 * organized even where the host strips formatting. Every link is absolute
 * (https://…).
 */
export function buildAtsDoc(loc: Locale, contacts: Contacts | null): string {
  const { keyLabel, stackLabel } = loc.projects;
  const ru = loc.lang === "ru";
  const W = 24;

  const lines: string[] = [];
  const push = (s = "") => lines.push(s);
  const bar = (ch: string) => push(ch.repeat(W));
  const section = (title: string) => {
    push();
    bar("─");
    push(`  ${title.toUpperCase()}`);
    bar("─");
  };

  // ---- header ----
  bar("═");
  push(`  ${loc.hero.name.toUpperCase()}`);
  push(`  ${loc.hero.title}`);
  bar("═");
  push(loc.hero.stack);
  push(`${loc.hero.statusPill} · ${loc.hero.location}`);

  // ---- contacts ----
  push();
  push(loc.footer.heading.toUpperCase());
  if (contacts) {
    push(`  • Email: ${contacts.email}`);
    push(`  • ${ru ? "Телефон" : "Phone"}: ${contacts.phone}`);
    push(`  • Telegram: ${contacts.telegram} · ${https(contacts.telegramUrl)}`);
  }
  push(`  • GitHub: ${https("github.com/" + links.github)}`);
  const url = resumeUrl();
  if (url) push(`  • ${loc.ats.source}: ${url}`);

  // ---- summary ----
  section(loc.ats.summary);
  push(loc.hero.pitch);

  // ---- competencies ----
  section(loc.competencies.title);
  loc.competencies.items.forEach((c) => push(`  • ${c}`));

  // ---- skills ----
  section(loc.skills.title);
  loc.skills.groups.forEach((g) => push(`  ▸ ${g.label}: ${g.items.join(", ")}`));

  // ---- experience ----
  section(loc.exp.title);
  push(`${loc.exp.commercial} ${loc.exp.commercialLabel}`);
  loc.exp.jobs.forEach((j) => {
    push();
    push(`  ■ ${j.company} — ${j.role}`);
    push(`    ${j.period} · ${j.duration}`);
    j.bullets.forEach((b) => push(`      • ${b}`));
    push(`    ${stackLabel}: ${j.stack}`);
  });

  // ---- projects ----
  section(loc.projects.title);
  loc.projects.items.forEach((p, idx) => {
    const det = projectDetails(idx, loc.lang);
    push();
    push(`  ■ ${p.t} — ${p.role}`);
    push(`    ${det ? det.summary : p.d}`);
    if (det) push(`    ${loc.modal.architecture}: ${det.architecture}`);
    push(`    ${keyLabel}:`);
    p.key.forEach((k) => push(`      • ${k}`));
    if (det) {
      push(`    ${loc.modal.highlights}:`);
      det.highlights.forEach((h) => push(`      • ${h}`));
      if (det.metrics.length) push(`    ${loc.modal.metrics}: ${det.metrics.join(" · ")}`);
    }
    push(`    ${stackLabel}: ${p.tags.join(", ")}`);
    const lk = [p.links.live, p.links.github].filter(Boolean).map((u) => https(u as string));
    if (lk.length) push(`    ${loc.footer.links}: ${lk.join(" · ")}`);
  });

  // ---- education ----
  section(loc.education.title);
  loc.education.items.forEach((e) => push(`  • ${e.t} — ${e.spec} (${e.sub})`));

  return lines.join("\n") + "\n";
}

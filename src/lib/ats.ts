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

/** Build the machine-readable plain-text résumé (the AI / ATS view). */
export function buildAtsDoc(loc: Locale, contacts: Contacts | null): string {
  const { roleLabel, keyLabel, stackLabel } = loc.projects;
  let out = "";

  out += `${loc.hero.name}\n${loc.hero.title}\n${loc.hero.stack}\n`;
  out += `${loc.hero.statusPill} · ${loc.hero.location}\n`;
  if (contacts) out += `${contacts.email} · ${contacts.phone} · ${contacts.telegram}\n`;
  out += `github.com/${links.github}\n`;
  const url = resumeUrl();
  if (url) out += `${loc.ats.source}: ${url}\n`;
  out += `\n`;

  out += `## ${loc.ats.summary.toUpperCase()}\n${loc.hero.pitch}\n\n`;

  out += `## ${loc.competencies.title.toUpperCase()}\n`;
  out += `${loc.competencies.items.join(" · ")}\n\n`;

  out += `## ${loc.skills.title.toUpperCase()}\n`;
  loc.skills.groups.forEach((g) => {
    out += `${g.label}: ${g.items.join(", ")}\n`;
  });
  out += `\n`;

  out += `## ${loc.exp.title.toUpperCase()}\n`;
  out += `${loc.exp.commercial} ${loc.exp.commercialLabel}\n`;
  loc.exp.jobs.forEach((j) => {
    out += `\n${j.company} — ${j.role} (${j.period}, ${j.duration})\n`;
    j.bullets.forEach((b) => {
      out += `  - ${b}\n`;
    });
    out += `  ${stackLabel}: ${j.stack}\n`;
  });
  out += `\n`;

  out += `## ${loc.projects.title.toUpperCase()}\n`;
  loc.projects.items.forEach((p, idx) => {
    const det = projectDetails(idx, loc.lang);
    out += `\n${p.t}\n`;
    out += `${roleLabel}: ${p.role}\n`;
    out += `${p.d}\n`;
    if (det) out += `${det.summary}\n${loc.modal.architecture}: ${det.architecture}\n`;
    out += `${keyLabel}:\n`;
    p.key.forEach((k) => {
      out += `  - ${k}\n`;
    });
    if (det) {
      out += `${loc.modal.highlights}:\n`;
      det.highlights.forEach((h) => {
        out += `  - ${h}\n`;
      });
      if (det.metrics.length) out += `${loc.modal.metrics}: ${det.metrics.join(" · ")}\n`;
    }
    out += `${stackLabel}: ${p.tags.join(", ")}\n`;
    const lk = [p.links.live, p.links.github].filter(Boolean);
    if (lk.length) out += `${lk.join(" · ")}\n`;
  });
  out += `\n`;

  out += `## ${loc.education.title.toUpperCase()}\n`;
  loc.education.items.forEach((e) => {
    out += `- ${e.t} — ${e.spec} (${e.sub})\n`;
  });
  return out;
}

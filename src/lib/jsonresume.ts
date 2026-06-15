import { links, projectDetails, type Common, type Contacts, type Lang, type Locale } from "../data/resume";

/** Build a JSON Resume (jsonresume.org) object from the single content source. */
export function buildJsonResume(loc: Locale, common: Common, L: Lang, contacts: Contacts | null) {
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: loc.hero.name,
      label: loc.hero.title,
      email: contacts?.email,
      phone: contacts?.phone,
      summary: loc.hero.pitch,
      location: { city: loc.hero.location },
      profiles: [
        { network: "GitHub", username: links.github, url: links.githubUrl },
        ...(contacts
          ? [{ network: "Telegram", username: contacts.telegram, url: contacts.telegramUrl }]
          : []),
      ],
    },
    work: loc.exp.jobs.map((j) => ({
      name: j.company,
      position: j.role,
      period: `${j.period} (${j.duration})`,
      highlights: j.bullets,
      keywords: j.stack.split(",").map((s) => s.trim()),
    })),
    education: loc.education.items.map((e) => ({ institution: e.t, area: e.spec, endDate: e.sub })),
    skills: loc.skills.groups.map((g) => ({ name: g.label, keywords: g.items })),
    projects: loc.projects.items.map((p, idx) => {
      const det = projectDetails(idx, L);
      return {
        name: p.t,
        description: p.d,
        summary: det?.summary,
        architecture: det?.architecture,
        highlights: det ? [...p.key, ...det.highlights] : p.key,
        metrics: det?.metrics,
        keywords: p.tags,
        roles: [p.role],
        url: p.links.live
          ? "https://" + p.links.live
          : p.links.github
            ? "https://" + p.links.github
            : undefined,
      };
    }),
    meta: { lastModified: common.updated, language: L },
  };
}

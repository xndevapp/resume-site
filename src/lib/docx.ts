import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import { links, projectDetails, type Contacts, type Locale } from "../data/resume";
import { resumeUrl } from "./ats";

const MUTED = "6F665B";
const ACCENT = "B5673B";

/**
 * Build a .docx résumé from the single content source (same content as the ATS
 * text / exports). Unicode-safe, so Russian renders correctly. This module is
 * lazy-loaded so the `docx` library never lands in the initial bundle.
 */
export async function buildResumeDocx(loc: Locale, contacts: Contacts | null): Promise<Blob> {
  const url = resumeUrl();
  const kids: Paragraph[] = [];

  const line = (
    text: string,
    o: { size?: number; bold?: boolean; italics?: boolean; color?: string; after?: number; before?: number } = {}
  ) =>
    new Paragraph({
      spacing: { after: o.after ?? 60, before: o.before ?? 0 },
      children: [new TextRun({ text, bold: o.bold, italics: o.italics, color: o.color, size: o.size })],
    });

  const heading = (text: string) =>
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 260, after: 90 },
      children: [new TextRun({ text: text.toUpperCase(), bold: true, color: ACCENT, size: 22 })],
    });

  const bullet = (text: string) =>
    new Paragraph({ bullet: { level: 0 }, spacing: { after: 40 }, children: [new TextRun({ text, size: 20 })] });

  // ---- header ----
  kids.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: loc.hero.name, bold: true, size: 40 })] }));
  kids.push(line(loc.hero.title, { size: 26 }));
  kids.push(line(loc.hero.stack, { size: 18, color: MUTED }));
  kids.push(line(`${loc.hero.statusPill} · ${loc.hero.location}`, { size: 18, color: MUTED }));
  if (contacts) kids.push(line(`${contacts.email} · ${contacts.phone} · ${contacts.telegram}`, { size: 20 }));
  kids.push(line(`https://github.com/${links.github}`, { size: 20, color: MUTED }));
  if (url) kids.push(line(`${loc.ats.source}: ${url}`, { size: 18, color: MUTED }));

  // ---- summary ----
  kids.push(heading(loc.ats.summary));
  kids.push(line(loc.hero.pitch, { size: 20 }));

  // ---- competencies ----
  kids.push(heading(loc.competencies.title));
  kids.push(line(loc.competencies.items.join(" · "), { size: 20 }));

  // ---- skills ----
  kids.push(heading(loc.skills.title));
  loc.skills.groups.forEach((g) =>
    kids.push(
      new Paragraph({
        spacing: { after: 50 },
        children: [new TextRun({ text: `${g.label}: `, bold: true, size: 20 }), new TextRun({ text: g.items.join(", "), size: 20 })],
      })
    )
  );

  // ---- experience ----
  kids.push(heading(loc.exp.title));
  kids.push(line(`${loc.exp.commercial} ${loc.exp.commercialLabel}`, { bold: true, size: 20 }));
  loc.exp.jobs.forEach((j) => {
    kids.push(
      new Paragraph({
        spacing: { before: 120, after: 40 },
        children: [
          new TextRun({ text: j.company, bold: true, size: 22 }),
          new TextRun({ text: ` — ${j.role}`, size: 22 }),
          new TextRun({ text: `  (${j.period}, ${j.duration})`, color: MUTED, size: 18 }),
        ],
      })
    );
    j.bullets.forEach((b) => kids.push(bullet(b)));
    kids.push(line(`${loc.projects.stackLabel}: ${j.stack}`, { italics: true, color: MUTED, size: 18 }));
  });

  // ---- projects ----
  kids.push(heading(loc.projects.title));
  loc.projects.items.forEach((p, idx) => {
    const det = projectDetails(idx, loc.lang);
    kids.push(
      new Paragraph({
        spacing: { before: 140, after: 40 },
        children: [new TextRun({ text: p.t, bold: true, size: 22 }), new TextRun({ text: ` — ${p.role}`, color: MUTED, size: 18 })],
      })
    );
    kids.push(line(p.d, { size: 20 }));
    if (det) {
      kids.push(line(det.summary, { size: 20 }));
      kids.push(
        new Paragraph({
          spacing: { after: 50 },
          children: [new TextRun({ text: `${loc.modal.architecture}: `, bold: true, size: 18 }), new TextRun({ text: det.architecture, size: 18 })],
        })
      );
    }
    p.key.forEach((k) => kids.push(bullet(k)));
    if (det) {
      det.highlights.forEach((h) => kids.push(bullet(h)));
      if (det.metrics.length) kids.push(line(`${loc.modal.metrics}: ${det.metrics.join(" · ")}`, { italics: true, color: MUTED, size: 18 }));
    }
    kids.push(line(`${loc.projects.stackLabel}: ${p.tags.join(", ")}`, { italics: true, color: MUTED, size: 18 }));
    const lk = [p.links.live, p.links.github].filter(Boolean).map((u) => "https://" + u) as string[];
    if (lk.length) kids.push(line(lk.join(" · "), { color: MUTED, size: 18 }));
  });

  // ---- education ----
  kids.push(heading(loc.education.title));
  loc.education.items.forEach((e) => kids.push(line(`${e.t} — ${e.spec} (${e.sub})`, { size: 20 })));

  const doc = new Document({
    sections: [{ properties: { page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } } }, children: kids }],
  });
  return Packer.toBlob(doc);
}

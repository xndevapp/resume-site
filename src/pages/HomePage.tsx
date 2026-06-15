import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";
import { useSearchParams } from "react-router-dom";
import { useTokenNav } from "../lib/nav";
import { useApp } from "../context/AppContext";
import { copyText } from "../lib/clipboard";
import { Header, Reveal, MonoChip, CopyChip, DownloadMenu } from "../components/chrome";
import { PhotoSlot } from "../components/PhotoSlot";
import { ProjectModal } from "../components/ProjectModal";
import { ProjectLink } from "../components/ProjectLink";
import { links, PROJECT_SLUGS, slugToIndex, type Project } from "../data/resume";
import {
  IconArrowRight,
  IconCheck,
  IconDoc,
  IconGithub,
  IconMail,
  IconPhone,
  IconTelegram,
} from "../components/icons";

/* real QR of the current URL — carries the ?k= token, so "open on phone" keeps access */
function QrCode({ size = 96 }: { size?: number }) {
  const [svg, setSvg] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    QRCode.toString(window.location.href, {
      type: "svg",
      margin: 0,
      width: size,
      color: { dark: "#1b1916", light: "#ffffff" },
    })
      .then((s) => {
        if (alive) setSvg(s);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [size]);
  return (
    <div
      style={{ width: size, height: size, display: "block" }}
      aria-hidden="true"
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  );
}

function HeroSocial() {
  const { contacts, loc } = useApp();
  const [copied, setCopied] = useState(false);
  const onMail = () => {
    if (!contacts) return;
    void copyText(contacts.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  // Tooltip on the mail button makes the copy action discoverable (GitHub /
  // Telegram are links, but the mail icon copies silently — so spell it out and
  // confirm with a "copied" bubble after the click).
  const copyTip = `${loc.footer.copyHint} email`;
  return (
    <div className="hero-social">
      <a className="icon-btn has-tip" data-tip="GitHub" href={links.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <IconGithub size={19} />
      </a>
      {contacts && (
        <>
          <a className="icon-btn has-tip" data-tip="Telegram" href={contacts.telegramUrl} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            <IconTelegram size={19} />
          </a>
          <button
            type="button"
            className={"icon-btn has-tip" + (copied ? " tip-show tip-ok" : "")}
            data-tip={copied ? loc.footer.copied : copyTip}
            onClick={onMail}
            aria-label={copyTip}
          >
            {copied ? <IconCheck size={18} /> : <IconMail size={19} />}
          </button>
        </>
      )}
    </div>
  );
}

function Hero() {
  const { loc, photoSrc } = useApp();
  return (
    <section className="hero shell" aria-labelledby="hero-name">
      <Reveal>
        <div className="hero-status-row">
          <span className="hero-status">
            <span className="live" />
            {loc.hero.statusPill}
          </span>
        </div>
        <div className="hero-top">
          <div className="hero-info">
            <h1 className="hero-name" id="hero-name">
              {loc.hero.name}
            </h1>
            <div className="hero-title">{loc.hero.title}</div>
            <div className="hero-stack">{loc.hero.stack}</div>
            <p className="hero-pitch">{loc.hero.pitch}</p>
            <div className="hero-meta">{loc.hero.location}</div>
          </div>
          <div className="hero-photo no-print">
            <PhotoSlot caption={loc.hero.photoHint} src={photoSrc} />
          </div>
        </div>
        <div className="hero-cta">
          <DownloadMenu />
          <HeroSocial />
        </div>
      </Reveal>
    </section>
  );
}

function SectionHead({ kicker, title, id }: { kicker: string; title: string; id?: string }) {
  return (
    <Reveal className="sec-head">
      <span className="kicker">{kicker}</span>
      <h2 className="sec-title" id={id}>
        {title}
      </h2>
    </Reveal>
  );
}

function CoreCompetencies() {
  const { loc } = useApp();
  const c = loc.competencies;
  return (
    <section className="section shell" aria-labelledby="comp-t">
      <SectionHead kicker={c.kicker} title={c.title} id="comp-t" />
      <Reveal>
        <div className="chips comp-chips">
          {c.items.map((it, i) => (
            <MonoChip key={i} soft>
              {it}
            </MonoChip>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Skills() {
  const { loc } = useApp();
  const s = loc.skills;
  return (
    <section className="section shell" aria-labelledby="skills-t">
      <SectionHead kicker={s.kicker} title={s.title} id="skills-t" />
      <div className="skill-list">
        {s.groups.map((g, i) => (
          <Reveal key={i} delay={i * 40}>
            <div className="skill-row">
              <div className="skill-label">{g.label}</div>
              <div className="chips">
                {g.items.map((it, j) => (
                  <MonoChip key={j}>{it}</MonoChip>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ p, slug, onOpen }: { p: Project; slug: string; onOpen: () => void }) {
  const { loc } = useApp();
  return (
    <article
      id={"proj-" + slug}
      className="proj-card proj-card-btn"
      role="button"
      tabIndex={0}
      aria-label={p.t + " — " + loc.modal.openHint}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      <h3 className="proj-title">{p.t}</h3>
      <div className="proj-sub">{p.role}</div>
      <p className="proj-desc">{p.d}</p>
      <ul className="proj-key">
        {p.key.map((k, i) => (
          <li key={i}>{k}</li>
        ))}
      </ul>
      <div className="proj-tags">
        {p.tags.map((t, i) => (
          <span key={i} className="proj-tag">
            {t}
          </span>
        ))}
      </div>
      <div className="proj-foot">
        {(p.links.github || p.links.live) && (
          <div className="proj-links" onClick={(e) => e.stopPropagation()}>
            {p.links.github && <ProjectLink url={p.links.github} />}
            {p.links.live && <ProjectLink url={p.links.live} />}
          </div>
        )}
        <span className="proj-more">
          {loc.modal.openHint} <IconArrowRight size={14} />
        </span>
      </div>
    </article>
  );
}

function Projects() {
  const { loc } = useApp();
  const pr = loc.projects;
  const [open, setOpen] = useState<number | null>(null);
  const [, setSearchParams] = useSearchParams();

  // Reflect the open modal in the URL (?p=slug) so the link is shareable.
  const openCard = useCallback(
    (i: number) => {
      setOpen(i);
      setSearchParams(
        (prev) => {
          prev.set("p", PROJECT_SLUGS[i]);
          return prev;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const closeCard = useCallback(() => {
    setOpen(null);
    setSearchParams(
      (prev) => {
        prev.delete("p");
        return prev;
      },
      { replace: true }
    );
  }, [setSearchParams]);

  // Deep link (?p=slug): scroll to the project first, then open its modal.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("p");
    const idx = slug ? slugToIndex(slug) : -1;
    if (idx < 0) return;
    let openT: number | undefined;
    const scrollT = window.setTimeout(() => {
      document.getElementById("proj-" + slug)?.scrollIntoView({ behavior: "smooth", block: "center" });
      openT = window.setTimeout(() => setOpen(idx), 600);
    }, 140);
    return () => {
      window.clearTimeout(scrollT);
      window.clearTimeout(openT);
    };
  }, []);

  return (
    <section className="section shell" aria-labelledby="proj-t">
      <SectionHead kicker={pr.kicker} title={pr.title} id="proj-t" />
      <div className="proj-grid">
        {pr.items.map((p, i) => (
          <Reveal key={i} delay={(i % 2) * 50}>
            <ProjectCard p={p} slug={PROJECT_SLUGS[i]} onOpen={() => openCard(i)} />
          </Reveal>
        ))}
      </div>
      {open !== null && (
        <ProjectModal project={pr.items[open]} index={open} onClose={closeCard} />
      )}
    </section>
  );
}

function Experience() {
  const { loc } = useApp();
  const e = loc.exp;
  return (
    <section className="section shell" aria-labelledby="exp-t">
      <SectionHead kicker={e.kicker} title={e.title} id="exp-t" />
      <Reveal>
        <div className="exp-stats">
          <span>
            <b>{e.commercial}</b> {e.commercialLabel}
          </span>
        </div>
      </Reveal>
      <Reveal>
        <div className="tl exp-tl">
          {e.jobs.map((j, i) => (
            <div className="tl-row" key={i}>
              <div className="tl-period">
                {j.period} · {j.duration}
              </div>
              <div className="tl-company">{j.company}</div>
              <div className="tl-role">{j.role}</div>
              <ul className="tl-bullets">
                {j.bullets.map((b, k) => (
                  <li key={k}>{b}</li>
                ))}
              </ul>
              <div className="tl-stack">{j.stack}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Education() {
  const { loc } = useApp();
  const e = loc.education;
  return (
    <section className="section shell" aria-labelledby="edu-t">
      <SectionHead kicker={e.kicker} title={e.title} id="edu-t" />
      <Reveal>
        <div className="tl tl-edu">
          {e.items.map((ed, i) => (
            <div className="tl-row" key={i}>
              <div className="tl-period">{ed.sub}</div>
              <div className="tl-company">{ed.t}</div>
              <div className="tl-role">{ed.spec}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function ProcessTeaser() {
  const { loc } = useApp();
  const go = useTokenNav();
  const t = loc.teaser;
  return (
    <section className="section shell no-print">
      <Reveal>
        <div className="teaser">
          <div className="teaser-txt">
            <div className="teaser-title">{t.title}</div>
            <p className="teaser-line">{t.line}</p>
          </div>
          <button type="button" className="btn btn-accent" onClick={() => go("/process")}>
            {t.cta} <IconArrowRight size={16} />
          </button>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  const { loc, common, contacts, contactsLocked } = useApp();
  const go = useTokenNav();
  const f = loc.footer;
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <div className="foot-h">{f.heading}</div>
            <div className="foot-copies">
              {contacts ? (
                <>
                  <CopyChip value={contacts.email} display={contacts.email} icon={<IconMail size={16} />} />
                  <CopyChip value={contacts.phone} display={contacts.phone} icon={<IconPhone size={16} />} />
                  <CopyChip value={contacts.telegram} display={contacts.telegram} icon={<IconTelegram size={16} />} />
                </>
              ) : (
                <span style={{ color: "var(--muted)", fontFamily: "var(--font-mono)", fontSize: 13 }}>
                  {contactsLocked ? loc.footer.locked : "…"}
                </span>
              )}
            </div>
          </div>
          <div>
            <div className="foot-h">{f.links}</div>
            <div className="foot-links">
              <a className="foot-link" href={links.githubUrl} target="_blank" rel="noopener noreferrer">
                <span className="fl-ic">
                  <IconGithub size={18} />
                </span>
                github.com/{links.github}
              </a>
              <button type="button" className="foot-link only-narrow" onClick={() => go("/process")} style={{ background: "none", border: 0, cursor: "pointer", padding: 0 }}>
                <span className="fl-ic">
                  <IconArrowRight size={18} />
                </span>
                {loc.nav.process}
              </button>
              <button type="button" className="foot-link only-narrow" onClick={() => go("/ats")} style={{ background: "none", border: 0, cursor: "pointer", padding: 0 }}>
                <span className="fl-ic">
                  <IconDoc size={18} />
                </span>
                {loc.nav.ats}
              </button>
            </div>
          </div>
          <div className="qr-wrap no-print">
            <div className="qr">
              <QrCode size={96} />
            </div>
            <div className="qr-cap">{f.qrCaption}</div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 {loc.hero.name}</span>
          <span>
            {f.updatedLabel} {common.updated}
          </span>
        </div>
      </div>
    </footer>
  );
}

export function HomePage() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <CoreCompetencies />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <ProcessTeaser />
      </main>
      <Footer />
    </div>
  );
}

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useTokenNav } from "../lib/nav";
import { useReveal } from "../lib/useReveal";
import { copyText, downloadBlob, downloadText } from "../lib/clipboard";
import { buildAtsDoc } from "../lib/ats";
import { buildJsonResume } from "../lib/jsonresume";

// header logo uses the shared clanvelt favicon (remote, single source)
const logoUrl = "https://clanvelt.com/favicon.svg";
import {
  IconCheck,
  IconChevron,
  IconCopy,
  IconDoc,
  IconDownload,
  IconGlobe,
  IconLink,
  IconMoon,
  IconSun,
} from "./icons";

/* ---- reveal-on-scroll wrapper ---- */
export function Reveal({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={"reveal " + className} style={{ transitionDelay: delay + "ms", ...style }}>
      {children}
    </div>
  );
}

/* ---- atoms ---- */
export function MonoChip({ children, soft }: { children: ReactNode; soft?: boolean }) {
  return <span className={"chip" + (soft ? " soft" : "")}>{children}</span>;
}

export function CopyChip({
  value,
  display,
  icon,
}: {
  value: string;
  display?: string;
  icon?: ReactNode;
}) {
  const { loc } = useApp();
  const [done, setDone] = useState(false);
  const tRef = useRef<number | undefined>(undefined);
  const onClick = () => {
    void copyText(value);
    setDone(true);
    window.clearTimeout(tRef.current);
    tRef.current = window.setTimeout(() => setDone(false), 1500);
  };
  useEffect(() => () => window.clearTimeout(tRef.current), []);
  return (
    <button
      type="button"
      className={"copy-chip" + (done ? " copied" : "")}
      onClick={onClick}
      aria-label={loc.footer.copyHint + ": " + (display || value)}
    >
      {icon ? <span className="cc-ic">{icon}</span> : null}
      <span className="cc-val">{display || value}</span>
      <span className="cc-act">{done ? <IconCheck size={15} /> : <IconCopy size={15} />}</span>
    </button>
  );
}

/* ---- download dropdown ---- */
const FMT_ICON: Record<number, ReactNode> = {
  0: <IconDoc size={17} />,
  1: <IconGlobe size={17} />,
  2: <IconLink size={17} />,
  3: <IconLink size={17} />,
  4: <IconDoc size={17} />,
};

export function DownloadMenu({ compact }: { compact?: boolean }) {
  const { loc, common, L, contacts } = useApp();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const firstItemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => firstItemRef.current?.focus());
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // All formats generated client-side from the one content source. PDF uses the
  // print stylesheet; DOCX is the only one not generated yet.
  const onPick = async (i: number) => {
    setOpen(false);
    const base = L === "ru" ? "rinat-chalimov-cv" : "rinat-chalimov-cv-en";
    if (i === 0) {
      // PDF = the browser's print → Save as PDF (styled, selectable, Cyrillic-safe).
      setTimeout(() => window.print(), 60);
    } else if (i === 1) {
      downloadText(`${base}.txt`, buildAtsDoc(loc, contacts));
    } else if (i === 2) {
      downloadText(`${base}.md`, buildAtsDoc(loc, contacts), "text/markdown");
    } else if (i === 3) {
      downloadText(`${base}.json`, JSON.stringify(buildJsonResume(loc, common, L, contacts), null, 2), "application/json");
    } else if (i === 4) {
      // DOCX — `docx` lib is lazy-loaded only on demand.
      const { buildResumeDocx } = await import("../lib/docx");
      downloadBlob(`${base}.docx`, await buildResumeDocx(loc, contacts));
    }
  };

  return (
    <div className="menu-wrap" ref={wrapRef}>
      <button
        type="button"
        className="btn btn-accent"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <IconDownload size={17} />
        <span>{compact ? loc.nav.downloadShort : loc.nav.download}</span>
        <IconChevron
          size={15}
          style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .15s ease" }}
        />
      </button>
      {open && (
        <div className="menu" role="menu" aria-label={loc.download.title}>
          <div className="menu-head">{loc.download.title}</div>
          {loc.download.items.map((it, i) => (
            <button
              key={i}
              type="button"
              className="menu-item"
              role="menuitem"
              ref={i === 0 ? firstItemRef : null}
              onClick={() => onPick(i)}
            >
              <span className="menu-ic">{FMT_ICON[i]}</span>
              <span className="menu-txt">
                <span className="menu-fmt">{it.fmt}</span>
                <span className="menu-hint">{it.hint}</span>
              </span>
              <span className="menu-ext">{it.sub}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---- theme + locale toggles ---- */
export function ThemeToggle() {
  const { theme, setTheme } = useApp();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={dark ? "Светлая тема" : "Тёмная тема"}
      aria-pressed={dark}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? <IconSun size={18} /> : <IconMoon size={18} />}
    </button>
  );
}

export function LangToggle() {
  const { L, setLang } = useApp();
  return (
    <div className="seg" role="group" aria-label="Language">
      <button type="button" className="seg-btn" aria-pressed={L === "ru"} onClick={() => setLang("ru")}>
        RU
      </button>
      <button type="button" className="seg-btn" aria-pressed={L === "en"} onClick={() => setLang("en")}>
        EN
      </button>
    </div>
  );
}

/* ---- header ---- */
export function Header() {
  const { loc } = useApp();
  const go = useTokenNav();
  const { pathname } = useLocation();
  const page = pathname.split("/").filter(Boolean)[1]; // undefined on home
  const onHome = !page;
  const onAts = page === "ats";
  return (
    <header className="hdr no-print">
      <div className="shell hdr-inner">
        <button className="mono-mark" onClick={() => go("/")} aria-label="Ринат Чалимов — на главную">
          <img src={logoUrl} alt="" className="mono-logo" width={28} height={28} />
        </button>
        <div className="hdr-actions">
          {onHome ? (
            <button type="button" className="hdr-link only-wide" onClick={() => go("/process")}>
              {loc.nav.process}
            </button>
          ) : (
            <button type="button" className="hdr-link only-wide" onClick={() => go("/")}>
              {loc.nav.back}
            </button>
          )}
          {onAts ? (
            <button type="button" className="hdr-link only-wide" onClick={() => go("/process")}>
              {loc.nav.process}
            </button>
          ) : (
            <button type="button" className="hdr-link only-wide" onClick={() => go("/ats")}>
              {loc.nav.ats}
            </button>
          )}
          <span className="hdr-divider only-wide" />
          <LangToggle />
          <ThemeToggle />
          <DownloadMenu compact />
        </div>
      </div>
    </header>
  );
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { RESUME, type Common, type Contacts, type Lang, type Locale } from "../data/resume";
import publicPhoto from "../assets/photo.jpeg";

type Theme = "light" | "dark";

interface AppCtxValue {
  L: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  loc: Locale;
  common: Common;
  contacts: Contacts | null;
  contactsLocked: boolean;
  photoSrc: string | null;
}

/** Build an API URL honoring Vite `base` (root in dev, subpath in prod). */
function apiUrl(path: string): string {
  return import.meta.env.BASE_URL.replace(/\/?$/, "/") + path;
}

const AppCtx = createContext<AppCtxValue | null>(null);

export function useApp(): AppCtxValue {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used within <AppProvider>");
  return ctx;
}

/** Language lives in the URL: /ru/… or /en/… (default ru). */
function langFromPath(pathname: string): Lang {
  return pathname.split("/").filter(Boolean)[0] === "en" ? "en" : "ru";
}

function initialTheme(): Theme {
  try {
    const s = localStorage.getItem("rc-theme");
    if (s === "light" || s === "dark") return s;
  } catch {
    /* ignore */
  }
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/** Read the contacts access token from the URL (?k=TOKEN, or inside the hash). */
function readContactToken(): string | null {
  try {
    const fromSearch = new URLSearchParams(window.location.search).get("k");
    if (fromSearch) return fromSearch;
    const h = window.location.hash || "";
    const qIdx = h.indexOf("?");
    if (qIdx >= 0) {
      const t = new URLSearchParams(h.slice(qIdx + 1)).get("k");
      if (t) return t;
    }
    const m = h.match(/[#&]k=([^&/]+)/);
    if (m) return decodeURIComponent(m[1]);
  } catch {
    /* ignore */
  }
  return null;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const L = langFromPath(pathname);

  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const [contacts, setContacts] = useState<Contacts | null>(null);
  const [contactsResolved, setContactsResolved] = useState(false);
  const [token] = useState(readContactToken);
  // "Locked" = contacts are unavailable for good: either no token at all, or the
  // fetch finished without returning contacts (e.g. a wrong token → 403). While a
  // valid fetch is still in flight we are NOT locked yet (footer shows "…").
  const contactsLocked = !contacts && (!token || contactsResolved);
  // Portrait: with a valid token the backend serves the private full portrait
  // (same gate as contacts); without a token we show the bundled public photo.
  const photoSrc = token ? apiUrl("api/photo") + "?k=" + encodeURIComponent(token) : publicPhoto;

  // Private contacts come from the backend AND only when the URL carries the
  // right token (?k=...). No token → contacts stay hidden for everyone.
  useEffect(() => {
    if (!token) return;
    let alive = true;
    fetch(apiUrl("api/contacts") + "?k=" + encodeURIComponent(token))
      .then((r) => (r.ok ? r.json() : null))
      .then((c: Contacts | null) => {
        if (alive && c && c.email) setContacts(c);
      })
      .catch(() => {
        /* offline / no backend — contacts stay hidden */
      })
      .finally(() => {
        if (alive) setContactsResolved(true);
      });
    return () => {
      alive = false;
    };
  }, [token]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("rc-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  // Reflect the URL language on <html lang>, and remember it so a visitor who
  // opens the site without a /ru or /en prefix lands on their last choice.
  useEffect(() => {
    document.documentElement.setAttribute("lang", L);
    try {
      localStorage.setItem("rc-lang", L);
    } catch {
      /* ignore */
    }
  }, [L]);

  const setTheme = useCallback((v: Theme) => setThemeState(v), []);

  // Switch language by swapping the /ru or /en segment, keeping the rest of the
  // path and the ?k= token.
  const setLang = useCallback(
    (l: Lang) => {
      const parts = pathname.split("/").filter(Boolean);
      if (parts[0] === "ru" || parts[0] === "en") parts[0] = l;
      else parts.unshift(l);
      navigate({ pathname: "/" + parts.join("/"), search });
    },
    [pathname, search, navigate]
  );

  const value = useMemo<AppCtxValue>(
    () => ({
      L,
      setLang,
      theme,
      setTheme,
      loc: RESUME[L],
      common: RESUME.common,
      contacts,
      contactsLocked,
      photoSrc,
    }),
    [L, theme, contacts, contactsLocked, photoSrc, setLang, setTheme]
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

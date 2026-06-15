import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { HomePage } from "./pages/HomePage";
import { ProcessPage } from "./pages/ProcessPage";
import { AtsPage } from "./pages/AtsPage";

/** Scroll to top on route change. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

/** Default language for visitors who arrive without a /ru or /en prefix. */
function defaultLang(): "ru" | "en" {
  try {
    const s = localStorage.getItem("rc-lang");
    if (s === "ru" || s === "en") return s;
  } catch {
    /* ignore */
  }
  try {
    if (navigator.language && navigator.language.toLowerCase().startsWith("en")) return "en";
  } catch {
    /* ignore */
  }
  return "ru";
}

/** Redirect un-prefixed / unknown paths to a language-prefixed route, keeping a
 *  known sub-page (/process, /ats) and the ?k= token. */
function LangRedirect() {
  const { pathname, search } = useLocation();
  let sub = "";
  if (pathname.startsWith("/process")) sub = "/process";
  else if (pathname.startsWith("/ats")) sub = "/ats";
  return <Navigate to={`/${defaultLang()}${sub}${search}`} replace />;
}

export default function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/ru" element={<HomePage />} />
        <Route path="/en" element={<HomePage />} />
        <Route path="/ru/process" element={<ProcessPage />} />
        <Route path="/en/process" element={<ProcessPage />} />
        <Route path="/ru/ats" element={<AtsPage />} />
        <Route path="/en/ats" element={<AtsPage />} />
        <Route path="*" element={<LangRedirect />} />
      </Routes>
    </AppProvider>
  );
}

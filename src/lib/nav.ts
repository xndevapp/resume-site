import { useNavigate, useLocation } from "react-router-dom";

/**
 * Navigate within the current language, preserving the query string (the ?k=
 * access token). Targets are language-agnostic ("/", "/process", "/ats") and
 * get the active /ru or /en prefix applied here.
 */
export function useTokenNav() {
  const navigate = useNavigate();
  const { search, pathname } = useLocation();
  const lang = pathname.split("/").filter(Boolean)[0] === "en" ? "en" : "ru";
  return (to: string) => {
    const sub = to === "/" ? "" : to;
    navigate({ pathname: `/${lang}${sub}`, search });
  };
}

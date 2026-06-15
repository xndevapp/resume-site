import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./styles/tokens.css";
import "./styles/components.css";

// Clean URLs (e.g. /process?k=...), no hash. basename follows Vite `base`,
// so the same build works at root in dev and under /rinat.chalimov in prod.
const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

const rootEl = document.getElementById("root")!;
// Signal to the index.html boot-timeout that the app script actually ran.
rootEl.setAttribute("data-mounted", "1");

createRoot(rootEl).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter basename={basename} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);

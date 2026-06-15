import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Header } from "../components/chrome";
import { buildAtsDoc } from "../lib/ats";
import { copyText, downloadText } from "../lib/clipboard";
import { IconCheck, IconCopy, IconDownload } from "../components/icons";

/**
 * Machine-readable plain-text résumé (the AI / ATS version) — a normal page
 * (/ru/ats, /en/ats) using the same Header as the rest of the site. The copy
 * and download actions live in the top-right of the document block.
 */
export function AtsPage() {
  const { loc, contacts, L } = useApp();
  const [copied, setCopied] = useState(false);
  const doc = buildAtsDoc(loc, contacts);
  const base = L === "ru" ? "rinat-chalimov-cv" : "rinat-chalimov-cv-en";

  const onCopy = () => {
    void copyText(doc);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="page">
      <Header />
      <main>
        <section className="section shell ats-section">
          <div className="ats-block">
            <div className="ats-block-bar">
              <span className="ats-sub">{loc.ats.sub}</span>
              <div className="ats-block-actions">
                <button type="button" className="icon-btn" onClick={onCopy} aria-label={loc.ats.copyAll}>
                  {copied ? <IconCheck size={18} /> : <IconCopy size={18} />}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost ats-dl"
                  onClick={() => downloadText(`${base}.md`, doc, "text/markdown")}
                >
                  <IconDownload size={15} /> .md
                </button>
                <button
                  type="button"
                  className="btn btn-ghost ats-dl"
                  onClick={() => downloadText(`${base}.txt`, doc)}
                >
                  <IconDownload size={15} /> .txt
                </button>
              </div>
            </div>
            <pre className="ats-doc">{doc}</pre>
          </div>
        </section>
      </main>
    </div>
  );
}

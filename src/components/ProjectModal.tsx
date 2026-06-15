import { useEffect } from "react";
import { useApp } from "../context/AppContext";
import { projectDetails, type Project } from "../data/resume";
import { IconClose } from "./icons";
import { ProjectLink } from "./ProjectLink";

/** Detailed technical write-up for a project, shown when its card is clicked. */
export function ProjectModal({
  project,
  index,
  onClose,
}: {
  project: Project;
  index: number;
  onClose: () => void;
}) {
  const { loc, L } = useApp();
  const d = projectDetails(index, L);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="modal-scrim" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.t}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="icon-btn modal-close" onClick={onClose} aria-label={loc.modal.close}>
          <IconClose size={18} />
        </button>
        <div className="modal-body">
          <h2 className="modal-title">{project.t}</h2>
          <div className="modal-role">{project.role}</div>
          <p className="modal-summary">{d ? d.summary : project.d}</p>

          {d && d.metrics.length > 0 && (
            <div className="modal-metrics">
              {d.metrics.map((m, i) => (
                <span key={i} className="modal-metric">
                  {m}
                </span>
              ))}
            </div>
          )}

          {d && (
            <div className="modal-section">
              <div className="modal-h">{loc.modal.architecture}</div>
              <p className="modal-arch">{d.architecture}</p>
            </div>
          )}

          <div className="modal-section">
            <div className="modal-h">{d ? loc.modal.highlights : loc.projects.keyLabel}</div>
            <ul className="modal-list">
              {(d ? d.highlights : project.key).map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <div className="proj-tags">
              {project.tags.map((t, i) => (
                <span key={i} className="proj-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {(project.links.github || project.links.live) && (
            <div className="proj-links modal-links">
              {project.links.github && <ProjectLink url={project.links.github} />}
              {project.links.live && <ProjectLink url={project.links.live} />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

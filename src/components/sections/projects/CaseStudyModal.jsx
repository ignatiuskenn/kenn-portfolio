// Accessible dialog displaying full problem, architecture, and links for a selected project
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ExternalLink, FolderGit2, Video, X } from 'lucide-react';
import { useModalA11y } from '../../../hooks/useModalA11y';

export default function CaseStudyModal({ project, onClose, returnFocusRef }) {
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);

  // Lock page scroll, close on Escape, and restore focus to the button that opened the dialog
  useModalA11y({
    isOpen: Boolean(project),
    onClose,
    initialFocusRef: closeBtnRef,
    returnFocusRef,
  });

  // Subtle entrance pop when a project modal opens
  useEffect(() => {
    if (!project || !panelRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      panelRef.current,
      { y: 18, opacity: 0, scale: 0.98 },
      { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'power3.out', clearProps: 'transform' }
    );
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="chrome-edge-top modal-card"
      >
        {/* Header with index metadata and Close button */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <p className="m-0 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              LOT {project.index} · {project.categoryLabel} · {project.period}
            </p>
            <h3
              id="case-study-title"
              className="mt-1.5 font-[var(--font-display)] text-[clamp(1.3rem,2.5vw,1.7rem)] leading-snug font-bold tracking-tight text-[var(--ink)]"
            >
              {project.title}
            </h3>
            <p className="mt-1.5 font-mono text-xs text-[var(--ink-muted)]">
              Role: {project.role} · Status: {project.status}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close case study dialog"
            onClick={onClose}
            className="modal-close-btn"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Summary and Problem vs Architecture breakdown */}
        <p className="mt-5 text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
          {project.summary}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xs border border-[var(--border)] bg-[var(--surface)] p-4">
            <h4 className="m-0 mb-2 font-mono text-xs uppercase tracking-wider text-[var(--ink)]">
              THE PROBLEM
            </h4>
            <p className="m-0 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {project.challenge}
            </p>
          </div>
          <div className="rounded-xs border border-[var(--border)] bg-[var(--surface)] p-4">
            <h4 className="m-0 mb-2 font-mono text-xs uppercase tracking-wider text-[var(--ink)]">
              THE ARCHITECTURE
            </h4>
            <p className="m-0 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Bullet implementation highlights */}
        <div className="mt-5">
          <h4 className="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
            KEY IMPLEMENTATION NOTES
          </h4>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm text-[var(--ink-muted)]">
            {project.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>

        {/* External links and close action */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-4">
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-chrome">
              <FolderGit2 size={15} aria-hidden="true" />
              <span>View Source on GitHub</span>
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <ExternalLink size={15} aria-hidden="true" />
              <span>{project.liveLabel || 'Open Live Site'}</span>
            </a>
          )}
          {project.videoUrl && (
            <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Video size={15} aria-hidden="true" />
              <span>Watch Hardware Demo</span>
            </a>
          )}
          <button type="button" onClick={onClose} className="btn-ghost">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

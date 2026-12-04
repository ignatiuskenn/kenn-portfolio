// Selected Works section with category filtering, flagship project cards, index rows, modal, and GitHub feed
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import { PROJECTS } from '../../../data/portfolio';
import CaseStudyModal from './CaseStudyModal';
import GithubRepos from './GithubRepos';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'iot', label: 'IoT' },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const listRef = useRef(null);
  const lastTriggerRef = useRef(null);

  // Filter projects by active category and split flagship vs compact index items
  const filteredProjects = useMemo(
    () => (activeCategory === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory)),
    [activeCategory]
  );
  const featuredList = useMemo(() => filteredProjects.filter((p) => p.featured), [filteredProjects]);
  const indexList = useMemo(() => filteredProjects.filter((p) => !p.featured), [filteredProjects]);

  // Animate filtered items smoothly whenever category changes
  useEffect(() => {
    if (!listRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-anim-item', {
        y: 16,
        opacity: 0,
        duration: 0.36,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, listRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const openCaseStudy = (project, event) => {
    lastTriggerRef.current = event.currentTarget;
    setSelectedProject(project);
  };

  const closeCaseStudy = useCallback(() => setSelectedProject(null), []);

  const countFor = (catId) =>
    catId === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === catId).length;

  return (
    <section id="projects" className="section-shell">
      <div className="section-container">
        <div className="reveal-block section-kicker">
          <span className="font-mono text-xs font-medium tracking-widest whitespace-nowrap text-[var(--ink-muted)]">
            + 02 // ARCHIVE DROPS
          </span>
        </div>

        {/* Section heading and category filter bar */}
        <div className="reveal-block mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="section-title">
              <span className="font-[var(--font-display)] font-extrabold uppercase">
                Selected Works &amp;
              </span>{' '}
              <span className="font-serif text-[1.16em] font-normal italic tracking-[-0.01em]">
                case studies
              </span>
            </h2>
            <p className="section-lead">
              Six web, mobile, and hardware builds shipped across university capstones, local client
              workflows, and personal engineering releases. Select any entry to inspect its
              architecture notes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-11 rounded-xs border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-150 ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--on-accent)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                  }`}
                >
                  {cat.label} ({countFor(cat.id)})
                </button>
              );
            })}
          </div>
        </div>

        <div ref={listRef}>
          {/* Asymmetric 2-column flagship showcase */}
          {featuredList.length > 0 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              {featuredList.map((project) => (
                <article
                  key={project.id}
                  className="chrome-edge-top project-anim-item flex min-w-0 flex-col justify-between overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                >
                  <div className="halftone-band flex flex-col gap-4 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-6 py-5">
                    <div className="flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                      <span>
                        LOT {project.index} · {project.categoryLabel} · {project.period}
                      </span>
                      <span className="rounded-xs border border-[var(--border-strong)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[0.7rem] text-[var(--ink)]">
                        {project.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2" aria-label="System flow">
                      {project.architectureNotes.map((node, i) => (
                        <span key={node} className="inline-flex items-center gap-2">
                          <span className="rounded-xs border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink)]">
                            {node}
                          </span>
                          {i < project.architectureNotes.length - 1 && (
                            <span className="font-mono text-xs text-[var(--ink-muted)]" aria-hidden="true">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="m-0 font-[var(--font-display)] text-[clamp(1.2rem,1.8vw,1.42rem)] leading-snug font-bold tracking-tight text-[var(--ink)]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>

                    <ul className="mt-4 flex list-none flex-col gap-2 p-0 text-sm text-[var(--ink-muted)]">
                      {project.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-4">
                      <button type="button" onClick={(e) => openCaseStudy(project, e)} className="btn-chrome">
                        Inspect Case Study
                      </button>
                      {project.repo && (
                        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-outline">
                          <FolderGit2 size={15} aria-hidden="true" />
                          <span>Repository</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Compact archival index rows for remaining projects */}
          {indexList.length > 0 && (
            <div className="mt-8 border-t border-[var(--border)]">
              {indexList.map((project) => (
                <article
                  key={project.id}
                  className="project-anim-item grid grid-cols-1 gap-4 border-b border-[var(--border)] py-6 transition-colors duration-150 md:grid-cols-[130px_minmax(0,1fr)_auto] md:items-start md:gap-7 md:px-3 md:hover:bg-[var(--surface)]"
                >
                  <div className="flex items-baseline gap-3 font-mono text-xs uppercase text-[var(--ink-muted)]">
                    <span>LOT {project.index}</span>
                    <span>{project.period}</span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="m-0 font-[var(--font-display)] text-lg leading-snug font-bold tracking-tight text-[var(--ink)]">
                        {project.title}
                      </h3>
                      <span className="rounded-xs border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[0.7rem] uppercase text-[var(--ink-secondary)]">
                        {project.status}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 self-start">
                    <button type="button" onClick={(e) => openCaseStudy(project, e)} className="btn-outline">
                      Details
                    </button>
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View GitHub repository for ${project.title}`}
                        className="btn-ghost"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                        <span>{project.liveLabel || 'Live Demo'}</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic GitHub API repository strip */}
        <GithubRepos />
      </div>

      {/* Detailed case-study modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={closeCaseStudy}
        returnFocusRef={lastTriggerRef}
      />
    </section>
  );
}

// Tech stack section featuring a pausable marquee ticker, capability accordion, and full stack matrix
import { useState } from 'react';
import { Pause, Play, Plus } from 'lucide-react';
import { CAPABILITIES, MARQUEE_TECH, STACK_GROUPS } from '../../../data/portfolio';

export default function StackAndCapabilities({ motionPaused }) {
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [openIndex, setOpenIndex] = useState('01');

  const isMarqueePaused = motionPaused || marqueePaused;

  const toggleCapability = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="stack" className="section-shell">
      <div className="section-container">
        <div className="reveal-block section-kicker">
          <span className="font-mono text-xs font-medium tracking-widest whitespace-nowrap text-[var(--ink-muted)]">
            + 03 // TECH SPECS
          </span>
        </div>

        <div className="reveal-block">
          <h2 className="section-title">
            <span className="font-[var(--font-display)] font-extrabold uppercase">Tools &amp;</span>{' '}
            <span className="font-serif text-[1.16em] font-normal italic tracking-[-0.01em]">
              capabilities
            </span>{' '}
            <span className="font-[var(--font-display)] font-extrabold uppercase">I ship with</span>
          </h2>
          <p className="section-lead">
            From relational databases and Laravel APIs to React interfaces, Three.js scenes, and
            ESP32 firmware. Expand any discipline below to inspect concrete deliverables.
          </p>
        </div>

        {/* Continuous horizontal marquee with accessible pause/resume control */}
        <div className="reveal-block mt-8 border-y border-[var(--border)] py-5">
          <div className="mb-3.5 flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              CORE ECOSYSTEM // SPEC SHEET
            </span>
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-pressed={isMarqueePaused}
              className="btn-ghost min-h-10 px-3.5 py-1.5"
            >
              {isMarqueePaused ? (
                <>
                  <Play size={13} aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause size={13} aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          <div className="w-full overflow-hidden">
            <div
              className="animate-marquee flex w-max items-center gap-2.5"
              data-paused={isMarqueePaused ? 'true' : 'false'}
            >
              {MARQUEE_TECH.map((item) => (
                <span
                  key={`a-${item}`}
                  className="rounded-xs border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs uppercase tracking-wider whitespace-nowrap text-[var(--ink)]"
                >
                  {item}
                </span>
              ))}
              {MARQUEE_TECH.map((item) => (
                <span
                  key={`b-${item}`}
                  data-duplicate="true"
                  aria-hidden="true"
                  className="rounded-xs border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs uppercase tracking-wider whitespace-nowrap text-[var(--ink)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Expandable capabilities accordion with chrome-invert hover rows */}
        <div className="reveal-block mt-10 border-t border-[var(--border)]">
          {CAPABILITIES.map((cap) => {
            const isOpen = openIndex === cap.index;
            const panelId = `capability-panel-${cap.index}`;
            return (
              <div key={cap.index} className="border-b border-[var(--border)]">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleCapability(cap.index)}
                    className="group grid w-full grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-4 border-none bg-transparent px-2 py-5 text-left text-[var(--ink)] transition-all duration-200 hover:bg-[var(--accent)] hover:px-4 hover:text-[var(--on-accent)]"
                  >
                    <span className="font-mono text-xs text-[var(--ink-muted)] group-hover:text-[var(--on-accent)]">
                      {cap.index}
                    </span>
                    <span>
                      <span className="block font-[var(--font-display)] text-[clamp(1.15rem,2.3vw,1.6rem)] font-bold uppercase tracking-tight text-current">
                        {cap.title}
                      </span>
                      <span className="mt-1 block font-mono text-xs text-[var(--ink-muted)] group-hover:text-[var(--on-accent)]/80">
                        {cap.stackSummary}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xs border transition-all duration-200 ${
                        isOpen
                          ? 'rotate-45 border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)] group-hover:border-[var(--on-accent)] group-hover:bg-[var(--on-accent)] group-hover:text-[var(--accent)]'
                          : 'border-[var(--border-strong)] text-current group-hover:border-[var(--on-accent)]'
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    className="grid grid-cols-1 gap-5 bg-[var(--bg-subtle)] px-4 py-6 sm:pl-16 md:grid-cols-[1.15fr_0.85fr] md:gap-8"
                  >
                    <div>
                      <p className="m-0 text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
                        {cap.description}
                      </p>
                      <p className="mt-3.5 font-mono text-xs uppercase tracking-wider text-[var(--ink)]">
                        Applied in: {cap.relatedProject}
                      </p>
                    </div>

                    <div className="rounded-xs border border-[var(--border)] bg-[var(--surface)] p-4">
                      <p className="m-0 mb-2 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                        CONCRETE DELIVERABLES
                      </p>
                      <ul className="m-0 flex flex-col gap-1.5 pl-4 text-sm text-[var(--ink-secondary)]">
                        {cap.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Categorized full technology matrix */}
        <div className="reveal-block mt-11 flex flex-col gap-3.5" aria-label="Full technology stack">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 gap-3 rounded-xs border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-[210px_minmax(0,1fr)] md:items-start md:gap-5"
            >
              <h3 className="m-0 pt-1 font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className={`tag-chip ${
                      group.exploring ? 'border-dashed border-[var(--border-strong)] bg-transparent' : ''
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="halftone-band mt-12 h-6 w-full border-y border-[var(--border)]" aria-hidden="true" />
      </div>
    </section>
  );
}

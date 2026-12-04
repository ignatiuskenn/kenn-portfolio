// Background section presenting bio, project experience, SLSU education, and Coursera certificates
import { useCallback, useRef, useState } from 'react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES, PROFILE } from '../../../data/portfolio';
import CertModal from './CertModal';

export default function BackgroundSection() {
  const [activeCert, setActiveCert] = useState(null);
  const triggerRef = useRef(null);

  const closeCert = useCallback(() => setActiveCert(null), []);

  return (
    <section id="background" className="section-shell">
      <div className="section-container">
        <div className="reveal-block section-kicker">
          <span className="font-mono text-xs font-medium tracking-widest whitespace-nowrap text-[var(--ink-muted)]">
            + 04 // PROFILE &amp; CREDENTIALS
          </span>
        </div>

        <div className="reveal-block mb-9">
          <h2 className="section-title">
            <span className="font-[var(--font-display)] font-extrabold uppercase">
              Experience, education &amp;
            </span>{' '}
            <span className="font-serif text-[1.16em] font-normal italic tracking-[-0.01em]">
              verified certificates
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          {/* Left column: personal bio, project experience cards, and SLSU education */}
          <div className="reveal-block min-w-0">
            <div className="mb-7 flex flex-col gap-3.5 text-[0.95rem] leading-[1.7] text-[var(--ink-secondary)]">
              {PROFILE.aboutParagraphs.map((para) => (
                <p key={para} className="m-0">
                  {para}
                </p>
              ))}
            </div>

            <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-[var(--ink-muted)]">
              PROJECT EXPERIENCE
            </h3>
            <div className="flex flex-col gap-4">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.org}
                  className="chrome-edge-top rounded-xs border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="m-0 font-[var(--font-display)] text-base font-bold tracking-tight text-[var(--ink)]">
                      {exp.role}
                    </h4>
                    <span className="font-mono text-xs text-[var(--ink)]">{exp.year}</span>
                  </div>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    {exp.org} · {exp.type}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {exp.summary}
                  </p>
                </article>
              ))}
            </div>

            <h3 className="mt-8 mb-4 font-mono text-xs font-medium uppercase tracking-widest text-[var(--ink-muted)]">
              EDUCATION
            </h3>
            <article className="chrome-edge-top flex flex-col gap-4 rounded-xs border border-[var(--border)] bg-[var(--surface)] p-5">
              <div>
                <h4 className="m-0 font-[var(--font-display)] text-lg font-bold tracking-tight text-[var(--ink)]">
                  {EDUCATION.degree}
                </h4>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
                  {EDUCATION.major}
                </p>
                <p className="mt-2.5 text-sm text-[var(--ink)]">{EDUCATION.school}</p>
                <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">{EDUCATION.address}</p>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-3">
                <div>
                  <p className="m-0 font-mono text-[0.7rem] uppercase tracking-wider text-[var(--ink-muted)]">
                    GRADUATION
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {EDUCATION.graduation}
                  </p>
                </div>
                <div>
                  <p className="m-0 font-mono text-[0.7rem] uppercase tracking-wider text-[var(--ink-muted)]">
                    STANDING
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {EDUCATION.standing}
                  </p>
                  <p className="mt-0.5 font-mono text-[0.7rem] text-[var(--ink-muted)]">
                    {EDUCATION.terms}
                  </p>
                </div>
                <div>
                  <p className="m-0 font-mono text-[0.7rem] uppercase tracking-wider text-[var(--ink-muted)]">
                    ORGANIZATION
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {EDUCATION.organization}
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* Right column: clickable grid of 6 real Coursera certificates */}
          <div className="reveal-block min-w-0">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="m-0 font-mono text-xs font-medium uppercase tracking-widest text-[var(--ink-muted)]">
                COURSERA CERTIFICATIONS (06)
              </h3>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                Select any card to inspect
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert, i) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setActiveCert(cert);
                  }}
                  className="group flex min-h-[144px] flex-col justify-between gap-4 rounded-xs border border-[var(--border)] bg-[var(--surface)] p-4.5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[0.7rem] uppercase tracking-wider text-[var(--ink-muted)]">
                      <span>CERT 0{i + 1}</span>
                      <span>{cert.date}</span>
                    </div>
                    <h4 className="mt-2 text-[0.93rem] leading-snug font-semibold text-[var(--ink)]">
                      {cert.title}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3 font-mono text-xs text-[var(--ink-muted)]">
                    <span>{cert.issuer}</span>
                    <span className="uppercase tracking-wider text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 group-hover:decoration-[var(--ink)]">
                      View
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CertModal cert={activeCert} onClose={closeCert} returnFocusRef={triggerRef} />
    </section>
  );
}

// Hero section combining the halftone + Three.js chrome backdrop, intro copy, PortraitCard, and metrics
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE } from '../../../data/portfolio';
import HalftoneCanvas from './HalftoneCanvas';
import PortraitCard from './PortraitCard';

// Lazy-load the Three.js WebGL chunk so hero typography and portrait paint immediately
const ChromeRibbon = lazy(() => import('./ChromeRibbon'));

export default function Hero({ theme, motionPaused }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const roleRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Staggered entrance animation on first render
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.portrait-stage', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Cycle the displayed role subtitle every 3.2s unless ambient motion is paused
  useEffect(() => {
    if (motionPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [motionPaused]);

  // Animate each role word swap
  useEffect(() => {
    if (!roleRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      roleRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out', clearProps: 'transform' }
    );
  }, [roleIndex]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-x-clip pt-[clamp(6.25rem,11vw,8.25rem)] pb-[clamp(2.5rem,5vw,4rem)] lg:flex lg:min-h-[min(94dvh,880px)] lg:items-center"
    >
      {/* Dual-layer ambient background: Y2K halftone canvas + Three.js liquid chrome ribbon */}
      <div
        ref={stageRef}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <HalftoneCanvas theme={theme} motionPaused={motionPaused} containerRef={stageRef} />
        <Suspense fallback={null}>
          <ChromeRibbon theme={theme} motionPaused={motionPaused} containerRef={stageRef} />
        </Suspense>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 92% 80% at 60% 45%, transparent 20%, var(--bg) 94%)',
          }}
        />
      </div>

      {/* Foreground split content: editorial intro left + interactive portrait right */}
      <div className="section-container relative z-[2]">
        <div className="grid grid-cols-1 items-center gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="hero-stagger mb-3.5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              <span className="h-2 w-2 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </p>

            <h1 className="hero-stagger m-0 text-[clamp(2.65rem,6.6vw,4.9rem)] leading-[0.94] tracking-[-0.03em] text-[var(--ink)]">
              <span className="font-[var(--font-display)] font-extrabold uppercase">Kenn</span>{' '}
              <span className="inline-block font-serif text-[1.12em] font-normal italic tracking-[-0.01em]">
                Apolinario
              </span>
            </h1>

            <p className="hero-stagger mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[clamp(1.1rem,2.1vw,1.45rem)] leading-snug text-[var(--ink-secondary)]">
              <span>A</span>
              <span
                ref={roleRef}
                className="inline-block min-h-[1.3em] border-b border-[var(--border-strong)] font-serif text-[1.24em] italic text-[var(--ink)]"
              >
                {PROFILE.roles[roleIndex]}
              </span>
              <span>based in {PROFILE.location}.</span>
            </p>

            <p className="hero-stagger mt-5 max-w-[54ch] text-[clamp(0.96rem,1.25vw,1.04rem)] leading-[1.7] text-[var(--ink-secondary)]">
              {PROFILE.bio}
            </p>

            <div className="hero-stagger mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="btn-chrome">
                Inspect Archive
              </a>
              <a href="#contact" className="btn-outline">
                Contact Me
              </a>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <FileText size={15} aria-hidden="true" />
                <span>Resume.pdf</span>
              </a>
            </div>

            <div className="hero-stagger mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Social profiles">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center border-b border-transparent font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)] no-underline transition-colors duration-150 hover:border-[var(--ink)] hover:text-[var(--ink)]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={13} className="ml-1" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <PortraitCard />
        </div>

        {/* Verified academic and build highlights strip */}
        <div
          aria-label="Verified highlights"
          className="hero-stagger mt-[clamp(2.25rem,5vw,3.5rem)] grid grid-cols-2 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--surface)] md:grid-cols-4"
        >
          {PROFILE.verifiedMetrics.map((metric, idx) => (
            <a
              key={metric.label}
              href={metric.href}
              className={`block border-[var(--border)] px-4 py-4 text-inherit no-underline transition-colors duration-150 hover:bg-[var(--surface-raised)] ${
                idx < 2 ? 'border-b md:border-b-0' : ''
              } ${idx % 2 === 0 ? 'border-r' : 'md:border-r'} ${idx === 3 ? 'md:border-r-0' : ''}`}
            >
              <p className="m-0 font-[var(--font-display)] text-[clamp(1.65rem,3vw,2.2rem)] leading-none font-extrabold tracking-tight text-[var(--ink)]">
                {metric.value}
              </p>
              <p className="mt-1.5 font-mono text-[0.72rem] uppercase tracking-wider text-[var(--ink-muted)]">
                {metric.label}
              </p>
            </a>
          ))}
        </div>

        {/* Halftone transition divider */}
        <div className="halftone-band mt-10 h-6 w-full border-y border-[var(--border)]" aria-hidden="true" />
      </div>
    </section>
  );
}

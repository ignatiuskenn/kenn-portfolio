// Skippable GSAP intro curtain that counts from 000 to 100 before revealing the page
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const WORDS = ['Design', 'Craft', 'Ship'];

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null);
  const barRef = useRef(null);
  const wordRef = useRef(null);
  const finishedRef = useRef(false);
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  // Slide curtain upward and notify App once finished (or skipped)
  const finishNow = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    if (!rootRef.current) {
      onComplete();
      return;
    }

    gsap.to(rootRef.current, {
      yPercent: -100,
      duration: 0.45,
      ease: 'power3.inOut',
      onComplete,
    });
  };

  // Drive the 0 -> 100 counter and bottom progress bar together
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finishNow });

      tl.to(
        counter,
        {
          value: 100,
          duration: 1.35,
          ease: 'power2.inOut',
          onUpdate: () => {
            const next = Math.round(counter.value);
            setCount(next);
            setWordIndex(next < 38 ? 0 : next < 76 ? 1 : 2);
          },
        },
        0
      );

      tl.to(barRef.current, { scaleX: 1, duration: 1.35, ease: 'power2.inOut' }, 0);
    }, rootRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Animate each center word swap
  useEffect(() => {
    if (!wordRef.current) return;
    gsap.fromTo(
      wordRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.28, ease: 'power3.out' }
    );
  }, [wordIndex]);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[900] flex flex-col justify-between bg-[var(--bg)] p-[clamp(1.25rem,3vw,2.5rem)] text-[var(--ink)]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <span className="font-mono text-xs tracking-wider text-[var(--ink-muted)]">
          ARCHIVE // 2026 · KENN APOLINARIO
        </span>
        <button type="button" className="btn-outline" onClick={finishNow}>
          Skip
        </button>
      </div>

      <div className="flex flex-col items-center justify-center text-center">
        <span className="mb-3 font-mono text-xs tracking-widest text-[var(--ink-muted)]">
          + COLLECTION EDITION +
        </span>
        <p
          ref={wordRef}
          className="m-0 font-serif text-[clamp(3.25rem,9vw,6.25rem)] leading-none font-normal italic text-[var(--ink)]"
        >
          {WORDS[wordIndex]}
        </p>
      </div>

      <div>
        <div className="flex items-end justify-between gap-4">
          <span className="font-mono text-xs tracking-wider text-[var(--ink-muted)]">
            LOADING ARCHIVE STAGE
          </span>
          <span
            aria-hidden="true"
            className="font-[var(--font-display)] text-[clamp(2.4rem,6.5vw,4.5rem)] leading-none font-extrabold tracking-tight tabular-nums"
          >
            {String(count).padStart(3, '0')}
          </span>
        </div>
        <div className="mt-4 h-0.5 w-full overflow-hidden bg-[var(--border)]" aria-hidden="true">
          <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-[var(--accent)]" />
        </div>
      </div>
    </div>
  );
}

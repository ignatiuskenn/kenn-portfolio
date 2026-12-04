// Interactive 3D-tilting portrait card with live cursor chrome glint and toggleable lookbook frame
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../../../data/portfolio';

export default function PortraitCard() {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const [hudOverlay, setHudOverlay] = useState(true);

  // Smooth 3D card tilt via gsap.quickTo and zero-rerender DOM glare highlight
  useEffect(() => {
    const card = cardRef.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rotXTo = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power3.out' });
    const rotYTo = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power3.out' });

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      rotYTo((nx - 0.5) * 14);
      rotXTo(-(ny - 0.5) * 14);
      if (glareRef.current) {
        glareRef.current.style.opacity = '0.34';
        glareRef.current.style.background = `radial-gradient(circle 220px at ${Math.round(
          nx * 100
        )}% ${Math.round(ny * 100)}%, rgba(255, 255, 255, 0.78) 0%, rgba(220, 220, 232, 0.2) 42%, transparent 72%)`;
      }
    };

    const onPointerLeave = () => {
      rotXTo(0);
      rotYTo(0);
      if (glareRef.current) glareRef.current.style.opacity = '0';
    };

    card.addEventListener('pointermove', onPointerMove);
    card.addEventListener('pointerleave', onPointerLeave);

    return () => {
      card.removeEventListener('pointermove', onPointerMove);
      card.removeEventListener('pointerleave', onPointerLeave);
      gsap.set(card, { clearProps: 'rotationX,rotationY' });
    };
  }, []);

  return (
    <div className="flex min-w-0 flex-col items-center lg:items-end">
      <div className="portrait-stage w-[min(100%,356px)] [perspective:1100px]">
        <button
          ref={cardRef}
          type="button"
          onClick={() => setHudOverlay((prev) => !prev)}
          aria-pressed={hudOverlay}
          aria-label={
            hudOverlay
              ? 'Lookbook frame overlay active. Activate to view clean full-color portrait.'
              : 'Clean full-color portrait active. Activate to show lookbook frame overlay.'
          }
          className="chrome-edge-top group relative w-full overflow-hidden rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] p-0 text-left shadow-[var(--shadow-stage)] transition-colors duration-300 [transform-style:preserve-3d] will-change-transform hover:border-[var(--ink)]"
        >
          {/* Card top archive tag */}
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 font-mono text-[0.7rem] uppercase tracking-wider text-[var(--ink-muted)]">
            <span>+ ID // @{PROFILE.handle}</span>
            <span>ARCHIVE 01 +</span>
          </div>

          {/* Full-color portrait image with chrome foil glint and optional viewfinder brackets */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-subtle)]">
            <img
              src={PROFILE.portrait}
              alt={`Portrait of ${PROFILE.fullName}`}
              width="356"
              height="445"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 contrast-[1.04] saturate-[1.06] group-hover:scale-[1.03]"
            />

            <div
              ref={glareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              style={{ mixBlendMode: 'overlay' }}
            />

            {hudOverlay && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between">
                  <span className="h-4 w-4 border-t-2 border-l-2 border-[#f5f5f7]/80" />
                  <span className="h-4 w-4 border-t-2 border-r-2 border-[#f5f5f7]/80" />
                </div>
                <div className="flex items-end justify-between pb-16">
                  <span className="h-4 w-4 border-b-2 border-l-2 border-[#f5f5f7]/60" />
                  <span className="h-4 w-4 border-b-2 border-r-2 border-[#f5f5f7]/60" />
                </div>
              </div>
            )}

            {/* Bottom identity scrim */}
            <div
              className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 pt-10 pb-3.5 text-[#f5f5f7]"
              style={{
                background:
                  'linear-gradient(to top, rgba(5, 5, 6, 0.9) 0%, rgba(5, 5, 6, 0.42) 55%, transparent 100%)',
              }}
            >
              <div>
                <p className="m-0 font-[var(--font-display)] text-sm font-bold uppercase tracking-tight text-[#f5f5f7]">
                  {PROFILE.fullName}
                </p>
                <p className="mt-0.5 font-mono text-[0.7rem] uppercase tracking-wider text-[#d4d4d8]">
                  SLSU Tomas Oppus · BSIT
                </p>
              </div>
              <span className="shrink-0 rounded-xs border border-[#f5f5f7]/45 bg-[#050506]/80 px-2 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-[#f5f5f7]">
                {hudOverlay ? 'FRAME ON' : 'CLEAN'}
              </span>
            </div>
          </div>
        </button>

        <p className="mt-3 text-center font-mono text-[0.7rem] uppercase tracking-wider text-[var(--ink-muted)]">
          Tilt for chrome foil glint · Tap card to {hudOverlay ? 'hide frame' : 'show lookbook frame'}
        </p>
      </div>
    </div>
  );
}

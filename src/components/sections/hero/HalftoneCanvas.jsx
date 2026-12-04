// 2D Canvas layer drawing the Y2K diagonal halftone dot wave and sparse monospace code tokens
import { useEffect, useRef } from 'react';

const CODE_TOKENS = ['ENVY//26', '01', 'SYS', '{}', '=>', 'JSX', 'SQL', 'API', 'PHP', 'ESP32', '::', '00'];

export default function HalftoneCanvas({ theme, motionPaused, containerRef }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const pausedRef = useRef(motionPaused);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pausedRef.current = motionPaused;
  }, [motionPaused]);

  // Set up resize, pointer tracking, offscreen observer, and throttled 20fps draw loop
  useEffect(() => {
    const stage = containerRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let lastTick = 0;
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Paint the diagonal halftone dot wave and floating code glyphs
    const drawFrame = (timeSec) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';
      const dotRgb = isDark ? '228, 228, 234' : '16, 16, 20';
      const glyphRgb = isDark ? '161, 161, 170' : '82, 82, 91';

      const step = width < 640 ? 15 : 13;
      const cols = Math.ceil(width / step);
      const rows = Math.ceil(height / step);

      for (let r = 0; r <= rows; r += 1) {
        const y = r * step;
        const ny = y / Math.max(1, height);

        for (let c = 0; c <= cols; c += 1) {
          const x = c * step;
          const nx = x / Math.max(1, width);

          // S-curve band behind the right/center hero stage
          const curveCenter = 0.62 + Math.sin(ny * Math.PI * 1.45 - 0.35 + timeSec * 0.25) * 0.16;
          const distFromBand = Math.abs(nx - curveCenter);
          let intensity = Math.max(0, 1 - distFromBand / 0.34);
          intensity = intensity * intensity;

          // Subtle cursor spotlight boost
          const pDist = Math.hypot(x - pointer.x, y - pointer.y);
          if (pDist < 170) {
            intensity = Math.min(1, intensity + (1 - pDist / 170) * 0.45);
          }

          if (intensity < 0.06) continue;

          const radius = 0.55 + intensity * 2.55;
          const alpha = (isDark ? 0.08 + intensity * 0.42 : 0.06 + intensity * 0.26).toFixed(3);
          ctx.fillStyle = `rgba(${dotRgb}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Sparse archival monospace code tokens
      ctx.font = '10px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      const gCol = width < 640 ? 110 : 128;
      const gRow = 74;
      for (let y = 36; y < height; y += gRow) {
        for (let x = 28; x < width; x += gCol) {
          const idx = (Math.floor(x / gCol) * 5 + Math.floor(y / gRow) * 3) % CODE_TOKENS.length;
          const d = Math.hypot(x - pointer.x, y - pointer.y);
          const boost = d < 180 ? (1 - d / 180) * 0.45 : 0;
          const alpha = (isDark ? 0.16 + boost : 0.14 + boost * 0.8).toFixed(3);
          ctx.fillStyle = `rgba(${glyphRgb}, ${alpha})`;
          ctx.fillText(CODE_TOKENS[idx], x, y);
        }
      }
    };

    const loop = (now) => {
      rafId = window.requestAnimationFrame(loop);
      if (!isVisible || pausedRef.current || prefersReduced) return;
      if (now - lastTick < 50) return;
      lastTick = now;
      drawFrame(now * 0.001);
    };

    const onPointerMove = (e) => {
      const rect = stage.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (pausedRef.current || prefersReduced) drawFrame(0);
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    resize();
    drawFrame(0);
    if (!prefersReduced) rafId = window.requestAnimationFrame(loop);

    const onResize = () => {
      resize();
      drawFrame(performance.now() * 0.001);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [containerRef]);

  // Repaint immediately when dark/light theme changes while paused
  useEffect(() => {
    window.dispatchEvent(new Event('resize'));
  }, [theme]);

  return <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />;
}

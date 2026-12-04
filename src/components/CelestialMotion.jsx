import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

/**
 * Lightweight, non-intrusive celestial particle canvas for dark cosmic sections.
 * Automatically renders static stars when prefers-reduced-motion is enabled.
 */
export function StarfieldCanvas({ density = 48, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = 0;
    let height = 0;

    const stars = Array.from({ length: density }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      radius: (idx % 5 === 0 ? 1.6 : 0.7 + Math.random() * 0.9),
      alpha: 0.25 + Math.random() * 0.55,
      twinkleSpeed: 0.004 + Math.random() * 0.008,
      driftX: (Math.random() - 0.5) * 0.00004,
      driftY: (Math.random() - 0.5) * 0.00003,
      phase: Math.random() * Math.PI * 2,
      gold: idx % 4 === 0,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        if (!prefersReduced) {
          star.x = (star.x + star.driftX + 1) % 1;
          star.y = (star.y + star.driftY + 1) % 1;
        }
        const twinkle = prefersReduced
          ? 1
          : 0.65 + 0.35 * Math.sin(time * star.twinkleSpeed + star.phase);
        const px = star.x * width;
        const py = star.y * height;
        ctx.beginPath();
        ctx.arc(px, py, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.gold
          ? `rgba(216, 183, 124, ${star.alpha * twinkle})`
          : `rgba(218, 210, 232, ${star.alpha * twinkle * 0.85})`;
        ctx.fill();
      }
      if (!prefersReduced) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame(0);

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

/**
 * Editorial divider inspired by vintage astronomical & botanical monographs.
 */
export function EditorialDivider({ theme = 'dark', label = '' }) {
  const isDark = theme === 'dark';
  return (
    <div className="flex items-center gap-4 my-6" aria-hidden="true">
      <div
        className={`h-px flex-1 ${
          isDark
            ? 'bg-gradient-to-r from-transparent via-[#D8B77C]/35 to-[#D8B77C]/15'
            : 'bg-gradient-to-r from-transparent via-[#7F6377]/35 to-[#7F6377]/15'
        }`}
      />
      <div className="flex items-center gap-2.5">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          className={isDark ? 'text-[#D8B77C]' : 'text-[#7F6377]'}
        >
          <path
            d="M12 2L13.9 10.1L22 12L13.9 13.9L12 22L10.1 13.9L2 12L10.1 10.1L12 2Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        {label ? (
          <span
            className={`text-[11px] uppercase tracking-[0.26em] font-medium ${
              isDark ? 'text-[#D8B77C]/80' : 'text-[#7F6377]'
            }`}
          >
            {label}
          </span>
        ) : null}
      </div>
      <div
        className={`h-px flex-1 ${
          isDark
            ? 'bg-gradient-to-l from-transparent via-[#D8B77C]/35 to-[#D8B77C]/15'
            : 'bg-gradient-to-l from-transparent via-[#7F6377]/35 to-[#7F6377]/15'
        }`}
      />
    </div>
  );
}

/**
 * Consistent editorial folio eyebrow header.
 */
export function SectionEyebrow({ index, label, theme = 'dark' }) {
  const isDark = theme === 'dark';
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className="inline-flex items-center gap-3 mb-4"
    >
      <span
        className={`text-xs font-technical tracking-[0.24em] uppercase font-semibold ${
          isDark ? 'text-[#D8B77C]' : 'text-[#11241F]'
        }`}
      >
        {index}
      </span>
      <span
        className={`h-px w-8 ${
          isDark ? 'bg-[#D8B77C]/50' : 'bg-[#7F6377]/45'
        }`}
      />
      <span
        className={`text-xs font-technical tracking-[0.22em] uppercase ${
          isDark ? 'text-[#B8A9C9]' : 'text-[#7F6377]'
        }`}
      >
        {label}
      </span>
    </motion.div>
  );
}

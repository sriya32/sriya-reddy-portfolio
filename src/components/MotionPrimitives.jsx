import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Expand, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  EDITORIAL_EASE,
  imageReveal,
  imageZoom,
  VIEWPORT_ONCE,
} from '../animations/variants';

const MOTES_PRESET = [
  { left: '8%', top: '76%', size: 4, dur: '9.5s', delay: '0s' },
  { left: '16%', top: '58%', size: 3, dur: '11s', delay: '1.4s' },
  { left: '25%', top: '82%', size: 5, dur: '10.2s', delay: '2.6s' },
  { left: '37%', top: '65%', size: 3, dur: '8.8s', delay: '0.7s' },
  { left: '49%', top: '78%', size: 4, dur: '12s', delay: '3.1s' },
  { left: '61%', top: '60%', size: 3.5, dur: '9.2s', delay: '1.9s' },
  { left: '72%', top: '84%', size: 4.5, dur: '10.8s', delay: '0.4s' },
  { left: '84%', top: '68%', size: 3, dur: '9.8s', delay: '2.2s' },
  { left: '91%', top: '79%', size: 4, dur: '11.5s', delay: '3.8s' },
  { left: '42%', top: '42%', size: 3, dur: '10.4s', delay: '4.1s' },
  { left: '67%', top: '44%', size: 3.5, dur: '9.6s', delay: '2.9s' },
  { left: '14%', top: '38%', size: 3, dur: '11.8s', delay: '1.1s' },
];

/**
 * Top hairline champagne-gold reading progress indicator.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
      className="fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-gradient-to-r from-[#D8B77C] via-[#EBD2A3] to-[#B8A9C9]"
    />
  );
}

/**
 * Visible, GPU-composited floating dust motes driven by CSS keyframes.
 */
export function FloatingDustMotes({ tone = 'gold', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {MOTES_PRESET.map((m, idx) => (
        <span
          key={idx}
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            '--mote-dur': m.dur,
            '--mote-delay': m.delay,
          }}
          className={`animate-mote-rise absolute rounded-full blur-[0.5px] ${
            tone === 'light'
              ? 'bg-[#C79A52]/55 shadow-[0_0_10px_rgba(199,154,82,0.45)]'
              : 'bg-[#EBD2A3]/65 shadow-[0_0_12px_rgba(235,210,163,0.5)]'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Subtle moving sunlight beam overlay using CSS keyframes.
 */
export function SunlightOverlay({ variant = 'dark', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className={`animate-sunlight-drift absolute -top-24 left-[12%] h-[520px] w-[720px] rounded-full blur-3xl ${
          variant === 'light'
            ? 'bg-[radial-gradient(ellipse_at_center,rgba(216,183,124,0.34),rgba(232,198,202,0.14)_50%,transparent_75%)]'
            : 'bg-[radial-gradient(ellipse_at_center,rgba(235,210,163,0.24),rgba(184,169,201,0.1)_48%,transparent_75%)]'
        }`}
      />
    </div>
  );
}

/**
 * Delicate swaying botanical sprig SVG accent.
 */
export function BotanicalSprig({ className = '', tone = 'dark' }) {
  const strokeColor = tone === 'light' ? '#18322B' : '#D8B77C';
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      aria-hidden="true"
      className={`animate-botanical-sway pointer-events-none select-none ${className}`}
    >
      <path
        d="M58 172 C56 125, 62 72, 74 14"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M60 132 C40 122, 26 108, 20 92 C36 96, 50 110, 60 132 Z"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.38"
      />
      <path
        d="M62 104 C82 94, 96 80, 102 64 C86 68, 72 82, 62 104 Z"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.38"
      />
      <path
        d="M65 76 C46 66, 35 54, 30 40 C44 44, 56 56, 65 76 Z"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.35"
      />
      <path
        d="M69 48 C84 40, 94 30, 99 18 C86 22, 76 32, 69 48 Z"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.32"
      />
    </svg>
  );
}

/**
 * Staggered editorial headline reveal word-by-word.
 */
export function StaggeredHeadline({ segments, className = '', delay = 0.12 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <h1 className={className}>
        {segments.map((seg, idx) => (
          <span key={idx} className={seg.className || ''}>
            {seg.text}{' '}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <h1 className={className}>
      {segments.map((seg, idx) => (
        <span
          key={idx}
          className="inline-block overflow-hidden align-bottom mr-[0.24em]"
        >
          <motion.span
            initial={{ y: '115%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.78,
              delay: delay + idx * 0.08,
              ease: EDITORIAL_EASE,
            }}
            className={`inline-block ${seg.className || ''}`}
          >
            {seg.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/**
 * Subtle count-up animation for achievement metrics landing strictly on exact target.
 */
export function CountUpMetric({ target, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();

  const match = String(target).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const numericTarget = match ? parseFloat(match[1]) : null;
  const suffix = match ? match[2] : '';
  const decimals =
    match && match[1].includes('.') ? match[1].split('.')[1].length : 0;

  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!isInView || prefersReduced || numericTarget === null) return;

    const startValue = numericTarget > 10 ? numericTarget * 0.45 : 0;
    const controls = animate(startValue, numericTarget, {
      duration: 0.9,
      ease: EDITORIAL_EASE,
      onUpdate(latest) {
        const formatted =
          decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString();
        setDisplay(`${formatted}${suffix}`);
      },
      onComplete() {
        setDisplay(target);
      },
    });

    return () => controls.stop();
  }, [isInView, prefersReduced, numericTarget, decimals, suffix, target]);

  const shownValue =
    prefersReduced || numericTarget === null ? target : display;

  return (
    <span ref={ref} className={className}>
      {shownValue}
    </span>
  );
}

/**
 * Scroll-linked vertical parallax wrapper for large editorial photographs.
 */
export function ParallaxFrame({ children, offset = 40, className = '' }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReduced ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Interactive editorial image plate using imageReveal (scale 1.08 -> 1 + clipPath),
 * hover imageZoom, subtle mouse-responsive tilt, contextual overlay, and Lightbox trigger.
 */
export function InteractiveImagePlate({
  src,
  alt,
  caption,
  tag,
  aspectClass = 'aspect-[4/3]',
  onOpenLightbox,
  className = '',
  dark = true,
  tilt = true,
}) {
  const prefersReduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    if (!tilt || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      variants={imageReveal}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !prefersReduced
          ? { rotateX, rotateY, transformPerspective: 900 }
          : undefined
      }
      className={`group relative overflow-hidden rounded-[20px] ${className}`}
    >
      <motion.div
        initial="rest"
        whileHover="hover"
        className={`relative overflow-hidden ${aspectClass}`}
      >
        <motion.img
          variants={imageZoom}
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover will-change-transform"
        />

        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-500 ${
            dark
              ? 'bg-gradient-to-t from-[#0B1221]/85 via-[#0B1221]/15 to-transparent opacity-70 group-hover:opacity-95'
              : 'bg-gradient-to-t from-[#11241F]/75 via-transparent to-transparent opacity-65 group-hover:opacity-90'
          }`}
        />

        {tag && (
          <span className="absolute top-3.5 left-3.5 rounded-full border border-[#D8B77C]/45 bg-[#0B1221]/80 backdrop-blur-sm px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EBD2A3]">
            {tag}
          </span>
        )}

        {onOpenLightbox && (
          <button
            type="button"
            onClick={() => onOpenLightbox({ src, alt, caption, tag })}
            aria-label={`Open ${caption || alt} in lightbox`}
            className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#0B1221]/80 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-[#F7F3EC] opacity-90 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 focus:opacity-100 transition-all duration-300 hover:border-[#D8B77C] hover:text-[#EBD2A3] cursor-pointer"
          >
            <Expand className="h-3 w-3" aria-hidden="true" />
            <span>Inspect</span>
          </button>
        )}

        {caption && (
          <div className="absolute inset-x-3.5 bottom-3.5 rounded-xl border border-[#D8B77C]/30 bg-[#0B1221]/80 backdrop-blur-md px-3.5 py-2.5 transition-all duration-300 group-hover:-translate-y-1">
            <p className="text-xs text-[#F7F3EC]/95 leading-snug">{caption}</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/**
 * Accessible editorial Lightbox modal for inspecting visual plates and artwork.
 */
export function ImageLightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={item.caption || item.alt}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#070C17]/92 backdrop-blur-md p-4 sm:p-8"
        >
          <motion.figure
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl border border-[#D8B77C]/40 bg-[#0E172A] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center justify-between border-b border-[#D8B77C]/20 px-5 py-3.5">
              <div>
                {item.tag && (
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8B77C] font-semibold">
                    {item.tag}
                  </p>
                )}
                <p className="font-editorial text-xl text-[#F7F3EC]">
                  {item.caption || item.alt}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="rounded-full border border-[#D8B77C]/35 p-2 text-[#F7F3EC] hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-[#070C17] p-3 sm:p-5 flex items-center justify-center">
              <img
                src={item.src}
                alt={item.alt}
                className="max-h-[72vh] w-auto rounded-2xl object-contain"
              />
            </div>

            {item.alt && (
              <figcaption className="px-6 py-3.5 text-xs text-[#DFD6EA]/85 border-t border-[#D8B77C]/15">
                {item.alt}
              </figcaption>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

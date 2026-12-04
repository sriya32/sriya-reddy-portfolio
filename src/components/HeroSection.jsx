import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import {
  ArrowDown,
  ArrowDownRight,
  Compass,
  FolderKanban,
  Mail,
  Sparkles,
} from 'lucide-react';
import { EDITORIAL_EASE, fadeIn, fadeUp } from '../animations/variants';
import { PROFILE } from '../data/portfolioData';
import {
  BotanicalSprig,
  FloatingDustMotes,
  StaggeredHeadline,
  SunlightOverlay,
} from './MotionPrimitives';

const HEADLINE_SEGMENTS = [
  { text: 'Exploring' },
  { text: 'Intelligence' },
  { text: 'Through' },
  { text: 'Images,', className: 'italic font-normal text-[#EBD2A3]' },
  { text: 'Patterns', className: 'italic font-normal text-[#DFD6EA]' },
  { text: '&' },
  { text: 'Possibilities.' },
];

export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const bgX = useSpring(rawX, { stiffness: 45, damping: 20 });
  const bgY = useSpring(rawY, { stiffness: 45, damping: 20 });

  const handlePointerMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * -22);
    rawY.set(ny * -14);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0B1221] pt-28 pb-24 sm:pt-32 sm:pb-28"
    >
      {/* Slow fade-in background photograph + continuous CSS Ken Burns ambient drift + pointer parallax */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={0}
        style={prefersReduced ? undefined : { x: bgX, y: bgY }}
        className="absolute -inset-6"
      >
        <img
          src="/images/hero-celestial.jpg"
          alt="Midnight celestial landscape with soft golden horizon glow and constellation geometry"
          className="animate-ken-burns h-full w-full object-cover object-center opacity-80"
        />
      </motion.div>

      {/* Layered readability veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1221]/92 via-[#0B1221]/72 to-[#0B1221]/28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1221]/50 via-transparent to-[#0B1221]"
      />

      {/* Moving golden sunlight overlay & visible floating dust motes */}
      <SunlightOverlay variant="dark" />
      <FloatingDustMotes tone="gold" />

      {/* Subtle floating astronomical ring + botanical sprig */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute right-[6%] top-[16%] h-[360px] w-[360px] rounded-full border border-[#D8B77C]/20 hidden lg:block"
      />
      <BotanicalSprig
        tone="dark"
        className="absolute right-8 bottom-12 h-44 w-28 opacity-45 hidden md:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-4xl">
          {/* Folio Tag + Identity */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.05}
            className="flex flex-wrap items-center gap-3 mb-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B77C]/40 bg-[#0B1221]/75 backdrop-blur-sm px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] text-[#EBD2A3]">
              <Sparkles className="h-3 w-3 text-[#D8B77C]" aria-hidden="true" />
              Research Portfolio
            </span>
            <span className="text-xs sm:text-sm tracking-[0.12em] uppercase text-[#DFD6EA]/90 font-medium">
              {PROFILE.identity}
            </span>
          </motion.div>

          {/* Candidate Name */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="font-editorial italic text-2xl sm:text-3xl text-[#D8B77C] tracking-wide mb-2"
          >
            {PROFILE.name}
          </motion.p>

          {/* Staggered Word-by-Word Editorial Headline */}
          <StaggeredHeadline
            segments={HEADLINE_SEGMENTS}
            delay={0.14}
            className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.06] tracking-[-0.015em] text-[#F7F3EC] mb-6"
          />

          {/* Supporting Description fades in AFTER headline */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.62}
            className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#EFE7D9]/90 mb-3"
          >
            {PROFILE.supportingIntro}
          </motion.p>

          {/* Formal Undergraduate Institution Line */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.68}
            className="text-sm sm:text-base font-medium tracking-wide text-[#EBD2A3]/95 mb-7"
          >
            {PROFILE.collegeIntro}
          </motion.p>

          {/* Clear Professional Positioning Strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.74}
            className="mb-9 rounded-2xl border border-[#D8B77C]/35 bg-[#101A2E]/82 backdrop-blur-md p-4 sm:px-6 sm:py-4 shadow-[0_14px_40px_rgba(0,0,0,0.35)]"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="flex items-start sm:items-center gap-3">
                <span className="mt-1 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-[#D8B77C] shadow-[0_0_12px_#D8B77C]" />
                <p className="text-sm sm:text-[15px] font-medium text-[#F7F3EC] tracking-wide">
                  {PROFILE.positioning}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => scrollTo('research-ropar')}
                  className="text-[11px] uppercase tracking-[0.14em] rounded-full border border-[#B8A9C9]/40 bg-[#B8A9C9]/10 px-3 py-1 text-[#DFD6EA] hover:bg-[#B8A9C9]/25 transition-colors cursor-pointer"
                >
                  IIT Ropar →
                </motion.button>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => scrollTo('research-icvgip')}
                  className="text-[11px] uppercase tracking-[0.14em] rounded-full border border-[#D8B77C]/45 bg-[#D8B77C]/15 px-3 py-1 text-[#EBD2A3] hover:bg-[#D8B77C]/25 transition-colors cursor-pointer"
                >
                  ICVGIP 2025 →
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Three Functional CTAs with upward entrance & hover/press states */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.86}
            className="flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => scrollTo('research')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D8B77C] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#0B1221] hover:bg-[#EBD2A3] transition-colors shadow-[0_10px_30px_rgba(216,183,124,0.3)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EC]"
            >
              <Compass
                className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
                aria-hidden="true"
              />
              <span>Explore My Research</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <motion.button
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#B8A9C9]/45 bg-[#101A2E]/70 px-6 py-3.5 text-sm font-medium tracking-wide text-[#F7F3EC] hover:border-[#D8B77C] hover:text-[#EBD2A3] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77C]"
            >
              <FolderKanban
                className="h-4 w-4 text-[#B8A9C9] transition-colors group-hover:text-[#D8B77C]"
                aria-hidden="true"
              />
              <span>View My Projects</span>
            </motion.button>

            <motion.button
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => scrollTo('contact')}
              className="group inline-flex items-center gap-2 rounded-full border border-[#F7F3EC]/25 px-6 py-3.5 text-sm font-medium tracking-wide text-[#EFE7D9] hover:border-[#E8C6CA]/65 hover:text-[#E8C6CA] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77C]"
            >
              <Mail className="h-4 w-4 text-[#E8C6CA]" aria-hidden="true" />
              <span>Get In Touch</span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Smooth Animated Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('highlights')}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.65, ease: EDITORIAL_EASE }}
        aria-label="Scroll to Research Highlights"
        className="group absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#D8B77C]/85 hover:text-[#EBD2A3] cursor-pointer focus:outline-none"
      >
        <span>Scroll to Explore</span>
        <span className="animate-float-slow flex h-7 w-7 items-center justify-center rounded-full border border-[#D8B77C]/40 group-hover:border-[#D8B77C]">
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </motion.button>
    </section>
  );
}

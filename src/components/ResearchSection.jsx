import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  Microscope,
  Play,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  EDITORIAL_EASE,
  fadeUp,
  pageTransition,
  slideFromLeft,
  slideFromRight,
  staggerContainer,
  staggerItem,
  VIEWPORT_ONCE,
} from '../animations/variants';
import { PROFILE, RESEARCH_ICVGIP, RESEARCH_ROPAR } from '../data/portfolioData';
import { EditorialDivider, SectionEyebrow } from './CelestialMotion';
import {
  BotanicalSprig,
  FloatingDustMotes,
  InteractiveImagePlate,
  ParallaxFrame,
  SunlightOverlay,
} from './MotionPrimitives';

export default function ResearchSection({ onOpenLightbox }) {
  const prefersReduced = useReducedMotion();
  const [viewFilter, setViewFilter] = useState('all'); // 'all' | 'ropar' | 'icvgip'
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [autoPlayPipeline, setAutoPlayPipeline] = useState(false);
  const [roparExpanded, setRoparExpanded] = useState(false);
  const [icvgipExpanded, setIcvgipExpanded] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);

  const selectedWorkflow = RESEARCH_ROPAR.workflowSteps[activeStepIdx];

  useEffect(() => {
    if (!autoPlayPipeline || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => {
        if (prev >= RESEARCH_ROPAR.workflowSteps.length - 1) {
          setAutoPlayPipeline(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1050);
    return () => window.clearInterval(timer);
  }, [autoPlayPipeline, prefersReduced]);

  const handlePlayPipeline = () => {
    setActiveStepIdx(0);
    setAutoPlayPipeline(true);
  };

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative bg-[#0B1221] text-[#F7F3EC] overflow-hidden"
    >
      <SunlightOverlay variant="dark" />
      <FloatingDustMotes tone="gold" />

      {/* Soft top transition band from Warm Ivory About section */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-10 bg-gradient-to-b from-[#F7F3EC]/12 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-6 sm:pt-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8"
        >
          <div>
            <SectionEyebrow
              index="Folio III · Centrepiece"
              label="Research Experience"
              theme="dark"
            />
            <h2
              id="research-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-[#F7F3EC] leading-tight"
            >
              Inquiry Across Medical Vision &amp;{' '}
              <span className="italic font-normal text-[#EBD2A3]">
                Document Integrity
              </span>
            </h2>
          </div>

          {/* Smooth AnimatePresence Study Switcher */}
          <div
            role="tablist"
            aria-label="Filter research case studies"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#D8B77C]/30 bg-[#101A2E]/80 p-1.5 self-start lg:self-auto"
          >
            {[
              { id: 'all', label: 'All Studies (2)' },
              { id: 'ropar', label: '01 · IIT Ropar' },
              { id: 'icvgip', label: '02 · ICVGIP 2025' },
            ].map((tab) => {
              const active = viewFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewFilter(tab.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                    active
                      ? 'text-[#0B1221]'
                      : 'text-[#DFD6EA] hover:text-[#EBD2A3]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="research-view-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#D8B77C]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={viewFilter}
          variants={pageTransition}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {/* RESEARCH 01 — IIT ROPAR */}
          {(viewFilter === 'all' || viewFilter === 'ropar') && (
            <div
              id="research-ropar"
              className="relative pb-20 pt-4 sm:pb-28 archival-grid-dark"
            >
              <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
                <EditorialDivider
                  theme="dark"
                  label="Research 01 · Medical Image Analysis"
                />

                {/* Unboxed Editorial Masthead */}
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="mt-10 pb-8 border-b border-[#D8B77C]/25 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="rounded-full bg-[#D8B77C] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0B1221]">
                        {RESEARCH_ROPAR.code}
                      </span>
                      <span className="rounded-full border border-[#B8A9C9]/40 bg-[#B8A9C9]/10 px-3 py-1 text-xs font-medium text-[#DFD6EA]">
                        {RESEARCH_ROPAR.institution}
                      </span>
                      <span className="text-xs uppercase tracking-[0.18em] text-[#EBD2A3]">
                        {RESEARCH_ROPAR.duration}
                      </span>
                    </div>

                    <h3 className="font-editorial text-3xl sm:text-5xl font-medium text-[#F7F3EC] leading-tight">
                      {RESEARCH_ROPAR.role}
                    </h3>

                    <p className="mt-2.5 flex items-center gap-2 text-sm text-[#DFD6EA]">
                      <UserCheck className="h-4 w-4 text-[#D8B77C]" aria-hidden="true" />
                      <span>
                        Supervisor:{' '}
                        <strong className="font-semibold text-[#F7F3EC]">
                          {RESEARCH_ROPAR.supervisor}
                        </strong>
                      </span>
                    </p>
                  </div>

                  {/* Prominent 89% Editorial Callout */}
                  <div className="shrink-0 border-l-2 border-[#D8B77C] pl-5 max-w-xs">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8B77C] font-semibold">
                      Experimental Few-Shot Outcome
                    </p>
                    <div className="flex items-baseline gap-2.5 mt-1">
                      <span className="font-editorial text-5xl font-semibold text-[#EBD2A3]">
                        {RESEARCH_ROPAR.accuracyHighlight.value}
                      </span>
                      <span className="text-xs text-[#DFD6EA] leading-tight">
                        classification accuracy
                      </span>
                    </div>
                    <p className="text-xs text-[#B8A9C9] mt-1 leading-relaxed">
                      {RESEARCH_ROPAR.accuracyHighlight.detail}
                    </p>
                  </div>
                </motion.div>

                {/* Alternating Left Visual (slideFromLeft + Parallax) / Right Prose (slideFromRight) */}
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <motion.div
                    variants={slideFromLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className="lg:col-span-5 space-y-6"
                  >
                    <ParallaxFrame offset={30}>
                      <InteractiveImagePlate
                        src="/images/medical-vision.jpg"
                        alt="Scientific medical imaging lens rings and dermal monograph calibration illustration"
                        caption="ISIC Skin-Lesion Imaging · Data-efficient few-shot learning & epistemic uncertainty estimation"
                        tag="Domain Plate · Medical AI"
                        aspectClass="aspect-[4/3]"
                        dark={true}
                        onOpenLightbox={onOpenLightbox}
                        className="shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
                      />
                    </ParallaxFrame>

                    <div className="border-t border-[#B8A9C9]/25 pt-5">
                      <h4 className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#EBD2A3] mb-2">
                        <Microscope className="h-4 w-4 text-[#D8B77C]" aria-hidden="true" />
                        Research Problem
                      </h4>
                      <p className="text-sm leading-relaxed text-[#EFE7D9]/90">
                        {RESEARCH_ROPAR.problem}
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    variants={slideFromRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className="lg:col-span-7 space-y-6"
                  >
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.22em] font-semibold text-[#D8B77C] mb-4">
                        Methodology, Implementation &amp; Research Outcomes
                      </h4>
                      <ul className="divide-y divide-[#D8B77C]/15 border-t border-b border-[#D8B77C]/15">
                        {RESEARCH_ROPAR.bullets.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-4 py-4 hover:bg-white/[0.02] transition-colors px-2 rounded-lg"
                          >
                            <span className="mt-0.5 font-editorial italic text-xl text-[#D8B77C] shrink-0">
                              0{idx + 1}.
                            </span>
                            <p className="text-sm sm:text-[15.5px] leading-relaxed text-[#F7F3EC]/92">
                              {bullet}
                            </p>
                          </li>
                        ))}
                      </ul>

                      {/* Expandable Technical Breakdown */}
                      <div className="mt-5">
                        <motion.button
                          whileHover={{ y: -1.5 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={() => setRoparExpanded((v) => !v)}
                          aria-expanded={roparExpanded}
                          className="inline-flex items-center gap-2 rounded-full border border-[#D8B77C]/45 bg-[#D8B77C]/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#EBD2A3] hover:bg-[#D8B77C]/20 transition-colors cursor-pointer"
                        >
                          <span>
                            {roparExpanded
                              ? 'Hide Architecture Breakdown'
                              : 'Expand Architecture Components'}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-300 ${
                              roparExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </motion.button>

                        <AnimatePresence initial={false}>
                          {roparExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                              className="overflow-hidden"
                            >
                              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-l-2 border-[#D8B77C]/40 pl-4 py-1">
                                <div>
                                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8B77C] font-semibold">
                                    Metric Representation
                                  </p>
                                  <p className="text-xs text-[#EFE7D9]/90 mt-1.5 leading-relaxed">
                                    Episodic support-query training computing class
                                    prototypes and Euclidean distances on ISIC skin-lesion
                                    embeddings.
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8B77C] font-semibold">
                                    RADS-Inspired Uncertainty
                                  </p>
                                  <p className="text-xs text-[#EFE7D9]/90 mt-1.5 leading-relaxed">
                                    Monte Carlo Dropout and BALD acquisition scoring to
                                    prioritize informative samples in class-imbalanced
                                    regimes.
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8B77C] font-semibold">
                                    RL Adaptive Policy
                                  </p>
                                  <p className="text-xs text-[#EFE7D9]/90 mt-1.5 leading-relaxed">
                                    Dueling DQN adaptive class selection paired with
                                    utility-weighted sample selection for held-out
                                    generalization.
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Technical Concepts */}
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.22em] font-semibold text-[#B8A9C9] mb-3">
                        Core Technical Concepts
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {RESEARCH_ROPAR.concepts.map((concept) => (
                          <span
                            key={concept}
                            className="rounded-full border border-[#B8A9C9]/30 bg-[#182238]/70 px-3 py-1 text-xs font-medium text-[#DFD6EA] hover:border-[#D8B77C]/50 transition-colors"
                          >
                            {concept}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Progressive Conceptual Research Workflow Diagram */}
                <div className="mt-12 pt-8 border-t border-[#D8B77C]/25">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.22em] font-semibold text-[#EBD2A3]">
                        Conceptual Research Workflow
                      </h4>
                      <p className="text-xs text-[#B8A9C9] mt-1">
                        Conceptual representation of the described research workflow (click
                        any stage or animate progressively).
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={handlePlayPipeline}
                      className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-[#D8B77C]/45 bg-[#D8B77C]/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EBD2A3] hover:bg-[#D8B77C]/25 transition-colors cursor-pointer"
                    >
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>{autoPlayPipeline ? 'Stepping…' : 'Animate Pipeline'}</span>
                    </motion.button>
                  </div>

                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    custom={0.07}
                    className="flex flex-wrap items-center gap-2 sm:gap-2.5"
                  >
                    {RESEARCH_ROPAR.workflowSteps.map((step, idx) => {
                      const isActive = idx === activeStepIdx;
                      const isVisited = idx <= activeStepIdx;
                      return (
                        <motion.div
                          key={step.label}
                          variants={staggerItem}
                          className="flex items-center gap-2 sm:gap-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setAutoPlayPipeline(false);
                              setActiveStepIdx(idx);
                            }}
                            className={`rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77C] ${
                              isActive
                                ? 'border-[#D8B77C] bg-[#D8B77C]/22 text-[#F7F3EC] shadow-[0_0_26px_rgba(216,183,124,0.24)] -translate-y-0.5'
                                : isVisited
                                ? 'border-[#D8B77C]/45 bg-[#101A2E] text-[#F7F3EC]'
                                : 'border-[#B8A9C9]/25 bg-[#101A2E]/60 text-[#DFD6EA]/80 hover:border-[#D8B77C]/50'
                            }`}
                          >
                            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D8B77C]">
                              Stage 0{idx + 1}
                            </span>
                            <span className="block text-xs sm:text-sm font-medium mt-0.5">
                              {step.label}
                            </span>
                          </button>
                          {idx < RESEARCH_ROPAR.workflowSteps.length - 1 && (
                            <ChevronRight
                              className={`h-4 w-4 shrink-0 transition-colors ${
                                idx < activeStepIdx ? 'text-[#EBD2A3]' : 'text-[#D8B77C]/45'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                        </motion.div>
                      );
                    })}
                  </motion.div>

                  <AnimatePresence mode="wait">
                    {selectedWorkflow && (
                      <motion.div
                        key={selectedWorkflow.label}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="mt-5 rounded-xl border border-[#D8B77C]/30 bg-[#101A2E]/85 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <Sparkles
                            className="h-4 w-4 text-[#D8B77C] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold text-[#EBD2A3]">
                            {selectedWorkflow.label}:
                          </span>
                          <span className="text-sm text-[#EFE7D9]/90">
                            {selectedWorkflow.detail}
                          </span>
                        </div>
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#B8A9C9] shrink-0">
                          Stage {activeStepIdx + 1} of{' '}
                          {RESEARCH_ROPAR.workflowSteps.length}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}

          {/* Soft Gradient Bridge */}
          {viewFilter === 'all' && (
            <div
              aria-hidden="true"
              className="h-12 bg-gradient-to-b from-[#0B1221] to-[#11241F]"
            />
          )}

          {/* RESEARCH 02 — ICVGIP 2025 AT IIT MANDI (Deep Forest Green Conference Showcase) */}
          {(viewFilter === 'all' || viewFilter === 'icvgip') && (
            <div
              id="research-icvgip"
              className="relative bg-[#11241F] pb-20 pt-10 sm:pb-28"
            >
              <BotanicalSprig
                tone="dark"
                className="absolute right-6 top-14 h-52 w-32 opacity-30 hidden lg:block"
              />
              <FloatingDustMotes tone="gold" />

              <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
                <EditorialDivider
                  theme="dark"
                  label="Research 02 · Peer-Reviewed Conference"
                />

                {/* Alternating Left Narrative / Right Certificate Credential */}
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <motion.div
                    variants={slideFromLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className="lg:col-span-8 space-y-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="rounded-full bg-[#EBD2A3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#11241F]">
                          {RESEARCH_ICVGIP.code}
                        </span>
                        <span className="rounded-full border border-[#D8B77C]/45 bg-[#D8B77C]/15 px-3.5 py-1 text-xs font-semibold text-[#EBD2A3]">
                          {RESEARCH_ICVGIP.institution} · {RESEARCH_ICVGIP.date}
                        </span>
                        <span className="text-xs uppercase tracking-[0.16em] text-[#B8A9C9]">
                          {RESEARCH_ICVGIP.conferenceDates}
                        </span>
                      </div>

                      <h3 className="font-editorial text-3xl sm:text-5xl font-medium text-[#F7F3EC] leading-tight">
                        {RESEARCH_ICVGIP.role}
                      </h3>

                      <p className="text-xs uppercase tracking-[0.18em] text-[#D8B77C] mt-3 font-medium">
                        {RESEARCH_ICVGIP.conferenceName}
                      </p>
                      <p className="text-sm text-[#DFD6EA] mt-1">
                        {RESEARCH_ICVGIP.workshopName}
                      </p>
                    </div>

                    {/* Verified Paper Title & Co-authors */}
                    <div className="border-l-2 border-[#D8B77C] pl-5 py-1">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8B77C] font-semibold">
                        Verified Authored Paper Title
                      </p>
                      <p className="font-editorial italic text-2xl sm:text-3xl text-[#F7F3EC] mt-1 leading-snug">
                        “{RESEARCH_ICVGIP.paperTitle}”
                      </p>
                      <p className="text-xs sm:text-sm text-[#DFD6EA]/85 mt-2">
                        Authors: {RESEARCH_ICVGIP.authors} ({RESEARCH_ICVGIP.affiliation})
                      </p>
                    </div>

                    {/* Bullets */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs uppercase tracking-[0.22em] font-semibold text-[#EBD2A3]">
                        Conference Contributions &amp; Benchmarking Scope
                      </h4>
                      <ul className="divide-y divide-[#D8B77C]/15 border-t border-b border-[#D8B77C]/15">
                        {RESEARCH_ICVGIP.bullets.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3.5 py-4 hover:bg-white/[0.02] transition-colors px-2 rounded-lg"
                          >
                            <CheckCircle2
                              className="h-5 w-5 shrink-0 text-[#D8B77C] mt-0.5"
                              aria-hidden="true"
                            />
                            <p className="text-sm sm:text-[15.5px] leading-relaxed text-[#F7F3EC]/92">
                              {bullet}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Expandable Profiling Dimensions */}
                    <div>
                      <motion.button
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => setIcvgipExpanded((v) => !v)}
                        aria-expanded={icvgipExpanded}
                        className="inline-flex items-center gap-2 rounded-full border border-[#D8B77C]/40 bg-[#0B1221]/55 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#EBD2A3] hover:bg-[#D8B77C]/15 transition-colors cursor-pointer"
                      >
                        <span>
                          {icvgipExpanded
                            ? 'Hide Forensic Profiling Notes'
                            : 'Expand Profiling Dimensions'}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            icvgipExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </motion.button>

                      <AnimatePresence initial={false}>
                        {icvgipExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-l-2 border-[#D8B77C]/40 pl-4 py-1">
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8B77C] font-semibold">
                                  Precision Focus
                                </p>
                                <p className="text-xs text-[#EFE7D9]/90 mt-1.5 leading-relaxed">
                                  Fine-tuning pretrained CNN feature hierarchies for subtle
                                  splicing artifacts in document preprocessing pipelines.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8B77C] font-semibold">
                                  Inference Latency
                                </p>
                                <p className="text-xs text-[#EFE7D9]/90 mt-1.5 leading-relaxed">
                                  Comparative profiling of forward-pass cost across
                                  ResNet50, InceptionV3, and DenseNet201.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8B77C] font-semibold">
                                  Deployment Cost
                                </p>
                                <p className="text-xs text-[#EFE7D9]/90 mt-1.5 leading-relaxed">
                                  Synthesizing actionable architectural guidelines for
                                  real-world document forensic adoption.
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>

                  {/* Right Floating Credential + Outcomes */}
                  <motion.div
                    variants={slideFromRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className="lg:col-span-4 space-y-6"
                  >
                    <div className="rounded-2xl border border-[#D8B77C]/40 bg-[#F7F3EC] text-[#171B26] p-6 shadow-xl hover:-translate-y-1 transition-transform duration-300">
                      <div className="flex items-center justify-between mb-3">
                        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-bold text-[#11241F]">
                          <Award className="h-4 w-4 text-[#7F6377]" aria-hidden="true" />
                          Credential
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#7F6377] font-semibold">
                          Verified PDF
                        </span>
                      </div>

                      <p className="font-editorial text-2xl font-semibold text-[#11241F] leading-tight">
                        Certificate of Authorship
                      </p>
                      <p className="text-xs text-[#4A4E5C] mt-1.5 leading-relaxed">
                        Awarded at the 16th ICVGIP Conference, IIT Mandi (Dec 17–20, 2025).
                      </p>

                      <div className="mt-5 flex flex-col gap-2">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() => setCertModalOpen(true)}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#11241F] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#EBD2A3] hover:bg-[#18322B] transition-colors cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Inspect Certificate</span>
                        </motion.button>
                        <div className="grid grid-cols-2 gap-2">
                          <a
                            href={PROFILE.certificatePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#11241F]/25 px-2.5 py-1.5 text-[11px] font-medium text-[#11241F] hover:bg-[#EFE7D9] transition-colors"
                          >
                            <Download className="h-3 w-3" aria-hidden="true" />
                            <span>Open PDF</span>
                          </a>
                          <a
                            href={PROFILE.certificateDriveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#7F6377]/35 px-2.5 py-1.5 text-[11px] font-medium text-[#7F6377] hover:bg-[#EFE7D9] transition-colors"
                          >
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            <span>Drive Link</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#D8B77C]/25 pt-5 space-y-2.5">
                      <h4 className="text-xs uppercase tracking-[0.22em] font-semibold text-[#D8B77C] mb-2">
                        Verified Outcomes
                      </h4>
                      {RESEARCH_ICVGIP.outcomes.map((outcome) => (
                        <div
                          key={outcome}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#EBD2A3]"
                        >
                          <FileCheck2
                            className="h-4 w-4 shrink-0 text-[#D8B77C]"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Qualitative Scientific Architecture Comparison (unboxed editorial columns) */}
                <div className="mt-12 border-t border-[#D8B77C]/25 pt-8">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.22em] font-semibold text-[#EBD2A3]">
                        Scientific Architecture Comparison
                      </h4>
                      <p className="font-editorial text-2xl sm:text-3xl text-[#F7F3EC] mt-1">
                        Three Pretrained CNN Architectures Benchmarked
                      </p>
                    </div>
                    <p className="text-xs text-[#DFD6EA]/80 max-w-sm">
                      Qualitative &amp; verified comparison across precision, inference
                      latency, and deployment cost. Individual accuracies for ResNet50
                      and InceptionV3 are not fabricated where omitted in the resume.
                    </p>
                  </div>

                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    custom={0.12}
                    className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#D8B77C]/25 divide-y md:divide-y-0 md:divide-x divide-[#D8B77C]/20"
                  >
                    {RESEARCH_ICVGIP.architectures.map((arch) => (
                      <motion.div
                        key={arch.name}
                        variants={staggerItem}
                        className={`p-6 flex flex-col justify-between transition-colors ${
                          arch.highlight
                            ? 'bg-[#D8B77C]/10'
                            : 'hover:bg-white/[0.03]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="inline-flex items-center gap-2 font-editorial text-2xl font-semibold text-[#F7F3EC]">
                              <Cpu
                                className={`h-4 w-4 ${
                                  arch.highlight ? 'text-[#EBD2A3]' : 'text-[#B8A9C9]'
                                }`}
                                aria-hidden="true"
                              />
                              {arch.name}
                            </span>
                            {arch.highlight && (
                              <span className="rounded-full bg-[#D8B77C] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0B1221]">
                                Top Model
                              </span>
                            )}
                          </div>
                          <p className="text-xs uppercase tracking-[0.16em] text-[#B8A9C9] mb-2">
                            {arch.paradigm}
                          </p>
                          <p className="text-sm text-[#EFE7D9]/88 leading-relaxed">
                            {arch.roleInStudy}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-white/10">
                          <p className="text-[11px] uppercase tracking-[0.15em] text-[#D8B77C]">
                            Reported Result
                          </p>
                          <p
                            className={`text-sm mt-1 ${
                              arch.highlight
                                ? 'font-semibold text-[#EBD2A3]'
                                : 'text-[#DFD6EA]/80'
                            }`}
                          >
                            {arch.reportedAccuracy}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {certModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1221]/85 backdrop-blur-md p-4"
            onClick={() => setCertModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl border border-[#D8B77C]/40 bg-[#0E172A] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#D8B77C]/25 px-6 py-4">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="font-editorial text-2xl text-[#F7F3EC]"
                  >
                    ICVGIP 2025 Certificate of Authorship
                  </h3>
                  <p className="text-xs text-[#B8A9C9]">
                    {RESEARCH_ICVGIP.paperTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCertModalOpen(false)}
                  aria-label="Close certificate preview"
                  className="rounded-full border border-[#D8B77C]/30 p-2 text-[#F7F3EC] hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-4 sm:p-6 bg-[#0B1221]">
                <iframe
                  src={PROFILE.certificatePdf}
                  title="ICVGIP 2025 Certificate of Authorship PDF"
                  className="w-full h-[65vh] rounded-xl border border-[#D8B77C]/20 bg-white"
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#DFD6EA]/80">
                    Signed by Program Chairs Ragini Verma, Anand Mishra, and Arnav
                    Bhavsar · IIT Mandi
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={PROFILE.certificatePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#D8B77C] px-4 py-2 text-xs font-semibold text-[#0B1221]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Full PDF</span>
                    </a>
                    <a
                      href={PROFILE.certificateDriveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B77C]/40 px-4 py-2 text-xs font-medium text-[#EBD2A3]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Verify on Google Drive</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronRight,
  Database,
  FileSearch,
  Layers,
  PenTool,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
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
import { PROJECTS } from '../data/portfolioData';
import { EditorialDivider, SectionEyebrow } from './CelestialMotion';
import {
  FloatingDustMotes,
  InteractiveImagePlate,
  ParallaxFrame,
  SunlightOverlay,
} from './MotionPrimitives';

export default function ProjectsSection({ onOpenLightbox }) {
  const [signatureProject, splicingProject] = PROJECTS;
  const [projectFilter, setProjectFilter] = useState('all'); // 'all' | 'signature' | 'splicing'
  const [inspectionMode, setInspectionMode] = useState('comparison');
  const [sigProtocolOpen, setSigProtocolOpen] = useState(false);
  const [spliceProtocolOpen, setSpliceProtocolOpen] = useState(false);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-[#F7F3EC] text-[#171B26] py-20 sm:py-28 archival-grid-light overflow-hidden"
    >
      <SunlightOverlay variant="light" />
      <FloatingDustMotes tone="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <SectionEyebrow
              index="Folio IV · Technical Case Studies"
              label="Applied Deep Learning & Forensics"
              theme="light"
            />
            <h2
              id="projects-heading"
              className="font-editorial text-4xl sm:text-5xl font-medium text-[#11241F] leading-tight"
            >
              Forensic Vision Systems &amp;{' '}
              <span className="italic font-normal text-[#7F6377]">
                Integrity Architectures
              </span>
            </h2>
          </div>

          {/* Smooth Project Switcher */}
          <div
            role="tablist"
            aria-label="Filter project case studies"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#7F6377]/30 bg-[#EFE7D9] p-1.5 self-start lg:self-auto"
          >
            {[
              { id: 'all', label: 'All Projects (2)' },
              { id: 'signature', label: '01 · Signature Forgery' },
              { id: 'splicing', label: '02 · Image Splicing' },
            ].map((tab) => {
              const active = projectFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setProjectFilter(tab.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                    active
                      ? 'text-[#EBD2A3]'
                      : 'text-[#171B26]/80 hover:text-[#11241F]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-view-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#11241F]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={projectFilter}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* PROJECT 01 — OFFLINE SIGNATURE FORGERY DETECTION (Asymmetrical Unboxed Editorial Spread) */}
            {(projectFilter === 'all' || projectFilter === 'signature') && (
              <article className="mt-4">
                <EditorialDivider
                  theme="light"
                  label="Case Study 01 · Signature Verification"
                />

                <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  {/* Left Forensic Journal Visual with Parallax + Lightbox */}
                  <motion.div
                    variants={slideFromLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className="lg:col-span-5 space-y-6"
                  >
                    <ParallaxFrame offset={26}>
                      <InteractiveImagePlate
                        src={signatureProject.image}
                        alt={signatureProject.imageAlt}
                        caption="Offline Stroke Geometry & Siamese Triplet Embedding"
                        tag="Forensic Lab Journal"
                        aspectClass="aspect-[4/3]"
                        dark={false}
                        onOpenLightbox={onOpenLightbox}
                        className="shadow-[0_22px_54px_rgba(23,27,38,0.14)]"
                      />
                    </ParallaxFrame>

                    {/* Hairline Fact Ledger */}
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-b border-[#7F6377]/25 py-4">
                      {signatureProject.datasetFacts.map((fact) => (
                        <div key={fact.label}>
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[#7F6377] font-semibold">
                            {fact.label}
                          </p>
                          <p className="text-sm font-semibold text-[#11241F] mt-0.5">
                            {fact.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Right Technical Narrative */}
                  <motion.div
                    variants={slideFromRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className="lg:col-span-7 space-y-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="rounded-full bg-[#11241F] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#EBD2A3]">
                          {signatureProject.code}
                        </span>
                        <span className="rounded-full border border-[#7F6377]/35 bg-[#E8C6CA]/40 px-3 py-1 text-xs font-medium text-[#171B26]">
                          {signatureProject.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#7F6377] font-medium">
                          <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                          {signatureProject.domain}
                        </span>
                      </div>

                      <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#11241F] leading-tight">
                        {signatureProject.title}
                      </h3>
                    </div>

                    {/* All 3 Original Bullets */}
                    <ul className="divide-y divide-[#7F6377]/20 border-t border-b border-[#7F6377]/20">
                      {signatureProject.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-3.5 py-4">
                          <span className="mt-0.5 font-editorial italic text-xl text-[#7F6377] shrink-0">
                            0{idx + 1}.
                          </span>
                          <p className="text-sm sm:text-[15.5px] leading-relaxed text-[#171B26]/92">
                            {bullet}
                          </p>
                        </li>
                      ))}
                    </ul>

                    {/* Expandable Corpus & Security Protocol Panel */}
                    <div>
                      <motion.button
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => setSigProtocolOpen((v) => !v)}
                        aria-expanded={sigProtocolOpen}
                        className="inline-flex items-center gap-2 rounded-full border border-[#7F6377]/40 bg-[#EFE7D9]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#11241F] hover:border-[#11241F] transition-colors cursor-pointer"
                      >
                        <span>
                          {sigProtocolOpen
                            ? 'Hide Corpus & Protocol Details'
                            : 'Inspect Corpus & Security Protocol'}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            sigProtocolOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </motion.button>

                      <AnimatePresence initial={false}>
                        {sigProtocolOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 border-l-2 border-[#7F6377] pl-4 py-1">
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#7F6377] font-semibold">
                                  Intra-Class Variation Augmentation
                                </p>
                                <p className="text-xs text-[#171B26]/90 mt-1.5 leading-relaxed">
                                  Expanded 200+ paired samples (10 genuine + 10 forged per
                                  individual) into 5,500+ training examples to capture
                                  natural handwriting variance.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#7F6377] font-semibold">
                                  Access-Control Validation
                                </p>
                                <p className="text-xs text-[#171B26]/90 mt-1.5 leading-relaxed">
                                  Evaluated across Accuracy, Precision, Recall, ROC-AUC,
                                  and False Acceptance Rate (FAR) for high-stakes
                                  authentication.
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Five Security Metrics */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#11241F]">
                          <ShieldCheck
                            className="h-4 w-4 text-[#7F6377]"
                            aria-hidden="true"
                          />
                          Five Security Validation Metrics
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {signatureProject.metricsEvaluated.map((metric) => (
                          <span
                            key={metric}
                            className="rounded-full border border-[#11241F]/20 bg-[#EFE7D9]/80 px-3 py-1 text-xs font-medium text-[#11241F]"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-[#4A4E5C] mt-3 italic">
                        {signatureProject.note}
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Conceptual Siamese + Triplet Flow */}
                <div className="mt-10 pt-6 border-t border-[#7F6377]/20">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#11241F]">
                      Conceptual Verification Pipeline
                    </p>
                    <span className="text-[11px] text-[#7F6377]">
                      Conceptual flow of similarity-based signature authentication
                    </span>
                  </div>
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    custom={0.07}
                    className="flex flex-wrap items-center gap-2"
                  >
                    {signatureProject.flow.map((step, idx) => (
                      <motion.div
                        key={step}
                        variants={staggerItem}
                        className="flex items-center gap-2"
                      >
                        <span className="rounded-xl border border-[#7F6377]/35 bg-[#EFE7D9] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#11241F] hover:border-[#11241F] transition-colors">
                          {step}
                        </span>
                        {idx < signatureProject.flow.length - 1 && (
                          <ChevronRight
                            className="h-4 w-4 shrink-0 text-[#7F6377]"
                            aria-hidden="true"
                          />
                        )}
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </article>
            )}

            {projectFilter === 'all' && (
              <div className="my-16">
                <EditorialDivider
                  theme="light"
                  label="Case Study 02 · Image Splicing Forensics"
                />
              </div>
            )}

            {/* PROJECT 02 — IMAGE SPLICING FORGERY DETECTION (Deep Forest Feature Spread) */}
            {(projectFilter === 'all' || projectFilter === 'splicing') && (
              <article className="mt-6 rounded-[2.25rem] bg-[#11241F] text-[#F7F3EC] p-7 sm:p-12 overflow-hidden shadow-[0_24px_64px_rgba(17,36,31,0.22)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  {/* Left Technical Narrative */}
                  <motion.div
                    variants={slideFromLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className="lg:col-span-7 space-y-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="rounded-full bg-[#EBD2A3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#11241F]">
                          {splicingProject.code}
                        </span>
                        <span className="rounded-full border border-[#D8B77C]/40 bg-[#D8B77C]/15 px-3 py-1 text-xs font-medium text-[#EBD2A3]">
                          {splicingProject.duration}
                        </span>
                        <span className="text-xs uppercase tracking-[0.16em] text-[#B8A9C9]">
                          CASIA 2.0 (7,000+ Images)
                        </span>
                      </div>

                      <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#F7F3EC] leading-tight">
                        {splicingProject.title}
                      </h3>
                    </div>

                    {/* All 3 Original Bullets */}
                    <ul className="divide-y divide-[#D8B77C]/18 border-t border-b border-[#D8B77C]/18">
                      {splicingProject.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-3.5 py-4">
                          <span className="mt-0.5 font-editorial italic text-xl text-[#D8B77C] shrink-0">
                            0{idx + 1}.
                          </span>
                          <p className="text-sm sm:text-[15.5px] leading-relaxed text-[#EFE7D9]/92">
                            {bullet}
                          </p>
                        </li>
                      ))}
                    </ul>

                    {/* Expandable Comparative Evaluation Panel */}
                    <div>
                      <motion.button
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => setSpliceProtocolOpen((v) => !v)}
                        aria-expanded={spliceProtocolOpen}
                        className="inline-flex items-center gap-2 rounded-full border border-[#D8B77C]/40 bg-[#0B1221]/55 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#EBD2A3] hover:bg-[#D8B77C]/15 transition-colors cursor-pointer"
                      >
                        <span>
                          {spliceProtocolOpen
                            ? 'Hide Transfer Learning Notes'
                            : 'Inspect Benchmark & Generalization Notes'}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            spliceProtocolOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </motion.button>

                      <AnimatePresence initial={false}>
                        {spliceProtocolOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 border-l-2 border-[#D8B77C]/45 pl-4 py-1">
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8B77C] font-semibold">
                                  CASIA 2.0 Verification Corpus
                                </p>
                                <p className="text-xs text-[#EFE7D9]/90 mt-1.5 leading-relaxed">
                                  Binary labeling across 7,000+ images distinguishing
                                  pristine captures from spliced or manipulated visual
                                  content.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8B77C] font-semibold">
                                  Complexity vs. Generalization
                                </p>
                                <p className="text-xs text-[#EFE7D9]/90 mt-1.5 leading-relaxed">
                                  DenseNet201 reached 99.42% (+3.1% over next-best model),
                                  illuminating trade-offs on unseen evaluation splits.
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Dataset & Benchmark Summary */}
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-b border-[#D8B77C]/20 py-4">
                      {splicingProject.datasetFacts.map((fact) => (
                        <div key={fact.label}>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D8B77C] font-semibold">
                            {fact.label}
                          </p>
                          <p className="text-sm font-semibold text-[#F7F3EC] mt-1">
                            {fact.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* 5-Metric Comparative Scorecard */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#EBD2A3]">
                          <FileSearch
                            className="h-4 w-4 text-[#D8B77C]"
                            aria-hidden="true"
                          />
                          Five-Metric Comparative Scorecard
                        </span>
                        <span className="text-[11px] text-[#B8A9C9]">
                          ResNet50 · InceptionV3 · DenseNet201
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {splicingProject.metricsEvaluated.map((metric) => (
                          <span
                            key={metric}
                            className="rounded-full border border-[#D8B77C]/35 bg-[#0B1221]/60 px-3 py-1 text-xs font-medium text-[#EBD2A3]"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-[#DFD6EA]/80 leading-relaxed">
                        {splicingProject.note}
                      </p>
                    </div>
                  </motion.div>

                  {/* Right Forensic Visual & Conceptual Comparison */}
                  <motion.div
                    variants={slideFromRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className="lg:col-span-5 space-y-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3">
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#D8B77C] font-semibold flex items-center gap-1.5">
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          Forensic Visual Integrity Plate
                        </span>
                        <div className="inline-flex rounded-full border border-[#D8B77C]/30 p-0.5 bg-[#0B1221]">
                          <button
                            type="button"
                            onClick={() => setInspectionMode('comparison')}
                            className={`rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                              inspectionMode === 'comparison'
                                ? 'bg-[#D8B77C] text-[#0B1221] font-semibold'
                                : 'text-[#DFD6EA]'
                            }`}
                          >
                            Plates
                          </button>
                          <button
                            type="button"
                            onClick={() => setInspectionMode('diagram')}
                            className={`rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                              inspectionMode === 'diagram'
                                ? 'bg-[#D8B77C] text-[#0B1221] font-semibold'
                                : 'text-[#DFD6EA]'
                            }`}
                          >
                            Conceptual
                          </button>
                        </div>
                      </div>

                      <AnimatePresence mode="wait">
                        {inspectionMode === 'comparison' ? (
                          <motion.div
                            key="comparison-plate"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.28 }}
                          >
                            <ParallaxFrame offset={18}>
                              <InteractiveImagePlate
                                src={splicingProject.image}
                                alt={splicingProject.imageAlt}
                                caption="Visual Integrity Boundary Study — artistic layered plate illustration (not a synthetic prediction)"
                                tag="CASIA 2.0 · Integrity"
                                aspectClass="aspect-[4/3]"
                                dark={true}
                                onOpenLightbox={onOpenLightbox}
                              />
                            </ParallaxFrame>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="conceptual-plate"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.28 }}
                            className="rounded-2xl border border-[#D8B77C]/25 bg-[#0B1221] p-5 aspect-[4/3] flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D8B77C]">
                                Conceptual Binary Formulation
                              </span>
                              <Database
                                className="h-4 w-4 text-[#B8A9C9]"
                                aria-hidden="true"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-3 my-auto">
                              <div className="rounded-xl border border-emerald-400/30 bg-[#11241F]/90 p-3.5">
                                <p className="text-[10px] uppercase tracking-[0.18em] text-emerald-300 font-semibold">
                                  Class 0 · Pristine
                                </p>
                                <svg
                                  viewBox="0 0 120 70"
                                  className="w-full h-16 my-2"
                                  aria-hidden="true"
                                >
                                  <rect
                                    x="6"
                                    y="6"
                                    width="108"
                                    height="58"
                                    rx="6"
                                    fill="none"
                                    stroke="#D8B77C"
                                    strokeOpacity="0.45"
                                  />
                                  <path
                                    d="M16 48 L44 26 L70 42 L102 20"
                                    fill="none"
                                    stroke="#86efac"
                                    strokeWidth="1.5"
                                  />
                                </svg>
                                <p className="text-[11px] text-[#DFD6EA]/85">
                                  Consistent acquisition &amp; noise statistics
                                </p>
                              </div>

                              <div className="rounded-xl border border-[#E8C6CA]/40 bg-[#231926]/85 p-3.5">
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#E8C6CA] font-semibold">
                                  Class 1 · Tampered
                                </p>
                                <svg
                                  viewBox="0 0 120 70"
                                  className="w-full h-16 my-2"
                                  aria-hidden="true"
                                >
                                  <rect
                                    x="6"
                                    y="6"
                                    width="108"
                                    height="58"
                                    rx="6"
                                    fill="none"
                                    stroke="#E8C6CA"
                                    strokeOpacity="0.45"
                                  />
                                  <rect
                                    x="62"
                                    y="18"
                                    width="36"
                                    height="28"
                                    rx="3"
                                    fill="#E8C6CA"
                                    fillOpacity="0.18"
                                    stroke="#E8C6CA"
                                    strokeDasharray="3 3"
                                  />
                                </svg>
                                <p className="text-[11px] text-[#DFD6EA]/85">
                                  Inserted splice region &amp; boundary artifacts
                                </p>
                              </div>
                            </div>

                            <p className="text-[11px] text-[#B8A9C9]">
                              Conceptual illustration of CASIA 2.0 binary integrity
                              verification across 7,000+ images.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Three Architectures Fine-tuned */}
                    <div className="border-t border-[#D8B77C]/25 pt-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-[#D8B77C] font-semibold mb-3">
                        Fine-Tuned CNN Architectures
                      </p>
                      <div className="divide-y divide-white/10">
                        {splicingProject.architectures.map((arch) => {
                          const isPeak = arch === 'DenseNet201';
                          return (
                            <div
                              key={arch}
                              className={`flex items-center justify-between py-3 px-2 rounded-lg transition-colors ${
                                isPeak ? 'text-[#EBD2A3]' : 'text-[#DFD6EA]'
                              }`}
                            >
                              <span className="font-editorial text-2xl font-medium">
                                {arch}
                              </span>
                              <span className="text-xs">
                                {isPeak
                                  ? '99.42% peak (+3.1% gain)'
                                  : 'Fine-tuned baseline'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </article>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

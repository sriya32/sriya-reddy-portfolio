import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import {
  EDITORIAL_EASE,
  fadeUp,
  slideFromLeft,
  slideFromRight,
  VIEWPORT_ONCE,
} from '../animations/variants';
import {
  CONSTELLATION_EDGES,
  PROFILE,
  RESEARCH_CONSTELLATION,
} from '../data/portfolioData';
import { EditorialDivider, SectionEyebrow } from './CelestialMotion';
import { FloatingDustMotes, SunlightOverlay } from './MotionPrimitives';

const CURRENT_YEAR = new Date().getFullYear();

function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export default function ConstellationContactSection() {
  const [selectedStarId, setSelectedStarId] = useState('cv');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const selectedStar =
    RESEARCH_CONSTELLATION.find((s) => s.id === selectedStarId) ||
    RESEARCH_CONSTELLATION[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="relative bg-[#0B1221] text-[#F7F3EC] overflow-hidden">
      {/* Soft gradient transition from Deep Forest Green into Midnight Navy */}
      <div
        aria-hidden="true"
        className="h-12 bg-gradient-to-b from-[#11241F] to-[#0B1221]"
      />
      <SunlightOverlay variant="dark" />
      <FloatingDustMotes tone="gold" />

      {/* RESEARCH INTERESTS CONSTELLATION */}
      <section
        id="interests"
        aria-labelledby="interests-heading"
        className="relative z-10 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
          >
            <div>
              <SectionEyebrow
                index="Folio VII · Research Horizon"
                label="Areas of Exploration"
                theme="dark"
              />
              <h2
                id="interests-heading"
                className="font-editorial text-4xl sm:text-5xl font-medium text-[#F7F3EC] leading-tight"
              >
                Research Interests{' '}
                <span className="italic font-normal text-[#B8A9C9]">
                  Constellation
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#DFD6EA]/85">
              Fields I am actively studying and interested in exploring for future AI/ML
              research collaborations and graduate/internship inquiries—distinct from
              published output.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Celestial SVG Constellation Map */}
            <motion.div
              variants={slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="lg:col-span-7 relative"
            >
              <div className="relative w-full aspect-[16/11] rounded-3xl border border-[#D8B77C]/25 bg-[#0E172A]/80 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-label="Interactive research interests constellation map"
                >
                  <circle
                    cx="50"
                    cy="48"
                    r="36"
                    fill="none"
                    stroke="#D8B77C"
                    strokeOpacity="0.16"
                    strokeWidth="0.25"
                    strokeDasharray="1.2 1.2"
                  />
                  <circle
                    cx="50"
                    cy="48"
                    r="21"
                    fill="none"
                    stroke="#B8A9C9"
                    strokeOpacity="0.18"
                    strokeWidth="0.25"
                  />

                  {/* Constellation edges */}
                  {CONSTELLATION_EDGES.map(([fromId, toId]) => {
                    const from = RESEARCH_CONSTELLATION.find((n) => n.id === fromId);
                    const to = RESEARCH_CONSTELLATION.find((n) => n.id === toId);
                    if (!from || !to) return null;
                    const highlighted =
                      selectedStarId === fromId || selectedStarId === toId;
                    return (
                      <line
                        key={`${fromId}-${toId}`}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke={highlighted ? '#EBD2A3' : '#B8A9C9'}
                        strokeOpacity={highlighted ? 0.78 : 0.28}
                        strokeWidth={highlighted ? 0.45 : 0.25}
                      />
                    );
                  })}
                </svg>

                {/* Interactive Star Nodes */}
                {RESEARCH_CONSTELLATION.map((node) => {
                  const isSelected = node.id === selectedStarId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedStarId(node.id)}
                      onMouseEnter={() => setSelectedStarId(node.id)}
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77C] rounded-lg px-1.5 py-1"
                    >
                      <span
                        className={`flex items-center justify-center rounded-full transition-all ${
                          isSelected
                            ? 'h-5 w-5 bg-[#EBD2A3] shadow-[0_0_20px_#D8B77C] scale-110'
                            : node.primary
                            ? 'h-3.5 w-3.5 bg-[#D8B77C] shadow-[0_0_12px_rgba(216,183,124,0.65)]'
                            : 'h-3 w-3 bg-[#B8A9C9] group-hover:bg-[#EBD2A3]'
                        }`}
                      >
                        <span className="h-1 w-1 rounded-full bg-[#0B1221]" />
                      </span>
                      <span
                        className={`mt-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] sm:text-xs font-medium transition-colors ${
                          isSelected
                            ? 'bg-[#D8B77C] text-[#0B1221] font-semibold'
                            : 'bg-[#0B1221]/80 text-[#F7F3EC] border border-white/15'
                        }`}
                      >
                        {node.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Selected Node Readout + Accessible List */}
            <motion.div
              variants={slideFromRight}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="lg:col-span-5 space-y-6"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedStar.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  className="border-l-2 border-[#D8B77C] pl-5 py-1"
                >
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#D8B77C] font-semibold">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Selected Research Domain
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#F7F3EC] mt-2">
                    {selectedStar.label}
                  </h3>
                  <p className="text-sm text-[#EFE7D9]/88 mt-2 leading-relaxed">
                    {selectedStar.note}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap gap-2">
                {RESEARCH_CONSTELLATION.map((node) => {
                  const active = node.id === selectedStarId;
                  return (
                    <motion.button
                      key={node.id}
                      whileHover={{ y: -1.5 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setSelectedStarId(node.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D8B77C] text-[#0B1221] font-semibold'
                          : 'border border-[#B8A9C9]/30 bg-[#0E172A] text-[#DFD6EA] hover:border-[#D8B77C]/50'
                      }`}
                    >
                      {node.label}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CINEMATIC CLOSING CONTACT SECTION */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative z-10 pb-16 pt-6"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialDivider theme="dark" label="Correspondence" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            <div className="lg:col-span-7">
              <SectionEyebrow
                index="Folio VIII · Connect"
                label="Research & Internship Inquiries"
                theme="dark"
              />
              <h2
                id="contact-heading"
                className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F7F3EC] leading-tight mb-5"
              >
                Let’s Explore What’s Possible.
              </h2>
              <p className="text-base text-[#EFE7D9]/88 leading-relaxed max-w-xl mb-8">
                Open to AI/ML research internships, Computer Vision &amp; Medical Image
                Analysis collaborations, and research-oriented engineering roles.
              </p>

              {/* Primary Functional Action Buttons with tactile motion */}
              <div className="flex flex-wrap items-center gap-3.5">
                <motion.a
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D8B77C] px-6 py-3 text-sm font-semibold text-[#0B1221] hover:bg-[#EBD2A3] transition-colors shadow-[0_8px_24px_rgba(216,183,124,0.28)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Sriya</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  href={PROFILE.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B8A9C9]/45 bg-[#101A2E]/70 px-5 py-3 text-sm font-medium text-[#F7F3EC] hover:border-[#D8B77C] hover:text-[#EBD2A3] transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#B8A9C9]" />
                  <span>LinkedIn</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  href={PROFILE.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B8A9C9]/45 bg-[#101A2E]/70 px-5 py-3 text-sm font-medium text-[#F7F3EC] hover:border-[#D8B77C] hover:text-[#EBD2A3] transition-colors"
                >
                  <GitHubIcon className="h-4 w-4 text-[#B8A9C9]" />
                  <span>GitHub</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8B77C]/40 px-5 py-3 text-sm font-medium text-[#EBD2A3] hover:bg-[#D8B77C]/15 transition-colors"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                </motion.a>
              </div>
            </div>

            {/* Direct Verified Details Ledger */}
            <div className="lg:col-span-5 border-l-2 border-[#D8B77C]/45 pl-6 sm:pl-8 space-y-5">
              <div className="border-b border-[#D8B77C]/20 pb-3.5">
                <p className="font-editorial text-3xl text-[#EBD2A3]">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-[#B8A9C9] mt-1">{PROFILE.identity}</p>
              </div>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-2.5 text-[#F7F3EC] hover:text-[#EBD2A3] transition-colors break-all"
                  >
                    <Mail
                      className="h-4 w-4 text-[#D8B77C] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-full border border-[#D8B77C]/30 px-2.5 py-1 text-[11px] text-[#EBD2A3] hover:bg-[#D8B77C]/15 cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 text-[#EFE7D9]/90 hover:text-[#EBD2A3] transition-colors"
                >
                  <Phone
                    className="h-4 w-4 text-[#D8B77C] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.phone}</span>
                </a>

                <div className="flex items-center gap-2.5 text-[#EFE7D9]/90">
                  <MapPin
                    className="h-4 w-4 text-[#D8B77C] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Footer */}
          <footer className="mt-16 border-t border-[#D8B77C]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B8A9C9]/80">
            <p>
              © {CURRENT_YEAR} {PROFILE.name} · Computer Science &amp; Vision Research
              Portfolio
            </p>
            <p className="font-editorial italic text-sm text-[#D8B77C]/85">
              Built with React, Tailwind CSS &amp; Framer Motion
            </p>
          </footer>
        </div>
      </section>
    </div>
  );
}

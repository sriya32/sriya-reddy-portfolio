import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import {
  slideFromLeft,
  slideFromRight,
  VIEWPORT_ONCE,
} from '../animations/variants';
import { ABOUT, EDUCATION, PROFILE } from '../data/portfolioData';
import { EditorialDivider, SectionEyebrow } from './CelestialMotion';
import {
  BotanicalSprig,
  FloatingDustMotes,
  SunlightOverlay,
} from './MotionPrimitives';

export default function AboutEducationSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#F7F3EC] text-[#171B26] py-20 sm:py-24 archival-grid-light overflow-hidden"
    >
      {/* Golden sunlit beam & subtle floating motes */}
      <SunlightOverlay variant="light" />
      <FloatingDustMotes tone="light" />

      {/* Delicate swaying botanical accent */}
      <BotanicalSprig
        tone="light"
        className="absolute -left-4 top-20 h-56 w-36 opacity-20 hidden xl:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionEyebrow
          index="Folio II"
          label="Profile & Academic Foundation"
          theme="light"
        />

        {/* Balanced Two-Column Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Full Narrative & Research Interests */}
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <h2
              id="about-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-[#11241F] leading-[1.08] mb-7"
            >
              {ABOUT.heading}
            </h2>

            {/* Full Resume Summary Paragraphs */}
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.78] text-[#171B26]/90">
              {ABOUT.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:font-editorial first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#11241F]'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Unboxed Research Interests Strip */}
            <div className="mt-9 pt-6 border-t border-[#7F6377]/25">
              <div className="flex items-center gap-2 mb-3.5">
                <Sparkles className="h-4 w-4 text-[#7F6377]" aria-hidden="true" />
                <h3 className="text-xs font-technical uppercase tracking-[0.22em] font-semibold text-[#11241F]">
                  Research Interests
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {ABOUT.interests.map((interest) => (
                  <motion.span
                    key={interest}
                    whileHover={{ y: -2, scale: 1.03 }}
                    className="rounded-full border border-[#11241F]/20 bg-[#EFE7D9]/70 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#11241F] transition-colors hover:border-[#7F6377]"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Academic Identity & Education Timeline */}
          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 lg:pt-2"
          >
            {/* Unboxed hairline metadata strip */}
            <div className="pb-5 border-b border-[#7F6377]/25 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#7F6377] font-semibold">
                  Base Location
                </p>
                <p className="text-sm font-medium text-[#11241F] mt-1 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#7F6377]" aria-hidden="true" />
                  {PROFILE.location}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#7F6377] font-semibold">
                  Academic Cohort
                </p>
                <p className="text-sm font-medium text-[#11241F] mt-1">
                  IIIT Vadodara (’27)
                </p>
              </div>
            </div>

            <EditorialDivider theme="light" label="Education" />

            {/* Clean Academic Timeline */}
            <div className="relative pl-7 border-l-2 border-[#D8B77C]">
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-[#11241F] bg-[#D8B77C]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-technical uppercase tracking-[0.18em] font-semibold text-[#7F6377]">
                  <GraduationCap
                    className="h-4 w-4 text-[#11241F]"
                    aria-hidden="true"
                  />
                  Undergraduate Degree
                </span>
                <span className="rounded-full bg-[#11241F] px-3 py-1 text-xs font-medium text-[#EBD2A3]">
                  {EDUCATION.duration}
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#11241F] mt-1 leading-snug">
                {EDUCATION.institution}
              </h3>
              <p className="text-sm text-[#4A4E5C] mt-1 mb-5">
                {EDUCATION.degree}
              </p>

              <div className="border-t border-[#7F6377]/20 pt-4">
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#7F6377] font-semibold mb-3">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Relevant Coursework
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-5 gap-y-2">
                  {EDUCATION.coursework.map((course) => (
                    <div
                      key={course}
                      className="flex items-center gap-2 py-1.5 text-sm text-[#171B26] border-b border-[#7F6377]/15"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#7F6377] shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

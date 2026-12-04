import { motion } from 'framer-motion';
import { Calendar, Users } from 'lucide-react';
import {
  fadeUp,
  slideFromLeft,
  VIEWPORT_ONCE,
} from '../animations/variants';
import { POSITIONS } from '../data/portfolioData';
import { EditorialDivider, SectionEyebrow } from './CelestialMotion';
import {
  BotanicalSprig,
  FloatingDustMotes,
  SunlightOverlay,
} from './MotionPrimitives';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative bg-[#11241F] text-[#F7F3EC] py-20 sm:py-28 border-t border-[#D8B77C]/25 overflow-hidden"
    >
      <SunlightOverlay variant="dark" />
      <FloatingDustMotes tone="gold" />
      <BotanicalSprig
        tone="dark"
        className="absolute right-8 bottom-8 h-48 w-32 opacity-25 hidden lg:block"
      />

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
              index="Folio VI · Campus & Community Leadership"
              label="Positions of Responsibility"
              theme="dark"
            />
            <h2
              id="experience-heading"
              className="font-editorial text-4xl sm:text-5xl font-medium text-[#F7F3EC] leading-tight"
            >
              Academic Stewardship &amp;{' '}
              <span className="italic font-normal text-[#E8C6CA]">
                Strategic Outreach
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#DFD6EA]/85">
            Documented leadership roles at IIIT Vadodara coordinating student-faculty
            channels, workshops, and campus-wide public relations.
          </p>
        </motion.div>

        <EditorialDivider theme="dark" label="Institutional Timeline" />

        <div className="mt-12 relative pl-7 sm:pl-10 border-l border-[#D8B77C]/45 space-y-12">
          {POSITIONS.map((pos, idx) => (
            <motion.article
              key={pos.role}
              variants={slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={idx * 0.12}
              className="relative pb-6 border-b border-[#D8B77C]/18 last:border-b-0"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[35px] sm:-left-[47px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#D8B77C] bg-[#11241F]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E8C6CA]" />
              </span>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
                <div>
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#E8C6CA] font-semibold mb-1.5">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    Position 0{idx + 1}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-4xl font-medium text-[#F7F3EC]">
                    {pos.role}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B77C]/40 bg-[#D8B77C]/12 px-3.5 py-1 text-xs font-medium text-[#EBD2A3]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {pos.duration}
                  </span>
                  <span className="rounded-full bg-[#18322B] border border-[#E8C6CA]/30 px-3 py-1 text-xs text-[#E8C6CA]">
                    {pos.impactMetric}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 max-w-4xl">
                {pos.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-3 text-sm sm:text-[15.5px] leading-relaxed text-[#EFE7D9]/90"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B77C]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  VIEWPORT_ONCE,
} from '../animations/variants';
import { HIGHLIGHTS } from '../data/portfolioData';
import { EditorialDivider, SectionEyebrow } from './CelestialMotion';
import { CountUpMetric } from './MotionPrimitives';

export default function HighlightsSection() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="relative bg-[#0E172A] border-t border-[#D8B77C]/20 py-20 sm:py-24 archival-grid-dark"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <SectionEyebrow
              index="Folio I"
              label="Measurable Research Differentiators"
              theme="dark"
            />
            <h2
              id="highlights-heading"
              className="font-editorial text-3xl sm:text-5xl font-medium text-[#F7F3EC] leading-tight"
            >
              Empirical Benchmarks &amp;{' '}
              <span className="italic text-[#D8B77C] font-normal">
                Scholarly Milestones
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8A9C9]">
            Exact quantitative outcomes documented across peer-reviewed research and
            experimental evaluations—presented with full experimental scope.
          </p>
        </motion.div>

        <EditorialDivider theme="dark" label="Verified Metrics" />

        {/* Unboxed Editorial Four-Column Spread with Staggered Entrance */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0.12}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#D8B77C]/25 divide-y md:divide-y-0 md:divide-x divide-[#D8B77C]/20"
        >
          {HIGHLIGHTS.map((item) => (
            <motion.article
              key={item.id}
              variants={staggerItem}
              className="group relative flex flex-col justify-between py-7 px-5 sm:px-7 hover:bg-[#11241F]/40 transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-technical uppercase tracking-[0.22em] text-[#D8B77C]/80">
                    Achievement {item.id}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#D8B77C]/60 group-hover:bg-[#D8B77C] group-hover:shadow-[0_0_8px_#D8B77C] transition-all"
                  />
                </div>

                {/* Count-up ending strictly at exact documented value */}
                <p className="font-editorial text-5xl sm:text-[3.75rem] leading-none font-medium text-[#EBD2A3] tracking-tight mb-4">
                  <CountUpMetric target={item.metric} />
                </p>

                <h3 className="font-playfair text-lg font-medium text-[#F7F3EC] mb-2.5">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#EFE7D9]/82">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D8B77C]/15">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#B8A9C9]">
                  {item.context}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

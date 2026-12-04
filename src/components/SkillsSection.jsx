import { AnimatePresence, motion } from 'framer-motion';
import { Layers, Sparkles, Terminal } from 'lucide-react';
import { useState } from 'react';
import {
  fadeUp,
  pageTransition,
  staggerContainer,
  staggerItem,
  VIEWPORT_ONCE,
} from '../animations/variants';
import { SOFT_SKILLS, TECHNICAL_SKILLS } from '../data/portfolioData';
import { EditorialDivider, SectionEyebrow } from './CelestialMotion';

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...TECHNICAL_SKILLS.map((g) => g.category)];
  const visibleGroups =
    selectedCategory === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((g) => g.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-[#EFE7D9] text-[#171B26] py-20 sm:py-28 border-t border-[#7F6377]/20"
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
              index="Folio V · Technical & Human Craft"
              label="Capabilities Taxonomy"
              theme="light"
            />
            <h2
              id="skills-heading"
              className="font-editorial text-4xl sm:text-5xl font-medium text-[#11241F] leading-tight"
            >
              The Tools Behind the Thinking
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A4E5C]">
            Every programming language, deep-learning framework, computer vision
            domain, and engineering tool documented across research and projects—without
            arbitrary proficiency bars.
          </p>
        </motion.div>

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <motion.button
                key={cat}
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#11241F] ${
                  active
                    ? 'bg-[#11241F] text-[#EBD2A3] shadow-sm'
                    : 'border border-[#7F6377]/30 bg-[#F7F3EC] text-[#171B26] hover:border-[#11241F]/50'
                }`}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        {/* Sequential Unboxed Technical Taxonomy Columns */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.09}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10"
            >
              {visibleGroups.map((group) => (
                <motion.div
                  key={group.category}
                  variants={staggerItem}
                  className="border-t-2 border-[#11241F]/25 pt-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#7F6377]">
                        <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                        Taxonomy 0
                        {TECHNICAL_SKILLS.findIndex(
                          (t) => t.category === group.category
                        ) + 1}
                      </span>
                      <span className="text-xs font-medium text-[#4A4E5C]">
                        {group.items.length} skills
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#11241F] mb-1">
                      {group.category}
                    </h3>
                    <p className="text-xs text-[#4A4E5C] mb-5">{group.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ y: -2, scale: 1.03 }}
                        className="rounded-lg border border-[#11241F]/18 bg-[#F7F3EC] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#11241F] hover:border-[#7F6377] transition-colors"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="my-16">
          <EditorialDivider
            theme="light"
            label="Professional & Collaborative Competencies"
          />
        </div>

        {/* Unboxed Soft Skills Editorial Index */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#7F6377] mb-2">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Soft Skills
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#11241F]">
                Research Communication, Leadership &amp; Collaboration
              </h3>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#4A4E5C] leading-relaxed">
              Professional competencies inferred from documented research presentations,
              committee leadership, and peer coordination—not formal certifications.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.05}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 border-t border-[#7F6377]/25 pt-6"
          >
            {SOFT_SKILLS.map((skill) => (
              <motion.div
                key={skill.name}
                variants={staggerItem}
                className="border-b border-[#7F6377]/18 pb-4 hover:border-[#11241F]/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Layers
                    className="h-3.5 w-3.5 text-[#7F6377] shrink-0"
                    aria-hidden="true"
                  />
                  <h4 className="font-playfair text-base font-semibold text-[#11241F]">
                    {skill.name}
                  </h4>
                </div>
                <p className="text-xs leading-relaxed text-[#4A4E5C]">
                  {skill.evidence}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import { Container } from '../common/Container';
import {
  FOUNDER_PROFILES,
  BEHIND_THE_SCENES_MOMENTS,
  type BehindTheScenesMoment,
} from '../../data/aboutData';

export const FoundersAndFunSection: React.FC = () => {
  const [selectedMoment, setSelectedMoment] = useState<BehindTheScenesMoment | null>(null);

  return (
    <>
      {/* SECTION 06 — THREE FRIENDS. THREE MINDS. ONE GETUP. */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#0B0F0B] text-white border-b border-white/10">
        <Container>
          <div className="max-w-2xl mb-10 space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00C853]">
              05 / THE PEOPLE BEHIND GETUP
            </div>
            <h2 className="text-section-heading text-white">
              DIFFERENT PERSONALITIES.{' '}
              <span className="text-[#00C853]">ONE COMMON PURPOSE.</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
              We don&apos;t always think alike. We don&apos;t always agree. But we share one thing — the ambition to build something meaningful together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDER_PROFILES.map((founder, idx) => (
              <motion.div
                key={founder.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="group bg-[#121712] border border-white/10 hover:border-[#00C853]/60 rounded-2xl p-6 flex flex-col justify-between transition-all duration-150"
              >
                <div>
                  {/* Configurable Founder Placeholder Frame */}
                  <div className="aspect-[4/3] w-full rounded-xl bg-gradient-to-br from-[#1A221A] to-[#0E130E] border border-white/10 mb-5 flex flex-col items-center justify-center text-center p-4">
                    <span className="w-14 h-14 rounded-full bg-[#008000]/25 border border-[#00C853]/40 text-[#4ADE80] text-lg font-bold flex items-center justify-center mb-2">
                      {founder.number}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-neutral-400">
                      Founder Photo Slot
                    </span>
                  </div>

                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#00C853] mb-1">
                    {founder.role}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {founder.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-4">
                    {founder.description}
                  </p>
                </div>

                {/* Hover Fun Fact Reveal */}
                <div className="pt-4 border-t border-white/10 text-xs text-neutral-400 group-hover:text-[#4ADE80] transition-colors">
                  <span className="font-semibold text-white/80">Behind the scenes: </span>
                  {founder.funFact}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 07 — THE FUN SIDE OF GETUP */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-[#E2E6E2]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008000]">
                06 / BEHIND THE SCENES
              </div>
              <h2 className="text-section-heading text-[#111312]">
                WE WORK HARD. <span className="text-[#008000]">WE LAUGH HARDER.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm text-[#525A55] leading-relaxed">
              Building something with your best friends is never boring. Sometimes one person has ten ideas, another asks a hundred questions, and the third is already thinking about how to execute them.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BEHIND_THE_SCENES_MOMENTS.map((moment, idx) => (
              <motion.button
                key={moment.id}
                type="button"
                onClick={() => setSelectedMoment(moment)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
                className="group text-left bg-[#F7F9F6] hover:bg-white rounded-2xl p-6 border border-[#E2E6E2] hover:border-[#008000]/50 hover:shadow-md transition-all duration-150 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#008000]">
                      {moment.tag}
                    </span>
                    <Maximize2 className="w-3.5 h-3.5 text-[#929A92] group-hover:text-[#008000] transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-[#111312] group-hover:text-[#008000] transition-colors mb-2">
                    &ldquo;{moment.title}&rdquo;
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525A55] leading-relaxed">
                    {moment.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>

          <p className="mt-8 text-center text-xs sm:text-sm font-medium text-[#525A55]">
            Behind every serious project, there is a team that knows how to enjoy the journey.
          </p>
        </Container>
      </section>

      {/* Lightbox Modal for Moments */}
      <AnimatePresence>
        {selectedMoment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMoment(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 border border-[#E2E6E2] shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setSelectedMoment(null)}
                aria-label="Close moment preview"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F7F9F6] hover:bg-[#008000] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#008000]">
                {selectedMoment.tag}
              </span>
              <h3 className="text-xl font-bold text-[#111312] mt-2 mb-3">
                &ldquo;{selectedMoment.title}&rdquo;
              </h3>
              <p className="text-sm text-[#525A55] leading-relaxed">
                {selectedMoment.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

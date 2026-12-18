import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { COLLEGE_MEMORIES } from '../../data/aboutData';

export const CollegeMemoriesSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#0B0D0C] text-white border-b border-white/10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-10 items-end">
          <div className="lg:col-span-7 space-y-3">
          
            <h2 className="text-section-heading text-white">
              BEFORE THE BUSINESS, THERE WAS THE{' '}
              <span className="text-[#00C853]">BOND.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 text-sm text-neutral-400 leading-relaxed space-y-2">
            <p>
              Not every great idea starts in a boardroom. Sometimes it starts in a classroom, over a cup of tea, or in the middle of an overnight college assignment.
            </p>
            <p className="font-semibold text-white">
              We didn&apos;t have an office or a business plan — we had friendship, curiosity and the willingness to try.
            </p>
          </div>
        </div>

        {/* 6 Playful Dark Editorial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COLLEGE_MEMORIES.map((card, idx) => (
            <motion.div
              key={card.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
              className="group bg-[#141715] hover:bg-[#008000] rounded-2xl p-6 border border-white/10 hover:border-[#008000] transition-all duration-150"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#4ADE80] group-hover:text-white bg-[#008000]/20 group-hover:bg-white/15 px-2.5 py-1 rounded-full transition-colors">
                  {card.number}
                </span>
                <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-white transition-colors" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 group-hover:text-white/90 leading-relaxed transition-colors">
                {card.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

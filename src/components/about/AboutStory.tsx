import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import studioImg from '../../assets/images/about/agency_studio_desk_1797575618825.jpg';
import brainstormImg from '../../assets/images/about/startup_brainstorm_flatlay_1797575628365.jpg';

export const AboutStory: React.FC = () => {
  return (
    <>
      {/* SECTION 02 — WHO WE ARE (DARK — Alternating Rhythm) */}
      <section id="who-we-are" className="py-14 sm:py-16 lg:py-20 bg-[#0B0D0C] text-white border-b border-white/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-4"
            >
              <h2 className="text-section-heading text-white">
                WE ARE MORE THAN JUST A{' '}
                <span className="text-[#00C853]">DIGITAL AGENCY.</span>
              </h2>

              <div className="space-y-3 text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
                <p>
                  Getup Digital Solutions is a 360° digital growth, creative media and business solutions partner helping businesses, creators and brands build a stronger presence in the digital world.
                </p>
                <p>
                  We bring creativity, strategy, marketing, technology and production together to help businesses stand out, connect with the right audience and turn attention into meaningful opportunities.
                </p>
                <p>
                  From the first idea to the final execution, we believe in growing together.
                </p>
              </div>

              <div className="pt-2">
                <div className="inline-block rounded-xl bg-[#141715] border border-[#008000]/40 px-4 py-3 text-xs sm:text-sm font-bold tracking-wide text-[#4ADE80]">
                  YOU DREAM IT. WE BUILD IT. WE GROW IT.
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#141715] shadow-xl aspect-[16/10] group">
                <img
                  src={studioImg}
                  alt="Getup Digital Solutions creative production workspace"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* SECTION 03 — HOW IT ALL STARTED (WHITE — Alternating Rhythm) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white text-[#111312] border-b border-[#E2E6E2]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 order-2 lg:order-1"
            >
              <div className="rounded-2xl overflow-hidden border border-[#E2E6E2] bg-[#F7F8F7] shadow-sm aspect-[16/10] group">
                <img
                  src={brainstormImg}
                  alt="Three college friends brainstorming startup sketches over tea"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-6 order-1 lg:order-2 space-y-4"
            >
              

              <h2 className="text-section-heading text-[#111312]">
                EVERY BIG JOURNEY STARTS WITH A SMALL IDEA.
              </h2>

              <p className="text-sm sm:text-base font-semibold text-[#008000]">
                Three college friends. Different interests. Endless conversations. One shared dream.
              </p>

              <div className="space-y-3 text-sm text-[#525A55] leading-relaxed">
                <p>
                  Before Getup became a business, it was simply an idea between three friends. We were college students with different personalities, different interests and different ways of thinking — our days filled with assignments, exams, last-minute submissions, laughter and countless ideas.
                </p>
                <p>
                  One loved creativity and design. Another enjoyed marketing, communication and connecting with people. The third was interested in technology and building digital solutions.
                </p>
                <p>
                  At first, it was just a fun conversation. Then one question changed everything:
                </p>
              </div>

              <blockquote className="border-l-2 border-[#008000] pl-4 py-1 text-base sm:text-lg font-bold text-[#111312] tracking-tight">
                &ldquo;WHY DON&apos;T WE BUILD SOMETHING OF OUR OWN?&rdquo;
              </blockquote>

              <p className="text-xs sm:text-sm text-[#525A55]">
                That simple thought became the beginning of Getup.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
};

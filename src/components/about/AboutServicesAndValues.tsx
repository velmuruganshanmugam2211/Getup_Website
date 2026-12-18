import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../common/Container';
import { DEDICATED_SERVICES } from '../../data/servicesCatalog';
import { WHY_GETUP_POINTS } from '../../data/aboutData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const AboutServicesAndValues: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <>
      {/* SECTION 08 — WHAT WE DO (12 SERVICES — DARK BENTO STYLE MATCHING LANDING PAGE) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#0B0D0C] text-white border-b border-white/10">
        <Container>
          <div className="max-w-2xl mb-10 space-y-3">
            <h2 className="text-section-heading text-white">
              EVERYTHING YOUR BUSINESS NEEDS.{' '}
              <span className="text-[#00C853]">ONE GROWING PARTNER.</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed">
              We believe great businesses deserve more than disconnected services. Getup brings multiple digital, creative and business solutions together under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DEDICATED_SERVICES.map((service, idx) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group h-full bg-[#141715] hover:bg-[#008000] rounded-2xl p-6 border border-white/10 hover:border-[#008000] transition-all duration-100 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xl font-bold text-[#4ADE80] group-hover:text-white transition-colors">
                        {service.number}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white mb-2 uppercase">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 group-hover:text-white/90 leading-relaxed line-clamp-2 transition-colors">
                      {service.shortDescription}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 09 — WHY GETUP? (2+3 Bento Grid UI) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F4F8F4] via-[#F7FAF7] to-white border-b border-[#E2E6E2] overflow-hidden">
        <Container>
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl mx-auto text-center mb-10 sm:mb-12 space-y-2.5"
          >
            
            <h2 className="text-section-heading text-[#111312]">
              WE GROW WITH YOU.{' '}
              <span className="text-[#008000]">NOT JUST FOR YOU.</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#525A55] leading-relaxed">
              We believe every business is different. At Getup, we focus on understanding your goals and bringing the right creative and technical solutions together.
            </p>
          </motion.div>

          {/* 2 + 3 Bento Grid */}
          <div className="max-w-5xl mx-auto space-y-5">
            {/* Top Row: 2 Wide Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {WHY_GETUP_POINTS.slice(0, 2).map((pt, idx) => (
                <motion.div
                  key={pt.number}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  className="group relative bg-white rounded-2xl p-6 sm:p-7 border border-[#E2E6E2] hover:border-[#008000]/50 shadow-[0_8px_24px_-12px_rgba(17,19,18,0.08)] hover:shadow-[0_16px_32px_-12px_rgba(0,128,0,0.14)] transition-all duration-200 overflow-hidden"
                >
                  <div className="pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2 w-64 h-28 rounded-full bg-[#008000]/[0.05] blur-2xl" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base sm:text-lg font-bold text-[#111312] group-hover:text-[#008000] transition-colors">
                        {pt.title}
                      </h3>
                      <span className="text-xs font-bold text-[#008000]/60">
                        {pt.number}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#525A55] leading-relaxed max-w-sm">
                      {pt.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom Row: 3 Equal Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {WHY_GETUP_POINTS.slice(2, 5).map((pt, i) => {
                const idx = i + 2;
                return (
                  <motion.div
                    key={pt.number}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    className="group relative bg-white rounded-2xl p-6 border border-[#E2E6E2] hover:border-[#008000]/50 shadow-[0_8px_24px_-12px_rgba(17,19,18,0.08)] hover:shadow-[0_16px_32px_-12px_rgba(0,128,0,0.14)] transition-all duration-200 overflow-hidden"
                  >
                    <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-24 rounded-full bg-[#00C853]/[0.06] blur-2xl" />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-base font-bold text-[#111312] group-hover:text-[#008000] transition-colors">
                          {pt.title}
                        </h3>
                        <span className="text-xs font-bold text-[#008000]/60">
                          {pt.number}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#525A55] leading-relaxed">
                        {pt.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 10 — OUR VISION & MISSION */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F7F9F6] border-b border-[#E2E6E2]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45 }}
              className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E2E6E2]"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008000] mb-3">
                OUR VISION
              </div>
              <p className="text-lg sm:text-xl font-bold text-[#111312] leading-snug">
                To become a trusted growth partner for businesses, creators and brands by making creativity, technology and digital opportunities accessible to everyone.
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="bg-[#0B0F0B] text-white rounded-2xl p-7 sm:p-9 border border-white/10"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00C853] mb-3">
                OUR MISSION
              </div>
              <p className="text-lg sm:text-xl font-bold text-white leading-snug">
                To combine strategic thinking, creative execution and practical technology to help businesses build stronger brands, reach the right audience and grow with confidence.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
};

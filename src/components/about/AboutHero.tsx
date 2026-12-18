import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { Container } from '../common/Container';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import heroStudioImg from '../../assets/images/about/dark_architectural_corridor_motion_blur_1797575648045.jpg';

const EASE = [0.22, 1, 0.36, 1] as const;

export const AboutHero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const scrollToStory = () => {
    const el = document.getElementById('who-we-are');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[88svh] flex items-center pt-24 pb-12 md:pt-28 md:pb-16 bg-[#FCFCFB] text-[#111312] overflow-hidden border-b border-[#E2E6E2]">
      {/* Matching Landing-Page Sunlit Diagonal Beams */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          style={{
            background:
              'linear-gradient(125deg, rgba(0,128,0,0.04) 0%, rgba(255,255,255,0) 42%, rgba(0,128,0,0.03) 68%, rgba(255,255,255,0) 100%)',
          }}
          className="absolute inset-0"
        />
        <div className="absolute -top-32 left-1/4 w-[420px] h-[520px] rotate-25 bg-gradient-to-b from-[#008000]/[0.045] to-transparent blur-3xl" />
        <div className="absolute -top-20 right-1/4 w-[360px] h-[480px] rotate-25 bg-gradient-to-b from-[#111312]/[0.03] to-transparent blur-3xl" />
      </div>

      <Container className="relative z-10">
        {/* Centered Header Copy Matching Landing Page Hero */}
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="inline-flex items-center gap-2.5 bg-white border border-[#E2E6E2] rounded-full px-3.5 py-1.5 shadow-2xs mb-5"
          >
        
            <span className="text-[14px] font-semibold text-[#111312] uppercase tracking-wider">
              Getup Digital Solutions
            </span>
            <span className="text-[#D4DCD4]">|</span>
            <span className="text-[14px] text-[#008000] font-semibold">
              growwithgetup
            </span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
            className="text-[clamp(1.9rem,2.6vw+0.8rem,3.15rem)] font-bold tracking-[-0.025em] leading-[1.14] text-[#111312]"
          >
            <span className="inline-flex flex-wrap items-center justify-center gap-2">
              <span>Three Friends.</span>
              <span className="text-[#008000]">One Crazy Idea.</span>
            </span>
            <span className="block mt-1">A Journey Built to Grow.</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
            className="mt-4 text-sm sm:text-[15px] text-[#525A55] leading-relaxed max-w-xl mx-auto"
          >
            What started as a simple idea between three college friends is becoming something bigger — a creative digital growth partner built on passion, ideas and ambition.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={scrollToStory}
              className="inline-flex items-center gap-2 bg-[#111312] hover:bg-[#008000] text-white px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm transition-colors duration-150 cursor-pointer"
            >
              <span>Discover Our Story</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F7F8F7] text-[#111312] border border-[#E2E6E2] hover:border-[#008000] px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* Full-Width Modern Visual Strip + Floating Story Cards */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          className="mt-10 sm:mt-12 relative rounded-2xl overflow-hidden border border-[#E2E6E2] bg-[#0B0D0C] shadow-[0_24px_60px_-18px_rgba(17,19,18,0.22)] aspect-[16/9] sm:aspect-[21/9] max-h-[380px] w-full"
        >
          <img
            src={heroStudioImg}
            alt="Getup Digital Solutions studio"
            className="w-full h-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B08]/90 via-[#080B08]/30 to-transparent" />

          {/* Bottom Floating Info Bar */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-wrap items-end justify-between gap-4 text-white">
            <div className="space-y-1">
              
              <p className="text-sm sm:text-base font-semibold text-white">
                360° Digital Growth, Creative Media &amp; Business Solutions
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs text-neutral-300">
              <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>Erode, Tamil Nadu</span>
              </span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

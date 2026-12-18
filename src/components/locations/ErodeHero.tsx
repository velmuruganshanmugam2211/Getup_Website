import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Container } from '../common/Container';

export const ErodeHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[82svh] lg:min-h-[88svh] flex items-end pb-14 sm:pb-20 pt-32 overflow-hidden bg-[#080B08] text-white"
    >
      {/* Parallax Landscape Background */}
      <motion.div
        style={{ y: bgY }}
        initial={{ scale: 1.08, opacity: 0.75 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/assets/erode/erode-hero-landscape.jpg"
          alt="Scenic landscape of the Kaveri river in Erode, Tamil Nadu"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dark Editorial Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#060907] via-[#060907]/60 to-[#060907]/35"
      />

      <Container className="relative z-10">
        <motion.div style={{ opacity: textOpacity }} className="max-w-4xl space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-semibold text-white"
          >
            <MapPin className="w-3.5 h-3.5 text-[#4ADE80]" />
            <span>Erode, Tamil Nadu, India</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.025em] leading-[1.06] text-white"
          >
            ERODE –{' '}
            <span className="text-[#4ADE80]">The Heart of Manjal Naadu</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed max-w-2xl"
          >
            Where tradition meets enterprise, agriculture meets innovation, and
            culture creates identity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pt-4"
          >
            {/* <button
              type="button"
              onClick={scrollToPride}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/80 hover:text-[#4ADE80] transition-colors cursor-pointer"
            >
              <span>Discover Erode</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="w-4 h-4 text-[#4ADE80]" />
              </motion.span>
            </button> */}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

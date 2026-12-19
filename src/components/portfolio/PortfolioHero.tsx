import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { Container } from '../common/Container';
import { WhatsAppIcon } from '../common/BrandIcons';
import { createPortfolioWhatsAppLink } from '../../data/portfolio';

export const PortfolioHero: React.FC = () => {
  const scrollToGallery = () => {
    const el = document.getElementById('portfolio-gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-28 lg:pb-14">
      {/* Subtle editorial grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(#008000 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <Container className="relative  z-10">

        <div>
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 mb-5"
            >
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.025em] leading-[1.08] text-[#111312] mb-6"
            >
              IDEAS CREATED.{' '}
              <span className="text-[#008000]">BRANDS ELEVATED.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[#4A524D] max-w-2xl mb-9"
            >
              From scroll-stopping social media creatives to powerful brand identities
              and engaging video content, explore the creative work we&apos;ve produced
              for businesses and brands.
            </motion.p>
          </div>

        </div>

        <div className="max-w-4xl ">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
          >
            <button
              type="button"
              onClick={scrollToGallery}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#008000] px-7 py-3.5 text-[14px] font-semibold text-white shadow-sm hover:bg-[#006600] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <a
              href={createPortfolioWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4DDD4] bg-white px-7 py-3.5 text-[14px] font-semibold text-[#111312] hover:border-[#008000] hover:text-[#008000] active:scale-[0.98] transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#008000]" />
              <span>START A PROJECT</span>
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

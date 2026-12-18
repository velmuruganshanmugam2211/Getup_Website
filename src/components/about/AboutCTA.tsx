import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';

export const AboutCTA: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-20 bg-[#080B08] text-white overflow-hidden">
      {/* Subtle Green Ambient Lighting */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[280px] rounded-full bg-[#008000]/20 blur-[130px]" />

      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          
          <h2 className="text-section-heading text-white">
            YOUR BRAND COULD BE OUR NEXT{' '}
            <span className="text-[#00C853]">SUCCESS STORY.</span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl mx-auto">
            Whether you&apos;re starting something new, building your brand or taking your business to the next level, we&apos;d love to be part of your journey.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#008000] hover:bg-[#00C853] hover:text-[#080B08] text-white px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-150"
            >
              <span>LET&apos;S TALK ABOUT YOUR GROWTH</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-150"
            >
              <span>EXPLORE OUR SERVICES</span>
            </Link>
          </div>

          <div className="pt-8  space-y-1.5">
            <p className="text-xs sm:text-sm font-bold tracking-wider text-white">
              YOU DREAM IT. WE BUILD IT. WE GROW IT.
            </p>
            <p className="text-xs font-semibold text-[#00C853]">
              #growwithgetup
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

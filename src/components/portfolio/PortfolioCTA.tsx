import React from 'react';
import { Container } from '../common/Container';
import { WhatsAppIcon } from '../common/BrandIcons';
import { createPortfolioWhatsAppLink } from '../../data/portfolio';

export const PortfolioCTA: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#0B0F0B] text-white">
      <Container>
        <div className="rounded-3xl bg-gradient-to-br from-[#121913] to-[#0B0F0B] border border-[#243226] p-8 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#00C853] mb-4">
            #GROWWITHGETUP
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.14] mb-4">
            LIKE WHAT YOU SEE? LET&apos;S CREATE SOMETHING GREAT.
          </h2>
          <p className="text-[15px] sm:text-base text-[#B2BCB4] leading-relaxed max-w-2xl mx-auto mb-8">
            Your next big idea deserves great creative execution. Whether you
            need posters, branding, social media content or promotional reels,
            let&apos;s make it happen.
          </p>

          <a
            href={createPortfolioWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#008000] px-8 py-4 text-sm font-bold text-white shadow-lg hover:bg-[#009900] active:scale-[0.98] transition-all w-full sm:w-auto"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>START YOUR PROJECT ON WHATSAPP</span>
          </a>
        </div>
      </Container>
    </section>
  );
};

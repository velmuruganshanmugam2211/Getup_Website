import React from 'react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { BRAND_INFO } from '../../lib/constants';
import { WhatsAppIcon } from '../common/BrandIcons';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 bg-[#0B0D0C] text-white border-t border-white/10">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4ADE80]">
              Start a Project
            </div>
            <h2 className="text-section-heading text-white">
              Have an idea or project in mind?
            </h2>
            <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed">
              Speak with our team about your marketing, branding, video, or web development goals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button href="/contact" variant="primary" size="md" showArrow className="rounded-full">
              Get a Quote
            </Button>
            <a
              href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hi%20Getup%20Digital%20Solutions,%20I'd%20like%20to%20discuss%20a%20project`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/15 hover:border-[#00C853] px-4.5 py-2.5 rounded-full text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

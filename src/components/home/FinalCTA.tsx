import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { BRAND_INFO } from '../../lib/constants';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#F7F8F7] border-t border-[#E2E6E2]">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008000]">
              Start a Project
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111312] tracking-tight">
              Have an idea or project in mind?
            </h2>
            <p className="text-sm sm:text-base text-[#525A55] leading-relaxed">
              Speak with our team about your marketing, branding, video, or web development goals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button href="/contact" variant="primary" size="lg" showArrow className="rounded-full">
              Get a Quote
            </Button>
            <a
              href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hi%20Getup%20Digital%20Solutions,%20I'd%20like%20to%20discuss%20a%20project`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF4EA] text-[#111312] border border-[#D5DBD6] hover:border-[#008000] px-5 py-3.5 rounded-full text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

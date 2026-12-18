import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../common/Container';
import { GETUP_INSTAGRAM_URL } from '../../data/portfolio';
import { InstagramIcon } from '../common/BrandIcons';

export const InstagramShowcase: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#F7F9F6] border-y border-[#E5EAE5]">
      <Container>
        <div className="rounded-3xl bg-white border border-[#E2E6E2] p-8 sm:p-10 lg:p-12 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full  px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#008000] mb-4">
              <span>@getupdigitalsolution</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-[#111312] leading-[1.15] mb-3">
              THERE&apos;S MORE WHERE THAT CAME FROM.
            </h2>
            <p className="text-[15px] sm:text-base text-[#4A524D] leading-relaxed">
              Explore more of our creative work, latest campaigns,
              behind-the-scenes moments and brand collaborations on Instagram.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={GETUP_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#111312] px-7 py-4 text-sm font-bold text-white hover:bg-[#008000] transition-colors shadow-sm w-full sm:w-auto"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>WATCH MORE ON INSTAGRAM</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

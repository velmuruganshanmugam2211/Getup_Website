import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { FinalCTA } from '../../components/home/FinalCTA';
import { clientData } from '../../data/clientData';

export const CaseStudiesPage: React.FC = () => {
  return (
    <PageTransition>
      <main>
        <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000] mb-3.5">
                <span className="w-4 h-[1.5px] bg-[#008000]" />
                <span>Client Case Studies</span>
              </div>
              <h1 className="text-hero-display text-[#111312] mb-4">
                Real Client Engagements &{' '}
                <span className="text-[#008000]">Measured Outcomes.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
                Explore how we partner with businesses across catering, interior architecture, fitness, retail, and B2B services to build brand equity and drive measurable growth.
              </p>
            </div>
          </Container>
        </section>

        <section className="py-14 sm:py-16 bg-white">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {clientData.map((client) => (
                <div
                  key={client.id}
                  className="bg-[#F7F8F7] border border-[#E2E6E2] hover:border-[#008000]/50 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-16 h-16 rounded-xl bg-white border border-[#E2E6E2] p-2.5 flex items-center justify-center shrink-0">
                        <img
                          src={client.logo}
                          alt={client.name}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <span className="text-xs font-bold text-[#008000] bg-white border border-[#E2E6E2] px-3 py-1.5 rounded-full">
                        {client.metric}
                      </span>
                    </div>

                    <div className="text-xs font-bold uppercase tracking-wider text-[#525A55] mb-1">
                      {client.industry}
                    </div>
                    <h2 className="text-2xl font-bold text-[#111312] mb-2">
                      {client.name}
                    </h2>
                    <div className="text-sm font-semibold text-[#008000] mb-3 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{client.featuredProject}</span>
                    </div>
                    <p className="text-sm text-[#525A55] leading-relaxed mb-6">
                      {client.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E6E2] flex items-center justify-between">
                    <Button href="/contact" variant="outline" size="sm" showArrow>
                      Request Similar Campaign
                    </Button>
                    <Button href="/works" variant="text" size="sm" className="inline-flex items-center gap-1 text-xs font-semibold text-[#111312]">
                      <span>Portfolio</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <FinalCTA />
      </main>
    </PageTransition>
  );
};

export default CaseStudiesPage;

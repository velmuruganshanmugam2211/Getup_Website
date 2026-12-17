import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { ServicesCTA } from '../../components/services/ServicesCTA';
import { SERVICE_CATEGORIES, getServicesByCategory } from '../../data/servicesCatalog';

export const Services: React.FC = () => {
  return (
    <PageTransition>
      <main>
        {/* Overview Hero */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#008000] mb-4">
                <span className="w-4 h-[1.5px] bg-[#008000]" />
                <span>Our Digital Services</span>
              </div>
              <h1 className="text-hero-display text-[#111312] mb-6">
                Twelve Specialized Services Built for{' '}
                <span className="text-[#008000]">Business Growth.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#525A55] leading-relaxed max-w-3xl mb-8">
                Explore our full capabilities across Marketing & Business Growth, Creative & Media Production, Influencer & Talent Solutions, and Technology & Automation.
              </p>
              <Button href="/contact" variant="primary" size="lg" showArrow className="rounded-full">
                Get a Quote
              </Button>
            </div>
          </Container>
        </section>

        {/* 4 Categories & 12 Services */}
        <section className="py-20 bg-white">
          <Container>
            <div className="space-y-20">
              {SERVICE_CATEGORIES.map((category) => {
                const items = getServicesByCategory(category.key);
                return (
                  <div key={category.key} className="space-y-8">
                    <div className="border-b border-[#E2E6E2] pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#008000] mb-2">
                          {category.label}
                        </div>
                        <p className="text-sm sm:text-base text-[#525A55] max-w-2xl">
                          {category.description}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#525A55]">
                        {items.length} Services
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                      {items.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          className="group flex flex-col bg-white rounded-2xl border border-[#E2E6E2] hover:border-[#008000] overflow-hidden transition-all duration-300 shadow-2xs hover:shadow-lg"
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden bg-[#F7F8F7] border-b border-[#E2E6E2]">
                            <img
                              src={service.image}
                              alt={service.name}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                            />
                          </div>

                          <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                            <div>
                              <div className="flex items-center justify-between mb-2.5">
                                <span className="text-xs font-bold text-[#008000]">
                                  SERVICE {service.number}
                                </span>
                                <ArrowUpRight className="w-4 h-4 text-[#525A55] group-hover:text-[#008000] transition-colors" />
                              </div>

                              <h2 className="text-xl sm:text-2xl font-bold text-[#111312] group-hover:text-[#008000] transition-colors mb-2.5">
                                {service.name}
                              </h2>

                              <p className="text-sm text-[#525A55] leading-relaxed mb-5">
                                {service.shortDescription}
                              </p>

                              <div className="space-y-2">
                                {service.deliverables.slice(0, 3).map((item) => (
                                  <div
                                    key={item}
                                    className="flex items-center gap-2 text-xs font-medium text-[#222624]"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#008000] shrink-0" />
                                    <span>{item}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="pt-4 border-t border-[#EFF2EF] flex items-center justify-between text-sm font-semibold text-[#008000]">
                              <span>Explore Service Details</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        <ServicesCTA />
      </main>
    </PageTransition>
  );
};

export default Services;

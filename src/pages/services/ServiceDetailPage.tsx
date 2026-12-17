import React, { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  ArrowLeft,
} from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { ServicesCTA } from '../../components/services/ServicesCTA';
import {
  getDedicatedServiceBySlug,
  DEDICATED_SERVICES,
} from '../../data/servicesCatalog';
import { workData } from '../../data/workData';
import { BRAND_INFO } from '../../lib/constants';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = getDedicatedServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const relatedPortfolio = workData
    .filter((w) => service.relatedWorkCategories.includes(w.category))
    .slice(0, 3);

  const relatedServices = DEDICATED_SERVICES.filter(
    (s) => s.slug !== service.slug && s.categoryKey === service.categoryKey
  ).concat(
    DEDICATED_SERVICES.filter(
      (s) => s.slug !== service.slug && s.categoryKey !== service.categoryKey
    )
  ).slice(0, 3);

  return (
    <PageTransition>
      <main>
        {/* 1. Unique Hero Section */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="mb-6">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525A55] hover:text-[#008000] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Services</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#008000]">
                  <span className="w-4 h-[1.5px] bg-[#008000]" />
                  <span>
                    {service.categoryLabel} • SERVICE {service.number}
                  </span>
                </div>

                <h1 className="text-hero-display text-[#111312]">{service.name}</h1>

                <p className="text-base sm:text-lg text-[#525A55] leading-relaxed max-w-2xl">
                  {service.heroSummary}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    showArrow
                    className="rounded-full"
                  >
                    Get a Quote
                  </Button>
                  <a
                    href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hi%20Getup%20Digital%20Solutions,%20I%20would%20like%20to%20enquire%20about%20${encodeURIComponent(service.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white border border-[#D5DBD6] hover:border-[#008000] text-[#111312] px-5 py-3.5 rounded-full text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-[#E2E6E2] bg-white shadow-md aspect-[16/10]">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 2. Business Value Proposition */}
        <section className="py-16 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-4xl">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#008000] mb-2">
                Business Value Proposition
              </div>
              <p className="text-xl sm:text-2xl font-semibold text-[#111312] leading-snug">
                {service.valueProposition}
              </p>
            </div>
          </Container>
        </section>

        {/* 3. Problems We Solve & Solutions / Deliverables */}
        <section className="py-20 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl border border-[#E2E6E2] space-y-5">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#525A55]">
                  Challenges Addressed
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111312]">
                  Problems We Solve
                </h2>
                <ul className="space-y-3.5">
                  {service.problemsSolved.map((problem) => (
                    <li key={problem} className="flex items-start gap-3 text-sm sm:text-base text-[#525A55]">
                      <AlertCircle className="w-4 h-4 text-[#008000] shrink-0 mt-1" />
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#111312] text-white p-8 rounded-2xl border border-white/10 space-y-5">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#4ADE80]">
                  Scope & Execution
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Solutions & Deliverables
                </h2>
                <ul className="space-y-3.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* 4. Working Process */}
        <section className="py-20 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#008000] mb-2">
                Our Working Process
              </div>
              <h2 className="text-section-heading text-[#111312]">
                How We Deliver {service.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="bg-[#F7F8F7] border border-[#E2E6E2] rounded-2xl p-6"
                >
                  <div className="text-xs font-bold text-[#008000] mb-3">
                    STEP {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-[#111312] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#525A55] leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 5. Benefits of the Service */}
        <section className="py-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#008000] mb-2">
                  Key Outcomes
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111312]">
                  Benefits for Your Business
                </h2>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 gap-3.5">
                {service.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3 bg-white border border-[#E2E6E2] rounded-xl p-4 text-sm sm:text-base font-medium text-[#111312]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#008000] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* 6. Relevant Portfolio Examples (if available) */}
        {relatedPortfolio.length > 0 && (
          <section className="py-20 bg-white border-b border-[#E2E6E2]">
            <Container>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#008000] mb-2">
                    Relevant Portfolio
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#111312]">
                    Selected Work Examples
                  </h2>
                </div>
                <Link
                  to="/works"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#008000] hover:underline"
                >
                  <span>View Full Portfolio</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPortfolio.map((work) => (
                  <Link
                    key={work.id}
                    to="/works"
                    className="group bg-[#F7F8F7] border border-[#E2E6E2] hover:border-[#008000] rounded-2xl overflow-hidden transition-colors"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-white border-b border-[#E2E6E2]">
                      <img
                        src={work.image}
                        alt={work.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <div className="text-xs font-bold text-[#008000] uppercase mb-1">
                        {work.client}
                      </div>
                      <h3 className="text-base font-bold text-[#111312] group-hover:text-[#008000] transition-colors">
                        {work.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* 7. Frequently Asked Questions */}
        <section className="py-20 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#008000] mb-2">
                  Frequently Asked Questions
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111312]">
                  Questions About {service.name}
                </h2>
              </div>

              <div className="space-y-3">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="bg-white border border-[#E2E6E2] rounded-xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="font-bold text-sm sm:text-base text-[#111312]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#525A55] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#008000]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 pt-2 text-sm text-[#525A55] leading-relaxed border-t border-[#EFF2EF]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        {/* 8. Related Services */}
        <section className="py-16 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#525A55] mb-6">
              Related Services
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group p-6 rounded-2xl bg-[#F7F8F7] border border-[#E2E6E2] hover:border-[#008000] transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#008000]">
                      SERVICE {rel.number}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#525A55] group-hover:text-[#008000]" />
                  </div>
                  <h3 className="text-base font-bold text-[#111312] group-hover:text-[#008000] transition-colors mb-1.5">
                    {rel.name}
                  </h3>
                  <p className="text-xs text-[#525A55] line-clamp-2">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* 9. Strong Enquiry CTA */}
        <ServicesCTA />
      </main>
    </PageTransition>
  );
};

export default ServiceDetailPage;

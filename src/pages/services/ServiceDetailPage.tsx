import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import {
  getDedicatedServiceBySlug,
  DEDICATED_SERVICES,
  WHY_CHOOSE_GETUP_PDF,
} from '../../data/servicesCatalog';
import { ServiceBreadcrumb } from '../../components/services/ServiceBreadcrumb';
import { WhatsAppCTA } from '../../components/services/WhatsAppCTA';
import {
  DownloadServiceProfile,
  DownloadServiceProfileButton,
} from '../../components/services/DownloadServiceProfile';
import { NotFoundPage } from '../not-found';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = getDedicatedServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedServices = service.relatedSlugs
    .map((relSlug) => DEDICATED_SERVICES.find((s) => s.slug === relSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <PageTransition>
      <main>
        {/* SECTION 01 & 02 — BREADCRUMBS & SERVICE HERO */}
        <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <ServiceBreadcrumb currentService={service.name} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000]">
                  <span className="w-4 h-[1.5px] bg-[#008000]" />
                  <span>
                    SERVICE {service.number} • {service.categoryLabel}
                  </span>
                </div>

                <h1 className="text-hero-display text-[#111312]">{service.name}</h1>

                <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
                  {service.heroSummary}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <WhatsAppCTA serviceName={service.name} label="Book Now" />
                  <DownloadServiceProfileButton label="Download Service Profile" />
                </div>
              </div>

              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-5"
              >
                <div className="rounded-2xl overflow-hidden border border-[#E2E6E2] bg-white shadow-sm aspect-[4/3] p-6 flex items-center justify-center">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* SECTION 03 — ABOUT THIS SERVICE */}
        <section className="py-12 sm:py-14 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-3xl space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000]">
                About This Service
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#111312] leading-snug">
                {service.valueProposition}
              </h2>
              <p className="text-sm text-[#525A55] leading-relaxed">
                {service.shortDescription}
              </p>
            </div>
          </Container>
        </section>

        {/* SECTION 04 — WHAT WE OFFER (ALL PDF DELIVERABLES) */}
        <section className="py-14 sm:py-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 sm:p-7 rounded-2xl border border-[#E2E6E2] space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525A55]">
                  Challenges Addressed
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#111312]">
                  Problems We Solve
                </h2>
                <ul className="space-y-3">
                  {service.problemsSolved.map((problem) => (
                    <li key={problem} className="flex items-start gap-3 text-sm text-[#525A55]">
                      <AlertCircle className="w-4 h-4 text-[#008000] shrink-0 mt-0.5" />
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#111312] text-white p-6 sm:p-7 rounded-2xl border border-white/10 space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
                  Scope &amp; Deliverables
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  What We Offer
                </h2>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* SECTION 05 — OUR WORKING PROCESS */}
        <section className="py-14 sm:py-16 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-2xl mb-10">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000] mb-2">
                Our Working Process
              </div>
              <h2 className="text-section-heading text-[#111312]">
                How We Deliver {service.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="bg-[#F9FAF9] rounded-2xl p-5 border border-[#E2E6E2] flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-[#008000] mb-2.5">
                      {step.step}
                    </div>
                    <h3 className="text-sm font-bold text-[#111312] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#525A55] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* SECTION 06 — WHY CHOOSE GETUP? & FAQs */}
        <section className="py-14 sm:py-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 bg-white p-6 sm:p-7 rounded-2xl border border-[#E2E6E2] space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000]">
                  Why Choose Getup?
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#111312]">
                  Built Around Practical Business Outcomes
                </h2>
                <ul className="space-y-3">
                  {WHY_CHOOSE_GETUP_PDF.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-[#525A55]">
                      <CheckCircle2 className="w-4 h-4 text-[#008000] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000]">
                  Common Questions
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#111312] mb-3">
                  Frequently Asked Questions
                </h2>
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-[#E2E6E2] bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 p-4 text-left font-semibold text-sm text-[#111312] hover:text-[#008000] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#008000]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs sm:text-sm text-[#525A55] leading-relaxed border-t border-[#EFF2EF] pt-3">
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

        {/* SECTION 07 — DOWNLOAD COMPLETE SERVICE PROFILE */}
        <DownloadServiceProfile />

        {/* SECTION 08 — RELATED SERVICES */}
        <section className="py-14 sm:py-16 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000] mb-1.5">
                  Complementary Capabilities
                </div>
                <h2 className="text-section-heading text-[#111312]">
                  Related Services
                </h2>
              </div>
              <Link
                to="/services"
                className="text-xs font-semibold text-[#008000] hover:underline"
              >
                Explore all 12 services →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group bg-[#F9FAF9] hover:bg-white rounded-2xl p-5 border border-[#E2E6E2] hover:border-[#008000]/50 hover:shadow-md transition-all duration-150 flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] w-full rounded-xl bg-white border border-[#E2E6E2] overflow-hidden mb-4 p-4 flex items-center justify-center">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        loading="lazy"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="text-[11px] font-semibold text-[#008000] mb-1">
                      SERVICE {rel.number}
                    </div>
                    <h3 className="text-base font-bold text-[#111312] group-hover:text-[#008000] transition-colors mb-1.5">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-[#525A55] leading-relaxed line-clamp-2">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E2E6E2] inline-flex items-center gap-1.5 text-xs font-semibold text-[#111312] group-hover:text-[#008000]">
                    <span>View Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* SECTION 09 — FINAL CTA */}
        <section className="py-14 sm:py-16 bg-[#0B0D0C] text-white">
          <Container>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4ADE80]">
                  {service.name}
                </div>
                <h2 className="text-section-heading text-white">
                  READY TO GET STARTED?
                </h2>
                <p className="text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
                  Tell us what you need. Let&apos;s discuss the right solution for your business.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <WhatsAppCTA serviceName={service.name} label="BOOK NOW" />
                <Button
                  href="/services"
                  variant="outline"
                  size="md"
                  className="rounded-full !border-white/20 !text-white hover:!border-[#00C853] hover:!text-[#00C853] hover:!bg-white/[0.04]"
                >
                  EXPLORE OTHER SERVICES
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </PageTransition>
  );
};

export default ServiceDetailPage;

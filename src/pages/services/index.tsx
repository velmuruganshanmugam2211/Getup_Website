import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { DEDICATED_SERVICES } from '../../data/servicesCatalog';
import { WhatsAppCTA } from '../../components/services/WhatsAppCTA';
import {
  DownloadServiceProfile,
  DownloadServiceProfileButton,
} from '../../components/services/DownloadServiceProfile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const Services: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <PageTransition>
      <main>
        {/* Services Landing Hero */}
        <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-3xl">
              <h1 className="text-hero-display text-[#111312] mb-4">
                EVERYTHING YOUR BUSINESS NEEDS.{' '}
                <span className="text-[#008000]">ONE GROWING PARTNER.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl mb-6">
                From building your brand to reaching the right audience, creating powerful content and streamlining your business, Getup brings the right solutions together to help you grow.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <WhatsAppCTA
                  serviceName="360° Digital Growth & Business Solutions"
                  label="Enquire Now"
                />
                <DownloadServiceProfileButton label="Download Service Profile" />
              </div>
            </div>
          </Container>
        </section>

        {/* All 12 Services Grid */}
        <section className="py-14 sm:py-16 bg-white">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DEDICATED_SERVICES.map((service, idx) => (
                <motion.article
                  key={service.slug}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                  className="group bg-[#F9FAF9] hover:bg-white  hover:border-[#008000]/60 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-150 hover:shadow-md"
                >
                  <div>
          
                    {/* Original Extracted PDF Illustration */}
                    <Link
                      to={`/services/${service.slug}`}
                      className="block aspect-[4/3] w-full rounded-xl bg-white overflow-hidden mb-5 p-4 flex items-center justify-center"
                    >
                      <img
                        src={service.image}
                        alt={service.name}
                        loading="lazy"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 ease-out"
                      />
                    </Link>

                    {/* Title & Short Description */}
                    <Link to={`/services/${service.slug}`}>
                      <h2 className="text-base sm:text-lg font-bold text-[#111312] group-hover:text-[#008000] transition-colors mb-2 leading-snug">
                        {service.name}
                      </h2>
                    </Link>
                    <p className="text-xs sm:text-sm text-[#525A55] leading-relaxed mb-4">
                      {service.shortDescription}
                    </p> 
                  </div>

                  {/* Card CTAs: View Details & Enquire Now */}
                  <div className="pt-4 border-t border-[#E2E6E2] flex items-center justify-between gap-2.5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111312] hover:text-[#008000] transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <WhatsAppCTA
                      serviceName={service.name}
                      label="Enquire Now"
                      size="sm"
                    />
                  </div>
                </motion.article>
              ))}
            </div>
          </Container>
        </section>

        {/* Dedicated Services PDF Download Section */}
        <DownloadServiceProfile
          headline="EXPLORE EVERYTHING WE OFFER."
          description="Discover all the ways Getup can help your business grow. Download our complete service profile."
          buttonLabel="DOWNLOAD OUR SERVICE PROFILE"
        />
      </main>
    </PageTransition>
  );
};

export default Services;

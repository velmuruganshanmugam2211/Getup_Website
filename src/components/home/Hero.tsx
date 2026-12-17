import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { BRAND_INFO } from '../../lib/constants';
import heroDashboardImg from '../../assets/images/hero/dashboard_metrics.png';

const ENTERPRISE_EASE = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-white border-b border-[#E2E6E2] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Business Value & Conversion Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: ENTERPRISE_EASE }}
              className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#008000]"
            >
              <span className="w-4 h-[1.5px] bg-[#008000]" />
              <span>Digital Marketing, Branding & Web Engineering</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: ENTERPRISE_EASE }}
              className="text-hero-display text-[#111312]"
            >
              Strategic Digital Growth for{' '}
              <span className="text-[#008000]">Ambitious Businesses.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: ENTERPRISE_EASE }}
              className="text-base sm:text-lg text-[#525A55] max-w-2xl leading-relaxed font-normal"
            >
              Getup Digital Solutions partners with growing businesses to build credible brand identities, run performance-focused Meta and Google ad campaigns, produce commercial video, and engineer high-converting websites.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: ENTERPRISE_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Button href="/contact" variant="primary" size="lg" showArrow>
                Get a Free Consultation
              </Button>
              <Button href="/works" variant="outline" size="lg" showArrow arrowType="up-right">
                Explore Our Work
              </Button>
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#111312] hover:text-[#008000] px-3 py-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#008000]" />
                <span>{BRAND_INFO.phoneFormatted}</span>
              </a>
            </motion.div>

            {/* Operational Commitments */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="pt-4 border-t border-[#E2E6E2] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-[#525A55] font-medium"
            >
              {[
                'Transparent Ad Spend & Reporting',
                'Dedicated Strategy & Creative Team',
                'Built for Lead Generation',
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008000] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Clean Editorial Showcase */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: ENTERPRISE_EASE }}
              className="rounded-2xl overflow-hidden border border-[#E2E6E2] bg-[#F7F8F7] shadow-lg"
            >
              <div className="px-4 py-2.5 bg-white border-b border-[#E2E6E2] flex items-center justify-between">
                <span className="text-xs font-medium text-[#525A55] uppercase tracking-wider">
                  Performance & Brand Execution
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#008000]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                <img
                  src={heroDashboardImg}
                  alt="Getup Digital Solutions campaign performance and web architecture"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-4 py-3 bg-white border-t border-[#E2E6E2] flex items-center justify-between text-xs text-[#525A55] font-medium">
                <span>Erode, Tamil Nadu • Regional & National</span>
                <span className="font-semibold text-[#111312]">Full-Service Agency</span>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
};

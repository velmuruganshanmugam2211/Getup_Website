import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Container } from '../common/Container';
import { cn } from '../../lib/utils';

const CONTACT_FAQS = [
  {
    question: 'How soon will I receive a response?',
    answer:
      'Our team usually responds within 24 business hours. For faster support, you can message us directly on WhatsApp.',
  },
  {
    question: 'Do you provide free consultations?',
    answer:
      'Yes, we offer an initial discovery consultation to understand your business goals, target audience, and recommend the right digital solutions.',
  },
  {
    question: 'What services can Getup Digital Solutions help with?',
    answer:
      'We provide 360° digital growth solutions including website & web application development, digital marketing, paid ads, influencer marketing, video production, and branding.',
  },
  {
    question: 'Do you work with businesses outside Erode?',
    answer:
      'Yes. While our office is based in Erode, Tamil Nadu, we collaborate remotely with businesses across India and internationally.',
  },
];

export const ContactMapAndFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-14 sm:py-20 bg-[#F7F9F6] border-t border-[#EFF2EF]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Full-Fill Interactive Map Card */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full h-full min-h-[320px] lg:min-h-[360px] rounded-2xl overflow-hidden bg-white border border-[#E2E6E2] shadow-sm">
              <iframe
                title="Getup Digital Solutions — Erode, Tamil Nadu"
                src="https://maps.google.com/maps?q=Erode%2C%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 block"
              />
            </div>
          </div>

          {/* Right Column: Frequently Asked Questions */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111312] tracking-tight mb-6">
              Frequently Asked Questions
            </h2>

            <div className="divide-y divide-[#E2E6E2] border-t border-b border-[#E2E6E2]">
              {CONTACT_FAQS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={faq.question} className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span
                        className={cn(
                          'text-sm sm:text-base font-bold transition-colors',
                          isOpen
                            ? 'text-[#008000]'
                            : 'text-[#111312] group-hover:text-[#008000]'
                        )}
                      >
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 shrink-0 transition-transform duration-200',
                          isOpen
                            ? 'rotate-180 text-[#008000]'
                            : 'text-[#525A55] group-hover:text-[#008000]'
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-sm text-[#4A524D] leading-relaxed pr-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

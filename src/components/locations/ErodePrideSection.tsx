import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { ERODE_PRIDE_ITEMS } from '../../data/erodeShowcaseData';

export const ErodePrideSection: React.FC = () => {
  return (
    <section
      id="erode-pride"
      className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#EFF2EF]"
    >
      <Container>
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="h-[2px] w-6 bg-[#008000]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#008000]">
              ERODE&apos;S PRIDE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111312] leading-[1.12] mb-3.5">
            Explore Its <span className="text-[#008000]">Identity.</span>
          </h2>
          <p className="text-[15px] sm:text-base text-[#4A524D] leading-relaxed">
            From GI-tagged turmeric and handwoven Bhavani Jamakkalam to
            thriving textile enterprises and fertile river plains, Erode carries
            a legacy built by generations of hard work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {ERODE_PRIDE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
              className="group rounded-2xl overflow-hidden bg-[#F7F9F6] border border-[#E2E6E2] hover:border-[#008000] hover:bg-white hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(0,128,0,0.14)] transition-all duration-200 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0F0B]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-black/65 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold tracking-wider text-white">
                  {item.number}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#008000] mb-1.5">
                  {item.subtitle}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#111312] group-hover:text-[#008000] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4A524D] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
};

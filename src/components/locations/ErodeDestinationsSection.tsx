import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { ERODE_FAMOUS_PLACES } from '../../data/erodeShowcaseData';

export const ErodeDestinationsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#0B0F0B] text-white border-b border-white/10">
      <Container>
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.12] mb-3.5">
            Landmarks of <span className="text-[#4ADE80]">Faith, Nature &amp; Heritage.</span>
          </h2>
          <p className="text-[15px] sm:text-base text-neutral-300 leading-relaxed">
            Explore the timeless temples, river confluences, dams, and green
            sanctuaries that define Erode district.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ERODE_FAMOUS_PLACES.map((place, idx) => (
            <motion.article
              key={place.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: (idx % 4) * 0.06 }}
              className="group rounded-2xl overflow-hidden bg-[#131914] border border-white/10 hover:border-[#00C853]/60 transition-all duration-200 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080B08]">
                <img
                  src={place.image}
                  alt={place.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-base font-bold text-white group-hover:text-[#4ADE80] transition-colors mb-2 leading-snug">
                  {place.name}
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed">
                  {place.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
};

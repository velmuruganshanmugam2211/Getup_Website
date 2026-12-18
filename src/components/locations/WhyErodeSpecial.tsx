import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { WHY_ERODE_HIGHLIGHTS } from '../../data/erodeShowcaseData';

export const WhyErodeSpecial: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#F7F9F6] border-b border-[#E2E6E2]">
      <Container>
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="h-[2px] w-6 bg-[#008000]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#008000]">
              WHY ERODE IS SPECIAL
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111312] tracking-tight">
            Erode is not just our location.{' '}
            <span className="text-[#008000]">It is our identity and our pride.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_ERODE_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-2xl bg-white border border-[#E2E6E2] hover:border-[#008000] p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_-10px_rgba(0,128,0,0.14)]"
            >
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#008000] mb-2">
                0{idx + 1}
              </span>
              <h3 className="text-xl font-bold text-[#111312] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#4A524D] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Container } from '../common/Container';

interface PartnerHighlight {
  initials: string;
  avatarBg: string;
  name: string;
  industry: string;
  summary: string;
}

const PARTNER_HIGHLIGHTS: PartnerHighlight[] = [
  {
    initials: 'VI',
    avatarBg: 'bg-[#008000]',
    name: 'Vigneshwara Interiors',
    industry: 'Interior Architecture & Design',
    summary:
      'Targeted Meta ad campaigns and portfolio showcases built to attract high-intent residential and commercial interior enquiries.',
   
  },
  {
    initials: 'SB',
    avatarBg: 'bg-[#1D6F42]',
    name: 'Shivani Boutique',
    industry: 'Apparel & Lifestyle',
    summary:
      'Instagram shop curation, organic viral Reels production, and conversion-focused ad funnels driving consistent D2C orders.',
   
  },
  {
    initials: 'EG',
    avatarBg: 'bg-[#2E7D32]',
    name: 'Exterime Gym',
    industry: 'Fitness & Performance',
    summary:
      'High-energy transformation Reels and geo-targeted local membership campaigns engineered for steady walk-ins and sign-ups.',
  },
];

export const ReviewsSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#0B0D0C] text-white border-b border-white/10">
      <Container>
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="max-w-2xl mx-auto text-center mb-10 sm:mb-12"
        >
          <h2 className="text-section-heading text-white mb-3">
            Real brands. Real results.
          </h2>
          <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed">
            How our partner businesses grow their enquiries, orders, and brand visibility with Getup Digital Solutions.
          </p>
        </motion.div>

        {/* 3-Column Dark Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {PARTNER_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease: 'easeOut' }}
              className="bg-[#141715] border border-white/10 hover:border-[#00C853]/45 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150"
            >
              <div>
                {/* 5-Star Accent Row + Outcome Pill */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-1" aria-label="5 out of 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]"
                      />
                    ))}
                  </div>
                </div>

                {/* Partner Summary */}
                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  {item.summary}
                </p>
              </div>

              {/* Brand Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div
                  className={`w-9 h-9 rounded-full ${item.avatarBg} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-neutral-400 truncate">
                    {item.industry}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

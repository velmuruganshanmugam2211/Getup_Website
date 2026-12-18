import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Palette, Target, Clock, TrendingUp } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';

const ADVANTAGE_PILLARS = [
  {
    number: '01',
    tag: 'Creative Excellence',
    title: 'Arresting Brand Visuals & Video Formats',
    description:
      'In a crowded feed, generic creatives are ignored. We produce high-retention Reels, commercial shoots, and cohesive brand kits that build immediate trust.',
    points: ['High-retention Reels & ad hooks', 'Cohesive brand identity systems'],
    Icon: Palette,
  },
  {
    number: '02',
    tag: 'Precision Targeting',
    title: 'Accountable Paid Media & Zero Wasted Spend',
    description:
      'We manage ad budgets with strict discipline—pairing geo-targeted audiences and pixel tracking with continuous A/B creative testing.',
    points: ['100% client ad-account ownership', 'Structured A/B hook & audience testing'],
    Icon: Target,
  },
  {
    number: '03',
    tag: 'Agile Turnaround',
    title: '48-Hour Onboarding & Campaign Launches',
    description:
      'Speed matters when seasonal windows open. Our streamlined production workflow gets your campaigns and creatives live without administrative lag.',
    points: ['Onboarding in under 2 business days', 'Direct access to your execution leads'],
    Icon: Clock,
  },
  {
    number: '04',
    tag: 'Growth Partnership',
    title: 'Transparent Reporting & Compounding Scale',
    description:
      'We operate as your extended growth team—reviewing weekly metrics, refining conversion funnels, and scaling winning campaigns month over month.',
    points: ['Weekly transparent performance audits', 'Unified marketing, video & web execution'],
    Icon: TrendingUp,
  },
];

export const WhyGetup: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-[#E2E6E2]">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-5">
          <div className="max-w-2xl">
            <h2 className="text-section-heading text-[#111312]">
              Built Different. <span className="text-[#008000]">Engineered for Growth.</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#525A55] leading-relaxed">
              We eliminate agency bloat—no generic templates, no hidden markups, and no vanity metrics disconnected from real business enquiries.
            </p>
          </div>

          <Button
            href="/contact"
            variant="outline"
            size="sm"
            showArrow
            className="rounded-full shrink-0"
          >
            Why Partner With Us
          </Button>
        </div>

        {/* Clean 2x2 Enterprise Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ADVANTAGE_PILLARS.map((pillar, idx) => {
            // const Icon = pillar.Icon;
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group bg-[#F7F8F7] hover:bg-[#F7FBF7] rounded-2xl p-6 sm:p-7 border border-[#E2E6E2] hover:border-[#008000] hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(0,128,0,0.16)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#008000]">
                        {pillar.tag}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#8B968F] group-hover:text-[#008000] transition-colors">{pillar.number}</span>
                  </div>

                  <h3 className="text-lg sm:text-[19px] font-semibold text-[#111312] group-hover:text-[#008000] transition-colors mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#525A55] leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pillar.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#222624]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#008000] shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { TrendingUp, Users, Eye, Award, CheckCircle2 } from 'lucide-react';
import { Button } from '../common/Button';

export const ResultsSection: React.FC = () => {
  const metrics = [
    {
      value: '4.2x',
      label: 'Client Inquiries',
      description: 'Targeted lead generation funnels built for regional architecture and service brands.',
      icon: Users,
      highlight: true
    },
    {
      value: '2.8L+',
      label: 'Festive Reach',
      description: 'Multi-platform seasonal promotional reach across regional brand campaigns.',
      icon: Eye,
      highlight: false
    },
    {
      value: '100%',
      label: 'Ad Spend Transparency',
      description: 'Direct client ownership of Meta and Google Ads accounts with weekly reporting.',
      icon: TrendingUp,
      highlight: true
    },
    {
      value: '7+',
      label: 'Active Brand Partners',
      description: 'Growing businesses relying on Getup Digital for consistent monthly scale.',
      icon: Award,
      highlight: false
    }
  ];

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#111111] text-white relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#008000]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#008000]/10 rounded-full blur-3xl pointer-events-none" />

      <Container>
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 ">
          <div className="max-w-2xl">
            <h2 className="text-section-heading text-white">
              Real Campaign Proof.{' '}
              <span className="text-[#00C853]">Measurable Revenue.</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-neutral-400 leading-relaxed">
              We track real business outcomes — foot traffic, inquiries, purchases, and brand recall — not vanity metrics.
            </p>
          </div>

          <div className="mt-5 md:mt-0">
            <Button href="/works" variant="outline" size="sm" className="!border-neutral-700 !text-white hover:!border-[#008000]" showArrow arrowType="up-right">
              Explore Our Portfolio
            </Button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`p-6 rounded-2xl border transition-all duration-300 relative group overflow-hidden flex flex-col justify-between ${
                  metric.highlight
                    ? 'bg-neutral-900/95 border-[#008000]/50 shadow-xl shadow-[#008000]/10 hover:border-[#00C853]'
                    : 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-neutral-800 group-hover:bg-[#008000] group-hover:text-white transition-colors flex items-center justify-center text-[#00C853] border border-neutral-700">
                      <Icon className="w-5 h-5" />
                    </div>
                  
                  </div>

                  <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1.5 group-hover:text-[#00C853] transition-colors">
                    {metric.value}
                  </div>

                  <h3 className="text-base font-bold text-neutral-200 mb-2">
                    {metric.label}
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {metric.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-800/80 flex items-center text-[11px] text-neutral-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00C853] mr-1.5 shrink-0" />
                  <span>Meta Ads Manager Verified</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

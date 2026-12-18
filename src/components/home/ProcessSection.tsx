import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Business Requirement Analysis',
    description:
      'We conduct a detailed analysis of your business goals, target audience, current digital presence, and project requirements to create a clear, results-oriented roadmap.',
  },
  {
    number: '02',
    title: 'Market & Competitor Research',
    description:
      'Detailed analysis of industry trends, regional competitors, and audience behaviour to build a focused digital marketing and positioning strategy.',
  },
  {
    number: '03',
    title: 'Strategy & Creative Blueprint',
    description:
      'Structuring channel plans, brand visuals, video scripts, and website wireframes aligned with your customer acquisition goals.',
  },
  {
    number: '04',
    title: 'Production, Ads & Web Execution',
    description:
      'Our team launches targeted Meta and Google ad campaigns, shoots and edits commercial Reels, and builds fast, conversion-focused web platforms.',
  },
  {
    number: '05',
    title: 'Optimization & Transparent Reporting',
    description:
      'Continuous A/B creative testing, bid optimization, and clear weekly reporting so you always see real reach, leads, and return on spend.',
  },
];

export const ProcessSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#0B0D0C] text-white border-b border-white/10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Sticky Heading & CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4ADE80]">
              OUR PROCESS
            </div>

            <h2 className="text-section-heading text-white">
              Structured workflows for impactful results
            </h2>

            <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed max-w-md">
              A proven and strategic process focused on quality, efficiency, and measurable business growth.
            </p>

            <div className="pt-1">
              <Button href="/services" variant="primary" size="md" className="rounded-full">
                Our Services
              </Button>
            </div>
          </div>

          {/* Right Column: Vertical Timeline with Scroll Progress */}
          <div ref={timelineRef} className="lg:col-span-7 relative pl-14 sm:pl-16 space-y-9">
            {/* Background Track Line — perfectly centered through w-10 / sm:w-12 circles at left-0 */}
            <div
              aria-hidden="true"
              className="absolute left-5 sm:left-6 -translate-x-1/2 top-5 bottom-8 w-[2px] bg-white/10"
            />

            {/* Animated Green Progress Line */}
            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { scaleY: lineScaleY }}
              className="absolute left-5 sm:left-6 -translate-x-1/2 top-5 bottom-8 w-[2px] bg-[#00C853] origin-top"
            />

            {PROCESS_STEPS.map((step, idx) => {
              return (
                <motion.div
                  key={step.number}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="relative"
                >
                  {/* Number Circle Node */}
                  <div className="absolute -left-14 sm:-left-16 top-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#141715] border border-white/15 shadow-xs flex items-center justify-center text-xs sm:text-sm font-bold text-[#4ADE80]">
                    {step.number}
                  </div>

                  {/* Step Content */}
                  <div className="space-y-3 pt-1">
                    <h3 className="text-lg sm:text-[19px] font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl">
                      {step.description}
                    </p>
                    <div className="pt-1">
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

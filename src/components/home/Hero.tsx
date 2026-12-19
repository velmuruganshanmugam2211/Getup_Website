import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { HeroEnterpriseBackground } from './HeroEnterpriseBackground';

const ENTERPRISE_EASE = [0.22, 1, 0.36, 1] as const;

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

/**
 * 60fps smooth count-up updating DOM textContent directly without React re-renders.
 */
const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  duration = 5500,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (shouldReduceMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    if (!isInView) return;

    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth, extended quadratic ease-out for a long visible roll
      const eased = 1 - Math.pow(1 - progress, 2);
      const current = Math.round(eased * target);
      el.textContent = `${current}${suffix}`;

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, shouldReduceMotion, target, suffix, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {shouldReduceMotion ? `${target}${suffix}` : `0${suffix}`}
    </span>
  );
};

const HERO_CAPABILITIES = [
  'Website & Web Apps',
  'Digital Marketing',
  'Paid Advertising',
  'Influencer Marketing',
  'Content Creation',
  'Video Editing & Reels',
  'Brand Identity',
  'Business Automation',
];

const HERO_STATS = [
  { target: 15, suffix: '+', label: 'Digital Service' },
  { target: 50, suffix: '+', label: 'Content Creations' },
  { target: 20, suffix: '+', label: ' Influencer Collaborations' },
  { target: 100, suffix: '%', label: 'Trust & Transparency' },
];

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[82svh] lg:min-h-[86svh] flex items-center pt-24 pb-14 md:pt-28 md:pb-16 bg-[#040705] text-white overflow-hidden">
      {/* MNC-Level Full-Canvas Kinetic Background */}
      <HeroEnterpriseBackground />

      <Container className="relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Refined, Balanced Headline Size */}
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="text-[clamp(1.55rem,2.4vw+0.8rem,2.875rem)] font-bold uppercase tracking-[-0.02em] leading-[1.15] text-white"
          >
            {/* <span className="block text-[#00C853]">WE DON'T JUST BUILD BRANDS</span>
            <span className="block text-white mt-1">WE BUILD BUSINESS GROWTH</span> */}
            <span className="block text-[#00C853]">WE BUILD YOUR BRAND, BOOST YOUR PRESENCE</span>
            <span className="block text-white mt-1">AND DRIVE YOUR BUSINESS FORWARD</span>
          </motion.h2>

          {/* Concise Capability Strip */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: ENTERPRISE_EASE }}
            className="mt-4 text-sm sm:text-base text-neutral-300 font-medium tracking-wide"
          >
            Marketing • Creative • Technology • Influencers
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: ENTERPRISE_EASE }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Button
              href="/contact"
              variant="primary"
              size="md"
              showArrow
              className="rounded-full shadow-[0_8px_24px_rgba(0,128,0,0.4)]"
            >
              Get a Quote
            </Button>
            <Button
              href="/works"
              variant="outline"
              size="md"
              className="rounded-full !bg-white/[0.04] !border-white/20 !text-white hover:!border-[#00C853] hover:!text-[#00C853]"
            >
              View Our Work
            </Button>
          </motion.div>

          {/* Divider + Smooth Slow-Rolling Number Counters */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: ENTERPRISE_EASE }}
            className="mt-10 pt-8  grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    duration={5500}
                  />
                </div>
                <div className="text-xs text-neutral-400 mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Slow Continuous Enterprise Capability Ticker */}
          <div
            className="mt-10 max-w-3xl mx-auto overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            }}
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { x: ['-50%', '0%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="flex w-max items-center gap-6 py-2 text-[11px] uppercase tracking-[0.16em] text-neutral-400 font-semibold will-change-transform"
            >
              {[...HERO_CAPABILITIES, ...HERO_CAPABILITIES].map((item, idx) => (
                <span key={`${item}-${idx}`} className="inline-flex items-center gap-6 shrink-0">
                  <span className="hover:text-[#4ADE80] transition-colors">{item}</span>
                  <span className="w-1 h-1 rounded-full bg-[#00C853]/70" />
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
};

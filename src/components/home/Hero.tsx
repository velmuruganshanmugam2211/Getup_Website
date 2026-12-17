import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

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
  duration = 2000,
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
      // Smooth quartic ease-out
      const eased = 1 - Math.pow(1 - progress, 4);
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

const HERO_STATS = [
  { target: 12, suffix: '+', label: 'Core services' },
  { target: 7, suffix: '+', label: 'Active brand partners' },
  { target: 48, suffix: 'h', label: 'Launch turnaround' },
  { target: 100, suffix: '%', label: 'Ad spend transparency' },
];

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] flex items-center pt-28 pb-16 md:pt-32 md:pb-20 bg-[#050605] text-white overflow-hidden">
      {/* Studio-Lit Folded Architectural Facet Background (#008000 / #00C853) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bgBase" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#080A09" />
              <stop offset="50%" stopColor="#050605" />
              <stop offset="100%" stopColor="#070908" />
            </linearGradient>

            <linearGradient id="satinDark1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B1F1D" stopOpacity="0.65" />
              <stop offset="60%" stopColor="#0C0F0D" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#050605" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="satinDark2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E2320" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#050605" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="greenTopLeft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00C853" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#008000" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#031206" stopOpacity="0.1" />
            </linearGradient>

            <linearGradient id="greenBottomLeft" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#00E676" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#008000" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#031206" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="greenTopRight" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00E676" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#008000" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#041207" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#bgBase)" />

          {/* Subtle Dark Folded Satin Planes */}
          <polygon points="0,120 420,900 0,900" fill="url(#satinDark1)" />
          <polygon points="180,0 780,900 440,900 0,210 0,0" fill="url(#satinDark2)" opacity="0.45" />
          <polygon points="740,0 1440,560 1440,900 1060,900 480,0" fill="url(#satinDark1)" opacity="0.5" />

          {/* Top-Left Sharp Emerald Wedge */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { x: [-8, 8, -8], y: [-4, 4, -4] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="110,0 245,0 595,560 495,560" fill="url(#greenTopLeft)" />
            <line x1="245" y1="0" x2="595" y2="560" stroke="#4ADE80" strokeOpacity="0.55" strokeWidth="1.5" />
          </motion.g>

          {/* Bottom-Left Sharp Emerald Wedge */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { x: [6, -6, 6], y: [4, -4, 4] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="0,685 0,835 390,900 540,900" fill="url(#greenBottomLeft)" />
            <line x1="0" y1="685" x2="540" y2="900" stroke="#4ADE80" strokeOpacity="0.6" strokeWidth="1.5" />
          </motion.g>

          {/* Top-Right Sharp Emerald Folded Wing */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { x: [8, -8, 8], y: [-4, 4, -4] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="990,0 1440,0 1440,475" fill="url(#greenTopRight)" opacity="0.85" />
            <polygon points="990,0 1440,475 1440,360 1120,0" fill="#00C853" fillOpacity="0.4" />
            <line x1="990" y1="0" x2="1440" y2="475" stroke="#4ADE80" strokeOpacity="0.65" strokeWidth="1.8" />
          </motion.g>
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Refined, Balanced Headline Size */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="text-[clamp(2rem,3.2vw+0.75rem,3.5rem)] font-extrabold uppercase tracking-[-0.025em] leading-[1.12] text-white"
          >
            <span className="block text-[#00C853]">Don&apos;t Let Your Business</span>
            <span className="block text-white mt-1">Look Average Online.</span>
          </motion.h1>

          {/* Concise Capability Strip */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: ENTERPRISE_EASE }}
            className="mt-4 text-sm sm:text-base text-neutral-300 font-medium tracking-wide"
          >
            Marketing • Creative • Influencers • Technology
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
              size="lg"
              showArrow
              className="rounded-full shadow-[0_8px_30px_rgba(0,128,0,0.45)]"
            >
              Get a Quote
            </Button>
            <Button
              href="/works"
              variant="outline"
              size="lg"
              className="rounded-full !bg-white/[0.04] !border-white/20 !text-white hover:!border-[#00C853] hover:!text-[#00C853]"
            >
              View Our Work
            </Button>
          </motion.div>

          {/* Divider + Smooth Running Number Counters */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: ENTERPRISE_EASE }}
            className="mt-12 pt-9 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-[13px] text-neutral-400 mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

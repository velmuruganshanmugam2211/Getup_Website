import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ServiceChip {
  label: string;
  href: string;
  bg: string;
  text: string;
  ring: string;
  rotate: number;
  positionClass: string;
  delay: number;
}

const SERVICE_CHIPS: ServiceChip[] = [
  {
    label: 'Web Development',
    href: '/services/website-development',
    bg: 'bg-[#FACC15]',
    text: 'text-[#111312]',
    ring: 'ring-white/40',
    rotate: -5,
    positionClass: 'sm:top-[6%] sm:left-[2%] md:left-[3%]',
    delay: 0.08,
  },
  {
    label: 'Video Editing',
    href: '/services/video-editing',
    bg: 'bg-[#FF5733]',
    text: 'text-white',
    ring: 'ring-white/25',
    rotate: 4,
    positionClass: 'sm:bottom-[14%] sm:left-[20%] md:left-[22%]',
    delay: 0.2,
  },
  {
    label: 'Digital Marketing',
    href: '/services/digital-marketing',
    bg: 'bg-[#10B981]',
    text: 'text-[#042419]',
    ring: 'ring-white/30',
    rotate: -3.5,
    positionClass: 'sm:top-[12%] sm:left-[44%] md:left-[46%]',
    delay: 0.32,
  },
  {
    label: 'Brand Identity',
    href: '/services/graphic-design',
    bg: 'bg-[#2563EB]',
    text: 'text-white',
    ring: 'ring-white/25',
    rotate: 4.5,
    positionClass: 'sm:bottom-[18%] sm:right-[16%] md:right-[17%]',
    delay: 0.44,
  },
  {
    label: 'Business Automation',
    href: '/services/business-automation',
    bg: 'bg-[#4ADE80]',
    text: 'text-[#072613]',
    ring: 'ring-white/35',
    rotate: -4,
    positionClass: 'sm:top-[22%] sm:right-[1%] md:right-[2%]',
    delay: 0.56,
  },
];

export const FooterBrandShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      ref={containerRef}
      className="relative pt-10 pb-8 border-b border-white/10 overflow-hidden"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-36 bg-[#008000]/15 blur-[90px] rounded-full"
        aria-hidden="true"
      />

      {/* Mobile Chip Cluster (cleanly stacked above wordmark on narrow viewports) */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-5 sm:hidden relative z-20">
        {SERVICE_CHIPS.map((chip) => (
          <motion.div
            key={chip.label}
            initial={
              shouldReduceMotion
                ? false
                : { y: -70, opacity: 0, scale: 0.85, rotate: chip.rotate * 1.4 }
            }
            animate={
              isInView || shouldReduceMotion
                ? { y: 0, opacity: 1, scale: 1, rotate: chip.rotate * 0.5 }
                : undefined
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 17,
              mass: 1,
              delay: chip.delay,
            }}
          >
            <Link
              to={chip.href}
              className={`group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-tight shadow-[0_8px_20px_rgba(0,0,0,0.45)] ring-1 ${chip.bg} ${chip.text} ${chip.ring} transition-transform active:scale-95`}
            >
              <span>{chip.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Monumental GETUP Wordmark + Dropping Service Chips Stage */}
      <div className="relative select-none flex items-center justify-center py-2 sm:py-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 2.30, ease: [0.22, 1, 0.36, 1] }}
          className="w-full text-center"
        >
          <span className="block font-extrabold uppercase tracking-[-0.045em] leading-[0.82] text-[15vw] sm:text-[18.5vw] lg:text-[13.5rem] xl:text-[15.5rem] bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent">
            GETUP
          </span>
        </motion.div>

        {/* Desktop / Tablet Overlapping Service Chips with Drop-Down Spring Physics */}
        <div className="hidden sm:block absolute inset-0 pointer-events-none z-20">
          {SERVICE_CHIPS.map((chip) => (
            <motion.div
              key={chip.label}
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      y: -150,
                      opacity: 0,
                      scale: 0.8,
                      rotate: chip.rotate - 8,
                    }
              }
              animate={
                isInView || shouldReduceMotion
                  ? {
                      y: 0,
                      opacity: 1,
                      scale: 1,
                      rotate: chip.rotate,
                    }
                  : undefined
              }
              transition={{
                type: 'spring',
                stiffness: 250,
                damping: 15,
                mass: 1.15,
                delay: chip.delay,
              }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: 1.08,
                      y: -6,
                      rotate: 0,
                      transition: { type: 'spring', stiffness: 420, damping: 20 },
                    }
              }
              whileTap={{ scale: 0.96 }}
              className={`absolute pointer-events-auto ${chip.positionClass}`}
            >
              <Link
                to={chip.href}
                className={`group inline-flex items-center gap-1.5 px-4 py-2 md:px-5 md:py-2.5 rounded-full text-xs md:text-sm font-bold tracking-tight shadow-[0_14px_30px_rgba(0,0,0,0.55)] ring-1 ${chip.bg} ${chip.text} ${chip.ring} cursor-pointer`}
              >
                <span>{chip.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

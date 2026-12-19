import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Users,
  Lightbulb,
  Compass,
  Rocket,
  ShieldAlert,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { Container } from '../common/Container';
import { JOURNEY_CHAPTERS } from '../../data/aboutData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CHAPTER_ICONS = [
  Users,
  Lightbulb,
  Compass,
  Rocket,
  ShieldAlert,
  Layers,
  TrendingUp,
];

const HEX_CLIP = 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)';

const ROW_1_NODES = [
  { xPct: 12.5, yPct: 67.5, textAbove: true },
  { xPct: 37.5, yPct: 32.5, textAbove: false },
  { xPct: 62.5, yPct: 67.5, textAbove: true },
  { xPct: 87.5, yPct: 32.5, textAbove: false },
];

const ROW_2_NODES = [
  { xPct: 16.667, yPct: 67.5, textAbove: true },
  { xPct: 50, yPct: 32.5, textAbove: false },
  { xPct: 83.333, yPct: 67.5, textAbove: true },
];

export const JourneyTimelineSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const mobileTimelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: mobileTimelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const firstRow = JOURNEY_CHAPTERS.slice(0, 4);
  const secondRow = JOURNEY_CHAPTERS.slice(4, 7);

  return (
    <section className="py-16 sm:py-20 bg-[#F8FAF8] border-b border-[#E2E6E2] overflow-hidden">
      <Container>
        {/* Centered Header */}
        <div className="max-w-xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#525A55] mb-2.5">
            <span className="w-6 h-[1.5px] bg-[#008000]" />
            <span>04 / THE JOURNEY</span>
            <span className="w-6 h-[1.5px] bg-[#008000]" />
          </div>
          <h2 className="text-section-heading text-[#111312]">
            From college dreams to{' '}
            <span className="text-[#008000]">something real.</span>
          </h2>
        </div>

        {/* Desktop Pixel-Aligned Wavy Hexagonal Timeline */}
        <div className="hidden lg:block space-y-20">
          {/* Row 1: Chapters 1–4 */}
          <div className="relative h-[300px] w-full">
            {/* Wave passing through exact centers: (125,135), (375,65), (625,135), (875,65) */}
            <svg
              viewBox="0 0 1000 200"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              <motion.path
                d="M 0,115 C 55,135 85,135 125,135 C 210,135 290,65 375,65 C 460,65 540,135 625,135 C 710,135 790,65 875,65 C 925,65 960,80 1000,95"
                fill="none"
                stroke="#008000"
                strokeOpacity="0.32"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={shouldReduceMotion ? undefined : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
            </svg>

            {firstRow.map((ch, idx) => {
              const Icon = CHAPTER_ICONS[idx];
              const node = ROW_1_NODES[idx];
              const isActive = activeIdx === idx;

              return (
                <div
                  key={ch.title}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                  className="group"
                >
                  {/* Text Block positioned cleanly above or below its wave node */}
                  <div
                    style={{ left: `${node.xPct}%` }}
                    className={`absolute -translate-x-1/2 w-[230px] text-center transition-transform duration-150 ${
                      node.textAbove ? 'top-2' : 'top-[52%]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none select-none absolute -top-5 right-2 text-6xl font-bold leading-none transition-colors duration-150 ${
                        isActive ? 'text-[#008000]/15' : 'text-[#111312]/[0.05]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <h3
                      className={`relative text-sm font-bold mb-1.5 transition-colors duration-150 ${
                        isActive ? 'text-[#008000]' : 'text-[#111312]'
                      }`}
                    >
                      {ch.title}
                    </h3>
                    <p className="relative text-xs text-[#525A55] leading-relaxed">
                      {ch.description}
                    </p>
                  </div>

                  {/* Hexagonal Icon Node locked to exact wave coordinate */}
                  <div
                    style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
                  >
                    <div
                      style={{ clipPath: HEX_CLIP }}
                      className={`w-16 h-[70px] p-[2px] flex items-center justify-center transition-all duration-200 drop-shadow-[0_10px_22px_rgba(0,128,0,0.2)] ${
                        isActive
                          ? 'bg-[#008000] scale-110'
                          : 'bg-[#BFE0BF] group-hover:bg-[#008000]'
                      }`}
                    >
                      <div
                        style={{ clipPath: HEX_CLIP }}
                        className={`w-full h-full flex items-center justify-center transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#008000] text-white'
                            : 'bg-white text-[#008000] group-hover:bg-[#008000] group-hover:text-white'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Row 2: Chapters 5–7 */}
          <div className="relative h-[300px] w-full max-w-4xl mx-auto">
            {/* Wave passing through exact centers: (150,135), (450,65), (750,135) */}
            <svg
              viewBox="0 0 900 200"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              <motion.path
                d="M 0,115 C 65,135 105,135 150,135 C 250,135 350,65 450,65 C 550,65 650,135 750,135 C 805,135 855,115 900,100"
                fill="none"
                stroke="#008000"
                strokeOpacity="0.32"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={shouldReduceMotion ? undefined : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 1.0, ease: 'easeOut' }}
              />
            </svg>

            {secondRow.map((ch, i) => {
              const idx = i + 4;
              const Icon = CHAPTER_ICONS[idx];
              const node = ROW_2_NODES[i];
              const isActive = activeIdx === idx;

              return (
                <div
                  key={ch.title}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                  className="group"
                >
                  {/* Text Block */}
                  <div
                    style={{ left: `${node.xPct}%` }}
                    className={`absolute -translate-x-1/2 w-[240px] text-center transition-transform duration-150 ${
                      node.textAbove ? 'top-2' : 'top-[52%]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none select-none absolute -top-5 right-2 text-6xl font-bold leading-none transition-colors duration-150 ${
                        isActive ? 'text-[#008000]/15' : 'text-[#111312]/[0.05]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <h3
                      className={`relative text-sm font-bold mb-1.5 transition-colors duration-150 ${
                        isActive ? 'text-[#008000]' : 'text-[#111312]'
                      }`}
                    >
                      {ch.title}
                    </h3>
                    <p className="relative text-xs text-[#525A55] leading-relaxed">
                      {ch.description}
                    </p>
                  </div>

                  {/* Hexagonal Icon Node locked to exact wave coordinate */}
                  <div
                    style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
                  >
                    <div
                      style={{ clipPath: HEX_CLIP }}
                      className={`w-16 h-[70px] p-[2px] flex items-center justify-center transition-all duration-200 drop-shadow-[0_10px_22px_rgba(0,128,0,0.2)] ${
                        isActive
                          ? 'bg-[#008000] scale-110'
                          : 'bg-[#BFE0BF] group-hover:bg-[#008000]'
                      }`}
                    >
                      <div
                        style={{ clipPath: HEX_CLIP }}
                        className={`w-full h-full flex items-center justify-center transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#008000] text-white'
                            : 'bg-white text-[#008000] group-hover:bg-[#008000] group-hover:text-white'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Animated Vertical Hexagonal Timeline */}
        <div
          ref={mobileTimelineRef}
          className="lg:hidden relative pl-14 space-y-5"
        >
          {/* Faint Track Line centered at 24px (center of w-12 hexagon at left-0) */}
          <div
            aria-hidden="true"
            className="absolute left-[23px] top-4 bottom-4 w-[2px] bg-[#008000]/18 rounded-full"
          />
          {/* Scroll-Linked Active Progress Line */}
          <motion.div
            aria-hidden="true"
            style={shouldReduceMotion ? undefined : { scaleY: lineScaleY }}
            className="absolute left-[23px] top-4 bottom-4 w-[2px] bg-[#008000] origin-top rounded-full"
          />

          {JOURNEY_CHAPTERS.map((ch, idx) => {
            const Icon = CHAPTER_ICONS[idx];
            const isActive = activeIdx === idx;
            return (
              <motion.button
                key={ch.title}
                type="button"
                onClick={() => setActiveIdx((prev) => (prev === idx ? null : idx))}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                className={`group relative w-full text-left bg-white rounded-2xl p-5 border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-[#008000] shadow-[0_12px_28px_-12px_rgba(0,128,0,0.22)]'
                    : 'border-[#E2E6E2] hover:border-[#008000]/50'
                }`}
              >
                <div
                  style={{ clipPath: HEX_CLIP }}
                  className={`absolute -left-14 top-4 w-12 h-[52px] p-[2px] transition-all duration-200 flex items-center justify-center drop-shadow-sm ${
                    isActive
                      ? 'bg-[#008000] scale-110'
                      : 'bg-[#BFE0BF] group-hover:bg-[#008000]'
                  }`}
                >
                  <div
                    style={{ clipPath: HEX_CLIP }}
                    className={`w-full h-full flex items-center justify-center transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#008000] text-white'
                        : 'bg-white group-hover:bg-[#008000] text-[#008000] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#008000] mb-1">
                  0{idx + 1}
                </div>
                <h3
                  className={`text-base font-bold mb-1 transition-colors ${
                    isActive ? 'text-[#008000]' : 'text-[#111312]'
                  }`}
                >
                  {ch.title}
                </h3>
                <p className="text-xs text-[#525A55] leading-relaxed">
                  {ch.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

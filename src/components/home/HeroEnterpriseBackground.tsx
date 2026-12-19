import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const HORIZONTAL_BEAMS = [
  { top: '18%', duration: 7.5, delay: 0 },
  { top: '46%', duration: 9.2, delay: 2.1 },
  { top: '74%', duration: 8.4, delay: 4.2 },
];

const VERTICAL_BEAMS = [
  { left: '16%', duration: 8.5, delay: 0.6 },
  { left: '50%', duration: 10.5, delay: 3.1 },
  { left: '84%', duration: 8.0, delay: 1.8 },
];

const AMBIENT_NODES = [
  { left: '8%', top: '78%', size: 3, duration: 9, delay: 0 },
  { left: '14%', top: '32%', size: 2, duration: 11, delay: 1.2 },
  { left: '22%', top: '64%', size: 3, duration: 10, delay: 2.4 },
  { left: '29%', top: '20%', size: 2, duration: 12, delay: 0.8 },
  { left: '36%', top: '84%', size: 3, duration: 9.5, delay: 3.1 },
  { left: '44%', top: '28%', size: 2, duration: 11.5, delay: 1.9 },
  { left: '53%', top: '76%', size: 3, duration: 10.2, delay: 0.4 },
  { left: '61%', top: '22%', size: 2, duration: 12.4, delay: 2.8 },
  { left: '69%', top: '68%', size: 3, duration: 9.8, delay: 1.5 },
  { left: '76%', top: '36%', size: 2, duration: 11.2, delay: 3.6 },
  { left: '85%', top: '74%', size: 3, duration: 10.6, delay: 0.9 },
  { left: '92%', top: '26%', size: 2, duration: 12.0, delay: 2.2 },
];

export const HeroEnterpriseBackground: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#040705]"
    >
      {/* Layer 1: Multi-Orbital Emerald Aurora Mesh */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: ['-12%', '14%', '-6%', '-12%'],
                y: ['-10%', '8%', '14%', '-10%'],
                scale: [1, 1.18, 0.95, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-24 w-[420px] h-[420px] sm:w-[620px] sm:h-[620px] rounded-full bg-[#008000]/30 blur-[90px] sm:blur-[140px] will-change-transform"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: ['10%', '-15%', '8%', '10%'],
                y: ['12%', '-8%', '10%', '12%'],
                scale: [1.05, 0.92, 1.15, 1.05],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-36 -right-24 w-[440px] h-[440px] sm:w-[640px] sm:h-[640px] rounded-full bg-[#00C853]/22 blur-[96px] sm:blur-[150px] will-change-transform"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [0.92, 1.12, 0.92],
                opacity: [0.14, 0.28, 0.14],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] sm:w-[780px] sm:h-[420px] rounded-full bg-[#008000]/25 blur-[96px] sm:blur-[150px] will-change-transform"
      />

      {/* Layer 2: Precision Enterprise Grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(74, 222, 128, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(74, 222, 128, 0.16) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 50%, #000 45%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 50%, #000 45%, transparent 100%)',
        }}
      />

      {/* Layer 3: Kinetic Orbital Rings Behind Center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="w-[620px] h-[620px] sm:w-[820px] sm:h-[820px] rounded-full border border-[#00C853]/12 border-dashed will-change-transform"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[440px] h-[440px] sm:w-[580px] sm:h-[580px] rounded-full border border-[#4ADE80]/15 will-change-transform"
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#4ADE80] shadow-[0_0_12px_#4ADE80]" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#00C853] shadow-[0_0_10px_#00C853]" />
        </motion.div>
      </div>

      {/* Layer 4: Sweeping Light Beams Across Grid */}
      {!shouldReduceMotion && (
        <>
          {HORIZONTAL_BEAMS.map((beam, idx) => (
            <motion.div
              key={`h-beam-${idx}`}
              style={{ top: beam.top }}
              initial={{ x: '-30%', opacity: 0 }}
              animate={{ x: ['-30%', '130%'], opacity: [0, 0.9, 0.9, 0] }}
              transition={{
                duration: beam.duration,
                repeat: Infinity,
                delay: beam.delay,
                ease: 'linear',
              }}
              className="absolute left-0 w-64 h-[1.5px] bg-gradient-to-r from-transparent via-[#4ADE80] to-transparent shadow-[0_0_14px_rgba(74,222,128,0.8)] will-change-transform"
            />
          ))}

          {VERTICAL_BEAMS.map((beam, idx) => (
            <motion.div
              key={`v-beam-${idx}`}
              style={{ left: beam.left }}
              initial={{ y: '-30%', opacity: 0 }}
              animate={{ y: ['-30%', '130%'], opacity: [0, 0.85, 0.85, 0] }}
              transition={{
                duration: beam.duration,
                repeat: Infinity,
                delay: beam.delay,
                ease: 'linear',
              }}
              className="absolute top-0 h-56 w-[1.5px] bg-gradient-to-b from-transparent via-[#00C853] to-transparent shadow-[0_0_14px_rgba(0,200,83,0.75)] will-change-transform"
            />
          ))}

          {/* Layer 5: Floating Kinetic Energy Nodes */}
          {AMBIENT_NODES.map((node, idx) => (
            <motion.span
              key={`node-${idx}`}
              style={{
                left: node.left,
                top: node.top,
                width: node.size,
                height: node.size,
              }}
              animate={{
                y: [0, -55, 0],
                opacity: [0.15, 0.85, 0.15],
                scale: [0.85, 1.35, 0.85],
              }}
              transition={{
                duration: node.duration,
                repeat: Infinity,
                delay: node.delay,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#4ADE80] shadow-[0_0_8px_rgba(74,222,128,0.85)] will-change-transform"
            />
          ))}
        </>
      )}

      {/* Layer 6: Subtle Center Vignette for Crisp Text Contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(4, 7, 5, 0.25) 0%, rgba(4, 7, 5, 0.72) 100%)',
        }}
      />
    </div>
  );
};

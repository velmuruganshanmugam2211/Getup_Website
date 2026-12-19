import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CHRISTMAS_MESSAGES = [
  'Happy Christmas from Getup Digital Solution!',
  'Wishing your business clarity, creativity & growth this festive season',
  'Special Festive Offers on Video Editing, Branding & Web Solution',
  '#growwithgetup',
];

export const ChristmasBanner: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative z-50 h-8 bg-gradient-to-r from-[#005A00] via-[#008000] to-[#005A00] text-white border-b border-white/15 overflow-hidden flex items-center">
      <motion.div
        animate={shouldReduceMotion ? undefined : { x: ['0%', '-25%'] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="flex w-max items-center whitespace-nowrap text-[12px] sm:text-xs font-semibold tracking-wide will-change-transform"
      >
        {[...CHRISTMAS_MESSAGES, ...CHRISTMAS_MESSAGES, ...CHRISTMAS_MESSAGES, ...CHRISTMAS_MESSAGES].map(
          (msg, idx) => (
            <span key={idx} className="inline-flex items-center gap-6 px-4">
              <span>{msg}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            </span>
          )
        )}
      </motion.div>
    </div>
  );
};

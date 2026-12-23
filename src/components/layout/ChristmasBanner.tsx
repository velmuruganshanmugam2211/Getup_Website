import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CHRISTMAS_MESSAGES = [
  'Happy Christmas from Getup Digital Solution!',
  'Wishing your business clarity, creativity & growth this festive season',
  'Special Festive Offers on Video Editing, Branding & Web Solution',
  '#growwithgetup',
];

const SNOWFLAKES = [
  { left: '4%', size: 2.5, duration: '3.2s', delay: '0s', opacity: 0.7 },
  { left: '11%', size: 2, duration: '4.1s', delay: '-1.4s', opacity: 0.5 },
  { left: '18%', size: 3, duration: '2.9s', delay: '-0.6s', opacity: 0.8 },
  { left: '25%', size: 2, duration: '3.8s', delay: '-2.1s', opacity: 0.55 },
  { left: '33%', size: 2.5, duration: '3.4s', delay: '-0.9s', opacity: 0.7 },
  { left: '41%', size: 3, duration: '2.8s', delay: '-1.8s', opacity: 0.8 },
  { left: '48%', size: 2, duration: '4.0s', delay: '-0.3s', opacity: 0.5 },
  { left: '56%', size: 2.5, duration: '3.3s', delay: '-2.5s', opacity: 0.75 },
  { left: '63%', size: 2, duration: '3.9s', delay: '-1.1s', opacity: 0.55 },
  { left: '71%', size: 3, duration: '3.0s', delay: '-0.5s', opacity: 0.85 },
  { left: '78%', size: 2.5, duration: '3.7s', delay: '-2.2s', opacity: 0.65 },
  { left: '85%', size: 2, duration: '4.2s', delay: '-1.6s', opacity: 0.5 },
  { left: '92%', size: 3, duration: '3.1s', delay: '-0.8s', opacity: 0.8 },
  { left: '97%', size: 2, duration: '3.5s', delay: '-2.7s', opacity: 0.6 },
];

const FAIRY_LIGHT_COLORS = ['#FFD700', '#FF4D4D', '#FFFFFF', '#7CFFA6'];

const FAIRY_LIGHTS = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i + 0.5) * (100 / 28)}%`,
  color: FAIRY_LIGHT_COLORS[i % FAIRY_LIGHT_COLORS.length],
  duration: `${1.5 + (i % 4) * 0.35}s`,
  delay: `${-(i % 5) * 0.35}s`,
}));

const FestiveDividerIcon: React.FC<{ index: number }> = ({ index }) => {
  const variant = index % 3;

  if (variant === 0) {
    // Golden Festive Star
    return (
      <svg
        viewBox="0 0 16 16"
        className="w-3 h-3 text-[#FFD700] drop-shadow-[0_0_4px_rgba(255,215,0,0.75)] shrink-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M8 0.8L9.9 5.5L15 6L11.1 9.4L12.3 14.4L8 11.7L3.7 14.4L4.9 9.4L1 6L6.1 5.5L8 0.8Z" />
      </svg>
    );
  }

  if (variant === 1) {
    // Miniature Christmas Tree
    return (
      <svg
        viewBox="0 0 16 16"
        className="w-3 h-3 shrink-0 drop-shadow-[0_0_4px_rgba(124,255,166,0.5)]"
        aria-hidden="true"
      >
        <path d="M8 1.5L12 6.5H9.8L13 10.5H10L13.5 14H2.5L6 10.5H3L6.2 6.5H4L8 1.5Z" fill="#A7F3D0" />
        <rect x="7" y="13.8" width="2" height="1.7" fill="#D97706" />
        <circle cx="8" cy="1.5" r="1.1" fill="#FFD700" />
      </svg>
    );
  }

  // Snowflake / Sparkle
  return (
    <svg
      viewBox="0 0 16 16"
      className="w-3 h-3 text-white/90 drop-shadow-[0_0_4px_rgba(255,255,255,0.6)] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M8 1.5V14.5M2.4 4.75L13.6 11.25M13.6 4.75L2.4 11.25" />
    </svg>
  );
};

const SantaSleighSvg: React.FC = () => (
  <svg
    viewBox="0 0 180 42"
    className="h-[26px] w-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="santa-trail-grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#FFD700" stopOpacity="0" />
        <stop offset="65%" stopColor="#FFD700" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#FFF7CC" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="sleigh-body-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#EF4444" />
        <stop offset="100%" stopColor="#991B1B" />
      </linearGradient>
      <linearGradient id="gold-trim-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="50%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
    </defs>

    {/* Golden Magic Stardust Trail */}
    <path
      d="M2 31 Q24 27 42 32 T74 30"
      stroke="url(#santa-trail-grad)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="14" cy="27" r="1.2" fill="#FDE68A" opacity="0.65" />
    <circle cx="28" cy="33" r="1" fill="#FFFFFF" opacity="0.7" />
    <circle cx="38" cy="25" r="1.3" fill="#FFD700" opacity="0.8" />
    <circle cx="48" cy="34" r="0.9" fill="#FFF7CC" opacity="0.75" />

    {/* Gift Sack & Presents inside Sleigh */}
    <path
      d="M46 21 C44 14, 51 10, 56 12 C59 13, 60 18, 59 22 Z"
      fill="#7C2D12"
    />
    <rect x="49" y="13" width="5.5" height="5.5" rx="0.8" fill="#16A34A" transform="rotate(-12 51 15)" />
    <rect x="51.2" y="13" width="1.2" height="5.5" fill="#FACC15" transform="rotate(-12 51 15)" />
    <rect x="55" y="15" width="4.5" height="4.5" rx="0.7" fill="#2563EB" transform="rotate(8 57 17)" />

    {/* Santa Claus */}
    {/* Santa Torso / Red Coat */}
    <path
      d="M60 24 C60 17, 65 14, 70 15 C74 16, 75 21, 74 25 Z"
      fill="#DC2626"
    />
    {/* White Fur Trim */}
    <path d="M60 23.5 H74" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    {/* Black Belt & Gold Buckle */}
    <path d="M61 20.5 H73.5" stroke="#18181B" strokeWidth="1.5" />
    <rect x="66.5" y="19.6" width="2.4" height="1.8" rx="0.3" fill="#FACC15" />

    {/* Santa Animated Waving Arm */}
    <g className="animate-santa-wave">
      <path
        d="M63 17.5 L57.5 11.5"
        stroke="#DC2626"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="57.2" cy="11.2" r="1.4" fill="#FFFFFF" />
    </g>

    {/* Santa Head, Beard & Hat */}
    <circle cx="67.5" cy="11.5" r="3.4" fill="#FDBA74" />
    {/* Rosy Cheek */}
    <circle cx="68.8" cy="11.8" r="0.8" fill="#F87171" opacity="0.7" />
    {/* Flowing White Beard */}
    <path
      d="M64.5 12.2 C64.2 15.8, 67.2 17.8, 69.8 16.5 C71.5 15.5, 71.2 13, 70 12 Z"
      fill="#FFFFFF"
    />
    {/* Santa Hat */}
    <path
      d="M63.8 10.2 C64.2 6.8, 68.5 5.8, 71.2 8.2 L65.5 6.8 L62.8 9.2 Z"
      fill="#DC2626"
    />
    <path d="M64 10.2 Q67.5 9.4 71 10.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="62.4" cy="9.2" r="1.2" fill="#FFFFFF" />

    {/* Ornate Sleigh Body */}
    <path
      d="M44 21 C45 28, 52 31, 63 31 H77 C81 31, 84 27, 83 22 C80 22, 77 24, 73 24 H56 C51 24, 47 22, 44 21 Z"
      fill="url(#sleigh-body-grad)"
      stroke="url(#gold-trim-grad)"
      strokeWidth="1.1"
    />
    {/* Sleigh Runners */}
    <path
      d="M41 34.5 H78 C83 34.5, 86.5 31.5, 86 28.5"
      stroke="url(#gold-trim-grad)"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path d="M53 31 L51 34.5 M71 31 L73 34.5" stroke="#F59E0B" strokeWidth="1.4" />

    {/* Reins connecting Sleigh to Reindeer */}
    <path
      d="M73 19 Q95 22 117 17.5 M73 19 Q114 23 151 17.5"
      stroke="#FDE68A"
      strokeWidth="0.7"
      opacity="0.85"
    />

    {/* Back Reindeer (Dasher) */}
    <g transform="translate(103, 7)">
      {/* Hind Legs */}
      <g className="animate-reindeer-hind">
        <path d="M5 17 L1 24 M7 17 L4 24" stroke="#78350F" strokeWidth="1.7" strokeLinecap="round" />
      </g>
      {/* Front Legs */}
      <g className="animate-reindeer-front">
        <path d="M16 17 L21 23 M18 17 L23 21" stroke="#92400E" strokeWidth="1.7" strokeLinecap="round" />
      </g>
      {/* Body & Neck */}
      <ellipse cx="11.5" cy="15" rx="7.5" ry="3.8" fill="#92400E" />
      <path d="M15.5 13 L19 7.5 L21.5 8.5 L18 15 Z" fill="#92400E" />
      {/* Tail */}
      <path d="M4 14 L1.5 12.5" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" />
      {/* Head */}
      <ellipse cx="21.5" cy="7.8" rx="3.2" ry="2" fill="#92400E" />
      {/* Antlers */}
      <path
        d="M19.5 6 L17.5 1.5 M18.5 3.5 L20.5 2.5 M20.5 6 L20 1.5"
        stroke="#FDE68A"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Harness */}
      <path d="M15 12.5 L17.5 16.5" stroke="#DC2626" strokeWidth="1.4" strokeLinecap="round" />
    </g>

    {/* Lead Reindeer (Rudolph with Glowing Red Nose) */}
    <g transform="translate(136, 5)">
      {/* Hind Legs */}
      <g className="animate-reindeer-hind">
        <path d="M5 18 L1 25 M7 18 L4 25" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Front Legs */}
      <g className="animate-reindeer-front">
        <path d="M17 18 L23 23 M19 18 L25 21" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Body & Neck */}
      <ellipse cx="12" cy="15.5" rx="8" ry="4" fill="#B45309" />
      <path d="M16.5 13.5 L20.5 7.5 L23 8.5 L19 15.5 Z" fill="#B45309" />
      {/* Tail */}
      <path d="M4 14.5 L1.5 13" stroke="#FEF3C7" strokeWidth="1.4" strokeLinecap="round" />
      {/* Head */}
      <ellipse cx="23" cy="8" rx="3.4" ry="2.1" fill="#B45309" />
      {/* Antlers */}
      <path
        d="M21 6 L18.5 1 M19.8 3.5 L22 2.2 M22.2 6 L21.8 1"
        stroke="#FDE68A"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Red Collar & Gold Bell */}
      <path d="M16 13 L19 17" stroke="#EF4444" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="18.6" cy="16.8" r="1.2" fill="#FFD700" />
      {/* Rudolph's Glowing Red Nose */}
      <g className="animate-rudolph-nose">
        <circle cx="26.6" cy="8.2" r="2.8" fill="#EF4444" opacity="0.4" />
        <circle cx="26.6" cy="8.2" r="1.35" fill="#FF2E2E" />
        <circle cx="26.3" cy="7.9" r="0.45" fill="#FFFFFF" />
      </g>
    </g>
  </svg>
);

export const ChristmasBanner: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const marqueeItems = [...CHRISTMAS_MESSAGES, ...CHRISTMAS_MESSAGES];

  return (
    <div
      className="group relative z-50 h-8 bg-gradient-to-r from-[#003D00] via-[#007500] to-[#003D00] text-white border-b border-white/15 overflow-hidden flex items-center select-none"
      role="region"
      aria-label="Festive Christmas Greeting"
    >
      {/* Subtle Festive Shimmer Sweep */}
      {!shouldReduceMotion && (
        <div
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-xmas-shimmer"
          aria-hidden="true"
        />
      )}

      {/* Top Twinkling Fairy Lights */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-1.5 flex items-center"
        aria-hidden="true"
      >
        {FAIRY_LIGHTS.map((light, i) => (
          <span
            key={i}
            className="absolute top-[1.5px] w-1 h-1 rounded-full animate-xmas-twinkle"
            style={
              {
                left: light.left,
                backgroundColor: light.color,
                boxShadow: `0 0 6px 1px ${light.color}`,
                '--twinkle-duration': light.duration,
                '--twinkle-delay': light.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Gentle Falling Snow Layer */}
      {!shouldReduceMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {SNOWFLAKES.map((flake, i) => (
            <span
              key={i}
              className="absolute top-0 rounded-full bg-white animate-xmas-snow"
              style={
                {
                  left: flake.left,
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  opacity: flake.opacity,
                  '--snow-duration': flake.duration,
                  '--snow-delay': flake.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Scrolling Festive Marquee Text */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="relative z-10 flex w-max items-center whitespace-nowrap text-[12px] sm:text-xs font-semibold tracking-wide will-change-transform group-hover:[animation-play-state:paused]"
      >
        {marqueeItems.map((msg, idx) => (
          <span key={idx} className="inline-flex items-center gap-5 px-4">
            <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">{msg}</span>
            <FestiveDividerIcon index={idx} />
          </span>
        ))}
      </motion.div>

      {/* Flying Santa Claus & Reindeer Sleigh */}
      <div
        className={
          shouldReduceMotion
            ? 'pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 z-20'
            : 'pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 z-20 animate-santa-flight'
        }
        aria-hidden="true"
      >
        <div className="relative flex items-center">
          <div className="absolute -inset-2 rounded-full bg-[#003D00]/45 blur-md" />
          <div className="relative">
            <SantaSleighSvg />
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import {
  siGoogleads,
  siGoogleanalytics,
  siGooglesearchconsole,
  siGoogletagmanager,
  siMeta,
  siFacebook,
  siInstagram,
  siYoutube,
  siPinterest,
  siWhatsapp,
  siSemrush,
  siHubspot,
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siVite,
  siNodedotjs,
  siPython,
  siMongodb,
  siPostgresql,
  siFirebase,
  siDocker,
  siGit,
  siGithub,
  siFigma,
  siDavinciresolve,
  siBlender,
  siVercel,
  siPostman,
  type SimpleIcon,
} from 'simple-icons';
import { Container } from '../common/Container';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TechLogoItem {
  name: string;
  renderLogo: () => React.ReactNode;
}

const renderSimpleIcon = (icon: SimpleIcon, overrideColor?: string) => (
  <svg
    viewBox="0 0 24 24"
    className="w-7 h-7 sm:w-8 sm:h-8"
    fill={overrideColor ?? `#${icon.hex}`}
    aria-hidden="true"
  >
    <path d={icon.path} />
  </svg>
);

const renderAdobeTile = (bg: string, fg: string, code: string) => (
  <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
    <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill={bg} />
    <text
      x="12"
      y="15.5"
      textAnchor="middle"
      fill={fg}
      fontSize="10.5"
      fontWeight="700"
      fontFamily="Poppins, sans-serif"
    >
      {code}
    </text>
  </svg>
);

const canvaLogo = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#00C4CC" />
    <path
      d="M15.2 9.4c-.7-.6-1.6-.9-2.6-.9-2.3 0-4 1.6-4 3.6s1.7 3.5 4 3.5c1 0 1.9-.3 2.6-.9"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

const linkedInLogo = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#0A66C2" />
    <path
      d="M7.5 10v6.5M7.5 7.2v.1M11 16.5v-4c0-1.4.9-2.4 2.2-2.4 1.3 0 2 .9 2 2.4v4"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

// Layer 1 (Inner Ring — 10 tools)
const LAYER_1_LOGOS: TechLogoItem[] = [
  { name: 'Meta Ads', renderLogo: () => renderSimpleIcon(siMeta) },
  { name: 'Google Ads', renderLogo: () => renderSimpleIcon(siGoogleads) },
  { name: 'Google Analytics 4', renderLogo: () => renderSimpleIcon(siGoogleanalytics) },
  { name: 'Instagram', renderLogo: () => renderSimpleIcon(siInstagram) },
  { name: 'Figma', renderLogo: () => renderSimpleIcon(siFigma) },
  { name: 'React.js', renderLogo: () => renderSimpleIcon(siReact, '#0891B2') },
  { name: 'TypeScript', renderLogo: () => renderSimpleIcon(siTypescript) },
  { name: 'Tailwind CSS', renderLogo: () => renderSimpleIcon(siTailwindcss) },
  { name: 'Adobe Premiere Pro', renderLogo: () => renderAdobeTile('#00005B', '#9999FF', 'Pr') },
  { name: 'WhatsApp Business', renderLogo: () => renderSimpleIcon(siWhatsapp) },
];

// Layer 2 (Middle Ring — 14 tools)
const LAYER_2_LOGOS: TechLogoItem[] = [
  { name: 'YouTube', renderLogo: () => renderSimpleIcon(siYoutube) },
  { name: 'Facebook', renderLogo: () => renderSimpleIcon(siFacebook) },
  { name: 'LinkedIn', renderLogo: linkedInLogo },
  { name: 'Pinterest', renderLogo: () => renderSimpleIcon(siPinterest) },
  { name: 'Canva', renderLogo: canvaLogo },
  { name: 'Adobe Photoshop', renderLogo: () => renderAdobeTile('#001E36', '#31A8FF', 'Ps') },
  { name: 'Adobe Illustrator', renderLogo: () => renderAdobeTile('#330000', '#FF9A00', 'Ai') },
  { name: 'Adobe After Effects', renderLogo: () => renderAdobeTile('#00005B', '#9999FF', 'Ae') },
  { name: 'HTML5', renderLogo: () => renderSimpleIcon(siHtml5) },
  { name: 'CSS3', renderLogo: () => renderSimpleIcon(siCss, '#1572B6') },
  { name: 'JavaScript', renderLogo: () => renderSimpleIcon(siJavascript, '#EAB308') },
  { name: 'Next.js', renderLogo: () => renderSimpleIcon(siNextdotjs) },
  { name: 'Node.js', renderLogo: () => renderSimpleIcon(siNodedotjs) },
  { name: 'Python', renderLogo: () => renderSimpleIcon(siPython) },
];

// Layer 3 (Outer Ring — 16 tools)
const LAYER_3_LOGOS: TechLogoItem[] = [
  { name: 'Google Search Console', renderLogo: () => renderSimpleIcon(siGooglesearchconsole) },
  { name: 'Google Tag Manager', renderLogo: () => renderSimpleIcon(siGoogletagmanager) },
  { name: 'SEMrush', renderLogo: () => renderSimpleIcon(siSemrush) },
  { name: 'HubSpot', renderLogo: () => renderSimpleIcon(siHubspot) },
  { name: 'DaVinci Resolve', renderLogo: () => renderSimpleIcon(siDavinciresolve) },
  { name: 'Blender', renderLogo: () => renderSimpleIcon(siBlender) },
  { name: 'Vite', renderLogo: () => renderSimpleIcon(siVite) },
  { name: 'MongoDB', renderLogo: () => renderSimpleIcon(siMongodb) },
  { name: 'PostgreSQL', renderLogo: () => renderSimpleIcon(siPostgresql) },
  { name: 'Firebase', renderLogo: () => renderSimpleIcon(siFirebase) },
  { name: 'Docker', renderLogo: () => renderSimpleIcon(siDocker) },
  { name: 'Git', renderLogo: () => renderSimpleIcon(siGit) },
  { name: 'GitHub', renderLogo: () => renderSimpleIcon(siGithub) },
  { name: 'Vercel', renderLogo: () => renderSimpleIcon(siVercel) },
  { name: 'Postman', renderLogo: () => renderSimpleIcon(siPostman) },
  { name: 'Adobe Audition', renderLogo: () => renderAdobeTile('#001E36', '#00E4BB', 'Au') },
];

interface OrbitLayerProps {
  items: TechLogoItem[];
  radius: number;
  duration: number;
  reverse?: boolean;
  reduceMotion: boolean;
}

const OrbitLayer: React.FC<OrbitLayerProps> = ({
  items,
  radius,
  duration,
  reverse = false,
  reduceMotion,
}) => {
  const dir = reverse ? -360 : 360;

  return (
    <motion.div
      animate={reduceMotion ? undefined : { rotate: dir }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
      style={{
        width: radius * 2,
        height: radius * 2,
        left: '50%',
        bottom: 0,
        marginLeft: -radius,
        marginBottom: -radius,
      }}
      className="absolute flex items-center justify-center pointer-events-none"
    >
      {/* Circular Orbit Track */}
      <div className="w-full h-full rounded-full border border-dashed border-[#008000]/25 flex items-center justify-center relative">
        {items.map((tool, i) => {
          const angle = (i / items.length) * 2 * Math.PI;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <div
              key={tool.name}
              style={{ transform: `translate(${x}px, ${y}px)` }}
              className="absolute pointer-events-auto"
            >
              <motion.div
                animate={reduceMotion ? undefined : { rotate: -dir }}
                transition={{ duration, repeat: Infinity, ease: 'linear' }}
                whileHover={{ scale: 1.18 }}
                whileTap={{ scale: 1.15 }}
                title={tool.name}
                aria-label={tool.name}
                className="w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-white border border-[#E2E6E2] hover:border-[#008000]/60 shadow-[0_10px_26px_-8px_rgba(17,19,18,0.16)] flex items-center justify-center cursor-pointer transition-colors duration-150"
              >
                {tool.renderLogo()}
              </motion.div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export const TechStackSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="pt-14 sm:pt-16 lg:pt-20 pb-0 bg-white border-b border-[#E2E6E2] overflow-hidden">
      <Container>
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008000] mb-2">
            Tools &amp; Technologies We Use
          </p>
          <h2 className="text-section-heading text-[#111312]">
            Our Integrated Tech &amp; Creative Stack.
          </h2>
        </div>

        {/* All Breakpoints: Responsively Scaled 3-Layer Half-Circle Orbital Arc */}
        <div className="relative h-[180px] min-[375px]:h-[210px] min-[480px]:h-[260px] sm:h-[340px] md:h-[420px] lg:h-[510px] w-full max-w-[960px] mx-auto overflow-hidden select-none">
          {/* Scaled Orbital Stage keeping exact concentric geometry on every screen size */}
          <div className="absolute left-1/2 bottom-0 w-[900px] h-[510px] -translate-x-1/2 origin-bottom scale-[0.35] min-[375px]:scale-[0.41] min-[480px]:scale-[0.52] sm:scale-[0.68] md:scale-[0.82] lg:scale-100">
            {/* Soft Radial Glow */}
            <div className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-[#008000]/[0.05] blur-3xl" />

            {/* 3 Concentric Orbital Layers */}
            <OrbitLayer
              items={LAYER_3_LOGOS}
              radius={405}
              duration={95}
              reduceMotion={shouldReduceMotion}
            />
            <OrbitLayer
              items={LAYER_2_LOGOS}
              radius={295}
              duration={75}
              reverse
              reduceMotion={shouldReduceMotion}
            />
            <OrbitLayer
              items={LAYER_1_LOGOS}
              radius={185}
              duration={55}
              reduceMotion={shouldReduceMotion}
            />
          </div>

          {/* Center Semi-Circle Hub at Bottom (unscaled for crisp text on every screen) */}
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 z-20 w-24 h-12 min-[375px]:w-28 min-[375px]:h-14 min-[480px]:w-36 min-[480px]:h-[72px] sm:w-44 sm:h-[88px] md:w-56 md:h-28 rounded-t-full bg-[#F9FAF9] border border-b-0 border-[#D4DCD4] shadow-[0_-10px_32px_-12px_rgba(17,19,18,0.12)] flex flex-col items-center justify-center text-center px-2 sm:px-6 pt-1.5 sm:pt-3">
            <span className="text-sm min-[375px]:text-base sm:text-xl md:text-2xl font-bold text-[#008000] leading-none">
              60+
            </span>
            <span className="text-[8px] min-[375px]:text-[9px] sm:text-[11px] md:text-xs font-semibold text-[#111312] leading-tight mt-0.5 sm:mt-1">
              <span className="min-[480px]:hidden">Tools &amp; Tech</span>
              <span className="hidden min-[480px]:inline">
                Marketing, Creative &amp; Web Tools
              </span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
};

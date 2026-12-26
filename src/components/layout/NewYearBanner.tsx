import React, { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const NEW_YEAR_MESSAGES = [
  'Happy New Year 2027 from Getup Digital Solution!',
  'Wishing your business bold growth, clarity & breakthroughs in 2027',
  'New Year Offers on Web Apps, Video Editing, Branding & Automation',
  '#growwithgetup2027',
];

const FIREWORK_PALETTE = [
  '#FFD700', // Champagne Gold
  '#FDE68A', // Warm Cream Gold
  '#4ADE80', // Getup Emerald
  '#38BDF8', // Ice Cyan
  '#FB7185', // Rose Gold
  '#FFFFFF', // Crisp Sparkle
];

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  twinklePhase: number;
}

interface AmbientDust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

const SparkleDivider: React.FC<{ index: number }> = ({ index }) => {
  if (index % 2 === 0) {
    return (
      <svg
        viewBox="0 0 16 16"
        className="w-3 h-3 text-[#FFD700] drop-shadow-[0_0_5px_rgba(255,215,0,0.85)] shrink-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M8 0.5L9.6 6.4L15.5 8L9.6 9.6L8 15.5L6.4 9.6L0.5 8L6.4 6.4L8 0.5Z" />
      </svg>
    );
  }

  return (
    <span
      className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_6px_rgba(74,222,128,0.9)] shrink-0"
      aria-hidden="true"
    />
  );
};

export const NewYearBanner: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<SparkParticle[]>([]);

  const spawnFirework = useCallback((originX: number, originY: number, count = 22) => {
    const baseColor =
      FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 0.7 + Math.random() * 2.1;
      const useAccent = Math.random() > 0.35;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.65 - 0.25,
        radius: 0.9 + Math.random() * 1.4,
        color: useAccent
          ? baseColor
          : FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)],
        alpha: 1,
        decay: 0.015 + Math.random() * 0.016,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = canvasRef.current;
    const container = bannerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // Seed ambient champagne stardust
    const dust: AmbientDust[] = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0.15 + Math.random() * 0.35,
      vy: -(0.08 + Math.random() * 0.22),
      radius: 0.7 + Math.random() * 1.2,
      alpha: 0.25 + Math.random() * 0.55,
      color: Math.random() > 0.3 ? '#FDE68A' : '#4ADE80',
    }));

    // Initial celebratory burst
    spawnFirework(width * 0.28, height * 0.48, 24);
    spawnFirework(width * 0.72, height * 0.45, 24);

    let lastBurst = performance.now();
    let nextInterval = 1100;
    let rafId = 0;

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Periodic celebratory fireworks
      if (now - lastBurst > nextInterval) {
        const bx = width * (0.14 + Math.random() * 0.78);
        const by = height * (0.28 + Math.random() * 0.42);
        spawnFirework(bx, by, 20 + Math.floor(Math.random() * 8));
        lastBurst = now;
        nextInterval = 950 + Math.random() * 900;
      }

      // Draw & update ambient champagne stardust
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x > width + 4) d.x = -4;
        if (d.y < -4) d.y = height + 4;

        ctx.globalAlpha = d.alpha * (0.65 + 0.35 * Math.sin(now * 0.004 + i));
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw & update firework spark particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.965;
        p.vy = p.vy * 0.965 + 0.025;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(now * 0.02 + p.twinklePhase);
        ctx.globalAlpha = Math.max(0, p.alpha * twinkle);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [shouldReduceMotion, spawnFirework]);

  const handleBannerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !bannerRef.current) return;
    const rect = bannerRef.current.getBoundingClientRect();
    spawnFirework(e.clientX - rect.left, e.clientY - rect.top, 26);
  };

  const marqueeItems = [...NEW_YEAR_MESSAGES, ...NEW_YEAR_MESSAGES];

  return (
    <div
      ref={bannerRef}
      onClick={handleBannerClick}
      className="relative z-50 h-12 bg-gradient-to-r from-[#04130A] via-[#072B15] to-[#04130A] text-white border-b border-[#FFD700]/25 overflow-hidden flex items-center select-none"
      role="region"
      aria-label="New Year 2027 Celebration Banner"
    >
      {/* Scoped 60fps Fireworks & Champagne Stardust Canvas */}
      {!shouldReduceMotion && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
          aria-hidden="true"
        />
      )}

      {/* Subtle Ambient Gold-Emerald Aura Sweep */}
      {!shouldReduceMotion && (
        <div
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFD700]/10 to-transparent animate-xmas-shimmer z-0"
          aria-hidden="true"
        />
      )}

      {/* Seamless New Year 2027 Marquee Track */}
      <div className="relative z-10 flex-1 overflow-hidden mask-fade-x">
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 68, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center whitespace-nowrap text-xs sm:text-sm font-semibold tracking-wide will-change-transform"
        >
          {marqueeItems.map((msg, idx) => (
            <span key={idx} className="inline-flex items-center gap-5 px-4">
              <span className="text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]">
                {msg}
              </span>
              <SparkleDivider index={idx} />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

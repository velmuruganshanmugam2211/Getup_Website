import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Container } from '../common/Container';
import aiVideosImg from '../../assets/images/works/ai_videos.png';
import influencerImg from '../../assets/images/works/influencer_marketing.png';
import balajiImg from '../../assets/images/works/balaji_catering.png';
import socialStackImg from '../../assets/images/works/social_media_stack.png';
import smImg from '../../assets/images/works/SM.jpg';

interface ReelItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  poster: string;
  embedUrl: string;
}

// TODO: Replace poster images with local video thumbnails or self-hosted MP4 files when available.
const INSTAGRAM_REELS: ReelItem[] = [
  {
    id: 'reel-01',
    number: '01',
    title: 'High-Reach Brand Reel',
    subtitle: 'Content Creation & Editing',
    badge: 'Highest Views & Sales',
    poster: aiVideosImg,
    embedUrl: 'https://www.instagram.com/reel/DewlDENzqZH/embed/',
  },
  {
    id: 'reel-02',
    number: '02',
    title: 'Commercial Promo Edit',
    subtitle: 'Content Creation & Editing',
    badge: 'Highest Views & Sales',
    poster: influencerImg,
    embedUrl: 'https://www.instagram.com/reel/DbGebX3Tzvf/embed/',
  },
  {
    id: 'reel-03',
    number: '03',
    title: 'Product Showcase Reel',
    subtitle: 'Content Creation & Editing',
    badge: 'Highest Views & Sales',
    poster: balajiImg,
    embedUrl: 'https://www.instagram.com/reel/DgXhSDTBlVB/embed/',
  },
  {
    id: 'reel-04',
    number: '04',
    title: 'Viral Hook Story Edit',
    subtitle: 'Content Creation & Editing',
    badge: 'Highest Views & Sales',
    poster: socialStackImg,
    embedUrl: 'https://www.instagram.com/reel/DejmPv1TlNy/embed/',
  },
  {
    id: 'reel-05',
    number: '05',
    title: 'Sales-Focused Ad Reel',
    subtitle: 'Content Creation & Editing',
    badge: 'Highest Views & Sales',
    poster: smImg,
    embedUrl: 'https://www.instagram.com/reel/DehAGsYzQik/embed/',
  },
];

export const ReelsShowcaseSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingReel, setPlayingReel] = useState<ReelItem | null>(null);

  const nextIndex = (activeIndex + 1) % INSTAGRAM_REELS.length;
  const activeReel = INSTAGRAM_REELS[activeIndex];
  const nextReel = INSTAGRAM_REELS[nextIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + INSTAGRAM_REELS.length) % INSTAGRAM_REELS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % INSTAGRAM_REELS.length);
  };

  return (
    <section className="py-20 sm:py-28 bg-[#070908] text-white relative overflow-hidden border-b border-white/10">
      <div className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#008000]/15 blur-[150px]" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">
              CONTENT CREATION &amp; VIDEO EDITING
            </div>

            <div className="space-y-1">
              <div className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#00C853]">
                HIGHEST VIEWS &amp; SALES
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.12]">
                Videos Built to Capture Attention &amp; Convert.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-md mx-auto lg:mx-0">
              Watch our top-performing content creation and video editing work right here—crafted for high retention, organic reach, and measurable sales impact.
            </p>

            {/* Prev / Next Controls */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Reel"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#00C853] hover:text-[#00C853] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Reel"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#00C853] hover:text-[#00C853] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="text-xs text-neutral-400 font-semibold ml-2">
                {activeReel.number} / 0{INSTAGRAM_REELS.length}
              </span>
            </div>
          </div>

          {/* Right Column: Exact Tall 9:16 2-Card UI */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="flex items-center justify-center gap-5 sm:gap-7 w-full">
              {/* Large Active 9:16 Card */}
              <AnimatePresence mode="wait">
                <motion.button
                  key={activeReel.id}
                  type="button"
                  onClick={() => setPlayingReel(activeReel)}
                  initial={{ opacity: 0, scale: 0.97, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: -8 }}
                  transition={{ duration: 0.25 }}
                  aria-label={`Play ${activeReel.title}`}
                  className="group relative w-[250px] sm:w-[285px] aspect-[9/16] rounded-3xl overflow-hidden border border-[#00C853]/55 shadow-[0_24px_60px_-15px_rgba(0,200,83,0.22)] text-center cursor-pointer"
                >
                  <img
                    src={activeReel.poster}
                    alt={activeReel.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />

                  <div className="relative z-10 h-full flex flex-col justify-between p-6">
                    <div />
                    <div className="mx-auto w-14 h-14 rounded-full bg-[#008000] group-hover:bg-[#00C853] text-white flex items-center justify-center shadow-[0_0_28px_rgba(0,200,83,0.5)] group-hover:scale-110 transition-all duration-300">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                    <div className="space-y-2.5">
                      <div>
                        <div className="text-base sm:text-lg font-bold text-white">
                          {activeReel.title}
                        </div>
                        <div className="text-xs text-neutral-300 mt-0.5">
                          {activeReel.subtitle}
                        </div>
                      </div>
                      <div className="inline-block bg-[#008000] group-hover:bg-[#00C853] text-white text-[11px] font-bold px-4 py-1.5 rounded-full transition-colors">
                        {activeReel.badge}
                      </div>
                    </div>
                  </div>
                </motion.button>
              </AnimatePresence>

              {/* Smaller Peeking 9:16 Card */}
              <button
                type="button"
                onClick={handleNext}
                aria-label={`Select ${nextReel.title}`}
                className="hidden sm:block group relative w-[195px] md:w-[220px] aspect-[9/16] rounded-3xl overflow-hidden border border-white/15 hover:border-[#00C853]/50 opacity-80 hover:opacity-100 transition-all duration-300 text-center cursor-pointer"
              >
                <img
                  src={nextReel.poster}
                  alt={nextReel.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/25" />

                <div className="relative z-10 h-full flex flex-col justify-between p-5">
                  <div />
                  <div className="mx-auto w-12 h-12 rounded-full bg-[#008000] group-hover:bg-[#00C853] text-white flex items-center justify-center shadow-lg transition-colors">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="text-sm font-bold text-white truncate">
                        {nextReel.title}
                      </div>
                      <div className="text-[11px] text-neutral-300 mt-0.5 truncate">
                        {nextReel.subtitle}
                      </div>
                    </div>
                    <div className="inline-block bg-[#008000] text-white text-[10px] font-bold px-3.5 py-1 rounded-full">
                      {nextReel.badge}
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {INSTAGRAM_REELS.map((reel, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${reel.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-6 bg-[#00C853]' : 'w-1.5 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Container>

      {/* In-Page Video Player Modal */}
      <AnimatePresence>
        {playingReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPlayingReel(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[340px] h-[560px] max-h-[88vh] rounded-3xl overflow-hidden border border-[#00C853]/50 bg-black shadow-2xl flex flex-col"
            >
              <button
                type="button"
                onClick={() => setPlayingReel(null)}
                aria-label="Close video player"
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/70 hover:bg-[#008000] text-white border border-white/20 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative flex-1 w-full bg-black overflow-hidden">
                <iframe
                  src={playingReel.embedUrl}
                  title={playingReel.title}
                  scrolling="no"
                  className="absolute -top-[56px] left-0 w-[calc(100%+18px)] h-[780px] border-0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

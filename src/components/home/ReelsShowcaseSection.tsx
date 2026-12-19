import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '../common/Container';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import video1 from '../../assets/videos/1.mp4';
import video2 from '../../assets/videos/2.mp4';
import video3 from '../../assets/videos/3.mp4';
import video4 from '../../assets/videos/4.mp4';
import video5 from '../../assets/videos/5.mp4';

interface ReelVideoItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  src: string;
}

const LOCAL_REELS: ReelVideoItem[] = [
  {
    id: 'video-01',
    number: '01',
    title: 'High-Reach Brand Reel',
    subtitle: 'Content Creation & Editing',
    src: video1,
  },
  {
    id: 'video-02',
    number: '02',
    title: 'Commercial Promo Edit',
    subtitle: 'Content Creation & Editing',
    src: video2,
  },
  {
    id: 'video-03',
    number: '03',
    title: 'Product Showcase Reel',
    subtitle: 'Content Creation & Editing',
    src: video3,
  },
  {
    id: 'video-04',
    number: '04',
    title: 'Sales-Focused Ad Reel',
    subtitle: 'Content Creation & Editing',
    src: video4,
  },
  {
    id: 'video-05',
    number: '05',
    title: 'Personal Branding Reel',
    subtitle: 'Personal Presence & Editing',
    src: video5,
  },
];

export const ReelsShowcaseSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const prevIndex = (activeIndex - 1 + LOCAL_REELS.length) % LOCAL_REELS.length;
  const nextIndex = (activeIndex + 1) % LOCAL_REELS.length;
  const prevReel = LOCAL_REELS[prevIndex];
  const activeReel = LOCAL_REELS[activeIndex];
  const nextReel = LOCAL_REELS[nextIndex];

  const selectIndex = (idx: number, dir = 1) => {
    setDirection(dir);
    setIsPlaying(false);
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    selectIndex(prevIndex, -1);
  };

  const handleNext = () => {
    selectIndex(nextIndex, 1);
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#070908] text-white relative overflow-hidden border-b border-white/10">
      {/* Subtle Ambient Emerald Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[420px] rounded-full bg-[#008000]/15 blur-[150px]" />

      <Container className="relative z-10">
        {/* Centered Section Header */}
        <div className="max-w-4xl mx-auto text-center space-y-2.5 mb-10 sm:mb-12">
          <h2 className="text-section-heading text-white">
            Videos Built to Capture Attention &amp; Convert.
          </h2>
          <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed max-w-2xl mx-auto">
            Watch our top-performing content creation and video editing work right here—crafted for high retention, organic reach, and measurable sales impact.
          </p>
        </div>

        {/* Centered 3-Video Carousel with Left & Right Arrow Buttons */}
        <div className="relative flex items-center justify-center gap-2 min-[375px]:gap-3 sm:gap-5 lg:gap-7">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Video"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-white/15 bg-white/[0.05] hover:bg-[#008000] hover:border-[#008000] text-white flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0 z-20"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Left Side Preview Video */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Select ${prevReel.title}`}
            className="hidden md:block group relative w-[180px] lg:w-[210px] aspect-[9/16] rounded-2xl overflow-hidden border border-white/15 hover:border-[#00C853]/50 bg-black opacity-75 hover:opacity-100 transition-all duration-200 text-center cursor-pointer shrink-0"
          >
            <video
              src={`${prevReel.src}#t=0.1`}
              preload="metadata"
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
            <div className="relative z-10 h-full flex flex-col justify-between p-4">
              <div />
              <div className="mx-auto w-11 h-11 rounded-full bg-[#008000] group-hover:bg-[#00C853] text-white flex items-center justify-center shadow-lg transition-colors">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white truncate">
                  {prevReel.title}
                </div>
                <div className="text-[11px] text-neutral-300 mt-0.5 truncate">
                  {prevReel.subtitle}
                </div>
              </div>
            </div>
          </button>

          {/* Center Active 9:16 Video Player */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeReel.id}
              custom={direction}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, x: direction > 0 ? 22 : -22 }
              }
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, x: direction > 0 ? -22 : 22 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              drag={!isPlaying && !shouldReduceMotion ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -45 || info.velocity.x < -300) {
                  handleNext();
                } else if (info.offset.x > 45 || info.velocity.x > 300) {
                  handlePrev();
                }
              }}
              className="group relative w-[196px] min-[375px]:w-[235px] sm:w-[265px] lg:w-[285px] aspect-[9/16] rounded-3xl overflow-hidden border border-[#00C853]/60 bg-black shadow-[0_24px_60px_-15px_rgba(0,200,83,0.25)] shrink-0 touch-pan-y"
            >
              <video
                ref={videoRef}
                src={`${activeReel.src}#t=0.1`}
                preload="metadata"
                playsInline
                controls={isPlaying}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              />

              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={`Play ${activeReel.title}`}
                  className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/85 via-black/25 to-black/15 flex flex-col justify-between p-6 text-center cursor-pointer"
                >
                  <div />
                  <div className="mx-auto w-14 h-14 rounded-full bg-[#008000] group-hover:bg-[#00C853] text-white flex items-center justify-center shadow-[0_0_28px_rgba(0,200,83,0.5)] group-hover:scale-110 transition-all duration-200">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-white">
                      {activeReel.title}
                    </div>
                    <div className="text-xs text-neutral-300 mt-0.5">
                      {activeReel.subtitle}
                    </div>
                  </div>
                </button>
              )}

              {isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Pause video"
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-[#008000] text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Pause className="w-4 h-4" />
                </button>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Right Side Preview Video */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Select ${nextReel.title}`}
            className="hidden md:block group relative w-[180px] lg:w-[210px] aspect-[9/16] rounded-2xl overflow-hidden border border-white/15 hover:border-[#00C853]/50 bg-black opacity-75 hover:opacity-100 transition-all duration-200 text-center cursor-pointer shrink-0"
          >
            <video
              src={`${nextReel.src}#t=0.1`}
              preload="metadata"
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
            <div className="relative z-10 h-full flex flex-col justify-between p-4">
              <div />
              <div className="mx-auto w-11 h-11 rounded-full bg-[#008000] group-hover:bg-[#00C853] text-white flex items-center justify-center shadow-lg transition-colors">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white truncate">
                  {nextReel.title}
                </div>
                <div className="text-[11px] text-neutral-300 mt-0.5 truncate">
                  {nextReel.subtitle}
                </div>
              </div>
            </div>
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Video"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-white/15 bg-white/[0.05] hover:bg-[#008000] hover:border-[#008000] text-white flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0 z-20"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Pagination Dots + Counter */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <div className="flex items-center gap-2">
            {LOCAL_REELS.map((reel, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => selectIndex(idx, idx > activeIndex ? 1 : -1)}
                  aria-label={`Show ${reel.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#00C853]'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

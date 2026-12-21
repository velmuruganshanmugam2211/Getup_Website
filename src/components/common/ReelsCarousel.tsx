import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { WhatsAppIcon } from './BrandIcons';

export interface ReelCarouselItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  whatsappHref?: string;
}

interface ReelCardProps {
  reel: ReelCarouselItem;
  isActive: boolean;
  absDistance: number;
  mobileOrder: number;
  desktopOrder: number;
  isInView: boolean;
  isMuted: boolean;
  userPaused: boolean;
  shouldReduceMotion: boolean;
  onSelect: () => void;
  onToggleMute: () => void;
  onForceMute: () => void;
  onUserPauseChange: (paused: boolean) => void;
  onEnded: () => void;
}

const ReelCard: React.FC<ReelCardProps> = ({
  reel,
  isActive,
  absDistance,
  mobileOrder,
  desktopOrder,
  isInView,
  isMuted,
  userPaused,
  shouldReduceMotion,
  onSelect,
  onToggleMute,
  onForceMute,
  onUserPauseChange,
  onEnded,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const isMutedRef = useRef(isMuted);
  const [isPlaying, setIsPlaying] = useState(false);

  // Sync mute state cleanly across toggles
  useEffect(() => {
    isMutedRef.current = isMuted;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
  }, [isMuted]);

  // Play only the active card when in viewport and not manually paused; pause & reset inactive cards
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (!isActive) {
      vid.pause();
      if (vid.readyState >= 1 && vid.currentTime > 0.2) {
        vid.currentTime = 0.1;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = 'scaleX(0)';
      }
      return;
    }

    if (!isInView || userPaused) {
      vid.pause();
      return;
    }

    let cancelled = false;
    vid.muted = isMutedRef.current;

    const attemptPlay = async () => {
      try {
        if (vid.ended || vid.currentTime <= 0.15) {
          vid.currentTime = 0;
        }
        await vid.play();
      } catch (err) {
        const isNotAllowed =
          err instanceof DOMException && err.name === 'NotAllowedError';
        if (!cancelled && isNotAllowed && !vid.muted) {
          vid.muted = true;
          isMutedRef.current = true;
          onForceMute();
          try {
            await vid.play();
          } catch {
            // Leave paused if browser blocks playback completely
          }
        }
      }
    };

    void attemptPlay();

    return () => {
      cancelled = true;
    };
  }, [isActive, isInView, userPaused, onForceMute]);

  // Pause cleanly on unmount
  useEffect(() => {
    const vid = videoRef.current;
    return () => {
      vid?.pause();
    };
  }, []);

  const handleLoadedMetadata = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (!isActive && vid.currentTime === 0) {
      vid.currentTime = 0.1;
    }
  };

  const handleCardClick = () => {
    if (!isActive) {
      onSelect();
      return;
    }

    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      onUserPauseChange(false);
      vid.muted = isMutedRef.current;
      void vid.play().catch(() => {});
    } else {
      onUserPauseChange(true);
      vid.pause();
    }
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    const bar = progressBarRef.current;
    if (!isActive || !vid || !bar || !vid.duration) return;
    const pct = Math.min(Math.max((vid.currentTime / vid.duration) * 100, 0), 100);
    bar.style.transform = `scaleX(${pct / 100})`;
  };

  // Symmetrical spotlight sizing: center playing reel is clearly the largest focal point
  const sizeClass = isActive
    ? 'w-[228px] min-[355px]:w-[250px] sm:w-[280px] lg:w-[240px] xl:w-[275px] 2xl:w-[300px]'
    : absDistance === 1
      ? 'w-[calc(50%-0.375rem)] sm:w-[175px] md:w-[185px] lg:w-[170px] xl:w-[205px] 2xl:w-[225px]'
      : 'w-[calc(50%-0.375rem)] sm:w-[175px] md:w-[185px] lg:w-[140px] xl:w-[170px] 2xl:w-[185px]';

  const visualStateClass = isActive
    ? 'border-[#00C853]/85 opacity-100 shadow-[0_26px_65px_-14px_rgba(0,200,83,0.42)] z-20'
    : absDistance === 1
      ? 'border-white/20 opacity-80 hover:opacity-100 hover:border-[#00C853]/55 z-10'
      : 'border-white/15 opacity-60 hover:opacity-90 hover:border-[#00C853]/45 z-0';

  return (
    <motion.article
      layout={!shouldReduceMotion}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      style={
        {
          '--m-order': mobileOrder,
          '--d-order': desktopOrder,
        } as React.CSSProperties
      }
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      aria-label={isActive ? `${isPlaying ? 'Pause' : 'Play'} ${reel.title}` : `Play ${reel.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      className={`order-[var(--m-order)] lg:order-[var(--d-order)] shrink-0 group relative aspect-[9/16] rounded-2xl sm:rounded-3xl overflow-hidden bg-black border transition-[border-color,opacity,box-shadow] duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C853] ${sizeClass} ${visualStateClass}`}
    >
      <video
        ref={videoRef}
        src={reel.src}
        preload={isActive ? 'auto' : 'metadata'}
        muted={isActive ? isMuted : true}
        playsInline
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => {
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = 'scaleX(0)';
          }
          onEnded();
        }}
        className="w-full h-full object-cover pointer-events-none"
      />

      {/* Gradient Scrim for Legibility */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isActive
            ? 'bg-gradient-to-t from-black/85 via-transparent to-black/35'
            : 'bg-gradient-to-t from-black/90 via-black/35 to-black/20'
        }`}
      />

      {/* Active Controls (Top-Right): Mute/Unmute + Pause */}
      {isActive && (
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMute();
            }}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            title={isMuted ? 'Unmute' : 'Mute'}
            className="w-9 h-9 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 hover:bg-[#008000] hover:border-[#008000] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#4ADE80]" />
            )}
          </button>

          {isPlaying && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick();
              }}
              aria-label="Pause video"
              title="Pause"
              className="w-9 h-9 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 hover:bg-[#008000] hover:border-[#008000] text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <Pause className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Center Play Indicator (shown on inactive cards or when active card is paused) */}
      {(!isActive || !isPlaying) && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className={`rounded-full bg-[#008000] group-hover:bg-[#00C853] text-white flex items-center justify-center transition-all duration-200 ${
              isActive
                ? 'w-14 h-14 sm:w-16 sm:h-16 shadow-[0_0_32px_rgba(0,200,83,0.6)] group-hover:scale-110'
                : 'w-9 h-9 sm:w-10 sm:h-10 shadow-lg group-hover:scale-105'
            }`}
          >
            <Play
              className={`fill-current ml-0.5 ${
                isActive ? 'w-6 h-6 sm:w-7 sm:h-7' : 'w-3.5 h-3.5 sm:w-4 sm:h-4'
              }`}
            />
          </div>
        </div>
      )}

      {/* Bottom Title & Subtitle */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 text-center ${
          isActive ? 'p-4 sm:p-5' : 'p-2.5 sm:p-3'
        }`}
      >
        <div
          className={`font-bold leading-snug line-clamp-1 ${
            isActive
              ? 'text-sm sm:text-base text-white'
              : 'text-[10px] sm:text-xs text-white/90'
          }`}
        >
          {reel.title}
        </div>
        <div
          className={`mt-0.5 line-clamp-1 ${
            isActive
              ? 'text-[11px] sm:text-xs text-neutral-300'
              : 'text-[9px] sm:text-[10px] text-neutral-400'
          }`}
        >
          {reel.subtitle}
        </div>
      </div>

      {/* Thin Bottom Progress Bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/15">
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className={`h-full w-full bg-[#00C853] origin-left transition-transform duration-150 ease-linear ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </motion.article>
  );
};

interface ReelsCarouselProps {
  reels: ReelCarouselItem[];
}

export const ReelsCarousel: React.FC<ReelsCarouselProps> = ({ reels }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  const handleToggleMute = useCallback(() => setIsMuted((prev) => !prev), []);
  const handleForceMute = useCallback(() => setIsMuted(true), []);

  const handleSelect = useCallback((idx: number) => {
    setUserPaused(false);
    setActiveIndex(idx);
  }, []);

  const handlePrev = useCallback(() => {
    setUserPaused(false);
    setActiveIndex((prev) => (prev - 1 + reels.length) % reels.length);
  }, [reels.length]);

  const handleNext = useCallback(() => {
    setUserPaused(false);
    setActiveIndex((prev) => (prev + 1) % reels.length);
  }, [reels.length]);

  if (reels.length === 0) return null;

  const total = reels.length;
  const half = Math.floor(total / 2);
  const activeReel = reels[activeIndex];
  const allowSingleRowDesktop = total <= 6;

  return (
    <div ref={containerRef}>
      {/* Active Playing Video Centered & Enlarged — All Remaining Videos Visible Beside It */}
      <div
        className={`flex flex-wrap items-center justify-center gap-3 lg:gap-4 xl:gap-5 ${
          allowSingleRowDesktop ? 'lg:flex-nowrap' : ''
        }`}
      >
        {/* Mobile/Tablet line-break puts the enlarged active reel alone & centered on row 1 */}
        {total > 1 && (
          <div aria-hidden="true" className="lg:hidden basis-full h-0 order-1" />
        )}

        {reels.map((reel, idx) => {
          const isActive = idx === activeIndex;
          const rawOffset = (idx - activeIndex + total) % total;
          const signedOffset =
            rawOffset > total - 1 - half ? rawOffset - total : rawOffset;
          const desktopOrder = signedOffset + half;
          const absDistance = Math.abs(signedOffset);
          const mobileOrder = isActive ? 0 : idx + 2;

          return (
            <ReelCard
              key={reel.id}
              reel={reel}
              isActive={isActive}
              absDistance={absDistance}
              mobileOrder={mobileOrder}
              desktopOrder={desktopOrder}
              isInView={isInView}
              isMuted={isMuted}
              userPaused={userPaused}
              shouldReduceMotion={shouldReduceMotion}
              onSelect={() => handleSelect(idx)}
              onToggleMute={handleToggleMute}
              onForceMute={handleForceMute}
              onUserPauseChange={setUserPaused}
              onEnded={handleNext}
            />
          );
        })}
      </div>

      {/* Controls Row: Prev Arrow + Pagination Dots + Live Counter + Next Arrow */}
      <div className="flex flex-col items-center justify-center gap-4 mt-8">
        <div className="flex items-center gap-3 sm:gap-4">
          {/* {total > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Video"
              className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.05] hover:bg-[#008000] hover:border-[#008000] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )} */}

          {/* <div className="flex items-center gap-2">
            {reels.map((reel, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  aria-label={`Show ${reel.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#00C853]'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              );
            })}
          </div> */}

          {/* <span className="text-[11px] font-semibold text-neutral-400 tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span> */}

          {/* {total > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Video"
              className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.05] hover:bg-[#008000] hover:border-[#008000] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button> */}
          {/* )} */}
        </div>

        {activeReel.whatsappHref && (
          <a
            href={activeReel.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#00C853]/40 bg-[#008000]/15 hover:bg-[#008000] px-4 py-2 text-xs font-semibold text-white transition-colors"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
            <span>Enquire About {activeReel.title}</span>
          </a>
        )}
      </div>
    </div>
  );
};

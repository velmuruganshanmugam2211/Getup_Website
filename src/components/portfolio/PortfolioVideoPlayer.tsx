import React, { useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { WhatsAppIcon } from '../common/BrandIcons';
import { createPortfolioWhatsAppLink, type PortfolioItem } from '../../data/portfolio';

interface PortfolioVideoPlayerProps {
  item: PortfolioItem;
  index: number;
}

export const PortfolioVideoPlayer: React.FC<PortfolioVideoPlayerProps> = ({
  item,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {
        // Ignore browser play interruption errors
      });
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <article className="group rounded-2xl overflow-hidden bg-[#141915] border border-[#242C25] shadow-lg flex flex-col">
      {/* Vertical 9:16 Video Frame */}
      <div
        className="relative w-full aspect-[9/16] bg-[#080B08] overflow-hidden cursor-pointer"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={item.videoUrl}
          playsInline
          loop
          muted={isMuted}
          preload="metadata"
          onEnded={() => setIsPlaying(false)}
          className="w-full h-full object-cover"
        />

        {/* Top Bar: Reel number + Mute Control */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="pointer-events-auto inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm text-white hover:bg-[#008000] transition-colors border border-white/15 cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Center Play / Pause Button */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
            isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100 bg-black/25'
          }`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
            className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#008000] text-white shadow-xl hover:bg-[#009900] hover:scale-105 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-0.5" />
            )}
          </button>
        </div>

        {/* Bottom Caption Gradient */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/45 to-transparent">
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#00C853] mb-1">
            {item.subCategory}
          </span>
          <h3 className="text-sm font-bold text-white leading-snug">
            {item.title}
          </h3>
        </div>
      </div>

      {/* Card Footer */}
      <div className="p-3.5 bg-[#141915] border-t border-[#242C25] flex items-center justify-between gap-2">
        <p className="text-xs text-[#A3ADA5] line-clamp-1">
          {item.description}
        </p>
        <a
          href={createPortfolioWhatsAppLink(item.title)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${item.title} on WhatsApp`}
          title={`Enquire about ${item.title} on WhatsApp`}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#008000]/20 text-[#00C853] hover:bg-[#008000] hover:text-white transition-colors shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
        </a>
      </div>
    </article>
  );
};

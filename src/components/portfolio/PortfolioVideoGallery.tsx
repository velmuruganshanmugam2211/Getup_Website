import React from 'react';
import { Container } from '../common/Container';
import { ReelsCarousel, type ReelCarouselItem } from '../common/ReelsCarousel';
import {
  PORTFOLIO_VIDEOS,
  createPortfolioWhatsAppLink,
} from '../../data/portfolio';

const PORTFOLIO_REELS: ReelCarouselItem[] = PORTFOLIO_VIDEOS.filter(
  (video): video is typeof video & { videoUrl: string } => Boolean(video.videoUrl)
).map((video) => ({
  id: video.id,
  title: video.title,
  subtitle: video.subCategory,
  src: video.videoUrl,
  whatsappHref: createPortfolioWhatsAppLink(video.title),
}));

export const PortfolioVideoGallery: React.FC = () => {
  return (
    <section
      id="video-reels"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#070908] text-white overflow-hidden"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[420px] rounded-full bg-[#008000]/15 blur-[150px]" />

      <Container className="relative z-10 max-w-[1440px]">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-white mb-4">
            NOT JUST SEEN.{' '}
            <span className="text-[#00C853]">REMEMBERED.</span>
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#B2BCB4]">
            Creative videos and engaging reels designed to capture attention,
            communicate stories and help brands connect with their audience.
          </p>
        </div>

        <ReelsCarousel reels={PORTFOLIO_REELS} />
      </Container>
    </section>
  );
};

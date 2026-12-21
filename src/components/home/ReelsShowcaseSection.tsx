import React from 'react';
import { Container } from '../common/Container';
import { ReelsCarousel, type ReelCarouselItem } from '../common/ReelsCarousel';
import { PORTFOLIO_VIDEOS, getHomeSubtitleForVideo } from '../../data/portfolio';

const LOCAL_REELS: ReelCarouselItem[] = PORTFOLIO_VIDEOS.filter(
  (video): video is typeof video & { videoUrl: string } => Boolean(video.videoUrl)
).map((video) => ({
  id: video.id,
  title: video.title,
  subtitle: getHomeSubtitleForVideo(video),
  src: video.videoUrl,
}));

export const ReelsShowcaseSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#070908] text-white relative overflow-hidden border-b border-white/10">
      {/* Subtle Ambient Emerald Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[420px] rounded-full bg-[#008000]/15 blur-[150px]" />

      <Container className="relative z-10 max-w-[1440px]">
        {/* Centered Section Header */}
        <div className="max-w-4xl mx-auto text-center space-y-2.5 mb-10 sm:mb-12">
          <h2 className="text-section-heading text-white">
            Videos Built to Capture Attention &amp; Convert.
          </h2>
          <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed max-w-2xl mx-auto">
            Watch our top-performing content creation and video editing work right here—crafted for high retention, organic reach, and measurable sales impact.
          </p>
        </div>

        <ReelsCarousel reels={LOCAL_REELS} />
      </Container>
    </section>
  );
};

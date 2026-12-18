import React from 'react';
import { Container } from '../common/Container';
import { PORTFOLIO_VIDEOS } from '../../data/portfolio';
import { PortfolioVideoPlayer } from './PortfolioVideoPlayer';

export const PortfolioVideoGallery: React.FC = () => {
  return (
    <section
      id="video-reels"
      className="py-16 sm:py-20 lg:py-24 bg-[#0B0F0B] text-white"
    >
      <Container>
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-white mb-4">
            NOT JUST SEEN.{' '}
            <span className="text-[#00C853]">REMEMBERED.</span>
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#B2BCB4]">
            Creative videos and engaging reels designed to capture attention,
            communicate stories and help brands connect with their audience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PORTFOLIO_VIDEOS.map((video, idx) => (
            <PortfolioVideoPlayer key={video.id} item={video} index={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
};

import React, { useState } from 'react';
import { PageTransition } from '../../components/layout/PageTransition';
import type { PortfolioFilterCategory } from '../../data/portfolio';
import { PortfolioHero } from '../../components/portfolio/PortfolioHero';
import { PortfolioGallery } from '../../components/portfolio/PortfolioGallery';
import { PortfolioVideoGallery } from '../../components/portfolio/PortfolioVideoGallery';
import { InstagramShowcase } from '../../components/portfolio/InstagramShowcase';
import { PortfolioCTA } from '../../components/portfolio/PortfolioCTA';

export const Works: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilterCategory>('ALL');

  const showVideos =
    activeFilter === 'ALL' || activeFilter === 'REELS & VIDEOS';

  return (
    <PageTransition>
      <main>
        <PortfolioHero />
        <PortfolioGallery
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
        />
        {showVideos && <PortfolioVideoGallery />}
        <InstagramShowcase />
        <PortfolioCTA />
      </main>
    </PageTransition>
  );
};

export default Works;

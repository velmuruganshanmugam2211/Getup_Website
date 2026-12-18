import React, { useMemo, useState } from 'react';
import { Container } from '../common/Container';
import {
  PORTFOLIO_POSTERS,
  type PortfolioFilterCategory,
  type PortfolioItem,
} from '../../data/portfolio';
import { PortfolioFilters } from './PortfolioFilters';
import { PortfolioCard } from './PortfolioCard';
import { PortfolioLightbox } from './PortfolioLightbox';

interface PortfolioGalleryProps {
  activeFilter: PortfolioFilterCategory;
  onSelectFilter: (filter: PortfolioFilterCategory) => void;
}

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  activeFilter,
  onSelectFilter,
}) => {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredPosters = useMemo(() => {
    if (activeFilter === 'REELS & VIDEOS') return [];
    if (activeFilter === 'ALL' || activeFilter === 'POSTERS') {
      return PORTFOLIO_POSTERS;
    }
    return PORTFOLIO_POSTERS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const currentIndex = selectedItem
    ? filteredPosters.findIndex((i) => i.id === selectedItem.id)
    : -1;

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedItem(filteredPosters[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex >= 0 && currentIndex < filteredPosters.length - 1) {
      setSelectedItem(filteredPosters[currentIndex + 1]);
    }
  };

  return (
    <section id="portfolio-gallery" className="py-14 sm:py-16 lg:py-20 bg-white">
      <Container>
        {/* Header & Filter Bar */}
        <div className="flex flex-col gap-6  mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008000] block mb-2">
                COMPLETE CREATIVE GALLERY
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111312] tracking-tight">
                {activeFilter === 'REELS & VIDEOS'
                  ? 'Video & Reels Showcase'
                  : 'Posters, Branding & Social Creatives'}
              </h2>
            </div>
          </div>

          <PortfolioFilters
            activeFilter={activeFilter}
            onSelectFilter={onSelectFilter}
          />
        </div>

        {/* Poster Grid */}
        {filteredPosters.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
            {filteredPosters.map((item) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onOpenLightbox={setSelectedItem}
              />
            ))}
          </div>
        )}
      </Container>

      <PortfolioLightbox
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex >= 0 && currentIndex < filteredPosters.length - 1}
      />
    </section>
  );
};

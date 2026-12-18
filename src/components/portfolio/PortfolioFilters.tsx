import React from 'react';
import { cn } from '../../lib/utils';
import { PORTFOLIO_FILTERS, type PortfolioFilterCategory } from '../../data/portfolio';

interface PortfolioFiltersProps {
  activeFilter: PortfolioFilterCategory;
  onSelectFilter: (filter: PortfolioFilterCategory) => void;
}

export const PortfolioFilters: React.FC<PortfolioFiltersProps> = ({
  activeFilter,
  onSelectFilter,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
      {PORTFOLIO_FILTERS.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onSelectFilter(filter)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-[12px] sm:text-[13px] font-semibold tracking-[0.02em] transition-all cursor-pointer border',
              isActive
                ? 'bg-[#008000] text-white border-[#008000] shadow-sm'
                : 'bg-[#F7F9F6] text-[#2B312D] border-[#E2E6E2] hover:border-[#008000] hover:text-[#008000] hover:bg-white'
            )}
          >
            <span>{filter}</span>
          </button>
        );
      })}
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { WhatsAppIcon } from '../common/BrandIcons';
import { createPortfolioWhatsAppLink, type PortfolioItem } from '../../data/portfolio';

interface PortfolioCardProps {
  item: PortfolioItem;
  onOpenLightbox: (item: PortfolioItem) => void;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  item,
  onOpenLightbox,
}) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl overflow-hidden bg-[#F7F9F6] border border-[#E5EAE5] shadow-xs"
    >
      {/* Natural 4:5 Poster Frame — zero cropping, zero hover overlay */}
      <button
        type="button"
        onClick={() => onOpenLightbox(item)}
        aria-label={`View ${item.title} in full size`}
        className="block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008000]"
      >
        <div className="relative w-full aspect-[4/5] overflow-hidden bg-white">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain"
          />
        </div>
      </button>

      {/* Compact Card Footer */}
      <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-white border-t border-[#EFF2EF]">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#008000] truncate">
            {item.client || item.category}
          </p>
          <p className="text-xs font-semibold text-[#111312] truncate">
            {item.title}
          </p>
        </div>

        <a
          href={createPortfolioWhatsAppLink(item.title)}
          target="_blank"
          rel="noopener noreferrer"
          title={`Enquire about ${item.title} on WhatsApp`}
          aria-label={`Enquire about ${item.title} on WhatsApp`}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EAF4EA] text-[#008000] hover:bg-[#008000] hover:text-white transition-colors shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
        </a>
      </div>
    </motion.article>
  );
};

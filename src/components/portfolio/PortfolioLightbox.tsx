import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WhatsAppIcon } from '../common/BrandIcons';
import { createPortfolioWhatsAppLink, type PortfolioItem } from '../../data/portfolio';

interface PortfolioLightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const PortfolioLightbox: React.FC<PortfolioLightboxProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) => {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext, hasPrev, hasNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080B08]/90 backdrop-blur-sm p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-[#008000] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev button */}
          {hasPrev && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous poster"
              className="hidden sm:inline-flex absolute left-4 lg:left-8 z-20 items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-[#008000] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Next button */}
          {hasNext && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next poster"
              className="hidden sm:inline-flex absolute right-4 lg:right-8 z-20 items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-[#008000] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Lightbox Card */}
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] max-h-[90vh]"
          >
            {/* Full-size poster */}
            <div className="bg-[#F7F9F6] flex items-center justify-center p-4 sm:p-6 max-h-[60vh] md:max-h-[85vh]">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-[54vh] md:max-h-[78vh] w-auto object-contain rounded-lg shadow-sm"
              />
            </div>

            {/* Poster details */}
            <div className="p-6 sm:p-8 flex flex-col justify-between bg-white overflow-y-auto">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF4EA] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#008000] mb-4">
                  {item.subCategory}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#111312] leading-snug mb-3">
                  {item.title}
                </h3>
                {item.client && (
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6B736E] mb-4">
                    Client: {item.client}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-[#4A524D] mb-6">
                  {item.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#EFF2EF]">
                <a
                  href={createPortfolioWhatsAppLink(item.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#008000] px-5 py-3 text-sm font-semibold text-white hover:bg-[#006600] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire About Similar Design</span>
                </a>

                {(hasPrev || hasNext) && (
                  <div className="flex sm:hidden items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={onPrev}
                      disabled={!hasPrev}
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-full border border-[#D4DDD4] py-2 text-xs font-semibold text-[#111312] disabled:opacity-40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      disabled={!hasNext}
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-full border border-[#D4DDD4] py-2 text-xs font-semibold text-[#111312] disabled:opacity-40"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

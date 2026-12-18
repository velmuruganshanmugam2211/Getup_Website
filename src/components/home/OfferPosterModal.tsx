import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { WhatsAppIcon } from '../common/BrandIcons';
import { BRAND_INFO } from '../../lib/constants';

export const OfferPosterModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const offerWhatsAppUrl = `https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
    'Hi Getup Digital Solutions! I saw your Special Video Editing Offer and would like to book now. Please share the details.'
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Special Offer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl bg-white p-3 sm:p-4 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.65)] border border-white/20"
          >
            {/* Top Close / Cancel Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close offer and enter website"
              className="absolute -top-3 -right-3 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#111312] text-white border-2 border-white shadow-lg hover:bg-[#008000] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Offer Poster Image */}
            <div className="rounded-2xl overflow-hidden bg-[#F7F9F6] border border-[#E5EAE5]">
              <img
                src="/assets/offers/video-editing-offer.jpg"
                alt="Getup Digital Solutions — Special Offer for Creators Video Editing"
                className="w-full max-h-[68vh] object-contain block mx-auto"
              />
            </div>

            {/* Bottom Action Bar */}
            <div className="mt-3 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-[#D4DDD4] bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-[#111312] hover:border-[#008000] hover:text-[#008000] transition-colors cursor-pointer shrink-0"
              >
                Cancel
              </button>

              <a
                href={offerWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#008000] hover:bg-[#006600] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

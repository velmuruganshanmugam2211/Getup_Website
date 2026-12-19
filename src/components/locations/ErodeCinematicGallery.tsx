import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, X } from 'lucide-react';
import { Container } from '../common/Container';
import {
  ERODE_GALLERY_ITEMS,
  type ErodeGalleryItem,
} from '../../data/erodeShowcaseData';
import { cn } from '../../lib/utils';

export const ErodeCinematicGallery: React.FC = () => {
  const [selected, setSelected] = useState<ErodeGalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#EFF2EF]">
      <Container>
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111312] leading-[1.12] mb-3.5">
            A Visual Journey Across{' '}
            <span className="text-[#008000]">Erode</span>
          </h2>
          <p className="text-[15px] sm:text-base text-[#4A524D] leading-relaxed">
            Authentic glimpses of Erode&apos;s rivers, turmeric harvest,
            handloom craft, temples, and fertile green landscapes.
          </p>
        </div>

        {/* Asymmetrical Bento Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[210px] sm:auto-rows-[220px] gap-4">
          {ERODE_GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: (idx % 4) * 0.05 }}
              aria-label={`View ${item.title}`}
              className={cn(
                'group relative rounded-2xl overflow-hidden bg-[#0B0F0B] border border-[#E2E6E2] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008000]',
                item.spanClass
              )}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

              <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#111312] flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm">
                <Expand className="w-3.5 h-3.5" />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-4">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#4ADE80] mb-0.5">
                  {item.category}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {item.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </Container>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-sm p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white hover:bg-[#008000] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-2xl overflow-hidden bg-[#111312] border border-white/15 shadow-2xl"
            >
              <img
                src={selected.image}
                alt={selected.alt}
                className="w-full max-h-[72vh] object-contain bg-black"
              />
              <div className="px-6 py-4 flex items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#4ADE80]">
                    {selected.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {selected.title}
                  </h3>
                </div>
                <span className="text-xs text-neutral-400">Erode, Tamil Nadu</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

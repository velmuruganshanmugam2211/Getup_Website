import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';
import { workData } from '../../data/workData';
import type { WorkCategory } from '../../types/work';

const PREVIEW_CATEGORIES: (WorkCategory | 'All')[] = [
  'All',
  'Branding',
  'Social Media',
  'Video',
  'AI Content',
];

export const WorksPreview: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory | 'All'>('All');

  const filteredWorks = workData
    .filter((w) => (selectedCategory === 'All' ? w.featured : w.category === selectedCategory))
    .slice(0, 4);

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-[#E2E6E2]">
      <Container>
        {/* Clean Header + Minimal Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <h2 className="text-section-heading text-[#111312]">
              Crafted for Growing Brands.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PREVIEW_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#4A524D] bg-[#F7F8F7] hover:text-[#111312]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="worksPreviewTab"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 bg-[#111312] rounded-full"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Simple 2x2 Visual Showcase Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10"
          >
            {filteredWorks.map((work) => (
              <Link
                key={work.id}
                to={work.link || '/works'}
                className="group block"
              >
                {/* Clean Image Frame */}
                <div className="relative aspect-[30/15] w-full rounded-2xl overflow-hidden bg-[#F4F6F4] border border-[#E2E6E2] mb-4">
                  <img
                    src={work.image}
                    alt={work.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                  />
                </div>

                {/* Minimal Editorial Caption */}
                <div className="flex items-start justify-between gap-4 px-1">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#008000] mb-1">
                      <span>{work.category}</span>
                      <span className="text-[#C4C9C4]">•</span>
                      <span className="text-[#6B726E] font-medium truncate">{work.client}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#111312] tracking-[-0.015em] group-hover:text-[#008000] transition-colors duration-150 truncate">
                      {work.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A524D] mt-1 line-clamp-1">
                      {work.description}
                    </p>
                  </div>

                  <span className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E2E6E2] text-[#111312] group-hover:bg-[#008000] group-hover:border-[#008000] group-hover:text-white transition-colors duration-150 shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Clean Bottom Link */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/works"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E2E6E2] hover:border-[#008000] text-sm font-semibold text-[#111312] hover:text-[#008000] transition-colors duration-150"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
};

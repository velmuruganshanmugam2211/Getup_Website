import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { FinalCTA } from '../../components/home/FinalCTA';
import {
  blogData,
  BLOG_CATEGORIES,
  type BlogCategory,
} from '../../data/blogData';
import { cn } from '../../lib/utils';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');

  const featuredArticle = blogData.find((a) => a.featured) || blogData[0];
  const filteredArticles = blogData.filter((a) =>
    selectedCategory === 'All' ? true : a.category === selectedCategory
  );

  return (
    <PageTransition>
      <main>
        {/* Editorial Dark Hero */}
        <section className="relative overflow-hidden bg-[#0B0F0B] text-white pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 border-b border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#008000]/25 blur-[130px]"
          />
          <Container className="relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="h-[2px] w-6 bg-[#008000]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4ADE80]">
                  INSIGHTS &amp; STRATEGY
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.025em] leading-[1.08] text-white mb-5">
                Practical Strategy for{' '}
                <span className="text-[#4ADE80]">Modern Businesses.</span>
              </h1>
              <p className="text-[15px] sm:text-[17px] leading-[1.7] text-neutral-300 max-w-2xl">
                Actionable guides on performance advertising, brand identity,
                commercial video production, and conversion-focused web
                engineering.
              </p>
            </div>
          </Container>
        </section>

        {/* Featured Article Spotlight */}
        {selectedCategory === 'All' && featuredArticle && (
          <section className="py-12 sm:py-16 bg-white border-b border-[#EFF2EF]">
            <Container>
              <Link
                to={`/blog/${featuredArticle.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-3xl overflow-hidden bg-[#F7F9F6] border border-[#E2E6E2] hover:border-[#008000] hover:bg-white hover:shadow-[0_18px_40px_-15px_rgba(0,128,0,0.14)] transition-all duration-200"
              >
                <div className="lg:col-span-6 bg-[#0B0F0B] aspect-[16/9] lg:aspect-auto lg:min-h-[320px] overflow-hidden">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 block"
                  />
                </div>
                <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="inline-flex items-center rounded-full bg-[#008000] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      Featured
                    </span>
                    <span className="text-[#008000] font-bold uppercase tracking-wider">
                      {featuredArticle.category}
                    </span>
                    <span className="text-[#525A55]">• {featuredArticle.date}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#111312] group-hover:text-[#008000] transition-colors leading-snug">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A524D] leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-[#E2E6E2]">
                    <span className="text-xs font-medium text-[#525A55] inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#008000]" />
                      {featuredArticle.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-[#008000]">
                      Read Article <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </Container>
          </section>
        )}

        {/* Filterable Article Grid */}
        <section className="py-14 sm:py-20 bg-white">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#EFF2EF]">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111312] tracking-tight">
                All Articles
              </h2>
              <div className="flex flex-wrap gap-2">
                {BLOG_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        'px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border',
                        isActive
                          ? 'bg-[#008000] text-white border-[#008000] shadow-xs'
                          : 'bg-[#F7F9F6] text-[#2B312D] border-[#E2E6E2] hover:border-[#008000] hover:text-[#008000] hover:bg-white'
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filteredArticles.map((article, idx) => (
                <motion.div
                  key={article.slug}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <Link
                    to={`/blog/${article.slug}`}
                    className="group h-full flex flex-col bg-white border border-[#E2E6E2] hover:border-[#008000] hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(0,128,0,0.14)] rounded-2xl overflow-hidden transition-all duration-200"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B0F0B] border-b border-[#E2E6E2]">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="rounded-full bg-[#EAF4EA] px-2.5 py-0.5 text-[11px] text-[#008000] font-bold uppercase tracking-wider">
                            {article.category}
                          </span>
                          <span className="text-[#525A55] font-medium">
                            {article.date}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-[#111312] group-hover:text-[#008000] transition-colors leading-snug">
                          {article.title}
                        </h3>
                        <p className="text-sm text-[#4A524D] leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#EFF2EF] flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#525A55] inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#008000]" />
                          {article.readTime}
                        </span>
                        <span className="text-[#008000] inline-flex items-center gap-1">
                          Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        <FinalCTA />
      </main>
    </PageTransition>
  );
};

export default BlogPage;

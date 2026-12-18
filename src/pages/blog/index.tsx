import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { FinalCTA } from '../../components/home/FinalCTA';
import {
  blogData,
  BLOG_CATEGORIES,
  type BlogCategory,
} from '../../data/blogData';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');

  const featuredArticle = blogData.find((a) => a.featured) || blogData[0];
  const filteredArticles = blogData.filter((a) =>
    selectedCategory === 'All' ? true : a.category === selectedCategory
  );

  return (
    <PageTransition>
      <main>
        <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000] mb-3.5">
                <span className="w-4 h-[1.5px] bg-[#008000]" />
                <span>Insights & Articles</span>
              </div>
              <h1 className="text-hero-display text-[#111312] mb-4">
                Practical Strategy for{' '}
                <span className="text-[#008000]">Modern Businesses.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
                Actionable guides on performance advertising, brand identity, commercial video production, and conversion-focused web engineering.
              </p>
            </div>
          </Container>
        </section>

        {selectedCategory === 'All' && featuredArticle && (
          <section className="py-12 sm:py-14 bg-white border-b border-[#E2E6E2]">
            <Container>
              <Link
                to={`/blog/${featuredArticle.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-2xl bg-[#F7F8F7] border border-[#E2E6E2] hover:border-[#008000]/40 transition-colors"
              >
                <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#E2E6E2] bg-white aspect-[16/10]">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-[#008000] font-bold uppercase">
                      Featured • {featuredArticle.category}
                    </span>
                    <span className="text-[#525A55]">• {featuredArticle.date}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#111312] group-hover:text-[#008000] transition-colors">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#525A55] leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-[#525A55] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredArticle.readTime} • By {featuredArticle.author}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#008000]">
                      Read Article <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </Container>
          </section>
        )}

        <section className="py-16 sm:py-20 bg-white">
          <Container>
            <div className="flex flex-wrap gap-2 mb-10">
              {BLOG_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#111312] text-white'
                        : 'bg-[#F7F8F7] text-[#525A55] border border-[#E2E6E2] hover:border-[#111312]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArticles.map((article) => (
                <Link
                  key={article.slug}
                  to={`/blog/${article.slug}`}
                  className="group flex flex-col bg-white border border-[#E2E6E2] hover:border-[#008000]/40 rounded-2xl overflow-hidden transition-colors"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#F7F8F7] border-b border-[#E2E6E2]">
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
                        <span className="text-[#008000] font-bold uppercase">
                          {article.category}
                        </span>
                        <span className="text-[#525A55]">{article.date}</span>
                      </div>
                      <h3 className="text-xl font-bold text-[#111312] group-hover:text-[#008000] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[#525A55] leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EFF2EF] flex items-center justify-between text-xs text-[#525A55]">
                      <span>
                        {article.author} • {article.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#111312] group-hover:text-[#008000]">
                        Read <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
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

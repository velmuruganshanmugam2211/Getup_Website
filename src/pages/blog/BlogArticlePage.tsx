import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { FinalCTA } from '../../components/home/FinalCTA';
import { getBlogBySlug, blogData } from '../../data/blogData';

export const BlogArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = getBlogBySlug(slug);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const related = blogData.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <PageTransition>
      <main>
        <article className="pt-28 pb-16 sm:pt-32 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-3xl mx-auto">
              <Link
                to="/resources/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525A55] hover:text-[#008000] mb-8 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Articles</span>
              </Link>

              <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
                <span className="rounded-full bg-[#EAF4EA] px-3 py-1 text-[#008000] font-bold uppercase tracking-wider">
                  {article.category}
                </span>
                <span className="text-[#525A55] font-medium">• {article.date}</span>
                <span className="text-[#525A55] font-medium inline-flex items-center gap-1">
                  • <Clock className="w-3.5 h-3.5 text-[#008000]" /> {article.readTime}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111312] tracking-tight leading-[1.18] mb-8">
                {article.title}
              </h1>

              <div className="rounded-2xl overflow-hidden border border-[#E2E6E2] mb-10 aspect-[16/9] bg-[#0B0F0B] shadow-sm">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-lg text-[#222624] leading-relaxed font-medium mb-10 pb-8 border-b border-[#EFF2EF]">
                {article.excerpt}
              </p>

              <div className="space-y-8">
                {article.sections.map((section) => (
                  <section key={section.heading} className="space-y-3">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#111312]">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p, i) => (
                      <p key={i} className="text-base text-[#4A524D] leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#F7F9F6] border border-[#D4E9D4] space-y-4">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#008000]">
                  Key Takeaways
                </div>
                <ul className="space-y-3">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#111312]">
                      <CheckCircle2 className="w-4 h-4 text-[#008000] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-8 border-t border-[#E2E6E2] flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm font-medium text-[#525A55]">
                  Want to apply these strategies to your business?
                </span>
                <Button href="/contact" variant="primary" size="md" showArrow className="rounded-full">
                  Get a Quote
                </Button>
              </div>
            </div>
          </Container>
        </article>

        <section className="py-16 bg-[#F7F9F6]">
          <Container>
            <div className="max-w-3xl mx-auto">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#525A55] mb-6">
                More Articles
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/blog/${item.slug}`}
                    className="group bg-white border border-[#E2E6E2] hover:border-[#008000] rounded-2xl overflow-hidden transition-all hover:shadow-md"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B0F0B] border-b border-[#E2E6E2]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#008000] mb-1.5">
                        {item.category}
                      </div>
                      <h3 className="font-bold text-base text-[#111312] group-hover:text-[#008000] transition-colors mb-2 leading-snug">
                        {item.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-[#525A55]">
                        <span>{item.readTime}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#008000]" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <FinalCTA />
      </main>
    </PageTransition>
  );
};

export default BlogArticlePage;

import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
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
        <article className="pt-32 pb-20 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-3xl mx-auto">
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525A55] hover:text-[#008000] mb-8"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Articles</span>
              </Link>

              <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
                <span className="text-[#008000] font-bold uppercase">
                  {article.category}
                </span>
                <span className="text-[#525A55]">• {article.date}</span>
                <span className="text-[#525A55] inline-flex items-center gap-1">
                  • <Clock className="w-3.5 h-3.5" /> {article.readTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#111312] tracking-tight leading-[1.15] mb-6">
                {article.title}
              </h1>

              <div className="flex items-center gap-3 pb-8 mb-8 border-b border-[#E2E6E2]">
                <div className="w-10 h-10 rounded-full bg-[#111312] text-white flex items-center justify-center font-bold text-sm">
                  {article.author.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#111312]">{article.author}</div>
                  <div className="text-xs text-[#525A55]">{article.authorRole}</div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#E2E6E2] mb-10 aspect-[16/9] bg-[#F7F8F7]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-lg text-[#323834] leading-relaxed font-medium mb-10">
                {article.excerpt}
              </p>

              <div className="space-y-8">
                {article.sections.map((section) => (
                  <section key={section.heading} className="space-y-3">
                    <h2 className="text-2xl font-bold text-[#111312]">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p, i) => (
                      <p key={i} className="text-base text-[#525A55] leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#F7F8F7] border border-[#E2E6E2] space-y-4">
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
                <span className="text-sm text-[#525A55]">
                  Want to apply these strategies to your business?
                </span>
                <Button href="/contact" variant="primary" size="md" showArrow className="rounded-full">
                  Get a Quote
                </Button>
              </div>
            </div>
          </Container>
        </article>

        <section className="py-16 bg-[#F7F8F7]">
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
                    className="bg-white border border-[#E2E6E2] hover:border-[#008000] rounded-xl p-5 transition-colors"
                  >
                    <div className="text-xs font-bold text-[#008000] mb-1.5">
                      {item.category}
                    </div>
                    <h3 className="font-bold text-base text-[#111312] mb-2">
                      {item.title}
                    </h3>
                    <div className="text-xs text-[#525A55]">{item.readTime}</div>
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

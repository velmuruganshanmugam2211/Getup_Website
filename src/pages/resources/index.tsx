import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FileText, Briefcase, ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { FinalCTA } from '../../components/home/FinalCTA';
import { blogData } from '../../data/blogData';

const RESOURCE_HUB_CARDS = [
  {
    title: 'Growth & Marketing Blog',
    description:
      'Actionable guides on Meta & Google advertising, commercial video production, brand positioning, and conversion-focused web development.',
    href: '/resources/blog',
    count: `${blogData.length} Articles`,
    Icon: FileText,
  },
  {
    title: 'Digital Growth Playbooks',
    description:
      'Structured checklists and practical frameworks for launching campaigns, auditing ad accounts, and planning brand collateral.',
    href: '/resources/ebooks',
    count: '3 Playbooks',
    Icon: BookOpen,
  },
  {
    title: 'Client Case Studies',
    description:
      'Real client engagements across hospitality, interior architecture, fitness, retail, and B2B services.',
    href: '/case-studies',
    count: '6 Brand Engagements',
    Icon: Briefcase,
  },
];

export const ResourcesPage: React.FC = () => {
  return (
    <PageTransition>
      <main>
        <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-3xl"> 
              <h1 className="text-hero-display text-[#111312] mb-4">
                Resources Built for{' '}
                <span className="text-[#008000]">Business Owners.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
                Explore our articles, practical playbooks, and documented client case studies to plan your next marketing or web initiative.
              </p>
            </div>
          </Container>
        </section>

        <section className="py-14 sm:py-16 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {RESOURCE_HUB_CARDS.map((card) => {
                const Icon = card.Icon;
                return (
                  <Link
                    key={card.title}
                    to={card.href}
                    className="group bg-[#F9FAF9] hover:bg-white rounded-2xl p-6 sm:p-7 border border-[#E2E6E2] hover:border-[#008000]/50 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E6E2] group-hover:bg-[#008000] group-hover:border-[#008000] group-hover:text-white text-[#008000] flex items-center justify-center transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-semibold text-[#525A55] bg-white border border-[#E2E6E2] px-2.5 py-1 rounded-full">
                          {card.count}
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-[#111312] group-hover:text-[#008000] transition-colors mb-2">
                        {card.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#525A55] leading-relaxed mb-6">
                        {card.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E2E6E2] flex items-center justify-between text-xs font-semibold text-[#111312] group-hover:text-[#008000]">
                      <span>Explore</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>

        <FinalCTA />
      </main>
    </PageTransition>
  );
};

export default ResourcesPage;

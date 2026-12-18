import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from '../../components/common/BrandIcons';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { FinalCTA } from '../../components/home/FinalCTA';
import { BRAND_INFO } from '../../lib/constants';

const PLAYBOOKS = [
  {
    title: 'Local Brand Meta & Google Ads Launch Checklist',
    category: 'Paid Advertising',
    points: [
      'Structuring geo-targeted audiences around your service radius',
      'Setting up clean Meta Pixel & Google Tag Manager conversion events',
      '3-hook creative testing framework for Reels and static ads',
    ],
  },
  {
    title: 'High-Retention Commercial Reels Production Guide',
    category: 'Video & Content',
    points: [
      'Scripting 3-second visual hooks that stop feed scrolling',
      'Lighting, framing, and audio clarity for on-location shoots',
      'Structuring product demos with clear WhatsApp & enquiry CTAs',
    ],
  },
  {
    title: 'Conversion-Focused Business Website Blueprint',
    category: 'Web Engineering',
    points: [
      'Above-the-fold clarity: value proposition, proof, and primary CTA',
      'Mobile-first speed optimization and clean navigation architecture',
      'Connecting enquiry forms directly to WhatsApp and CRM workflows',
    ],
  },
];

export const EbooksPage: React.FC = () => {
  return (
    <PageTransition>
      <main>
        <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="mb-5">
              <Link
                to="/resources"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525A55] hover:text-[#008000] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Resources</span>
              </Link>
            </div>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000] mb-3.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Digital Growth Playbooks</span>
              </div>
              <h1 className="text-hero-display text-[#111312] mb-4">
                Practical Guides &amp;{' '}
                <span className="text-[#008000]">Execution Checklists.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
                Actionable frameworks used by our team to plan ad campaigns, video shoots, and high-converting business websites.
              </p>
            </div>
          </Container>
        </section>

        <section className="py-14 sm:py-16 bg-white">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PLAYBOOKS.map((guide) => (
                <div
                  key={guide.title}
                  className="bg-[#F9FAF9] rounded-2xl p-6 border border-[#E2E6E2] flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#008000] mb-2">
                      {guide.category}
                    </span>
                    <h2 className="text-lg font-bold text-[#111312] mb-4 leading-snug">
                      {guide.title}
                    </h2>
                    <ul className="space-y-2.5 mb-6">
                      {guide.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-[#525A55]">
                          <CheckCircle2 className="w-4 h-4 text-[#008000] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
                      `Hi Getup Digital Solutions, please share the "${guide.title}" playbook.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full bg-white hover:bg-[#008000] text-[#111312] hover:text-white border border-[#E2E6E2] hover:border-[#008000] py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    <span>Request via WhatsApp</span>
                  </a>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <FinalCTA />
      </main>
    </PageTransition>
  );
};

export default EbooksPage;

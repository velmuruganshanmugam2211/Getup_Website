import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';

export const NotFoundPage: React.FC = () => {
  return (
    <PageTransition>
      <main className="pt-28 pb-20 bg-white min-h-[70vh] flex items-center">
        <Container>
          <div className="max-w-xl mx-auto text-center space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#008000] bg-[#EAF5EA] px-3.5 py-1.5 rounded-full">
              404 — Page Not Found
            </span>
            <h1 className="text-hero-display text-[#111312]">
              We couldn&apos;t find that page.
            </h1>
            <p className="text-sm sm:text-base text-[#525A55] leading-relaxed">
              The link may have moved or the URL might be mistyped. Use the links below to jump back to our main sections.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-[#111312] hover:bg-[#008000] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-[#F7F8F7] hover:bg-[#EAF5EA] text-[#111312] hover:text-[#008000] border border-[#E2E6E2] px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </main>
    </PageTransition>
  );
};

export default NotFoundPage;

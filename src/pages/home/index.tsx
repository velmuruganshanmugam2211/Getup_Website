import React from 'react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Hero } from '../../components/home/Hero';
import { OfferPosterModal } from '../../components/home/OfferPosterModal';
import { TrustSection } from '../../components/home/TrustSection';
import { ServicesPreview } from '../../components/home/ServicesPreview';
import { WhyGetup } from '../../components/home/WhyGetup';
import { ProcessSection } from '../../components/home/ProcessSection';
import { WorksPreview } from '../../components/home/WorksPreview';
import { ReelsShowcaseSection } from '../../components/home/ReelsShowcaseSection';
import { ResultsSection } from '../../components/home/ResultsSection';
import { IndustriesSection } from '../../components/home/IndustriesSection';
import { TeamPreview } from '../../components/home/TeamPreview';
import { ReviewsSection } from '../../components/home/ReviewsSection';
import { TechStackSection } from '../../components/home/TechStackSection';
import { FinalCTA } from '../../components/home/FinalCTA';

export const Home: React.FC = () => {
  return (
    <PageTransition>
      <OfferPosterModal />
      <main>
        <Hero />
        <TrustSection />
        <ServicesPreview />
        <WhyGetup />
        <ProcessSection />
        <WorksPreview />
        <ReelsShowcaseSection />
        <IndustriesSection />
        <ResultsSection />
        <TeamPreview />
        <ReviewsSection />
        <TechStackSection />
        <FinalCTA />
      </main>
    </PageTransition>
  );
};

export default Home;

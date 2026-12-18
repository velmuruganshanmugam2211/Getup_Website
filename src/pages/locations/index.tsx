import React from 'react';
import { PageTransition } from '../../components/layout/PageTransition';
import { ErodeHero } from '../../components/locations/ErodeHero';
import { ErodeDestinationsSection } from '../../components/locations/ErodeDestinationsSection';
import { ErodeCinematicGallery } from '../../components/locations/ErodeCinematicGallery';
import { ErodeOfficeSection } from '../../components/locations/ErodeOfficeSection';
import { FinalCTA } from '../../components/home/FinalCTA';

export const LocationsPage: React.FC = () => {
  return (
    <PageTransition>
      <main>
        <ErodeHero />
        {/* <ErodePrideSection /> */}
        <ErodeCinematicGallery />
        <ErodeDestinationsSection />
        {/* <WhyErodeSpecial /> */}
        <ErodeOfficeSection />
        <FinalCTA />
      </main>
    </PageTransition>
  );
};

export default LocationsPage;

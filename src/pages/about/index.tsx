import React from 'react';
import { PageTransition } from '../../components/layout/PageTransition';
import { AboutHero } from '../../components/about/AboutHero';
import { AboutStory } from '../../components/about/AboutStory';
import { CollegeMemoriesSection } from '../../components/about/CollegeMemoriesSection';
import { JourneyTimelineSection } from '../../components/about/JourneyTimelineSection';
import { AboutFoundersSquad } from '../../components/about/AboutFoundersSquad';
import { AboutServicesAndValues } from '../../components/about/AboutServicesAndValues';
import { AboutCTA } from '../../components/about/AboutCTA';

export const About: React.FC = () => {
  return (
    <PageTransition>
      <main>
        <AboutHero />
        <AboutStory />
        <CollegeMemoriesSection />
        <JourneyTimelineSection />
        <AboutFoundersSquad />
        <AboutServicesAndValues />
        <AboutCTA />
      </main>
    </PageTransition>
  );
};

export default About;

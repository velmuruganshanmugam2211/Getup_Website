import React from 'react';
import { PageTransition } from '../../components/layout/PageTransition';
import { CareerHero } from '../../components/careers/CareerHero';
import { JobListing } from '../../components/careers/JobListing';
import { CareerApplicationForm } from '../../components/careers/CareerApplicationForm';

export const Careers: React.FC = () => {
  return (
    <PageTransition>
      <main>
        <CareerHero />
        <JobListing />
        <CareerApplicationForm />
      </main>
    </PageTransition>
  );
};

export default Careers;

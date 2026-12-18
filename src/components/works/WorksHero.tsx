import React from 'react';
import { Container } from '../common/Container';
import { Badge } from '../common/Badge';

export const WorksHero: React.FC = () => {
  return (
    <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F6F7F5] border-b border-[#E5E7E5]">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="green" className="mb-3.5">
            OUR PORTFOLIO & CASE STUDIES
          </Badge>
          <h1 className="text-hero-display text-[#111312] mb-4">
            Work That Makes Brands <span className="text-[#008000]">Noticeable.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
            Explore our featured client campaigns, Meta ad performance reports, branding collateral, and AI content creations.
          </p>
        </div>
      </Container>
    </section>
  );
};

import React from 'react';
import { Container } from '../common/Container';
import { Badge } from '../common/Badge';

export const ServicesHero: React.FC = () => {
  return (
    <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F6F7F5] border-b border-[#E5E7E5]">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="green" className="mb-3.5">
            OUR DIGITAL SERVICES
          </Badge>
          <h1 className="text-hero-display text-[#111312] mb-4">
            Everything Your Brand Needs to{' '}
            <span className="text-[#008000]">Grow Digitally.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
            From strategic paid campaigns and social media visual execution to AI content catalogues and high-converting custom websites.
          </p>
        </div>
      </Container>
    </section>
  );
};

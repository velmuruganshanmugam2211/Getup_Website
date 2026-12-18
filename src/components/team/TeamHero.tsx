import React from 'react';
import { Container } from '../common/Container';
import { Badge } from '../common/Badge';

export const TeamHero: React.FC = () => {
  return (
    <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F6F7F5] border-b border-[#E5E7E5]">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="green" className="mb-3.5">
            GETUP DIGITAL LEADERSHIP
          </Badge>
          <h1 className="text-hero-display text-[#111312] mb-4">
            Meet Our Expert <span className="text-[#008000]">Team.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
            Passionate creative directors, digital marketing leads, and campaign operation specialists working together to drive brand growth.
          </p>
        </div>
      </Container>
    </section>
  );
};

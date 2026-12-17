import React from 'react';
import { Container } from '../common/Container';
import { clientData } from '../../data/clientData';

export const TrustSection: React.FC = () => {
  const marqueeClients = [...clientData, ...clientData, ...clientData];

  return (
    <section className="py-14 md:py-18 bg-white border-b border-[#E2E6E2] overflow-hidden">
      <Container>
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#525A55]">
            Trusted by Ambitious Brands
          </p>
        </div>
      </Container>

      <div className="relative w-full overflow-hidden py-2 mask-fade-x">
        <div className="animate-marquee flex items-center gap-12 sm:gap-16">
          {marqueeClients.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              className="flex items-center justify-center shrink-0 h-20 sm:h-24 w-44 sm:w-52"
            >
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

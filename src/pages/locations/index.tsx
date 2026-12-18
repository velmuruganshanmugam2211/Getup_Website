import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { FinalCTA } from '../../components/home/FinalCTA';
import { LOCATIONS_DATA } from '../../data/locationsData';

export const LocationsPage: React.FC = () => {
  return (
    <PageTransition>
      <main>
        <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000] mb-3.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Our Location</span>
              </div>
              <h1 className="text-hero-display text-[#111312] mb-4">
                Based in{' '}
                <span className="text-[#008000]">Erode, Tamil Nadu.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
                Getup Digital Solutions operates exclusively from our Erode branch, partnering with businesses for digital marketing, branding, creative production, and web development.
              </p>
            </div>
          </Container>
        </section>

        <section className="py-14 sm:py-16 bg-white">
          <Container>
            <div className="max-w-xl">
              {LOCATIONS_DATA.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className="group bg-[#F9FAF9] hover:bg-white rounded-2xl p-6 border border-[#E2E6E2] hover:border-[#008000]/50 hover:shadow-md transition-all duration-150 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#008000]">
                        {loc.region}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white border border-[#E2E6E2] group-hover:bg-[#008000] group-hover:border-[#008000] group-hover:text-white flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-[#111312] group-hover:text-[#008000] transition-colors mb-2">
                      {loc.city}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#525A55] leading-relaxed mb-4">
                      {loc.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E6E2] flex flex-wrap gap-1.5">
                    {loc.keyIndustries.slice(0, 3).map((ind) => (
                      <span
                        key={ind}
                        className="text-[11px] font-medium text-[#4A524D] bg-white border border-[#E2E6E2] px-2.5 py-0.5 rounded-md"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <FinalCTA />
      </main>
    </PageTransition>
  );
};

export default LocationsPage;

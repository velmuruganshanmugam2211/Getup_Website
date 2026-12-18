import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, MapPin, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from '../../components/common/BrandIcons';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { FinalCTA } from '../../components/home/FinalCTA';
import { getLocationBySlug, LOCATIONS_DATA } from '../../data/locationsData';
import { DEDICATED_SERVICES } from '../../data/servicesCatalog';
import { BRAND_INFO } from '../../lib/constants';
import { NotFoundPage } from '../not-found';

export const LocationDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const locationItem = getLocationBySlug(slug);

  if (!locationItem) {
    return <NotFoundPage />;
  }

  const recommendedServices = DEDICATED_SERVICES.filter((s) =>
    locationItem.recommendedServiceSlugs.includes(s.slug)
  );

  const otherLocations = LOCATIONS_DATA.filter((l) => l.slug !== locationItem.slug);

  return (
    <PageTransition>
      <main>
        {/* Hero */}
        <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="mb-5">
              <Link
                to="/locations"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525A55] hover:text-[#008000] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Locations</span>
              </Link>
            </div>

            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000]">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {locationItem.city} • {locationItem.region}
                </span>
              </div>
              <h1 className="text-hero-display text-[#111312]">
                {locationItem.headline}
              </h1>
              <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-2xl">
                {locationItem.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button href="/contact" variant="primary" size="md" showArrow className="rounded-full">
                  Get a Quote in {locationItem.city}
                </Button>
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
                    `Hi Getup Digital Solutions, I am looking for digital marketing / web services in ${locationItem.city}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF4EA] text-[#111312] border border-[#D5DBD6] hover:border-[#008000] px-4.5 py-2.5 rounded-full text-sm font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* Local Focus & Industries */}
        <section className="py-14 sm:py-16 bg-white border-b border-[#E2E6E2]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000]">
                  Regional Strategy
                </p>
                <h2 className="text-section-heading text-[#111312]">
                  Built for {locationItem.city} Businesses
                </h2>
                <p className="text-sm sm:text-base text-[#525A55] leading-relaxed">
                  {locationItem.localFocus}
                </p>
              </div>

              <div className="lg:col-span-5 bg-[#F9FAF9] rounded-2xl p-6 border border-[#E2E6E2]">
                <h3 className="text-sm font-bold text-[#111312] mb-3">
                  Key Industries We Serve in {locationItem.city}
                </h3>
                <ul className="space-y-2.5">
                  {locationItem.keyIndustries.map((ind) => (
                    <li key={ind} className="flex items-center gap-2.5 text-sm text-[#4A524D]">
                      <CheckCircle2 className="w-4 h-4 text-[#008000] shrink-0" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Recommended Services */}
        <section className="py-14 sm:py-16 bg-[#F7F8F7] border-b border-[#E2E6E2]">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008000] mb-1.5">
                  Core Capabilities
                </p>
                <h2 className="text-section-heading text-[#111312]">
                  Popular Services in {locationItem.city}
                </h2>
              </div>
              <Link
                to="/services"
                className="text-xs font-semibold text-[#008000] hover:underline"
              >
                View all 12 services →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {recommendedServices.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group bg-white rounded-2xl p-6 border border-[#E2E6E2] hover:border-[#008000]/50 hover:shadow-sm transition-all flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#008000] mb-1">
                      {service.categoryLabel}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#111312] group-hover:text-[#008000] transition-colors mb-1.5">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#525A55] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#525A55] group-hover:text-[#008000] shrink-0 mt-1" />
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* Other Locations */}
        {otherLocations.length > 0 && (
          <section className="py-12 bg-white">
            <Container>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#525A55] mb-4">
                Other Cities We Serve
              </div>
              <div className="flex flex-wrap gap-2.5">
                {otherLocations.map((loc) => (
                  <Link
                    key={loc.slug}
                    to={`/locations/${loc.slug}`}
                    className="px-4 py-2 rounded-full bg-[#F7F8F7] hover:bg-[#EAF5EA] border border-[#E2E6E2] hover:border-[#008000]/40 text-xs font-semibold text-[#111312] hover:text-[#008000] transition-colors"
                  >
                    {loc.city}
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        )}

        <FinalCTA />
      </main>
    </PageTransition>
  );
};

export default LocationDetailPage;

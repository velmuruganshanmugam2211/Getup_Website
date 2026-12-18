import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { Container } from '../common/Container';
import { MailBrandIcon, WhatsAppIcon } from '../common/BrandIcons';
import { BRAND_INFO } from '../../lib/constants';

export const ErodeOfficeSection: React.FC = () => {
  const directionsUrl =
    'https://www.google.com/maps/search/?api=1&query=Erode,+Tamil+Nadu';
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
    'Hi Getup Digital Solutions! I visited your Erode location page and would like to discuss a project.'
  )}`;

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#EFF2EF]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Agency Location & Contact Details */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111312] tracking-tight leading-[1.14]">
                Rooted in Erode.{' '}
                <span className="text-[#008000]">
                  Building Digital Growth Everywhere.
                </span>
              </h2>

              <p className="text-[15px] sm:text-base text-[#4A524D] leading-relaxed">
                Based in Erode, Tamil Nadu, Getup Digital Solutions helps
                businesses grow through creative digital marketing, branding,
                website development, social media management and digital
                experiences.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl bg-[#F7F9F6] border border-[#E2E6E2] p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008000]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Office Location</span>
                </div>
                <p className="text-sm font-semibold text-[#111312]">
                  {BRAND_INFO.location}
                </p>
                <p className="text-xs text-[#525A55] flex items-center gap-1.5 pt-1">
                  <Clock className="w-3 h-3 text-[#008000]" />
                  <span>Mon–Sat · 9:30 AM – 7:00 PM IST</span>
                </p>
              </div>

              <div className="rounded-2xl bg-[#F7F9F6] border border-[#E2E6E2] p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008000]">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Direct Contact</span>
                </div>
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="block text-sm font-semibold text-[#111312] hover:text-[#008000] transition-colors"
                >
                  {BRAND_INFO.phoneFormatted}
                </a>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center gap-1.5 text-xs text-[#525A55] hover:text-[#008000] transition-colors break-all"
                >
                  <MailBrandIcon className="w-3 h-3 text-[#008000] shrink-0" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#008000] hover:bg-[#006600] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4DDD4] bg-white hover:border-[#008000] hover:text-[#008000] px-6 py-3 text-sm font-semibold text-[#111312] transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#008000]" />
                <span>Get Directions</span>
              </a>

              <Link
                to="/locations/erode"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#008000] hover:underline ml-1"
              >
                <span>Services in Erode</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Full-Fill Erode Google Map */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full h-full min-h-[340px] lg:min-h-[400px] rounded-3xl overflow-hidden bg-[#F7F9F6] border border-[#E2E6E2] shadow-sm">
              <iframe
                title="Getup Digital Solutions — Erode, Tamil Nadu"
                src="https://maps.google.com/maps?q=Erode%2C%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 block"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import { MailBrandIcon, WhatsAppIcon } from '../common/BrandIcons';
import { Container } from '../common/Container';
import { BRAND_INFO } from '../../lib/constants';

export const ContactInfo: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Our Office */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111312] tracking-tight">
              Our Office
            </h2>
            <p className="text-sm sm:text-base text-[#525A55] leading-relaxed max-w-sm">
              If you are nearby, you are always welcome to visit us or connect
              with our team directly.
            </p>
          </div>

          {/* Right Column: Erode Branch Details */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#008000] mb-2">
                ERODE, TAMIL NADU (HEAD OFFICE)
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111312] leading-snug">
                Getup Digital Solutions,
                <br />
                Erode, Tamil Nadu, India
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 ">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="group rounded-2xl bg-[#F7F9F6] border border-[#E5EAE5] hover:border-[#008000] p-4 transition-all"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008000] mb-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Phone</span>
                </div>
                <p className="text-sm font-semibold text-[#111312] group-hover:text-[#008000] transition-colors">
                  {BRAND_INFO.phoneFormatted}
                </p>
              </a>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="group rounded-2xl bg-[#F7F9F6] border border-[#E5EAE5] hover:border-[#008000] p-4 transition-all"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008000] mb-1.5">
                  <MailBrandIcon className="w-3.5 h-3.5" />
                  <span>Email</span>
                </div>
                <p className="text-sm font-semibold text-[#111312] group-hover:text-[#008000] transition-colors break-all">
                  {BRAND_INFO.email}
                </p>
              </a>

              <a
                href={`https://wa.me/${BRAND_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#F7F9F6] border border-[#E5EAE5] hover:border-[#008000] p-4 transition-all"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008000] mb-1.5">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </div>
                <p className="text-sm font-semibold text-[#111312] group-hover:text-[#008000] transition-colors">
                  Chat With Our Team
                </p>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#525A55]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#008000]" />
                <span>{BRAND_INFO.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#008000]" />
                <span>Mon – Sun · 9:00 AM – 9:00 PM IST</span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  MessageCircle,
  Copy,
  Check,
  ArrowUp,
} from 'lucide-react';
import { BRAND_INFO, NAV_LINKS } from '../../lib/constants';
import { SERVICE_CATEGORIES, getServicesByCategory } from '../../data/servicesCatalog';
import { Container } from '../common/Container';
import logoLight from '../../assets/brand/logo.svg';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(BRAND_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const topServices = SERVICE_CATEGORIES.flatMap((cat) =>
    getServicesByCategory(cat.key).slice(0, 2)
  );

  return (
    <footer className="bg-[#111312] text-white pt-16 pb-10 border-t border-white/10">
      <Container>
        {/* Main 12-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <img
                src={logoLight}
                alt={BRAND_INFO.name}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              {BRAND_INFO.description}
            </p>

            <div className="flex items-center space-x-2 text-xs text-neutral-400">
              <MapPin className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
              <span>{BRAND_INFO.location} • Mon–Sat 9:30 AM–7:00 PM IST</span>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-300 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-neutral-400 hover:text-[#4ADE80] transition-colors font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-300 mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm">
              {topServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-neutral-400 hover:text-[#4ADE80] transition-colors block"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-300 mb-4">
              Direct Contact
            </h4>

            <div className="bg-white/[0.03] border border-white/10 hover:border-[#008000]/60 rounded-xl p-3.5 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5 text-xs text-neutral-400">
                  <Mail className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>Email</span>
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="text-[11px] text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer"
                  title="Copy email address"
                  type="button"
                >
                  {copied ? (
                    <span className="flex items-center text-[#4ADE80] font-semibold">
                      <Check className="w-3 h-3 mr-0.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="block text-sm font-semibold text-white hover:text-[#4ADE80] transition-colors break-all"
              >
                {BRAND_INFO.email}
              </a>
            </div>

            <a
              href={`tel:${BRAND_INFO.phone}`}
              className="flex items-center gap-3 bg-white/[0.03] border border-white/10 hover:border-[#008000]/60 rounded-xl p-3.5 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#4ADE80] shrink-0" />
              <div>
                <div className="text-[11px] text-neutral-400">Phone</div>
                <div className="text-sm font-bold text-white">{BRAND_INFO.phoneFormatted}</div>
              </div>
            </a>

            <a
              href={`https://wa.me/${BRAND_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between bg-white/[0.03] border border-white/10 hover:border-[#25D366]/60 rounded-xl p-3.5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <div>
                  <div className="text-[11px] text-neutral-400">WhatsApp</div>
                  <div className="text-sm font-bold text-white">Direct Chat</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-500" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            type="button"
            className="inline-flex items-center gap-2 text-neutral-300 hover:text-white transition-colors bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#4ADE80]" />
          </button>
        </div>
      </Container>
    </footer>
  );
};

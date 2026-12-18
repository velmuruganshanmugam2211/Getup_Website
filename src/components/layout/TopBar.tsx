import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../common/BrandIcons';
import { BRAND_INFO } from '../../lib/constants';
import { GETUP_INSTAGRAM_URL } from '../../data/portfolio';

const formatISTTime = (): string => {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date());
};

const TOPBAR_SOCIALS = [
  {
    name: 'WhatsApp',
    href: `https://wa.me/${BRAND_INFO.whatsapp}`,
    icon: <WhatsAppIcon className="w-3.5 h-3.5" />,
  },
  {
    name: 'Instagram',
    href: GETUP_INSTAGRAM_URL,
    icon: <InstagramIcon className="w-3.5 h-3.5" />,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    icon: <FacebookIcon className="w-3.5 h-3.5" />,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: <LinkedInIcon className="w-3.5 h-3.5" />,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/',
    icon: <YouTubeIcon className="w-3.5 h-3.5" />,
  },
];

export const TopBar: React.FC = () => {
  const [istTime, setIstTime] = useState<string>(() => formatISTTime());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIstTime(formatISTTime());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="relative z-50 h-9 bg-[#0B0F0B] text-white border-b border-white/10 overflow-hidden">
      <Container className="h-full">
        <div className="h-full flex items-center justify-between gap-3 text-[11px] sm:text-xs font-medium text-white">
          {/* Left: Live IST Clock + Location (Desktop) / Compact Announcement (Mobile) */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:inline-flex items-center gap-1.5 shrink-0">
              <Clock className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
              <span className="tabular-nums">{istTime}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                IST
              </span>
            </div>

            <span className="hidden lg:inline-block h-3 w-[1px] bg-white/20" />

            <div className="hidden lg:inline-flex items-center gap-1.5 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
              <span>Erode, Tamil Nadu</span>
            </div>

            <span className="hidden xl:inline-block h-3 w-[1px] bg-white/20" />

            <p className="truncate">
              <span className="sm:hidden">Growing Brands Digitally 🚀</span>
              <span className="hidden sm:inline">
                Helping Businesses Grow with Digital Solutions 🚀
              </span>
            </p>
          </div>

          {/* Right: Social Links + Consultation CTA (Desktop/Tablet) / WhatsApp Shortcut (Mobile) */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="hidden md:flex items-center gap-2.5">
              {TOPBAR_SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="text-white hover:text-[#4ADE80] transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <span className="hidden md:inline-block h-3 w-[1px] bg-white/20" />

            {/* Mobile WhatsApp shortcut */}
            <a
              href={`https://wa.me/${BRAND_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Getup Digital Solutions"
              className="sm:hidden inline-flex items-center gap-1 text-white hover:text-[#4ADE80] transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
              <span>WhatsApp</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1 text-white hover:text-[#4ADE80] transition-colors shrink-0"
            >
              <span className="hidden sm:inline">Book a Free Consultation</span>
              <span className="sm:hidden">Consult</span>
              <ArrowRight className="w-3 h-3 text-[#4ADE80]" />
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailBrandIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../../components/common/BrandIcons';
import { PageTransition } from '../../components/layout/PageTransition';
import { Container } from '../../components/common/Container';
import { ContactForm } from '../../components/contact/ContactForm';
import { ContactInfo } from '../../components/contact/ContactInfo';
import { ContactMapAndFAQ } from '../../components/contact/ContactMapAndFAQ';
import { BRAND_INFO } from '../../lib/constants';
import { GETUP_INSTAGRAM_URL } from '../../data/portfolio';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: GETUP_INSTAGRAM_URL,
    icon: <InstagramIcon className="w-4 h-4" />,
  },
  {
    name: 'WhatsApp',
    href: `https://wa.me/${BRAND_INFO.whatsapp}`,
    icon: <WhatsAppIcon className="w-4 h-4" />,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/',
    icon: <YouTubeIcon className="w-4 h-4" />,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: <LinkedInIcon className="w-4 h-4" />,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    icon: <FacebookIcon className="w-4 h-4" />,
  },
];

export const Contact: React.FC = () => {
  return (
    <PageTransition>
      <main>
        {/* Atmospheric Split Hero + Floating Glass-Framed Form Card */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#061F0E] via-[#0A3517] to-[#08190D] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
          {/* Subtle Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#008000]/30 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-[#00C853]/15 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          <Container className="relative z-10">
            {/* Top Centered Contact Us Headline */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.025em] leading-[1.08] text-white mb-3.5">
                Contact <span className="text-[#4ADE80]">Us</span>
              </h1>
              <p className="text-[14.5px] sm:text-base leading-relaxed text-white/75">
                We&apos;re here to help! Whether you have questions, need a
                growth strategy, or want to explore working together, our team
                is ready to assist you.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 text-white space-y-6"
              >
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#4ADE80]">
                  ( GET IN TOUCH )
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-[1.12] text-white">
                  Let&apos;s Build Your Brand&apos;s Next Chapter
                </h2>

                <p className="text-[15px] leading-relaxed text-white/80 max-w-md">
                  Reach out directly via phone, email, or WhatsApp—or follow us
                  across our social platforms.
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={`https://wa.me/${BRAND_INFO.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#008000] border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#008000] border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#4ADE80]" />
                    <span>{BRAND_INFO.phoneFormatted}</span>
                  </a>

                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#008000] border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    <MailBrandIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
                    <span>Email Us</span>
                  </a>
                </div>

                {/* Follow Us Social Media Icons */}
                <div className="pt-4 border-t border-white/15">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/60 mb-3">
                    Follow Us
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#008000] hover:border-[#008000] transition-all"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Floating Glass-Framed Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7"
              >
                <ContactForm />
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Bottom Clean White Office Section */}
        <ContactInfo />

        {/* Map & FAQ Section */}
        <ContactMapAndFAQ />
      </main>
    </PageTransition>
  );
};

export default Contact;

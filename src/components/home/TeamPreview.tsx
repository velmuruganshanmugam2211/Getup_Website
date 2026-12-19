import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { siWhatsapp, siInstagram } from 'simple-icons';
import { Container } from '../common/Container';
import { teamData } from '../../data/teamData';
import { BRAND_INFO } from '../../lib/constants';
import rohitAvatar from '../../assets/images/team/avatars/rohit_creator_avatar_1797574954516.jpg';
import dhanushAvatar from '../../assets/images/team/avatars/dhanush_avatar_1797574898585.jpg';
import velmuruganAvatar from '../../assets/images/team/avatars/velmurugan_avatar_1797574931870.jpg';

const AVATARS_BY_ID: Record<string, string> = {
  rohit: rohitAvatar,
  dhanush: dhanushAvatar,
  velmurugan: velmuruganAvatar,
};

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
    <path d={siWhatsapp.path} />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
    <path d={siInstagram.path} />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

const CARD_TILTS = [
  '-rotate-1 lg:-rotate-3 lg:translate-y-2',
  'rotate-1 lg:rotate-2 lg:-translate-y-1',
  '-rotate-1 lg:-rotate-2 lg:translate-y-1',
];

const MONOGRAM_TINTS = [
  'bg-[#EAF5EA] text-[#008000]',
  'bg-[#EEF2F6] text-[#111312]',
  'bg-[#EAF5EA] text-[#006600]',
];

export const TeamPreview: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E2E6E2] overflow-hidden">
      {/* Subtle Flowing Wave SVG */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none block absolute left-0 right-0 top-[54%] -translate-y-1/2 w-full h-24 md:h-36 opacity-35 md:opacity-50"
      >
        <path
          d="M0,120 C220,25 420,185 720,105 C1020,25 1220,180 1440,80"
          fill="none"
          stroke="#008000"
          strokeOpacity="0.22"
          strokeWidth="10.5"
          strokeLinecap="round"
        />
      </svg>

      <Container className="relative z-10">
        {/* Centered Header */}
        <div className="max-w-xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-medium text-[#525A55] mb-2">
            Meet the Strategists Behind Your Growth
          </p>
          <h2 className="text-section-heading text-[#111312]">
            Our Super Squad of{' '}
            <span className="relative inline-block text-[#111312]">
              Creatives
              <svg
                viewBox="0 0 180 12"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 w-full h-2.5"
              >
                <path
                  d="M2 8.5C45 3 125 2.5 178 7.5"
                  stroke="#008000"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* 4 Tilted Floating Squad Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[900px] mx-auto justify-items-center items-center">
          {teamData.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileTap={{ scale: 0.99 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: index * 0.07 }}
              className={`group w-full max-w-[290px] bg-white rounded-2xl p-6 border border-[#E2E6E2] transition-all duration-200 hover:rotate-0 active:rotate-0 hover:-translate-y-1.5 flex flex-col items-center text-center ${
                CARD_TILTS[index % CARD_TILTS.length]
              }`}
            >
              {/* 3D Character Avatar Frame */}
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#F7F8F7] border border-[#E2E6E2] mb-4">
                {AVATARS_BY_ID[member.id] ? (
                  <img
                    src={AVATARS_BY_ID[member.id]}
                    alt={`${member.name} 3D Avatar`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <div
                    className={`w-full h-full flex items-center justify-center text-2xl font-bold ${
                      MONOGRAM_TINTS[index % MONOGRAM_TINTS.length]
                    }`}
                  >
                    {member.name.charAt(0)}
                  </div>
                )}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#111312] group-hover:text-[#008000] transition-colors">
                {member.name}
              </h3>
              <p className="text-xs font-semibold text-[#008000] mt-1 mb-2.5">
                {member.role}
              </p>
              <p className="text-xs text-[#525A55] leading-relaxed line-clamp-2 mb-4">
                {member.description}
              </p>

              {/* WhatsApp, LinkedIn, Instagram Links */}
              <div className="flex items-center justify-center gap-2 pt-3 border-t border-[#EFF2EF] w-full">
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
                    `Hi ${member.name} / Getup Digital Solutions, I would like to connect regarding a project.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat with ${member.name} on WhatsApp`}
                  title="WhatsApp"
                  className="w-8 h-8 rounded-full bg-[#F7F8F7] text-[#25D366] flex items-center justify-center transition-colors duration-150"
                >
                  <WhatsAppIcon />
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  title="LinkedIn"
                  className="w-8 h-8 rounded-full bg-[#F7F8F7] text-[#0A66C2] flex items-center justify-center transition-colors duration-150"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on Instagram`}
                  title="Instagram"
                  className="w-8 h-8 rounded-full bg-[#F7F8F7] text-[#E4405F] flex items-center justify-center transition-colors duration-150"
                >
                  <InstagramIcon />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Actions: Join Our Team + Book A Meeting / WhatsApp */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/careers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111312] hover:text-[#008000] transition-colors px-3 py-2"
          >
            <span>Join Our Team</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#111312] hover:bg-[#008000] text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-xs transition-colors duration-150"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book A Meeting</span>
          </Link>

          <a
            href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
              "Hi Getup Digital Solutions, I'd like to discuss a project."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EB954] text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-xs transition-colors duration-150"
          >
            <WhatsAppIcon />
            <span>In WhatsApp</span>
          </a>
        </div>
      </Container>
    </section>
  );
};

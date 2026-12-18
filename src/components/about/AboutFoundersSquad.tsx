import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../common/Container';
import {
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from '../common/BrandIcons';
import { teamData } from '../../data/teamData';
import { BRAND_INFO } from '../../lib/constants';
import { GETUP_INSTAGRAM_URL } from '../../data/portfolio';
import rohitAvatar from '../../assets/images/team/avatars/rohit_creator_avatar_1797574954516.jpg';
import dhanushAvatar from '../../assets/images/team/avatars/dhanush_avatar_1797574898585.jpg';
import velmuruganAvatar from '../../assets/images/team/avatars/velmurugan_avatar_1797574931870.jpg';
import { cn } from '../../lib/utils';

const AVATARS_BY_ID: Record<string, string> = {
  rohit: rohitAvatar,
  dhanush: dhanushAvatar,
  velmurugan: velmuruganAvatar,
};

export const AboutFoundersSquad: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFounder = teamData[activeIndex];
  const activeAvatar = AVATARS_BY_ID[activeFounder.id];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#0B0F0B] text-white border-y border-white/10">
      <Container>
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-white">
              THREE FRIENDS.{' '}
              <span className="text-[#4ADE80]">ONE COMMON PURPOSE.</span>
            </h2>
            <p className="text-[15px] text-neutral-300 leading-relaxed">
              We don&apos;t always think alike, and we don&apos;t always agree—but
              we share one ambition: building digital solutions that help brands
              truly grow.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#008000] hover:bg-[#009900] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book A Meeting</span>
            </Link>
            <a
              href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
                "Hi Getup Digital Solutions! I'd love to connect with your team."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#25D366] border border-white/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Interactive 2-Column Founder Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Founder Selector Stack */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {teamData.map((member, idx) => {
              const isActive = idx === activeIndex;
              const avatar = AVATARS_BY_ID[member.id];
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'group relative w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer flex items-center gap-4',
                    isActive
                      ? 'bg-[#131C14] border-[#008000] shadow-[0_12px_30px_-10px_rgba(0,128,0,0.35)]'
                      : 'bg-[#111512] border-white/10 hover:border-white/25 hover:bg-[#151A16]'
                  )}
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0 border border-white/15">
                    <img
                      src={avatar}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4ADE80]">
                       {member.experience}
                      </span>
                      <ArrowRight
                        className={cn(
                          'w-4 h-4 transition-transform shrink-0',
                          isActive
                            ? 'text-[#4ADE80] translate-x-0.5'
                            : 'text-neutral-500 group-hover:text-white'
                        )}
                      />
                    </div>
                    <h3 className="text-lg font-bold text-white truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs text-neutral-400 truncate">
                      {member.role}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Founder Spotlight Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFounder.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-3xl bg-[#131914] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-stretch gap-6 sm:gap-8"
              >
                {/* 3D Avatar Frame */}
                <div className="w-full sm:w-56 md:w-64 shrink-0 rounded-2xl overflow-hidden bg-gradient-to-b from-[#EAF4EA] to-[#D7EAD7] border border-white/15 aspect-square sm:aspect-auto">
                  <img
                    src={activeAvatar}
                    alt={`${activeFounder.name} 3D Avatar`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex flex-col justify-between flex-1 space-y-5">
                  <div>
                    <span className="inline-block rounded-full bg-[#008000]/20 border border-[#008000]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#4ADE80] mb-3">
                      {activeFounder.role}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                      {activeFounder.name}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed mb-5">
                      {activeFounder.description}
                    </p>

                    <div className="space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        Core Focus
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeFounder.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 text-xs font-medium text-neutral-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Direct Socials */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <a
                        href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
                          `Hi ${activeFounder.name} & Getup team! I'd like to discuss a project.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Message ${activeFounder.name} on WhatsApp`}
                        className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                      </a>
                      <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${activeFounder.name} on LinkedIn`}
                        className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0A66C2] text-white flex items-center justify-center transition-colors"
                      >
                        <LinkedInIcon className="w-4 h-4" />
                      </a>
                      <a
                        href={GETUP_INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${activeFounder.name} on Instagram`}
                        className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E1306C] text-white flex items-center justify-center transition-colors"
                      >
                        <InstagramIcon className="w-4 h-4" />
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % teamData.length)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Next Founder</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
};

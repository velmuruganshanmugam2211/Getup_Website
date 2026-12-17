import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Megaphone,
  Palette,
  Code2,
  Target,
  Film,
  Users,
  Zap,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { DEDICATED_SERVICES, type DedicatedServiceData } from '../../data/servicesCatalog';

const findService = (slug: string) =>
  DEDICATED_SERVICES.find((s) => s.slug === slug) || DEDICATED_SERVICES[0];

interface BentoServiceCardProps {
  service: DedicatedServiceData;
  Icon: React.ComponentType<{ className?: string }>;
  showDeliverables?: boolean;
  delay?: number;
  className?: string;
}

const BentoServiceCard: React.FC<BentoServiceCardProps> = ({
  service,
  Icon,
  showDeliverables = false,
  delay = 0,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className={className}
    >
      <Link
        to={`/services/${service.slug}`}
        className="group h-full flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-white border border-[#E2E6E2] shadow-2xs hover:bg-gradient-to-br hover:from-[#008000] hover:to-[#005900] hover:border-[#008000] hover:shadow-xl transition-all duration-300"
      >
        <div>
          <div className="flex items-center justify-between mb-5">
            <Icon className="w-7 h-7 text-[#525A55] group-hover:text-white transition-colors duration-300" />
            <ArrowUpRight className="w-4 h-4 text-[#525A55] opacity-0 group-hover:opacity-100 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-[#111312] group-hover:text-white transition-colors duration-300 mb-2.5">
            {service.name}
          </h3>
          <p className="text-sm text-[#525A55] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
            {service.shortDescription}
          </p>

          {showDeliverables && (
            <div className="mt-6 pt-5 border-t border-[#EFF2EF] group-hover:border-white/20 transition-colors duration-300">
              <div className="text-xs font-bold uppercase tracking-wider text-[#111312] group-hover:text-white/90 transition-colors duration-300 mb-3.5">
                Key Deliverables
              </div>
              <ul className="space-y-2.5">
                {service.deliverables.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#222624] group-hover:text-white/95 font-medium transition-colors duration-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#008000] group-hover:text-[#4ADE80] shrink-0 mt-0.5 transition-colors duration-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export const ServicesPreview: React.FC = () => {
  const digitalMarketing = findService('digital-marketing-social-media-management');
  const brandingDesign = findService('graphic-design-brand-identity');
  const webDev = findService('website-web-application-development');
  const paidAds = findService('paid-advertising-campaign-management');
  const videoEditing = findService('video-editing-post-production');
  const influencerMarketing = findService('influencer-creator-marketing');
  const automation = findService('automation-business-workflow-solutions');

  return (
    <section className="py-20 sm:py-24 bg-[#F7F8F7] border-b border-[#E2E6E2]">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#008000] mb-3">
              <span className="w-4 h-[1.5px] bg-[#008000]" />
              <span>Core Capabilities</span>
            </div>
            <h2 className="text-section-heading text-[#111312]">
              Full-Stack Digital Growth Services
            </h2>
            <p className="mt-3 text-base text-[#525A55] leading-relaxed">
              Strategy, creative production, influencer reach, and custom technology unified into one accountable growth partner.
            </p>
          </div>

          <Button href="/services" variant="outline" size="md" showArrow arrowType="up-right" className="shrink-0">
            View All 12 Services
          </Button>
        </div>

        {/* Top Asymmetric Bento Grid (3 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
          <BentoServiceCard
            service={digitalMarketing}
            Icon={Megaphone}
            showDeliverables
            className="lg:row-span-2"
          />

          <div className="flex flex-col gap-5 lg:row-span-2">
            <BentoServiceCard
              service={brandingDesign}
              Icon={Palette}
              delay={0.05}
              className="flex-1"
            />
            <BentoServiceCard
              service={webDev}
              Icon={Code2}
              delay={0.1}
              className="flex-1"
            />
          </div>

          <BentoServiceCard
            service={paidAds}
            Icon={Target}
            showDeliverables
            delay={0.15}
            className="lg:row-span-2"
          />
        </div>

        {/* Bottom Row: 3 Equal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <BentoServiceCard service={videoEditing} Icon={Film} />
          <BentoServiceCard service={influencerMarketing} Icon={Users} delay={0.05} />
          <BentoServiceCard service={automation} Icon={Zap} delay={0.1} />
        </div>
      </Container>
    </section>
  );
};

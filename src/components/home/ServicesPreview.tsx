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
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.4, delay }}
      className={className}
    >
      <Link
        to={`/services/${service.slug}`}
        className="group h-full flex flex-col justify-between rounded-2xl p-5 sm:p-6 bg-[#141715] border border-white/10 hover:bg-[#008000] hover:border-[#008000] active:bg-[#008000] active:border-[#008000] hover:shadow-xl transition-all duration-100 ease-out"
      >
        <div>
          <div className="flex items-center justify-between mb-4">
            <Icon className="w-6 h-6 text-[#4ADE80] group-hover:text-white transition-colors duration-100" />
            <ArrowUpRight className="w-4 h-4 text-white/70 opacity-70 sm:opacity-0 sm:group-hover:opacity-100 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-100" />
          </div>

          <h3 className="text-base sm:text-[17px] font-semibold text-white transition-colors duration-100 mb-2">
            {service.name}
          </h3>
          <p className="text-[13px] sm:text-sm text-neutral-400 group-hover:text-white/90 leading-relaxed transition-colors duration-100">
            {service.shortDescription}
          </p>

          {showDeliverables && (
            <div className="mt-6 pt-5 border-t border-white/10 group-hover:border-white/20 transition-colors duration-100">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-300 group-hover:text-white/90 transition-colors duration-100 mb-3.5">
                Key Deliverables
              </div>
              <ul className="space-y-2.5">
                {service.deliverables.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300 group-hover:text-white/95 font-medium transition-colors duration-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80] group-hover:text-white shrink-0 mt-0.5 transition-colors duration-100" />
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
    <section className="py-14 sm:py-16 lg:py-20 bg-[#0B0D0C] text-white border-b border-white/10">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-5">
          <div className="max-w-2xl">
            <h2 className="text-section-heading text-white">
              Full-Stack Digital Growth Services
            </h2>
          </div>

          <Button
            href="/services"
            variant="outline"
            size="sm"
            showArrow
            arrowType="up-right"
            className="shrink-0 !border-white/20 !text-white hover:!border-[#00C853] hover:!text-[#00C853] hover:!bg-white/[0.04]"
          >
            View All 12 Services
          </Button>
        </div>

        <p className="mb-9 max-w-3xl text-sm sm:text-[15px] text-neutral-400 leading-relaxed">
          Getup Digital Solutions provides end-to-end digital solutions. We create websites, mobile apps, digital marketing strategies, brands, and software solutions for our customers in order to improve their efficiency, enhance their online visibility, and achieve sustainable growth through our advanced technologies.
        </p>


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

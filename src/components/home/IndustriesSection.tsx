import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';

interface IndustryItem {
  title: string;
  description: string;
}

const INDUSTRIES: IndustryItem[] = [
  {
    title: 'Real Estate',
    description:
      'Helping real estate developers and agencies generate qualified buyer leads, showcase properties, and build high-trust digital presence.',
  },
  {
    title: 'Educational Institutions',
    description:
      'Supporting schools, colleges, and training academies with targeted campaigns that boost admissions, student engagement, and brand visibility.',
  },
  {
    title: 'Healthcare & Clinics',
    description:
      'Strengthening clinics, hospitals, and specialists through patient-focused marketing, local SEO, and credible online reputation building.',
  },
  {
    title: 'Restaurants & Cafés',
    description:
      'Driving footfall and online orders with mouth-watering reels, local ad campaigns, and consistent social media storytelling.',
  },
  {
    title: 'Retail & eCommerce',
    description:
      'Scaling product sales with high-converting storefronts, Meta & Google shopping ads, and catalogue-driven performance marketing.',
  },
  {
    title: 'Construction & Interiors',
    description:
      'Attracting high-value residential and commercial clients with portfolio showcases, video walkthroughs, and targeted lead generation.',
  },
  {
    title: 'Travel & Tourism',
    description:
      'Promoting hospitality and travel brands with seasonal destination campaigns, engaging visual reels, and booking-focused landing pages.',
  },
  {
    title: 'Fashion & Lifestyle',
    description:
      'Building aspirational brand identities through influencer collaborations, editorial product shoots, and high-reach social campaigns.',
  },
  {
    title: 'Fitness & Wellness',
    description:
      'Growing gyms, studios, and wellness brands with membership lead funnels, transformation reels, and community-driven social content.',
  },
  {
    title: 'Events & Catering',
    description:
      'Showcasing signature menus and event execution with cohesive brand collateral, festive promotions, and direct inquiry campaigns.',
  },
  {
    title: 'Jewellery & Luxury',
    description:
      'Elevating high-ticket collections with studio-grade product visuals, brand storytelling, and precision-targeted local buyer campaigns.',
  },
  {
    title: 'B2B & Manufacturing',
    description:
      'Positioning industrial and B2B enterprises for distributor and corporate enquiries through modern websites and LinkedIn brand authority.',
  },
];

export const IndustriesSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-[#E2E6E2]">
      <Container>
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="max-w-5xl mx-auto text-center mb-10"
        >
          <h2 className="text-section-heading text-[#111312] mb-3.5">
            Tailored solutions for every{' '}
            <span className="text-[#008000]">industry.</span>
          </h2>
          <p className="text-sm sm:text-[15px] text-[#4A524D] leading-relaxed">
            Getup Digital Solutions crafts custom marketing, creative, and web strategies for businesses across diverse sectors. Whether you are launching a new brand or scaling an established enterprise, every plan is built around how your customers buy — because real growth comes from fit, not formulas.
          </p>
        </motion.div>

        {/* 4-Column Industry Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES.map((industry, idx) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: (idx % 4) * 0.05, ease: 'easeOut' }}
              className="group bg-white hover:bg-[#F7FBF7] rounded-2xl border border-[#E5E8E5] hover:border-[#008000] p-5 sm:p-6 text-center shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(0,128,0,0.16)] transition-all duration-200"
            >
              <h3 className="text-[15px] sm:text-base font-semibold text-[#111312] group-hover:text-[#008000] transition-colors duration-150 mb-2">
                {industry.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#555D58] leading-relaxed">
                {industry.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

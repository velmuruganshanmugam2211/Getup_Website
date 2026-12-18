export interface LocationItem {
  slug: string;
  city: string;
  region: string;
  headline: string;
  summary: string;
  localFocus: string;
  keyIndustries: string[];
  recommendedServiceSlugs: string[];
}

export const LOCATIONS_DATA: LocationItem[] = [
  {
    slug: 'erode',
    city: 'Erode',
    region: 'Erode, Tamil Nadu (Head Office)',
    headline: 'Digital Marketing, Branding & Web Agency in Erode',
    summary:
      'Based in Erode, Tamil Nadu, Getup Digital Solutions is our only branch and creative headquarters—partnering directly with local manufacturers, textile brands, retail showrooms, restaurants, and service businesses to build strong digital growth engines.',
    localFocus:
      'On-ground commercial video shoots, regional Tamil & English ad creatives, and performance Meta & Google campaigns tailored for Erode businesses.',
    keyIndustries: [
      'Textiles & Apparel',
      'Catering & Hospitality',
      'Retail Showrooms',
      'Fitness & Healthcare',
    ],
    recommendedServiceSlugs: [
      'digital-marketing',
      'paid-advertising',
      'video-photography',
      'website-development',
    ],
  },
];

export const getLocationBySlug = (slug?: string): LocationItem | undefined =>
  LOCATIONS_DATA.find((loc) => loc.slug === slug);

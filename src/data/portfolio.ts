const VIDEO_MODULES = import.meta.glob<string>(
  '../assets/videos/*.{mp4,webm,mov}',
  { eager: true, import: 'default' }
);

const KNOWN_REEL_META: Record<
  string,
  { title: string; subCategory: string; homeSubtitle: string; description: string }
> = {
  '1': {
    title: 'High-Reach Brand Reel',
    subCategory: 'Content Creation & Editing',
    homeSubtitle: 'Content Creation & Editing',
    description: 'Vertical short-form brand reel crafted for maximum scroll-stopping retention and organic reach.',
  },
  '2': {
    title: 'Commercial Promo Edit',
    subCategory: 'Promotional Reels',
    homeSubtitle: 'Content Creation & Editing',
    description: 'Fast-paced commercial promotional edit combining dynamic transitions and product storytelling.',
  },
  '3': {
    title: 'Product Showcase Reel',
    subCategory: 'Product Video',
    homeSubtitle: 'Content Creation & Editing',
    description: 'Product-focused vertical reel engineered to highlight key features and drive buyer interest.',
  },
  '4': {
    title: 'Sales-Focused Ad Reel',
    subCategory: 'Paid Ad Creative',
    homeSubtitle: 'Content Creation & Editing',
    description: 'Conversion-oriented advertisement reel tailored for Meta Ads and Instagram Reels campaigns.',
  },
  '5': {
    title: 'Personal Branding Reel',
    subCategory: 'Personal Presence & Editing',
    homeSubtitle: 'Personal Presence & Editing',
    description: 'Authentic personal branding reel built for audience connection, authority, and organic reach.',
  },
};

const formatReelTitle = (baseName: string, index: number): string => {
  if (/^\d+$/.test(baseName)) {
    return `Brand Reel ${String(index + 1).padStart(2, '0')}`;
  }
  return baseName
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
};

export type PortfolioFilterCategory =
  | 'ALL'
  | 'POSTERS'
  | 'BRANDING'
  | 'SOCIAL MEDIA'
  | 'PROMOTIONAL DESIGNS'
  | 'REELS & VIDEOS';

export type PortfolioItemCategory =
  | 'BRANDING'
  | 'SOCIAL MEDIA'
  | 'PROMOTIONAL DESIGNS'
  | 'REELS & VIDEOS';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioItemCategory;
  subCategory: string;
  type: 'poster' | 'video';
  image?: string;
  videoUrl?: string;
  instagramUrl?: string;
  description: string;
  aspectRatio: '4/5' | '9/16';
  client?: string;
}

export const PORTFOLIO_FILTERS: PortfolioFilterCategory[] = [
  'ALL',
  'POSTERS',
  'BRANDING',
  'SOCIAL MEDIA',
  'PROMOTIONAL DESIGNS',
  'REELS & VIDEOS',
];

export const GETUP_WHATSAPP_NUMBER = '918778858467';
export const GETUP_INSTAGRAM_URL = 'https://www.instagram.com/getupdigitalsolution/';

export const createPortfolioWhatsAppLink = (projectTitle?: string): string => {
  const message = projectTitle
    ? `Hi Getup Digital Solutions! I saw your ${projectTitle} in your portfolio and would like to discuss a similar creative project.`
    : `Hi Getup Digital Solutions! I've explored your portfolio and I'm interested in your creative services. I would like to discuss a project. Please share more details.`;

  return `https://wa.me/${GETUP_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const POST_NUMBERS = [
  '1',
  '1-1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '11',
  '12',
  '13',
  '13-1',
  '14',
  '15',
  '16',
  '19',
  '20',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
  '31',
  '32',
  '34',
  '35',
  '37',
  '38',
  '39',
  '40',
  '41',
  '42',
  '43',
  '44',
  '45',
  '46',
  '47',
  '48',
  '49',
  '50',
  '51',
  '52',
  '53',
  '54',
];

const balajiPosters: PortfolioItem[] = [
  {
    id: 'balaji-catering-poster',
    title: 'Balaji Catering — The Best Catering Food in Erode',
    category: 'PROMOTIONAL DESIGNS',
    subCategory: 'Business Advertisements',
    type: 'poster',
    image: '/assets/portfolio/balaji-catering-poster.jpg',
    description: 'Promotional catering campaign creative highlighting A-to-Z catering services in Erode.',
    aspectRatio: '4/5',
    client: 'Balaji Catering',
  },
  ...['1', '2', '3', '4'].map((num) => ({
    id: `balaji-catering-poster-${num}`,
    title: `Balaji Catering — Promotional Creative ${num}`,
    category: 'PROMOTIONAL DESIGNS' as const,
    subCategory: 'Event & Catering Promotions',
    type: 'poster' as const,
    image: `/assets/portfolio/balaji-catering-poster-${num}.jpg`,
    description: `Commercial promotional poster ${num} designed for Balaji Catering's event and wedding services.`,
    aspectRatio: '4/5' as const,
    client: 'Balaji Catering',
  })),
];

const extremePosters: PortfolioItem[] = Array.from({ length: 11 }, (_, idx) => {
  const num = idx + 1;
  return {
    id: `extreme-poster-${num}`,
    title: `Extreme Fitness — Campaign Poster ${num}`,
    category: 'PROMOTIONAL DESIGNS' as const,
    subCategory: 'Business Advertisements',
    type: 'poster' as const,
    image: `/assets/portfolio/extreme-poster-${num}.jpg`,
    description: `High-energy fitness and personal training promotional poster ${num} for Extreme Fitness Studio.`,
    aspectRatio: '4/5' as const,
    client: 'Extreme Fitness',
  };
});

const vigneshwaraPosters: PortfolioItem[] = Array.from({ length: 6 }, (_, idx) => {
  const num = idx + 1;
  return {
    id: `vigneshwara-post-${num}`,
    title: `Vigneshwara Interiors & Exteriors — Design ${num}`,
    category: 'BRANDING' as const,
    subCategory: 'Branding & Graphic Design',
    type: 'poster' as const,
    image: `/assets/portfolio/vigneshwara-interiors-exteriors-post-${num}.jpg`,
    description: `Architectural interior and exterior brand showcase creative ${num} for Vigneshwara Interiors.`,
    aspectRatio: '4/5' as const,
    client: 'Vigneshwara Interiors & Exteriors',
  };
});

const featuredBrandPosters: PortfolioItem[] = [
  {
    id: 'approch-post',
    title: 'Getup Digital Solutions — 360° Services Showcase',
    category: 'BRANDING',
    subCategory: 'Brand Promotions',
    type: 'poster',
    image: '/assets/portfolio/approch-post.jpg',
    description: 'Brand positioning poster presenting Getup Digital Solutions’ core marketing, web, and creative services.',
    aspectRatio: '4/5',
    client: 'Getup Digital Solutions',
  },
  {
    id: 'gu-poster',
    title: 'Getup Digital Solutions — Festive Calendar Creative',
    category: 'BRANDING',
    subCategory: 'Event Posters',
    type: 'poster',
    image: '/assets/portfolio/gu-poster.jpg',
    description: 'Seasonal brand campaign poster crafted in Getup’s signature green visual identity.',
    aspectRatio: '4/5',
    client: 'Getup Digital Solutions',
  },
  {
    id: 'hiring-alerts',
    title: 'Getup Digital Solutions — Video Editor Hiring Poster',
    category: 'PROMOTIONAL DESIGNS',
    subCategory: 'Recruitment & Agency Creatives',
    type: 'poster',
    image: '/assets/portfolio/hiring-alerts.jpg',
    description: 'Agency recruitment poster designed to attract creative video editors and motion talent.',
    aspectRatio: '4/5',
    client: 'Getup Digital Solutions',
  },
  {
    id: 'digital-marketing-bridge',
    title: 'Digital Marketing — Bridging Business to Growth',
    category: 'PROMOTIONAL DESIGNS',
    subCategory: 'Marketing Campaign Creatives',
    type: 'poster',
    image: '/assets/portfolio/frame-2087327660.jpg',
    description: 'Conceptual campaign visual illustrating how digital marketing connects businesses to measurable growth.',
    aspectRatio: '4/5',
    client: 'Getup Digital Solutions',
  },
  {
    id: 'getup-website-launch',
    title: 'Getup Digital Solutions — New Website Launch',
    category: 'BRANDING',
    subCategory: 'Branding & Graphic Design',
    type: 'poster',
    image: '/assets/portfolio/1b50f619e4896b277dc53005799ed712-1.jpg?v=2',
    description: 'Promotional launch creative showcasing Getup Digital Solutions’ responsive web experience.',
    aspectRatio: '4/5',
    client: 'Getup Digital Solutions',
  },
];

const socialMediaPosters: PortfolioItem[] = POST_NUMBERS.map((num, idx) => ({
  id: `social-post-${num}`,
  title: `Social Media Campaign Creative #${idx + 1}`,
  category: 'SOCIAL MEDIA' as const,
  subCategory: 'Social Media Posters',
  type: 'poster' as const,
  image: `/assets/portfolio/post-${num}.jpg`,
  description: `Custom social media poster design (#${num}) created for brand awareness, audience engagement, and digital storytelling.`,
  aspectRatio: '4/5' as const,
  client: 'Getup Creative Studio',
}));

export const PORTFOLIO_POSTERS: PortfolioItem[] = [
  ...featuredBrandPosters,
  ...balajiPosters,
  ...extremePosters,
  ...vigneshwaraPosters,
  ...socialMediaPosters,
];

export const PORTFOLIO_VIDEOS: PortfolioItem[] = Object.entries(VIDEO_MODULES)
  .sort(([pathA], [pathB]) => {
    const nameA = pathA.split('/').pop()?.replace(/\.[^.]+$/, '') ?? pathA;
    const nameB = pathB.split('/').pop()?.replace(/\.[^.]+$/, '') ?? pathB;
    return nameA.localeCompare(nameB, undefined, { numeric: true, sensitivity: 'base' });
  })
  .map(([path, videoUrl], idx) => {
    const fileName = path.split('/').pop() ?? `${idx + 1}`;
    const baseName = fileName.replace(/\.[^.]+$/, '');
    const meta = KNOWN_REEL_META[baseName];
    const num = String(idx + 1).padStart(2, '0');

    return {
      id: `reel-${num}-${baseName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      title: meta?.title ?? formatReelTitle(baseName, idx),
      category: 'REELS & VIDEOS',
      subCategory: meta?.subCategory ?? 'Content Creation & Editing',
      type: 'video',
      videoUrl,
      instagramUrl: GETUP_INSTAGRAM_URL,
      description:
        meta?.description ??
        'Vertical short-form reel crafted for retention, organic reach, and brand growth.',
      aspectRatio: '9/16',
      client: 'Getup Creative Studio',
    };
  });

export const getHomeSubtitleForVideo = (item: PortfolioItem): string => {
  const match = Object.values(KNOWN_REEL_META).find((m) => m.title === item.title);
  return match?.homeSubtitle ?? item.subCategory;
};

export const ALL_PORTFOLIO_ITEMS: PortfolioItem[] = [
  ...PORTFOLIO_POSTERS,
  ...PORTFOLIO_VIDEOS,
];

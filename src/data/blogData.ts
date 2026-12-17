import socialMediaStackImage from '../assets/images/works/social_media_stack.png';
import aiVideosImage from '../assets/images/works/ai_videos.png';
import dashboardMetricsImage from '../assets/images/hero/dashboard_metrics.png';
import balajiCateringImage from '../assets/images/works/balaji_catering.png';

export type BlogCategory =
  | 'All'
  | 'Digital Marketing'
  | 'Branding'
  | 'Video Production'
  | 'Web Development';

export interface BlogArticle {
  slug: string;
  title: string;
  category: Exclude<BlogCategory, 'All'>;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  image: string;
  featured?: boolean;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Digital Marketing',
  'Branding',
  'Video Production',
  'Web Development',
];

export const blogData: BlogArticle[] = [
  {
    slug: 'hyper-local-meta-ads-framework-for-regional-businesses',
    title: 'How Regional Businesses Structure Meta Ads for High-Intent Local Growth',
    category: 'Digital Marketing',
    date: 'June 2026',
    readTime: '5 min read',
    author: 'Dhanush',
    authorRole: 'Operations & Marketing Lead',
    excerpt:
      'A practical breakdown of geographic targeting, multi-creative testing, and budget discipline when launching city-focused Meta ad campaigns.',
    image: dashboardMetricsImage,
    featured: true,
    sections: [
      {
        heading: 'Why Broad Targeting Wastes Local Budgets',
        paragraphs: [
          'For regional retail stores, fitness studios, and service businesses, paying for impressions outside your serviceable radius drains budget without generating enquiries.',
          'Structuring campaigns around tight geographic boundaries and clear local offers ensures every rupee reaches people who can actually visit or buy from you.',
        ],
      },
      {
        heading: 'Testing Multiple Ad Creatives Simultaneously',
        paragraphs: [
          'Relying on a single static poster limits algorithm learning. Launching 4 to 6 distinct creative angles allows Meta Ads Manager to allocate spend toward the best-performing creative.',
        ],
      },
    ],
    keyTakeaways: [
      'Restrict targeting strictly to your serviceable city and surrounding high-density zones.',
      'Launch multiple creative variations per campaign so delivery optimizes naturally.',
      'Monitor frequency and cost per enquiry weekly.',
    ],
  },
  {
    slug: 'why-consistent-brand-identity-lowers-customer-acquisition-cost',
    title: 'Why a Cohesive Brand Identity Lowers Your Paid Advertising Costs',
    category: 'Branding',
    date: 'May 2026',
    readTime: '4 min read',
    author: 'Velmurugan',
    authorRole: 'Creative & Design Lead',
    excerpt:
      'Strong visual hierarchy and consistent brand guidelines do more than look good—they build immediate buyer trust and improve ad click-through rates.',
    image: balajiCateringImage,
    sections: [
      {
        heading: 'First Impressions Happen in Milliseconds',
        paragraphs: [
          'When a prospect sees your ad on Instagram and visits your website or WhatsApp catalogue, visual inconsistency creates hesitation. A unified colour system and clean typography signal reliability.',
        ],
      },
      {
        heading: 'Modular Design Systems Speed Up Campaigns',
        paragraphs: [
          'Instead of reinventing layouts for every festival or offer, an established brand kit lets your team ship new campaign posters and carousels in hours while maintaining recognition.',
        ],
      },
    ],
    keyTakeaways: [
      'Visual consistency between ads and landing pages reduces buyer drop-off.',
      'Clean hierarchy and restrained colour use outperform cluttered promotional graphics.',
      'Reusable brand kits accelerate seasonal campaign launches.',
    ],
  },
  {
    slug: 'structuring-short-form-reels-for-3-second-retention',
    title: 'Structuring Business Reels: Winning the First 3 Seconds Without Clickbait',
    category: 'Video Production',
    date: 'May 2026',
    readTime: '4 min read',
    author: 'Rohit',
    authorRole: 'Networking Lead & Influencer',
    excerpt:
      'How to open promotional videos and creator collaborations with clear visual context that holds viewer attention.',
    image: aiVideosImage,
    sections: [
      {
        heading: 'Lead With the Outcome or Visual Proof',
        paragraphs: [
          'Long logo intros cause immediate scroll-aways on mobile feeds. Start your Reel with the finished product, a clear customer problem, or an unmistakable visual action in frame one.',
        ],
      },
      {
        heading: 'Design for Sound-Off Viewing',
        paragraphs: [
          'A large share of mobile users watch Reels on mute. Crisp, readable on-screen captions and clean visual pacing ensure your core message lands even without audio.',
        ],
      },
    ],
    keyTakeaways: [
      'Skip slow logo bumpers; start with visual context in the first 2 seconds.',
      'Use clean, high-contrast captions for sound-off mobile viewers.',
      'End every promotional Reel with one clear next step.',
    ],
  },
  {
    slug: 'conversion-focused-business-websites-checklist',
    title: 'What Separates a Brochure Website From a Lead-Generating Business Platform',
    category: 'Web Development',
    date: 'April 2026',
    readTime: '5 min read',
    author: 'Velmurugan',
    authorRole: 'Creative & Design Lead',
    excerpt:
      'The structural elements every service business website needs—from clear above-the-fold positioning to mobile speed and friction-free enquiry paths.',
    image: socialMediaStackImage,
    sections: [
      {
        heading: 'Clarity Above the Fold',
        paragraphs: [
          'Visitors should understand what you do, who you serve, and how to contact you within five seconds of landing on your homepage.',
        ],
      },
      {
        heading: 'Friction-Free Mobile Enquiry Paths',
        paragraphs: [
          'Most local and B2B traffic arrives on mobile. Pairing a structured enquiry form with click-to-call and direct WhatsApp options lets prospects reach you in their preferred channel.',
        ],
      },
    ],
    keyTakeaways: [
      'State your core value proposition and primary CTA clearly above the fold.',
      'Provide both structured enquiry forms and instant WhatsApp/phone access.',
      'Keep page layouts lightweight and responsive across mobile and desktop.',
    ],
  },
];

export const getBlogBySlug = (slug?: string): BlogArticle | undefined =>
  blogData.find((article) => article.slug === slug);

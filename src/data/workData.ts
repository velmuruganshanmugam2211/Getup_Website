import type { WorkItem } from '../types/work';
import balajiCateringImage from '../assets/images/works/generated/luxury_catering_branding_mockup_1797567727465.jpg';
import socialMediaStackImage from '../assets/images/works/generated/creative_agency_social_grid_workspace_1797567723814.jpg';
import aiContentCatalogueImage from '../assets/images/works/generated/luxury_catalogue_podium_1797567731718.jpg';
import aiVideosImage from '../assets/images/works/generated/commercial_video_studio_scene_1797567731975.jpg';
import influencerMarketingImage from '../assets/images/works/generated/creator_influencer_studio_1797567728395.jpg';
import aiPostersImage from '../assets/images/works/generated/creative_agency_social_grid_workspace_1797567723814.jpg';
import productCatalogueImage from '../assets/images/works/generated/luxury_catalogue_podium_1797567731718.jpg';

export const workData: WorkItem[] = [
  {
    id: 'balaji-catering-branding',
    title: 'Balaji Catering — Identity & Collateral',
    category: 'Branding',
    image: balajiCateringImage,
    description: 'Complete brand positioning, visual collateral, and catering service promotional designs.',
    client: 'Balaji Catering (Erode)',
    year: '2026',
    tags: ['Branding', 'Print & Digital', 'Event Marketing'],
    featured: true
  },
  {
    id: 'getup-social-stack',
    title: 'Brand Growth Social Media Creatives',
    category: 'Social Media',
    image: socialMediaStackImage,
    description: 'Editorial social media designs focusing on brand building, business strategies, and audience engagement.',
    client: 'Getup Digital Showcase',
    year: '2026',
    tags: ['Social Media Design', 'Content Strategy', 'Brand Identity'],
    featured: true
  },
  {
    id: 'ai-content-suite',
    title: 'AI Content & Product Catalogues',
    category: 'AI Content',
    image: aiContentCatalogueImage,
    description: 'Next-gen AI generated posters, catalogues, and promotional visual designs.',
    client: 'Commercial Partners',
    year: '2026',
    tags: ['AI Content', 'Product Catalogue', 'AI Design'],
    featured: true
  },
  {
    id: 'ai-video-reels',
    title: 'AI Video Strategy & Reels Production',
    category: 'Video',
    image: aiVideosImage,
    description: 'High-impact short form AI videos for brand intros, website launches, and product showcases.',
    client: 'Getup Creative Studio',
    year: '2026',
    tags: ['AI Reels', 'Video Editing', 'Short-form Content'],
    featured: true
  },
  {
    id: 'influencer-reach-campaign',
    title: 'Influencer Creator Network Reach',
    category: 'Social Media',
    image: influencerMarketingImage,
    description: 'Creator-led video strategy connecting local and regional audiences with authentic brand content.',
    client: 'Getup Creator Network',
    year: '2026',
    tags: ['Influencer Marketing', 'Content Creator', 'Regional Reach'],
    featured: true
  },
  {
    id: 'ai-posters-showcase',
    title: 'AI Poster Design Series',
    category: 'AI Content',
    image: aiPostersImage,
    description: 'Custom AI generated festival, promotional, and commercial posters.',
    client: 'Getup AI Studio',
    year: '2026',
    tags: ['AI Posters', 'Graphic Design', 'Visual Art'],
    featured: false
  },
  {
    id: 'product-catalogue-design',
    title: 'Commercial Product Catalogue',
    category: 'Branding',
    image: productCatalogueImage,
    description: 'Modern product layout and visual catalogue design for commercial branding.',
    client: 'Enterprise Client',
    year: '2026',
    tags: ['Product Catalogue', 'Print & Digital', 'E-commerce'],
    featured: false
  }
];

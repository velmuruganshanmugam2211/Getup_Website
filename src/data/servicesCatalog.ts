import smImage from '../assets/images/works/SM.jpg';
import socialMediaStackImage from '../assets/images/works/social_media_stack.png';
import influencerMarketingImage from '../assets/images/works/influencer_marketing.png';
import aiVideosImage from '../assets/images/works/ai_videos.png';
import balajiCateringImage from '../assets/images/works/balaji_catering.png';
import aiContentCatalogueImage from '../assets/images/works/ai_content_catalogue.png';
import dashboardMetricsImage from '../assets/images/hero/dashboard_metrics.png';
import productCatalogueImage from '../assets/images/works/product_catalogue.png';
import aiPostersImage from '../assets/images/works/ai_posters.png';

export type ServiceCategoryKey =
  | 'marketing-business-growth'
  | 'creative-media-production'
  | 'influencer-talent-solutions'
  | 'technology-automation';

export interface ServiceCategoryGroup {
  key: ServiceCategoryKey;
  label: string;
  description: string;
}

export interface DedicatedServiceData {
  slug: string;
  number: string;
  name: string;
  categoryKey: ServiceCategoryKey;
  categoryLabel: string;
  shortDescription: string;
  heroSummary: string;
  valueProposition: string;
  image: string;
  problemsSolved: string[];
  deliverables: string[];
  process: { step: string; title: string; description: string }[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
  relatedWorkCategories: string[];
}

export const SERVICE_CATEGORIES: ServiceCategoryGroup[] = [
  {
    key: 'marketing-business-growth',
    label: 'MARKETING & BUSINESS GROWTH',
    description:
      'Acquire qualified customers, strengthen local market presence, and convert enquiries into revenue.',
  },
  {
    key: 'creative-media-production',
    label: 'CREATIVE & MEDIA PRODUCTION',
    description:
      'Stand out with consistent brand identity, commercial shoots, high-retention editing, and visual content.',
  },
  {
    key: 'influencer-talent-solutions',
    label: 'INFLUENCER & TALENT SOLUTIONS',
    description:
      'Build regional trust and authentic brand visibility through creators, models, and on-camera talent.',
  },
  {
    key: 'technology-automation',
    label: 'TECHNOLOGY & AUTOMATION',
    description:
      'Modernize operations with high-converting websites, custom web apps, and automated business workflows.',
  },
];

export const DEDICATED_SERVICES: DedicatedServiceData[] = [
  // COLUMN 1: MARKETING & BUSINESS GROWTH
  {
    slug: 'digital-marketing-social-media-management',
    number: '01',
    name: 'Digital Marketing & Social Media Management',
    categoryKey: 'marketing-business-growth',
    categoryLabel: 'MARKETING & BUSINESS GROWTH',
    shortDescription:
      'Build a consistent digital presence, engage your audience, and manage social platforms around measurable growth.',
    heroSummary:
      'We manage your brand’s social media channels end-to-end—combining structured content calendars, platform optimization, and active community engagement so your business stays visible and credible.',
    valueProposition:
      'Consistent, well-structured social channels turn casual profile visitors into warm enquiries without requiring daily effort from your internal team.',
    image: smImage,
    problemsSolved: [
      'Irregular posting schedules that make active businesses look dormant',
      'Low organic reach and weak engagement across Instagram, Facebook, and LinkedIn',
      'Disjointed messaging between social posts and core business offers',
      'Lack of time internally to plan, write, publish, and respond to comments',
    ],
    deliverables: [
      'Monthly Content Calendar & Topic Planning',
      'Instagram, Facebook & LinkedIn Account Management',
      'Audience Engagement & Community Moderation',
      'Profile Bio, Highlight & Funnel Optimization',
      'Monthly Reach & Engagement Performance Summary',
    ],
    process: [
      { step: '01', title: 'Channel Audit', description: 'Review current profiles, audience demographics, and competitor activity.' },
      { step: '02', title: 'Content Planning', description: 'Build a balanced monthly calendar across education, offers, and proof.' },
      { step: '03', title: 'Publishing & Engagement', description: 'Schedule posts at peak windows and manage comments and DMs.' },
      { step: '04', title: 'Monthly Review', description: 'Analyze top-performing formats and refine next month’s content mix.' },
    ],
    benefits: [
      'Predictable, consistent brand presence every week',
      'Stronger trust when prospects research your business online',
      'Clear alignment between social content and sales priorities',
    ],
    faqs: [
      {
        question: 'Which social platforms do you manage?',
        answer: 'We primarily manage Instagram, Facebook, LinkedIn, and YouTube Shorts depending on where your target buyers are active.',
      },
      {
        question: 'Do we review content before it is published?',
        answer: 'Yes. Every monthly content calendar and creative batch is shared for your approval prior to scheduling.',
      },
    ],
    relatedWorkCategories: ['Social Media'],
  },
  {
    slug: 'paid-advertising-campaign-management',
    number: '02',
    name: 'Paid Advertising & Campaign Management',
    categoryKey: 'marketing-business-growth',
    categoryLabel: 'MARKETING & BUSINESS GROWTH',
    shortDescription:
      'Strategic Meta and Google ad campaigns engineered for targeted reach, qualified leads, and accountable ad spend.',
    heroSummary:
      'Reach high-intent buyers with disciplined paid media management. From audience segmentation and ad creative testing to pixel tracking and bid optimization, we manage every stage of your paid campaigns.',
    valueProposition:
      'Turn predictable ad budgets into measurable awareness, website traffic, and direct WhatsApp or form enquiries.',
    image: dashboardMetricsImage,
    problemsSolved: [
      'Boosted posts burning budget without generating real customer enquiries',
      'Missing or misconfigured Meta Pixel and conversion tracking',
      'Ad fatigue from running a single creative without A/B testing',
      'Unclear reporting that hides true cost per lead or cost per impression',
    ],
    deliverables: [
      'Meta Ads (Instagram & Facebook) Campaign Setup & Management',
      'Google Search & Display Campaign Architecture',
      'Custom Audience & Geo-Targeted Segmentation',
      'Multi-Creative A/B Hook & Copy Testing',
      'Conversion Tracking & Weekly Performance Reports',
    ],
    process: [
      { step: '01', title: 'Objective & Funnel Mapping', description: 'Align campaign goals with awareness, traffic, or lead generation.' },
      { step: '02', title: 'Tracking & Audience Setup', description: 'Configure pixels, custom audiences, and geographic boundaries.' },
      { step: '03', title: 'Creative Launch & Testing', description: 'Deploy multiple static and video ad variations simultaneously.' },
      { step: '04', title: 'Bid & Budget Optimization', description: 'Scale winning ad sets and pause underperforming creatives weekly.' },
    ],
    benefits: [
      'Full ownership of your Meta and Google Ads billing accounts',
      'Lower cost per enquiry through iterative creative testing',
      'Clear weekly visibility into spend, reach, and results',
    ],
    faqs: [
      {
        question: 'Is ad spend paid directly to Meta or Google?',
        answer: 'Yes. You pay ad platforms directly from your own ad account for complete transparency; our fee covers strategy, setup, creatives, and management.',
      },
      {
        question: 'How fast can campaigns go live?',
        answer: 'Once creative assets and account access are ready, campaigns typically launch within 48 to 72 hours.',
      },
    ],
    relatedWorkCategories: ['Paid Ads'],
  },
  {
    slug: 'business-promotion-local-marketing',
    number: '03',
    name: 'Business Promotion & Local Marketing',
    categoryKey: 'marketing-business-growth',
    categoryLabel: 'MARKETING & BUSINESS GROWTH',
    shortDescription:
      'Hyper-local promotional campaigns, seasonal offers, and regional visibility built for store footfall and local dominance.',
    heroSummary:
      'Win your local market first. We design and execute city-focused promotions, grand openings, festival campaigns, and Google Business Profile visibility that bring nearby customers through your doors.',
    valueProposition:
      'Concentrate your marketing energy where your customers actually live and shop—driving measurable local recognition and walk-ins.',
    image: balajiCateringImage,
    problemsSolved: [
      'Low local awareness during store launches, events, or festive seasons',
      'Unoptimized Google Business Profile listings missing local map searches',
      'Generic promotions that fail to resonate with regional audiences',
      'Fragmented print, WhatsApp, and social media offer messaging',
    ],
    deliverables: [
      'Hyper-Local Geo-Targeted Promotional Campaigns',
      'Festival, Launch & Seasonal Offer Suites',
      'Google Business Profile & Local Map Optimization',
      'WhatsApp Broadcast & Event Promotional Collateral',
      'Regional Language & Cultural Messaging Alignment',
    ],
    process: [
      { step: '01', title: 'Local Market Mapping', description: 'Identify high-density neighbourhoods, search terms, and local competitors.' },
      { step: '02', title: 'Offer & Creative Packaging', description: 'Craft clear promotional hooks and localized visuals.' },
      { step: '03', title: 'Multi-Channel Rollout', description: 'Launch across local Meta geo-fences, Google Maps, and WhatsApp.' },
      { step: '04', title: 'Footfall & Enquiry Review', description: 'Measure local reach, direction clicks, calls, and redemptions.' },
    ],
    benefits: [
      'Stronger neighbourhood and city-wide brand recall',
      'Higher return from seasonal, wedding, and festival peaks',
      'Coordinated offline and digital promotional visibility',
    ],
    faqs: [
      {
        question: 'Can you target specific towns or radiuses around our store?',
        answer: 'Yes. We configure precise city and kilometer-radius targeting across Erode, Karur, Coimbatore, and surrounding Tamil Nadu regions.',
      },
      {
        question: 'Do you support Tamil and English promotional creatives?',
        answer: 'Yes. We produce bilingual or single-language creatives tailored to your local customer base.',
      },
    ],
    relatedWorkCategories: ['Branding', 'Paid Ads'],
  },
  {
    slug: 'sales-support-customer-engagement',
    number: '04',
    name: 'Sales Support & Customer Engagement',
    categoryKey: 'marketing-business-growth',
    categoryLabel: 'MARKETING & BUSINESS GROWTH',
    shortDescription:
      'Bridge the gap between marketing leads and closed sales with structured follow-up assets, catalogues, and enquiry workflows.',
    heroSummary:
      'Generating leads is only half the equation. We equip your sales team with high-clarity digital catalogues, WhatsApp engagement flows, pitch decks, and response systems that help convert enquiries into paying clients.',
    valueProposition:
      'Reduce lead drop-off and shorten sales cycles by giving prospects clear, persuasive information the moment they enquire.',
    image: productCatalogueImage,
    problemsSolved: [
      'Leads going cold due to slow or inconsistent follow-up responses',
      'Sales teams sending unstructured text instead of clear visual catalogues',
      'Prospects asking repetitive questions about pricing, scope, and deliverables',
      'Disorganized enquiry tracking across WhatsApp, calls, and forms',
    ],
    deliverables: [
      'Digital Product & Service Catalogues (PDF & Web)',
      'WhatsApp Enquiry & Quick-Reply Frameworks',
      'Corporate Pitch Decks & Proposal Templates',
      'Lead Capture Form & Sheet Integration Setup',
      'Customer Retention & Repeat-Offer Campaigns',
    ],
    process: [
      { step: '01', title: 'Sales Journey Audit', description: 'Map how prospects currently enquire and where drop-offs happen.' },
      { step: '02', title: 'Collateral Design', description: 'Build clear catalogues, decks, and structured response scripts.' },
      { step: '03', title: 'Channel Integration', description: 'Connect website forms, WhatsApp links, and lead sheets.' },
      { step: '04', title: 'Conversion Tuning', description: 'Refine follow-up assets based on real sales team feedback.' },
    ],
    benefits: [
      'Faster, more professional responses to every incoming enquiry',
      'Higher lead-to-customer conversion rates',
      'Consistent sales presentation across your entire team',
    ],
    faqs: [
      {
        question: 'Can you connect our website enquiry forms to Google Sheets or WhatsApp?',
        answer: 'Yes. We set up automated lead logging to Google Sheets alongside direct WhatsApp handoff links.',
      },
      {
        question: 'Do you design digital catalogues for WhatsApp sharing?',
        answer: 'Yes. We create mobile-readable, lightweight PDF and visual product catalogues optimized for WhatsApp.',
      },
    ],
    relatedWorkCategories: ['Branding', 'AI Content'],
  },

  // COLUMN 2: CREATIVE & MEDIA PRODUCTION
  {
    slug: 'content-creation-personal-branding',
    number: '05',
    name: 'Content Creation & Personal Branding',
    categoryKey: 'creative-media-production',
    categoryLabel: 'CREATIVE & MEDIA PRODUCTION',
    shortDescription:
      'Position founders, executives, and businesses as trusted voices through strategic content creation and storytelling.',
    heroSummary:
      'People buy from people they trust. We help founders and business leaders build authoritative personal brands alongside company channels—through scripted talking-head Reels, carousels, and AI-assisted content suites.',
    valueProposition:
      'Build lasting audience trust and inbound opportunities by turning your real industry expertise into consistent digital content.',
    image: socialMediaStackImage,
    problemsSolved: [
      'Founders wanting to build an online presence but lacking time to script or plan',
      'Generic, faceless brand pages that struggle to build personal trust',
      'Inconsistent tone across LinkedIn, Instagram, and YouTube',
      'Writer’s block when deciding what topics will attract ideal clients',
    ],
    deliverables: [
      'Founder & Brand Content Pillar Strategy',
      'Short-Form Video Scripting & Talking-Point Prompts',
      'Educational Carousel & Thought-Leadership Posts',
      'AI-Assisted Visual Content & Seasonal Creatives',
      'Cross-Platform Content Repurposing System',
    ],
    process: [
      { step: '01', title: 'Voice & Positioning', description: 'Define your core themes, audience pain points, and speaking style.' },
      { step: '02', title: 'Script & Topic Batching', description: 'Prepare concise scripts and visual concepts for efficient recording.' },
      { step: '03', title: 'Production & Packaging', description: 'Transform raw ideas into polished Reels, carousels, and posts.' },
      { step: '04', title: 'Distribution & Growth', description: 'Publish consistently and double down on high-retention topics.' },
    ],
    benefits: [
      'Higher inbound trust before prospects even book a call',
      'Minimal founder time required through batched scripting',
      'Differentiation from competitors relying on generic stock posts',
    ],
    faqs: [
      {
        question: 'How much time do founders need to spend recording each month?',
        answer: 'With batched scripting, most founders can record a full month of short-form talking-head content in a single 2-hour session.',
      },
      {
        question: 'Do you write the scripts and captions for us?',
        answer: 'Yes. We research topics, write structured hooks and talking points, and craft platform-ready captions.',
      },
    ],
    relatedWorkCategories: ['Social Media', 'AI Content'],
  },
  {
    slug: 'video-editing-post-production',
    number: '06',
    name: 'Video Editing & Post-Production',
    categoryKey: 'creative-media-production',
    categoryLabel: 'CREATIVE & MEDIA PRODUCTION',
    shortDescription:
      'Commercial-grade editing, colour grading, sound design, and motion graphics that turn raw footage into high-retention videos.',
    heroSummary:
      'Transform raw clips into polished brand assets. Our post-production team specializes in retention-focused pacing, clean colour grading, audio mastering, dynamic subtitles, and motion titles for Reels, YouTube, and paid ads.',
    valueProposition:
      'Maximize the impact of every shoot or raw recording with editing engineered to hold viewer attention from second one.',
    image: aiVideosImage,
    problemsSolved: [
      'Raw footage sitting unused because editing takes too long in-house',
      'Low watch time caused by slow intros and flat pacing',
      'Inconsistent audio levels, poor colour balance, or missing captions',
      'Need for both vertical (9:16) and widescreen (16:9) deliverables',
    ],
    deliverables: [
      'Instagram Reels & YouTube Shorts Editing',
      'Commercial & Brand Promo Post-Production',
      'Colour Grading & Audio Mastering',
      'Motion Graphics, Lower Thirds & Kinetic Subtitles',
      'Multi-Aspect Exports for Social & Ads Manager',
    ],
    process: [
      { step: '01', title: 'Footage Intake', description: 'Organize raw clips, brand fonts, logos, and reference pacing.' },
      { step: '02', title: 'Story Cut & Hook', description: 'Assemble the narrative structure with a strong 3-second opening.' },
      { step: '03', title: 'Grade, Audio & Motion', description: 'Apply colour grading, sound effects, music, and clean captions.' },
      { step: '04', title: 'Review & Final Export', description: 'Deliver crisp, platform-optimized exports after your feedback.' },
    ],
    benefits: [
      'Higher average watch time and ad completion rates',
      'Consistent, broadcast-clean visual and audio polish',
      'Faster turnaround for ongoing weekly video schedules',
    ],
    faqs: [
      {
        question: 'Can we send raw smartphone or camera footage remotely?',
        answer: 'Yes. Clients upload raw footage via Google Drive, and we deliver final edited cuts ready for publishing.',
      },
      {
        question: 'Are revisions included in video editing projects?',
        answer: 'Yes. Every edit includes structured revision rounds to fine-tune pacing, text overlays, and music.',
      },
    ],
    relatedWorkCategories: ['Video'],
  },
  {
    slug: 'professional-video-shooting-photography',
    number: '07',
    name: 'Professional Video Shooting & Photography',
    categoryKey: 'creative-media-production',
    categoryLabel: 'CREATIVE & MEDIA PRODUCTION',
    shortDescription:
      'On-location commercial video shoots, product photography, brand visuals, and cinematic event coverage.',
    heroSummary:
      'Authentic, high-resolution photography and cinema capture elevate your entire brand. From commercial product shoots and business promos to event and wedding coverage, we shoot with precision lighting and framing.',
    valueProposition:
      'Replace generic stock visuals with authentic, original imagery and 4K footage of your real products, team, and spaces.',
    image: aiContentCatalogueImage,
    problemsSolved: [
      'Relying on low-light phone photos that undervalue premium products',
      'Lack of original team, workspace, and product visuals for websites and ads',
      'Unplanned shoot days that miss key promotional angles',
      'Need for multi-camera and drone coverage for major events',
    ],
    deliverables: [
      'Commercial & Product Photography Shoots',
      'Business Promo & Brand Film Production',
      'Corporate, Event & Wedding Photo/Video Coverage',
      'Lighting, Framing & On-Site Creative Direction',
      'Retouched Stills & Raw/Edited Video Deliverables',
    ],
    process: [
      { step: '01', title: 'Shot List & Pre-Production', description: 'Plan locations, props, lighting setups, and required deliverables.' },
      { step: '02', title: 'On-Site Production', description: 'Execute photography and video capture with professional gear.' },
      { step: '03', title: 'Selection & Retouching', description: 'Curate the strongest frames and perform colour/lighting finishing.' },
      { step: '04', title: 'Asset Library Delivery', description: 'Deliver organized high-res files for web, print, and social.' },
    ],
    benefits: [
      'Authentic brand imagery that builds immediate buyer credibility',
      'Reusable visual library across website, ads, and print',
      'Smooth, well-directed shoot days with minimal disruption',
    ],
    faqs: [
      {
        question: 'Do you travel for on-site business shoots?',
        answer: 'Yes. We handle shoots across Erode, Karur, Coimbatore, and surrounding regions in Tamil Nadu.',
      },
      {
        question: 'Can you shoot both photos and short-form Reels in the same session?',
        answer: 'Yes. We structure shoot days to capture both high-resolution stills and vertical video clips efficiently.',
      },
    ],
    relatedWorkCategories: ['Video', 'Branding'],
  },
  {
    slug: 'graphic-design-brand-identity',
    number: '08',
    name: 'Graphic Design & Brand Identity',
    categoryKey: 'creative-media-production',
    categoryLabel: 'CREATIVE & MEDIA PRODUCTION',
    shortDescription:
      'Logos, visual identity systems, commercial posters, product catalogues, and cohesive social media design.',
    heroSummary:
      'Strong design communicates professionalism before a word is read. We craft distinctive logos, typography and colour systems, promotional posters, carousels, and commercial catalogues built for both digital and print.',
    valueProposition:
      'Establish a cohesive visual identity that makes your business instantly recognizable across every customer touchpoint.',
    image: aiPostersImage,
    problemsSolved: [
      'Outdated logos or inconsistent colours across print and social channels',
      'Cluttered promotional posters that fail to communicate offers clearly',
      'Lack of structured product catalogues for B2B and retail buyers',
      'Slow turnaround on festival and campaign graphic assets',
    ],
    deliverables: [
      'Logo Design & Vector Brand Marks',
      'Brand Identity Guidelines (Colours, Typography, Usage)',
      'Social Media Carousel & Promotional Poster Suites',
      'Print & Digital Product Catalogues',
      'AI-Enhanced Commercial Visuals & Packaging Mockups',
    ],
    process: [
      { step: '01', title: 'Brand Discovery', description: 'Understand your market, audience expectations, and competitors.' },
      { step: '02', title: 'Visual Direction', description: 'Develop focused logo, colour, and typography concepts.' },
      { step: '03', title: 'Collateral Rollout', description: 'Apply the identity to posters, catalogues, and social templates.' },
      { step: '04', title: 'Source File Handover', description: 'Deliver editable vector and print/web-ready files.' },
    ],
    benefits: [
      'Immediate visual credibility with enterprise and retail customers',
      'Cleaner ad creatives that earn higher click-through rates',
      'Reusable design systems for faster future campaigns',
    ],
    faqs: [
      {
        question: 'What formats are included in logo and brand identity delivery?',
        answer: 'You receive scalable vector files (SVG, PDF, AI/EPS) plus high-resolution PNG exports for web and print.',
      },
      {
        question: 'Do you also design festival and seasonal offer posters?',
        answer: 'Yes. We provide both one-off campaign suites and ongoing monthly graphic design support.',
      },
    ],
    relatedWorkCategories: ['Branding', 'AI Content'],
  },

  // COLUMN 3: INFLUENCER & TALENT SOLUTIONS
  {
    slug: 'influencer-creator-marketing',
    number: '09',
    name: 'Influencer & Creator Marketing',
    categoryKey: 'influencer-talent-solutions',
    categoryLabel: 'INFLUENCER & TALENT SOLUTIONS',
    shortDescription:
      'Connect your brand with vetted regional and niche creators to drive authentic awareness, reach, and customer trust.',
    heroSummary:
      'Recommendations from trusted creators accelerate local and regional discovery. We manage creator shortlisting, campaign scripting, coordination, publishing, and performance tracking from start to finish.',
    valueProposition:
      'Tap into established regional creator audiences with natural, engaging brand integrations that feel authentic—not forced.',
    image: influencerMarketingImage,
    problemsSolved: [
      'Difficulty finding genuine local creators with real audience engagement',
      'Time wasted on creator outreach, pricing negotiation, and follow-ups',
      'Unclear briefs leading to off-brand or ineffective promotional videos',
      'No structured tracking of reach and views after campaigns go live',
    ],
    deliverables: [
      'Vetted Creator Shortlisting & Outreach',
      'Campaign Concepting & Script Briefs',
      'Store Visit & Product Integration Coordination',
      'Publishing Schedule & Deliverable Verification',
      'Campaign Reach & Engagement Summary',
    ],
    process: [
      { step: '01', title: 'Audience Mapping', description: 'Match creator demographics and language to your target buyers.' },
      { step: '02', title: 'Creator Selection', description: 'Shortlist relevant regional and niche creators for approval.' },
      { step: '03', title: 'Briefing & Shoot', description: 'Coordinate talking points, product delivery, or store visits.' },
      { step: '04', title: 'Launch & Amplification', description: 'Track live performance and optionally boost top Reels via ads.' },
    ],
    benefits: [
      'Rapid word-of-mouth awareness across target cities',
      'Authentic video proof you can repurpose across social channels',
      'Zero coordination hassle—handled end-to-end by our team',
    ],
    faqs: [
      {
        question: 'Can we run creator campaigns specifically in Erode, Karur, or Coimbatore?',
        answer: 'Yes. Regional Tamil Nadu creator campaigns are a core strength for local food, retail, fitness, and lifestyle brands.',
      },
      {
        question: 'How do you select creators?',
        answer: 'We evaluate audience location, engagement authenticity, content quality, and brand fit—not follower count alone.',
      },
    ],
    relatedWorkCategories: ['Social Media', 'Video'],
  },
  {
    slug: 'talent-models-influencer-acting',
    number: '10',
    name: 'Talent, Models & Influencer Acting',
    categoryKey: 'influencer-talent-solutions',
    categoryLabel: 'INFLUENCER & TALENT SOLUTIONS',
    shortDescription:
      'On-camera presenters, commercial models, and acting talent for brand ads, product demos, and promotional Reels.',
    heroSummary:
      'Many brands struggle to find confident on-camera faces for their own ads and product launches. We provide vetted models, presenters, and acting talent to represent your brand naturally in commercial videos and shoots.',
    valueProposition:
      'Put a confident, relatable human face on your product demos and ad campaigns without needing internal staff to act on camera.',
    image: aiVideosImage,
    problemsSolved: [
      'Internal team members uncomfortable appearing on camera for ads',
      'Difficulty sourcing reliable models and presenters for product shoots',
      'Stiff, unnatural delivery that weakens video ad performance',
      'Separate coordination headaches between talent and production crews',
    ],
    deliverables: [
      'Model & Presenter Casting for Brand Shoots',
      'Scripted Acting & Product Demonstration Reels',
      'UGC-Style Ad Talent for Meta & YouTube Campaigns',
      'Studio or On-Location Shoot Coordination',
      'Commercial Usage Alignment for Paid Media',
    ],
    process: [
      { step: '01', title: 'Role & Brand Brief', description: 'Define the look, language, and tone needed for your campaign.' },
      { step: '02', title: 'Talent Shortlisting', description: 'Share suitable presenter and model profiles for selection.' },
      { step: '03', title: 'Direction & Filming', description: 'Script and direct natural, persuasive on-camera takes.' },
      { step: '04', title: 'Post-Production', description: 'Edit footage into ready-to-run ad creatives and social Reels.' },
    ],
    benefits: [
      'Natural, persuasive on-camera delivery that improves ad engagement',
      'Single-team coordination for talent, scripting, and filming',
      'Consistent, professional visual representation for your brand',
    ],
    faqs: [
      {
        question: 'Can talent act in scripted Tamil or English brand ads?',
        answer: 'Yes. We cast presenters fluent in Tamil and English depending on your target audience.',
      },
      {
        question: 'Can you combine talent casting with video shooting and editing?',
        answer: 'Yes. Most clients book our end-to-end package covering casting, scripting, shooting, and final ad edits.',
      },
    ],
    relatedWorkCategories: ['Video'],
  },

  // COLUMN 4: TECHNOLOGY & AUTOMATION
  {
    slug: 'website-web-application-development',
    number: '11',
    name: 'Website & Web Application Development',
    categoryKey: 'technology-automation',
    categoryLabel: 'TECHNOLOGY & AUTOMATION',
    shortDescription:
      'High-speed business websites, conversion-focused landing pages, e-commerce storefronts, and custom React web applications.',
    heroSummary:
      'Your website is your primary digital asset. We design and engineer responsive corporate websites, campaign landing pages, online stores, and custom web applications built for speed, SEO readiness, and lead conversion.',
    valueProposition:
      'Turn website visitors into qualified enquiries with fast, mobile-first web platforms engineered around clear user journeys.',
    image: dashboardMetricsImage,
    problemsSolved: [
      'Slow, outdated websites that lose mobile visitors and hurt ad conversions',
      'Generic templates that fail to reflect your brand’s real quality',
      'Broken mobile layouts or confusing navigation paths',
      'Lack of proper SEO structure, analytics, and enquiry integrations',
    ],
    deliverables: [
      'Custom Corporate & Business Websites',
      'High-Converting Paid Ad Landing Pages',
      'E-Commerce Storefronts & Product Catalogues',
      'Custom React & TypeScript Web Applications',
      'Technical SEO, Responsive QA & Form Integrations',
    ],
    process: [
      { step: '01', title: 'Information Architecture', description: 'Structure pages, navigation, and conversion touchpoints.' },
      { step: '02', title: 'UI/UX Design', description: 'Design clean, responsive interfaces aligned with your brand.' },
      { step: '03', title: 'Full-Stack Engineering', description: 'Build modular, fast-loading code with form and analytics setup.' },
      { step: '04', title: 'Testing & Deployment', description: 'Verify mobile, tablet, and desktop rendering before launch.' },
    ],
    benefits: [
      'Higher conversion rates from both organic search and paid ads',
      'Reliable performance across mobile, tablet, and desktop viewports',
      'Clean, maintainable codebase ready for future expansion',
    ],
    faqs: [
      {
        question: 'Are all websites mobile-responsive and SEO-ready?',
        answer: 'Yes. Every site is engineered mobile-first with clean semantic HTML, fast asset loading, and proper metadata.',
      },
      {
        question: 'Can you integrate WhatsApp and Google Sheets lead capture?',
        answer: 'Yes. We integrate enquiry forms with Google Sheets, email notifications, and direct WhatsApp triggers.',
      },
    ],
    relatedWorkCategories: ['Paid Ads', 'Branding'],
  },
  {
    slug: 'automation-business-workflow-solutions',
    number: '12',
    name: 'Automation & Business Workflow Solutions',
    categoryKey: 'technology-automation',
    categoryLabel: 'TECHNOLOGY & AUTOMATION',
    shortDescription:
      'Streamline repetitive lead capture, reporting, and operational workflows with custom integrations and lightweight automation.',
    heroSummary:
      'Manual copy-pasting between website forms, spreadsheets, and WhatsApp slows down response times and introduces errors. We build practical workflow automations that connect your lead sources, sheets, and team notifications.',
    valueProposition:
      'Respond to prospects faster and eliminate repetitive manual data entry across your marketing and sales operations.',
    image: dashboardMetricsImage,
    problemsSolved: [
      'Enquiries sitting unnoticed in email inboxes or ad forms',
      'Manual copying of customer details into Google Sheets or trackers',
      'Delayed team follow-ups when new leads arrive outside office hours',
      'Disconnected marketing, enquiry, and reporting tools',
    ],
    deliverables: [
      'Website & Ad Lead Capture to Google Sheets Automation',
      'Instant Lead Notification & Routing Workflows',
      'WhatsApp & Enquiry Handoff Integrations',
      'Custom Internal Tracking Dashboards & Portals',
      'API & Webhook Workflow Connections',
    ],
    process: [
      { step: '01', title: 'Workflow Audit', description: 'Identify repetitive manual steps and lead-handling bottlenecks.' },
      { step: '02', title: 'Solution Design', description: 'Map reliable triggers, data fields, and destination tools.' },
      { step: '03', title: 'Build & Integrate', description: 'Implement scripts, webhooks, and form connections cleanly.' },
      { step: '04', title: 'Verification & Handover', description: 'Test edge cases and document the workflow for your team.' },
    ],
    benefits: [
      'Faster response times to every incoming business enquiry',
      'Clean, structured lead data without manual spreadsheet entry',
      'Fewer dropped leads and smoother team accountability',
    ],
    faqs: [
      {
        question: 'Do we need expensive enterprise software to automate lead workflows?',
        answer: 'No. We build lightweight, cost-effective integrations using tools you already use, such as Google Sheets, Apps Script, and clean web APIs.',
      },
      {
        question: 'Can you connect our existing website forms to an automated tracker?',
        answer: 'Yes. We can integrate existing or newly built React forms directly into automated lead sheets and notification flows.',
      },
    ],
    relatedWorkCategories: ['Paid Ads'],
  },
];

export const getDedicatedServiceBySlug = (slug?: string): DedicatedServiceData | undefined =>
  DEDICATED_SERVICES.find((s) => s.slug === slug);

export const getServicesByCategory = (categoryKey: ServiceCategoryKey): DedicatedServiceData[] =>
  DEDICATED_SERVICES.filter((s) => s.categoryKey === categoryKey);

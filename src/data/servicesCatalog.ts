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
  relatedSlugs: [string, string, string];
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
      'Build fast web platforms and automate lead capture, follow-ups, and business workflows.',
  },
];

const STANDARD_PROCESS = [
  {
    step: '01',
    title: 'Understand Your Requirements',
    description:
      'We listen to your business goals, target audience, and current challenges to define clear objectives.',
  },
  {
    step: '02',
    title: 'Plan the Right Solution',
    description:
      'We structure a tailored execution plan, deliverables, and creative direction aligned with your business.',
  },
  {
    step: '03',
    title: 'Create & Execute',
    description:
      'Our specialists design, produce, build, or launch your solution with attention to detail.',
  },
  {
    step: '04',
    title: 'Review & Refine',
    description:
      'We share drafts, review progress with you, and refine every element based on feedback.',
  },
  {
    step: '05',
    title: 'Deliver & Support',
    description:
      'We complete final delivery and provide ongoing coordination and support as your business grows.',
  },
];

export const WHY_CHOOSE_GETUP_PDF: string[] = [
  'One partner for multiple digital, creative and business support needs.',
  'Creative execution combined with practical business objectives.',
  'Flexible solutions for new creators, growing businesses and established brands.',
  'Services can be selected individually or combined into a tailored package.',
  'Clear deliverables, coordinated communication and a focus on measurable outcomes.',
];

export const WHO_WE_WORK_WITH_PDF: string[] = [
  'Small and medium-sized businesses',
  'Startups, entrepreneurs and local business owners',
  'Retailers, service providers and professional firms',
  'Influencers, vloggers, YouTubers and beginner creators',
  'Personal brands, coaches, consultants and public-facing professionals',
  'Product brands, e-commerce businesses and growing teams',
];

export const DEDICATED_SERVICES: DedicatedServiceData[] = [
  {
    slug: 'website-development',
    number: '01',
    name: 'Website & Web Application Development',
    categoryKey: 'technology-automation',
    categoryLabel: 'Technology & Automation',
    shortDescription:
      'Business websites, portfolio websites, landing pages, e-commerce stores, and custom web applications.',
    heroSummary:
      'Build a fast, mobile-responsive digital home for your business — from portfolio and landing pages to online stores and custom customer portals.',
    valueProposition:
      'Your website should clearly communicate what you offer, load smoothly on mobile, and make it effortless for visitors to enquire or buy.',
    image: '/assets/services/website-development.png',
    problemsSolved: [
      'Outdated websites that fail to build trust with new visitors',
      'Slow pages and broken layouts on mobile devices',
      'Lack of clear enquiry forms, WhatsApp hooks, or store setup',
    ],
    deliverables: [
      'Business websites, portfolio websites and landing pages',
      'E-commerce websites and online store setup',
      'Custom web applications, dashboards and customer portals',
      'Website redesign, maintenance, speed and mobile responsiveness',
      'Domain, hosting guidance, forms and third-party integrations',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Mobile-responsive layouts built for modern browsers',
      'Clean navigation and conversion-focused enquiry paths',
      'Scalable architecture for future integrations',
    ],
    faqs: [
      {
        question: 'Can you redesign my existing business website?',
        answer:
          'Yes. We handle complete website redesigns, speed improvements, mobile responsiveness, and ongoing maintenance.',
      },
      {
        question: 'Do you help with domain, hosting, and third-party integrations?',
        answer:
          'Yes. We provide domain and hosting guidance along with contact forms, WhatsApp hooks, and third-party integrations.',
      },
    ],
    relatedSlugs: ['digital-marketing', 'graphic-design', 'business-automation'],
    relatedWorkCategories: ['Branding', 'Social Media'],
  },
  {
    slug: 'digital-marketing',
    number: '02',
    name: 'Digital Marketing & Social Media Management',
    categoryKey: 'marketing-business-growth',
    categoryLabel: 'Marketing & Business Growth',
    shortDescription:
      'Digital marketing strategy, platform-specific social content, SEO, local SEO, and lead nurturing.',
    heroSummary:
      'Build a consistent, credible presence across Instagram, Facebook, LinkedIn, YouTube, and Search to turn audience attention into enquiries.',
    valueProposition:
      'Consistent planning, platform-native content, and search visibility work together to keep your brand top of mind.',
    image: '/assets/services/digital-marketing.png',
    problemsSolved: [
      'Inconsistent posting without a clear content strategy',
      'Low local search visibility on Google and social platforms',
      'Missed follow-ups across social media, email, and WhatsApp',
    ],
    deliverables: [
      'Digital marketing strategy and campaign planning',
      'Platform-specific content for Instagram, Facebook, LinkedIn and YouTube',
      'Search Engine Optimisation (SEO) and local SEO',
      'Social media optimisation, community management and reporting',
      'Email marketing, WhatsApp campaigns and lead nurturing',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Coordinated strategy across social channels and search',
      'Consistent brand voice and community engagement',
      'Clear reporting and ongoing campaign refinement',
    ],
    faqs: [
      {
        question: 'Which social platforms do you manage?',
        answer:
          'We create and manage platform-specific content for Instagram, Facebook, LinkedIn, and YouTube.',
      },
      {
        question: 'Do you include SEO and WhatsApp campaigns?',
        answer:
          'Yes. Our service covers SEO, local SEO, email marketing, WhatsApp campaigns, and lead nurturing.',
      },
    ],
    relatedSlugs: ['paid-advertising', 'content-creation', 'influencer-marketing'],
    relatedWorkCategories: ['Social Media', 'Branding'],
  },
  {
    slug: 'paid-advertising',
    number: '03',
    name: 'Paid Advertising & Campaign Management',
    categoryKey: 'marketing-business-growth',
    categoryLabel: 'Marketing & Business Growth',
    shortDescription:
      'Meta Ads, Google Search, Display & YouTube advertising engineered for leads, traffic, and conversions.',
    heroSummary:
      'Reach the right audience with structured Meta and Google ad campaigns backed by creative planning, copywriting, and ongoing optimisation.',
    valueProposition:
      'Every campaign is built around clear objectives — whether you need qualified leads, store traffic, or brand reach.',
    image: '/assets/services/paid-advertising.png',
    problemsSolved: [
      'Ad budgets spent without clear audience targeting',
      'Low click-through rates from generic ad creatives and copy',
      'Lack of structured monitoring and performance reporting',
    ],
    deliverables: [
      'Meta Ads for Facebook and Instagram',
      'Google Search, Display and YouTube advertising',
      'Lead generation, traffic, reach and conversion campaigns',
      'Ad creative planning, copywriting and audience targeting',
      'Campaign monitoring, optimisation and performance reports',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Targeted reach across Meta and Google networks',
      'Coordinated ad copy and visual creative planning',
      'Regular monitoring, optimisation, and performance reports',
    ],
    faqs: [
      {
        question: 'Which ad platforms do you run campaigns on?',
        answer:
          'We manage Meta Ads (Facebook and Instagram) as well as Google Search, Display, and YouTube advertising.',
      },
      {
        question: 'Do you handle both the ad creatives and targeting?',
        answer:
          'Yes. We handle ad creative planning, copywriting, audience targeting, monitoring, and reporting.',
      },
    ],
    relatedSlugs: ['digital-marketing', 'content-creation', 'business-promotion'],
    relatedWorkCategories: ['Social Media', 'Video'],
  },
  {
    slug: 'influencer-marketing',
    number: '04',
    name: 'Influencer & Creator Marketing',
    categoryKey: 'influencer-talent-solutions',
    categoryLabel: 'Influencer & Talent Solutions',
    shortDescription:
      'Influencer discovery, micro-influencer collaborations, brand ambassador campaigns, and performance tracking.',
    heroSummary:
      'Connect your products and services with trusted regional creators and micro-influencers who speak directly to your target audience.',
    valueProposition:
      'Authentic creator-led reels and product reviews build immediate social proof and local brand awareness.',
    image: '/assets/services/influencer-marketing.png',
    problemsSolved: [
      'Difficulty discovering and shortlisting relevant local creators',
      'Unstructured campaign briefs and missed deliverable timelines',
      'Low engagement from overly scripted corporate promotions',
    ],
    deliverables: [
      'Influencer discovery, shortlisting and campaign coordination',
      'Micro-influencer and local creator collaborations',
      'Brand ambassador and creator partnership campaigns',
      'Influencer-led product reviews, reels and promotional content',
      'Campaign briefs, deliverable coordination and performance tracking',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Vetted micro-influencers and local creators aligned with your brand',
      'End-to-end coordination from briefs to final deliverables',
      'Authentic product reviews and high-reach reels',
    ],
    faqs: [
      {
        question: 'Do you coordinate the entire influencer campaign?',
        answer:
          'Yes. We manage discovery, shortlisting, campaign briefs, deliverable coordination, and performance tracking.',
      },
      {
        question: 'Can we work with local and regional creators?',
        answer:
          'Yes. We specialize in micro-influencer and local creator collaborations tailored to your market.',
      },
    ],
    relatedSlugs: ['content-creation', 'business-promotion', 'video-photography'],
    relatedWorkCategories: ['Social Media', 'Video'],
  },
  {
    slug: 'content-creation',
    number: '05',
    name: 'Content Creation & Personal Branding',
    categoryKey: 'creative-media-production',
    categoryLabel: 'Creative & Media Production',
    shortDescription:
      'Content strategy, scripts, Reels, Shorts, UGC product videos, and personal branding support.',
    heroSummary:
      'Turn ideas into consistent, engaging short-form videos, UGC stories, and founder-led personal branding content across social platforms.',
    valueProposition:
      'Structured monthly content plans, sharp hooks, and authentic storytelling keep your brand visible and relatable.',
       image: '/assets/services/video-editing.png',
    // image: '/assets/services/content-creation.png',
    problemsSolved: [
      'Running out of fresh, relevant content ideas and scripts',
      'Weak opening hooks that lose viewer attention in the first seconds',
      'Founders and professionals lacking time to build their personal brand',
    ],
    deliverables: [
      'Content strategy, ideas, scripts and monthly content plans',
      'Instagram Reels, YouTube Shorts and social-first videos',
      'Vlogs, lifestyle content, interviews and podcasts',
      'UGC-style product videos, testimonials and explainer content',
      'Captions, subtitles, hooks, thumbnails and content repurposing',
      'Personal branding support for founders, professionals and creators',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Planned monthly content calendars and scripts',
      'Social-first Reels, Shorts, and UGC formats',
      'Dedicated personal branding support for founders and creators',
    ],
    faqs: [
      {
        question: 'Do you provide scripts and hooks for Reels and Shorts?',
        answer:
          'Yes. We handle content strategy, ideas, scripts, hooks, captions, thumbnails, and content repurposing.',
      },
      {
        question: 'Is this suitable for founders and individual creators?',
        answer:
          'Yes. We provide dedicated personal branding support for founders, professionals, coaches, and creators.',
      },
    ],
    relatedSlugs: ['video-editing', 'influencer-marketing', 'graphic-design'],
    relatedWorkCategories: ['Video', 'Social Media'],
  },
  {
    slug: 'video-editing',
    number: '06',
    name: 'Video Editing & Post-Production',
    categoryKey: 'creative-media-production',
    categoryLabel: 'Creative & Media Production',
    shortDescription:
      'Reels, Shorts & YouTube editing, motion graphics, colour grading, audio cleanup, and podcast edits.',
    heroSummary:
      'Transform raw footage into polished, high-retention videos with clean pacing, motion graphics, colour grading, and crisp audio.',
    valueProposition:
      'Professional post-production elevates viewer retention and makes every promotional or long-form video look cohesive.',
    // image: '/assets/services/video-editing.png',
     image: '/assets/services/content-creation.png',
    problemsSolved: [
      'Raw footage sitting unused without time or tools to edit',
      'Inconsistent colour, muffled audio, and missing subtitles',
      'Low retention on Reels, Shorts, and YouTube videos',
    ],
    deliverables: [
      'Reels, Shorts, YouTube videos and long-form editing',
      'Vlogs, travel films, event highlights and promotional videos',
      'Motion graphics, titles, transitions and visual effects',
      'Colour correction, colour grading, audio cleanup and subtitles',
      'Podcast editing, multi-camera edits, intros and outros',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Clean pacing tailored for short-form and long-form platforms',
      'Consistent motion graphics, titles, and brand intros/outros',
      'Broadcast-grade colour grading and audio cleanup',
    ],
    faqs: [
      {
        question: 'Can I send raw footage from my phone or camera for editing?',
        answer:
          'Yes. You can share raw footage and we handle full editing, colour grading, audio cleanup, subtitles, and motion graphics.',
      },
      {
        question: 'Do you edit podcasts and multi-camera shoots?',
        answer:
          'Yes. We handle podcast editing, multi-camera edits, event highlights, vlogs, and promotional videos.',
      },
    ],
    relatedSlugs: ['content-creation', 'video-photography', 'graphic-design'],
    relatedWorkCategories: ['Video'],
  },
  {
    slug: 'video-photography',
    number: '07',
    name: 'Professional Video Shooting & Photography',
    categoryKey: 'creative-media-production',
    categoryLabel: 'Creative & Media Production',
    shortDescription:
      'Professional camera shoots, business & product shoots, podcast coverage, events, and portraits.',
    heroSummary:
      'Capture your brand, products, team, and events with professional camera production and on-location photography.',
    valueProposition:
      'Authentic, studio-grade visuals build immediate credibility across your website, social feeds, and ad campaigns.',
    // image: '/assets/services/video-photography.png',
  image: '/assets/services/talent-models.png',
    problemsSolved: [
      'Generic stock photos that do not represent your real business',
      'Low-light or unsteady phone footage on promotional campaigns',
      'Lack of high-resolution product and team visuals',
    ],
    deliverables: [
      'Professional camera video shooting and on-location coverage',
      'Business, brand, product and promotional shoots',
      'Creator, influencer, interview and podcast shoots',
      'Event, behind-the-scenes and lifestyle coverage',
      'Product photography, business portraits and social media photos',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'On-location production tailored to your business environment',
      'Crisp product photography and business portraits',
      'Ready-to-edit footage for ads, Reels, and brand films',
    ],
    faqs: [
      {
        question: 'Do you handle on-location shoots for businesses and events?',
        answer:
          'Yes. We cover on-location business, product, interview, podcast, event, and behind-the-scenes shoots.',
      },
      {
        question: 'Can video shooting be combined with video editing?',
        answer:
          'Yes. Many clients combine Professional Video Shooting & Photography with our Video Editing & Post-Production service.',
      },
    ],
    relatedSlugs: ['content-creation', 'video-editing', 'influencer-marketing'],
    relatedWorkCategories: ['Video', 'Branding'],
  },
  {
    slug: 'graphic-design',
    number: '08',
    name: 'Graphic Design & Brand Identity',
    categoryKey: 'creative-media-production',
    categoryLabel: 'Creative & Media Production',
    shortDescription:
      'Logo design, brand identity systems, social creatives, brochures, catalogues, and campaign assets.',
    heroSummary:
      'Create a memorable, cohesive visual identity across logos, social media creatives, print collateral, menus, and product catalogues.',
    valueProposition:
      'Consistent, well-crafted design communicates professionalism at every customer touchpoint — both online and in print.',
    // image: '/assets/services/graphic-design.png',
     image: '/assets/services/video-photography.png',
    problemsSolved: [
      'Disconnected visual styles across social posts, print, and packaging',
      'Outdated logos or flyers that fail to reflect business quality',
      'Slow turnaround on campaign creatives, thumbnails, and catalogues',
    ],
    deliverables: [
      'Logo design and brand identity systems',
      'Social media posts, carousels, stories and ad creatives',
      'Brochures, flyers, posters, banners and company profiles',
      'Presentation design, menus, catalogues and promotional materials',
      'Thumbnails, cover images and campaign design assets',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Unified visual identity across digital and print formats',
      'Clean typography, layout hierarchy, and brand consistency',
      'Print-ready brochures, menus, and product catalogues',
    ],
    faqs: [
      {
        question: 'Do you design both digital creatives and print materials?',
        answer:
          'Yes. We design social media creatives, thumbnails, and ad visuals alongside brochures, flyers, menus, and company profiles.',
      },
      {
        question: 'Can you create a complete brand identity from scratch?',
        answer:
          'Yes. We build complete logo and brand identity systems tailored to your business.',
      },
    ],
    relatedSlugs: ['website-development', 'digital-marketing', 'content-creation'],
    relatedWorkCategories: ['Branding', 'AI Content'],
  },
  {
    slug: 'talent-models',
    number: '09',
    name: 'Talent, Models & Influencer Acting',
    categoryKey: 'influencer-talent-solutions',
    categoryLabel: 'Influencer & Talent Solutions',
    shortDescription:
      'Models, presenters, on-camera talent, product demonstrations, and scripted promotional appearances.',
    heroSummary:
      'Put confident, relatable faces in front of the camera for your advertisements, product demonstrations, and brand promotions.',
    valueProposition:
      'Human-led storytelling and scripted product demos make advertisements feel natural, trustworthy, and engaging.',
    // image: '/assets/services/talent-models.png',
     image: '/assets/services/graphic-design.png',
    problemsSolved: [
      'No in-house presenter or on-camera talent for video ads',
      'Difficulty finding reliable models for product and brand shoots',
      'Stiff, unengaging product explanations in promotional videos',
    ],
    deliverables: [
      'Models and presenters for business promotions and advertisements',
      'On-camera talent, product demonstrations and testimonial-style videos',
      'Influencer-style acting and scripted promotional appearances',
      'Brand representation, campaign faces and local promotional talent',
      'Talent coordination based on campaign requirements and availability',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Coordinated casting matched to your brand and campaign brief',
      'Natural on-camera delivery for ads and product demos',
      'Seamless integration with our video production team',
    ],
    faqs: [
      {
        question: 'How is talent selected for our campaign?',
        answer:
          'We coordinate models, presenters, and on-camera talent based on your specific campaign requirements and availability.',
      },
      {
        question: 'Can talent be booked for scripted product demonstrations?',
        answer:
          'Yes. We provide talent for scripted promotional appearances, product demonstrations, and brand representation.',
      },
    ],
    relatedSlugs: ['influencer-marketing', 'content-creation', 'business-promotion'],
    relatedWorkCategories: ['Video', 'Social Media'],
  },
  {
    slug: 'business-promotion',
    number: '10',
    name: 'Business Promotion & Local Marketing',
    categoryKey: 'marketing-business-growth',
    categoryLabel: 'Marketing & Business Growth',
    shortDescription:
      'Business & product launch promotions, local brand awareness, seasonal campaigns, and reputation support.',
    heroSummary:
      'Drive local visibility, footfall, and customer awareness through targeted launch promotions, seasonal offers, and community campaigns.',
    valueProposition:
      'Strategic local promotions help nearby customers discover, trust, and choose your business over competitors.',
    image: '/assets/services/business-promotion.png',
    problemsSolved: [
      'Low local awareness for new store openings or product launches',
      'Missed seasonal and festive promotional windows',
      'Lack of structured online reputation and review-generation planning',
    ],
    deliverables: [
      'Business launch and product launch promotions',
      'Local brand awareness and location-based campaigns',
      'Promotional videos, offers, announcements and seasonal campaigns',
      'Online reputation support and review-generation campaign planning',
      'Partnership, collaboration and community promotion ideas',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Location-based targeting for regional visibility',
      'Timely seasonal and launch campaign execution',
      'Structured review-generation and reputation support',
    ],
    faqs: [
      {
        question: 'Do you support new business or store launches?',
        answer:
          'Yes. We plan and execute complete business launch and product launch promotions with local awareness campaigns.',
      },
      {
        question: 'How do you help with online reputation?',
        answer:
          'We provide online reputation support and structured review-generation campaign planning.',
      },
    ],
    relatedSlugs: ['digital-marketing', 'paid-advertising', 'influencer-marketing'],
    relatedWorkCategories: ['Social Media', 'Branding'],
  },
  {
    slug: 'sales-support',
    number: '11',
    name: 'Sales Support & Customer Engagement',
    categoryKey: 'marketing-business-growth',
    categoryLabel: 'Marketing & Business Growth',
    shortDescription:
      'Outbound & inbound calling support, lead follow-ups, appointment booking, and post-sale engagement.',
    heroSummary:
      'Turn incoming enquiries into booked appointments and loyal customers through structured follow-up calls and clear communication.',
    valueProposition:
      'Marketing generates attention — consistent follow-up and responsive customer engagement convert that attention into revenue.',
    image: '/assets/services/sales-support.png',
    problemsSolved: [
      'Leads going cold due to delayed enquiry follow-ups',
      'Missed callbacks and uncoordinated appointment scheduling',
      'Lack of structured call scripts, FAQs, and lead status tracking',
    ],
    deliverables: [
      'Outbound and inbound sales calling support',
      'Lead follow-up calls and enquiry handling',
      'Appointment booking and callback coordination',
      'Customer feedback and post-sale follow-up',
      'Voice-based promotions and campaign calling support',
      'Call scripts, FAQs and basic lead status reporting',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Faster enquiry response and consistent lead follow-ups',
      'Clear call scripts, FAQs, and appointment coordination',
      'Organized lead status reporting and post-sale feedback',
    ],
    faqs: [
      {
        question: 'Do you handle both inbound enquiries and outbound follow-ups?',
        answer:
          'Yes. We provide outbound and inbound sales calling support, lead follow-up calls, and appointment booking coordination.',
      },
      {
        question: 'Do you provide lead status updates?',
        answer:
          'Yes. We prepare call scripts, FAQs, and provide basic lead status reporting.',
      },
    ],
    relatedSlugs: ['digital-marketing', 'business-promotion', 'business-automation'],
    relatedWorkCategories: ['Social Media'],
  },
  {
    slug: 'business-automation',
    number: '12',
    name: 'Automation & Business Workflow Solutions',
    categoryKey: 'technology-automation',
    categoryLabel: 'Technology & Automation',
    shortDescription:
      'Lead capture workflows, WhatsApp & email automations, CRM setup, chatbots, and reporting dashboards.',
    heroSummary:
      'Save time and eliminate manual follow-up gaps with automated lead routing, WhatsApp notifications, CRM pipelines, and integrations.',
    valueProposition:
      'Practical workflow automation ensures every enquiry is captured, routed, and followed up on time without repetitive manual effort.',
    image: '/assets/services/business-automation.png',
    problemsSolved: [
      'Manual lead entry and forgotten follow-ups across spreadsheets',
      'Slow response times on WhatsApp, website forms, and email enquiries',
      'Disconnected apps without unified reporting dashboards',
    ],
    deliverables: [
      'Lead capture and automated follow-up workflows',
      'WhatsApp, email and form notification automations',
      'CRM setup, pipeline organisation and lead routing',
      'Appointment reminders and customer onboarding workflows',
      'Chatbots, FAQ automation and repetitive task reduction',
      'Reporting dashboards and app-to-app integrations',
    ],
    process: STANDARD_PROCESS,
    benefits: [
      'Instant WhatsApp, email, and form lead notifications',
      'Organized CRM pipelines and automated appointment reminders',
      'Reduced repetitive manual tasks with connected apps',
    ],
    faqs: [
      {
        question: 'Can you connect website enquiry forms directly to WhatsApp and CRM?',
        answer:
          'Yes. We build lead capture workflows with WhatsApp, email, and form notification automations plus CRM pipeline setup.',
      },
      {
        question: 'Do you build chatbots and appointment reminder flows?',
        answer:
          'Yes. We implement FAQ automation, chatbots, appointment reminders, and customer onboarding workflows.',
      },
    ],
    relatedSlugs: ['sales-support', 'website-development', 'digital-marketing'],
    relatedWorkCategories: ['Branding', 'Social Media'],
  },
];

// Backward-compatible slug aliases so older internal links continue to resolve cleanly
const SERVICE_SLUG_ALIASES: Record<string, string> = {
  'website-web-application-development': 'website-development',
  'app-development': 'website-development',
  'digital-marketing-social-media-management': 'digital-marketing',
  'social-media-management': 'digital-marketing',
  seo: 'digital-marketing',
  'paid-advertising-campaign-management': 'paid-advertising',
  'google-ads': 'paid-advertising',
  'meta-ads': 'paid-advertising',
  'influencer-creator-marketing': 'influencer-marketing',
  'content-creation-personal-branding': 'content-creation',
  'video-editing-post-production': 'video-editing',
  'professional-video-shooting-photography': 'video-photography',
  photography: 'video-photography',
  'graphic-design-brand-identity': 'graphic-design',
  'brand-design': 'graphic-design',
  'talent-models-influencer-acting': 'talent-models',
  'business-promotion-local-marketing': 'business-promotion',
  'sales-support-customer-engagement': 'sales-support',
  'automation-business-workflow-solutions': 'business-automation',
  'automation-solutions': 'business-automation',
};

export const getDedicatedServiceBySlug = (slug?: string): DedicatedServiceData | undefined => {
  if (!slug) return undefined;
  const resolvedSlug = SERVICE_SLUG_ALIASES[slug] || slug;
  return DEDICATED_SERVICES.find((s) => s.slug === resolvedSlug);
};

export const getServicesByCategory = (categoryKey: ServiceCategoryKey): DedicatedServiceData[] =>
  DEDICATED_SERVICES.filter((s) => s.categoryKey === categoryKey);

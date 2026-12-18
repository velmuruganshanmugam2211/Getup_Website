/**
 * Centralized Route Map for Getup Digital Solutions.
 * Makes every page and its corresponding component easy to locate.
 */
export const ROUTES = {
  home: '/',
  about: '/about',
  portfolio: '/portfolio',
  works: '/works',
  caseStudies: '/case-studies',
  services: '/services',
  serviceDetail: '/services/:slug',
  resources: '/resources',
  resourcesBlog: '/resources/blog',
  resourcesEbooks: '/resources/ebooks',
  resourcesArticle: '/resources/:slug',
  blog: '/blog',
  blogArticle: '/blog/:slug',
  locations: '/locations',
  locationDetail: '/locations/:slug',
  team: '/team',
  careers: '/careers',
  contact: '/contact',
} as const;

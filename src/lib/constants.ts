export const BRAND_INFO = {
  name: 'Getup Digital Solutions',
  tagline: 'Your Growing Partner',
  hashtag: '#yourgrowingpartner',
  email: 'getupdigitalsolution@gmail.com',
  phone: '8778858467',
  phoneFormatted: '+91 87788 58467',
  whatsapp: '918778858467',
  location: 'Erode, Tamil Nadu, India',
  description:
    'Getup Digital Solutions is a creative digital marketing and technology agency dedicated to helping businesses grow their online presence, attract qualified customers, and achieve measurable results.',
};

export interface NavLinkItem {
  name: string;
  href: string;
  hasMegaMenu?: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', hasMegaMenu: true },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Resources', href: '/resources' },
  { name: 'Locations', href: '/locations' },
  { name: 'Contact', href: '/contact' },
];

export const GOOGLE_SHEETS_CONFIG = {
  spreadsheetUrl:
    import.meta.env.VITE_GOOGLE_SHEETS_URL ||
    'https://docs.google.com/spreadsheets/d/1I6bKCpc9EDHiuCuCA02s30m6e3y3b6hXdB6WHsjjt7Y/edit?usp=sharing',
  spreadsheetId:
    import.meta.env.VITE_GOOGLE_SHEETS_ID ||
    '1I6bKCpc9EDHiuCuCA02s30m6e3y3b6hXdB6WHsjjt7Y',
  scriptUrl:
    import.meta.env.VITE_GOOGLE_SHEETS_SCRIPT_URL ||
    'https://script.google.com/macros/s/AKfycbx7quZ9ivXHxEWd64HC2AswvfuNqS1Z4AhZU6x-kdvoepmm8hZGQV5-boFxwXml5GZr/exec',
};

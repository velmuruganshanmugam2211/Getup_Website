export interface ErodePrideItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export interface ErodeDestinationItem {
  id: string;
  name: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
}

export interface ErodeGalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const ERODE_PRIDE_ITEMS: ErodePrideItem[] = [
  {
    id: 'turmeric-city',
    number: '01',
    title: 'Turmeric City',
    subtitle: 'GI-Tagged Golden Heritage',
    description:
      'Known across the world as the Turmeric City, Erode is celebrated for its rich golden turmeric cultivation, vibrant spice markets, and generations of farming expertise.',
    image: '/assets/erode/erode-turmeric.jpg',
    alt: 'Freshly harvested golden Erode turmeric rhizomes',
  },
  {
    id: 'textile-powerloom',
    number: '02',
    title: 'Textile & Powerloom Industry',
    subtitle: 'Weaving Commerce & Craft',
    description:
      'From heritage handloom clusters to large-scale powerloom ecosystems, Erode supplies cotton fabrics, home textiles, and apparel across India and global markets.',
    image: '/assets/erode/textile-powerloom.jpg',
    alt: 'Textile weaving machinery representing Erode powerloom and handloom industry',
  },
  {
    id: 'agriculture-farming',
    number: '03',
    title: 'Agriculture & Farming',
    subtitle: 'Nurtured by the Kaveri & Bhavani',
    description:
      'Fertile plains fed by the Kaveri and Bhavani rivers sustain lush banana plantations, sugarcane fields, coconut groves, and a dedicated farming community.',
    image: '/assets/erode/erode-agriculture.jpg',
    alt: 'Green banana plantations in Tamil Nadu agricultural landscape',
  },
  {
    id: 'bhavani-jamakkalam',
    number: '04',
    title: 'Bhavani Jamakkalam',
    subtitle: 'Handwoven Cultural Craft',
    description:
      'The iconic GI-tagged handwoven carpets of Bhavani are treasured for their vibrant geometric stripes, durability, and centuries-old artisan craftsmanship.',
    image: '/assets/erode/bhavani-jamakkalam.jpg',
    alt: 'Traditional colourful handwoven Bhavani Jamakkalam rugs from Erode',
  },
  {
    id: 'kongu-nadu-culture',
    number: '05',
    title: 'Kongu Nadu Culture',
    subtitle: 'Warmth, Festivals & Heritage',
    description:
      'Rooted in Kongu Nadu hospitality, Erode blends historic temple architecture, traditional festivals, and authentic regional cuisine into everyday life.',
    image: '/assets/erode/bannari-amman-temple.jpg',
    alt: 'Historic temple architecture in Erode district reflecting Kongu Nadu culture',
  },
  {
    id: 'business-trade',
    number: '06',
    title: 'Business & Trade',
    subtitle: 'Enterprise & Wholesale Hub',
    description:
      'A thriving commercial centre driven by wholesale textile markets, agricultural trading houses, family-owned manufacturers, and ambitious local entrepreneurs.',
    image: '/assets/erode/erode-hero-landscape.jpg',
    alt: 'Scenic view of the Kaveri riverfront and landscape in Erode, Tamil Nadu',
  },
];

export const ERODE_FAMOUS_PLACES: ErodeDestinationItem[] = [
  {
    id: 'thindal-murugan-temple',
    name: 'Thindal Murugan Temple',
    tag: 'Hilltop Temple',
    description:
      'Perched atop Thindalmalai hillock, this revered shrine to Lord Murugan features an iconic golden chariot and sweeping views of Erode.',
    image: '/assets/erode/thindal-murugan-temple.jpg',
    alt: 'Thindal Murugan Temple gopuram in Erode',
  },
  {
    id: 'bhavani-sangameswarar',
    name: 'Bhavani Sangameswarar Temple',
    tag: 'Sacred Confluence',
    description:
      'An ancient Shiva temple standing at the sacred confluence of the Kaveri, Bhavani, and mystic Amudha rivers in Bhavani.',
    image: '/assets/erode/bhavani-sangameswarar.jpg',
    alt: 'Bhavani Sangameswarar Temple complex near Erode',
  },
  {
    id: 'kodiveri-dam',
    name: 'Kodiveri Dam',
    tag: 'River & Waterfall',
    description:
      'A picturesque check dam across the Bhavani River near Gobichettipalayam, loved for its cascading waters and serene greenery.',
    image: '/assets/erode/kodiveri-dam.jpg',
    alt: 'Cascading water at Kodiveri Dam in Erode district',
  },
  {
    id: 'vellode-bird-sanctuary',
    name: 'Vellode Bird Sanctuary',
    tag: 'Wildlife Wetland',
    description:
      'A tranquil 77-hectare wetland sanctuary welcoming pelicans, painted storks, and migratory birds every season.',
    image: '/assets/erode/vellode-bird-sanctuary.jpg',
    alt: 'Pelican at Vellode Bird Sanctuary in Erode district',
  },
  {
    id: 'bhavani-kooduthurai',
    name: 'Bhavani Kooduthurai',
    tag: 'Triveni Sangam',
    description:
      'The peaceful river confluence of the Bhavani and Kaveri rivers, celebrated as a spiritual and cultural landmark of Kongu Nadu.',
    image: '/assets/erode/bhavani-kooduthurai.jpg',
    alt: 'Bhavani Kooduthurai river confluence in Erode district',
  },
  {
    id: 'chennimalai',
    name: 'Chennimalai',
    tag: 'Hill Shrine & Handloom',
    description:
      'Renowned both for the hilltop Subramanya Swamy Temple and its rich handloom weaving heritage.',
    image: '/assets/erode/chennimalai.jpg',
    alt: 'Chennimalai Murugan temple and hillock in Erode district',
  },
  {
    id: 'gobichettipalayam',
    name: 'Gobichettipalayam',
    tag: 'Green Heartland',
    description:
      'Known for its lush paddy and banana fields, serene canals, and timeless Kongu Nadu charm.',
    image: '/assets/erode/gobichettipalayam.jpg',
    alt: 'Landscape view of Gobichettipalayam in Erode district',
  },
  {
    id: 'periya-mariamman-temple',
    name: 'Periya Mariamman Temple',
    tag: 'City Heritage',
    description:
      'One of Erode’s most beloved city temples, famous for its grand annual Panguni festival and vibrant cultural gatherings.',
    image: '/assets/erode/periya-mariamman-temple.jpg',
    alt: 'Periya Mariamman Temple in Erode city',
  },
];

export const ERODE_GALLERY_ITEMS: ErodeGalleryItem[] = [
  {
    id: 'gal-cauvery',
    title: 'Kaveri Riverfront, Erode',
    category: 'Landscape',
    image: '/assets/erode/erode-hero-landscape.jpg',
    alt: 'Kaveri river landscape in Erode, Tamil Nadu',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-turmeric',
    title: 'Golden Erode Turmeric',
    category: 'Turmeric City',
    image: '/assets/erode/erode-turmeric.jpg',
    alt: 'Erode turmeric rhizomes',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-kodiveri',
    title: 'Kodiveri Dam Waters',
    category: 'Nature & Dams',
    image: '/assets/erode/kodiveri-dam.jpg',
    alt: 'Kodiveri Dam waterfall in Erode district',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-jamakkalam',
    title: 'Bhavani Jamakkalam Craft',
    category: 'Handloom',
    image: '/assets/erode/bhavani-jamakkalam.jpg',
    alt: 'Traditional Bhavani Jamakkalam handwoven rugs',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-vellode',
    title: 'Vellode Bird Sanctuary',
    category: 'Wildlife',
    image: '/assets/erode/vellode-bird-sanctuary.jpg',
    alt: 'Migratory birds at Vellode Bird Sanctuary',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-thindal',
    title: 'Thindalmalai Gopuram',
    category: 'Temples & Heritage',
    image: '/assets/erode/thindal-murugan-temple.jpg',
    alt: 'Thindal Murugan Temple in Erode',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-agriculture',
    title: 'Lush Banana Plantations',
    category: 'Agriculture',
    image: '/assets/erode/erode-agriculture.jpg',
    alt: 'Green agricultural fields in Tamil Nadu',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-kooduthurai',
    title: 'Bhavani Kooduthurai Confluence',
    category: 'Heritage',
    image: '/assets/erode/bhavani-kooduthurai.jpg',
    alt: 'River confluence at Bhavani Kooduthurai',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
];

export const WHY_ERODE_HIGHLIGHTS = [
  {
    title: 'Turmeric',
    description: 'A globally recognised regional speciality.',
  },
  {
    title: 'Textiles',
    description: 'A strong textile and weaving ecosystem.',
  },
  {
    title: 'Agriculture',
    description: 'A major agricultural identity.',
  },
  {
    title: 'Heritage',
    description: 'Rich Kongu Nadu traditions.',
  },
];

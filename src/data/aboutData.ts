export interface CollegeMemoryCard {
  number: string;
  title: string;
  caption: string;
}

export interface JourneyChapter {
  title: string;
  description: string;
}

export interface FounderProfile {
  number: string;
  name: string;
  role: string;
  description: string;
  funFact: string;
}

export interface BehindTheScenesMoment {
  id: string;
  tag: string;
  title: string;
  caption: string;
}

export interface WhyGetupPoint {
  number: string;
  title: string;
  description: string;
}

export const COLLEGE_MEMORIES: CollegeMemoryCard[] = [
  {
    number: '01',
    title: 'THE LAST-MINUTE EXPERTS',
    caption: 'Assignments had deadlines. Our ideas had no deadlines.',
  },
  {
    number: '02',
    title: 'THE IDEA MACHINES',
    caption: 'One random conversation could create ten new business ideas.',
  },
  {
    number: '03',
    title: 'THE DESIGN ARGUMENTS',
    caption: 'Three opinions. One screen. Endless discussions about which design looks better.',
  },
  {
    number: '04',
    title: 'THE BIG DREAMERS',
    caption: 'We had more ideas than resources, but never ran out of enthusiasm.',
  },
  {
    number: '05',
    title: 'THE UNOFFICIAL MEETINGS',
    caption: 'Some of our best plans started during completely unrelated conversations.',
  },
  {
    number: '06',
    title: 'THE FRIENDSHIP FORMULA',
    caption: 'We disagreed, laughed, learned and somehow made things work.',
  },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    
    title: 'THE FRIENDSHIP',
    description:
      'Three friends with different interests and one shared passion for creating something meaningful.',
  },
  {
  
    title: 'THE FIRST IDEAS',
    description:
      'Endless discussions, brainstorming sessions and creative experiments. We started exploring what we could build together.',
  },
  {
    
    title: 'THE DECISION',
    description:
      'We decided to take our ideas seriously and explore opportunities in design, marketing, content and technology.',
  },
  {
    
    title: 'THE FIRST PROJECTS',
    description:
      'From experimenting with our skills to working on real projects, every small opportunity taught us something new.',
  },
  {
    
    title: 'THE CHALLENGES',
    description:
      'Not everything went according to plan. We faced new responsibilities, learned from mistakes and improved our way of working.',
  },
  {
   
    title: 'GETUP TAKES SHAPE',
    description:
      'What started as an idea began taking the form of a business — a place where creativity, technology and marketing come together.',
  },
  {
    
    title: 'THE JOURNEY CONTINUES',
    description:
      'Today, we are building Getup as a 360° digital growth and business solutions partner. And this is only the beginning.',
  },
];

export const FOUNDER_PROFILES: FounderProfile[] = [
  {
    number: '01',
    name: '[FOUNDER NAME 01]',
    role: 'Creative & Design',
    description:
      'The visual thinker. Always looking for better ways to turn ideas into experiences that people remember.',
    funFact: 'Perfectionist about spacing, typography, and that one final pixel.',
  },
  {
    number: '02',
    name: '[FOUNDER NAME 02]',
    role: 'Marketing & Growth',
    description:
      'The growth thinker. Always exploring opportunities to connect brands with the right audience.',
    funFact: 'Can turn any tea-break conversation into a full campaign pitch.',
  },
  {
    number: '03',
    name: '[FOUNDER NAME 03]',
    role: 'Technology & Development',
    description:
      'The problem solver. Always finding smarter ways to turn concepts into working digital solutions.',
    funFact: 'Builds clean systems while debating which framework ships fastest.',
  },
];

export const BEHIND_THE_SCENES_MOMENTS: BehindTheScenesMoment[] = [
  {
    id: 'bts-1',
    tag: 'STUDIO REALITY',
    title: 'JUST ONE SMALL CHANGE',
    caption: 'The redesign that never seems to end.',
  },
  {
    id: 'bts-2',
    tag: 'LATE NIGHTS',
    title: "IT'S ALMOST DONE",
    caption: 'The famous words before another long working session.',
  },
  {
    id: 'bts-3',
    tag: 'CREATIVE ROOM',
    title: 'THE DESIGN DEBATE',
    caption: "Everyone has a different opinion. Everyone thinks they're right.",
  },
  {
    id: 'bts-4',
    tag: 'CAMERA ROLL',
    title: 'CONTENT CREATION MODE',
    caption: 'We start recording a project and somehow become the content ourselves.',
  },
  {
    id: 'bts-5',
    tag: 'UNSCRIPTED',
    title: 'COFFEE & CONVERSATIONS',
    caption: 'Sometimes the best ideas arrive when nobody is officially brainstorming.',
  },
  {
    id: 'bts-6',
    tag: 'TEAM SPIRIT',
    title: 'MISSION ACCOMPLISHED',
    caption: 'Celebrating even the smallest victories like a major achievement.',
  },
];

export const WHY_GETUP_POINTS: WhyGetupPoint[] = [
  {
    number: '01',
    title: 'ONE GROWTH PARTNER',
    description: 'Multiple services under one roof.',
  },
  {
    number: '02',
    title: 'CREATIVE THINKING',
    description: 'Ideas that help your brand stand out.',
  },
  {
    number: '03',
    title: 'PRACTICAL STRATEGY',
    description: 'Solutions aligned with real business objectives.',
  },
  {
    number: '04',
    title: 'FLEXIBLE COLLABORATION',
    description: 'Services that adapt to your needs and goals.',
  },
  {
    number: '05',
    title: 'GROWTH-FOCUSED EXECUTION',
    description: 'A focus on meaningful outcomes, not just appearances.',
  },
];

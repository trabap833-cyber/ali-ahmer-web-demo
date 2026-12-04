import heroWorkspaceImg from '../assets/images/hero_modern_workspace_1796377553479.jpg';
import fintechPlatformImg from '../assets/images/work_fintech_platform_1796377553285.jpg';
import designSystemImg from '../assets/images/work_design_system_1796377554385.jpg';
import commerceSpeedImg from '../assets/images/work_commerce_speed_1796377554210.jpg';

export type ServiceId = 'web-design' | 'fast-performance' | 'custom-solutions';

export type ProjectCategory = 'All' | 'Web Design' | 'Fast Performance' | 'Custom Solutions';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  outcome: string;
  summary: string;
  challenge: string;
  solution: string;
  image?: string;
  imageAlt?: string;
  deliverables: string[];
  stack: string[];
  featured?: boolean;
}

export interface ServiceOffering {
  id: ServiceId;
  index: string;
  title: string;
  description: string;
  turnaround: string;
  deliverables: string[];
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcomeMetric: string;
}

export const HERO_MEDIA = {
  src: heroWorkspaceImg,
  alt: 'Minimalist modern web engineering workstation with geometric wireframe display and cool slate lighting',
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '38',
    label: 'Shipped Web Platforms',
    detail: '2022–2026 Production Launches',
  },
  {
    value: '99 / 100',
    label: 'Avg Lighthouse Score',
    detail: 'Core Web Vitals Verified',
  },
  {
    value: '140 ms',
    label: 'Median First Response',
    detail: 'Edge-Cached Architecture',
  },
  {
    value: '100%',
    label: 'Responsive Breakpoints',
    detail: '320 px Mobile to 1440 px Desktop',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meridian-wealth',
    title: 'Meridian Wealth Console',
    category: 'Web Design',
    year: '2026',
    client: 'Meridian Capital Advisors',
    outcome: '+34% Client Retention in 4 Months',
    summary:
      'Redesigned a dense multi-asset portfolio dashboard into a calm, high-contrast workspace with instant chart filtering and accessible typography.',
    challenge:
      'Advisors were losing time scanning cluttered tables with inconsistent alignment and slow page transitions across 120+ client portfolios.',
    solution:
      'Established a strict tabular-numeral typography scale, keyboard-navigable asset filters, and GPU-composited panel transitions under 180 ms.',
    image: fintechPlatformImg,
    imageAlt: 'Sleek dark laptop displaying high-contrast financial portfolio growth line chart on dark stone surface',
    deliverables: ['Responsive Web App', 'Tabular Data Grid', 'Interactive Chart Suite'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    featured: true,
  },
  {
    id: 'monolith-grid',
    title: 'Monolith Design System',
    category: 'Web Design',
    year: '2025',
    client: 'Northwind Product Lab',
    outcome: '3x Faster UI Feature Delivery',
    summary:
      'A unified token architecture and 12-column responsive layout library built to eliminate visual drift across four engineering squads.',
    challenge:
      'Disparate component libraries produced conflicting contrast ratios, broken mobile spacing, and duplicated CSS bundles.',
    solution:
      'Consolidated spacing math, accessible color tokens, and zero-runtime utility primitives into a single versioned component workspace.',
    image: designSystemImg,
    imageAlt: 'Overhead studio flatlay of architectural grid cards, typography specimens, and sky-blue color swatch',
    deliverables: ['Design Token Spec', 'Accessible Primitives', 'Documentation Portal'],
    stack: ['TypeScript', 'Tailwind v4', 'WCAG AA Audit'],
  },
  {
    id: 'studio-nor',
    title: 'Studio Nør Storefront',
    category: 'Fast Performance',
    year: '2026',
    client: 'Studio Nør Objects',
    outcome: '0.7s Largest Contentful Paint',
    summary:
      'High-speed architectural homewares storefront engineered for instant catalog browsing and zero layout shift across mobile and desktop.',
    challenge:
      'Legacy template scripts delayed first render past 4.2 seconds on mobile connections, driving a 48% bounce rate on collection pages.',
    solution:
      'Rebuilt the front-end with streamlined bundle splitting, responsive art-directed imagery, and sub-second route prefetching.',
    image: commerceSpeedImg,
    imageAlt: 'Desktop monitor and smartphone side-by-side showcasing monochrome dark-mode architectural object storefront',
    deliverables: ['Headless Storefront', 'Asset Pipeline', 'Checkout Optimization'],
    stack: ['React 19', 'TypeScript', 'Edge Caching'],
  },
  {
    id: 'pulse-edge-router',
    title: 'Pulse Custom Booking Engine',
    category: 'Custom Solutions',
    year: '2025',
    client: 'Harbor Clinic Group',
    outcome: '-62% Scheduling Drop-Off',
    summary:
      'Bespoke multi-step appointment and intake engine tailored to clinical availability windows, timezone rules, and instant confirmation.',
    challenge:
      'Off-the-shelf form embeds failed on mobile viewports and could not validate multi-practitioner slot constraints in real time.',
    solution:
      'Built a lightweight custom state engine with deterministic slot availability, clear step validation, and keyboard-first accessibility.',
    deliverables: ['Custom Scheduling Engine', 'Intake Validation', 'Responsive Client Portal'],
    stack: ['TypeScript', 'REST API', 'Accessible Forms'],
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'web-design',
    index: '01',
    title: 'Web Design',
    description:
      'Clean, user-friendly interfaces designed to look crisp and intuitive on both desktop and mobile devices.',
    turnaround: '2–3 Weeks',
    deliverables: [
      'Responsive 320px to 1440px+ layout systems',
      'WCAG AA contrast & typographic hierarchy',
      'Interactive prototypes and component specs',
    ],
  },
  {
    id: 'fast-performance',
    index: '02',
    title: 'Fast Performance',
    description:
      'Lightweight code structure ensuring instant loading speeds, lean asset delivery, and smooth navigation.',
    turnaround: '1–2 Weeks',
    deliverables: [
      'Core Web Vitals & Lighthouse 95+ tuning',
      'Zero-layout-shift media & font loading',
      'Tree-shaken TypeScript & bundle splitting',
    ],
  },
  {
    id: 'custom-solutions',
    index: '03',
    title: 'Custom Solutions',
    description:
      'Tailored digital experiences built specifically to match your product workflows and business requirements.',
    turnaround: '3–6 Weeks',
    deliverables: [
      'Bespoke interactive tools & client portals',
      'Clean modular React & TypeScript architecture',
      'End-to-end form validation & state workflows',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'meridian-quote',
    quote:
      'Before working with Ali Ahmer, our client dashboard felt sluggish and fragmented on laptops. Rebuilding the layout and data tables cut advisor lookup time in half and raised four-month client retention by 34%.',
    author: 'Tariq Mahmood',
    role: 'Head of Digital Product',
    organization: 'Meridian Capital Advisors',
    outcomeMetric: '+34% Client Retention',
  },
  {
    id: 'nor-quote',
    quote:
      'Our previous storefront took over four seconds to become interactive on mobile. Ali stripped out the bloat, streamlined the responsive grid, and brought Largest Contentful Paint down to 0.7 seconds.',
    author: 'Hannah Lindqvist',
    role: 'Founder',
    organization: 'Studio Nør Objects',
    outcomeMetric: '0.7 s Mobile LCP',
  },
];

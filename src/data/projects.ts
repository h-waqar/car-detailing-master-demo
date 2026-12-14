import type { ImageMetadata } from 'astro';
import apexImg from '../assets/showcase/apex.webp';
import gwerkzImg from '../assets/showcase/g-werkz.webp';
import detailDoctorImg from '../assets/showcase/detail-doctor.webp';
import dgnGarageImg from '../assets/showcase/dgn-garage.webp';

export type ProjectFocus = 'ceramic-ppf' | 'clinical' | 'wraps-motorsport';

export interface ShowcaseProject {
  no: string;
  slug: string;
  name: string;
  city: string;
  state: string;
  positioning: string;
  theme: {
    label: string;
    mode: 'dark' | 'light';
    swatches: [string, string, string];
  };
  focus: ProjectFocus[];
  capabilities: string[];
  proof: string;
  url: string;
  hostname: string;
  status: 'live' | 'soon';
  branch: string;
  worker: string;
  screenshot: ImageMetadata;
  screenshotAlt: string;
  objectPosition?: string;
  featured?: boolean;
}

export const focusFilters = [
  { id: 'all', label: 'All Studies' },
  { id: 'ceramic-ppf', label: 'Ceramic & PPF' },
  { id: 'clinical', label: 'Clinical Restoration' },
  { id: 'wraps-motorsport', label: 'Wraps & Motorsport' },
] as const satisfies ReadonlyArray<{ id: 'all' | ProjectFocus; label: string }>;

export const showcaseMeta = {
  siteUrl: 'https://cardetailing.hwaqar.me',
  portfolioUrl: 'https://hwaqar.me',
  contactEmail: 'hwaqar.dev@gmail.com',
  title: 'Car Detailing Websites — Live Showcase by Hamza Waqar',
  description:
    'Four live automotive detailing website builds across distinct visual directions—Dark Luxury, Founder Workshop, Clinical Daylight, and Motorsport Paddock. Fast static Astro builds engineered for local bookings.',
};

export const projects: ShowcaseProject[] = [
  {
    no: '01',
    slug: 'apex',
    name: 'Apex Ceramic Studio',
    city: 'Austin',
    state: 'TX',
    positioning:
      'Flagship dark-luxury detailing showcase engineered for high-ticket 9H ceramic coatings, multi-stage paint correction, and self-healing PPF.',
    theme: {
      label: 'Dark Luxury · Architectural',
      mode: 'dark',
      swatches: ['#09090B', '#EAB308', '#F4F4F5'],
    },
    focus: ['ceramic-ppf'],
    capabilities: ['Interactive Before/After Slider', 'Tiered Protection Matrix', 'Quote Funnel + Local SEO'],
    proof: '4.9★ · 140+ Reviews (Flagship Template)',
    url: 'https://demo.cardetailing.hwaqar.me/',
    hostname: 'demo.cardetailing.hwaqar.me',
    status: 'live',
    branch: 'preview/demo',
    worker: 'demo-cardetailing',
    screenshot: apexImg,
    screenshotAlt: 'Jet-black Porsche 911 GT3 freshly ceramic coated under architectural linear LED lights',
    objectPosition: 'center center',
    featured: true,
  },
  {
    no: '02',
    slug: 'g-werkz',
    name: 'G-WERKZ DETAIL',
    city: 'Carrollton',
    state: 'TX',
    positioning:
      'Craftsmanship-first founder workshop direction highlighting clearcoat-safe paint correction and ceramic coatings with verified local studio photography.',
    theme: {
      label: 'Founder Workshop',
      mode: 'dark',
      swatches: ['#0B0B0D', '#D97706', '#E4E4E7'],
    },
    focus: ['ceramic-ppf'],
    capabilities: ['Verified Shop Photography', 'Paint Correction Proof', 'Direct Call & Quote Flow'],
    proof: '5.0★ · 55+ Google Reviews',
    url: 'https://g-werkz.cardetailing.hwaqar.me/',
    hostname: 'g-werkz.cardetailing.hwaqar.me',
    status: 'live',
    branch: 'preview/g-werkz',
    worker: 'g-werkz-detail',
    screenshot: gwerkzImg,
    screenshotAlt: 'Classic Porsche 964 finished inside the G-WERKZ DETAIL workshop in Carrollton, TX',
    objectPosition: 'center 58%',
  },
  {
    no: '03',
    slug: 'detail-doctor',
    name: 'Detail Doctor',
    city: 'Plano',
    state: 'TX',
    positioning:
      'Crisp clinical daylight aesthetic built around surgical paint restoration, deep cabin sanitation, and transparent lab-grade inspection cues.',
    theme: {
      label: 'Clinical Daylight',
      mode: 'light',
      swatches: ['#F6F6F4', '#111315', '#0284C7'],
    },
    focus: ['clinical'],
    capabilities: ['Daylight Editorial UI', 'Sticky Mobile Call Bar', 'Interior & Paint Packages'],
    proof: '5.0★ · 20+ Google Reviews',
    url: 'https://detail-doctor.cardetailing.hwaqar.me/',
    hostname: 'detail-doctor.cardetailing.hwaqar.me',
    status: 'live',
    branch: 'preview/detail-doctor',
    worker: 'detail-doctor',
    screenshot: detailDoctorImg,
    screenshotAlt: 'Detail Doctor clinical daylight exterior paint restoration showcase in Plano, TX',
    objectPosition: 'center center',
  },
  {
    no: '04',
    slug: 'dgn-garage',
    name: 'DGN Garage',
    city: 'Garland',
    state: 'TX',
    positioning:
      'Motorsport paddock and custom color-change vinyl wrap studio experience tailored for DFW enthusiasts seeking wraps, correction, and ceramic armor.',
    theme: {
      label: 'Motorsport Paddock',
      mode: 'dark',
      swatches: ['#0C0D10', '#EF4444', '#F4F4F5'],
    },
    focus: ['wraps-motorsport'],
    capabilities: ['Custom Wrap Positioning', 'Enthusiast Gallery Grid', 'Same-Day Quote Capture'],
    proof: '5.0★ · 18+ Google Reviews',
    url: 'https://dgn-garage.cardetailing.hwaqar.me/',
    hostname: 'dgn-garage.cardetailing.hwaqar.me',
    status: 'live',
    branch: 'preview/dgn-garage',
    worker: 'dgn-garage',
    screenshot: dgnGarageImg,
    screenshotAlt: 'Satin stealth-wrapped 2024 BMW M3 Competition showcasing DGN Garage wrap & ceramic work',
    objectPosition: 'center 62%',
  },
];

export const craftPillars = [
  {
    no: '01',
    title: 'Sub-Second Edge Speed',
    body: 'Compiled static Astro 5 HTML with responsive WebP imagery served globally over Cloudflare’s edge—zero bloated page builders.',
  },
  {
    no: '02',
    title: 'Built for Phone & Quote Leads',
    body: 'Every demo prioritizes tap-to-call actions, frictionless vehicle quote forms, and scannable protection packages on mobile.',
  },
  {
    no: '03',
    title: 'Isolated Per-Project Stack',
    body: 'Each studio runs on its own branch, dedicated Cloudflare Worker, custom domain SSL, and isolated backend bindings—zero shared blast radius.',
  },
  {
    no: '04',
    title: 'Full Client Ownership',
    body: 'Clean TypeScript codebase deployed to the shop’s own Cloudflare account with zero agency lock-in or monthly template rent.',
  },
] as const;

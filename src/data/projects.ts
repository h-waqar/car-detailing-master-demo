import type { ImageMetadata } from 'astro';
import v2ApexImg from '../assets/showcase/v2-apex.webp';
import v2DetailDoctorImg from '../assets/showcase/v2-detail-doctor.webp';
import v2GwerkzImg from '../assets/showcase/v2-g-werkz.webp';
import v2DgnGarageImg from '../assets/showcase/v2-dgn-garage.webp';
import v1ApexImg from '../assets/showcase/apex.webp';
import v1DetailDoctorImg from '../assets/showcase/detail-doctor.webp';
import v1GwerkzImg from '../assets/showcase/g-werkz.webp';
import v1DgnGarageImg from '../assets/showcase/dgn-garage.webp';

export type ProjectEdition = 'v2' | 'v1';

export interface ShowcaseProject {
  edition: ProjectEdition;
  slug: string;
  name: string;
  city: string;
  state: string;
  positioning: string;
  theme: {
    label: string;
    swatches: [string, string, string];
  };
  typography: string;
  signatureFeature: string;
  previewKind: string;
  url: string;
  hostname: string;
  branch: string;
  worker: string;
  screenshot: ImageMetadata;
  screenshotAlt: string;
  objectPosition?: string;
}

export const THUMB_IMAGE_OPTS = {
  widths: [160, 240, 320, 480] as number[],
  sizes: '(min-width: 1024px) 156px, 104px',
  format: 'webp' as const,
  quality: 84,
};

export const editionFilters = [
  { id: 'all', label: 'All Subdomains' },
  { id: 'v2', label: 'v2 Redesigns' },
  { id: 'v1', label: 'v1 Originals' },
] as const satisfies ReadonlyArray<{ id: 'all' | ProjectEdition; label: string }>;

export const showcaseMeta = {
  siteUrl: 'https://cardetailing.hwaqar.me',
  portfolioUrl: 'https://hwaqar.me',
  contactEmail: 'hwaqar.dev@gmail.com',
  title: 'Car Detailing Subdomain Directory — Live v2 & v1 Previews | Hamza Waqar',
  description:
    'Quick-navigation hyperlink directory of all eight live car detailing subdomains—four rebuilt v2 studio design systems alongside all four untouched v1 originals.',
};

export const v2Projects: ShowcaseProject[] = [
  {
    edition: 'v2',
    slug: 'apex-v2',
    name: 'Apex Ceramic Studio',
    city: 'Austin',
    state: 'TX',
    positioning:
      'Warm limestone editorial gallery built around tucked-edge 10-mil PPF, ultrasonic paint depth documentation, and Carfax-registered 9H ceramic protection.',
    theme: {
      label: 'Editorial Gallery Light',
      swatches: ['#F5F2EB', '#8C2D19', '#1B1A18'],
    },
    typography: 'Newsreader + DM Sans + JetBrains Mono',
    signatureFeature: 'PPF vs. Ceramic Matrix + Interactive Coupe Coverage Map',
    previewKind: 'v2 Hero UI',
    url: 'https://demo.v2.cardetailing.hwaqar.me/',
    hostname: 'demo.v2.cardetailing.hwaqar.me',
    branch: 'preview/demo-v2',
    worker: 'demo-cardetailing-v2',
    screenshot: v2ApexImg,
    screenshotAlt:
      'Rendered hero section of Apex Ceramic Studio v2 showing Newsreader serif headline on warm limestone above a Chalk Porsche 911 GT3 Touring in a sunlit gallery',
  },
  {
    edition: 'v2',
    slug: 'detail-doctor-v2',
    name: 'Detail Doctor',
    city: 'Plano',
    state: 'TX',
    positioning:
      'Clinical daylight restoration studio pairing transparent vehicle-class pricing and real-world condition modifiers with an interactive 3-step estimate wizard.',
    theme: {
      label: 'Clinical Daylight Lab',
      swatches: ['#FFFFFF', '#0F766E', '#0E1A18'],
    },
    typography: 'Outfit + Source Sans 3 + DM Mono',
    signatureFeature: '4-Class Vehicle Pricing Ledger + Condition Estimator',
    previewKind: 'v2 Hero UI',
    url: 'https://detail-doctor.v2.cardetailing.hwaqar.me/',
    hostname: 'detail-doctor.v2.cardetailing.hwaqar.me',
    branch: 'preview/detail-doctor-v2',
    worker: 'detail-doctor-v2',
    screenshot: v2DetailDoctorImg,
    screenshotAlt:
      'Rendered hero section of Detail Doctor v2 showing clinical daylight white layout, surgical teal accents, 3-pill triage jump bar, and vertical cabin and paint restoration diptych',
  },
  {
    edition: 'v2',
    slug: 'g-werkz-v2',
    name: 'G-WERKZ DETAIL',
    city: 'Carrollton',
    state: 'TX',
    positioning:
      'Founder-led single-bay Carrollton workshop framed around Erik’s real Porsche 964 bay photography, ultrasonic clearcoat safety, and Gtechniq Crystal Serum Light.',
    theme: {
      label: 'Founder Workshop Slate',
      swatches: ['#141619', '#C83624', '#C8A96A'],
    },
    typography: 'Archivo + Work Sans + IBM Plex Mono',
    signatureFeature: 'Interactive Clearcoat Micron Safety Simulator',
    previewKind: 'v2 Hero UI',
    url: 'https://g-werkz.v2.cardetailing.hwaqar.me/',
    hostname: 'g-werkz.v2.cardetailing.hwaqar.me',
    branch: 'preview/g-werkz-v2',
    worker: 'g-werkz-detail-v2',
    screenshot: v2GwerkzImg,
    screenshotAlt:
      'Rendered hero section of G-WERKZ DETAIL v2 showing warm workshop slate split layout with a white classic Porsche 964 inside the Carrollton bay and Guards Red CTA',
  },
  {
    edition: 'v2',
    slug: 'dgn-garage-v2',
    name: 'DGN Garage',
    city: 'Garland',
    state: 'TX',
    positioning:
      'Motorsport paddock and cast-vinyl color-change studio featuring an interactive 4-finish hero swatch tray, Vinyl vs. Color PPF matrix, and tucked-edge hotspot plate.',
    theme: {
      label: 'Carbon + Concrete Paddock',
      swatches: ['#0F1114', '#C8F135', '#EAE8E1'],
    },
    typography: 'Barlow Condensed + Space Grotesk + Space Mono',
    signatureFeature: 'Interactive 4-Finish Wrap Swatch Hero + Build Ticket',
    previewKind: 'v2 Hero UI',
    url: 'https://dgn-garage.v2.cardetailing.hwaqar.me/',
    hostname: 'dgn-garage.v2.cardetailing.hwaqar.me',
    branch: 'preview/dgn-garage-v2',
    worker: 'dgn-garage-v2',
    screenshot: v2DgnGarageImg,
    screenshotAlt:
      'Rendered hero section of DGN Garage v2 showing matte carbon motorsport layout, Acid Volt condensed headline, Satin Nardo Grey BMW M4 Competition, and 4-finish swatch selector',
  },
];

export const v1Projects: ShowcaseProject[] = [
  {
    edition: 'v1',
    slug: 'apex-v1',
    name: 'Apex Ceramic Studio',
    city: 'Austin',
    state: 'TX',
    positioning:
      'Original dark-obsidian flagship concept preserved live from the first edition.',
    theme: {
      label: 'Dark Obsidian v1',
      swatches: ['#09090B', '#EAB308', '#F4F4F5'],
    },
    typography: 'Plus Jakarta Sans + Inter',
    signatureFeature: 'Original Flagship Demo (Relocated from Root)',
    previewKind: 'v1 Hero Photo',
    url: 'https://demo.cardetailing.hwaqar.me/',
    hostname: 'demo.cardetailing.hwaqar.me',
    branch: 'preview/demo',
    worker: 'demo-cardetailing',
    screenshot: v1ApexImg,
    screenshotAlt:
      'Original Apex Ceramic Studio v1 hero photo featuring a gloss-black Porsche 911 GT3 under studio light bars',
    objectPosition: 'center center',
  },
  {
    edition: 'v1',
    slug: 'detail-doctor-v1',
    name: 'Detail Doctor',
    city: 'Plano',
    state: 'TX',
    positioning:
      'First-edition light daylight concept preserved live on its original preview subdomain.',
    theme: {
      label: 'Daylight v1',
      swatches: ['#F6F6F4', '#111315', '#0284C7'],
    },
    typography: 'Plus Jakarta Sans + Inter + IBM Plex Mono',
    signatureFeature: 'First-Edition Plano Preview',
    previewKind: 'v1 Hero Photo',
    url: 'https://detail-doctor.cardetailing.hwaqar.me/',
    hostname: 'detail-doctor.cardetailing.hwaqar.me',
    branch: 'preview/detail-doctor',
    worker: 'detail-doctor',
    screenshot: v1DetailDoctorImg,
    screenshotAlt:
      'Original Detail Doctor v1 hero photo showing a dark blue Porsche Cayenne inside a bright white detailing bay',
    objectPosition: 'center center',
  },
  {
    edition: 'v1',
    slug: 'g-werkz-v1',
    name: 'G-WERKZ DETAIL',
    city: 'Carrollton',
    state: 'TX',
    positioning:
      'First-edition Carrollton preview featuring real shop Porsche 964 photography on its untouched v1 branch.',
    theme: {
      label: 'Workshop Dark v1',
      swatches: ['#09090B', '#EF4444', '#F4F4F5'],
    },
    typography: 'Plus Jakarta Sans + Inter',
    signatureFeature: 'First-Edition Carrollton Preview',
    previewKind: 'v1 Hero Photo',
    url: 'https://g-werkz.cardetailing.hwaqar.me/',
    hostname: 'g-werkz.cardetailing.hwaqar.me',
    branch: 'preview/g-werkz',
    worker: 'g-werkz-detail',
    screenshot: v1GwerkzImg,
    screenshotAlt:
      'Original G-WERKZ DETAIL v1 hero photo of a white Porsche 964 inside the Carrollton detailing shop',
    objectPosition: 'center 58%',
  },
  {
    edition: 'v1',
    slug: 'dgn-garage-v1',
    name: 'DGN Garage',
    city: 'Garland',
    state: 'TX',
    positioning:
      'First-edition Garland wrap and detailing preview preserved live on its original subdomain.',
    theme: {
      label: 'Motorsport Dark v1',
      swatches: ['#111214', '#FF4D00', '#F2F1EC'],
    },
    typography: 'Barlow Condensed + Space Grotesk + JetBrains Mono',
    signatureFeature: 'First-Edition Garland Preview',
    previewKind: 'v1 Hero Photo',
    url: 'https://dgn-garage.cardetailing.hwaqar.me/',
    hostname: 'dgn-garage.cardetailing.hwaqar.me',
    branch: 'preview/dgn-garage',
    worker: 'dgn-garage',
    screenshot: v1DgnGarageImg,
    screenshotAlt:
      'Original DGN Garage v1 hero photo featuring a matte stealth-black BMW M3 Competition under overhead LED bars',
    objectPosition: 'center 62%',
  },
];

export const allProjects: ShowcaseProject[] = [...v2Projects, ...v1Projects];

export const engineeringStandards = [
  {
    no: '01',
    title: '7-Axis Visual Divergence',
    body: 'Each v2 studio separates hero framing, surface polarity, typography, service menus, section cadence, gallery geometry, and quote UX.',
  },
  {
    no: '02',
    title: 'Static Cloudflare Edge',
    body: 'Compiled Astro 5 HTML with responsive WebP srcset assets served over Cloudflare Workers Static Assets—no page builders or bloat.',
  },
  {
    no: '03',
    title: 'Branch-Per-Subdomain Isolation',
    body: 'Every v1 and v2 site builds from its own Git branch to a dedicated Worker and custom domain route with client-owned deployment.',
  },
] as const;

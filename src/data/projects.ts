import type { ImageMetadata } from 'astro';
import v3ApexImg from '../assets/showcase/v3-apex.webp';
import v3DetailDoctorImg from '../assets/showcase/v3-detail-doctor.webp';
import v3GwerkzImg from '../assets/showcase/v3-g-werkz.webp';
import v3DgnGarageImg from '../assets/showcase/v3-dgn-garage.webp';
import v2ApexImg from '../assets/showcase/v2-apex.webp';
import v2DetailDoctorImg from '../assets/showcase/v2-detail-doctor.webp';
import v2GwerkzImg from '../assets/showcase/v2-g-werkz.webp';
import v2DgnGarageImg from '../assets/showcase/v2-dgn-garage.webp';
import v1ApexImg from '../assets/showcase/apex.webp';
import v1DetailDoctorImg from '../assets/showcase/detail-doctor.webp';
import v1GwerkzImg from '../assets/showcase/g-werkz.webp';
import v1DgnGarageImg from '../assets/showcase/dgn-garage.webp';

export type ProjectEdition = 'v3' | 'v2' | 'v1';

export interface ProjectVersion {
  edition: ProjectEdition;
  slug: string;
  projectId: string;
  projectName: string;
  city: string;
  state: string;
  categoryId: string;
  isLatest: boolean;
  url: string;
  hostname: string;
  branch: string;
  worker: string;
  theme: {
    label: string;
    swatches: [string, string, string];
  };
  typography: string;
  previewKind: string;
  signatureFeature: string;
  keyChanges: string[];
  screenshot: ImageMetadata;
  screenshotAlt: string;
  objectPosition?: string;
}

export interface DirectoryProject {
  id: string;
  name: string;
  role: string;
  city: string;
  state: string;
  specialty: string;
  latestVersion: ProjectEdition;
  theme: {
    label: string;
    swatches: [string, string, string];
  };
  versions: ProjectVersion[];
}

export interface DirectoryCategory {
  id: string;
  code: string;
  title: string;
  description: string;
  projects: DirectoryProject[];
}

export const THUMB_IMAGE_OPTS = {
  widths: [160, 240, 320, 480] as number[],
  sizes: '(min-width: 1024px) 156px, 104px',
  format: 'webp' as const,
  quality: 84,
};

export const editionFilters = [
  { id: 'all', label: 'All Editions' },
  { id: 'v3', label: 'v3 Latest' },
  { id: 'v2', label: 'v2 Redesigns' },
  { id: 'v1', label: 'v1 Originals' },
] as const satisfies ReadonlyArray<{ id: 'all' | ProjectEdition; label: string }>;

export const showcaseMeta = {
  siteUrl: 'https://cardetailing.hwaqar.me',
  portfolioUrl: 'https://hwaqar.me',
  contactEmail: 'hwaqar.dev@gmail.com',
  title: 'Car Detailing Subdomain Directory — 12 Live v3, v2 & v1 Previews | Hamza Waqar',
  description:
    'Categorized directory of 12 live car detailing subdomains across 3 detailing categories—comparing polished v3 latest builds, v2 redesigns, and preserved v1 originals.',
};

export const directoryCategories: DirectoryCategory[] = [
  {
    id: 'ppf-ceramic-correction',
    code: '01',
    title: 'Paint Protection, Ceramic & Correction',
    description:
      'Dedicated PPF, multi-stage paint leveling, and multi-year ceramic coating studios.',
    projects: [
      {
        id: 'apex-ceramic',
        name: 'Apex Ceramic Studio',
        role: 'Master Demo',
        city: 'Austin',
        state: 'TX',
        specialty:
          'Tucked-edge 10-mil PPF, ultrasonic paint leveling & Carfax-logged 9H ceramic protection',
        latestVersion: 'v3',
        theme: {
          label: 'Editorial Gallery Light',
          swatches: ['#F5F2EB', '#8C2D19', '#1B1A18'],
        },
        versions: [
          {
            edition: 'v3',
            slug: 'apex-v3',
            projectId: 'apex-ceramic',
            projectName: 'Apex Ceramic Studio',
            city: 'Austin',
            state: 'TX',
            categoryId: 'ppf-ceramic-correction',
            isLatest: true,
            url: 'https://demo.v3.cardetailing.hwaqar.me/',
            hostname: 'demo.v3.cardetailing.hwaqar.me',
            branch: 'preview/demo-v3',
            worker: 'demo-cardetailing-v3',
            theme: {
              label: 'Editorial Gallery Light',
              swatches: ['#F5F2EB', '#8C2D19', '#1B1A18'],
            },
            typography: 'Newsreader + DM Sans + JetBrains Mono',
            previewKind: 'v3 Hero UI',
            signatureFeature: 'Interactive SVG PPF Coverage Map + Above-Fold Optical Slider',
            keyChanges: [
              'Interactive clickable SVG PPF panels',
              'Optical slider lifted above fold cliff',
              'Original collector copy & ARIA radios',
            ],
            screenshot: v3ApexImg,
            screenshotAlt:
              'Rendered hero section of Apex Ceramic Studio v3 on warm limestone with Newsreader serif headline, Reserve Studio Time CTA, and a Chalk Porsche 911 inside a sunlit Austin limestone atelier',
          },
          {
            edition: 'v2',
            slug: 'apex-v2',
            projectId: 'apex-ceramic',
            projectName: 'Apex Ceramic Studio',
            city: 'Austin',
            state: 'TX',
            categoryId: 'ppf-ceramic-correction',
            isLatest: false,
            url: 'https://demo.v2.cardetailing.hwaqar.me/',
            hostname: 'demo.v2.cardetailing.hwaqar.me',
            branch: 'preview/demo-v2',
            worker: 'demo-cardetailing-v2',
            theme: {
              label: 'Editorial Gallery Light',
              swatches: ['#F5F2EB', '#8C2D19', '#1B1A18'],
            },
            typography: 'Newsreader + DM Sans + JetBrains Mono',
            previewKind: 'v2 Hero UI',
            signatureFeature: 'PPF vs. Ceramic Matrix + Optical Leveling Slider',
            keyChanges: [
              'Editorial Gallery Light limestone palette',
              'PPF vs. Ceramic technical matrix',
              'Optical Leveling draggable slider',
            ],
            screenshot: v2ApexImg,
            screenshotAlt:
              'Rendered hero section of Apex Ceramic Studio v2 showing Newsreader serif headline on warm limestone above a Chalk Porsche 911 GT3 Touring in a sunlit gallery',
          },
          {
            edition: 'v1',
            slug: 'apex-v1',
            projectId: 'apex-ceramic',
            projectName: 'Apex Ceramic Studio',
            city: 'Austin',
            state: 'TX',
            categoryId: 'ppf-ceramic-correction',
            isLatest: false,
            url: 'https://demo.cardetailing.hwaqar.me/',
            hostname: 'demo.cardetailing.hwaqar.me',
            branch: 'preview/demo',
            worker: 'demo-cardetailing',
            theme: {
              label: 'Dark Obsidian v1',
              swatches: ['#09090B', '#EAB308', '#F4F4F5'],
            },
            typography: 'Plus Jakarta Sans + Inter',
            previewKind: 'v1 Hero Photo',
            signatureFeature: 'Original Flagship Demo (Relocated from Root)',
            keyChanges: [
              'Original dark-obsidian flagship demo',
              'Relocated from root to demo subdomain',
            ],
            screenshot: v1ApexImg,
            screenshotAlt:
              'Original Apex Ceramic Studio v1 hero photo featuring a gloss-black Porsche 911 GT3 under studio light bars',
            objectPosition: 'center center',
          },
        ],
      },
      {
        id: 'g-werkz-detail',
        name: 'G-WERKZ DETAIL',
        role: 'Client Concept',
        city: 'Carrollton',
        state: 'TX',
        specialty:
          'Founder-led single-bay clearcoat-safe correction & Gtechniq Crystal Serum Light',
        latestVersion: 'v3',
        theme: {
          label: 'Founder Workshop Slate',
          swatches: ['#141619', '#C83624', '#C8A96A'],
        },
        versions: [
          {
            edition: 'v3',
            slug: 'g-werkz-v3',
            projectId: 'g-werkz-detail',
            projectName: 'G-WERKZ DETAIL',
            city: 'Carrollton',
            state: 'TX',
            categoryId: 'ppf-ceramic-correction',
            isLatest: true,
            url: 'https://g-werkz.v3.cardetailing.hwaqar.me/',
            hostname: 'g-werkz.v3.cardetailing.hwaqar.me',
            branch: 'preview/g-werkz-v3',
            worker: 'g-werkz-detail-v3',
            theme: {
              label: 'Founder Workshop Slate',
              swatches: ['#141619', '#C83624', '#C8A96A'],
            },
            typography: 'Archivo + Work Sans + IBM Plex Mono',
            previewKind: 'v3 Hero UI',
            signatureFeature: 'Fixed 45 µm Gtechniq Micron Chart + Real 964 & Huracán Bay Proof',
            keyChanges: [
              'Authentic 964 & Huracán bay proof',
              'Fixed 45 µm Gtechniq micron chart',
              'First-person voice, walk-in note & SMS photo CTA',
            ],
            screenshot: v3GwerkzImg,
            screenshotAlt:
              'Rendered hero section of G-WERKZ DETAIL v3 showing warm workshop slate split layout with a white classic Porsche 964 inside the Carrollton bay, walk-in light check note, and Guards Red Book Free Paint Walkaround CTA',
          },
          {
            edition: 'v2',
            slug: 'g-werkz-v2',
            projectId: 'g-werkz-detail',
            projectName: 'G-WERKZ DETAIL',
            city: 'Carrollton',
            state: 'TX',
            categoryId: 'ppf-ceramic-correction',
            isLatest: false,
            url: 'https://g-werkz.v2.cardetailing.hwaqar.me/',
            hostname: 'g-werkz.v2.cardetailing.hwaqar.me',
            branch: 'preview/g-werkz-v2',
            worker: 'g-werkz-detail-v2',
            theme: {
              label: 'Founder Workshop Slate',
              swatches: ['#141619', '#C83624', '#C8A96A'],
            },
            typography: 'Archivo + Work Sans + IBM Plex Mono',
            previewKind: 'v2 Hero UI',
            signatureFeature: 'Interactive Clearcoat Micron Safety Simulator',
            keyChanges: [
              'Founder Workshop Slate asymmetric hero',
              'Interactive clearcoat micron budget',
              'Gtechniq CSL Carrollton scope menu',
            ],
            screenshot: v2GwerkzImg,
            screenshotAlt:
              'Rendered hero section of G-WERKZ DETAIL v2 showing warm workshop slate split layout with a white classic Porsche 964 inside the Carrollton bay and Guards Red CTA',
          },
          {
            edition: 'v1',
            slug: 'g-werkz-v1',
            projectId: 'g-werkz-detail',
            projectName: 'G-WERKZ DETAIL',
            city: 'Carrollton',
            state: 'TX',
            categoryId: 'ppf-ceramic-correction',
            isLatest: false,
            url: 'https://g-werkz.cardetailing.hwaqar.me/',
            hostname: 'g-werkz.cardetailing.hwaqar.me',
            branch: 'preview/g-werkz',
            worker: 'g-werkz-detail',
            theme: {
              label: 'Workshop Dark v1',
              swatches: ['#09090B', '#EF4444', '#F4F4F5'],
            },
            typography: 'Plus Jakarta Sans + Inter',
            previewKind: 'v1 Hero Photo',
            signatureFeature: 'First-Edition Carrollton Preview',
            keyChanges: [
              'First-edition dark workshop concept',
              'Real Porsche 964 Carrollton bay photo',
            ],
            screenshot: v1GwerkzImg,
            screenshotAlt:
              'Original G-WERKZ DETAIL v1 hero photo of a white Porsche 964 inside the Carrollton detailing shop',
            objectPosition: 'center 58%',
          },
        ],
      },
    ],
  },
  {
    id: 'interior-restoration',
    code: '02',
    title: 'Interior Restoration & Daily Drivers',
    description:
      'Clinical daylight cabin recovery, dry-vapor sanitization, and fixed-class transparent pricing.',
    projects: [
      {
        id: 'detail-doctor',
        name: 'Detail Doctor',
        role: 'Client Concept',
        city: 'Plano',
        state: 'TX',
        specialty:
          'Dry-vapor cabin recovery, non-greasy leather care & 4-class transparent estimate wizard',
        latestVersion: 'v3',
        theme: {
          label: 'Clinical Daylight Lab',
          swatches: ['#FFFFFF', '#0F766E', '#0E1A18'],
        },
        versions: [
          {
            edition: 'v3',
            slug: 'detail-doctor-v3',
            projectId: 'detail-doctor',
            projectName: 'Detail Doctor',
            city: 'Plano',
            state: 'TX',
            categoryId: 'interior-restoration',
            isLatest: true,
            url: 'https://detail-doctor.v3.cardetailing.hwaqar.me/',
            hostname: 'detail-doctor.v3.cardetailing.hwaqar.me',
            branch: 'preview/detail-doctor-v3',
            worker: 'detail-doctor-v3',
            theme: {
              label: 'Clinical Daylight Lab',
              swatches: ['#FFFFFF', '#0F766E', '#0E1A18'],
            },
            typography: 'Outfit + Source Sans 3 + DM Mono',
            previewKind: 'v3 Hero UI',
            signatureFeature: 'WCAG 2.2 AA Contrast & Targets + Symmetrical B/A Proof & Step 02 Recap',
            keyChanges: [
              '100% WCAG 2.2 AA borders & ≥44px targets',
              'Symmetrical 2-card B/A proof & Step 02 recap',
              'Lifted pull-quote & trimmed plainspoken copy',
            ],
            screenshot: v3DetailDoctorImg,
            screenshotAlt:
              'Rendered hero section of Detail Doctor v3 on clinical daylight white with surgical teal CTA, 3-pill service jump bar, lifted Plano client pull-quote, and cabin and paint restoration diptych',
          },
          {
            edition: 'v2',
            slug: 'detail-doctor-v2',
            projectId: 'detail-doctor',
            projectName: 'Detail Doctor',
            city: 'Plano',
            state: 'TX',
            categoryId: 'interior-restoration',
            isLatest: false,
            url: 'https://detail-doctor.v2.cardetailing.hwaqar.me/',
            hostname: 'detail-doctor.v2.cardetailing.hwaqar.me',
            branch: 'preview/detail-doctor-v2',
            worker: 'detail-doctor-v2',
            theme: {
              label: 'Clinical Daylight Lab',
              swatches: ['#FFFFFF', '#0F766E', '#0E1A18'],
            },
            typography: 'Outfit + Source Sans 3 + DM Mono',
            previewKind: 'v2 Hero UI',
            signatureFeature: '4-Class Vehicle Pricing Ledger + Condition Estimator',
            keyChanges: [
              'Clinical Daylight Lab teal palette',
              '4-class vehicle pricing & modifier ledger',
              '3-step interactive estimate wizard',
            ],
            screenshot: v2DetailDoctorImg,
            screenshotAlt:
              'Rendered hero section of Detail Doctor v2 showing clinical daylight white layout, surgical teal accents, 3-pill triage jump bar, and vertical cabin and paint restoration diptych',
          },
          {
            edition: 'v1',
            slug: 'detail-doctor-v1',
            projectId: 'detail-doctor',
            projectName: 'Detail Doctor',
            city: 'Plano',
            state: 'TX',
            categoryId: 'interior-restoration',
            isLatest: false,
            url: 'https://detail-doctor.cardetailing.hwaqar.me/',
            hostname: 'detail-doctor.cardetailing.hwaqar.me',
            branch: 'preview/detail-doctor',
            worker: 'detail-doctor',
            theme: {
              label: 'Daylight v1',
              swatches: ['#F6F6F4', '#111315', '#0284C7'],
            },
            typography: 'Plus Jakarta Sans + Inter + IBM Plex Mono',
            previewKind: 'v1 Hero Photo',
            signatureFeature: 'First-Edition Plano Preview',
            keyChanges: [
              'First-edition Plano light-mode preview',
              'Early daily-driver positioning',
            ],
            screenshot: v1DetailDoctorImg,
            screenshotAlt:
              'Original Detail Doctor v1 hero photo showing a dark blue Porsche Cayenne inside a bright white detailing bay',
            objectPosition: 'center center',
          },
        ],
      },
    ],
  },
  {
    id: 'wraps-customization',
    code: '03',
    title: 'Custom Vinyl Wraps & Chrome Deletes',
    description:
      'Color-change cast vinyl, tucked-seam installation standards, and motorsport paddock styling.',
    projects: [
      {
        id: 'dgn-garage',
        name: 'DGN Garage',
        role: 'Client Concept',
        city: 'Garland',
        state: 'TX',
        specialty:
          'Color-change cast vinyl wraps, chrome deletes, tucked-seam trim & build configurator',
        latestVersion: 'v3',
        theme: {
          label: 'Carbon + Concrete Paddock',
          swatches: ['#0F1114', '#C8F135', '#EAE8E1'],
        },
        versions: [
          {
            edition: 'v3',
            slug: 'dgn-garage-v3',
            projectId: 'dgn-garage',
            projectName: 'DGN Garage',
            city: 'Garland',
            state: 'TX',
            categoryId: 'wraps-customization',
            isLatest: true,
            url: 'https://dgn-garage.v3.cardetailing.hwaqar.me/',
            hostname: 'dgn-garage.v3.cardetailing.hwaqar.me',
            branch: 'preview/dgn-garage-v3',
            worker: 'dgn-garage-v3',
            theme: {
              label: 'Carbon + Concrete Paddock',
              swatches: ['#0F1114', '#C8F135', '#EAE8E1'],
            },
            typography: 'Barlow Condensed + Space Grotesk + Space Mono',
            previewKind: 'v3 Hero UI',
            signatureFeature: 'Above-Fold 4-Finish Swatch Bar + Synced 9-Control Build Ticket',
            keyChanges: [
              'All 4 wrap swatches cleanly above fold',
              'Fixed Discipline 03 Ceramic sync & mobile hotspots',
              'Mixed-case headings & 9-control Build Ticket',
            ],
            screenshot: v3DgnGarageImg,
            screenshotAlt:
              'Rendered hero section of DGN Garage v3 on matte carbon with Acid Volt headline, Satin Nardo Grey BMW M4 Competition, all four wrap finish swatches visible above the fold, and mixed-case Bay Configurator section below',
          },
          {
            edition: 'v2',
            slug: 'dgn-garage-v2',
            projectId: 'dgn-garage',
            projectName: 'DGN Garage',
            city: 'Garland',
            state: 'TX',
            categoryId: 'wraps-customization',
            isLatest: false,
            url: 'https://dgn-garage.v2.cardetailing.hwaqar.me/',
            hostname: 'dgn-garage.v2.cardetailing.hwaqar.me',
            branch: 'preview/dgn-garage-v2',
            worker: 'dgn-garage-v2',
            theme: {
              label: 'Carbon + Concrete Paddock',
              swatches: ['#0F1114', '#C8F135', '#EAE8E1'],
            },
            typography: 'Barlow Condensed + Space Grotesk + Space Mono',
            previewKind: 'v2 Hero UI',
            signatureFeature: 'Interactive 4-Finish Wrap Swatch Hero + Build Ticket',
            keyChanges: [
              'Carbon + Concrete Acid Volt motorsport UI',
              '4-finish interactive wrap swatch hero',
              'Cast Vinyl vs. Color PPF matrix',
            ],
            screenshot: v2DgnGarageImg,
            screenshotAlt:
              'Rendered hero section of DGN Garage v2 showing matte carbon motorsport layout, Acid Volt condensed headline, Satin Nardo Grey BMW M4 Competition, and 4-finish swatch selector',
          },
          {
            edition: 'v1',
            slug: 'dgn-garage-v1',
            projectId: 'dgn-garage',
            projectName: 'DGN Garage',
            city: 'Garland',
            state: 'TX',
            categoryId: 'wraps-customization',
            isLatest: false,
            url: 'https://dgn-garage.cardetailing.hwaqar.me/',
            hostname: 'dgn-garage.cardetailing.hwaqar.me',
            branch: 'preview/dgn-garage',
            worker: 'dgn-garage',
            theme: {
              label: 'Motorsport Dark v1',
              swatches: ['#111214', '#FF4D00', '#F2F1EC'],
            },
            typography: 'Barlow Condensed + Space Grotesk + JetBrains Mono',
            previewKind: 'v1 Hero Photo',
            signatureFeature: 'First-Edition Garland Preview',
            keyChanges: [
              'First-edition Garland motorsport wrap preview',
              'Matte stealth-black BMW hero direction',
            ],
            screenshot: v1DgnGarageImg,
            screenshotAlt:
              'Original DGN Garage v1 hero photo featuring a matte stealth-black BMW M3 Competition under overhead LED bars',
            objectPosition: 'center 62%',
          },
        ],
      },
    ],
  },
];

for (const category of directoryCategories) {
  for (const project of category.projects) {
    const matchingLatest = project.versions.filter(
      (version) => version.edition === project.latestVersion
    );
    if (matchingLatest.length !== 1) {
      throw new Error(
        `Directory project "${project.id}" (${project.name}) declares latestVersion "${project.latestVersion}", but found ${matchingLatest.length} matching entries in versions.`
      );
    }

    const flaggedLatest = project.versions.filter((version) => version.isLatest);
    if (flaggedLatest.length !== 1 || flaggedLatest[0].edition !== project.latestVersion) {
      throw new Error(
        `Directory project "${project.id}" (${project.name}) has mismatched isLatest flags for latestVersion "${project.latestVersion}".`
      );
    }
  }
}

export const allDirectoryProjects: DirectoryProject[] = directoryCategories.flatMap(
  (category) => category.projects
);

export const allVersions: ProjectVersion[] = allDirectoryProjects.flatMap(
  (project) => project.versions
);

export const v3Versions: ProjectVersion[] = allDirectoryProjects.flatMap((project) =>
  project.versions.filter((version) => version.edition === 'v3')
);

export const v2Versions: ProjectVersion[] = allDirectoryProjects.flatMap((project) =>
  project.versions.filter((version) => version.edition === 'v2')
);

export const v1Versions: ProjectVersion[] = allDirectoryProjects.flatMap((project) =>
  project.versions.filter((version) => version.edition === 'v1')
);

export const engineeringStandards = [
  {
    no: '01',
    title: '7-Axis Visual Divergence',
    body: 'Each studio separates hero framing, surface polarity, typography, service menus, section cadence, gallery geometry, and quote UX—iterated cleanly from v1 to v3.',
  },
  {
    no: '02',
    title: 'Static Cloudflare Edge',
    body: 'Compiled Astro 5 HTML with responsive WebP srcset assets served over Cloudflare Workers Static Assets—no page builders or bloat.',
  },
  {
    no: '03',
    title: 'Multi-Version Branch Isolation',
    body: 'Every v3, v2, and v1 subdomain builds from its own Git branch to a dedicated Worker and route inside this multi-version directory.',
  },
] as const;

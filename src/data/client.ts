import { resolveFormsApiEndpoint } from '../lib/forms-api';

export interface NavItem {
  label: string;
  href: string;
}

export interface IntentPillar {
  id: 'correct' | 'shield' | 'preserve' | 'tailor';
  numeral: 'I' | 'II' | 'III' | 'IV';
  name: string;
  subtitle: string;
  whoFor: string;
  startingRange: string;
  pricingNote?: string;
  bayStay: string;
  description: string;
  briefServices: string[];
}

export interface ProtectionMatrixRow {
  axis: string;
  ppf: string;
  ceramic: string;
  combo: string;
}

export interface PpfZoneTier {
  id: 'partial-front' | 'full-front' | 'track-pack' | 'full-body';
  label: string;
  startingPrice: string;
  bayStay: string;
  summary: string;
  panels: string[];
  activeZones: string[];
  briefNote: string;
}

export interface CaseStudy {
  id: string;
  plateNumber: string;
  vehicle: string;
  finishColor: string;
  scope: string;
  depthReading: string;
  bayDays: string;
  narrative: string;
  src: string;
  alt: string;
}

export interface ArchivalDetailShot {
  figure: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export interface CollectorQuote {
  author: string;
  neighborhood: string;
  vehicle: string;
  scope: string;
  text: string;
}

export interface FaqCategory {
  id: string;
  label: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export interface ClientConfig {
  businessName: string;
  shortWordmark: string;
  city: string;
  state: string;
  address: string;
  streetAddress: string;
  postalCode: string;
  googleMapsUrl: string;
  serviceAreas: string[];
  hoursDisplay: string;
  hoursCompact: string;
  openingHoursSchema: string[];
  phoneDisplay: string;
  phoneE164: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  googleRating: string;
  reviewCount: number;
  demoMode: boolean;
  siteSlug: string;
  formsApiUrl: string;
  turnstileSiteKey: string;
  navLinks: NavItem[];
  headerCtaLabel: string;
  hero: {
    locationLine: string;
    headlineLead: string;
    headlineItalic: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    imageSrc: string;
    imageAlt: string;
    imageCaption: string;
    credentials: string[];
    marques: string[];
  };
  pillarsSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  pillars: IntentPillar[];
  matrixSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    rows: ProtectionMatrixRow[];
    zoneHeading: string;
    zoneSubheading: string;
    tiers: PpfZoneTier[];
  };
  archiveSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cases: CaseStudy[];
    detailStripHeading: string;
    detailShots: ArchivalDetailShot[];
  };
  cinemaProof: {
    eyebrow: string;
    heading: string;
    subheading: string;
    beforeImage: string;
    afterImage: string;
    beforeAlt: string;
    afterAlt: string;
    beforeLabel: string;
    afterLabel: string;
    metrics: [
      { label: string; value: string },
      { label: string; value: string },
      { label: string; value: string },
    ];
  };
  ethosSection: {
    eyebrow: string;
    manifestoQuote: string;
    manifestoSub: string;
    quotesHeading: string;
    quotes: CollectorQuote[];
  };
  faqSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    categories: FaqCategory[];
  };
  briefForm: {
    eyebrow: string;
    heading: string;
    subheading: string;
    ownershipOptions: string[];
    serviceOptions: string[];
    channelOptions: ('Text' | 'Call' | 'Email')[];
    defaultOwnership: string;
    defaultServices: string[];
    defaultChannel: 'Text' | 'Call' | 'Email';
    namePlaceholder: string;
    vehiclePlaceholder: string;
    notesPlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successBody: string;
  };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
  };
}

export const clientConfig: ClientConfig = {
  businessName: 'Apex Ceramic Studio',
  shortWordmark: 'APEX CERAMIC',
  city: 'Austin',
  state: 'TX',
  address: '4812 Burnet Rd, Suite 104, Austin, TX 78756',
  streetAddress: '4812 Burnet Rd, Suite 104',
  postalCode: '78756',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=4812+Burnet+Rd+Suite+104+Austin+TX+78756',
  serviceAreas: ['Austin', 'Round Rock', 'Cedar Park', 'Westlake', 'Lakeway'],
  hoursDisplay: 'Mon\u2011Fri:\u00A08:00\u00A0AM\u00A0–\u00A06:00\u00A0PM · Sat:\u00A09:00\u00A0AM\u00A0–\u00A03:00\u00A0PM · Sun:\u00A0Closed',
  hoursCompact: 'Mon\u2011Fri\u00A08\u20116 · Sat\u00A09\u20113',
  openingHoursSchema: ['Mo-Fr 08:00-18:00', 'Sa 09:00-15:00'],
  phoneDisplay: '(512) 555-0194',
  phoneE164: '+1-512-555-0194',
  phoneHref: 'tel:+15125550194',
  email: 'concierge@apexceramicstudio.com',
  emailHref: 'mailto:concierge@apexceramicstudio.com',
  googleRating: '4.9',
  reviewCount: 148,
  demoMode: true,
  siteSlug: 'apex',
  formsApiUrl: resolveFormsApiEndpoint(
    'apex',
    import.meta.env.PUBLIC_FORMS_API_URL,
    import.meta.env.PUBLIC_FORMS_API_BASE_URL,
  ),
  turnstileSiteKey: (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '').trim(),
  navLinks: [
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'PPF vs. Ceramic', href: '#protection-matrix' },
    { label: 'Commissions', href: '#selected-work' },
    { label: 'FAQ', href: '#faq' },
  ],
  headerCtaLabel: 'Reserve Studio Time',
  hero: {
    locationLine: 'Burnet Rd Atelier · Austin, Texas',
    headlineLead: 'Preservation,',
    headlineItalic: 'measured in microns.',
    subheadline:
      'Measured paint correction, tucked-edge 10-mil Paint Protection Film, and Carfax-logged ceramic coatings inside our climate-controlled Austin bay.',
    primaryCtaLabel: 'Reserve Studio Time',
    secondaryCtaLabel: 'Compare PPF vs. Ceramic',
    imageSrc: '/images/apex-hero-touring.webp',
    imageAlt:
      'Chalk silver Porsche 911 GT3 Touring photographed in natural architectural daylight inside Apex Ceramic Studio in Austin, Texas',
    imageCaption: 'Plate 00 · 911 GT3 Touring · Chalk · Full-Front 10-mil PPF',
    credentials: [
      'Carfax-Registered Warranties',
      'Climate-Controlled Burnet Rd Bay',
    ],
    marques: ['Porsche', 'Rivian', 'Ferrari', 'Aston Martin', 'BMW M', 'Mercedes-AMG'],
  },
  pillarsSection: {
    eyebrow: 'Four Disciplines',
    heading: 'Built Around How You Drive',
    subheading:
      'Every build starts under 95+ CRI lighting and ultrasonic paint gauges — never a wash menu.',
  },
  pillars: [
    {
      id: 'correct',
      numeral: 'I',
      name: 'Correct',
      subtitle: 'Paint Correction',
      whoFor: 'Dealer haze, buffer trails, or wash swirls.',
      startingRange: '$599+',
      pricingNote: 'Single-stage gloss to 3-stage leveling',
      bayStay: '1–3 Days',
      description:
        'Measured leveling that restores metallic clarity while preserving factory UV clearcoat.',
      briefServices: ['Multi-Stage Paint Correction'],
    },
    {
      id: 'shield',
      numeral: 'II',
      name: 'Shield',
      subtitle: '10-mil PPF or 9H Ceramic',
      whoFor: 'New deliveries and daily drivers facing highway gravel.',
      startingRange: '$1,250+',
      pricingNote: 'Partial Front PPF or Ceramic · Combos from $2,950+',
      bayStay: '2–5 Days',
      description:
        'Tucked-edge self-healing urethane film or indoor-cured ceramic—often paired on front impact zones and glass.',
      briefServices: ['PPF (Front / Track / Full)', '9H Ceramic Coating'],
    },
    {
      id: 'preserve',
      numeral: 'III',
      name: 'Preserve',
      subtitle: 'Preservation Wash',
      whoFor: 'Coated and wrapped cars keeping hydrophobic tension sharp.',
      startingRange: '$240+',
      pricingNote: 'Deionized decon & annual coating topper',
      bayStay: '3–4 Hours',
      description:
        'Deionized rinse, pH-neutral hand decon, seam check, and annual coating refresh.',
      briefServices: ['Preservation Wash & Care'],
    },
    {
      id: 'tailor',
      numeral: 'IV',
      name: 'Tailor',
      subtitle: 'Concours Prep',
      whoFor: 'Auction entries, air-cooled cars, and satin stealth wraps.',
      startingRange: 'By Spec',
      pricingNote: 'Quoted after in-bay ultrasonic inspection',
      bayStay: '4–7 Days',
      description:
        'Wheel-off suspension detailing, bulk film wrapping, and documented paint-depth dossiers.',
      briefServices: ['Tailored Concours Prep'],
    },
  ],
  matrixSection: {
    eyebrow: 'Protection Specs',
    heading: 'PPF vs. Ceramic — Why Collectors Pair Both',
    subheading:
      'Film stops gravel; ceramic shields chemistry and eases washing. Compare specs below.',
    rows: [
      {
        axis: 'Thickness',
        ppf: '8–10 mil (~200–250 µm) TPU',
        ceramic: '1–3 µm cross-linked SiO2',
        combo: '10-mil front + 2 µm ceramic',
      },
      {
        axis: 'Rock Chips',
        ppf: 'High: stops highway stones',
        ceramic: 'None against gravel strikes',
        combo: 'Full front & rocker shield',
      },
      {
        axis: 'Self-Healing',
        ppf: 'Heat-activated elastomeric topcoat',
        ceramic: 'Resists marring; no heat-heal',
        combo: 'Self-healing film + slick paint',
      },
      {
        axis: 'UV & Chemical',
        ppf: 'Strong UV barrier',
        ceramic: 'High chemical & UV defense',
        combo: 'Full thermal & chemical shield',
      },
      {
        axis: 'Warranty',
        ppf: '10-Yr film + Carfax',
        ceramic: '5–9 Yr studio + Carfax',
        combo: 'Unified 10-Yr PPF + 7-Yr Ceramic',
      },
      {
        axis: 'Washing',
        ppf: 'Hand wash with seam care',
        ceramic: 'Fast rinsing & tight beading',
        combo: 'Quickest wash, every panel',
      },
      {
        axis: 'Starting Price',
        ppf: 'From $1,250',
        ceramic: 'From $1,250',
        combo: 'From $2,950',
      },
    ],
    zoneHeading: 'PPF Coverage Map',
    zoneSubheading:
      'Pick a tier or tap the car diagram to inspect panels and bay stay.',
    tiers: [
      {
        id: 'partial-front',
        label: 'Partial Front',
        startingPrice: 'From $1,250',
        bayStay: '2 Days',
        summary: 'Entry impact shield guarding the front bumper, leading hood edge, and mirrors.',
        panels: ['Front Bumper', 'Leading 24" of Hood', 'Front Fender Tips', 'Side Mirrors', 'Headlights'],
        activeZones: ['bumper', 'hood-partial', 'fenders-partial', 'mirrors'],
        briefNote: 'Partial Front PPF (From $1,250 · 2 Days)',
      },
      {
        id: 'full-front',
        label: 'Full Front',
        startingPrice: 'From $2,150',
        bayStay: '3 Days',
        summary: 'Zero mid-hood seam. Wraps the entire hood and fenders around panel edges.',
        panels: ['Complete Hood', 'Full Front Fenders', 'Front Bumper', 'Side Mirrors', 'Headlights'],
        activeZones: ['bumper', 'hood-partial', 'hood-full', 'fenders-partial', 'fenders-full', 'mirrors'],
        briefNote: 'Full Front PPF (From $2,150 · 3 Days)',
      },
      {
        id: 'track-pack',
        label: 'Track Pack',
        startingPrice: 'From $2,950',
        bayStay: '3–4 Days',
        summary: 'Built for wide tires and spirited Texas roads, adding rockers, A-pillars, and rear splash zones.',
        panels: ['Full Front Coverage', 'Rocker Panels & Skirts', 'A-Pillars & Leading Roof', 'Rear Wheel Splash Zones'],
        activeZones: ['bumper', 'hood-partial', 'hood-full', 'fenders-partial', 'fenders-full', 'mirrors', 'rockers', 'apillars', 'rear-splash'],
        briefNote: 'Track Pack PPF (From $2,950 · 3–4 Days)',
      },
      {
        id: 'full-body',
        label: 'Full Body / Stealth',
        startingPrice: 'From $6,400',
        bayStay: '5 Days',
        summary: 'Complete bumper-to-bumper 10-mil armor in optical gloss or velvety satin stealth across every painted panel.',
        panels: ['Every Painted Exterior Panel', 'Doors, Roof & Rear Quarters', 'Trunk & Rear Bumper', 'Tucked Edges + Ceramic Ready'],
        activeZones: ['bumper', 'hood-partial', 'hood-full', 'fenders-partial', 'fenders-full', 'mirrors', 'rockers', 'apillars', 'rear-splash', 'doors', 'roof', 'quarters', 'rear-bumper'],
        briefNote: 'Full Body / Stealth PPF (From $6,400 · 5 Days)',
      },
    ],
  },
  archiveSection: {
    eyebrow: 'Recent Commissions',
    heading: 'Documented Panel by Panel',
    subheading:
      'Completed at 4812 Burnet Rd with logged paint depth and turnaround.',
    cases: [
      {
        id: 'porsche-gt3rs',
        plateNumber: 'Plate 01',
        vehicle: 'Porsche 911 GT3 RS (991)',
        finishColor: 'Jet Black → Satin Stealth PPF',
        scope: 'Full Satin Stealth PPF + 2-Stage Prep + 7-Yr Ceramic',
        depthReading: '142 → 138 µm',
        bayDays: '5 Days',
        narrative:
          'Two measured passes cleared transport haze, keeping 138 µm of OEM paint before wrapping every panel and louver in 10-mil satin film.',
        src: '/images/case-porsche-gt3rs.webp',
        alt: 'Jet Black Porsche 911 GT3 RS finished in full-body Satin Stealth PPF with yellow ceramic brake calipers inside the Austin limestone daylight bay',
      },
      {
        id: 'rivian-r1t',
        plateNumber: 'Plate 02',
        vehicle: '2024 Rivian R1T',
        finishColor: 'Forest Green Metallic',
        scope: 'Track Pack PPF + 7-Yr Ceramic + Trim Seal',
        depthReading: '128 µm Verified',
        bayDays: '4 Days',
        narrative:
          'Built for Hill Country gravel. We wrapped the front clip, rockers, and lower arches in 10-mil urethane, then sealed paint and trim.',
        src: '/images/case-rivian.webp',
        alt: 'Forest Green Metallic 2024 Rivian R1T finished with Track Pack PPF and ceramic coating inside the Austin limestone studio bay',
      },
      {
        id: 'aston-vantage',
        plateNumber: 'Plate 03',
        vehicle: '2023 Aston Martin Vantage',
        finishColor: 'Cobalt Blue Metallic',
        scope: '2-Stage Jeweling + Full-Front PPF + 7-Yr Ceramic',
        depthReading: '154 → 149 µm',
        bayDays: '4 Days',
        narrative:
          'Two-stage jeweling cleared rotary haze from the aluminum bonnet without thinning crease lines, followed by full-front film and ceramic.',
        src: '/images/case-aston-vantage.webp',
        alt: 'Cobalt Blue Metallic 2023 Aston Martin Vantage V8 coupe inside the Austin limestone studio bay after two-stage paint correction and ceramic coating',
      },
    ],
    detailStripHeading: 'Studio Craft Contact Sheet',
    detailShots: [
      {
        figure: 'Fig. 01',
        title: 'Hydrophobic Contact Angle',
        caption: 'Uniform beading across coated seams.',
        src: '/images/strip-beading.webp',
        alt: 'Macro daylight photo of tight uniform water beads resting across a ceramic-coated silver-grey car hood and fender seam',
      },
      {
        figure: 'Fig. 02',
        title: 'Wrapped Hood & Headlamp Seam',
        caption: 'Tucked 10-mil film around fender edges.',
        src: '/images/strip-ppf-edge.webp',
        alt: 'Close-up of a metallic silver-blue Porsche 911 hood, fender-to-bumper seam, and headlamp bezel showing crisp gloss and tight edge finish',
      },
      {
        figure: 'Fig. 03',
        title: 'Satin Stealth & PCCB Seal',
        caption: 'Satin arches and coated center-locks.',
        src: '/images/strip-wheel-gold.webp',
        alt: 'Close-up of a satin green Porsche GT3 RS fender arch and satin-gold center-lock forged wheel with drilled brake rotor',
      },
      {
        figure: 'Fig. 04',
        title: 'Aluminum Clamshell & Gloss',
        caption: 'Jeweled metallic contours in daylight.',
        src: '/images/strip-gallery-fender.webp',
        alt: 'Close-up of a Cobalt Blue Metallic Aston Martin Vantage front fender, sculpted aluminum bonnet, and headlamp photographed inside the Austin limestone studio bay',
      },
    ],
  },
  cinemaProof: {
    eyebrow: 'Optical Leveling Study',
    heading: 'Corrected Clearcoat at 95+ CRI',
    subheading:
      'Drag the divider or use arrow keys to compare oxidized Riviera Blue paint before and after two-stage leveling, without fillers.',
    beforeImage: '/images/cinema-swirl-before.webp',
    afterImage: '/images/cinema-swirl-after.webp',
    beforeAlt:
      'Close-up of a Riviera Blue Porsche front fender showing chalky oxidation haze and fine wash micro-marring prior to correction',
    afterAlt:
      'Matching close-up of the same Riviera Blue Porsche front fender after two-stage machine correction showing vivid gloss and sharp overhead reflections',
    beforeLabel: 'Before · Uncorrected',
    afterLabel: 'After · 2-Stage + SiO2',
    metrics: [
      { label: 'Measured Depth', value: '136 → 131 µm' },
      { label: 'Fillers & Glazes', value: 'Zero' },
      { label: 'Final Sign-Off', value: '95+ CRI Sun-Match' },
    ],
  },
  ethosSection: {
    eyebrow: 'Studio Philosophy',
    manifestoQuote:
      'Factory paint arrives with transport haze. Sealing it before measuring and leveling is a shortcut we refuse to take.',
    manifestoSub:
      'We limit weekly Austin bay slots so every seam and thickness reading gets unhurried care.',
    quotesHeading: 'Client Notes from Austin & Westlake',
    quotes: [
      {
        author: 'Graham H.',
        neighborhood: 'Westlake, TX',
        vehicle: '2024 Porsche 911 Carrera T',
        scope: 'Full-Front PPF + 7-Yr Ceramic',
        text: 'They shared micron readings before polishing and hid every front seam. Even at noon, no film edge shows.',
      },
      {
        author: 'Nadia P.',
        neighborhood: 'Austin, TX',
        vehicle: '2024 Rivian R1S',
        scope: 'Full Satin Stealth PPF',
        text: 'Satin stealth transformed the Forest Green finish. Alignment around badges and cameras is spotless, and grime rinses right off.',
      },
      {
        author: 'Kenji S.',
        neighborhood: 'Lakeway, TX',
        vehicle: '2023 Aston Martin Vantage',
        scope: '2-Stage Jeweling + Ceramic',
        text: 'Previous washes hazed the aluminum clamshell. Two careful stages restored deep clarity without thinning clearcoat, with a transparent handoff.',
      },
    ],
  },
  faqSection: {
    eyebrow: 'Concierge Reference',
    heading: 'Film, Clearcoat & Austin Drop\u2011Off',
    subheading:
      'Direct answers on wrapped seams, paint safety, and scheduling.',
    categories: [
      {
        id: 'ppf-film',
        label: 'PPF & Film',
        items: [
          {
            question: 'Do you wrap PPF around panel edges?',
            answer:
              'We extend digital patterns to tuck film around hoods, fenders, and doors wherever geometry allows. High-stress seams are post-heated and rest overnight before delivery.',
          },
          {
            question: 'Will clear or satin PPF yellow in Texas sun?',
            answer:
              'Modern 10-mil aliphatic urethane uses UV-stabilized topcoats that resist yellowing and convert gloss paint to satin stealth, backed by a 10-year VIN-logged warranty.',
          },
        ],
      },
      {
        id: 'ceramic-correction',
        label: 'Ceramic & Polish',
        items: [
          {
            question: 'Why polish a new car before ceramic coating?',
            answer:
              'Transport glue, rail dust, and dealer washes leave micro-haze on new clearcoat. A single measured polish clears that veil before ceramic seals it.',
          },
          {
            question: 'How do you keep factory clearcoat safe?',
            answer:
              'We take ultrasonic depth readings before polishing and after test spots. If a deep scratch sits near basecoat, we refine it safely instead of cutting too far.',
          },
        ],
      },
      {
        id: 'austin-dropoff',
        label: 'Austin Studio',
        items: [
          {
            question: 'Can my car ship straight from the dealer?',
            answer:
              'Yes. Many Austin and Westlake owners send enclosed transport straight to Burnet Rd so film and coating go on before highway miles.',
          },
          {
            question: 'What is the turnaround and curing schedule?',
            answer:
              'Ceramic takes 2–3 days; PPF runs 3–5 days. Keep paint dry for 48 hours and avoid soap for 7 days; every PPF build includes a 2-week edge check.',
          },
        ],
      },
    ],
  },
  briefForm: {
    eyebrow: 'Studio Consultation Brief',
    heading: 'Share Your Vehicle',
    subheading:
      'Share your car and goals. Our Austin desk replies within one business day with scope and bay dates.',
    ownershipOptions: ['Taking Delivery Soon', 'Current Daily / Weekend', 'Collector / Concours'],
    serviceOptions: [
      'PPF (Front / Track / Full)',
      '9H Ceramic Coating',
      'Multi-Stage Paint Correction',
      'Preservation Wash & Care',
      'Tailored Concours Prep',
    ],
    channelOptions: ['Text', 'Call', 'Email'],
    defaultOwnership: 'Taking Delivery Soon',
    defaultServices: ['PPF (Front / Track / Full)', '9H Ceramic Coating'],
    defaultChannel: 'Text',
    namePlaceholder: 'Lauren Caldwell',
    vehiclePlaceholder: 'e.g., 2025 Porsche 911 GT3 or Rivian R1S',
    notesPlaceholder:
      'Mention paint color, desired PPF coverage (Full Front / Track / Stealth), delivery date, or swirl concerns...',
    submitLabel: 'Submit Consultation Brief',
    submittingLabel: 'Submitting brief…',
    successTitle: 'Consultation Brief Logged',
    successBody:
      'Your vehicle brief has been received by our Austin studio desk. Expect a direct reply via your chosen channel with scope options and Burnet Rd openings, or call (512) 555-0194.',
  },
  seo: {
    title: 'Apex Ceramic Studio | Paint Protection Film, Ceramic Coating & Correction | Austin, TX',
    description:
      '10-mil tucked-edge Paint Protection Film (PPF), Carfax-registered ceramic coatings, and measured multi-stage paint correction at 4812 Burnet Rd, Austin, TX. 4.9★ (148 reviews).',
    siteUrl: 'https://demo.v3.cardetailing.hwaqar.me',
    ogImage: '/images/apex-hero-touring.webp',
  },
};

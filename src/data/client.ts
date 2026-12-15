export interface NavItem {
  label: string;
  href: string;
}

export interface IntentPillar {
  id: 'enhance' | 'protect' | 'maintain' | 'bespoke';
  numeral: 'I' | 'II' | 'III' | 'IV';
  name: string;
  subtitle: string;
  whoFor: string;
  startingRange: string;
  bayStay: string;
  description: string;
  briefService: string;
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
  web3formsKey: string;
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
  hoursDisplay: 'Mon–Fri: 8:00 AM – 6:00 PM · Sat: 9:00 AM – 3:00 PM · Sun: Closed',
  hoursCompact: 'Mon–Fri 8–6 · Sat 9–3',
  openingHoursSchema: ['Mo-Fr 08:00-18:00', 'Sa 09:00-15:00'],
  phoneDisplay: '(512) 555-0194',
  phoneE164: '+1-512-555-0194',
  phoneHref: 'tel:+15125550194',
  email: 'concierge@apexceramicstudio.com',
  emailHref: 'mailto:concierge@apexceramicstudio.com',
  googleRating: '4.9',
  reviewCount: 148,
  demoMode: true,
  web3formsKey: 'DEMO_MODE',
  navLinks: [
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'PPF vs. Ceramic', href: '#protection-matrix' },
    { label: 'Selected Work', href: '#selected-work' },
    { label: 'FAQ', href: '#faq' },
  ],
  headerCtaLabel: 'Begin Your Project',
  hero: {
    locationLine: 'Burnet Rd Atelier · Austin, Texas',
    headlineLead: 'Preservation,',
    headlineItalic: 'measured in microns.',
    subheadline:
      'Multi-stage paint correction, tucked-edge 10-mil Paint Protection Film, and Carfax-registered ceramic coatings executed inside our climate-controlled Austin studio.',
    primaryCtaLabel: 'Begin Your Project',
    secondaryCtaLabel: 'Compare PPF vs. Ceramic',
    imageSrc: '/images/apex-hero-touring.webp',
    imageAlt:
      'Chalk silver Porsche 911 GT3 Touring photographed in natural architectural daylight inside Apex Ceramic Studio in Austin, Texas',
    imageCaption: 'Plate 00 · Porsche 911 GT3 Touring · Chalk · Full-Front 10-mil PPF & 9H Ceramic',
    credentials: [
      'Carfax-Registered Warranties',
      'Climate-Controlled Burnet Rd Bay',
    ],
    marques: ['Porsche', 'Rivian', 'Ferrari', 'Aston Martin', 'BMW M', 'Mercedes-AMG'],
  },
  pillarsSection: {
    eyebrow: 'Four Disciplines of Preservation',
    heading: 'Structured Around How You Drive and Keep the Car',
    subheading:
      'Every commission begins under calibrated sun-match lighting and ultrasonic depth readings—never a pre-packed wash menu.',
  },
  pillars: [
    {
      id: 'enhance',
      numeral: 'I',
      name: 'Enhance',
      subtitle: 'Multi-Stage Paint Correction',
      whoFor: 'Vehicles showing dealer prep haze, rotary holograms, or years of wash swirling.',
      startingRange: '$599+',
      bayStay: '1–3 Days',
      description:
        'Controlled machine leveling that restores sharp metallic depth while keeping generous factory UV clearcoat on every panel.',
      briefService: 'Multi-Stage Paint Correction',
    },
    {
      id: 'protect',
      numeral: 'II',
      name: 'Protect',
      subtitle: '10-mil PPF & 9H Ceramic',
      whoFor: 'New-delivery sports cars, Rivians, and daily drivers facing highway gravel and Central Texas UV.',
      startingRange: '$1,250+',
      bayStay: '2–5 Days',
      description:
        'Pattern-extended, tucked-edge self-healing urethane film paired with indoor-cured SiO2 ceramic across paint, glass, and wheels.',
      briefService: 'PPF — Front / Track / Full',
    },
    {
      id: 'maintain',
      numeral: 'III',
      name: 'Maintain',
      subtitle: 'Preservation Wash & Topper',
      whoFor: 'Existing ceramic and PPF clients keeping hydrophobic performance sharp season after season.',
      startingRange: '$240+',
      bayStay: '3–4 Hours',
      description:
        'Deionized rinse, pH-neutral two-bucket hand decon, seam inspection, and annual SiO2 rejuvenation without abrasive pads.',
      briefService: 'Maintenance / Preservation Wash',
    },
    {
      id: 'bespoke',
      numeral: 'IV',
      name: 'Bespoke',
      subtitle: 'Concours & Collector Prep',
      whoFor: 'Auction consignments, air-cooled restorations, and full-body satin stealth transformations.',
      startingRange: 'By Spec',
      bayStay: '4–7 Days',
      description:
        'Wheel-off suspension detailing, dry-ice undercarriage consultation, custom bulk film wrapping, and documented paint-depth dossiers.',
      briefService: 'Bespoke Concours Prep',
    },
  ],
  matrixSection: {
    eyebrow: 'Technical Protection Architecture',
    heading: 'PPF vs. Ceramic Coating — And Why Most Collectors Pair Both',
    subheading:
      'Film absorbs physical impact; ceramic chemically shields surfaces and simplifies washing. Compare exact specs before selecting coverage.',
    rows: [
      {
        axis: 'Layer Thickness',
        ppf: '8–10 mil (~200–250 µm) aliphatic TPU',
        ceramic: '1–3 µm cross-linked SiO2 glass matrix',
        combo: '10-mil impact front + 2 µm ceramic nose-to-tail',
      },
      {
        axis: 'Rock-Chip & Gravel Defense',
        ppf: 'High — stops highway stone strikes & road rash',
        ceramic: 'None against physical gravel impacts',
        combo: 'Full front & rocker impact armor + easy cleanup',
      },
      {
        axis: 'Self-Healing Swirl Recovery',
        ppf: 'Yes — heat-activated elastomeric topcoat',
        ceramic: 'Resists micro-marring; does not heat-heal',
        combo: 'Heat-healing film zones + slick coated panels',
      },
      {
        axis: 'UV, Bug Acid & Chemical Bond',
        ppf: 'Strong UV barrier; benefits from ceramic topper',
        ceramic: 'Exceptional chemical resistance & UV deflection',
        combo: 'Complete chemical & thermal protection in Texas sun',
      },
      {
        axis: 'Documented Warranty',
        ppf: '10-Year manufacturer + Carfax entry',
        ceramic: '5–9 Year studio warranty + Carfax entry',
        combo: 'Unified 10-Yr PPF + 7-Yr Ceramic documentation',
      },
      {
        axis: 'Washing & Maintenance',
        ppf: 'Standard hand wash; slight seam care',
        ceramic: 'Rapid rinsing & tight water beading',
        combo: 'Fastest wash cycle across wrapped & bare panels',
      },
    ],
    zoneHeading: 'Interactive PPF Coverage Map',
    zoneSubheading:
      'Select a coverage package to inspect exact panels wrapped in tucked-edge 10-mil film and estimated Austin bay stay.',
    tiers: [
      {
        id: 'partial-front',
        label: 'Partial Front',
        startingPrice: 'From $1,250',
        bayStay: '2 Days',
        summary: 'Entry impact shield guarding the leading bumper, lower hood edge, and mirror caps.',
        panels: ['Front Bumper', 'Leading 24" of Hood', 'Front Fender Tips', 'Side Mirrors', 'Headlights'],
        activeZones: ['bumper', 'hood-partial', 'fenders-partial', 'mirrors'],
        briefNote: 'Partial Front PPF (From $1,250 · 2 Days)',
      },
      {
        id: 'full-front',
        label: 'Full Front',
        startingPrice: 'From $2,150',
        bayStay: '3 Days',
        summary: 'Zero visible mid-hood seam. Wraps the entire hood and front fenders cleanly around panel edges.',
        panels: ['Complete Hood (Wrapped Edges)', 'Full Front Fenders', 'Front Bumper', 'Side Mirrors', 'Headlights & Fog Lamps'],
        activeZones: ['bumper', 'hood-partial', 'hood-full', 'fenders-partial', 'fenders-full', 'mirrors'],
        briefNote: 'Full Front PPF (From $2,150 · 3 Days)',
      },
      {
        id: 'track-pack',
        label: 'Track Pack',
        startingPrice: 'From $2,950',
        bayStay: '3–4 Days',
        summary: 'Built for wider rear tires and spirited Texas driving—adds rocker panels, A-pillars, and rear splash zones.',
        panels: ['Full Front Coverage', 'Full Rocker Panels & Side Skirts', 'A-Pillars & Leading Roof Strip', 'Rear Wheel Arch Splash Zones'],
        activeZones: ['bumper', 'hood-partial', 'hood-full', 'fenders-partial', 'fenders-full', 'mirrors', 'rockers', 'apillars', 'rear-splash'],
        briefNote: 'Track Pack PPF (From $2,950 · 3–4 Days)',
      },
      {
        id: 'full-body',
        label: 'Full Body / Stealth',
        startingPrice: 'From $6,400',
        bayStay: '5 Days',
        summary: 'Total bumper-to-bumper 10-mil armor in optical gloss or velvety satin stealth across every painted surface.',
        panels: ['Every Exterior Painted Panel', 'Doors, Roof & Rear Quarters', 'Trunk / Tailgate & Rear Bumper', 'Full Tucked Edges + Ceramic Topcoat Ready'],
        activeZones: ['bumper', 'hood-partial', 'hood-full', 'fenders-partial', 'fenders-full', 'mirrors', 'rockers', 'apillars', 'rear-splash', 'doors', 'roof', 'quarters', 'rear-bumper'],
        briefNote: 'Full Body / Stealth PPF (From $6,400 · 5 Days)',
      },
    ],
  },
  archiveSection: {
    eyebrow: 'Selected Austin Commissions',
    heading: 'Documented Panel by Panel',
    subheading:
      'Representative protection and correction commissions completed at 4812 Burnet Rd, paired with actual paint-depth and turnaround specs.',
    cases: [
      {
        id: 'porsche-gt3rs',
        plateNumber: 'Plate 01',
        vehicle: 'Porsche 911 GT3 RS (991)',
        finishColor: 'Jet Black → Satin Stealth PPF',
        scope: 'Full-Body 10-mil Satin Stealth PPF + 2-Stage Prep + 7-Yr Ceramic',
        depthReading: '142 → 138 µm',
        bayDays: '5 Days',
        narrative:
          'Converting factory Jet Black into uniform satin stealth begins beneath the film. Two measured leveling passes cleared transport wash haze—leaving 138 µm of total OEM paint build intact—before wrapping every panel, louvers, and hood return in 10-mil self-healing satin urethane.',
        src: '/images/case-porsche-gt3rs.webp',
        alt: 'Jet Black Porsche 911 GT3 RS finished in full-body Satin Stealth PPF with yellow ceramic brake calipers photographed in golden evening light',
      },
      {
        id: 'rivian-r1t',
        plateNumber: 'Plate 02',
        vehicle: '2024 Rivian R1T Quad-Motor',
        finishColor: 'Forest Green Metallic',
        scope: 'Track Pack 10-mil PPF + 7-Yr Ceramic + Trim Seal',
        depthReading: '128 µm Verified',
        bayDays: '4 Days',
        narrative:
          'Built for Central Texas gravel roads and weekend drives alike. We wrapped the full front clip, extended rocker panels, and lower wheel arches in self-healing 10-mil urethane, then sealed the Forest Green clearcoat and matte cladding in hydrophobic SiO2.',
        src: '/images/case-rivian.webp',
        alt: 'Forest Green 2024 Rivian R1T Quad-Motor with yellow brake calipers gleaming in warm golden daylight after Track Pack PPF and ceramic coating',
      },
      {
        id: 'aston-vantage',
        plateNumber: 'Plate 03',
        vehicle: '2023 Aston Martin Vantage V8',
        finishColor: 'Cobalt Blue Metallic',
        scope: '2-Stage Jeweling Correction + Full-Front PPF + 7-Yr Ceramic',
        depthReading: '154 → 149 µm',
        bayDays: '4 Days',
        narrative:
          'Aston Martin’s sculpted aluminum clamshell magnifies even minor rotary buffer trails under direct Texas sun. Fine two-stage jeweling cleared wash haze across the bonnet and front quarters without thinning body-line edges, followed by full-front film and a 9H SiO2 seal.',
        src: '/images/case-aston-vantage.webp',
        alt: 'Cobalt Blue Metallic 2023 Aston Martin Vantage V8 coupe in clean twilight coastal light after two-stage paint correction and ceramic coating',
      },
    ],
    detailStripHeading: 'Studio Craft Contact Sheet',
    detailShots: [
      {
        figure: 'Fig. 01',
        title: 'Hydrophobic Contact Angle',
        caption: 'Tight uniform water beading across hood & fender seams post-cure.',
        src: '/images/strip-beading.webp',
        alt: 'Macro daylight photo of tight uniform water beads resting across a ceramic-coated silver-grey car hood and fender seam',
      },
      {
        figure: 'Fig. 02',
        title: 'Wrapped Hood & Headlamp Seam',
        caption: 'Extended 10-mil PPF folded around fender returns and headlamp bezels.',
        src: '/images/strip-ppf-edge.webp',
        alt: 'Close-up of a metallic silver-blue Porsche 911 hood, fender-to-bumper seam, and headlamp bezel showing crisp gloss and tight edge finish',
      },
      {
        figure: 'Fig. 03',
        title: 'Satin Stealth & PCCB Seal',
        caption: 'Satin-wrapped wheel arches paired with ceramic-coated center-lock wheels.',
        src: '/images/strip-wheel-gold.webp',
        alt: 'Close-up of a satin green Porsche GT3 RS fender arch and satin-gold center-lock forged wheel with drilled brake rotor',
      },
      {
        figure: 'Fig. 04',
        title: 'Vintage Fender & Acrylic Lens',
        caption: 'Controlled single-stage aluminum refinement and covered headlamp clarity.',
        src: '/images/strip-gallery-fender.webp',
        alt: 'Overhead editorial macro of a classic silver sports car fender and clear covered headlamp resting over warm limestone gallery tiles',
      },
    ],
  },
  cinemaProof: {
    eyebrow: 'Optical Leveling Study',
    heading: 'Corrected Clearcoat Under 95+ CRI Inspection',
    subheading:
      'Drag the hairline divider—or use arrow keys—to compare oxidized, micro-marred Riviera Blue paint before and after two-stage machine refinement without glazes or fillers.',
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
      'Factory paint leaves the line with transport haze. Locking it under ceramic without measuring and leveling first is a mistake we refuse to make.',
    manifestoSub:
      'At 4812 Burnet Rd, we take in fewer vehicles per week so every hood, fender return, and ultrasonic reading gets calm, unhurried attention.',
    quotesHeading: 'Client Notes from Austin & Westlake',
    quotes: [
      {
        author: 'Graham H.',
        neighborhood: 'Westlake, TX',
        vehicle: '2024 Porsche 911 Carrera T',
        scope: 'Full-Front PPF + 7-Yr Ceramic',
        text: 'They sent panel thickness readings before touching a polisher and wrapped every front-end seam completely out of sight. Even in direct noon glare, you cannot find an exposed film edge anywhere on the hood.',
      },
      {
        author: 'Nadia P.',
        neighborhood: 'Austin, TX',
        vehicle: '2024 Rivian R1S',
        scope: 'Full Satin Stealth PPF',
        text: 'Turning Forest Green into satin stealth completely changed the character of the R1S. Trim alignment around the badges and cameras is spotless, and weekend road grime rinses clean in minutes.',
      },
      {
        author: 'Kenji S.',
        neighborhood: 'Lakeway, TX',
        vehicle: '2023 Aston Martin Vantage',
        scope: '2-Stage Jeweling + Ceramic',
        text: 'British Racing Green shows every wash mark—previous detailing had hazed the entire clamshell. Two careful stages restored sharp reflection depth without thinning the clearcoat, and the pickup walkaround was completely transparent.',
      },
    ],
  },
  faqSection: {
    eyebrow: 'Concierge Reference',
    heading: 'Film Longevity, Clearcoat Safety & Burnet Rd Drop-Off',
    subheading:
      'Select a topic below for straightforward specifications on film longevity, curing schedules, and Austin studio drop-off.',
    categories: [
      {
        id: 'ppf-film',
        label: 'PPF & Film',
        items: [
          {
            question: 'Are your PPF edges visible, or do you wrap around panels?',
            answer:
              'We extend digital templates wherever panel geometry permits so film wraps cleanly around hoods, fenders, and doors. High-stress seams are post-heated and allowed to settle overnight inside our bay before delivery.',
          },
          {
            question: 'Will clear PPF yellow under Central Texas UV exposure?',
            answer:
              'Modern 10-mil aliphatic TPU films feature UV-stabilized topcoats engineered specifically to resist yellowing and cracking, backed by a 10-year manufacturer warranty logged to your VIN.',
          },
          {
            question: 'Can Satin Stealth PPF be installed over gloss factory paint?',
            answer:
              'Yes. Full-body Stealth PPF converts any factory gloss color into a uniform satin sheen while providing the exact same 10-mil self-healing rock-chip protection as gloss film.',
          },
        ],
      },
      {
        id: 'ceramic-coating',
        label: 'Ceramic Coating',
        items: [
          {
            question: 'How long do your 9H SiO2 coatings actually last in Austin?',
            answer:
              'Our studio-grade multi-layer coatings are warrantied for 5 to 9 years and registered with Carfax. Longevity depends on gentle hand maintenance—skipping automatic spinning-brush tunnels preserves hydrophobic tension for years.',
          },
          {
            question: 'Should ceramic coating go on top of new Paint Protection Film?',
            answer:
              'Yes. Applying a PPF-formulated SiO2 coating over film dramatically cuts bug staining, tree-sap etching, and water spotting while keeping both wrapped and painted panels matching in gloss and slickness.',
          },
          {
            question: 'Do you coat wheels, brake calipers, and interior leather too?',
            answer:
              'We offer high-temperature ceramic for wheel faces, full wheel-off barrel and caliper packages, hydrophobic windshield glass coatings, and dye-transfer-resistant matte leather sealants.',
          },
        ],
      },
      {
        id: 'paint-correction',
        label: 'Paint Correction',
        items: [
          {
            question: 'Why does a brand-new car still need polishing before coating?',
            answer:
              'Transport wrap adhesive, rail dust, and dealership prep washes almost always leave micro-haze on new clearcoat. A dedicated single-stage refinement clears that veil before ceramic locks the surface in place.',
          },
          {
            question: 'How do you make sure paint correction doesn’t remove too much clearcoat?',
            answer:
              'We measure every panel with calibrated ultrasonic thickness gauges before polishing and again after test spots. If a deep scratch sits too close to the basecoat, we advise improving it safely rather than risking clearcoat failure.',
          },
          {
            question: 'What is the difference between 1-stage and 2-stage paint correction?',
            answer:
              'A 1-stage gloss refinement clears light wash haze (~60–70% defect reduction) in a single polished pass. Two-stage correction pairs a dedicated cutting pass with a fine jeweling pass to eliminate 85–95% of deeper swirls and oxidation.',
          },
        ],
      },
      {
        id: 'austin-dropoff',
        label: 'Austin Drop-Off & Care',
        items: [
          {
            question: 'Where is your Austin studio and how long will you keep my vehicle?',
            answer:
              'Our climate-controlled studio is located at 4812 Burnet Rd, Suite 104, Austin, TX 78756 (Mon–Fri 8 AM–6 PM, Sat 9 AM–3 PM). Ceramic projects typically require 2–3 days; full-front or full-body PPF projects run 3–5 days.',
          },
          {
            question: 'Can my new vehicle be transported directly from the dealership?',
            answer:
              'Yes—many Westlake and Austin clients schedule enclosed carrier delivery straight to Burnet Rd so the car is wrapped and coated before accumulating its first highway miles.',
          },
          {
            question: 'What is the post-pickup curing and washing protocol?',
            answer:
              'Keep the vehicle dry if possible for 48 hours and avoid soap washes for 7 full days while SiO2 cross-links and PPF edges finish settling. We include a printed care card and complimentary 2-week edge check with every PPF build.',
          },
        ],
      },
    ],
  },
  briefForm: {
    eyebrow: 'Studio Consultation Brief',
    heading: 'Tell Us About Your Car',
    subheading:
      'Share your vehicle, delivery timeline, and protection goals. Our Burnet Rd team replies within one business day with itemized scope options and bay availability.',
    ownershipOptions: ['Taking Delivery Soon', 'Current Daily / Weekend', 'Collector / Concours'],
    serviceOptions: [
      'PPF — Front / Track / Full',
      '9H Ceramic Coating',
      'Multi-Stage Paint Correction',
      'Maintenance / Preservation Wash',
      'Bespoke Concours Prep',
    ],
    channelOptions: ['Text', 'Call', 'Email'],
    defaultOwnership: 'Taking Delivery Soon',
    defaultServices: ['PPF — Front / Track / Full', '9H Ceramic Coating'],
    defaultChannel: 'Text',
    namePlaceholder: 'Lauren Caldwell',
    vehiclePlaceholder: 'e.g., 2025 Porsche 911 GT3 / Rivian R1S / Ferrari 296',
    notesPlaceholder:
      'Mention paint color, desired PPF coverage (Full Front / Track / Stealth), delivery date, or specific swirl concerns...',
    submitLabel: 'Submit Consultation Brief',
    submittingLabel: 'Preparing Dossier...',
    successTitle: 'Consultation Dossier Logged',
    successBody:
      'Your vehicle brief has been received by our Austin studio desk. Expect a direct response via your preferred channel with recommended scope, bay days, and Burnet Rd openings—or call us directly at (512) 555-0194.',
  },
  seo: {
    title: 'Apex Ceramic Studio | Paint Protection Film, Ceramic Coating & Correction — Austin, TX',
    description:
      '10-mil tucked-edge Paint Protection Film (PPF), Carfax-registered 9H ceramic coatings, and measured multi-stage paint correction at 4812 Burnet Rd, Austin, TX. 4.9★ (148 reviews).',
    siteUrl: 'https://demo.v2.cardetailing.hwaqar.me',
    ogImage: '/images/apex-hero-touring.webp',
  },
};

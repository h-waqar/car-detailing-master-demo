import { resolveFormsApiEndpoint } from '../lib/forms-api';

export interface NavItem {
  label: string;
  href: string;
}

export interface StandardBadge {
  code: string;
  title: string;
  detail: string;
}

export interface WorkshopService {
  id: string;
  index: string;
  name: string;
  badge?: string;
  bayTime: string;
  quoteCue: string;
  summary: string;
  bullets: string[];
  formValue: string;
}

export interface AddonBayService {
  label: string;
  note: string;
  formValue: string;
}

export interface MicronStage {
  id: 'stage-1' | 'stage-2' | 'gtechniq-csl';
  tabLabel: string;
  headline: string;
  clearStartMicrons: number;
  clearRemovedMicrons: number;
  clearRemainingMicrons: number;
  ceramicAddedMicrons: number;
  defectReduction: string;
  bayStay: string;
  bestFor: string;
  erikNote: string;
  formValue: string;
}

export interface DiagnosticCase {
  id: string;
  code: string;
  label: string;
  depthNote: string;
  fixNote: string;
  recommendedService: string;
  ctaLabel: string;
  telemetry: [
    { label: string; value: string; accent?: 'brass' | 'red' },
    { label: string; value: string; accent?: 'brass' | 'red' },
    { label: string; value: string; accent?: 'brass' | 'red' },
    { label: string; value: string; accent?: 'brass' | 'red' },
  ];
}

export interface WorkshopBuild {
  id: string;
  vehicle: string;
  tag: string;
  src: string;
  alt: string;
  scope: string;
  bayNote: string;
}

export interface VerifiedReview {
  author: string;
  vehicle: string;
  dateLabel: string;
  rating: number;
  text: string;
}

export interface FeaturedPullQuote {
  author: string;
  meta: string;
  text: string;
}

export interface FaqCategory {
  id: string;
  label: string;
  items: {
    code: string;
    question: string;
    answer: string;
  }[];
}

export interface BookingServiceChoice {
  id: string;
  value: string;
  label: string;
  note: string;
  erikTip: string;
}

export interface ClientConfig {
  businessName: string;
  founderName: string;
  city: string;
  state: string;
  address: string;
  streetAddress: string;
  postalCode: string;
  googleMapsUrl: string;
  googleReviewsUrl: string;
  walkInNote: string;
  serviceAreas: string[];
  hoursDisplay: string;
  hoursCompact: string;
  openingHoursSchema: string[];
  phoneDisplay: string;
  phoneE164: string;
  phoneHref: string;
  smsHref: string;
  email: string;
  emailHref: string;
  social: {
    handle: string;
    instagramUrl: string;
    tiktokUrl: string;
  };
  googleRating: string;
  reviewCount: number;
  reviewCountDisplay: string;
  siteSlug: string;
  formsApiUrl: string;
  turnstileSiteKey: string;
  navLinks: NavItem[];
  hero: {
    accreditationStamp: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    heroImageSrc: string;
    heroImageAlt: string;
    heroCaptionTitle: string;
    heroCaptionSub: string;
  };
  standards: StandardBadge[];
  featuredPullQuote: FeaturedPullQuote;
  capabilitiesSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    addonsHeading: string;
  };
  services: WorkshopService[];
  addonServices: AddonBayService[];
  micronGuide: {
    sectionHeading: string;
    sectionSubheading: string;
    eyebrow: string;
    heading: string;
    subheading: string;
    orangePeelNote: string;
    stages: MicronStage[];
  };
  inspectionBench: {
    eyebrow: string;
    heading: string;
    subheading: string;
    swirlImage: string;
    swirlAlt: string;
    swirlCaption: string;
    gaugeImage: string;
    gaugeAlt: string;
    gaugeCaption: string;
    casesHeading: string;
    cases: DiagnosticCase[];
  };
  buildsSection: {
    heading: string;
    subheading: string;
  };
  builds: WorkshopBuild[];
  reviews: VerifiedReview[];
  faqSection: {
    heading: string;
    subheading: string;
    directPrompt: string;
  };
  faqCategories: FaqCategory[];
  booking: {
    eyebrow: string;
    heading: string;
    subheading: string;
    formCardHeading: string;
    serviceSelectorLabel: string;
    serviceChoices: BookingServiceChoice[];
    founderPromiseHeading: string;
    founderPromiseBody: string;
    founderCredentials: string[];
    namePlaceholder: string;
    contactPlaceholder: string;
    vehiclePlaceholder: string;
    notesPlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    responseSla: string;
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
  businessName: 'G-WERKZ DETAIL',
  founderName: 'Erik',
  city: 'Carrollton',
  state: 'TX',
  address: '3221 Skylane Dr, Carrollton, TX 75006',
  streetAddress: '3221 Skylane Dr',
  postalCode: '75006',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=3221+Skylane+Dr,+Carrollton,+TX+75006',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=G-WERKZ+DETAIL+3221+Skylane+Dr+Carrollton+TX+75006',
  walkInNote: 'Walk-ins welcome for a 10-minute light check',
  serviceAreas: [
    'Carrollton',
    'Addison',
    'Plano',
    'Farmers Branch',
    'Lewisville',
    'North Dallas',
  ],
  hoursDisplay: 'Mon–Fri 8 AM–6 PM · Sat 9 AM–3 PM · Sun Closed',
  hoursCompact: 'Mon–Fri 8–6 · Sat 9–3 · Sun Closed',
  openingHoursSchema: ['Mo-Fr 08:00-18:00', 'Sa 09:00-15:00'],
  phoneDisplay: '(469) 237-6096',
  phoneE164: '+1-469-237-6096',
  phoneHref: 'tel:+14692376096',
  smsHref: 'sms:+14692376096',
  email: 'gwerkzdetail@gmail.com',
  emailHref: 'mailto:gwerkzdetail@gmail.com',
  social: {
    handle: '@gwerkzdetail',
    instagramUrl: 'https://www.instagram.com/gwerkzdetail/',
    tiktokUrl: 'https://www.tiktok.com/@gwerkzdetail',
  },
  googleRating: '5.0',
  reviewCount: 55,
  reviewCountDisplay: '55+',
  siteSlug: 'gwerkz',
  formsApiUrl: resolveFormsApiEndpoint(
    'gwerkz',
    import.meta.env.PUBLIC_FORMS_API_URL,
    import.meta.env.PUBLIC_FORMS_API_BASE_URL,
  ),
  turnstileSiteKey: (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '').trim(),
  navLinks: [
    { label: 'Services', href: '#capabilities' },
    { label: 'Micron Guide', href: '#micron-guide' },
    { label: 'Shop Proof', href: '#shop-proof' },
    { label: 'FAQ', href: '#faq' },
  ],
  hero: {
    accreditationStamp: 'Gtechniq Crystal Serum Light',
    headline: 'Clearcoat-Safe Correction & Gtechniq Ceramic in Carrollton',
    subheadline:
      'Erik’s one-man bay at 3221 Skylane Dr — every panel measured and polished by the owner, never passed to a crew.',
    primaryCtaLabel: 'Book Free Paint Walkaround',
    secondaryCtaLabel: 'Call / Text',
    heroImageSrc: '/images/real-porsche-964.webp',
    heroImageAlt:
      'White custom air-cooled Porsche 911 (964) with orange Fuchs wheels inside Erik’s G-WERKZ DETAIL workshop bay in Carrollton, TX',
    heroCaptionTitle: 'Porsche 911 (964) · In My Bay',
    heroCaptionSub: 'Correction & Gtechniq CSL · 3221 Skylane Dr',
  },
  standards: [
    {
      code: '01',
      title: 'Gtechniq Crystal Serum Light',
      detail: 'Indoor-cured multi-year ceramic paint shield.',
    },
    {
      code: '02',
      title: 'Measured Clearcoat Depth',
      detail: 'Ultrasonic checks before polishing begins.',
    },
    {
      code: '03',
      title: 'Classics, Exotics & Dailies',
      detail: '1970 Beetles, 964s, Huracáns & SUVs.',
    },
    {
      code: '04',
      title: 'Window Tint & PPF',
      detail: 'Heat film or rock-chip PPF in one visit.',
    },
  ],
  featuredPullQuote: {
    author: 'Heather L.',
    meta: '5 months ago',
    text: 'Every inch of the vehicle was meticulously cleaned and polished. Amazing paint gloss, spotless interior.',
  },
  capabilitiesSection: {
    eyebrow: 'Carrollton Workshop Scope',
    heading: 'Quoted to Your Paint, Not Fixed Tiers',
    subheading:
      'Stop by 3221 Skylane Dr for a 10-minute light check and written quote.',
    addonsHeading: 'Also In-House by Quote',
  },
  services: [
    {
      id: 'paint-correction',
      index: '01',
      name: 'Multi-Stage Paint Correction',
      bayTime: '1–3 Days in Bay',
      quoteCue: 'Typical range $650–$1,400 · Exact quote after light check',
      summary:
        'Controlled polishing to remove swirls, water spots, and overspray safely.',
      bullets: [
        'Ultrasonic depth check under bay inspection lights',
        'Matched pads and panel wipe for permanent clarity',
      ],
      formValue: 'Multi-Stage Paint Correction',
    },
    {
      id: 'ceramic-coating',
      index: '02',
      name: 'Gtechniq Ceramic Coating',
      badge: 'Most Requested',
      bayTime: '2–3 Days in Bay',
      quoteCue: 'From $900+ · Quoted to panel condition',
      summary:
        'Decon, gloss polish, and indoor-cured Gtechniq Crystal Serum Light.',
      bullets: [
        'Foam wash, iron decon, clay, and gloss polish prep',
        'Multi-year ceramic bond; wheels, trim & glass optional',
      ],
      formValue: 'Gtechniq Ceramic Coating',
    },
    {
      id: 'full-detail',
      index: '03',
      name: 'Full Interior & Exterior Detail',
      bayTime: '1 Day in Bay',
      quoteCue: 'From $275+ · Quoted to vehicle size',
      summary:
        'Inside-and-out reset for weekend builds and daily drivers.',
      bullets: [
        'Safe foam hand wash, iron decon, and ceramic sealant',
        'Steam-cleaned cabin crevices and matte leather care',
      ],
      formValue: 'Full Interior & Exterior Detail',
    },
  ],
  addonServices: [
    {
      label: 'Window Tint',
      note: 'Heat-rejecting film',
      formValue: 'Window Tint or PPF',
    },
    {
      label: 'Paint Protection Film',
      note: 'Self-healing chip armor',
      formValue: 'Window Tint or PPF',
    },
    {
      label: 'Water Spots & Overspray',
      note: 'Targeted defect rescue',
      formValue: 'Multi-Stage Paint Correction',
    },
  ],
  micronGuide: {
    sectionHeading: 'Paint Inspection & Clearcoat Math',
    sectionSubheading:
      'Factory clearcoat is only 35–50 µm thick. Every walkaround pairs bay inspection lights with ultrasonic depth checks so we level defects while keeping UV protection.',
    eyebrow: 'Clearcoat Budget Simulator',
    heading: '1-Stage vs. 2-Stage vs. Gtechniq Ceramic',
    subheading:
      'Compare how much factory clearcoat each stage spends before sealing.',
    orangePeelNote:
      'Wet-sanding factory orange peel spends 10–20 µm of clearcoat; I advise keeping that UV protection.',
    stages: [
      {
        id: 'stage-1',
        tabLabel: '1-Stage Polish',
        headline: 'Single-Stage Gloss Polish',
        clearStartMicrons: 45,
        clearRemovedMicrons: 2,
        clearRemainingMicrons: 43,
        ceramicAddedMicrons: 0,
        defectReduction: '55–70%',
        bayStay: '1 Day',
        bestFor: 'Newer cars, clean dailies, or coating prep.',
        erikNote:
          'One refined pass clears wash haze while keeping 95%+ of factory clearcoat.',
        formValue: 'Multi-Stage Paint Correction',
      },
      {
        id: 'stage-2',
        tabLabel: '2-Stage Correction',
        headline: 'Two-Stage Cut & Jewel',
        clearStartMicrons: 45,
        clearRemovedMicrons: 6,
        clearRemainingMicrons: 39,
        ceramicAddedMicrons: 0,
        defectReduction: '85–95%',
        bayStay: '2 Days',
        bestFor: 'Swirled dark paint, etched water spots, and classics.',
        erikNote:
          'Step 1 levels scratches and etching; Step 2 jewels clarity, leaving ~39 µm clear.',
        formValue: 'Multi-Stage Paint Correction',
      },
      {
        id: 'gtechniq-csl',
        tabLabel: 'Corrected + Gtechniq',
        headline: 'Corrected + Gtechniq CSL',
        clearStartMicrons: 45,
        clearRemovedMicrons: 5,
        clearRemainingMicrons: 40,
        ceramicAddedMicrons: 2,
        defectReduction: '85–95%',
        bayStay: '2–3 Days',
        bestFor: 'Porsches, classics, or dailies kept in Texas sun.',
        erikNote:
          'After bay-light leveling, Gtechniq CSL bonds atop clearcoat against UV and bugs.',
        formValue: 'Gtechniq Ceramic Coating',
      },
    ],
  },
  inspectionBench: {
    eyebrow: 'Diagnostic Reference · Typical Paint Inspection',
    heading: 'How I Inspect Paint Before Polishing',
    subheading:
      'Ultrasonic gauges measure total paint (primer + basecoat + clearcoat) so we know safe polishing margin on every panel.',
    swirlImage: '/images/inspect-swirl-before.webp',
    swirlAlt:
      'Red Porsche 911 hood under workshop inspection lights illustrating typical circular wash swirls and etched hard-water spots',
    swirlCaption: 'SWIRL & WATER-SPOT REFERENCE',
    gaugeImage: '/images/craft-depth-gauge.webp',
    gaugeAlt:
      'Digital ultrasonic paint depth gauge illustrating an example 118 micron total panel reading (~45 microns clearcoat plus basecoat and primer) on a white Porsche 911 fender',
    gaugeCaption: 'EXAMPLE TOTAL PANEL READING: 118 µm (~45 µm clearcoat + basecoat + primer)',
    casesHeading: 'Common Defects I Measure',
    cases: [
      {
        id: 'swirls',
        code: '01',
        label: 'Circular Wash Swirls',
        depthNote: '1–2 µm',
        fixNote:
          'Leveled in one refined pass while keeping over 95% of factory clearcoat.',
        recommendedService: 'Multi-Stage Paint Correction',
        ctaLabel: 'Quote swirl removal',
        telemetry: [
          { label: 'Depth', value: '1–2 µm', accent: 'brass' },
          { label: 'Cut', value: '1-Stage Polish' },
          { label: 'Retained', value: '~43 µm (95%+)', accent: 'brass' },
          { label: 'Seal', value: 'Gtechniq CSL', accent: 'red' },
        ],
      },
      {
        id: 'water-spots',
        code: '02',
        label: 'Etched Water Spots & Haze',
        depthNote: '4–6 µm',
        fixNote:
          'Mineral decon plus two-stage compounding to erase baked-in sprinkler rings.',
        recommendedService: 'Multi-Stage Paint Correction',
        ctaLabel: 'Quote water-spot rescue',
        telemetry: [
          { label: 'Depth', value: '4–6 µm', accent: 'brass' },
          { label: 'Cut', value: '2-Stage Cut' },
          { label: 'Retained', value: '~39–41 µm (87%+)', accent: 'brass' },
          { label: 'Seal', value: 'Gtechniq CSL', accent: 'red' },
        ],
      },
    ],
  },
  buildsSection: {
    heading: 'Real Carrollton Builds & Google Reviews',
    subheading: 'Finished client deliveries, classic single-stage references, and verified local Google reviews.',
  },
  builds: [
    {
      id: 'huracan-evo',
      vehicle: 'Lamborghini Huracán EVO Spyder',
      tag: 'Carrollton Client Delivery',
      src: '/images/real-huracan-evo.webp',
      alt: 'Racing red Lamborghini Huracán EVO Spyder in Carrollton, TX after hand decontamination and single-stage polish by G-WERKZ DETAIL',
      scope: 'Full Detail & Single-Stage Polish',
      bayNote: 'Carrollton Client Delivery — Hand decon & single-stage polish before driveway delivery.',
    },
    {
      id: 'classic-beetle',
      vehicle: '1970 VW Beetle',
      tag: 'Classic Single-Stage Reference',
      src: '/images/craft-classic-beetle.webp',
      alt: 'Cream 1970 Volkswagen Beetle inside a workshop bay illustrating single-stage classic paint correction and water-spot polish reference',
      scope: 'Multi-Stage Water-Spot & Single-Stage Polish Reference',
      bayNote: '1970 VW Beetle — Multi-Stage Water-Spot & Single-Stage Polish Reference for classic paint builds like Gerardo S.’s Beetle.',
    },
  ],
  reviews: [
    {
      author: 'Gerardo S.',
      vehicle: '1970 VW Beetle · Correction & Ceramic',
      dateLabel: '1 year ago',
      rating: 5,
      text: 'Erik knocked it out of the park! I reached out about water spots on my 1970 Beetle on a time crunch and he got it right in. After an honest assessment he told me what my car could benefit from, zero pressure. Went with paint correction and ceramic coat and I’m truly happy with the results.',
    },
    {
      author: 'Heather L.',
      vehicle: 'Full Detail & Polish · Carrollton, TX',
      dateLabel: '5 months ago',
      rating: 5,
      text: 'The attention to detail was incredible. Every inch of the vehicle was meticulously cleaned and polished. Amazing paint gloss, spotless interior, and you can tell real care went into the work. Thank you for making my car look better than the day I bought it!',
    },
    {
      author: 'Juan F.',
      vehicle: 'Repeat Client · Details & Corrections',
      dateLabel: '1 year ago',
      rating: 5,
      text: 'G-WERKZ is the place to go for high-quality details and paint corrections. Erik has been working on my cars for years, from maintenance washes to buffing out unwanted pinstripes. Always reliable, fair pricing, and top-tier quality. 10/10 recommend.',
    },
  ],
  faqSection: {
    heading: 'Common Questions From My Bay',
    subheading: 'What local drivers ask before dropping off keys.',
    directPrompt: 'Quick paint question?',
  },
  faqCategories: [
    {
      id: 'paint-prep',
      label: 'Paint & Clearcoat',
      items: [
        {
          code: 'Q01',
          question: 'Why inspect and polish paint before Gtechniq ceramic?',
          answer:
            'Gtechniq Crystal Serum Light locks in whatever sits underneath. I measure your clearcoat on Skylane Dr first and polish out swirls before sealing.',
        },
        {
          code: 'Q02',
          question: 'Can you fix water spots, overspray, or pinstripes on classics?',
          answer:
            'Yes. Classic single-stage paint, vintage Porsches, and modern clearcoats are my daily work. Panel depth checks show safe margin before I level defects.',
        },
      ],
    },
    {
      id: 'ceramic-texas',
      label: 'Gtechniq & Texas Heat',
      items: [
        {
          code: 'Q03',
          question: 'How does Gtechniq CSL handle highway miles and Texas sun?',
          answer:
            'Texas sun bakes lovebugs and sprinkler minerals into bare paint. Indoor-cured Gtechniq CSL shields paint, trim, and wheels and rinses clean with safe hand washes.',
        },
        {
          code: 'Q04',
          question: 'How should I wash my car after ceramic pickup?',
          answer:
            'Skip brush car washes and hold off on soap for 7 days while it cures. After that, stick to safe hand washes with pH-neutral soap.',
        },
      ],
    },
    {
      id: 'shop-pricing',
      label: 'Drop-Off & Quotes',
      items: [
        {
          code: 'Q05',
          question: 'Why quote after a walkaround instead of flat packages?',
          answer:
            'A classic with baked water spots and a clean daily need different bay hours. Typical investments start from $275+ for full details, $650–$1,400 for paint correction, and $900+ for Gtechniq ceramic — a 10-minute light check lets me quote only what your paint needs.',
        },
        {
          code: 'Q06',
          question: 'Where is your shop, and can I bundle tint or PPF?',
          answer:
            'I am at 3221 Skylane Dr, Carrollton, TX 75006, near Addison and Plano. Walk-ins are welcome for a light check, and I bundle tint or PPF.',
        },
      ],
    },
  ],
  booking: {
    eyebrow: 'Walkaround & Quote',
    heading: 'Bring Your Car By or Send Details',
    subheading: 'Send your vehicle info and I will text back with open Carrollton bay dates.',
    formCardHeading: 'Request Your Bay Walkaround',
    serviceSelectorLabel: 'What are we looking at?',
    serviceChoices: [
      {
        id: 'not-sure',
        value: 'Not Sure — Check It With Erik',
        label: 'Not Sure — Check It With Erik',
        note: '',
        erikTip: 'I will inspect your paint under bay lights and write clear options.',
      },
      {
        id: 'correction',
        value: 'Multi-Stage Paint Correction',
        label: 'Paint Correction',
        note: '',
        erikTip: 'Clearcoat depth check first, then a matched 1-stage or 2-stage polish.',
      },
      {
        id: 'ceramic',
        value: 'Gtechniq Ceramic Coating',
        label: 'Gtechniq Ceramic Coating',
        note: '',
        erikTip: 'Decon, gloss polish, and indoor-cured Gtechniq Crystal Serum Light.',
      },
      {
        id: 'full-detail',
        value: 'Full Interior & Exterior Detail',
        label: 'Full Interior & Exterior Detail',
        note: '',
        erikTip: 'Safe hand wash, steam-cleaned cabin crevices, leather care, and ceramic sealant.',
      },
      {
        id: 'tint-ppf',
        value: 'Window Tint or PPF',
        label: 'Window Tint or PPF',
        note: '',
        erikTip: 'Quoted to your vehicle and easy to bundle in one Carrollton visit.',
      },
    ],
    founderPromiseHeading: 'Work Directly With Erik',
    founderPromiseBody:
      'One owner-operated bay at 3221 Skylane Dr — drop by for a 10-minute light check, or text sunlight photos straight to Erik.',
    founderCredentials: [
      'Single-bay accountability — Erik personally inspects, polishes, and coats every vehicle',
      'Gtechniq Crystal Serum Light ceramic installer in Carrollton, TX',
      'Ultrasonic depth readings logged before any machine touches your paint',
    ],
    namePlaceholder: 'Your full name',
    contactPlaceholder: '(469) 555-0148 or email',
    vehiclePlaceholder: 'e.g., 1991 Porsche 964 / Daily SUV',
    notesPlaceholder: 'Paint color, swirls or water spots, tint/PPF, or target days...',
    submitLabel: 'Send Request to Erik',
    submittingLabel: 'Sending to Erik…',
    responseSla: 'Expect a text or call from Erik within 2 business hours during Mon–Fri 8–6 / Sat 9–3.',
    successTitle: 'Walkaround Request Received',
    successBody:
      'Expect a text or call from Erik within 2 business hours during Mon–Fri 8–6 / Sat 9–3 with clear options and open Carrollton bay dates.',
  },
  seo: {
    title: 'G-WERKZ DETAIL | Paint Correction & Gtechniq Ceramic in Carrollton, TX',
    description:
      'Clearcoat-safe paint correction, Gtechniq ceramic coatings, full detailing, window tint & PPF by Erik in Carrollton, TX (3221 Skylane Dr). 5.0★ (55+ Google reviews).',
    siteUrl: 'https://g-werkz.v3.cardetailing.hwaqar.me',
    ogImage: '/images/real-porsche-964.webp',
  },
};

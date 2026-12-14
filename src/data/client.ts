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
  quoteLabel: string;
  bayTime: string;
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

export interface FaqCategory {
  id: string;
  label: string;
  items: {
    code: string;
    question: string;
    answer: string;
  }[];
}

export interface SymptomPrompt {
  id: string;
  label: string;
  recommendedService: string;
  compatibleServices: string[];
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
  serviceAreas: string[];
  hoursDisplay: string;
  hoursCompact: string;
  openingHoursSchema: string[];
  phoneDisplay: string;
  phoneE164: string;
  phoneHref: string;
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
  demoMode: boolean;
  web3formsKey: string;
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
  capabilitiesSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    addonsHeading: string;
  };
  services: WorkshopService[];
  addonServices: AddonBayService[];
  micronGuide: {
    eyebrow: string;
    heading: string;
    subheading: string;
    orangePeelNote: string;
    stages: MicronStage[];
  };
  inspectionBench: {
    heading: string;
    subheading: string;
    swirlImage: string;
    swirlAlt: string;
    swirlCaption: string;
    gaugeImage: string;
    gaugeAlt: string;
    gaugeCaption: string;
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
    symptomHeading: string;
    symptoms: SymptomPrompt[];
    serviceOptions: string[];
    founderPromiseHeading: string;
    founderPromiseBody: string;
    namePlaceholder: string;
    contactPlaceholder: string;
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
  businessName: 'G-WERKZ DETAIL',
  founderName: 'Erik',
  city: 'Carrollton',
  state: 'TX',
  address: '3221 Skylane Dr, Carrollton, TX 75006',
  streetAddress: '3221 Skylane Dr',
  postalCode: '75006',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=3221+Skylane+Dr,+Carrollton,+TX+75006',
  serviceAreas: [
    'Carrollton',
    'Addison',
    'Plano',
    'Farmers Branch',
    'Lewisville',
    'North Dallas',
  ],
  hoursDisplay: 'Mon–Fri: 8:00 AM – 6:00 PM · Sat: 9:00 AM – 3:00 PM · Sun: Closed',
  hoursCompact: 'Mon–Fri 8–6 · Sat 9–3 · Sun Closed',
  openingHoursSchema: ['Mo-Fr 08:00-18:00', 'Sa 09:00-15:00'],
  phoneDisplay: '(469) 237-6096',
  phoneE164: '+1-469-237-6096',
  phoneHref: 'tel:+14692376096',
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
  demoMode: true,
  web3formsKey: 'DEMO_MODE',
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
      'One hands-on workshop bay run by Erik at 3221 Skylane Dr. Air-cooled Porsches, classics, exotics, and daily drivers—measured with ultrasonic gauges before polishing begins.',
    primaryCtaLabel: 'Book Free Paint Walkaround',
    secondaryCtaLabel: 'Call / Text',
    heroImageSrc: '/images/real-porsche-964.webp',
    heroImageAlt:
      'White custom air-cooled Porsche 911 (964) with orange Fuchs wheels inside Erik’s G-WERKZ DETAIL workshop bay in Carrollton, TX',
    heroCaptionTitle: 'Porsche 911 (964) — In the Bay',
    heroCaptionSub: 'Multi-Stage Correction & Gtechniq CSL · 3221 Skylane Dr',
  },
  standards: [
    {
      code: '01',
      title: 'Gtechniq Crystal Serum Light',
      detail: 'Pro-grade multi-year SiO2 defense built for North Texas UV & bug etch.',
    },
    {
      code: '02',
      title: 'Measured Clearcoat Budget',
      detail: 'Ultrasonic depth readings before polishing—never chasing unsafe burn-through.',
    },
    {
      code: '03',
      title: 'Classics, Exotics & Daily Drivers',
      detail: 'From 1970 air-cooled Beetles and 964s to Huracáns and daily SUVs.',
    },
    {
      code: '04',
      title: 'Window Tint & PPF By Quote',
      detail: 'Bundle heat-rejecting tint or front-end impact film in one Carrollton drop-off.',
    },
  ],
  capabilitiesSection: {
    eyebrow: 'Carrollton Workshop Capabilities',
    heading: 'Quoted to Your Paint — No Fixed-Tier Guesswork',
    subheading:
      'Soft single-stage classic paint and hard German ceramic clearcoat never get the same pad or price. Every vehicle starts with a walkaround assessment with Erik.',
    addonsHeading: 'Also Handled In-House by Quote',
  },
  services: [
    {
      id: 'paint-correction',
      index: '01',
      name: 'Multi-Stage Paint Correction',
      quoteLabel: 'Custom Quote',
      bayTime: '1–3 Days',
      summary:
        'Controlled rotary and dual-action compounding plus fine jeweling to strip swirl marks, hard water spots, garage overspray, brush trails, and respray sanding haze while keeping healthy clearcoat intact.',
      bullets: [
        'Panel-by-panel ultrasonic paint thickness inspection under 5000K lamps',
        'Matched pad & compound combinations per paint hardness',
        'Isopropyl alcohol oil wipe to confirm permanent defect removal',
        'Ready for ceramic sealant, Gtechniq coating, or PPF',
      ],
      formValue: 'Multi-Stage Paint Correction',
    },
    {
      id: 'ceramic-coating',
      index: '02',
      name: 'Gtechniq Ceramic Coating',
      badge: 'Most Requested',
      quoteLabel: 'Custom Quote',
      bayTime: '2–3 Days',
      summary:
        'Chemical decon, gloss-prep machine polishing, and indoor-cured Gtechniq Crystal Serum Light shielding paint, trim, glass, and wheel faces against brutal 105°F Texas sun and road grime.',
      bullets: [
        'Full foam pre-wash, iron fallout dissolution & clay bar prep',
        'Dedicated gloss enhancement or multi-stage correction beforehand',
        'Multi-year Gtechniq SiO2 chemical bond with tight water beading',
        'Optional wheel-face, brake caliper, trim & windshield coating',
      ],
      formValue: 'Ceramic Coating',
    },
    {
      id: 'full-detail',
      index: '03',
      name: 'Full Interior & Exterior Detail',
      quoteLabel: 'Custom Quote',
      bayTime: '1 Day',
      summary:
        'Patient inside-and-out restoration for weekend cruisers and daily drivers—deep iron decon, steam-sanitized cabin crevices, dry satin leather conditioning, and durable hydrophobic sealant.',
      bullets: [
        'Safe snow-foam pre-wash, chemical decon & clay decontamination',
        'Steam-sanitized carpets, vents, switches & tight seat tracks',
        'pH-balanced leather cleaning with factory satin conditioning',
        'Wheel-barrel scrub, crisp trim dressing & hydrophobic SiO2 topper',
      ],
      formValue: 'Full Interior & Exterior Detail',
    },
  ],
  addonServices: [
    {
      label: 'Window Tint',
      note: 'UV & infrared heat rejection for DFW summers',
      formValue: 'Window Tint',
    },
    {
      label: 'Paint Protection Film (PPF)',
      note: '10-mil self-healing rock-chip armor on high-impact zones',
      formValue: 'Paint Protection Film (PPF)',
    },
    {
      label: 'Water Spots, Overspray & Pinstripes',
      note: 'Targeted defect rescue without repainting panels',
      formValue: 'Multi-Stage Paint Correction',
    },
  ],
  micronGuide: {
    eyebrow: 'Clearcoat Preservation Math',
    heading: '1-Stage vs. 2-Stage vs. Gtechniq Ceramic',
    subheading:
      'Factory paint totals roughly 100–160 µm, yet the protective clearcoat on top is only 35–50 µm thick. Compare how much clear we spend at each stage.',
    orangePeelNote:
      'Erik’s honesty rule: Flattening factory orange peel requires wet-sanding 10–20 µm of clearcoat. Unless your car has a thick custom respray, we advise keeping that UV clearcoat budget on the car.',
    stages: [
      {
        id: 'stage-1',
        tabLabel: '1-Stage Polish',
        headline: 'Single-Stage Gloss Enhancement',
        clearStartMicrons: 45,
        clearRemovedMicrons: 2,
        clearRemainingMicrons: 43,
        ceramicAddedMicrons: 0,
        defectReduction: '55–70% swirls cleared',
        bayStay: '1 Day',
        bestFor: 'Newer vehicles, well-kept daily drivers, or prep prior to sealing.',
        erikNote:
          'Uses one refined foam/polish pass to clear dealer wash haze and restore metallic pop while preserving over 95% of your factory clearcoat.',
      },
      {
        id: 'stage-2',
        tabLabel: '2-Stage Correction',
        headline: 'Two-Stage Compound & Jeweling Polish',
        clearStartMicrons: 45,
        clearRemovedMicrons: 6,
        clearRemainingMicrons: 39,
        ceramicAddedMicrons: 0,
        defectReduction: '85–95% defects leveled',
        bayStay: '2 Days',
        bestFor: 'Heavily swirled dark paint, etched sprinkler water spots, classics & overspray.',
        erikNote:
          'Step 1 levels deeper scratches and etching; Step 2 refines out compounding haze to crisp clarity—leaving ~39 µm of healthy UV clearcoat.',
      },
      {
        id: 'gtechniq-csl',
        tabLabel: 'Corrected + Gtechniq',
        headline: 'Leveled Clearcoat + Gtechniq Crystal Serum Light',
        clearStartMicrons: 45,
        clearRemovedMicrons: 5,
        clearRemainingMicrons: 40,
        ceramicAddedMicrons: 2,
        defectReduction: '85–95% + SiO2 locked',
        bayStay: '2–3 Days (Indoor Cure)',
        bestFor: 'Owners keeping their Porsche, classic, or daily SUV long-term in Texas heat.',
        erikNote:
          'Once your paint is leveled clean under 5000K lights, Gtechniq CSL cross-links onto the clearcoat to resist UV oxidation, bug acids, and wash marring for years.',
      },
    ],
  },
  inspectionBench: {
    heading: 'Diagnosed Under 5000K Lights & Ultrasonic Gauges',
    subheading:
      'Every Carrollton walkaround pairs swirl-lamp inspection with live panel thickness readings (118 µm shown on steel/aluminum) so Erik chooses the safest cut for your finish.',
    swirlImage: '/images/inspect-swirl-before.webp',
    swirlAlt:
      'Guards Red Porsche 911 hood and fender under a 5000K workshop inspection lamp displaying circular wash swirls and etched hard-water spot rings',
    swirlCaption: '5000K DEFECT LAMP · CIRCULAR SWIRLS & MINERAL WATER ETCHING',
    gaugeImage: '/images/craft-depth-gauge.webp',
    gaugeAlt:
      'Technician in black nitrile gloves holding a digital ultrasonic paint depth gauge reading 118 microns on a classic white Porsche 911 fender',
    gaugeCaption: 'ULTRASONIC GAUGE · 118 µm READING',
    cases: [
      {
        id: 'swirls',
        code: '01',
        label: 'Circular Wash Swirls',
        depthNote: '1–2 µm clearcoat depth',
        fixNote: 'Leveled cleanly in a single refined DA polishing pass—bringing back deep gloss while preserving 95%+ of factory clearcoat.',
        recommendedService: 'Multi-Stage Paint Correction',
        ctaLabel: 'Quote swirl removal with Erik',
        telemetry: [
          { label: 'Defect Depth', value: '1–2 µm', accent: 'brass' },
          { label: 'Recommended Cut', value: '1-Stage DA Polish' },
          { label: 'Clear Retained', value: '~43 µm (95%+)', accent: 'brass' },
          { label: 'Suggested Seal', value: 'Gtechniq CSL', accent: 'red' },
        ],
      },
      {
        id: 'water-spots',
        code: '02',
        label: 'Etched Hard-Water Spots & Haze',
        depthNote: '4–6 µm clearcoat etching',
        fixNote: 'Needs chemical mineral strip followed by two-stage compounding and jeweling to erase baked-in sprinkler rings permanently.',
        recommendedService: 'Multi-Stage Paint Correction',
        ctaLabel: 'Quote water-spot rescue with Erik',
        telemetry: [
          { label: 'Etch Depth', value: '4–6 µm', accent: 'brass' },
          { label: 'Recommended Cut', value: '2-Stage Cut & Jewel' },
          { label: 'Panel Reading', value: '118 µm Verified', accent: 'brass' },
          { label: 'Suggested Seal', value: 'Gtechniq CSL', accent: 'red' },
        ],
      },
    ],
  },
  buildsSection: {
    heading: 'Real Carrollton Work & Verified Owner Reviews',
    subheading:
      'Client vehicles from 3221 Skylane Dr paired directly with verified North Dallas Google reviews—follow @gwerkzdetail for weekly bay updates.',
  },
  builds: [
    {
      id: 'huracan-evo',
      vehicle: 'Lamborghini Huracán EVO Spyder',
      tag: 'Real G-WERKZ Client Build',
      src: '/images/real-huracan-evo.webp',
      alt: 'Racing red Lamborghini Huracán EVO Spyder freshly detailed by G-WERKZ DETAIL in Carrollton, TX',
      scope: 'Full Studio Detail & Single-Stage Gloss Polish',
      bayNote: 'Hand decon, trim care & swirl-free red finish ready for North Dallas sun.',
    },
    {
      id: 'classic-beetle',
      vehicle: '1970 Air-Cooled Classic Cruiser',
      tag: 'Classic Paint Rescue',
      src: '/images/craft-classic-beetle.webp',
      alt: 'Freshly corrected and ceramic-coated 1970 cream-ivory classic Volkswagen Beetle gleaming inside an independent Texas detailing workshop',
      scope: 'Water-Spot Removal, Correction & Ceramic',
      bayNote: 'Delicate vintage paint recovery & chrome brightening without thinning panel edges.',
    },
    {
      id: 'porsche-macan',
      vehicle: 'Porsche Macan — Daily Driver Protection',
      tag: 'Daily Driver Ceramic',
      src: '/images/craft-daily-suv.webp',
      alt: 'Volcano Grey Porsche Macan freshly detailed and ceramic coated inside a warm-lit independent Carrollton detailing bay',
      scope: 'Full Interior/Exterior Detail + Gtechniq',
      bayNote: 'Built for I-35E & PGBT commutes—cuts two-bucket hand-wash time in half.',
    },
  ],
  reviews: [
    {
      author: 'Gerardo S.',
      vehicle: '1970 VW Beetle · Correction & Ceramic',
      dateLabel: 'Verified Google Review',
      rating: 5,
      text: 'Erik knocked it out of the park! I reached out about water spots on my 1970 Beetle on a time crunch and he got it right in. After an honest assessment he told me what my car could benefit from—zero pressure. Went with paint correction and ceramic coat and I’m truly happy with the results.',
    },
    {
      author: 'Heather L.',
      vehicle: 'Full Detail & Polish · Carrollton, TX',
      dateLabel: 'Verified Google Review',
      rating: 5,
      text: 'The attention to detail was incredible. Every inch of the vehicle was meticulously cleaned and polished—amazing paint gloss, spotless interior, and you can tell real care went into the work. Thank you for making my car look better than the day I bought it!',
    },
    {
      author: 'Juan F.',
      vehicle: 'Repeat Client · Details & Corrections',
      dateLabel: 'Verified Google Review',
      rating: 5,
      text: 'G-WERKZ is the place to go for high-quality details and paint corrections. Erik has been working on my cars for years, from maintenance washes to buffing out unwanted pinstripes. Always reliable, fair pricing, and top-tier quality—10/10 recommend.',
    },
  ],
  faqSection: {
    heading: 'Honest Answers from the Bay',
    subheading:
      'What Carrollton, Addison, and North Dallas drivers ask Erik before dropping off their keys.',
    directPrompt: 'Want to talk through water spots, swirls, or tint directly?',
  },
  faqCategories: [
    {
      id: 'paint-prep',
      label: 'Paint & Clearcoat',
      items: [
        {
          code: 'Q01',
          question: 'Why does Erik inspect and polish paint before laying Gtechniq ceramic?',
          answer:
            'Gtechniq Crystal Serum Light forms a hard SiO2 layer directly over the surface you prep. Even fresh dealer deliveries show rail dust and towel haze—we map your clearcoat thickness on Skylane Dr first and run either a light gloss polish or multi-stage cut so defects aren’t sealed underneath.',
        },
        {
          code: 'Q02',
          question: 'Can you fix hard water spots, garage overspray, or trail pinstripes on classics?',
          answer:
            'Yes—classic single-stage paint, vintage 964s, and modern clearcoats are our bread and butter. Ultrasonic thickness checks on every panel tell us exactly how much safe margin exists before compounding out mineral etching, overspray, or brush pinstripes.',
        },
      ],
    },
    {
      id: 'ceramic-texas',
      label: 'Gtechniq & Texas Heat',
      items: [
        {
          code: 'Q03',
          question: 'How does Gtechniq Crystal Serum Light handle I-35E commutes and Texas summers?',
          answer:
            'North Texas heat bakes lovebugs, tar, and sprinkler minerals right into exposed paint. Curing Gtechniq CSL indoors creates a chemical-resistant hydrophobic top layer across paint, exterior trim, and wheel faces that shields against UV fade and rinses clean with gentle two-bucket washes.',
        },
        {
          code: 'Q04',
          question: 'What is the curing and washing schedule after I pick up my car?',
          answer:
            'Keep the car out of brush car washes and avoid soap for the first 7 days while the SiO2 network finishes cross-linking. After that, stick to pH-neutral hand washes with clean microfiber wash mitts—Erik hands you exact aftercare notes at pickup.',
        },
      ],
    },
    {
      id: 'shop-pricing',
      label: 'Carrollton Drop-Off & Pricing',
      items: [
        {
          code: 'Q05',
          question: 'Why do you quote after a walkaround instead of rigid flat packages?',
          answer:
            'A 1970 Beetle with etched water spots, a clean Porsche needing gloss prep, and a daily Macan needing full interior decon take completely different bay hours. A 10-minute light check at 3221 Skylane Dr (or quick text photos) ensures you only pay for work your car actually benefits from.',
        },
        {
          code: 'Q06',
          question: 'Where is your Carrollton shop, and can I bundle window tint or PPF?',
          answer:
            'We are at 3221 Skylane Dr, Carrollton, TX 75006—minutes from Addison, Plano, Farmers Branch, Lewisville, and North Dallas (Mon–Fri 8 AM–6 PM, Sat 9 AM–3 PM, closed Sun). Window tint and rock-chip PPF can be quoted and scheduled in the same visit.',
        },
      ],
    },
  ],
  booking: {
    eyebrow: 'Walkaround & Photo Assessment',
    heading: 'Send Your Car to Erik',
    subheading:
      'Pick what bothers you most, share your vehicle and optional defect photos, and Erik will text or call back with honest options and Carrollton bay dates.',
    symptomHeading: 'Not sure what your paint needs? Tap what you see:',
    symptoms: [
      {
        id: 'swirls',
        label: 'Swirls or dull haze in sunlight',
        recommendedService: 'Multi-Stage Paint Correction',
        compatibleServices: ['Multi-Stage Paint Correction', 'Ceramic Coating'],
        erikTip: 'Erik’s starting point: 1-stage or 2-stage DA correction after measuring clearcoat depth.',
      },
      {
        id: 'water-spots',
        label: 'Water spots, overspray or pinstripes',
        recommendedService: 'Multi-Stage Paint Correction',
        compatibleServices: ['Multi-Stage Paint Correction'],
        erikTip: 'Erik’s starting point: Targeted chemical decon + clearcoat-safe machine leveling.',
      },
      {
        id: 'new-car',
        label: 'Just bought it — protect it right',
        recommendedService: 'Ceramic Coating',
        compatibleServices: ['Ceramic Coating', 'Paint Protection Film (PPF)'],
        erikTip: 'Erik’s starting point: Light dealer-haze polish + Gtechniq Crystal Serum Light (optional front PPF).',
      },
      {
        id: 'full-reset',
        label: 'Interior & exterior deep reset',
        recommendedService: 'Full Interior & Exterior Detail',
        compatibleServices: ['Full Interior & Exterior Detail'],
        erikTip: 'Erik’s starting point: Full steam-sanitized cabin, leather care, iron decon & SiO2 topper.',
      },
      {
        id: 'tint-ppf',
        label: 'Window tint or rock-chip PPF',
        recommendedService: 'Window Tint',
        compatibleServices: ['Window Tint', 'Paint Protection Film (PPF)'],
        erikTip: 'Erik’s starting point: Custom Carrollton quote for heat-rejecting tint or front-end PPF.',
      },
    ],
    serviceOptions: [
      'Ceramic Coating',
      'Multi-Stage Paint Correction',
      'Full Interior & Exterior Detail',
      'Window Tint',
      'Paint Protection Film (PPF)',
      'Not Sure — Check It In Person With Erik',
    ],
    founderPromiseHeading: 'Work Directly With Erik',
    founderPromiseBody:
      'Bring your vehicle by 3221 Skylane Dr for a 10-minute inspection under bay lights, or attach photos here. We tell you plainly what your clearcoat can take and leave the decision to you.',
    namePlaceholder: 'Carlos Mendez',
    contactPlaceholder: '(469) 555-0148 or email@domain.com',
    vehiclePlaceholder: 'e.g., 1991 Porsche 964 / 2023 BMW X5 / Daily SUV',
    notesPlaceholder:
      'Mention paint color, swirl/water-spot concerns, desired tint/PPF, or target drop-off days...',
    submitLabel: 'Send Walkaround Request to Erik',
    submittingLabel: 'Sending to Erik...',
    successTitle: 'Walkaround Request Logged',
    successBody:
      'Erik has your vehicle details and will call or text shortly with honest recommendations and upcoming Carrollton bay openings. Need a quicker answer? Reach the bay directly at (469) 237-6096.',
  },
  seo: {
    title: 'G-WERKZ DETAIL | Paint Correction & Gtechniq Ceramic Coating — Carrollton, TX',
    description:
      'Hands-on clearcoat-safe paint correction, Gtechniq ceramic coatings, full detailing, window tint & PPF by Erik in Carrollton, TX (3221 Skylane Dr). 5.0★ (55+ Google reviews).',
    siteUrl: 'https://g-werkz.v2.cardetailing.hwaqar.me',
    ogImage: '/images/real-porsche-964.webp',
  },
};

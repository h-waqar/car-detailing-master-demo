export type VehicleClassId = 'sedan' | 'midsize' | 'fullsize' | 'exotic';

export interface NavItem {
  label: string;
  href: string;
}

export interface TriageOption {
  id: string;
  label: string;
  detail: string;
  targetSection: string;
  packageId?: string;
  disciplineId?: 'interior' | 'exterior';
}

export interface VehicleClassOption {
  id: VehicleClassId;
  label: string;
  shortLabel: string;
  examples: string;
}

export interface ServicePackage {
  id: string;
  code: string;
  name: string;
  recommended?: boolean;
  recommendedLabel?: string;
  turnaround: string;
  summary: string;
  includedSteps: string[];
  /** Numeric starting prices in USD; null indicates inspection-based custom quote */
  basePrice: Record<VehicleClassId, number | null>;
  customNote?: string;
  ctaLabel: string;
  formValue: string;
}

export interface ConditionModifier {
  id: string;
  label: string;
  note: string;
  minAdd: number;
  maxAdd: number;
}

export interface DisciplineSpec {
  id: 'interior' | 'exterior';
  code: string;
  tabLabel: string;
  heading: string;
  intro: string;
  calloutTitle: string;
  calloutBody: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  steps: {
    title: string;
    detail: string;
  }[];
}

export interface ProtocolStage {
  step: string;
  duration: string;
  title: string;
  detail: string;
}

export interface ClinicalResultCard {
  id: string;
  surfaceTag: 'INTERIOR' | 'EXTERIOR';
  title: string;
  vehicleLabel: string;
  packageUsed: string;
  turnaround: string;
  problemNote: string;
  outcomeNote: string;
  mode: 'toggle' | 'single';
  badgeLabel?: string;
  beforeImage?: string;
  beforeAlt?: string;
  afterImage: string;
  afterAlt: string;
}

export interface ReviewItem {
  author: string;
  city: string;
  vehicle: string;
  service: string;
  rating: number;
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
  city: string;
  state: string;
  neighborhood: string;
  address: string;
  streetAddress: string;
  postalCode: string;
  googleMapsUrl: string;
  serviceAreas: string[];
  hoursDisplay: string;
  hoursShort: string;
  hoursCompact: string;
  hoursNote: string;
  openingHoursSchema: string[];
  phoneDisplay: string;
  phoneE164: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  googleRating: string;
  reviewCount: number;
  reviewCountDisplay: string;
  demoMode: boolean;
  web3formsKey: string;
  navLinks: NavItem[];
  hero: {
    statusLabel: string;
    ratingLine: string;
    headline: string;
    subheadline: string;
    triageHeading: string;
    triageOptions: TriageOption[];
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    studioMetaLine: string;
    cabinImageSrc: string;
    cabinImageAlt: string;
    cabinCaption: string;
    exteriorImageSrc: string;
    exteriorImageAlt: string;
    exteriorCaption: string;
  };
  pricingSection: {
    label: string;
    heading: string;
    subheading: string;
    modifierHeading: string;
    modifierSubheading: string;
    disclaimer: string;
  };
  vehicleClasses: VehicleClassOption[];
  services: ServicePackage[];
  conditionModifiers: ConditionModifier[];
  disciplinesSection: {
    label: string;
    heading: string;
    subheading: string;
  };
  disciplines: DisciplineSpec[];
  protocolSection: {
    heading: string;
    subheading: string;
  };
  protocolStages: ProtocolStage[];
  resultsSection: {
    label: string;
    heading: string;
    subheading: string;
    lightingNote: string;
  };
  results: ClinicalResultCard[];
  reviewsSection: {
    heading: string;
    badge: string;
  };
  /** NOTE FOR LAUNCH: Swap these illustrative Plano client quotes with verbatim Google Business Profile reviews prior to outreach. */
  reviews: ReviewItem[];
  faqSection: {
    heading: string;
    subheading: string;
  };
  faqCategories: FaqCategory[];
  wizard: {
    label: string;
    heading: string;
    subheading: string;
    extraPackageOption: {
      id: string;
      name: string;
      formValue: string;
      note: string;
    };
    dropOffWindows: string[];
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
  businessName: 'Detail Doctor',
  city: 'Plano',
  state: 'TX',
  neighborhood: 'Downtown Plano',
  address: '1705 P Ave, Plano, TX 75074',
  streetAddress: '1705 P Ave',
  postalCode: '75074',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1705+P+Ave,+Plano,+TX+75074',
  serviceAreas: ['Plano', 'Allen', 'Richardson', 'Murphy', 'Frisco', 'North Dallas'],
  hoursDisplay: 'Mon–Sat: 8:00 AM – 6:00 PM (By Appointment) | Sun: Closed',
  hoursShort: 'Mon–Sat · 8:00 AM – 6:00 PM',
  hoursCompact: 'Mon–Sat: 8:00 AM – 6:00 PM',
  hoursNote: 'By appointment · Sun Closed',
  openingHoursSchema: ['Mo-Sa 08:00-18:00'],
  phoneDisplay: '(469) 342-4675',
  phoneE164: '+1-469-342-4675',
  phoneHref: 'tel:+14693424675',
  email: 'freshair349@gmail.com',
  emailHref: 'mailto:freshair349@gmail.com',
  googleRating: '5.0',
  reviewCount: 20,
  reviewCountDisplay: '20+',
  demoMode: true,
  web3formsKey: 'DEMO_MODE',
  navLinks: [
    { label: 'Pricing Menu', href: '#pricing' },
    { label: 'Cabin & Paint', href: '#disciplines' },
    { label: 'Protocol', href: '#protocol' },
    { label: 'Results', href: '#results' },
    { label: 'FAQ', href: '#faq' },
  ],
  hero: {
    statusLabel: 'By Appointment · 1705 P Ave, Plano',
    ratingLine: '5.0★ Google Rated · 20+ Plano & North Dallas Reviews',
    headline: 'Deep Cabin Restoration & Swirl-Free Paint in Downtown Plano',
    subheadline:
      'Dry-vapor steam sanitization, OEM-matte leather care, and clearcoat-safe machine polishing for Plano daily drivers, family SUVs, and weekend cars.',
    triageHeading: 'What does your vehicle need today?',
    triageOptions: [
      {
        id: 'cabin-reset',
        label: 'Interior Cabin Reset',
        detail: 'Stains, vents, matte leather',
        targetSection: '#disciplines',
        disciplineId: 'interior',
      },
      {
        id: 'full-restoration',
        label: 'Full Inside & Out',
        detail: 'Extraction + 1-step gloss',
        targetSection: '#pricing',
        packageId: 'full-clinical-restoration',
      },
      {
        id: 'paint-ceramic',
        label: 'Swirl Removal & Ceramic',
        detail: 'Multi-stage polish + UV shield',
        targetSection: '#pricing',
        packageId: 'paint-correction-ceramic',
      },
    ],
    primaryCtaLabel: 'Build Your Estimate',
    secondaryCtaLabel: 'Call / Text',
    studioMetaLine: '1705 P Ave, Downtown Plano · Mon–Sat 8 AM – 6 PM · 3–7 hr typical detail bay',
    cabinImageSrc: '/images/hero-cabin.webp',
    cabinImageAlt:
      'Spotless perforated leather luxury SUV cockpit with clean stitching, dust-free vents, and dry OEM-matte finish inside Detail Doctor in Downtown Plano',
    cabinCaption: 'CABIN · DRY-VAPOR STEAM & OEM-MATTE LEATHER',
    exteriorImageSrc: '/images/hero-exterior.webp',
    exteriorImageAlt:
      'Midnight-blue luxury SUV fender and hood displaying crisp swirl-free metallic paint depth inside a bright white Plano detailing studio bay',
    exteriorCaption: 'PAINT · 2-STAGE MACHINE LEVELING & CERAMIC',
  },
  pricingSection: {
    label: 'Transparent Menu',
    heading: 'Vehicle-Class Pricing & Condition Estimator',
    subheading:
      'Select your vehicle footprint and toggle any real-world cabin or exterior conditions to see a realistic Downtown Plano baseline before booking.',
    modifierHeading: 'Condition & Add-On Modifiers',
    modifierSubheading:
      'Real cabins carry pet hair, kid spills, and road tar. Toggle what applies so your estimate reflects true studio time.',
    disclaimer:
      'All estimates are confirmed face-to-face during your 15-minute drop-off walkaround at 1705 P Ave—never surprise charges at pickup.',
  },
  vehicleClasses: [
    { id: 'sedan', label: 'Coupe / Sedan', shortLabel: 'Coupe / Sedan', examples: 'BMW 3 Series, Tesla Model 3, Accord' },
    { id: 'midsize', label: 'Midsize SUV', shortLabel: 'Midsize SUV', examples: 'Porsche Macan, Lexus RX, Model Y' },
    { id: 'fullsize', label: '3-Row SUV / Truck', shortLabel: '3-Row / Truck', examples: 'Lexus GX, Tahoe, F-150, Rivian R1S' },
    { id: 'exotic', label: 'Exotic / Oversized', shortLabel: 'Exotic / XL', examples: '911 GT, Sprinter, Lifted / Custom' },
  ],
  services: [
    {
      id: 'essential-maintenance',
      code: 'TIER 01',
      name: 'Essential Maintenance Detail',
      turnaround: '3–4 hrs',
      summary:
        'A disciplined inside-and-out reset designed to keep well-kept daily drivers clean, odor-free, and protected without abrasive brushes.',
      includedSteps: [
        'Compressed-air crevice blowout & thorough vacuum',
        'Dry-vapor steam sanitize on vents, switches & cupholders',
        'pH-neutral leather wipe-down (OEM matte finish)',
        'Snow-foam pre-wash & two-bucket hand wash',
        'Deep wheel-barrel, lug-recess & tire scrub',
        'Hydrophobic SiO2 paint topper & streak-free glass',
      ],
      basePrice: {
        sedan: 170,
        midsize: 195,
        fullsize: 225,
        exotic: null,
      },
      customNote: 'Quoted after walkaround',
      ctaLabel: 'Select & Estimate',
      formValue: 'Essential Maintenance Detail',
    },
    {
      id: 'full-clinical-restoration',
      code: 'TIER 02',
      name: 'Full Clinical Restoration',
      recommended: true,
      recommendedLabel: 'Most Chosen',
      turnaround: '5–7 hrs',
      summary:
        'Deep hot-water carpet extraction and full leather decontamination paired with iron fallout removal and a single-stage machine gloss polish.',
      includedSteps: [
        'Full dry-vapor steam sanitization across seats, belts & console',
        'Heated hot-water extraction on carpets & fabric upholstery',
        'Deep-pore leather cleaning + UV-matte conditioning',
        'Chemical iron decon & clay bar paint decontamination',
        '1-stage DA machine gloss enhancement polish',
        '6-month SiO2 polymer sealant + satin tire & trim finish',
      ],
      basePrice: {
        sedan: 240,
        midsize: 275,
        fullsize: 315,
        exotic: null,
      },
      customNote: 'Quoted after walkaround',
      ctaLabel: 'Select & Estimate',
      formValue: 'Full Clinical Restoration',
    },
    {
      id: 'paint-correction-ceramic',
      code: 'TIER 03',
      name: 'Paint Correction & Ceramic Coating',
      turnaround: '1–3 days',
      summary:
        'Measured clear-coat leveling under 5000K high-CRI lamps to remove tunnel-wash swirls and water spots, sealed indoors with multi-year ceramic protection.',
      includedSteps: [
        'Ultrasonic paint-depth readings across every panel',
        '1-stage or 2-stage DA machine compounding & jeweling',
        'IPA panel oil strip to verify permanent defect removal',
        'Multi-year SiO2 ceramic coating built for 105°F Texas UV',
        'Dedicated indoor studio cure & glass/wheel protection options',
      ],
      basePrice: {
        sedan: null,
        midsize: null,
        fullsize: null,
        exotic: null,
      },
      customNote: 'Free Light Inspection · Custom Quote',
      ctaLabel: 'Book Paint Inspection',
      formValue: 'Paint Correction & Ceramic Coating',
    },
  ],
  conditionModifiers: [
    {
      id: 'pet-hair',
      label: 'Heavy Pet Hair Removal',
      note: 'Rubber-blade agitation + crevice extraction in cargo & carpet weave',
      minAdd: 50,
      maxAdd: 75,
    },
    {
      id: 'spills-odor',
      label: 'Kid Spills / Deep Odor Steam',
      note: 'Enzyme pre-treatment + heated extraction for milk, coffee & food stains',
      minAdd: 65,
      maxAdd: 95,
    },
    {
      id: 'sap-tar',
      label: 'Tree Sap / Heavy Tar Decon',
      note: 'Dedicated solvent dwell on hood, roof & lower rocker panels',
      minAdd: 40,
      maxAdd: 55,
    },
    {
      id: 'engine-bay',
      label: 'Engine Bay Clean & Dress',
      note: 'Protected rinse, degreaser brush-work & dry satin plastic dressing',
      minAdd: 60,
      maxAdd: 60,
    },
  ],
  disciplinesSection: {
    label: 'Studio Capabilities',
    heading: 'Two Specialties Under One Bright Plano Roof',
    subheading:
      'Most shops either rush interiors with greasy silicone spray or hide paint swirls with temporary glazes. Inspect what actually happens inside our bay.',
  },
  disciplines: [
    {
      id: 'interior',
      code: '01',
      tabLabel: 'Interior Cabin',
      heading: 'Sanitized, Extracted & Factory-Matte — Never Greasy',
      intro:
        'Shiny dashboard dressings attract dust and turn steering wheels slick. We lift body oils, denim dye, and embedded grime out of leather grain and carpet pile so your cabin smells neutral and looks freshly delivered.',
      calloutTitle: 'No Silicone Dressing Policy',
      calloutBody:
        'Every dashboard, door card, and leather bolster is finished with water-based UV protectants that dry completely touch-matte.',
      imageSrc: '/images/proof-steam-detail.webp',
      imageAlt:
        'Detail technician in teal nitrile gloves using a dry-vapor steam nozzle and soft boar-hair brush along luxury dashboard vents and leather stitching',
      imageCaption: '212°F DRY-VAPOR STEAM & BOAR-HAIR CREVICE AGITATION',
      steps: [
        {
          title: 'Compressed-Air Blowout & Deep Vacuum',
          detail: 'Dislodges grit trapped inside seat rails, speaker grilles, and under-seat tracks before moisture ever enters the cabin.',
        },
        {
          title: '212°F Dry-Vapor Steam Sanitization',
          detail: 'Breaks down sticky cupholder residue, skin oils on switches, and bacteria inside HVAC louvers without soaking electronics.',
        },
        {
          title: 'Heated Carpet & Upholstery Extraction',
          detail: 'Low-moisture hot-water rinsing paired with enzyme spotters pulls coffee, mud, and road salt cleanly out of the pad.',
        },
        {
          title: 'pH-Neutral Leather Cleansing & Matte Seal',
          detail: 'Removes glossy body oils and jeans dye transfer from perforated seats, restoring supple factory-matte texture.',
        },
      ],
    },
    {
      id: 'exterior',
      code: '02',
      tabLabel: 'Exterior Paint',
      heading: 'Measured Clear-Coat Refinement Built for North Texas Heat',
      intro:
        'Tunnel wash bristles and 105°F Plano sun etch unprotected clear coat fast. We chemically strip iron particles before claying, measure paint thickness, and permanently level swirls under calibrated 5000K lighting.',
      calloutTitle: 'Why We Never Use Glaze Fillers',
      calloutBody:
        'Every polished panel is wiped with isopropyl alcohol before inspection—if a swirl is gone under our lights, it stays gone after rain and washes.',
      imageSrc: '/images/discipline-paint-polish.webp',
      imageAlt:
        'Detail technician in dark-teal nitrile gloves operating a dual-action machine polisher on a deep midnight-blue luxury SUV fender inside a bright white detailing bay',
      imageCaption: 'DUAL-ACTION MACHINE LEVELING UNDER 5000K BAY LIGHTING',
      steps: [
        {
          title: 'pH-Neutral Pre-Wash & Iron Fallout Decon',
          detail: 'Dissolves rail dust and baked brake particles chemically so decontamination mitts never drag grit across clear coat.',
        },
        {
          title: 'Deep Wheel-Barrel, Caliper & Jamb Scrub',
          detail: 'Dedicated barrel brushes reach behind spokes, followed by non-slinging satin tire conditioning that stays clean off the quarter panels.',
        },
        {
          title: 'High-CRI Swirl Inspection & DA Machine Polishing',
          detail: 'Pad and compound combos matched to your specific paint hardness (soft Japanese jet black vs. hard German ceramic clear).',
        },
        {
          title: 'Indoor-Cured Ceramic & Polymer UV Sealing',
          detail: 'Applied and cured indoors away from Plano pollen and wind so hydrophobic protection bonds evenly across paint, trim, and glass.',
        },
      ],
    },
  ],
  protocolSection: {
    heading: 'Five Documented Stages. Predictable Turnaround.',
    subheading:
      'One scheduled bay at 1705 P Ave means your vehicle gets uninterrupted focus from drop-off walkaround to final handover.',
  },
  protocolStages: [
    {
      step: '01',
      duration: '15 min',
      title: 'Walkaround & Intake Check',
      detail: 'We inspect cabin stains, paint swirls, and clear-coat readings together and confirm your exact price before we start.',
    },
    {
      step: '02',
      duration: '45–60 min',
      title: 'Dry Extraction & Safe Wash',
      detail: 'Cabin debris blowout, wheel-barrel iron dissolution, snow-foam soak, and gentle two-bucket hand wash.',
    },
    {
      step: '03',
      duration: '2–4 hrs',
      title: 'Steam, Extraction & Polish',
      detail: 'Dry-vapor sanitization, heated fabric extraction, and controlled DA machine leveling where booked.',
    },
    {
      step: '04',
      duration: '45–60 min',
      title: 'Matte Seal & Indoor Cure',
      detail: 'OEM-matte interior UV treatment, IPA panel wipe, and indoor polymer or multi-year ceramic application.',
    },
    {
      step: '05',
      duration: '15 min',
      title: 'High-CRI Handover Review',
      detail: 'Panel-by-panel walkthrough at pickup plus straightforward two-bucket maintenance guidance for Texas weather.',
    },
  ],
  resultsSection: {
    label: 'Measured Bay Results',
    heading: 'Interior Recovery & Paint Clarity Side by Side',
    subheading:
      'Toggle before and after on real cabin and paint recoveries, followed by close-ups of our dry-vapor steam and wheel-barrel standards.',
    lightingNote: 'Inspected Under 5000K CRI Studio Lighting',
  },
  results: [
    {
      id: 'interior-bolster-carpet',
      surfaceTag: 'INTERIOR',
      title: 'Denim Transfer & Coffee Extraction',
      vehicleLabel: 'Midsize Luxury SUV · Tan Leather Cabin',
      packageUsed: 'Full Clinical Restoration + Odor Steam',
      turnaround: '6 hrs',
      problemNote: 'Blue jeans dye on seat bolster, dusty console seams, and set coffee stains on dark carpet.',
      outcomeNote: 'Dry OEM-matte leather tone restored, seams blown out & steamed, carpet cleanly extracted.',
      mode: 'toggle',
      beforeImage: '/images/proof-interior-before.webp',
      beforeAlt: 'Before restoration: tan luxury SUV leather seat bolster darkened with denim transfer, dusty console seams, and stained carpet',
      afterImage: '/images/proof-interior-after.webp',
      afterAlt: 'After Detail Doctor restoration: spotless OEM-matte tan leather seat bolster, dust-free center console, and clean extracted carpet',
    },
    {
      id: 'paint-swirl-leveling',
      surfaceTag: 'EXTERIOR',
      title: 'Tunnel-Wash Swirl & Haze Removal',
      vehicleLabel: 'Midnight-Blue Luxury SUV · Hood & Fenders',
      packageUsed: '2-Stage Paint Correction + Ceramic',
      turnaround: '2 days',
      problemNote: 'Heavy brush-wash spiderwebbing dulling metallic depth under 5000K studio lights.',
      outcomeNote: '90%+ swirl defects leveled permanently without fillers, locked under multi-year ceramic.',
      mode: 'toggle',
      beforeImage: '/images/proof-paint-before.webp',
      beforeAlt: 'Before paint correction: deep midnight-blue SUV hood showing dense circular car-wash swirl marks under white studio light',
      afterImage: '/images/proof-paint-after.webp',
      afterAlt: 'After 2-stage paint correction: crystal-clear midnight-blue SUV hood with crisp mirror reflection and clear metallic flake',
    },
    {
      id: 'steam-vent-sanitization',
      surfaceTag: 'INTERIOR',
      title: 'Vent, Stitching & Switchgear Sanitization',
      vehicleLabel: 'Luxury SUV · Dash, Vents & Stitching',
      packageUsed: 'Essential Maintenance Detail',
      turnaround: '3.5 hrs',
      problemNote: 'Fine dust packed in vent louvers, sunscreen film on buttons, and dulled contrast stitching.',
      outcomeNote: '212°F dry steam and soft boar-hair brushing leave controls crisp and clean factory matte.',
      mode: 'single',
      badgeLabel: 'In-Bay Technique',
      afterImage: '/images/proof-steam-detail.webp',
      afterAlt: 'Technician using dry-vapor steam nozzle and boar-hair brush to sanitize luxury dashboard air vents and leather stitching',
    },
    {
      id: 'wheel-barrel-decon',
      surfaceTag: 'EXTERIOR',
      title: 'Iron Fallout & Deep Wheel-Barrel Reset',
      vehicleLabel: '3-Row Family SUV · Machined Multi-Spoke Alloys',
      packageUsed: 'Full Clinical Restoration',
      turnaround: '5.5 hrs',
      problemNote: 'Baked metallic brake dust yellowing inner barrels and brown oxidation along tire sidewalls.',
      outcomeNote: 'Chemically decontaminated barrels, spotless calipers, and non-slinging satin tire finish.',
      mode: 'single',
      badgeLabel: 'In-Bay Technique',
      afterImage: '/images/proof-wheel-clean.webp',
      afterAlt: 'Spotless machined luxury SUV alloy wheel with deeply cleaned inner barrel, caliper, and dry satin tire sidewall',
    },
  ],
  reviewsSection: {
    heading: 'Trusted by Drivers Across Plano, Frisco & Richardson',
    badge: '5.0★ · 20+ Google Reviews',
  },
  reviews: [
    {
      author: 'Priya N.',
      city: 'Plano, TX',
      vehicle: '2022 Porsche Macan S',
      service: 'Full Clinical Restoration',
      rating: 5,
      text: 'Dropped off on P Ave before work and picked up on time at 4:30. What stood out most was opening the door to a completely neutral, dry-matte cabin—no overpowering pine spray or slick steering wheel.',
    },
    {
      author: 'Gregory W.',
      city: 'Frisco, TX',
      vehicle: '2023 Lexus GX 460',
      service: 'Paint Correction & Ceramic',
      rating: 5,
      text: 'Straightforward from the first text. They showed me under the bay lamp what a single-stage polish could realistically fix versus a two-stage cut, never pushed extras, and delivered right on schedule.',
    },
    {
      author: 'Claire D.',
      city: 'Richardson, TX',
      vehicle: '2024 BMW M340i',
      service: 'Essential Maintenance Detail',
      rating: 5,
      text: 'The sedan estimate online matched what I paid at pickup. Even the trunk weatherstripping, fuel door pocket, and rear seat tracks were spotless—easily the cleanest detail bay I have used in Plano.',
    },
  ],
  faqSection: {
    heading: 'Booking, Cabin Care & Texas UV Questions',
    subheading:
      'Filter by topic for straight studio answers before scheduling your Downtown Plano bay slot.',
  },
  faqCategories: [
    {
      id: 'appointments',
      label: 'Appointments & Studio',
      items: [
        {
          question: 'Do you offer mobile detailing, or do I drop off in Downtown Plano?',
          answer:
            'Every appointment is performed indoors at 1705 P Ave, Plano, TX 75074. Working inside a bright, dust-controlled bay with heated extraction gear, 5000K inspection lights, and indoor curing space produces consistent results that driveway mobile rigs cannot match.',
        },
        {
          question: 'How do appointments and drop-off times work?',
          answer:
            'We operate by appointment Monday through Saturday from 8:00 AM to 6:00 PM (closed Sundays). Submit the 3-step estimate form below or call/text (469) 342-4675, and we will confirm your exact rate and open drop-off slot.',
        },
        {
          question: 'How long will my vehicle stay at the bay?',
          answer:
            'An Essential Maintenance Detail takes 3 to 4 hours. A Full Clinical Restoration typically requires 5 to 7 hours so extracted carpets and seats dry properly. Paint Correction & Ceramic Coating appointments span 1 to 3 days depending on correction stages and indoor cure time.',
        },
      ],
    },
    {
      id: 'interior',
      label: 'Interior, Pets & Leather',
      items: [
        {
          question: 'Will my dashboard or leather seats feel shiny or greasy afterward?',
          answer:
            'No. We never use silicone-heavy gloss dressings. Leather is cleaned with pH-neutral foam and conditioned to a dry, supple factory-matte finish that stays clean longer and never transfers onto clothing.',
        },
        {
          question: 'Can you remove heavy dog hair, spilled coffee, or lingering cabin odors?',
          answer:
            'Yes—toggle Heavy Pet Hair or Kid Spills / Deep Odor in our estimator above so we reserve extra extraction time. We combine compressed-air agitation, enzyme breakdown, and 212°F dry-vapor steam to treat odors at the source rather than masking them with perfume.',
        },
        {
          question: 'How accurate are the online vehicle-class estimates?',
          answer:
            'They reflect real-world Plano pricing for typical daily drivers. During your 15-minute walkaround at drop-off, we check carpet staining, pet-hair density, and paint haze together and lock in your exact figure before we begin.',
        },
      ],
    },
    {
      id: 'paint',
      label: 'Paint Correction & Texas UV',
      items: [
        {
          question: 'Why does ceramic coating help so much in North Texas weather?',
          answer:
            'Sustained 100°F+ summers, strong UV index, and hard sprinkler water oxidize unprotected clear coat quickly. A properly cured ceramic coating bonds chemically to leveled paint, blocking UV fade and preventing bug acids or water minerals from etching directly into factory clear coat.',
        },
        {
          question: 'Is paint correction required before applying a ceramic coating?',
          answer:
            'At minimum, a single-stage machine polish is needed to strip light transport haze and micro-marring before sealing—because ceramic locks in whatever finish sits beneath it. We inspect your paint under 5000K lights first so you only pay for the correction stages your clear coat actually needs.',
        },
        {
          question: 'How should I wash my vehicle after a detail or ceramic coating?',
          answer:
            'Skip automatic bristle tunnel washes—those spinning brushes reintroduce swirls in a single visit. Wait 7 days after a fresh ceramic coating before washing, then stick to touchless rinses or pH-neutral two-bucket hand washes with clean microfiber mitts.',
        },
      ],
    },
  ],
  wizard: {
    label: 'Downtown Plano Estimate',
    heading: 'Build Your 3-Step Studio Estimate',
    subheading:
      'Pick your vehicle class, preview optional photos of stains or swirls, and choose a preferred drop-off window. No deposit required.',
    extraPackageOption: {
      id: 'not-sure',
      name: 'Not Sure — Recommend During Walkaround',
      formValue: 'Not Sure — Recommend During Walkaround',
      note: 'Tell us what bothers you most and we will advise the right tier in person.',
    },
    dropOffWindows: [
      'Weekday Morning (8:00 – 11:00 AM)',
      'Weekday Afternoon (1:00 – 4:00 PM)',
      'Saturday Morning (8:00 AM – 12:00 PM)',
      'Flexible — Next Open Bay',
    ],
    namePlaceholder: 'Hannah Brooks',
    contactPlaceholder: '(469) 555-0184 or email@domain.com',
    vehiclePlaceholder: 'e.g., 2023 Porsche Macan / 2022 Ford F-150',
    notesPlaceholder:
      'Share paint color, cabin wear (pet hair, spills, leather scuffs), or swirl concerns...',
    submitLabel: 'Request Downtown Plano Estimate',
    submittingLabel: 'Confirming Estimate...',
    successTitle: 'Downtown Plano Estimate Logged',
    successBody:
      'We have your vehicle class, selected scope, and preferred drop-off window. Expect a direct reply with confirmed pricing and bay availability—or call/text (469) 342-4675 Mon–Sat, 8:00 AM – 6:00 PM.',
  },
  seo: {
    title: 'Detail Doctor | Clinical Auto Detailing & Paint Restoration — Plano, TX',
    description:
      'Precision interior restoration, dry-vapor steam sanitization, paint correction, and ceramic coatings in Downtown Plano, TX (1705 P Ave). 5.0★ Google rated (20+ reviews). By appointment Mon–Sat.',
    siteUrl: 'https://detail-doctor.v2.cardetailing.hwaqar.me',
    ogImage: '/images/hero-exterior.webp',
  },
};

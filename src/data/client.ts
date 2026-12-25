import { resolveFormsApiEndpoint } from '../lib/forms-api';

export type VehicleClassId = 'sedan' | 'midsize' | 'fullsize' | 'exotic';

export interface NavItem {
  label: string;
  href: string;
}

export interface TriageOption {
  id: string;
  label: string;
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
  promiseBar: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  steps: {
    title: string;
    detail: string;
  }[];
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
  beforeImage: string;
  beforeAlt: string;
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
  googleReviewsUrl: string;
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
  siteSlug: string;
  formsApiUrl: string;
  turnstileSiteKey: string;
  demoMode: boolean;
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
  featuredQuote: {
    text: string;
    author: string;
    city: string;
    vehicle: string;
    linkLabel: string;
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
    promiseBar: string;
  };
  disciplines: DisciplineSpec[];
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
    photoTextNote: string;
    extraPackageOption: {
      id: string;
      name: string;
      formValue: string;
      note: string;
    };
    dropOffWindows: string[];
    dropOffOptionsByTier: Record<
      string,
      {
        windows: string[];
        helper: string;
      }
    >;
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
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Detail+Doctor+1705+P+Ave+Plano+TX+75074',
  serviceAreas: ['Plano', 'Allen', 'Richardson', 'Murphy', 'Frisco', 'North Dallas'],
  hoursDisplay: 'Mon–Sat: 8:00\u00A0AM\u00A0–\u00A06:00\u00A0PM (By Appointment) | Sun: Closed',
  hoursShort: 'Mon–Sat · 8:00\u00A0AM\u00A0–\u00A06:00\u00A0PM',
  hoursCompact: 'Mon–Sat: 8:00\u00A0AM\u00A0–\u00A06:00\u00A0PM',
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
  siteSlug: 'detail-doctor',
  formsApiUrl: resolveFormsApiEndpoint(
    'detail-doctor',
    import.meta.env.PUBLIC_FORMS_API_URL,
    import.meta.env.PUBLIC_FORMS_API_BASE_URL,
  ),
  turnstileSiteKey: (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '').trim(),
  demoMode: true,
  navLinks: [
    { label: 'Pricing Menu', href: '#pricing' },
    { label: 'Cabin & Paint', href: '#disciplines' },
    { label: 'Results', href: '#results' },
    { label: 'FAQ', href: '#faq' },
  ],
  hero: {
    statusLabel: 'By Appointment · 1705 P Ave, Plano',
    ratingLine: '5.0★ · 20+ Google Reviews · Downtown Plano Bay',
    headline: 'Deep Cabin Restoration & Swirl-Free Paint in Downtown Plano',
    subheadline:
      'Dry-vapor steam cleaning, non-greasy leather care, and safe machine polishing for Plano daily drivers and family SUVs.',
    triageHeading: 'Jump to:',
    triageOptions: [
      {
        id: 'cabin-reset',
        label: 'Interior Cabin',
        targetSection: '#disciplines',
        disciplineId: 'interior',
      },
      {
        id: 'full-restoration',
        label: 'Full Inside & Out',
        targetSection: '#pricing',
        packageId: 'full-restoration',
      },
      {
        id: 'paint-ceramic',
        label: 'Swirl Removal & Ceramic',
        targetSection: '#pricing',
        packageId: 'paint-correction-ceramic',
      },
    ],
    primaryCtaLabel: 'Start Your Estimate',
    secondaryCtaLabel: 'Call / Text',
    studioMetaLine:
      '1705 P Ave, Downtown Plano · Mon–Sat 8\u00A0AM–6\u00A0PM · By appointment',
    cabinImageSrc: '/images/hero-cabin.webp',
    cabinImageAlt:
      'Spotless perforated leather luxury SUV cockpit with clean stitching, dust-free vents, and dry factory finish inside Detail Doctor in Downtown Plano',
    cabinCaption: 'Cabin — Steam cleaning & matte leather care',
    exteriorImageSrc: '/images/hero-exterior.webp',
    exteriorImageAlt:
      'Midnight-blue luxury SUV fender and hood displaying crisp swirl-free metallic paint depth inside a bright white Plano detailing bay',
    exteriorCaption: 'Paint — Machine polish & ceramic protection',
  },
  featuredQuote: {
    text: 'Dropped off on P Ave before work and picked up on time at 4:30. Opened the door to a clean, neutral cabin with no heavy pine spray or slick steering wheel.',
    author: 'Priya N.',
    city: 'Plano, TX',
    vehicle: '2022 Porsche Macan S',
    linkLabel: 'More Plano feedback',
  },
  pricingSection: {
    label: 'Transparent Menu',
    heading: 'Vehicle Size Pricing & Condition Estimator',
    subheading:
      'Choose your vehicle size and toggle real-world wear for a realistic Plano baseline before booking.',
    modifierHeading: 'Condition Add-Ons',
    modifierSubheading:
      'Toggle what applies so package totals below reflect true bay time.',
    disclaimer:
      'Confirmed during your 15-minute drop-off walkaround at 1705 P Ave. No surprise charges at pickup.',
  },
  vehicleClasses: [
    { id: 'sedan', label: 'Coupe / Sedan', shortLabel: 'Coupe / Sedan', examples: 'Model 3, BMW 3 Series, Accord' },
    { id: 'midsize', label: 'Midsize SUV', shortLabel: 'Midsize SUV', examples: 'Macan, Lexus RX, Model Y' },
    { id: 'fullsize', label: '3-Row SUV / Truck', shortLabel: '3-Row SUV / Truck', examples: 'Lexus GX, Tahoe, F-150' },
    { id: 'exotic', label: 'Exotic / Oversized', shortLabel: 'Exotic / Oversized', examples: '911 GT, Sprinter, Lifted' },
  ],
  services: [
    {
      id: 'essential-maintenance',
      code: 'TIER 01',
      name: 'Essential Maintenance Detail',
      turnaround: '3–4 hrs',
      summary:
        'Inside-and-out reset to keep well-kept daily drivers clean, fresh, and protected.',
      includedSteps: [
        'Crevice air blowout, deep vacuum & dry-vapor steam on vents and cupholders',
        'Gentle leather wipe-down (zero grease) & streak-free glass',
        'Foam pre-wash, hand wash, wheel-barrel scrub & glossy sealant',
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
      id: 'full-restoration',
      code: 'TIER 02',
      name: 'Full Restoration Detail',
      recommended: true,
      recommendedLabel: 'Most Chosen',
      turnaround: '5–7 hrs',
      summary:
        'Heated carpet extraction and deep leather cleaning paired with a single-stage machine gloss polish.',
      includedSteps: [
        'Full dry-vapor steam across seats, seatbelts, console & switches',
        'Hot-water carpet extraction plus deep leather cleaning & conditioning',
        'Iron decon, clay treatment, 1-step machine polish & 6-month sealant',
      ],
      basePrice: {
        sedan: 240,
        midsize: 275,
        fullsize: 315,
        exotic: null,
      },
      customNote: 'Quoted after walkaround',
      ctaLabel: 'Select & Estimate',
      formValue: 'Full Restoration Detail',
    },
    {
      id: 'paint-correction-ceramic',
      code: 'TIER 03',
      name: 'Paint Correction & Ceramic Coating',
      turnaround: '1–3 days',
      summary:
        'Clear-coat polishing to remove tunnel-wash swirls and water spots, sealed indoors with multi-year ceramic.',
      includedSteps: [
        'Panel paint-depth checks before machine compounding or polishing',
        '1-stage or 2-stage polishing plus solvent wipe to confirm true swirl removal',
        'Indoor-cured multi-year ceramic built for harsh North Texas sun',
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
      note: 'Deep agitation & extraction from carpets and cargo',
      minAdd: 50,
      maxAdd: 75,
    },
    {
      id: 'spills-odor',
      label: 'Kid Spills / Deep Odor Steam',
      note: 'Enzyme spotter & hot extraction for food or coffee',
      minAdd: 65,
      maxAdd: 95,
    },
    {
      id: 'sap-tar',
      label: 'Tree Sap / Heavy Tar Decon',
      note: 'Safe solvent removal along hood, roof & rockers',
      minAdd: 40,
      maxAdd: 55,
    },
    {
      id: 'engine-bay',
      label: 'Engine Bay Clean & Dress',
      note: 'Covered rinse, brush degreasing & dry satin finish',
      minAdd: 60,
      maxAdd: 60,
    },
  ],
  disciplinesSection: {
    label: 'Bay Specialties',
    heading: 'Two Specialties Under One Bright Plano Roof',
    subheading:
      'No greasy sprays or temporary paint fillers. See what happens inside our bay.',
    promiseBar: '3–7 hr interior & full-detail turnaround · Indoor bay · Walkaround handover',
  },
  disciplines: [
    {
      id: 'interior',
      code: '01',
      tabLabel: 'Interior Cabin',
      heading: 'Sanitized, Extracted & Factory-Matte. Never Greasy.',
      intro:
        'Shiny dash sprays trap dust and leave steering wheels slick. We lift body oils, jeans dye, and grit so your cabin smells neutral and feels fresh.',
      calloutTitle: 'No Silicone Dressing Policy',
      calloutBody:
        'Dashboards, door panels, and seats get water-based UV care that dries clean and natural.',
      promiseBar: '3–7 hr interior & full-detail turnaround · Indoor bay · Walkaround handover',
      imageSrc: '/images/proof-steam-detail.webp',
      imageAlt:
        'Detail technician in teal nitrile gloves using a dry-vapor steam nozzle and soft boar-hair brush along luxury dashboard vents and leather stitching',
      imageCaption: 'DRY-VAPOR STEAM & CREVICE CLEANING',
      steps: [
        {
          title: 'Air Blowout & Deep Vacuum',
          detail: 'Clears grit from seat rails, grilles, and tracks before moisture enters.',
        },
        {
          title: 'Dry-Vapor Steam Sanitization',
          detail: 'Lifts sticky cupholders, switch oils, and vent dust without soaking electronics.',
        },
        {
          title: 'Heated Carpet & Seat Extraction',
          detail: 'Hot-water rinsing and enzyme spotters pull coffee, mud, and stains from fabric.',
        },
        {
          title: 'Gentle Leather Care & UV Seal',
          detail: 'Removes glossy body oils and denim dye, restoring soft natural leather.',
        },
      ],
    },
    {
      id: 'exterior',
      code: '02',
      tabLabel: 'Exterior Paint',
      heading: 'Clear-Coat Polishing Built for North Texas Heat',
      intro:
        'Brush car washes and intense Texas sun dull bare paint fast. We remove iron fallout before claying and polish away swirls under bright indoor bay lamps.',
      calloutTitle: 'Zero Glaze Fillers',
      calloutBody:
        'Every polished panel gets a clean solvent wipe, so removed swirls stay gone after washes.',
      promiseBar: 'Same-day polish to 1–3 day indoor ceramic cure · Walkaround handover',
      imageSrc: '/images/discipline-paint-polish.webp',
      imageAlt:
        'Detail technician in dark-teal nitrile gloves operating a dual-action machine polisher on a deep midnight-blue luxury SUV fender inside a bright white detailing bay',
      imageCaption: 'DUAL-ACTION MACHINE POLISHING & CERAMIC PREP',
      steps: [
        {
          title: 'Gentle Pre-Wash & Iron Removal',
          detail: 'Dissolves brake dust and rail grime chemically before wash mitts touch paint.',
        },
        {
          title: 'Wheel-Barrel, Caliper & Jamb Scrub',
          detail: 'Dedicated barrel brushes clean behind spokes, finished with dry satin tire care.',
        },
        {
          title: 'Matched Machine Polishing',
          detail: 'Pad and polish combos tailored to your paint hardness for clear depth.',
        },
        {
          title: 'Indoor-Cured Ceramic & Sealant',
          detail: 'Cured indoors away from wind and pollen for durable water beading and UV defense.',
        },
      ],
    },
  ],
  resultsSection: {
    label: 'Before & After',
    heading: 'Interior Recovery & Paint Clarity Side by Side',
    subheading:
      'Toggle before and after to compare typical interior and paint restoration benchmarks.',
    lightingNote: "Typical Plano cabin & paint standards — ask for your vehicle's photos at pickup",
  },
  results: [
    {
      id: 'interior-bolster-carpet',
      surfaceTag: 'INTERIOR',
      title: 'Denim Transfer & Coffee Extraction',
      vehicleLabel: 'Midsize SUV · Tan Leather Cabin',
      packageUsed: 'Full Restoration Detail + Odor Steam',
      turnaround: '6 hrs',
      problemNote: 'Blue jeans dye on bolster, dusty console seams, and set coffee stains.',
      outcomeNote: 'Clean leather tone restored, seams steamed out, carpet cleanly extracted.',
      beforeImage: '/images/proof-interior-before.webp',
      beforeAlt: 'Before restoration: tan luxury SUV leather seat bolster darkened with denim transfer, dusty console seams, and stained carpet',
      afterImage: '/images/proof-interior-after.webp',
      afterAlt: 'After Detail Doctor restoration: spotless clean tan leather seat bolster, dust-free center console, and clean extracted carpet',
    },
    {
      id: 'paint-swirl-leveling',
      surfaceTag: 'EXTERIOR',
      title: 'Tunnel-Wash Swirl & Haze Removal',
      vehicleLabel: 'Midnight-Blue SUV · Hood & Fenders',
      packageUsed: '2-Stage Paint Correction + Ceramic',
      turnaround: '2 days',
      problemNote: 'Dense car-wash swirl marks dulling dark blue paint under bay lights.',
      outcomeNote: 'Over 90% of swirls removed without fillers, locked under multi-year ceramic.',
      beforeImage: '/images/proof-paint-before.webp',
      beforeAlt: 'Before paint correction: deep midnight-blue SUV hood showing dense circular car-wash swirl marks under white bay light',
      afterImage: '/images/proof-paint-after.webp',
      afterAlt: 'After 2-stage paint correction: crystal-clear midnight-blue SUV hood with crisp mirror reflection and clear metallic flake',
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
      service: 'Full Restoration Detail',
      rating: 5,
      text: 'Dropped off on P Ave before work and picked up on time at 4:30. Opened the door to a clean, neutral cabin with no heavy pine spray or slick steering wheel.',
    },
    {
      author: 'Gregory W.',
      city: 'Frisco, TX',
      vehicle: '2023 Lexus GX 460',
      service: 'Paint Correction & Ceramic',
      rating: 5,
      text: 'Straightforward from the first text. They showed me under the bay lights what a single-stage polish could fix versus two stages, quoted fairly, and finished right on time.',
    },
    {
      author: 'Claire D.',
      city: 'Richardson, TX',
      vehicle: '2024 BMW M340i',
      service: 'Essential Maintenance Detail',
      rating: 5,
      text: 'The online sedan estimate matched what I paid at pickup. Even the trunk seals, fuel door, and rear seat tracks were spotless. Cleanest detail bay I have used in Plano.',
    },
  ],
  faqSection: {
    heading: 'Booking, Cabin Care & Texas Sun Questions',
    subheading:
      'Pick a topic for straight answers before booking your Downtown Plano slot.',
  },
  faqCategories: [
    {
      id: 'appointments',
      label: 'Appointments & Bay',
      items: [
        {
          question: 'Do you offer mobile detailing, or do I drop off in Downtown Plano?',
          answer:
            'Every appointment happens indoors at 1705 P Ave, Plano, TX 75074. A dust-controlled bay with heated extractors, proper lighting, and curing space beats a windy driveway every time.',
        },
        {
          question: 'How long does an appointment take, and how do I schedule?',
          answer:
            'Essential Details take 3–4 hours, Full Restorations take 5–7 hours, and ceramic jobs take 1–3 days. Submit the estimate form below or text (469) 342-4675 Mon–Sat, 8 AM – 6 PM.',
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
            'No. We skip silicone gloss dressings. Leather is cleaned with gentle foam and conditioned to a dry, factory-matte finish that stays clean longer and never rubs off on clothes.',
        },
        {
          question: 'Can you remove heavy dog hair, spilled coffee, or lingering cabin odors?',
          answer:
            'Yes. Toggle Pet Hair or Kid Spills above so we reserve extra bay time. We pair compressed air, enzyme spotters, and dry-vapor steam to remove odors instead of masking them.',
        },
      ],
    },
    {
      id: 'paint',
      label: 'Paint & Texas Sun',
      items: [
        {
          question: 'Why does ceramic coating help so much in North Texas weather?',
          answer:
            'Hot Texas summers, intense UV rays, and hard sprinkler water dull bare paint quickly. An indoor-cured ceramic layer resists UV fade, bug splatter, and mineral spots while making washes easier.',
        },
        {
          question: 'Do I need polishing first, and how should I wash afterward?',
          answer:
            'At least a light one-step polish is needed so ceramic locks in clear paint. Afterward, wait 7 days before washing, skip bristle tunnel washes, and stick to hand or touchless washes.',
        },
      ],
    },
  ],
  wizard: {
    label: 'Downtown Plano Estimate',
    heading: 'Build Your 3-Step Bay Estimate',
    subheading:
      'Pick your vehicle size, note any stains or swirls, and choose a drop-off window. No deposit required.',
    photoTextNote:
      'Have stain or swirl photos? Text them straight to (469) 342-4675 after submitting.',
    extraPackageOption: {
      id: 'not-sure',
      name: 'Not Sure (Recommend at Walkaround)',
      formValue: 'Not Sure (Recommend at Walkaround)',
      note: 'Tell us what bothers you most and we will advise the right tier in person.',
    },
    dropOffWindows: [
      'Weekday Morning (8:00 – 10:30 AM)',
      'Weekday Afternoon Drop-Off (1:00 – 4:00 PM · Next-Day Pickup)',
      'Saturday Morning (8:00 – 10:00 AM)',
      'Flexible (Next Open Bay)',
    ],
    dropOffOptionsByTier: {
      'essential-maintenance': {
        windows: [
          'Weekday Morning (8:00 – 11:00 AM)',
          'Weekday Midday (12:00 – 2:00 PM)',
          'Saturday Morning (8:00 AM – 12:00 PM)',
          'Flexible (Next Open Bay)',
        ],
        helper:
          '3–4 hr bay window — morning, midday, and Saturday slots finish same day before our 6:00\u00A0PM close.',
      },
      'full-restoration': {
        windows: [
          'Weekday Morning (8:00 – 10:30 AM)',
          'Weekday Afternoon Drop-Off (1:00 – 4:00 PM · Next-Day Pickup)',
          'Saturday Morning (8:00 – 10:00 AM)',
          'Flexible (Next Open Bay)',
        ],
        helper:
          '5–7 hr bay window — morning drop-offs finish same day before 6:00\u00A0PM; afternoon drop-offs stay secure indoors for next-day pickup.',
      },
      'paint-correction-ceramic': {
        windows: [
          'Weekday Morning Drop-Off (8:00 – 11:00 AM · Multi-Day Bay Hold)',
          'Weekday Afternoon Drop-Off (1:00 – 4:00 PM · Next-Morning Start)',
          'Saturday Morning Drop-Off (8:00 AM – 12:00 PM)',
          'Flexible (Next Open Bay)',
        ],
        helper:
          'Multi-day indoor bay hold (1–3 days) — afternoon drop-offs stay secure indoors and begin polishing and curing the next morning.',
      },
      'not-sure': {
        windows: [
          'Weekday Morning Drop-Off (8:00 – 11:00 AM · Multi-Day Bay Hold)',
          'Weekday Afternoon Drop-Off (1:00 – 4:00 PM · Next-Morning Start)',
          'Saturday Morning Drop-Off (8:00 AM – 12:00 PM)',
          'Flexible (Next Open Bay)',
        ],
        helper:
          'Multi-day indoor bay hold available when needed — we confirm same-day or multi-day turnaround during your 15-minute walkaround.',
      },
    },
    namePlaceholder: 'Your full name',
    contactPlaceholder: '(469) 555-0184 or email@domain.com',
    vehiclePlaceholder: 'e.g., 2023 Porsche Macan / 2022 Ford F-150',
    notesPlaceholder:
      'Share paint color, cabin wear (pet hair, spills, leather scuffs), or swirl concerns...',
    submitLabel: 'Request Downtown Plano Estimate',
    submittingLabel: 'Sending estimate request…',
    successTitle: 'Downtown Plano Estimate Request Received',
    successBody:
      'Expect a text or call within 2 business hours during Mon–Sat 8:00\u00A0AM\u00A0–\u00A06:00\u00A0PM with confirmed pricing and bay availability.',
  },
  seo: {
    title: 'Detail Doctor | Auto Detailing & Paint Restoration in Plano, TX',
    description:
      'Interior restoration, dry-vapor steam sanitization, paint correction, and ceramic coatings in Downtown Plano, TX (1705 P Ave). 5.0★ Google rated. By appointment Mon–Sat.',
    siteUrl: 'https://detail-doctor.v3.cardetailing.hwaqar.me',
    ogImage: '/images/hero-exterior.webp',
  },
};

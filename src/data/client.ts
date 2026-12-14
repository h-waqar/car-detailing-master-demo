export type VehicleSize = 'sedan' | 'suv';

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface ServicePackage {
  id: string;
  index: string;
  name: string;
  recommended?: boolean;
  recommendedLabel?: string;
  summary: string;
  highlights: string[];
  pricing: {
    sedan: string;
    suv: string;
    isCustom?: boolean;
    sublabel?: string;
  };
  ctaText: string;
  formValue: string;
}

export interface ProofSpecRow {
  label: string;
  value: string;
  accent?: boolean;
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  vehicle: string;
  service: string;
  featured?: boolean;
}

export interface ReviewItem {
  author: string;
  location: string;
  vehicle: string;
  rating: number;
  text: string;
  dateLabel: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ClientConfig {
  businessName: string;
  shortLocationTag: string;
  positioning: string;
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
  openingHoursSchema: string[];
  phoneDisplay: string;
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
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    imageSrc: string;
    imageAlt: string;
    imageCaption: string;
    imageFigureCode: string;
    metrics: HeroMetric[];
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    sizeLabels: Record<VehicleSize, string>;
    disclaimer: string;
  };
  services: ServicePackage[];
  beforeAfter: {
    eyebrow: string;
    heading: string;
    body: string;
    beforeImage: string;
    afterImage: string;
    beforeLabel: string;
    afterLabel: string;
    caption: string;
    specs: ProofSpecRow[];
  };
  processSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  processSteps: ProcessStep[];
  gallerySection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    archiveNote: string;
  };
  gallery: GalleryItem[];
  reviewsSection: {
    eyebrow: string;
    heading: string;
    summaryBadge: string;
  };
  reviews: ReviewItem[];
  faqSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  faqs: FAQItem[];
  quoteForm: {
    eyebrow: string;
    heading: string;
    subheading: string;
    directCallLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    vehicleLabel: string;
    vehiclePlaceholder: string;
    serviceLabel: string;
    extraServiceOptions: string[];
    submitLabel: string;
    submittingLabel: string;
    trustNotes: string[];
    successHeading: string;
    successSubheading: string;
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
  shortLocationTag: 'PLANO, TX',
  positioning:
    'Clinical, precision auto detailing & paint restoration — zero shortcuts, surgical attention to interior and exterior surfaces.',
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
  hoursShort: 'Mon–Sat: 8:00 AM – 6:00 PM (By Appointment)',
  openingHoursSchema: ['Mo-Sa 08:00-18:00'],
  phoneDisplay: '(469) 342-4675',
  phoneHref: 'tel:+14693424675',
  email: 'freshair349@gmail.com',
  emailHref: 'mailto:freshair349@gmail.com',
  googleRating: '5.0',
  reviewCount: 20,
  reviewCountDisplay: '20+',
  demoMode: true,
  web3formsKey: 'DEMO_MODE',
  navLinks: [
    { label: 'Packages', href: '#packages' },
    { label: 'Results', href: '#results' },
    { label: 'Process', href: '#process' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
  ],
  hero: {
    eyebrow: 'DOWNTOWN PLANO STUDIO · 5.0★ GOOGLE RATED',
    headline: 'Clinical Paint Care & Interior Restoration.',
    subheadline:
      'Zero shortcuts. Surgical decontamination, machine paint restoration, and ceramic protection for drivers across Plano and North Dallas — strictly by appointment.',
    primaryCtaLabel: 'Get Exact Quote',
    secondaryCtaLabel: 'Call (469) 342-4675',
    imageSrc: '/images/hero.webp',
    imageAlt:
      'Jet-black sports coupe under calibrated linear inspection lighting after paint correction and ceramic protection at Detail Doctor in Plano, TX',
    imageCaption: 'PAINT CORRECTION & CERAMIC PROTECTION — PLANO, TX',
    imageFigureCode: 'FIG. 01',
    metrics: [
      { value: '5.0★', label: 'Rating' },
      { value: '20+', label: 'Reviews' },
      { value: '100%', label: 'By Appointment' },
    ],
  },
  servicesSection: {
    eyebrow: '01 / SERVICE MENU',
    heading: 'Structured Packages. Transparent Starting Rates.',
    subheading:
      'Toggle your vehicle class to inspect accurate baseline estimates before scheduling your Downtown Plano appointment.',
    sizeLabels: {
      sedan: 'Coupe / Sedan',
      suv: 'SUV / Truck',
    },
    disclaimer:
      'Final pricing is confirmed during your walkaround inspection based on paint condition, interior wear, and vehicle size.',
  },
  services: [
    {
      id: 'essential-maintenance',
      index: '01',
      name: 'Essential Maintenance Detail',
      summary:
        'Disciplined interior and exterior reset engineered to keep daily drivers crisp, sanitized, and shielded against road grime.',
      highlights: [
        'Interior vacuum',
        'Steam sanitize',
        'Leather wipe-down',
        'Foam decon wash',
        'Wheel barrels',
        'SiO2 topper',
      ],
      pricing: {
        sedan: 'Est. $170',
        suv: 'Est. $210',
      },
      ctaText: 'Select Package',
      formValue: 'Essential Maintenance Detail',
    },
    {
      id: 'full-clinical-restoration',
      index: '02',
      name: 'Full Clinical Restoration',
      recommended: true,
      recommendedLabel: 'RECOMMENDED',
      summary:
        'Comprehensive deep-cabin extraction paired with chemical paint decontamination and single-stage gloss renewal.',
      highlights: [
        'Deep interior extraction',
        'Carpet & fabric shampoo',
        'Clay bar & iron decon',
        '1-step gloss enhancement',
        '6-month polymer sealant',
      ],
      pricing: {
        sedan: 'Est. $240',
        suv: 'Est. $290',
      },
      ctaText: 'Select Package',
      formValue: 'Full Clinical Restoration',
    },
    {
      id: 'paint-correction-ceramic',
      index: '03',
      name: 'Paint Correction & Ceramic Coating',
      summary:
        'Multi-stage swirl removal under calibrated inspection lighting paired with multi-year hydrophobic ceramic protection tailored for Texas UV heat.',
      highlights: [
        'Multi-stage swirl removal',
        'Inspection-lit paint leveling',
        'Multi-year hydrophobic ceramic',
        'Engineered for Texas UV heat',
      ],
      pricing: {
        sedan: 'Custom Quote',
        suv: 'Custom Quote',
        isCustom: true,
        sublabel: 'Free Paint Inspection',
      },
      ctaText: 'Select Package',
      formValue: 'Paint Correction & Ceramic Coating',
    },
  ],
  beforeAfter: {
    eyebrow: '02 / MEASURED RESULTS',
    heading: 'Eliminate Swirls & Haze — Never Mask Them.',
    body: 'Automatic tunnel washes and harsh dealership prep leave micro-marring that scatters light and dulls factory clear coat. Under high-CRI inspection lamps, Detail Doctor systematically levels clear-coat defects via controlled multi-stage machine polishing, then locks in crisp optical clarity with ceramic protection.',
    beforeImage: '/images/before-paint.webp',
    afterImage: '/images/after-paint.webp',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
    caption: 'DRAG HANDLE TO COMPARE UNCORRECTED SWIRL HAZE VS. TWO-STAGE MACHINE REFINEMENT',
    specs: [
      { label: 'INSPECTION', value: '2-STAGE MACHINE POLISH' },
      { label: 'DEFECT REMOVAL', value: '85–95% SWIRLS' },
      { label: 'FINISH', value: 'CERAMIC SEALED', accent: true },
    ],
  },
  processSection: {
    eyebrow: '03 / CLINICAL PROCESS',
    heading: 'Four Stages. Zero Shortcuts.',
    subheading:
      'Every vehicle booked at our Downtown Plano studio moves through the same documented workflow — no rushed assembly-line detailing.',
  },
  processSteps: [
    {
      number: '01',
      phase: 'DIAGNOSIS',
      title: 'Inspection & Paint Reading',
      description:
        'We inspect paintwork under calibrated lighting and review interior surfaces with you to align on realistic, clearcoat-safe outcomes.',
    },
    {
      number: '02',
      phase: 'DECONTAMINATION',
      title: 'Safe Decontamination',
      description:
        'pH-neutral snow foam pre-wash, iron fallout dissolution, clay bar treatment, and meticulous wheel-barrel and jamb cleaning.',
    },
    {
      number: '03',
      phase: 'RESTORATION',
      title: 'Precision Correction & Interior',
      description:
        'Controlled DA machine polishing, deep steam sanitization, fabric extraction, and OEM-matte leather conditioning down to every seam.',
    },
    {
      number: '04',
      phase: 'HANDOVER',
      title: 'Final Walkaround',
      description:
        'Panel-by-panel review under inspection lighting before pickup, paired with straightforward maintenance care guidance.',
    },
  ],
  gallerySection: {
    eyebrow: '04 / STUDIO ARCHIVE',
    heading: 'Optical Depth & Surface Precision.',
    subheading:
      'Representative finishes showing clear-coat refinement, matte-safe sealing, and meticulous surface preparation.',
    archiveNote: 'DOWNTOWN PLANO · BY APPOINTMENT',
  },
  gallery: [
    {
      src: '/images/gallery-1.webp',
      alt: 'Jet-black Porsche 911 GT3 RS under linear studio inspection lighting following multi-stage paint correction and ceramic coating',
      vehicle: 'Porsche 911 GT3 RS',
      service: 'Multi-Stage Correction & Ceramic',
      featured: true,
    },
    {
      src: '/images/gallery-2.webp',
      alt: 'Technician in nitrile gloves performing precision front-fender surface preparation on a graphite Mercedes-AMG GT',
      vehicle: 'Mercedes-AMG GT',
      service: 'Surface Prep & Paint Protection',
    },
    {
      src: '/images/gallery-3.webp',
      alt: 'Dual-action machine polishing under handheld inspection lighting on a black Ferrari 296 GTB front fender',
      vehicle: 'Ferrari 296 GTB',
      service: '2-Stage Machine Correction',
    },
    {
      src: '/images/gallery-4.webp',
      alt: 'Jet-black Porsche Taycan rear quarter reflecting overhead studio LEDs after hydrophobic ceramic sealing',
      vehicle: 'Porsche Taycan',
      service: 'Gloss Enhancement & Ceramic',
    },
    {
      src: '/images/gallery-5.webp',
      alt: 'Satin-black BMW M3 Competition sealed with matte-safe ceramic protection inside controlled lighting bay',
      vehicle: 'BMW M3 Competition',
      service: 'Matte-Safe Ceramic Seal',
    },
  ],
  reviewsSection: {
    eyebrow: '05 / VERIFIED CLIENT FEEDBACK',
    heading: '5.0★ Rated Across Plano & North Dallas.',
    summaryBadge: '5.0★ · 20+ VERIFIED GOOGLE REVIEWS',
  },
  reviews: [
    {
      author: 'Daniel M.',
      location: 'Plano, TX',
      vehicle: '2023 Porsche Macan S',
      rating: 5,
      text: 'Zero shortcuts is the right way to describe Detail Doctor. Dropped off my Macan near Downtown Plano for a Full Clinical Restoration — every vent, leather seam, and wheel barrel came back spotless.',
      dateLabel: 'Verified Google Review',
    },
    {
      author: 'Rachel K.',
      location: 'Frisco, TX',
      vehicle: '2022 Lexus GX 460',
      rating: 5,
      text: 'Two years of automatic washes left heavy swirl haze across our black paint. After paint correction and ceramic coating, the finish has crisp mirror depth again and North Texas highway bugs rinse right off.',
      dateLabel: 'Verified Google Review',
    },
    {
      author: 'Trevor H.',
      location: 'Richardson, TX',
      vehicle: '2024 BMW M340i',
      rating: 5,
      text: 'Clear upfront estimate, easy appointment scheduling, and surgical attention to both interior trim and clear coat. Easily the most thorough detail work I have found in North Dallas.',
      dateLabel: 'Verified Google Review',
    },
  ],
  faqSection: {
    eyebrow: '06 / FREQUENTLY ASKED',
    heading: 'Clear Answers Before You Book.',
    subheading:
      'Straightforward details on appointments, our Downtown Plano studio, turnaround times, and North Texas UV care.',
  },
  faqs: [
    {
      question: 'How do I book an appointment with Detail Doctor?',
      answer:
        'We operate strictly by appointment Monday through Saturday from 8:00 AM to 6:00 PM (closed Sundays) so every vehicle receives undivided bay time. Submit the quote form below or call/text (469) 342-4675 with your vehicle details, and we will confirm your estimate and open drop-off slot.',
    },
    {
      question: 'Do you offer mobile detailing, or do I drop off in Downtown Plano?',
      answer:
        'All services are performed at our studio located at 1705 P Ave, Plano, TX 75074 in Downtown Plano. Working in a controlled environment with calibrated inspection lighting, dedicated extraction equipment, and clean curing space ensures clinical results that driveway mobile setups cannot match.',
    },
    {
      question: 'How long will my vehicle need to stay at the studio?',
      answer:
        'An Essential Maintenance Detail typically takes 3 to 4 hours, while a Full Clinical Restoration requires 5 to 7 hours for thorough extraction and gloss enhancement. Multi-Stage Paint Correction & Ceramic Coating appointments generally span 1 to 3 days to allow proper defect leveling and indoor cure time.',
    },
    {
      question: 'How does ceramic coating protect against Texas sun and heat?',
      answer:
        'Harsh North Texas UV radiation and 100°F+ summers rapidly oxidize unprotected clear coat, fading depth and baking bug splatter into the front bumper. A professionally cured hydrophobic ceramic coating bonds to your clear coat, blocking UV degradation and making routine maintenance washes effortless.',
    },
    {
      question: 'How accurate are the online Coupe/Sedan and SUV/Truck starting estimates?',
      answer:
        'Our menu estimates represent typical condition for standard passenger vehicles. Every appointment begins with a transparent walkaround at drop-off—if your interior requires heavy pet-hair or stain extraction, or your paint needs extra correction stages, we confirm exact pricing before starting.',
    },
  ],
  quoteForm: {
    eyebrow: '07 / REQUEST AN ESTIMATE',
    heading: 'Get Your Exact Plano Quote.',
    subheading:
      'Share your vehicle and preferred package for a transparent, pressure-free estimate and open Downtown Plano appointment times.',
    directCallLabel: 'Call / Text (469) 342-4675',
    nameLabel: 'Full Name',
    namePlaceholder: 'Jordan Ellis',
    contactLabel: 'Phone or Email',
    contactPlaceholder: '(469) 555-0192 or email@domain.com',
    vehicleLabel: 'Vehicle Year, Make & Model',
    vehiclePlaceholder: 'e.g., 2023 Porsche Macan / Ford F-150',
    serviceLabel: 'Service Package',
    extraServiceOptions: ['Not Sure — Recommend During Inspection'],
    submitLabel: 'Request Exact Estimate',
    submittingLabel: 'Confirming Request...',
    trustNotes: [
      'Upfront condition-based pricing',
      '100% by appointment in Downtown Plano',
      'Zero upsell pressure',
    ],
    successHeading: 'Estimate Request Confirmed',
    successSubheading: 'We will follow up shortly with pricing & availability.',
    successBody:
      'Thank you for contacting Detail Doctor in Plano. Need a faster answer? Call or text (469) 342-4675 during studio hours (Mon–Sat, 8:00 AM – 6:00 PM).',
  },
  seo: {
    title: 'Detail Doctor | Clinical Auto Detailing & Paint Restoration, Plano TX',
    description:
      'Clinical precision auto detailing, interior restoration, paint correction, and ceramic coatings in Downtown Plano, TX. 5.0★ Google rated (20+ reviews). By appointment Mon–Sat.',
    siteUrl: 'https://detail-doctor.cardetailing.hwaqar.me',
    ogImage: '/images/hero.webp',
  },
};

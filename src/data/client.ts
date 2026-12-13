export interface NavItem {
  label: string;
  href: string;
}

export interface DisciplineMeta {
  label: string;
  value: string;
}

export interface DisciplineItem {
  id: 'wraps' | 'correction' | 'detail';
  index: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  quoteBadge: string;
  description: string;
  specs: string[];
  ctaLabel: string;
  /** Quote form service pills to pre-select when user clicks Quote This Service */
  quoteServices: string[];
  imageSrc: string;
  imageAlt: string;
  imageCode: string;
  metadata: [DisciplineMeta, DisciplineMeta, DisciplineMeta];
}

export interface BeforeAfterSpec {
  label: string;
  value: string;
  accent?: boolean;
}

export interface ProofRow {
  number: string;
  title: string;
  description: string;
}

export interface ReviewItem {
  author: string;
  city: string;
  vehicle: string;
  serviceTag: string;
  rating: number;
  text: string;
}

export interface BuildItem {
  code: string;
  disciplineTag: string;
  vehicle: string;
  src: string;
  alt: string;
  featured?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClientConfig {
  businessName: string;
  shortCityTag: string;
  positioning: string;
  city: string;
  state: string;
  address: string;
  streetAddress: string;
  postalCode: string;
  coordinatesLabel: string;
  latitude: number;
  longitude: number;
  googleMapsUrl: string;
  serviceAreas: string[];
  hoursDisplay: string;
  phoneDisplay: string;
  phoneHref: string;
  googleRating: string;
  reviewCount: number;
  reviewCountDisplay: string;
  demoMode: boolean;
  web3formsKey: string;
  navLinks: NavItem[];
  headerCtaLabel: string;
  hero: {
    specStrip: {
      coords: string;
      address: string;
      rating: string;
    };
    bayTag: string;
    headlineLines: [string, string];
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    footnote: string;
    imageSrc: string;
    imageAlt: string;
  };
  disciplinesSection: {
    eyebrow: string;
    heading: string;
    aside: string;
  };
  disciplines: DisciplineItem[];
  beforeAfter: {
    eyebrow: string;
    heading: string;
    body: string;
    beforeImage: string;
    afterImage: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    specs: BeforeAfterSpec[];
  };
  whySection: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  whyRows: ProofRow[];
  reviewsSection: {
    eyebrow: string;
    heading: string;
    statHeadline: string;
    statSubline: string;
  };
  reviews: ReviewItem[];
  buildsSection: {
    eyebrow: string;
    heading: string;
    stamp: string;
  };
  builds: BuildItem[];
  faqSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    directCallPrompt: string;
  };
  faqs: FAQItem[];
  quoteForm: {
    eyebrow: string;
    heading: string;
    subheading: string;
    callCtaLabel: string;
    callCtaSub: string;
    serviceOptions: string[];
    vehicleTypeOptions: string[];
    defaultService: string;
    defaultVehicleType: string;
    submitLabel: string;
    submittingLabel: string;
    trustNotes: string[];
    successEyebrow: string;
    successHeading: string;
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
  businessName: 'DGN Garage',
  shortCityTag: 'GARLAND, TX',
  positioning:
    'Studio auto detailing, custom vinyl color-change wraps, paint correction, and ceramic protection built for enthusiasts in Garland & DFW.',
  city: 'Garland',
  state: 'TX',
  address: '907 S Jupiter Rd, Garland, TX 75042',
  streetAddress: '907 S Jupiter Rd',
  postalCode: '75042',
  coordinatesLabel: '32.9045° N, 96.6834° W',
  latitude: 32.9045,
  longitude: -96.6834,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=907+S+Jupiter+Rd,+Garland,+TX+75042',
  serviceAreas: ['Garland', 'Richardson', 'Sachse', 'Rowlett', 'Plano', 'East Dallas'],
  hoursDisplay: 'Mon–Sat: By Appointment (Call / Text for Bay Availability) | Sun: Closed',
  phoneDisplay: '(609) 920-3703',
  phoneHref: 'tel:+16099203703',
  googleRating: '5.0',
  reviewCount: 18,
  reviewCountDisplay: '18+',
  demoMode: true,
  web3formsKey: 'DEMO_MODE',
  navLinks: [
    { label: 'DISCIPLINES', href: '#disciplines' },
    { label: 'TRANSFORMATION', href: '#transformation' },
    { label: 'BUILDS', href: '#builds' },
    { label: 'REVIEWS', href: '#reviews' },
    { label: 'QUOTE', href: '#quote' },
  ],
  headerCtaLabel: 'BOOK A BAY',
  hero: {
    specStrip: {
      coords: '32.9045° N, 96.6834° W',
      address: '907 S JUPITER RD, GARLAND',
      rating: '5.0★ GOOGLE RATED',
    },
    bayTag: 'DGN GARAGE // CUSTOM WRAP & DETAIL STUDIO',
    headlineLines: ['WRAPS. CORRECTION.', 'ZERO COMPROMISE.'],
    subheadline:
      'Custom color-change vinyl wraps, multi-stage paint correction, and ceramic protection built for enthusiasts in Garland & DFW.',
    primaryCtaLabel: 'Request Build Quote',
    secondaryCtaLabel: 'Call / Text (609) 920-3703',
    footnote: 'BY APPOINTMENT MON–SAT · 18+ VERIFIED 5.0★ GOOGLE REVIEWS',
    imageSrc: '/images/hero.webp',
    imageAlt:
      'Jet-black Porsche 911 GT3 inside a matte-dark studio bay under linear overhead inspection lighting at DGN Garage in Garland, TX',
  },
  disciplinesSection: {
    eyebrow: 'SPEC 01 // BAY CAPABILITIES',
    heading: 'STUDIO DISCIPLINES',
    aside:
      'Three focused studio disciplines executed under one roof in Garland — zero volume rush, quoted accurately to your vehicle.',
  },
  disciplines: [
    {
      id: 'wraps',
      index: '01',
      tabLabel: '01 / CUSTOM VINYL WRAPS',
      eyebrow: 'DISCIPLINE 01 // COLOR CHANGE & TRIM ACCENTS',
      title: 'CUSTOM VINYL WRAPS',
      quoteBadge: 'CUSTOM QUOTE',
      description:
        'Full color-change wraps in satin, matte, or deep gloss cast films alongside clean chrome deletes, roof wraps, and trim accents. Trim and hardware are safely removed where required for tucked, paint-like edges.',
      specs: [
        'Full color-change wraps in gloss, satin, or stealth matte films',
        'Chrome deletes, gloss-black roofs, mirror caps & trim accents',
        'Panel-removed precision with deeply tucked seams & zero knife-on-paint shortcuts',
        'Post-heated tension relief and panel-by-panel bay inspection before delivery',
      ],
      ctaLabel: 'Quote This Service',
      quoteServices: ['Vinyl Wrap'],
      imageSrc: '/images/gallery-2.webp',
      imageAlt:
        'Technician in black nitrile gloves squeegeeing automotive film across a metallic grey Mercedes-AMG GT front fender under studio lights',
      imageCode: 'BAY SPEC // WRAP INSTALL',
      metadata: [
        { label: 'TYPICAL BAY TIME', value: '3–5 DAYS' },
        { label: 'FINISH GRADE', value: 'TUCKED SEAM' },
        { label: 'BOOKING TYPE', value: 'BY APPOINTMENT' },
      ],
    },
    {
      id: 'correction',
      index: '02',
      tabLabel: '02 / PAINT CORRECTION & CERAMIC',
      eyebrow: 'DISCIPLINE 02 // OPTICAL LEVELING & UV SHIELD',
      title: 'PAINT CORRECTION & CERAMIC',
      quoteBadge: 'CUSTOM QUOTE',
      description:
        'Multi-stage machine compounding and jeweling polish to eliminate swirl haze, oxidation, and wash marring — locked in with multi-year hydrophobic ceramic protection built to withstand brutal Texas sun.',
      specs: [
        'Multi-stage swirl, micro-marring & wash-scratch removal under high-CRI lamps',
        'Fine jeweling polish pass for razor-sharp metallic pop and mirror clarity',
        'Multi-year hydrophobic ceramic coating engineered for North Texas UV & heat',
        'Controlled indoor curing inside our Garland bay before vehicle handover',
      ],
      ctaLabel: 'Quote This Service',
      quoteServices: ['Paint Correction', 'Ceramic Coating'],
      imageSrc: '/images/gallery-3.webp',
      imageAlt:
        'Detail technician operating a dual-action machine polisher under handheld inspection lighting on a jet-black Ferrari 296 GTB fender',
      imageCode: 'BAY SPEC // MACHINE CORRECTION',
      metadata: [
        { label: 'TYPICAL BAY TIME', value: '1–3 DAYS' },
        { label: 'FINISH GRADE', value: 'OPTICAL GLOSS' },
        { label: 'BOOKING TYPE', value: 'BY APPOINTMENT' },
      ],
    },
    {
      id: 'detail',
      index: '03',
      tabLabel: '03 / FULL STUDIO DETAIL',
      eyebrow: 'DISCIPLINE 03 // CABIN & EXTERIOR RESET',
      title: 'FULL STUDIO DETAIL',
      quoteBadge: 'CUSTOM QUOTE',
      description:
        'A thorough, methodical interior and exterior studio reset covering deep steam sanitization, OEM-matte leather conditioning, wheel-barrel iron decontamination, and crisp polymer sealant protection.',
      specs: [
        'Deep cabin vacuum, high-temp steam sanitization & OEM-matte leather care',
        'Wheel-off or deep barrel decontamination, lug recesses & caliper cleanup',
        'pH-neutral snow foam pre-wash, iron fallout removal & clay decon prep',
        'Durable gloss sealant finish with dressed trim and streak-free optical glass',
      ],
      ctaLabel: 'Quote This Service',
      quoteServices: ['Full Detail'],
      imageSrc: '/images/gallery-1.webp',
      imageAlt:
        'Finished jet-black Porsche 911 GT3 RS parked under linear studio lighting following a full studio detail and ceramic sealant finish',
      imageCode: 'BAY SPEC // STUDIO RESET',
      metadata: [
        { label: 'TYPICAL BAY TIME', value: '1 DAY' },
        { label: 'FINISH GRADE', value: 'STUDIO RESET' },
        { label: 'BOOKING TYPE', value: 'BY APPOINTMENT' },
      ],
    },
  ],
  beforeAfter: {
    eyebrow: 'SPEC 02 // SURFACE TRANSFORMATION',
    heading: 'WRAP OR COATING IS ONLY AS CLEAN AS THE PREP UNDERNEATH.',
    body: 'Vinyl film telegraphs embedded fallout and failing edges, while ceramic coating permanently seals in every swirl left behind. Before film or protection touches your paint at DGN Garage, we inspect every panel under calibrated high-CRI lighting, decontaminate the substrate, and machine-level clear-coat haze cleanly.',
    beforeImage: '/images/before-paint.webp',
    afterImage: '/images/after-paint.webp',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
    dragHint: 'DRAG DIVIDER TO COMPARE SWIRL HAZE VS. CORRECTED CLEAR COAT',
    specs: [
      { label: 'INSPECTION RIG', value: 'HIGH-CRI BAY LIGHTING' },
      { label: 'CORRECTION METHOD', value: 'MULTI-STAGE MACHINE POLISH' },
      { label: 'SUBSTRATE RESULT', value: 'WRAP & CERAMIC READY', accent: true },
    ],
  },
  whySection: {
    eyebrow: 'SPEC 03 // PADDOCK STANDARD',
    heading: 'BUILT FOR ENTHUSIASTS. ZERO VOLUME RUSH.',
    subheading:
      'Every bay slot at 907 S Jupiter Rd is scheduled around clean prep, tucked seams, and verified results across Garland & DFW.',
  },
  whyRows: [
    {
      number: '01',
      title: 'Dedicated Garland Shop Bay',
      description:
        'All wraps, paint correction, and ceramic coatings are executed indoors at 907 S Jupiter Rd under calibrated inspection lighting and dust-controlled curing.',
    },
    {
      number: '02',
      title: 'Wrap & Paint Specialists',
      description:
        'Color-change vinyl wrapping, chrome deletes, machine correction, and studio detailing live under one roof — so paint prep never gets skipped before film or coating.',
    },
    {
      number: '03',
      title: 'Zero Volume Rush',
      description:
        'We book strictly by appointment Monday through Saturday so your build receives undivided bay time, careful trim reassembly, and thorough final inspection.',
    },
    {
      number: '04',
      title: '5.0★ Verified Local Trust',
      description:
        'Maintained a 5.0★ rating across 18+ verified Google reviews from repeat drivers in Garland, Richardson, Sachse, Rowlett, Plano, and East Dallas.',
    },
  ],
  reviewsSection: {
    eyebrow: 'SPEC 04 // CLIENT PROOF',
    heading: 'VERIFIED GARLAND REVIEWS',
    statHeadline: '5.0★ / 18+ GOOGLE REVIEWS',
    statSubline: 'GARLAND & DFW · VERIFIED LOCAL DRIVERS',
  },
  reviews: [
    {
      author: 'Marcus T.',
      city: 'Garland, TX',
      vehicle: 'BMW M340i',
      serviceTag: 'VINYL WRAP + CHROME DELETE',
      rating: 5,
      text: 'Brought my M340i to DGN Garage for a satin wrap and full window trim chrome delete. Every corner is tucked clean like factory paint — zero lifting edges and straight communication from drop-off to pickup.',
    },
    {
      author: 'Devon R.',
      city: 'Richardson, TX',
      vehicle: 'Porsche 911 Carrera',
      serviceTag: 'PAINT CORRECTION',
      rating: 5,
      text: 'Black paint showed heavy dealer wash swirls under sunlight. After multi-stage correction and ceramic protection in their Garland bay, the reflection is razor-sharp and washing off DFW highway bugs takes minutes.',
    },
    {
      author: 'Carlos G.',
      city: 'Rowlett, TX',
      vehicle: 'Ford F-150 Raptor',
      serviceTag: 'FULL DETAIL',
      rating: 5,
      text: 'No rushed assembly-line vibe here. They knocked out a full studio detail inside and out — leather came back clean OEM matte, wheel barrels were spotless, and pickup walkaround was dead honest.',
    },
  ],
  buildsSection: {
    eyebrow: 'SPEC 05 // STUDIO ARCHIVE',
    heading: 'RECENT BAY BUILDS',
    stamp: '907 S JUPITER RD // REPRESENTATIVE FINISHES',
  },
  builds: [
    {
      code: 'BUILD 01',
      disciplineTag: 'SATIN STEALTH WRAP',
      vehicle: 'BMW M3 Competition',
      src: '/images/gallery-5.webp',
      alt: 'Satin-black wrapped BMW M3 Competition with bronze forged wheels parked inside a matte-dark studio bay',
      featured: true,
    },
    {
      code: 'BUILD 02',
      disciplineTag: 'FULL STUDIO DETAIL',
      vehicle: 'Porsche 911 GT3 RS',
      src: '/images/gallery-1.webp',
      alt: 'Jet-black Porsche 911 GT3 RS with carbon hood accents reflecting linear studio ceiling lights after a full detail',
      featured: true,
    },
    {
      code: 'BUILD 03',
      disciplineTag: 'GLOSS CORRECTION',
      vehicle: 'Ferrari 296 GTB',
      src: '/images/gallery-3.webp',
      alt: 'Dual-action machine polishing on a jet-black Ferrari 296 GTB fender under handheld inspection light',
    },
    {
      code: 'BUILD 04',
      disciplineTag: 'CERAMIC PROTECTION',
      vehicle: 'Porsche Taycan Turbo GT',
      src: '/images/gallery-4.webp',
      alt: 'Jet-black Porsche Taycan rear three-quarter view after gloss enhancement and hydrophobic ceramic coating',
    },
    {
      code: 'BUILD 05',
      disciplineTag: 'WHEEL-OFF DECON',
      vehicle: 'Porsche Forged Wheel & PCCB',
      src: '/images/gallery-6.webp',
      alt: 'Close-up of a satin-black forged wheel, drilled ceramic brake rotor, and gold caliper after wheel decontamination and sealing',
    },
  ],
  faqSection: {
    eyebrow: 'SPEC 06 // TECHNICAL FAQ',
    heading: 'BAY QUESTIONS, STRAIGHT ANSWERS.',
    subheading:
      'What Garland & DFW enthusiasts ask before booking wrap bays, paint correction, or studio details.',
    directCallPrompt: 'Want to talk through a custom color or paint issue directly?',
  },
  faqs: [
    {
      id: 'wrap-lifespan',
      question: 'How long does a custom vinyl wrap hold up in Texas heat and sun?',
      answer:
        'Using quality cast wrap films with proper panel prep and post-heating, a color-change vinyl wrap typically lasts 4 to 7 years in North Texas. Garage parking when possible and gentle pH-neutral hand washes maximize UV longevity — horizontal panels like hoods and roofs benefit even further from a wrap-safe ceramic topcoat.',
    },
    {
      id: 'paint-prep',
      question: 'Why does paint prep matter before wrapping or ceramic coating?',
      answer:
        'Vinyl adheres directly to your clear coat, so embedded iron, tar, peeling clear, or deep scratches will telegraph right through the film or weaken edge adhesion. For ceramic coatings, the coating locks in whatever clarity exists underneath — proper decon and machine correction ensure you lock in deep gloss instead of swirls.',
    },
    {
      id: 'scheduling',
      question: 'How does Garland drop-off and appointment scheduling work?',
      answer:
        'DGN Garage operates strictly by appointment Monday through Saturday (closed Sundays) at 907 S Jupiter Rd, Garland, TX 75042. Call or text (609) 920-3703 or submit the build quote form below — we confirm exact pricing, lock in your dedicated bay dates, and coordinate a straightforward drop-off window.',
    },
    {
      id: 'custom-quote',
      question: 'How is my custom quote calculated?',
      answer:
        'Every vehicle is priced to spec rather than flat assembly-line tiers. Quotes account for vehicle size and bumper complexity, chosen vinyl film finish (gloss, satin, matte, or specialty), current clear-coat condition, and whether you want trim chrome deletes or ceramic topcoats bundled in the same bay visit.',
    },
    {
      id: 'aftercare',
      question: 'How should I maintain my wrap or ceramic coating after pickup?',
      answer:
        'Skip automatic brush car washes — stick to touchless or pH-neutral two-bucket hand washes with clean microfiber mitts. Keep high-pressure wand tips at least 18 inches back from vinyl seams, rinse off North Texas highway bugs promptly, and we will walk you through exact aftercare at handover.',
    },
  ],
  quoteForm: {
    eyebrow: 'SPEC 07 // BAY RESERVATION',
    heading: 'RESERVE YOUR BAY',
    subheading:
      'Pick your disciplines, vehicle class, and build details. We follow up fast by call or text with honest bay dates and pricing.',
    callCtaLabel: 'CALL / TEXT (609) 920-3703',
    callCtaSub: 'DIRECT GARLAND BAY LINE',
    serviceOptions: ['Vinyl Wrap', 'Ceramic Coating', 'Paint Correction', 'Full Detail'],
    vehicleTypeOptions: ['Coupe / Sedan', 'SUV / Truck', 'Exotic / Performance'],
    defaultService: 'Vinyl Wrap',
    defaultVehicleType: 'Coupe / Sedan',
    submitLabel: 'Request Build Quote',
    submittingLabel: 'Logging Bay Request...',
    trustNotes: [
      'Direct owner call or text response',
      'Garland shop bay · By appointment',
      'Zero pushy upsells',
    ],
    successEyebrow: 'BAY TICKET LOGGED // GARLAND STUDIO',
    successHeading: 'BUILD QUOTE REQUEST RECEIVED',
    successBody:
      'We have your vehicle spec and service selection. Expect a direct call or text with bay availability and estimated turnaround — or reach us right now at (609) 920-3703.',
  },
  seo: {
    title: 'DGN Garage | Custom Vinyl Wraps, Paint Correction & Detailing — Garland, TX',
    description:
      'Studio auto detailing, custom vinyl color-change wraps, multi-stage paint correction, and ceramic protection in Garland, TX (907 S Jupiter Rd). 5.0★ Google rated (18+ reviews). By appointment Mon–Sat.',
    siteUrl: 'https://dgn-garage.cardetailing.hwaqar.me',
    ogImage: '/images/hero.webp',
  },
};

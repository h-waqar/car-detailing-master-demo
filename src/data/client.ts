export interface ServiceItem {
  id: string;
  name: string;
  startingPrice: string;
  badge?: string;
  featured?: boolean;
  description: string;
  features: string[];
  ctaText: string;
  formValue: string;
}

export interface ReviewItem {
  author: string;
  vehicle: string;
  rating: number;
  text: string;
  dateLabel: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface SectionHeaderConfig {
  eyebrow: string;
  heading: string;
  subheading?: string;
}

export interface QuoteFormConfig {
  eyebrow: string;
  heading: string;
  subheading: string;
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
  trustPoints: string[];
  successHeading: string;
  successSubheading: string;
  successBody: string;
}

export interface ClientConfig {
  businessName: string;
  tagline: string;
  city: string;
  state: string;
  serviceAreas: string[];
  address: string;
  streetAddress?: string;
  postalCode?: string;
  hours: string;
  openingHoursSchema?: string[];
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  social?: {
    handle: string;
    instagramUrl?: string;
    tiktokUrl?: string;
  };
  accentColor: string;
  accentTextColor: string;
  web3formsKey: string;
  googleRating: string;
  reviewCount: number;
  reviewCountDisplay?: string;
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel?: string;
    imageSrc: string;
    imageAlt: string;
    trustItems: string[];
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subheading: string;
    beforeImage: string;
    afterImage: string;
    beforeLabel: string;
    afterLabel: string;
    caption: string;
  };
  servicesSection?: SectionHeaderConfig;
  services: ServiceItem[];
  processSection?: SectionHeaderConfig;
  whyChooseUs: {
    title: string;
    description: string;
    icon: 'shield' | 'sparkles' | 'award' | 'check';
  }[];
  gallerySection?: SectionHeaderConfig;
  gallery: GalleryItem[];
  reviewsSection?: SectionHeaderConfig;
  reviews: ReviewItem[];
  faqs: FAQItem[];
  quoteForm?: QuoteFormConfig;
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
  };
}

export const clientConfig: ClientConfig = {
  businessName: 'G-WERKZ DETAIL',
  tagline:
    'Craftsmanship over shortcuts — studio-grade auto detailing, clearcoat-safe paint correction, and ceramic coatings in Carrollton, TX.',
  city: 'Carrollton',
  state: 'TX',
  serviceAreas: [
    'Carrollton',
    'Addison',
    'Plano',
    'Farmers Branch',
    'Lewisville',
    'North Dallas',
  ],
  address: '3221 Skylane Dr, Carrollton, TX 75006',
  streetAddress: '3221 Skylane Dr',
  postalCode: '75006',
  hours: 'Mon–Fri: 8:00 AM – 6:00 PM · Sat: 9:00 AM – 3:00 PM · Sun: Closed',
  openingHoursSchema: ['Mo-Fr 08:00-18:00', 'Sa 09:00-15:00'],
  phoneDisplay: '(469) 237-6096',
  phoneHref: 'tel:+14692376096',
  email: 'gwerkzdetail@gmail.com',
  social: {
    handle: '@gwerkzdetail',
    instagramUrl: 'https://www.instagram.com/gwerkzdetail/',
    tiktokUrl: 'https://www.tiktok.com/@gwerkzdetail',
  },
  accentColor: '#EF4444', // Racing Red: 5.29:1 against #09090B, 4.97:1 against #121215, 4.71:1 against #18181B (WCAG AA)
  accentTextColor: '#09090B', // 5.29:1 WCAG AA contrast on #EF4444 buttons and badges
  web3formsKey: 'DEMO_MODE',
  googleRating: '5.0',
  reviewCount: 55,
  reviewCountDisplay: '55+',
  hero: {
    eyebrow: '5.0/5 Rated · 55+ Verified Google Reviews · Carrollton, TX',
    headline: 'Craftsmanship Over Shortcuts. Done Right.',
    subheadline:
      'Studio-grade auto detailing, clearcoat-preserving paint correction, and pro ceramic coatings in Carrollton, TX—bringing back true depth and gloss for Porsches, exotics, classics, and daily drivers.',
    primaryCtaLabel: 'Request Custom Quote',
    imageSrc: '/images/hero.webp',
    imageAlt:
      'Jet-black sports coupe freshly ceramic coated under linear LED studio lights at G-WERKZ DETAIL in Carrollton, TX',
    trustItems: [
      'Gtechniq Coatings',
      'Clearcoat-Safe Polish',
      'Window Tint & PPF',
      'Mon–Sat Shop Drop-Off',
    ],
  },
  beforeAfter: {
    eyebrow: 'PAINT CORRECTION PROOF',
    heading: 'Eliminate Swirls & Haze—Preserve Your Clearcoat',
    subheading:
      'Drag the slider to compare etched, swirl-marred paint against multi-stage rotary and DA refinement under studio inspection lights—removing defects while protecting clearcoat for lasting optical depth.',
    beforeImage: '/images/before-paint.webp',
    afterImage: '/images/after-paint.webp',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
    caption:
      'Multi-Stage Machine Compounding & Jeweling Polish — Sealed with Multi-Year Ceramic Protection',
  },
  servicesSection: {
    eyebrow: 'STUDIO SERVICES',
    heading: 'Detailing, Paint Correction & Ceramic Coatings',
    subheading:
      'Every vehicle starts with a straightforward walkaround assessment so you only pay for what your paint and interior truly benefit from—never rushed packages. Window tint & PPF also available by quote.',
  },
  services: [
    {
      id: 'full-detail',
      name: 'Full Interior & Exterior Detail',
      startingPrice: 'Custom Quote',
      description:
        'Deep decontamination wash, iron removal, steam-sanitized interior, leather conditioning, and ceramic sealant protection for daily drivers and weekend cars.',
      features: [
        'Safe foam pre-wash, chemical decontamination & clay bar prep',
        'Steam-sanitized carpets, plastics, vents & tight cabin crevices',
        'pH-balanced leather cleaning & OEM satin conditioning',
        'Hydrophobic ceramic sealant, crisp trim dressing & clear glass',
      ],
      ctaText: 'Request Detail Quote',
      formValue: 'Full Interior & Exterior Detail',
    },
    {
      id: 'ceramic-coating',
      name: 'Ceramic Coating',
      startingPrice: 'Custom Quote',
      badge: 'Most Popular',
      featured: true,
      description:
        'Multi-year hydrophobic Gtechniq Crystal Serum Light ceramic protection engineered for Texas UV heat, extreme gloss depth, and effortless washing.',
      features: [
        'Full clay & chemical decontamination plus gloss-prep polish',
        'Multi-year SiO2 ceramic shield built for North Texas UV & heat',
        'Deep mirror gloss, slick feel & rapid hydrophobic water beading',
        'Paint, exterior trim, glass & wheel-face coating options available',
      ],
      ctaText: 'Request Ceramic Quote',
      formValue: 'Ceramic Coating',
    },
    {
      id: 'paint-correction',
      name: 'Multi-Stage Paint Correction',
      startingPrice: 'Custom Quote',
      description:
        'Precision rotary and DA machine compounding and jeweling polish to eliminate swirl marks, oxidation, water spots, overspray, and light scratches.',
      features: [
        'Panel-by-panel paint assessment under studio inspection lights',
        'Multi-step compounding to level swirls, etching & respray sanding marks',
        'Clearcoat-preserving refinement for deep, haze-free optical clarity',
        'Panel wipe sign-off ready for ceramic sealant or multi-year coating',
      ],
      ctaText: 'Request Correction Quote',
      formValue: 'Multi-Stage Paint Correction',
    },
  ],
  processSection: {
    eyebrow: 'THE G-WERKZ STANDARD',
    heading: 'Why North Dallas Drivers Trust Erik & G-WERKZ',
    subheading:
      'From custom 964 Porsches and air-cooled classics to daily SUVs and trucks, every vehicle gets patient, hands-on craftsmanship inside our Carrollton shop.',
  },
  whyChooseUs: [
    {
      title: 'Honest Paint Assessment',
      description:
        'Every job starts with a straightforward walkaround—telling you clearly what your vehicle can achieve and what it needs, with zero upsell pressure.',
      icon: 'check',
    },
    {
      title: 'Clearcoat Preservation',
      description:
        'We remove heavy swirls, overspray, water spots, and rotary trails while leaving as much healthy factory clearcoat as possible for years of enjoyment.',
      icon: 'sparkles',
    },
    {
      title: 'Pro-Grade Ceramic Protection',
      description:
        'Trusted systems like Gtechniq Crystal Serum Light protect paint, trim, and wheel faces against harsh North Texas sun, bugs, and road grime.',
      icon: 'shield',
    },
    {
      title: 'Better Than Delivery Day',
      description:
        'From exotics and Porsche builds to daily drivers, we take the time to do it right the first time so you pick up a finish that turns heads.',
      icon: 'award',
    },
  ],
  gallerySection: {
    eyebrow: 'STUDIO PORTFOLIO',
    heading: 'Featured Work & Studio Craft',
    subheading:
      'Highlights from G-WERKZ DETAIL in Carrollton alongside representative paint correction and ceramic finishes—follow @gwerkzdetail for weekly shop updates.',
  },
  gallery: [
    {
      src: '/images/gallery-1.webp',
      alt: 'White custom Porsche 911 (964) inside the G-WERKZ DETAIL bay in Carrollton, TX after multi-stage paint correction and Gtechniq ceramic coating',
      caption: 'Porsche 911 (964) — Correction & Gtechniq',
    },
    {
      src: '/images/gallery-2.webp',
      alt: 'Racing red Lamborghini Huracán EVO Spyder freshly detailed with deep mirror gloss by G-WERKZ DETAIL in Carrollton, TX',
      caption: 'Huracán EVO Spyder — Detail & Mirror Gloss',
    },
    {
      src: '/images/gallery-3.webp',
      alt: 'Multi-stage machine paint correction revealing mirror gloss on a dark Ferrari 296 GTB hood',
      caption: 'Ferrari 296 GTB — Multi-Stage Paint Correction',
    },
    {
      src: '/images/gallery-4.webp',
      alt: 'Jet-black Porsche Taycan reflecting linear LED bay lighting after ceramic coating cure',
      caption: 'Porsche Taycan Turbo GT — Deep-Gloss Ceramic Finish',
    },
    {
      src: '/images/gallery-5.webp',
      alt: 'Satin-black BMW M3 Competition finished with matte-safe ceramic coating inside dark studio',
      caption: 'BMW M3 Competition — Matte-Safe Ceramic Coating',
    },
    {
      src: '/images/gallery-6.webp',
      alt: 'Satin-black forged sports car wheel and brake caliper sealed with ceramic coating inside studio bay',
      caption: 'Wheel-Off Barrel, Face & Caliper Ceramic Detail',
    },
  ],
  reviewsSection: {
    eyebrow: 'VERIFIED GOOGLE REVIEWS',
    heading: '5.0★ Rated Across Carrollton & North Dallas',
  },
  reviews: [
    {
      author: 'Gerardo S.',
      vehicle: '1970 VW Beetle · Correction & Ceramic',
      rating: 5,
      text: 'Erik knocked it out of the park! I reached out about water spots on my 1970 Beetle on a time crunch and he got it right in. After an honest assessment he told me what my car could benefit from—zero pressure. Went with paint correction and ceramic coat and I’m truly happy with the results.',
      dateLabel: '1 year ago',
    },
    {
      author: 'Heather L.',
      vehicle: 'Full Detail & Polish · Carrollton, TX',
      rating: 5,
      text: 'The attention to detail was incredible. Every inch of the vehicle was meticulously cleaned and polished—amazing paint gloss, spotless interior, and you can tell real care went into the work. Thank you for making my car look better than the day I bought it!',
      dateLabel: '5 months ago',
    },
    {
      author: 'Juan F.',
      vehicle: 'Repeat Client · Details & Corrections',
      rating: 5,
      text: 'G-WERKZ is the place to go for high-quality details and paint corrections. Erik has been working on my cars for years, from maintenance washes to buffing out unwanted pinstripes. Always reliable, fair pricing, and top-tier quality—10/10 recommend.',
      dateLabel: '1 year ago',
    },
  ],
  faqs: [
    {
      question: 'How do you price detailing, paint correction, and ceramic coatings?',
      answer:
        'Because vehicle size, clearcoat condition, swirl or water-spot severity, and interior wear vary on every car, we build a custom quote after assessing your vehicle rather than pushing rigid packages. Submit the quote form below or call/text (469) 237-6096 for a straightforward estimate.',
    },
    {
      question: 'Where is your Carrollton shop located and what are your hours?',
      answer:
        'Drop-off is at our shop at 3221 Skylane Dr, Carrollton, TX 75006—minutes from Addison, Plano, Farmers Branch, Lewisville, and North Dallas. We’re open Mon–Fri 8:00 AM – 6:00 PM and Sat 9:00 AM – 3:00 PM (closed Sundays). Every drop-off starts with a quick walkaround together so expectations are crystal clear.',
    },
    {
      question: 'Do you also handle tough paint issues, window tint, or PPF?',
      answer:
        'Yes. Beyond full detailing, multi-stage paint correction, and ceramic coatings, we regularly tackle hard water spots, garage overspray, brush marks, and respray defects—and we also offer Window Tint and Paint Protection Film (PPF). Just select your service in the quote form below.',
    },
    {
      question: 'Do I need paint correction before applying a ceramic coating?',
      answer:
        'Because ceramic coating locks in the exact finish underneath, prep is everything. Even brand-new paint often has dealer swirls or light haze. We inspect your finish under studio lighting first and recommend either gloss prep or multi-stage correction—always preserving as much clearcoat as possible.',
    },
    {
      question: 'How does ceramic coating hold up in Texas heat, and how do I wash it?',
      answer:
        'Professional SiO2 coatings like Gtechniq Crystal Serum Light shield paint, trim, and wheel faces from North Texas UV rays, bug splatter, bird droppings, and road grime for years. Avoid abrasive pads or brush car washes, wait 7 days after pickup for your first wash, and stick to gentle pH-neutral hand washes.',
    },
  ],
  quoteForm: {
    eyebrow: 'CUSTOM QUOTE',
    heading: 'Request Your G-WERKZ Vehicle Quote',
    subheading:
      'Share your vehicle and goals for a straightforward, pressure-free assessment from Erik—whether you need a full detail, paint correction, ceramic coating, window tint, or PPF.',
    nameLabel: 'Full Name',
    namePlaceholder: 'Jordan Alvarez',
    contactLabel: 'Phone Number or Email',
    contactPlaceholder: '(469) 555-0148 or email',
    vehicleLabel: 'Vehicle Year, Make & Model',
    vehiclePlaceholder: 'e.g., 2023 Porsche 718 / Lexus GX',
    serviceLabel: 'Service Interested In',
    extraServiceOptions: [
      'Window Tint',
      'Paint Protection Film (PPF)',
      'Not Sure — Recommend Best Option',
    ],
    submitLabel: 'Request Custom Quote',
    submittingLabel: 'Sending Request...',
    trustPoints: [
      'Honest upfront assessment',
      'Condition-based custom quotes',
      'Mon–Sat Carrollton drop-off',
    ],
    successHeading: 'Quote Request Received',
    successSubheading: 'Erik will call or text you shortly.',
    successBody:
      'We’re reviewing your vehicle details and will reach out with clear recommendations and upcoming Carrollton shop availability.',
  },
  seo: {
    title: 'G-WERKZ DETAIL | Detailing & Ceramic Coating, Carrollton TX',
    description:
      'Studio-grade detailing, clearcoat-safe paint correction & pro ceramic coatings in Carrollton, TX. 5.0★ (55+ Google reviews). Open Mon–Sat.',
    siteUrl: 'https://g-werkz.cardetailing.hwaqar.me',
    ogImage: '/images/hero.webp',
  },
};

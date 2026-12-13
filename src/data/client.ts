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
    'Craftsmanship over shortcuts — studio-grade detailing, multi-stage paint correction, and ceramic coating in Carrollton, TX.',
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
  hours: 'Mon–Sat: By Appointment (Call or Request Quote) | Sun: Closed',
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
    headline: 'Craftsmanship Over Shortcuts. Studio-Grade Detailing.',
    subheadline:
      'Precision interior and exterior detailing, multi-stage paint correction, and multi-year ceramic coating—performed by appointment inside our Carrollton, TX studio.',
    primaryCtaLabel: 'Request Custom Quote',
    imageSrc: '/images/hero.webp',
    imageAlt:
      'Jet-black sports coupe freshly ceramic coated under linear LED studio lights at G-WERKZ DETAIL in Carrollton, TX',
    trustItems: [
      '5.0★ · 55+ Google Reviews',
      'By-Appointment Studio',
      'Zero-Shortcut Process',
      'Carrollton & North Dallas',
    ],
  },
  beforeAfter: {
    eyebrow: 'PAINT CORRECTION PROOF',
    heading: 'From Swirl-Hazed Clearcoat to True Optical Depth',
    subheading:
      'Drag the slider to compare swirl-marred, oxidized clearcoat against our multi-stage machine correction under high-CRI studio lighting—zero glazes, zero fillers, permanent clarity.',
    beforeImage: '/images/before-paint.webp',
    afterImage: '/images/after-paint.webp',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
    caption:
      'Multi-Stage Machine Compounding & Jeweling Polish — Finished with Multi-Year Ceramic Coating',
  },
  servicesSection: {
    eyebrow: 'STUDIO SERVICES',
    heading: 'Detailing, Correction & Ceramic Protection',
    subheading:
      'Every vehicle is quoted honestly around its size, paint condition, and your exact goals—never rushed assembly-line packages.',
  },
  services: [
    {
      id: 'full-detail',
      name: 'Full Interior & Exterior Detail',
      startingPrice: 'Custom Quote',
      description:
        'Deep decontamination wash, iron removal, steam-sanitized interior, leather conditioning, and sealant protection for daily drivers and weekend cars.',
      features: [
        'Safe foam pre-wash, iron decontamination & clay treatment',
        'Steam-sanitized carpets, plastics, vents & tight cabin crevices',
        'pH-balanced leather cleaning & OEM matte conditioning',
        'Hydrophobic paint sealant, crisp trim dressing & clear glass finish',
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
        'Multi-year hydrophobic ceramic protection engineered for Texas UV heat, extreme gloss depth, and effortless washing.',
      features: [
        'Full chemical decontamination & gloss-enhancing machine prep',
        'Multi-year SiO2 ceramic shield built for harsh North Texas UV',
        'Deep mirror gloss, slick feel & rapid hydrophobic water beading',
        'Dedicated trim, glass & wheel-face coating options available',
      ],
      ctaText: 'Request Ceramic Quote',
      formValue: 'Ceramic Coating',
    },
    {
      id: 'paint-correction',
      name: 'Multi-Stage Paint Correction',
      startingPrice: 'Custom Quote',
      description:
        'Machine compounding and jeweling polish to eliminate swirl marks, oxidation, and haze before sealing in a mirror finish.',
      features: [
        'Panel-by-panel paint inspection under high-CRI studio lighting',
        'Multi-stage machine compounding to level swirls and oxidation',
        'Refining jeweling polish for crisp, haze-free optical clarity',
        'Panel wipe verification & sealant or ceramic coating readiness',
      ],
      ctaText: 'Request Correction Quote',
      formValue: 'Multi-Stage Paint Correction',
    },
  ],
  processSection: {
    eyebrow: 'THE G-WERKZ STANDARD',
    heading: 'Craftsmanship Over Shortcuts, Every Time',
    subheading:
      'One vehicle, undivided focus. Every detail, paint correction, and ceramic coating follows a disciplined process inside our Carrollton studio.',
  },
  whyChooseUs: [
    {
      title: 'Craftsmanship First',
      description:
        'No assembly-line rush jobs or temporary filler glazes. We invest the hours needed to deliver permanent paint clarity and spotless cabins.',
      icon: 'award',
    },
    {
      title: 'Surgical Surface Prep',
      description:
        'Every finish goes through iron decontamination, clay prep, and high-CRI lighting checks before a pad or coating touches clearcoat.',
      icon: 'sparkles',
    },
    {
      title: 'Built for Texas Heat',
      description:
        'Professional SiO2 ceramic systems and UV-safe interior care selected to defend against relentless North Texas sun, dust, and road film.',
      icon: 'shield',
    },
    {
      title: 'Honest, Custom Quotes',
      description:
        'Quotes are built around your vehicle’s actual condition and goals—clear recommendations upfront with zero surprise add-ons at pickup.',
      icon: 'check',
    },
  ],
  gallerySection: {
    eyebrow: 'STUDIO PORTFOLIO',
    heading: 'Recent Detailing & Ceramic Work',
    subheading:
      'Selected paint corrections, deep-gloss ceramic coatings, and studio detailing finishes delivered in our Carrollton bay.',
  },
  gallery: [
    {
      src: '/images/gallery-1.webp',
      alt: 'Jet-black Porsche 911 GT3 RS cured under linear LED studio lights after ceramic coating',
      caption: 'Porsche 911 GT3 RS — Multi-Year Ceramic Coating',
    },
    {
      src: '/images/gallery-2.webp',
      alt: 'Detailer hand-finishing protective surface prep on the dark metallic fender of a Mercedes-AMG GT',
      caption: 'Mercedes-AMG GT — Surface Prep & Gloss Protection',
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
    eyebrow: 'CLIENT REVIEWS',
    heading: '5.0★ Rated Across Carrollton & North Dallas',
  },
  reviews: [
    {
      author: 'Brandon M.',
      vehicle: '2023 BMW M340i · Carrollton, TX',
      rating: 5,
      text: 'Dropped my M340i off at the Skylane studio for multi-stage paint correction and ceramic coating. The black paint looks wetter than delivery day—zero swirls under direct Texas sun and maintenance washes take half the time.',
      dateLabel: '2 weeks ago',
    },
    {
      author: 'Rachel S.',
      vehicle: '2024 Lexus GX 550 · Plano, TX',
      rating: 5,
      text: 'Booked a full interior and exterior detail after months of family road trips. Every seam, leather bolster, and vent came back factory-fresh without any greasy shine. Real attention to detail from start to finish.',
      dateLabel: '3 weeks ago',
    },
    {
      author: 'Carlos H.',
      vehicle: '2022 Ford F-150 Tremor · Addison, TX',
      rating: 5,
      text: 'I thought the brush-wash swirls and hard water spots on my truck were permanent. G-WERKZ inspected the paint with me, gave a straightforward custom quote, and delivered a true mirror finish.',
      dateLabel: '1 month ago',
    },
  ],
  faqs: [
    {
      question: 'How do you price detailing, paint correction, and ceramic coating?',
      answer:
        'Because vehicle size, paint hardness, swirl severity, and interior condition vary significantly, we build a custom quote around your specific vehicle instead of generic menu pricing. Submit your vehicle details below or call/text (469) 237-6096 for a clear estimate.',
    },
    {
      question: 'How does studio drop-off work in Carrollton?',
      answer:
        'All services are performed by appointment at our Carrollton studio (3221 Skylane Dr, Carrollton, TX 75006), convenient to Addison, Plano, Farmers Branch, Lewisville, and North Dallas. At drop-off, we do a quick walkaround together so every detail and expectation is locked in.',
    },
    {
      question: 'How long will you need to keep my vehicle?',
      answer:
        'A Full Interior & Exterior Detail typically takes a full day, while Multi-Stage Paint Correction and Ceramic Coating generally require 1 to 3 days depending on correction depth and indoor curing time. We schedule by appointment so your vehicle gets unhurried, focused work.',
    },
    {
      question: 'Do I need paint correction before getting a ceramic coating?',
      answer:
        'Because ceramic coating locks in the exact finish underneath, prep matters. Even newer vehicles often carry dealership swirls and light haze. We inspect your paint under studio lighting at drop-off and recommend either single-stage gloss prep or multi-stage correction based on what your clearcoat truly needs.',
    },
    {
      question: 'How does ceramic coating hold up in North Texas heat, and how should I wash it?',
      answer:
        'Our multi-year SiO2 ceramic coatings are formulated to resist brutal Texas UV rays, bug splatter, tree sap, and road grime while making routine washing effortless. After pickup, wait 7 days before your first wash, avoid automatic brush tunnels, and stick to gentle pH-neutral hand washes.',
    },
  ],
  quoteForm: {
    eyebrow: 'CUSTOM QUOTE',
    heading: 'Request Your G-WERKZ Vehicle Quote',
    subheading:
      'Share your vehicle and detailing or protection goals for an honest, condition-based estimate—zero upsell pressure and zero obligation.',
    nameLabel: 'Full Name',
    namePlaceholder: 'Jordan Alvarez',
    contactLabel: 'Phone Number or Email',
    contactPlaceholder: '(469) 555-0148 or you@email.com',
    vehicleLabel: 'Vehicle Year, Make & Model',
    vehiclePlaceholder: 'e.g., 2023 BMW M340i or 2024 Lexus GX',
    serviceLabel: 'Service Interested In',
    extraServiceOptions: ['Not Sure — Recommend Best Option'],
    submitLabel: 'Request Custom Quote',
    submittingLabel: 'Sending Request...',
    trustPoints: [
      'By-appointment Carrollton studio',
      'Condition-based custom quotes',
      'Zero obligation',
    ],
    successHeading: 'Quote Request Received',
    successSubheading: 'We’ll call or text you shortly.',
    successBody:
      'G-WERKZ DETAIL is reviewing your vehicle details and will follow up with custom recommendations and upcoming Carrollton studio availability.',
  },
  seo: {
    title: 'G-WERKZ DETAIL | Detailing & Ceramic Coating, Carrollton TX',
    description:
      'Craftsmanship over shortcuts. Studio-grade detailing, paint correction & ceramic coating in Carrollton, TX. 5.0★ (55+ Google reviews) serving North Dallas.',
    siteUrl: 'https://g-werkz.cardetailing.hwaqar.me',
    ogImage: '/images/hero.webp',
  },
};

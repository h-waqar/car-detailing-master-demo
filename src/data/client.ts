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

export interface ClientConfig {
  businessName: string;
  tagline: string;
  city: string;
  state: string;
  serviceAreas: string[];
  address: string;
  hours: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  accentColor: string;
  accentTextColor: string;
  web3formsKey: string;
  googleRating: string;
  reviewCount: number;
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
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
  services: ServiceItem[];
  whyChooseUs: {
    title: string;
    description: string;
    icon: 'shield' | 'sparkles' | 'award' | 'check';
  }[];
  gallery: GalleryItem[];
  reviews: ReviewItem[];
  faqs: FAQItem[];
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
  };
}

export const clientConfig: ClientConfig = {
  businessName: 'Apex Ceramic Studio',
  tagline: 'Architectural-grade ceramic coating, multi-stage paint correction, and invisible PPF for discerning collectors and daily drivers.',
  city: 'Austin',
  state: 'TX',
  serviceAreas: ['Austin', 'Round Rock', 'Cedar Park', 'Westlake', 'Lakeway'],
  address: '4812 Burnet Rd, Suite 104, Austin, TX 78756',
  hours: 'Mon–Fri: 8:00 AM – 6:00 PM · Sat: 9:00 AM – 3:00 PM',
  phoneDisplay: '(512) 555-0194',
  phoneHref: 'tel:+15125550194',
  email: 'concierge@apexceramicstudio.com',
  accentColor: '#EAB308', // Use a high-luminance accent (>= 4.5:1 against #09090B) for WCAG AA text & icons
  accentTextColor: '#09090B', // High-contrast button foreground color on top of accentColor
  web3formsKey: 'DEMO_MODE',
  googleRating: '4.9',
  reviewCount: 148,
  hero: {
    eyebrow: '4.9/5 Rated in Austin • Certified Ceramic & PPF Installers',
    headline: 'Mirror-Depth Ceramic Coating & Invisible PPF.',
    subheadline:
      'Precision multi-stage paint correction, warrantied 9H ceramic coatings, and self-healing Paint Protection Film—installed inside our climate-controlled Austin studio.',
    imageSrc: '/images/hero.webp',
    imageAlt:
      'Jet-black Porsche 911 GT3 freshly ceramic coated under architectural linear LED studio lights at Apex Ceramic Studio',
    trustItems: [
      'Fully Insured Studio',
      'Carfax Warranties',
      '140+ 5-Star Reviews',
      'Climate-Controlled Bay',
    ],
  },
  beforeAfter: {
    eyebrow: 'PAINT CORRECTION PROOF',
    heading: 'From Swirl-Hazed Clearcoat to Liquid Mirror',
    subheading:
      'Drag the slider to compare uncorrected factory clearcoat against our two-stage machine polish under high-CRI inspection lighting—zero fillers, pure optical depth.',
    beforeImage: '/images/before-paint.webp',
    afterImage: '/images/after-paint.webp',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
    caption:
      '2024 Porsche 911 Carrera GTS — Two-Stage Paint Correction + 5-Year Ceramic Coating',
  },
  services: [
    {
      id: 'paint-correction',
      name: 'Paint Correction',
      startingPrice: 'Starting at $599',
      description:
        'Restore deep metallic clarity by permanently leveling swirl marks, wash marring, and dealership buffer trails.',
      features: [
        'Decontamination wash, iron removal & clay bar prep',
        'Digital paint depth gauge inspection on every panel',
        'Single or multi-stage rotary & DA machine refinement',
        'IPA panel wipe & high-CRI studio lighting sign-off',
      ],
      ctaText: 'Request Paint Correction Quote',
      formValue: 'Paint Correction',
    },
    {
      id: 'ceramic-coating',
      name: 'Ceramic Coating',
      startingPrice: 'Starting at $899',
      badge: 'Most Popular',
      featured: true,
      description:
        'Lock in extreme gloss, relentless UV defense, and effortless hydrophobic maintenance for 5 to 9 years.',
      features: [
        'Single-stage gloss enhancement polish included',
        'Certified 9H SiO2 ceramic applied to paint & trim',
        'Hydrophobic glass & wheel face protection upgrade',
        'Carfax-registered warranty + annual inspection plan',
      ],
      ctaText: 'Request Ceramic Coating Quote',
      formValue: 'Ceramic Coating',
    },
    {
      id: 'ppf',
      name: 'Paint Protection Film (PPF)',
      startingPrice: 'Custom Quote',
      description:
        'Defend high-impact panels against rock chips, road rash, and highway debris with virtually invisible self-healing urethane.',
      features: [
        '10-mil optically clear gloss or satin stealth finishes',
        'Precision computer-plotted patterns with wrapped edges',
        'Heat-activated self-healing topcoat resists light swirls',
        '10-year manufacturer warranty against yellowing or peeling',
      ],
      ctaText: 'Request PPF Quote',
      formValue: 'Paint Protection Film (PPF)',
    },
  ],
  whyChooseUs: [
    {
      title: 'Certified Installers',
      description:
        'Factory-trained paint correction and film specialists dedicated exclusively to high-end protection.',
      icon: 'award',
    },
    {
      title: 'Meticulous Prep',
      description:
        'Every finish undergoes chemical decontamination, ultrasonic depth measurement, and surgical edge prep.',
      icon: 'sparkles',
    },
    {
      title: 'Warranty-Backed',
      description:
        'Backed by documented manufacturer warranties and Carfax service reporting to protect resale value.',
      icon: 'shield',
    },
    {
      title: 'Transparent Pricing',
      description:
        'Clear, itemized vehicle quotes delivered the same day—never surprise add-ons at pickup.',
      icon: 'check',
    },
  ],
  gallery: [
    {
      src: '/images/gallery-1.webp',
      alt: 'Basalt-black Porsche 911 GT3 RS cured under linear LED studio lights after ceramic coating',
      caption: '2024 Porsche 911 GT3 RS — Full Ceramic Coating',
    },
    {
      src: '/images/gallery-2.webp',
      alt: 'Installer applying clear Paint Protection Film to the front fender of a graphite Mercedes-AMG GT',
      caption: '2024 Mercedes-AMG GT — Front-End Clear PPF',
    },
    {
      src: '/images/gallery-3.webp',
      alt: 'Multi-stage rotary paint correction revealing mirror gloss on an obsidian Ferrari 296 GTB hood',
      caption: '2023 Ferrari 296 GTB — Two-Stage Paint Correction',
    },
    {
      src: '/images/gallery-4.webp',
      alt: 'Jet-black Porsche Taycan Turbo GT reflecting linear LED bay lights after 9H ceramic coating cure',
      caption: '2024 Porsche Taycan Turbo GT — 9H Ceramic Coating',
    },
    {
      src: '/images/gallery-5.webp',
      alt: '2024 BMW M3 Competition wrapped in velvety satin Stealth Paint Protection Film inside dark studio',
      caption: '2024 BMW M3 Competition — Full Stealth Satin PPF',
    },
    {
      src: '/images/gallery-6.webp',
      alt: 'Forged satin-black sports car wheel and gold carbon-ceramic brake caliper coated inside detailing bay',
      caption: 'Wheel-Off Caliper & Barrel Ceramic Package',
    },
  ],
  reviews: [
    {
      author: 'Marcus T.',
      vehicle: '2024 Porsche Macan GTS',
      rating: 5,
      text: 'Brought my Macan straight from delivery for full-front PPF and a 5-year ceramic coat. Every film edge is tucked completely out of sight, and the jet-black paint looks deeper than the day it left Stuttgart.',
      dateLabel: '2 weeks ago',
    },
    {
      author: 'Elena R.',
      vehicle: '2023 BMW M3 Competition',
      rating: 5,
      text: 'The two-stage paint correction erased years of dealer wash swirls I thought were permanent. Their studio looks like an operating room, and communication from drop-off to pickup was spotless.',
      dateLabel: '1 month ago',
    },
    {
      author: 'David K.',
      vehicle: '2024 Rivian R1S',
      rating: 5,
      text: 'Same-day quote, zero upsell pressure, and flawless Stealth PPF installation across every body line. Washing bugs off after Hill Country highway runs now takes five minutes flat.',
      dateLabel: '3 weeks ago',
    },
  ],
  faqs: [
    {
      question: 'How long does a professional ceramic coating last?',
      answer:
        'Depending on the package you select, our studio-grade 9H SiO2 ceramic coatings are warrantied for 5 to 9 years. Unlike retail sprays or waxes that wash away in months, a professionally cured coating forms a semi-permanent chemical bond with your clearcoat when maintained with pH-neutral hand washes.',
    },
    {
      question: 'Do I need paint correction before ceramic coating?',
      answer:
        'Yes—even brand-new vehicles arrive from dealerships with transport haze and fine wash swirls. Because ceramic coating locks in the exact condition of the paint beneath it, we include a single-stage gloss enhancement polish with every coating package and offer multi-stage correction for heavier defects.',
    },
    {
      question: 'How long do you need to keep my vehicle in the studio?',
      answer:
        'Single-stage paint correction and ceramic coating typically require 2 to 3 business days to allow full decontamination, refinement, application, and controlled indoor curing. Full-front or full-body PPF installations generally take 3 to 5 days so wrapped edges can settle cleanly before final inspection.',
    },
    {
      question: 'Is ceramic coating scratch-proof, or do I need PPF instead?',
      answer:
        'Ceramic coating adds chemical resistance, UV protection, extreme gloss, and effortless cleaning, but it does not stop physical rock chips at highway speed. Paint Protection Film (PPF) is an impact-absorbing 10-mil urethane barrier designed to stop stone chips and road rash. Many clients combine front-end PPF with full-body ceramic coating for complete defense.',
    },
    {
      question: 'How should I maintain my vehicle after coating or PPF?',
      answer:
        'Wait 7 days after pickup before your first wash so the protection fully cures. Going forward, avoid automatic brush car washes and stick to touchless or two-bucket pH-neutral hand washes. At delivery, we walk you through simple care guidelines and offer optional annual maintenance refreshes.',
    },
  ],
  seo: {
    title: 'Apex Ceramic Studio | Ceramic Coating, Paint Correction & PPF in Austin, TX',
    description:
      'Certified ceramic coating, multi-stage paint correction, and self-healing Paint Protection Film (PPF) in Austin, TX. Climate-controlled studio, Carfax-registered warranties, and 4.9/5 rated craftsmanship.',
    siteUrl: 'https://demo.cardetailing.hwaqar.me',
    ogImage: '/images/hero.webp',
  },
};

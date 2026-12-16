export interface NavItem {
  label: string;
  href: string;
}

export interface WrapSwatch {
  id: 'satin-nardo' | 'british-green' | 'stealth-black' | 'gloss-chalk';
  name: string;
  shortSpec: string;
  thickness: string;
  bayDays: string;
  topcoatNote: string;
  swatchStyle: string;
  ticketFinishValue: string;
  vehicleLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export interface StudioDiscipline {
  id: 'full-wrap' | 'chrome-delete' | 'correction-ceramic' | 'studio-reset';
  code: string;
  tabLabel: string;
  title: string;
  bayTime: string;
  quoteCue: string;
  prepStandard: string;
  postHeatOrCure: string;
  summary: string;
  specs: string[];
  ticketValue: string;
}

export interface FilmComparisonRow {
  metric: string;
  castVinyl: string;
  colorPpf: string;
}

export interface CraftHotspot {
  id: 'handles' | 'bumper-tuck' | 'post-heat';
  number: '01' | '02' | '03';
  title: string;
  shortLabel: string;
  specBadge: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

export type LookbookCategory = 'wraps' | 'chrome-delete' | 'correction';

export interface LookbookItem {
  id: string;
  code: string;
  category: LookbookCategory;
  categoryLabel: string;
  layoutRole: 'lead' | 'portrait' | 'landscape';
  vehicle: string;
  finishSpec: string;
  bayTime: string;
  note: string;
  src: string;
  alt: string;
}

export interface ConcreteRule {
  code: string;
  title: string;
  detail: string;
}

export interface ClientReview {
  author: string;
  city: string;
  vehicle: string;
  scopeTag: string;
  rating: number;
  text: string;
}

export interface FaqTab {
  id: string;
  label: string;
  items: {
    code: string;
    question: string;
    answer: string;
  }[];
}

export interface ClientConfig {
  businessName: string;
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
  hoursCompact: string;
  phoneDisplay: string;
  phoneE164: string;
  phoneHref: string;
  smsHref: string;
  googleRating: string;
  reviewCount: number;
  reviewCountDisplay: string;
  demoMode: boolean;
  web3formsKey: string;
  navLinks: NavItem[];
  headerCtaLabel: string;
  hero: {
    bayLocationStamp: string;
    headlineLines: [string, string, string];
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    swatches: WrapSwatch[];
  };
  configuratorSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  disciplines: StudioDiscipline[];
  filmMatrix: {
    heading: string;
    subheading: string;
    rows: FilmComparisonRow[];
    ceramicTopcoatNote: string;
  };
  hotspotsSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    imageSrc: string;
    imageAlt: string;
    hotspots: CraftHotspot[];
  };
  lookbookSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    filters: { id: 'all' | LookbookCategory; label: string }[];
    items: LookbookItem[];
  };
  concreteBand: {
    rulesEyebrow: string;
    rulesHeading: string;
    rules: ConcreteRule[];
    reviewsEyebrow: string;
    reviewsHeading: string;
    reviews: ClientReview[];
    faqEyebrow: string;
    faqHeading: string;
    faqTabs: FaqTab[];
  };
  ticketForm: {
    headerLocation: string;
    heading: string;
    subheading: string;
    disciplineOptions: string[];
    finishOptions: string[];
    vehicleClassOptions: string[];
    defaultDisciplines: string[];
    defaultFinish: string;
    defaultVehicleClass: string;
    namePlaceholder: string;
    phonePlaceholder: string;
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
  businessName: 'DGN Garage',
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
  hoursDisplay: 'Mon–Sat By Appointment · Sun Closed',
  hoursCompact: 'Mon–Sat By Appointment · Sun Closed',
  phoneDisplay: '(609) 920-3703',
  phoneE164: '+1-609-920-3703',
  phoneHref: 'tel:+16099203703',
  smsHref: 'sms:+16099203703',
  googleRating: '5.0',
  reviewCount: 18,
  reviewCountDisplay: '18+',
  demoMode: true,
  web3formsKey: 'DEMO_MODE',
  navLinks: [
    { label: 'Wraps & Specs', href: '#configurator' },
    { label: 'Lookbook', href: '#lookbook' },
    { label: 'Craft & Reviews', href: '#proof-band' },
    { label: 'Reserve Bay', href: '#reserve' },
  ],
  headerCtaLabel: 'Build Quote',
  hero: {
    bayLocationStamp: '907 S JUPITER RD · GARLAND, TX',
    headlineLines: ['TUCKED SEAMS.', 'COLOR CHANGE.', 'GARLAND BAY.'],
    subheadline:
      'Custom cast vinyl wraps, chrome deletes, paint correction, and ceramic coating by appointment in Garland.',
    primaryCtaLabel: 'Spec Your Wrap',
    secondaryCtaLabel: 'Call / Text',
    swatches: [
      {
        id: 'satin-nardo',
        name: 'Satin Nardo Grey',
        shortSpec: 'Cast Satin · 4–5 Days',
        thickness: '3.5 mil',
        bayDays: '4–5 Days',
        topcoatNote: 'Optional matte wrap ceramic',
        swatchStyle: 'background: linear-gradient(135deg, #8A9098 0%, #686E76 100%);',
        ticketFinishValue: 'Satin Nardo Grey',
        vehicleLabel: 'BMW M4 Competition · Satin Wrap + Chrome Delete',
        imageSrc: '/images/wrap-satin-nardo.webp',
        imageAlt:
          'BMW M4 Competition wrapped in Satin Nardo Grey with gloss-black chrome delete inside DGN Garage concrete wrap bay in Garland, TX',
      },
      {
        id: 'british-green',
        name: 'Metallic British Green',
        shortSpec: 'Gloss Metallic · 4–5 Days',
        thickness: '3.5 mil',
        bayDays: '4–5 Days',
        topcoatNote: 'UV ceramic for hood & roof',
        swatchStyle: 'background: linear-gradient(135deg, #24573F 0%, #102B1E 100%);',
        ticketFinishValue: 'Metallic British Green',
        vehicleLabel: 'Audi RS6 Avant · Metallic Wrap + Trim Blackout',
        imageSrc: '/images/wrap-british-green.webp',
        imageAlt:
          'Audi RS6 Avant wrapped in deep Metallic British Racing Green with bronze wheels in an industrial concrete wrap studio bay',
      },
      {
        id: 'stealth-black',
        name: 'Matte Stealth Black',
        shortSpec: 'Ultra-Matte · 4 Days',
        thickness: '3.5 mil',
        bayDays: '4 Days',
        topcoatNote: 'Matte ceramic stops oil sheen',
        swatchStyle: 'background: linear-gradient(135deg, #272A30 0%, #131518 100%);',
        ticketFinishValue: 'Matte Stealth Black',
        vehicleLabel: 'Mercedes-AMG GT · Stealth Wrap + Trim Delete',
        imageSrc: '/images/wrap-stealth-black.webp',
        imageAlt:
          'Mercedes-AMG GT Coupe finished in Ultra-Matte Stealth Black vinyl wrap with gloss-black accents inside a clean Garland wrap bay',
      },
      {
        id: 'gloss-chalk',
        name: 'Gloss Chalk + Black Roof',
        shortSpec: 'Two-Tone Trim · 3–4 Days',
        thickness: '3.5 mil',
        bayDays: '3–4 Days',
        topcoatNote: 'Seamless gloss-black roof tuck',
        swatchStyle: 'background: linear-gradient(135deg, #DADCD8 54%, #14171C 54%);',
        ticketFinishValue: 'Gloss Chalk + Black Roof',
        vehicleLabel: 'Porsche 718 Cayman GT4 · Gloss Chalk + Black Roof',
        imageSrc: '/images/wrap-gloss-chalk.webp',
        imageAlt:
          'Porsche 718 Cayman GT4 finished in two-tone Gloss Chalk vinyl wrap with contrasting gloss-black wrapped roof panel in concrete studio bay',
      },
    ],
  },
  configuratorSection: {
    eyebrow: 'BAY CONFIGURATOR',
    heading: 'Spec Your Build Disciplines',
    subheading:
      'Inspect our Garland bay standards, then add any discipline to your build ticket.',
  },
  disciplines: [
    {
      id: 'full-wrap',
      code: '01',
      tabLabel: '01 Full Color Wrap',
      title: 'Full Color-Change Cast Vinyl Wrap',
      bayTime: '4–5 Bay Days',
      quoteCue: '4–5 Day Build · Film & Coverage Quoted Upfront',
      prepStandard: 'Iron decon, clay, solvent edge wipe & hardware pull',
      postHeatOrCure: '190°F IR post-heat on recesses & bumper returns',
      summary:
        'Satin, matte, gloss metallic, or two-tone cast vinyl with hardware pulled so edges tuck cleanly past panel lines.',
      specs: [
        'Cast wrap films built for deep bumpers and mirrors',
        'Serviceable handles, mirrors, and trim pulled for tucked seams',
        'Zero blade on paint: knifeless tape along panel breaks',
        'Infrared post-heat check plus optional wrap ceramic topcoat',
      ],
      ticketValue: 'Full Vinyl Wrap',
    },
    {
      id: 'chrome-delete',
      code: '02',
      tabLabel: '02 Chrome Delete & Roof',
      title: 'Chrome Delete, Roof Wraps & Trim Accents',
      bayTime: '1–2 Bay Days',
      quoteCue: '1–2 Day Build · Trim & Roof Scope Quoted Upfront',
      prepStandard: 'Seal-channel degreasing & tight-corner adhesion prep',
      postHeatOrCure: 'Micro-tuck under window moldings with heat lock',
      summary:
        'Black out factory chrome trim, grilles, mirror caps, and roofs in gloss black, satin black, or carbon.',
      specs: [
        'Window trim, grilles, diffusers & badges wrapped tight',
        'Single-piece gloss or satin roofs tucked in rain channels',
        'Reversible finish shielding chrome from Texas UV pitting',
        'Easy bundle with paint correction or ceramic drop-offs',
      ],
      ticketValue: 'Chrome Delete / Roof',
    },
    {
      id: 'correction-ceramic',
      code: '03',
      tabLabel: '03 Correction & Ceramic',
      title: 'Multi-Stage Paint Correction & Ceramic Protection',
      bayTime: '2–3 Bay Days',
      quoteCue: '2–3 Day Build · Paint Depth & Ceramic Quoted Upfront',
      prepStandard: 'Snow foam, iron bath, clay bar & calibrated light check',
      postHeatOrCure: 'Indoor dust-controlled ceramic flash & cure',
      summary:
        'Machine-level wash swirls and haze under bay LEDs, then lock clear coat under multi-year ceramic.',
      specs: [
        'Compound and polish matched to your clear-coat hardness',
        'Solvent panel wipe between stages so defects stay gone',
        'Multi-year hydrophobic ceramic built for Texas sun',
        'Optional wheel faces, calipers, trim & glass coating',
      ],
      ticketValue: 'Correction & Ceramic',
    },
    {
      id: 'studio-reset',
      code: '04',
      tabLabel: '04 Full Studio Reset',
      title: 'Full Interior & Exterior Studio Detail',
      bayTime: '1 Bay Day',
      quoteCue: '1-Day Reset · Interior & Exterior Scope Quoted Upfront',
      prepStandard: 'Hand wash, wheel-barrel decon & dry-vapor cabin steam',
      postHeatOrCure: 'Dry matte leather seal & slick exterior sealant',
      summary:
        'Inside-and-out studio refresh: clean wheel barrels, steam-sanitized cabin crevices, dry matte leather, and paint sealant.',
      specs: [
        'pH-neutral hand wash, iron decon & emblem brushwork',
        'Deep wheel-barrel scrub with dry satin tire dressing',
        'Vapor steam across vents, switches, seat rails & mats',
        'Balanced leather care restoring clean factory matte',
      ],
      ticketValue: 'Full Detail',
    },
  ],
  filmMatrix: {
    heading: 'Cast Vinyl Wrap vs. Color & Stealth PPF',
    subheading:
      'Cast vinyl vs. urethane PPF across color range, chip impact, and Texas lifespan.',
    rows: [
      {
        metric: 'Material',
        castVinyl: '3–4 mil Cast PVC Vinyl',
        colorPpf: '8–10 mil Self-Healing TPU',
      },
      {
        metric: 'Color Range',
        castVinyl: '100+ satin, matte & metallic tones',
        colorPpf: 'Curated OEM gloss & stealth satin',
      },
      {
        metric: 'Chip Shield',
        castVinyl: 'Light scuff & UV shield',
        colorPpf: 'Rock-chip armor + heat self-healing',
      },
      {
        metric: 'Texas Lifespan',
        castVinyl: '4–7 Years (ceramic topped)',
        colorPpf: '7–10 Years in North Texas sun',
      },
      {
        metric: 'Quote Tier',
        castVinyl: 'Lower tier for full color change',
        colorPpf: 'Higher tier: color + impact armor',
      },
    ],
    ceramicTopcoatNote:
      'Texas Sun Upgrade: Wrap-safe ceramic slows hood and roof UV fade and keeps hand washes effortless.',
  },
  hotspotsSection: {
    eyebrow: 'SEAM PROTOCOL',
    heading: 'Where Cheap Wraps Fail First',
    subheading:
      'Check the 3 bay checkpoints that stop edge lift and exposed paint in Texas heat.',
    imageSrc: '/images/craft-wrap-hotspot.webp',
    imageAlt:
      'Side architectural view of a finished Satin Nardo Grey wrapped sports coupe showing flush-reinstalled door handle, tucked front bumper return seam, and deep side rocker recess inside a concrete studio bay',
    hotspots: [
      {
        id: 'handles',
        number: '01',
        title: 'Dismounted Door Handles & Window Trim',
        shortLabel: 'Handles & Trim',
        specBadge: 'Hardware Removed',
        detail:
          'Trimming around mounted handles exposes factory paint within weeks. We pull serviceable handles, mirrors, and trim so vinyl wraps behind the recess before hardware returns flush.',
        xPercent: 68,
        yPercent: 50,
      },
      {
        id: 'bumper-tuck',
        number: '02',
        title: 'Tucked Bumper Return, No Knife on Paint',
        shortLabel: 'Bumper Return',
        specBadge: 'Knifeless Seams',
        detail:
          'We fold film 3–5 mm past panel edges using knifeless tape instead of scoring clear coat, keeping seams tight and factory paint untouched underneath.',
        xPercent: 27,
        yPercent: 63,
      },
      {
        id: 'post-heat',
        number: '03',
        title: 'Post-Heated Recess Lock',
        shortLabel: '190°F Post-Heat',
        specBadge: 'IR Temp Checked',
        detail:
          'Cast vinyl pulls back if stretched cold into rocker channels or bumper scoops. We infrared-check every tension zone so film stays planted through Garland summers.',
        xPercent: 52,
        yPercent: 74,
      },
    ],
  },
  lookbookSection: {
    eyebrow: 'BAY ARCHIVE',
    heading: 'Recent Bay Builds & Detail Work',
    subheading: 'Filter by scope across color wraps, chrome deletes, and correction.',
    filters: [
      { id: 'all', label: 'All Builds' },
      { id: 'wraps', label: 'Color Wraps' },
      { id: 'chrome-delete', label: 'Chrome Deletes' },
      { id: 'correction', label: 'Correction & Ceramic' },
    ],
    items: [
      {
        id: 'taycan-emerald-teal',
        code: 'BUILD 01',
        category: 'wraps',
        categoryLabel: 'Color Wraps',
        layoutRole: 'lead',
        vehicle: 'Porsche Taycan GTS Sport Turismo',
        finishSpec: 'Satin Emerald-Teal Wrap + Black Trim',
        bayTime: '5 Days',
        note: 'Hardware removed, fender returns tucked, and seamless gloss-black window trim.',
        src: '/images/build-lead-wrap.webp',
        alt: 'Porsche Taycan GTS Sport Turismo wrapped in Satin Deep Emerald-Teal with gloss-black window trim and satin-black wheels inside a sealed concrete studio bay',
      },
      {
        id: 'edge-tuck-craft',
        code: 'DETAIL 02',
        category: 'wraps',
        categoryLabel: 'Color Wraps',
        layoutRole: 'portrait',
        vehicle: 'Fender Return & Seam Tuck',
        finishSpec: 'Knifeless Fold Behind Trim',
        bayTime: '4–5 Days',
        note: 'Micro-squeegee fold tucked behind detached fender returns under bay LEDs.',
        src: '/images/detail-tucked-edge.webp',
        alt: 'Close-up of gloved wrap technician using a precision micro-squeegee to tuck satin metallic green vinyl wrap neatly behind a detached front fender edge',
      },
      {
        id: 'window-chrome-delete',
        code: 'DETAIL 03',
        category: 'chrome-delete',
        categoryLabel: 'Chrome Deletes',
        layoutRole: 'portrait',
        vehicle: 'Gloss-Black Window Chrome Delete',
        finishSpec: 'Gloss-Black Moldings & Mirror Cap',
        bayTime: '1 Day',
        note: 'Single-run seam tucked cleanly beneath factory rubber window seals.',
        src: '/images/detail-chrome-delete.webp',
        alt: 'Vertical close-up of gloss-black vinyl chrome-deleted window trim and mirror cap contrasting against a satin slate-grey performance sedan',
      },
      {
        id: 'ceramic-clarity',
        code: 'DETAIL 04',
        category: 'correction',
        categoryLabel: 'Correction & Ceramic',
        layoutRole: 'portrait',
        vehicle: 'Multi-Stage Correction & Ceramic Seal',
        finishSpec: '2-Stage Level + Hydrophobic Ceramic',
        bayTime: '2–3 Days',
        note: 'Swirl-free clarity under bay LEDs with tight water beading.',
        src: '/images/detail-paint-polish.webp',
        alt: 'Vertical studio close-up of a freshly corrected and ceramic-coated metallic midnight-blue sports car fender showing tight water beads and crisp LED reflection',
      },
      {
        id: 'supra-ceramic',
        code: 'BUILD 05',
        category: 'correction',
        categoryLabel: 'Correction & Ceramic',
        layoutRole: 'landscape',
        vehicle: 'Toyota GR Supra',
        finishSpec: 'Paint Correction + 5-Yr Ceramic',
        bayTime: '3 Days',
        note: 'Compound and jeweling polish cured indoors on Jupiter Rd.',
        src: '/images/build-ceramic-supra.webp',
        alt: 'Rear three-quarter studio view of a freshly paint-corrected and ceramic-coated sapphire-blue Toyota GR Supra on raw concrete bay floor',
      },
      {
        id: 'range-rover-chrome-delete',
        code: 'BUILD 06',
        category: 'chrome-delete',
        categoryLabel: 'Chrome Deletes',
        layoutRole: 'landscape',
        vehicle: 'Range Rover Sport',
        finishSpec: 'Satin Charcoal + Gloss-Black Delete',
        bayTime: '4 Days',
        note: 'Window trim, grille accents, roof panel, and badge blackout.',
        src: '/images/build-chrome-delete-suv.webp',
        alt: 'Front three-quarter view of a matte satin charcoal Range Rover Sport with complete gloss-black chrome delete parked inside a concrete wrap studio',
      },
    ],
  },
  concreteBand: {
    rulesEyebrow: 'HEAT PROTOCOL',
    rulesHeading: 'Why Seams Hold in Texas Summer Heat',
    rules: [
      {
        code: '01',
        title: 'Panel Prep & Iron Decon First',
        detail:
          'Iron dust prints through vinyl and road oils lift edges. Every car gets chemical decon and solvent edge prep before film unrolls.',
      },
      {
        code: '02',
        title: 'Hardware Off, No Knife on Paint',
        detail:
          'Serviceable handles, mirrors, and trim come off so film folds past visible edges, and knifeless tape replaces blade cuts on paint.',
      },
      {
        code: '03',
        title: 'Dedicated Garland Bay, Never Rushed',
        detail:
          'Appointment-only Monday through Saturday so stretched recesses get full post-heating, an overnight check, and a calm pickup walkaround.',
      },
    ],
    reviewsEyebrow: 'GARLAND FEEDBACK',
    reviewsHeading: '5.0★ Google Rating · Garland Client Feedback',
    // Representative local Garland & DFW client feedback excerpts for concept preview.
    reviews: [
      {
        author: 'Hector V.',
        city: 'Garland, TX',
        vehicle: 'Genesis G70 3.3T',
        scopeTag: 'Satin Wrap + Chrome Delete',
        rating: 5,
        text: 'Brought my G70 to Jupiter Rd for a satin wrap and window chrome delete. Handles and corners are tucked so clean it looks factory. Clear text updates from drop-off to pickup.',
      },
      {
        author: 'Alicia N.',
        city: 'Richardson, TX',
        vehicle: 'Audi S5 Sportback',
        scopeTag: '2-Stage Correction + Ceramic',
        rating: 5,
        text: 'Automatic wash brushes had dulled every dark panel on my S5. After DGN polished and ceramic-sealed it indoors, the metallic flake pops again and washes rinse right off.',
      },
      {
        author: 'Trey B.',
        city: 'Rowlett, TX',
        vehicle: 'Chevy Silverado RST',
        scopeTag: 'Chrome Delete + Full Detail',
        rating: 5,
        text: 'Never rushed a step. Blacked out the grille and window trim cleanly, brought the leather back to dry factory matte, and walked me around every seam at pickup.',
      },
    ],
    faqEyebrow: 'BAY REFERENCE',
    faqHeading: 'Wrap Lifespan, Prep & Garland Drop-Off',
    faqTabs: [
      {
        id: 'wrap-lifespan',
        label: 'Vinyl Wrap Lifespan',
        items: [
          {
            code: 'Q01',
            question: 'How long does a cast vinyl wrap hold up in North Texas heat?',
            answer:
              'Cast vinyl lasts 4 to 7 years in DFW when prepped, tucked, and post-heated right. Garage parking and a wrap-safe ceramic topcoat slow UV fade on hoods and roofs.',
          },
          {
            code: 'Q02',
            question: 'Will a vinyl wrap damage factory clear coat when removed?',
            answer:
              'Healthy OEM paint stays intact and shielded from sun and wash marring. Before wrapping, we check for weak resprays or peeling clear coat and flag any removal risk upfront.',
          },
        ],
      },
      {
        id: 'prep-ceramic',
        label: 'Prep & Ceramic',
        items: [
          {
            code: 'Q03',
            question: 'Should I ceramic coat over a new satin or gloss wrap?',
            answer:
              'Yes, especially in Garland sun. Wrap-safe ceramic keeps fingerprints, pollen, and road tar from staining porous satin film without adding gloss.',
          },
          {
            code: 'Q04',
            question: 'Can you correct swirls and coat paint without wrapping?',
            answer:
              'Yes. Multi-stage paint correction, ceramic protection, chrome deletes, and full studio resets are booked weekly alongside color-change wraps.',
          },
        ],
      },
      {
        id: 'garland-dropoff',
        label: 'Garland Drop-Off',
        items: [
          {
            code: 'Q05',
            question: 'How do appointments and written quotes work at 907 S Jupiter Rd?',
            answer:
              'We book by appointment Monday through Saturday (closed Sundays). Log your ticket below or text (609) 920-3703 for an upfront written quote matched to your vehicle and film.',
          },
          {
            code: 'Q06',
            question: 'How should I wash a wrapped or coated vehicle after pickup?',
            answer:
              'Skip brush tunnels. Use pH-neutral hand washes or touchless bays, keep pressure wands 18 inches from seams, and wipe bird droppings promptly.',
          },
        ],
      },
    ],
  },
  ticketForm: {
    headerLocation: 'GARLAND BAY TICKET',
    heading: 'Build Ticket & Bay Quote',
    subheading:
      'Your finish and scope carry right in. Confirm your vehicle for an upfront written quote and 907 S Jupiter Rd bay dates.',
    disciplineOptions: [
      'Full Vinyl Wrap',
      'Chrome Delete / Roof',
      'Correction & Ceramic',
      'Wrap Ceramic Topcoat',
      'Full Detail',
    ],
    finishOptions: [
      'Satin Nardo Grey',
      'Metallic British Green',
      'Matte Stealth Black',
      'Gloss Chalk + Black Roof',
      'Custom Color / Gloss / Satin',
      'Clear Protection Only',
    ],
    vehicleClassOptions: ['Coupe / Sedan', 'SUV / Truck', 'Exotic / Performance'],
    defaultDisciplines: ['Full Vinyl Wrap'],
    defaultFinish: 'Satin Nardo Grey',
    defaultVehicleClass: 'Coupe / Sedan',
    namePlaceholder: 'Devon Castillo',
    phonePlaceholder: '(469) 555-0192',
    vehiclePlaceholder: 'e.g., 2023 Porsche 718 / Dodge Charger / Rivian R1T',
    notesPlaceholder:
      'Desired film color/brand, chrome-delete zones, paint condition, or target Garland drop-off week...',
    submitLabel: 'Log Garland Build Ticket',
    submittingLabel: 'Logging Bay Ticket...',
    successTitle: 'Garland Build Ticket Logged',
    successBody:
      'Your spec sheet is ready for bay review. Expect a direct call or text with upfront film pricing and upcoming 907 S Jupiter Rd bay dates, or text color photos straight to (609) 920-3703.',
  },
  seo: {
    title: 'DGN Garage | Custom Vinyl Wraps, Chrome Deletes & Detailing | Garland, TX',
    description:
      'Custom color-change vinyl wraps, tucked-seam chrome deletes, paint correction, and ceramic protection in Garland, TX (907 S Jupiter Rd). 5.0★ Google rating (18+ reviews). By appointment Mon–Sat.',
    siteUrl: 'https://dgn-garage.v3.cardetailing.hwaqar.me',
    ogImage: '/images/wrap-satin-nardo.webp',
  },
};

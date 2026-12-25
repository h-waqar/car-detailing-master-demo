import { resolveFormsApiEndpoint } from '../lib/forms-api';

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
  startingPrice: string;
  quoteCue: string;
  prepLabel: string;
  prepStandard: string;
  cureLabel: string;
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

export type LookbookCategory = 'wraps' | 'chrome-delete' | 'correction' | 'studio-detail';

export interface LookbookItem {
  id: string;
  code: string;
  category: LookbookCategory;
  categoryLabel: string;
  disciplineValue: string;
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
  siteSlug: string;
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
  phoneDirectLabel: string;
  phoneDirectSubtext: string;
  phoneE164: string;
  phoneHref: string;
  smsHref: string;
  googleRating: string;
  reviewCount: number;
  reviewCountDisplay: string;
  formsApiUrl: string;
  turnstileSiteKey: string;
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
    emailPlaceholder: string;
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
  siteSlug: 'dgn',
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
  phoneDirectLabel: 'Owner Direct',
  phoneDirectSubtext: 'Garland Shop Owner Direct Line',
  phoneE164: '+1-609-920-3703',
  phoneHref: 'tel:+16099203703',
  smsHref: 'sms:+16099203703',
  googleRating: '5.0',
  reviewCount: 18,
  reviewCountDisplay: '18+',
  formsApiUrl: resolveFormsApiEndpoint(
    'dgn',
    import.meta.env.PUBLIC_FORMS_API_URL,
    import.meta.env.PUBLIC_FORMS_API_BASE_URL,
  ),
  turnstileSiteKey: (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '').trim(),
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
      'Custom cast vinyl wraps, chrome deletes, paint correction, and ceramic protection by appointment in Garland.',
    primaryCtaLabel: 'Spec Your Wrap',
    secondaryCtaLabel: 'Owner Direct',
    swatches: [
      {
        id: 'british-green',
        name: 'Metallic British Green',
        shortSpec: 'Gloss Metallic · 4\u20115\u00A0Days',
        thickness: '3.5 mil',
        bayDays: '4–5 Days',
        topcoatNote: 'UV ceramic for hood & roof',
        swatchStyle: 'background: linear-gradient(135deg, #24573F 0%, #102B1E 100%);',
        ticketFinishValue: 'Metallic British Green',
        vehicleLabel: 'Studio Finish · Metallic British Green + Trim Blackout',
        imageSrc: '/images/wrap-british-green.webp',
        imageAlt:
          'Studio finish reference of an Audi RS6 Avant wrapped in Metallic British Green with satin bronze wheels positioned on the right of a dark wrap bay',
      },
      {
        id: 'satin-nardo',
        name: 'Satin Nardo Grey',
        shortSpec: 'Cast Satin · 4\u20115\u00A0Days',
        thickness: '3.5 mil',
        bayDays: '4–5 Days',
        topcoatNote: 'Optional matte wrap ceramic',
        swatchStyle: 'background: linear-gradient(135deg, #8A9098 0%, #686E76 100%);',
        ticketFinishValue: 'Satin Nardo Grey',
        vehicleLabel: 'Studio Finish · Satin Nardo Grey + Trim Blackout',
        imageSrc: '/images/wrap-satin-nardo.webp',
        imageAlt:
          'Studio finish reference of a BMW M4 Competition wrapped in Satin Nardo Grey with gloss-black chrome delete inside a dark concrete wrap bay',
      },
      {
        id: 'stealth-black',
        name: 'Matte Stealth Black',
        shortSpec: 'Ultra-Matte · 4\u00A0Days',
        thickness: '3.5 mil',
        bayDays: '4 Days',
        topcoatNote: 'Matte ceramic stops oil sheen',
        swatchStyle: 'background: linear-gradient(135deg, #272A30 0%, #131518 100%);',
        ticketFinishValue: 'Matte Stealth Black',
        vehicleLabel: 'Studio Finish · Matte Stealth Black + Trim Delete',
        imageSrc: '/images/wrap-stealth-black.webp',
        imageAlt:
          'Studio finish reference of a Mercedes-AMG GT Coupe wrapped in Matte Stealth Black vinyl with gloss-black trim inside a dark concrete wrap bay',
      },
      {
        id: 'gloss-chalk',
        name: 'Gloss Chalk + Black Roof',
        shortSpec: 'Two-Tone Trim · 3\u20114\u00A0Days',
        thickness: '3.5 mil',
        bayDays: '3–4 Days',
        topcoatNote: 'Seamless gloss-black roof tuck',
        swatchStyle: 'background: linear-gradient(135deg, #DADCD8 54%, #14171C 54%);',
        ticketFinishValue: 'Gloss Chalk + Black Roof',
        vehicleLabel: 'Studio Finish · Gloss Chalk + Black Roof',
        imageSrc: '/images/wrap-gloss-chalk.webp',
        imageAlt:
          'Studio finish reference of a Porsche 718 Cayman GT4 in two-tone Gloss Chalk vinyl wrap with contrasting gloss-black roof inside a dark wrap bay',
      },
    ],
  },
  configuratorSection: {
    eyebrow: 'BAY CONFIGURATOR',
    heading: 'Spec Your Build Disciplines',
    subheading:
      'Review our Garland bay standards and starting ranges, then add any discipline to your build ticket.',
  },
  disciplines: [
    {
      id: 'full-wrap',
      code: '01',
      tabLabel: '01 Full Color-Change Wrap',
      title: 'Full Color-Change Wrap',
      bayTime: '4–5 Bay Days',
      startingPrice: 'Typical from $3,200',
      quoteCue: '4–5 Bay Days · Typical from $3,200 · Exact written quote after vehicle spec',
      prepLabel: 'Prep & Disassembly',
      prepStandard: 'Iron decon, clay, solvent edge wipe & hardware pull',
      cureLabel: 'Post-Heat / Curing',
      postHeatOrCure: '190°F IR post-heat on recesses & bumper returns',
      summary:
        'Satin, matte, gloss metallic, or two-tone cast vinyl with serviceable hardware pulled so edges tuck cleanly past panel lines.',
      specs: [
        'Cast wrap films engineered for deep bumpers, mirrors, and rockers',
        'Serviceable handles, mirrors, and trim pulled for tucked seams',
        'Zero blade on paint: knifeless tape along every panel break',
        '190°F infrared post-heat check backed by 12–24 mo seam warranty',
      ],
      ticketValue: 'Full Color-Change Wrap',
    },
    {
      id: 'chrome-delete',
      code: '02',
      tabLabel: '02 Chrome Delete & Roof',
      title: 'Chrome Delete & Roof',
      bayTime: '1–2 Bay Days',
      startingPrice: 'From $450',
      quoteCue: '1–2 Bay Days · From $450 · Exact written quote after vehicle spec',
      prepLabel: 'Prep & Disassembly',
      prepStandard: 'Seal-channel degreasing & tight-corner adhesion prep',
      cureLabel: 'Post-Heat / Curing',
      postHeatOrCure: 'Micro-tuck under window moldings with heat lock',
      summary:
        'Black out factory chrome window trim, grilles, mirror caps, and roof panels in gloss black, satin black, or carbon finish.',
      specs: [
        'Window trim, grilles, diffusers, and badges wrapped tight',
        'Single-piece gloss or satin roofs tucked deep in rain channels',
        'Reversible finish shielding brightwork from North Texas UV haze',
        'Backed by 12–24 mo edge-adhesion warranty; bundles with correction',
      ],
      ticketValue: 'Chrome Delete & Roof',
    },
    {
      id: 'correction-ceramic',
      code: '03',
      tabLabel: '03 Correction & Ceramic',
      title: 'Correction & Ceramic',
      bayTime: '2–3 Bay Days',
      startingPrice: 'From $1,100',
      quoteCue: '2–3 Bay Days · From $1,100 · Exact written quote after vehicle spec',
      prepLabel: 'Surface Decon',
      prepStandard: 'Snow foam, iron bath, clay bar & calibrated light check',
      cureLabel: 'Ceramic Flash & Cure',
      postHeatOrCure: 'Indoor dust-controlled ceramic flash & cure',
      summary:
        'Machine-level wash swirls and clear-coat haze under calibrated bay LEDs, then lock gloss under multi-year ceramic protection.',
      specs: [
        'Compound and jeweling polish matched to factory clear-coat hardness',
        'Solvent panel wipe between stages so defects stay permanently gone',
        'Multi-year hydrophobic ceramic formulated for North Texas sun',
        'Optional wheel faces, brake calipers, trim, and glass coating',
      ],
      ticketValue: 'Correction & Ceramic',
    },
    {
      id: 'studio-reset',
      code: '04',
      tabLabel: '04 Full Studio Detail',
      title: 'Full Studio Detail',
      bayTime: '1 Bay Day',
      startingPrice: 'From $325',
      quoteCue: '1 Bay Day · From $325 · Exact written quote after vehicle spec',
      prepLabel: 'Wash & Cabin Steam',
      prepStandard: 'Hand wash, wheel-barrel decon & dry-vapor cabin steam',
      cureLabel: 'Leather & Sealant Finish',
      postHeatOrCure: 'Dry matte leather seal & slick exterior sealant',
      summary:
        'Inside-and-out studio refresh covering clean wheel barrels, steam-sanitized cabin crevices, dry matte leather, and paint sealant.',
      specs: [
        'pH-neutral hand wash, iron decon, and detailed emblem brushwork',
        'Deep wheel-barrel scrub finished with dry satin tire dressing',
        'Dry-vapor steam across vents, switches, seat rails, and mats',
        'Balanced leather and Alcantara care restoring clean factory matte',
      ],
      ticketValue: 'Full Studio Detail',
    },
  ],
  filmMatrix: {
    heading: 'Cast Vinyl Wrap vs. Color & Stealth PPF',
    subheading:
      'Compare cast vinyl and urethane PPF across color range, rock-chip defense, North Texas lifespan, and starting ranges.',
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
        metric: 'Typical Starting Range',
        castVinyl: 'From $3,200 full vehicle · Exact written quote after vehicle spec',
        colorPpf: 'From $5,800 full vehicle · Exact written quote after vehicle spec',
      },
    ],
    ceramicTopcoatNote:
      'Texas Sun Upgrade: Wrap-safe ceramic slows hood and roof UV fade and keeps hand washes effortless.',
  },
  hotspotsSection: {
    eyebrow: 'SEAM PROTOCOL',
    heading: 'Where Cheap Wraps Fail First',
    subheading:
      'Inspect the 3 bay checkpoints that prevent edge lift and exposed factory paint in North Texas heat.',
    imageSrc: '/images/craft-wrap-hotspot.webp',
    imageAlt:
      'Side view of a Satin Nardo Grey wrapped sports coupe showing flush-reinstalled door handle, tucked front bumper return seam, and deep side rocker recess',
    hotspots: [
      {
        id: 'handles',
        number: '01',
        title: 'Dismounted Door Handles & Window Trim',
        shortLabel: 'Handles & Trim',
        specBadge: 'Hardware Removed',
        detail:
          'Trimming around mounted handles exposes factory paint within weeks. We pull serviceable handles, mirrors, and trim so vinyl wraps past the recess before hardware seats flush.',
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
          'Cast vinyl pulls back if stretched cold into rocker channels or bumper scoops. We infrared-check every tension zone so film stays locked through Garland summers.',
        xPercent: 52,
        yPercent: 74,
      },
    ],
  },
  lookbookSection: {
    eyebrow: 'STUDIO REFERENCE',
    heading: 'Bay Craft & Finish Lookbook',
    subheading:
      'Representative finish plates across color wraps, chrome deletes, paint correction, and full studio detail.',
    filters: [
      { id: 'all', label: 'All Builds' },
      { id: 'wraps', label: 'Color Wraps' },
      { id: 'chrome-delete', label: 'Chrome Deletes' },
      { id: 'correction', label: 'Correction & Ceramic' },
      { id: 'studio-detail', label: 'Studio Detail' },
    ],
    items: [
      {
        id: 'taycan-emerald-teal',
        code: 'BUILD 01',
        category: 'wraps',
        categoryLabel: 'Color Wraps',
        disciplineValue: 'Full Color-Change Wrap',
        layoutRole: 'lead',
        vehicle: 'Porsche Taycan GTS Sport Turismo',
        finishSpec: 'Satin Emerald-Teal Wrap + Black Trim',
        bayTime: '5 Days',
        note: 'Hardware pulled, fender returns tucked deep, and seamless gloss-black window moldings.',
        src: '/images/build-lead-wrap.webp',
        alt: 'Studio finish plate of a Porsche Taycan GTS Sport Turismo wrapped in Satin Deep Emerald-Teal with gloss-black window trim',
      },
      {
        id: 'edge-tuck-craft',
        code: 'DETAIL 02',
        category: 'wraps',
        categoryLabel: 'Color Wraps',
        disciplineValue: 'Full Color-Change Wrap',
        layoutRole: 'portrait',
        vehicle: 'Fender Return & Seam Tuck',
        finishSpec: 'Knifeless Fold Behind Trim',
        bayTime: '4–5 Days',
        note: 'Micro-squeegee fold tucked cleanly behind detached fender returns before IR post-heat.',
        src: '/images/detail-tucked-edge.webp',
        alt: 'Close-up of gloved wrap technician using a precision micro-squeegee to tuck satin metallic green vinyl behind a detached fender edge',
      },
      {
        id: 'window-chrome-delete',
        code: 'DETAIL 03',
        category: 'chrome-delete',
        categoryLabel: 'Chrome Deletes',
        disciplineValue: 'Chrome Delete & Roof',
        layoutRole: 'portrait',
        vehicle: 'Gloss-Black Window Chrome Delete',
        finishSpec: 'Gloss-Black Moldings & Mirror Cap',
        bayTime: '1 Day',
        note: 'Single-run seam tucked cleanly beneath factory rubber window seals with zero exposed chrome.',
        src: '/images/detail-chrome-delete.webp',
        alt: 'Close-up of gloss-black vinyl chrome-deleted window trim and mirror cap contrasting against satin slate-grey bodywork',
      },
      {
        id: 'ceramic-clarity',
        code: 'DETAIL 04',
        category: 'correction',
        categoryLabel: 'Correction & Ceramic',
        disciplineValue: 'Correction & Ceramic',
        layoutRole: 'portrait',
        vehicle: 'Multi-Stage Correction & Ceramic Seal',
        finishSpec: '2-Stage Level + Mirror Ceramic Lock',
        bayTime: '2–3 Days',
        note: 'Swirl-free dry mirror clarity inspected under calibrated overhead bay LEDs before ceramic lock.',
        src: '/images/detail-paint-polish.webp',
        alt: 'Close-up of a freshly paint-corrected and ceramic-coated deep metallic blue hood reflecting crisp overhead bay LED bars',
      },
      {
        id: 'supra-ceramic',
        code: 'BUILD 05',
        category: 'correction',
        categoryLabel: 'Correction & Ceramic',
        disciplineValue: 'Correction & Ceramic',
        layoutRole: 'landscape',
        vehicle: 'Toyota GR Supra',
        finishSpec: 'Paint Correction + 5-Yr Ceramic',
        bayTime: '3 Days',
        note: 'Two-stage compound and jeweling polish cured indoors under dust-controlled bay lighting.',
        src: '/images/build-ceramic-supra.webp',
        alt: 'Rear three-quarter studio finish view of a freshly paint-corrected and ceramic-coated metallic blue Toyota GR Supra',
      },
      {
        id: 'range-rover-chrome-delete',
        code: 'BUILD 06',
        category: 'chrome-delete',
        categoryLabel: 'Chrome Deletes',
        disciplineValue: 'Chrome Delete & Roof',
        layoutRole: 'landscape',
        vehicle: 'Range Rover Sport',
        finishSpec: 'Satin Charcoal + Gloss-Black Delete',
        bayTime: '1–2 Days',
        note: 'Window trim, grille accents, roof rails, and badge blackout tucked cleanly into OEM channels.',
        src: '/images/build-chrome-delete-suv.webp',
        alt: 'Front three-quarter studio finish view of a satin charcoal Range Rover Sport with complete gloss-black chrome delete',
      },
      {
        id: 'cabin-studio-detail',
        code: 'BUILD 07',
        category: 'studio-detail',
        categoryLabel: 'Studio Detail',
        disciplineValue: 'Full Studio Detail',
        layoutRole: 'landscape',
        vehicle: 'Alcantara & Leather Sports Cabin',
        finishSpec: 'Dry-Vapor Steam + Matte Leather Seal',
        bayTime: '1 Day',
        note: 'Crevice steam sanitation, Alcantara pile reset, and zero-grease factory-matte leather seal.',
        src: '/images/build-studio-detail.webp',
        alt: 'Spotless matte-black leather and Alcantara sports car interior cockpit after full studio detail and dry-vapor cabin reset',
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
          'Iron dust prints through vinyl and road oils lift edges. Every vehicle gets chemical decon and solvent edge prep before film unrolls.',
      },
      {
        code: '02',
        title: 'Hardware Off, No Knife on Paint',
        detail:
          'Serviceable handles, mirrors, and trim come off so film folds past visible edges, and knifeless tape replaces blade cuts on clear coat.',
      },
      {
        code: '03',
        title: 'Dedicated Bay & Seam Warranty',
        detail:
          'Appointment-only Monday through Saturday so stretched recesses get 190°F post-heating, an overnight check, and a 12–24 month seam warranty.',
      },
    ],
    reviewsHeading: 'Garland & DFW Client Reviews',
    reviews: [
      {
        author: 'Hector V.',
        city: 'Garland, TX',
        vehicle: 'Genesis G70 3.3T',
        scopeTag: 'Full Color-Change Wrap + Chrome Delete & Roof',
        rating: 5,
        text: 'Brought my G70 to Jupiter Rd for a satin wrap and window chrome delete. Handles and corners are tucked so clean it looks factory. Clear text updates from drop-off to pickup.',
      },
      {
        author: 'Alicia N.',
        city: 'Richardson, TX',
        vehicle: 'Audi S5 Sportback',
        scopeTag: 'Correction & Ceramic',
        rating: 5,
        text: 'Automatic wash brushes had dulled every dark panel on my S5. After DGN polished and ceramic-sealed it indoors, the metallic flake pops again and washes rinse right off.',
      },
      {
        author: 'Trey B.',
        city: 'Rowlett, TX',
        vehicle: 'Chevy Silverado RST',
        scopeTag: 'Chrome Delete & Roof + Full Studio Detail',
        rating: 5,
        text: 'Never rushed a step. Blacked out the grille and window trim cleanly, brought the leather back to dry factory matte, and walked me around every seam at pickup.',
      },
    ],
    faqEyebrow: 'BAY REFERENCE',
    faqHeading: 'Warranty, Prep & Garland Drop-Off',
    faqTabs: [
      {
        id: 'wrap-lifespan',
        label: 'Lifespan & Warranty',
        items: [
          {
            code: 'Q01',
            question: 'How long does a cast vinyl wrap hold up in North Texas heat?',
            answer:
              'Cast vinyl lasts 4 to 7 years in DFW when prepped, tucked, and post-heated properly. Garage parking and a wrap-safe ceramic topcoat slow UV fade on hoods and roofs.',
          },
          {
            code: 'Q02',
            question: 'What workmanship warranty covers tucked seams and edge lift?',
            answer:
              'Every Full Color-Change Wrap and Chrome Delete & Roof build includes a 12–24 month workmanship warranty on tucked seams and edge adhesion, backed alongside the cast film manufacturer warranty. If any recess or corner shifts, we re-set and IR post-heat it in our Garland bay.',
          },
        ],
      },
      {
        id: 'prep-ceramic',
        label: 'Prep & Ceramic',
        items: [
          {
            code: 'Q03',
            question: 'Will a wrap hurt factory clear coat, and should I add wrap ceramic?',
            answer:
              'Healthy OEM clear coat stays shielded and removes cleanly; we inspect for weak resprays before film unrolls. Adding wrap-safe ceramic keeps pollen, fingerprints, and road tar from staining satin or gloss film in Texas sun.',
          },
          {
            code: 'Q04',
            question: 'Can you book Correction & Ceramic or Full Studio Detail without a wrap?',
            answer:
              'Yes. Correction & Ceramic, Chrome Delete & Roof, and Full Studio Detail are booked weekly as standalone appointments alongside Full Color-Change Wrap builds.',
          },
        ],
      },
      {
        id: 'garland-dropoff',
        label: 'Pricing & Drop-Off',
        items: [
          {
            code: 'Q05',
            question: 'How do starting prices, written quotes, and appointments work at 907 S Jupiter Rd?',
            answer:
              'Starting ballparks are Full Color-Change Wrap from $3,200, Chrome Delete & Roof from $450, Correction & Ceramic from $1,100, and Full Studio Detail from $325. We book Mon–Sat by appointment (Sun closed)—submit your ticket below or text Owner Direct (609) 920-3703 (Garland shop owner direct line) for an exact written quote by text or email.',
          },
          {
            code: 'Q06',
            question: 'How should I wash a wrapped or coated vehicle after pickup?',
            answer:
              'Skip spinning brush tunnels. Use pH-neutral hand washes or touchless bays, keep pressure wands 18 inches away from edges, and wipe bird droppings promptly.',
          },
        ],
      },
    ],
  },
  ticketForm: {
    headerLocation: 'GARLAND BAY TICKET',
    heading: 'Build Ticket & Bay Quote',
    subheading:
      'Pick your disciplines and vehicle specs for an exact written quote by text or email plus open 907 S Jupiter Rd bay dates.',
    disciplineOptions: [
      'Full Color-Change Wrap',
      'Chrome Delete & Roof',
      'Correction & Ceramic',
      'Wrap Ceramic Topcoat',
      'Full Studio Detail',
    ],
    finishOptions: [
      'Metallic British Green',
      'Satin Nardo Grey',
      'Matte Stealth Black',
      'Gloss Chalk + Black Roof',
      'Custom Color / Gloss / Satin',
      'Clear Protection Only',
    ],
    vehicleClassOptions: ['Coupe / Sedan', 'SUV / Truck', 'Exotic / Performance'],
    defaultDisciplines: [],
    defaultFinish: '',
    defaultVehicleClass: 'Coupe / Sedan',
    namePlaceholder: 'Your full name',
    phonePlaceholder: '(469) 555-0192',
    emailPlaceholder: 'you@example.com',
    vehiclePlaceholder: 'e.g., 2023 BMW M3 or Ford Bronco',
    notesPlaceholder:
      'Desired film color/brand, chrome-delete zones, paint condition, or target Garland drop-off week...',
    submitLabel: 'Request Build Quote',
    submittingLabel: 'Logging build ticket…',
    successTitle: 'Garland Build Ticket Logged',
    successBody:
      'Expect a direct text or call within 2 business hours during Mon–Sat bay hours with your written quote and open 907 S Jupiter Rd bay dates.',
  },
  seo: {
    title: 'DGN Garage | Custom Vinyl Wraps, Chrome Deletes & Detailing | Garland, TX',
    description:
      'Custom color-change vinyl wraps, tucked-seam chrome deletes, paint correction, and ceramic protection in Garland, TX (907 S Jupiter Rd). 5.0★ Google rating (18+ reviews). By appointment Mon–Sat.',
    siteUrl: 'https://dgn-garage.v3.cardetailing.hwaqar.me',
    ogImage: '/images/wrap-british-green.webp',
  },
};

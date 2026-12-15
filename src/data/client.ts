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

export interface VerifiedReview {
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
    reviews: VerifiedReview[];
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
  hoursDisplay: 'Mon–Sat: By Appointment (Call / Text for Bay Availability) · Sun: Closed',
  hoursCompact: 'Mon–Sat By Appointment · Sun Closed',
  phoneDisplay: '(609) 920-3703',
  phoneE164: '+1-609-920-3703',
  phoneHref: 'tel:+16099203703',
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
      'Custom cast vinyl color-change wraps, chrome deletes, multi-stage paint correction, and ceramic protection booked by appointment at 907 S Jupiter Rd.',
    primaryCtaLabel: 'Spec Your Wrap',
    secondaryCtaLabel: 'Call / Text',
    swatches: [
      {
        id: 'satin-nardo',
        name: 'Satin Nardo Grey',
        shortSpec: 'Cast Satin · 3.5 mil · 4–5 Bay Days',
        thickness: '3.5 mil',
        bayDays: '4–5 Days',
        topcoatNote: 'Optional matte-safe SiO2 ceramic seal',
        swatchStyle: 'background: linear-gradient(135deg, #8A9098 0%, #686E76 100%);',
        ticketFinishValue: 'Satin Nardo Grey',
        vehicleLabel: 'BMW M4 Competition · Full Satin Color Change + Chrome Delete',
        imageSrc: '/images/wrap-satin-nardo.webp',
        imageAlt:
          'BMW M4 Competition wrapped in Satin Nardo Grey with gloss-black chrome delete inside DGN Garage concrete wrap bay in Garland, TX',
      },
      {
        id: 'british-green',
        name: 'Metallic British Green',
        shortSpec: 'Gloss Metallic · 3.5 mil · 4–5 Bay Days',
        thickness: '3.5 mil',
        bayDays: '4–5 Days',
        topcoatNote: 'UV hydrophobic topcoat recommended for hoods & roofs',
        swatchStyle: 'background: linear-gradient(135deg, #24573F 0%, #102B1E 100%);',
        ticketFinishValue: 'Metallic British Green',
        vehicleLabel: 'Audi RS6 Avant · Gloss Metallic Color Change + Trim Blackout',
        imageSrc: '/images/wrap-british-green.webp',
        imageAlt:
          'Audi RS6 Avant wrapped in deep Metallic British Racing Green with bronze wheels in an industrial concrete wrap studio bay',
      },
      {
        id: 'stealth-black',
        name: 'Matte Stealth Black',
        shortSpec: 'Ultra-Matte + Chrome Delete · 4 Days',
        thickness: '3.5 mil',
        bayDays: '4 Days',
        topcoatNote: 'Matte SiO2 coating prevents glossy sheen spots from oils',
        swatchStyle: 'background: linear-gradient(135deg, #272A30 0%, #131518 100%);',
        ticketFinishValue: 'Matte Stealth Black',
        vehicleLabel: 'Mercedes-AMG GT · Ultra-Matte Stealth Wrap + Full Trim Delete',
        imageSrc: '/images/wrap-stealth-black.webp',
        imageAlt:
          'Mercedes-AMG GT Coupe finished in Ultra-Matte Stealth Black vinyl wrap with gloss-black accents inside a clean Garland wrap bay',
      },
      {
        id: 'gloss-chalk',
        name: 'Gloss Chalk + Black Roof',
        shortSpec: 'Two-Tone Trim Spec · 3–4 Days',
        thickness: '3.5 mil',
        bayDays: '3–4 Days',
        topcoatNote: 'Seamless gloss-black roof tuck paired with knifeless trim lines',
        swatchStyle: 'background: linear-gradient(135deg, #DADCD8 54%, #14171C 54%);',
        ticketFinishValue: 'Gloss Chalk + Black Roof',
        vehicleLabel: 'Porsche 718 Cayman GT4 · Gloss Chalk Body + Gloss Black Roof',
        imageSrc: '/images/wrap-gloss-chalk.webp',
        imageAlt:
          'Porsche 718 Cayman GT4 finished in two-tone Gloss Chalk vinyl wrap with contrasting gloss-black wrapped roof panel in concrete studio bay',
      },
    ],
  },
  configuratorSection: {
    eyebrow: 'GARLAND BAY CONFIGURATOR',
    heading: 'SPEC YOUR BUILD DISCIPLINES',
    subheading:
      'Inspect how we disassemble, post-heat, correct, and coat vehicles at 907 S Jupiter Rd—then toggle any discipline straight onto your Garland build ticket.',
  },
  disciplines: [
    {
      id: 'full-wrap',
      code: '01',
      tabLabel: '01 Full Color Wrap',
      title: 'Full Color-Change Cast Vinyl Wrap',
      bayTime: '4–5 Bay Days',
      prepStandard: 'Iron decon + clay + IPA edge strip + trim/handle removal',
      postHeatOrCure: '190°F IR-verified post-heating on every recess & bumper return',
      summary:
        'Transform factory paint into satin, matte, gloss metallic, or two-tone cast vinyl with hardware safely removed so edges fold cleanly past panel lines.',
      specs: [
        'Cast wrap films engineered for deep bumpers and mirrors without early shrinkage',
        'Dismounted door handles, mirrors, badges & trim where accessible for tucked seams',
        'Zero knife-on-paint cutting—filament knifeless tape used along all exposed panel breaks',
        'Full 190°F infrared post-heat sign-off plus optional wrap-safe SiO2 ceramic topcoat',
      ],
      ticketValue: 'Full Vinyl Wrap',
    },
    {
      id: 'chrome-delete',
      code: '02',
      tabLabel: '02 Chrome Delete & Roof',
      title: 'Chrome Delete, Roof Wraps & Trim Accents',
      bayTime: '1–2 Bay Days',
      prepStandard: 'Deep seal-channel degreasing + adhesive promoter on tight corners',
      postHeatOrCure: 'Precision micro-tuck under rubber window moldings + heat lock',
      summary:
        'Eliminate dated factory chrome around window surrounds, grilles, trunk blades, mirror caps, and roof panels in gloss black, satin black, or carbon weave.',
      specs: [
        'Window trim, front grille surrounds, diffuser accents & side badges wrapped tight',
        'Single-piece gloss-black or stealth roof wraps with tucked rain-channel seams',
        'Reversible finish that shields underlying factory chrome from UV pitting',
        'Pairs cleanly with paint correction or ceramic coating in one Garland drop-off',
      ],
      ticketValue: 'Chrome Delete / Roof',
    },
    {
      id: 'correction-ceramic',
      code: '03',
      tabLabel: '03 Correction & Ceramic',
      title: 'Multi-Stage Paint Correction & Ceramic Protection',
      bayTime: '1–3 Bay Days',
      prepStandard: 'Snow foam + fallout iron dissolution + clay + high-CRI inspection',
      postHeatOrCure: 'Indoor dust-controlled ceramic flash & cure before pickup',
      summary:
        'Machine-level swirl haze, dealer wash marring, and oxidation under calibrated bay lights, then lock corrected clear coat under multi-year hydrophobic SiO2 protection.',
      specs: [
        'Matched rotary / dual-action compound & jeweling polish per clear-coat hardness',
        'IPA panel wipe between passes so defects are genuinely leveled, never glazed over',
        'Multi-year hydrophobic ceramic coating formulated for 105°F North Texas UV heat',
        'Wheel faces, brake calipers, exterior plastics & glass can be coated in the same drop-off',
      ],
      ticketValue: 'Paint Correction',
    },
    {
      id: 'studio-reset',
      code: '04',
      tabLabel: '04 Full Studio Reset',
      title: 'Full Interior & Exterior Studio Detail',
      bayTime: '1 Bay Day',
      prepStandard: 'Safe pre-wash + wheel-barrel iron decon + dry-vapor cabin steam',
      postHeatOrCure: 'Dry OEM-matte leather seal + hydrophobic exterior sealant',
      summary:
        'Methodical inside-and-out studio refresh for daily drivers and weekend toys—deep wheel-barrel cleanup, steam-sanitized cabin crevices, non-greasy matte leather care, and exterior sealant.',
      specs: [
        'Two-bucket hand wash, chemical iron decontamination & tight emblem/grille brush work',
        'Deep wheel-barrel & caliper scrub with dry satin tire dressing (no sling)',
        'High-temp vapor steam across vents, switches, seat rails & carpet mats',
        'pH-neutral leather conditioning restoring clean factory matte texture',
      ],
      ticketValue: 'Full Detail',
    },
  ],
  filmMatrix: {
    heading: 'CAST VINYL WRAP VS. COLOR / STEALTH PPF',
    subheading:
      'Choosing between cast color-change vinyl and thicker color or stealth urethane PPF comes down to color variety, rock-chip exposure, and budget.',
    rows: [
      {
        metric: 'Film Thickness & Material',
        castVinyl: '3–4 mil Cast PVC Vinyl',
        colorPpf: '8–10 mil Self-Healing TPU Urethane',
      },
      {
        metric: 'Color & Finish Library',
        castVinyl: '100+ satin, matte, metallic, chrome-delete & flip tones',
        colorPpf: 'Curated OEM gloss colors & clear/stealth satin over factory paint',
      },
      {
        metric: 'Rock-Chip & Gravel Shield',
        castVinyl: 'Light scuff & UV shield (not rock-chip armor)',
        colorPpf: 'Heavy highway impact absorption + heat self-healing topcoat',
      },
      {
        metric: 'Surface Clarity',
        castVinyl: 'Clean low-peel cast satin, matte, or gloss finish',
        colorPpf: 'Optical paint-like depth with near-zero orange peel',
      },
      {
        metric: 'Texas Climate Lifespan',
        castVinyl: '4–7 Years (longer when garaged + ceramic topped)',
        colorPpf: '7–10 Years under North Texas UV exposure',
      },
      {
        metric: 'Relative Investment',
        castVinyl: 'Lower entry cost for full visual transformation',
        colorPpf: 'Higher upfront tier combining color change + impact armor',
      },
    ],
    ceramicTopcoatNote:
      'Texas Sun Upgrade: Adding a wrap-safe SiO2 ceramic topcoat over satin or gloss vinyl slows horizontal-panel UV chalking on hoods and roofs while making hand washes noticeably faster.',
  },
  hotspotsSection: {
    eyebrow: 'TUCKED SEAM & HEAT PROTOCOL',
    heading: 'WHERE CHEAP WRAPS FAIL FIRST',
    subheading:
      'Tap the 3 numbered build checkpoints on the panel below to see how DGN Garage prevents edge lift and exposed factory paint in North Texas heat.',
    imageSrc: '/images/craft-wrap-hotspot.webp',
    imageAlt:
      'Side architectural view of a finished Satin Nardo Grey wrapped sports coupe showing flush-reinstalled door handle, tucked front bumper return seam, and deep side rocker recess inside a concrete studio bay',
    hotspots: [
      {
        id: 'handles',
        number: '01',
        title: 'Dismounted Door Handles & Window Trim',
        shortLabel: 'Handles & Trim Off',
        specBadge: 'HARDWARE REMOVED',
        detail:
          'Cutting around mounted door handles leaves visible slivers of factory color within weeks. We pull handles, mirror housings, and trim moldings where safely serviceable so vinyl wraps deep behind the recess before hardware goes back flush.',
        xPercent: 68,
        yPercent: 50,
      },
      {
        id: 'bumper-tuck',
        number: '02',
        title: 'Tucked Bumper Return — No Knife on Paint',
        shortLabel: 'Tucked Bumper Return',
        specBadge: 'KNIFELESS SEAMS',
        detail:
          'We wrap 3–5 mm past panel edges and trim inlays with filament knifeless tape rather than scoring bare clear coat—keeping bumper seams tight and factory paint untouched underneath when the wrap is removed years later.',
        xPercent: 27,
        yPercent: 63,
      },
      {
        id: 'post-heat',
        number: '03',
        title: '190°F Post-Heated Recess Lock',
        shortLabel: '190°F Post-Heat Lock',
        specBadge: 'IR THERMOMETER VERIFIED',
        detail:
          'Cast vinyl keeps elastic memory if stretched cold into rocker channels or bumper scoops. We bring every recessed tension zone to 190°F–200°F with an infrared thermometer so film stays planted through 105°F Garland summers.',
        xPercent: 52,
        yPercent: 74,
      },
    ],
  },
  lookbookSection: {
    eyebrow: 'GARLAND BAY ARCHIVE',
    heading: 'RECENT BAY BUILDS & DETAIL WORK',
    subheading:
      'Filter by discipline across full cast color wraps, blacked-out chrome deletes, and multi-stage ceramic corrections.',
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
        finishSpec: 'Satin Deep Emerald-Teal Cast Wrap + Gloss-Black Trim Delete',
        bayTime: '5 Bay Days',
        note: 'Full hardware disassembly, tucked fender returns, and seamless gloss-black window surround blackout.',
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
        finishSpec: 'Knifeless Corner Fold Behind Dismounted Trim',
        bayTime: '4–5 Bay Days',
        note: 'Micro-squeegee edge fold wrapped behind detached fender returns under high-CRI shop lighting.',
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
        finishSpec: 'Cast Gloss-Black Moldings, B-Pillars & Mirror Cap',
        bayTime: '1 Bay Day',
        note: 'Single-run seam alignment tucked cleanly beneath factory rubber window seals.',
        src: '/images/detail-chrome-delete.webp',
        alt: 'Vertical close-up of gloss-black vinyl chrome-deleted window trim and mirror cap contrasting against a satin slate-grey performance sedan',
      },
      {
        id: 'ceramic-clarity',
        code: 'DETAIL 04',
        category: 'correction',
        categoryLabel: 'Correction & Ceramic',
        layoutRole: 'portrait',
        vehicle: 'Multi-Stage Correction & SiO2 Seal',
        finishSpec: '2-Stage Machine Level + Hydrophobic Topcoat',
        bayTime: '2–3 Bay Days',
        note: 'Swirl-free reflection under linear studio LEDs with tight hydrophobic water beading.',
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
        finishSpec: 'Multi-Stage Paint Correction + 5-Yr Ceramic Coating',
        bayTime: '3 Bay Days',
        note: 'Compound & jeweling refinement on metallic sapphire paint cured indoors on 907 S Jupiter Rd.',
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
        finishSpec: 'Satin Charcoal Wrap + Full Gloss-Black Chrome Delete',
        bayTime: '4 Bay Days',
        note: 'Full exterior window trim, front grille accents, roof panel, and badge blackout package.',
        src: '/images/build-chrome-delete-suv.webp',
        alt: 'Front three-quarter view of a matte satin charcoal Range Rover Sport with complete gloss-black chrome delete parked inside a concrete wrap studio',
      },
    ],
  },
  concreteBand: {
    rulesEyebrow: 'TEXAS HEAT ENGINEERING · 907 S JUPITER RD',
    rulesHeading: 'WHY SEAMS DON’T LIFT IN 105°F GARLAND HEAT',
    rules: [
      {
        code: '01',
        title: 'Panel Prep & Iron Decon First',
        detail:
          'Vinyl telegraphs embedded iron dust and lifts wherever road oils linger in trim crevices. Every car gets full chemical decon and triple IPA edge prep before film unrolls.',
      },
      {
        code: '02',
        title: 'Hardware Off, No Knife on Paint',
        detail:
          'Handles, mirror caps, and trim pieces come off cleanly when serviceable so film folds past visible edges—and filament knifeless tape replaces blade cuts on clear coat.',
      },
      {
        code: '03',
        title: 'Dedicated Garland Bay, Never Rushed',
        detail:
          'Strictly by appointment Monday through Saturday so every stretched recess gets 190°F post-heating, overnight tension check, and calm final inspection before keys change hands.',
      },
    ],
    reviewsEyebrow: 'LOCAL GARLAND & DFW TRUST',
    reviewsHeading: 'VERIFIED 5.0★ GOOGLE REPUTATION',
    // Note for outreach launch: swap representative excerpts below with verbatim GBP quotes from DGN Garage's Google profile.
    reviews: [
      {
        author: 'Hector V.',
        city: 'Garland, TX',
        vehicle: 'Genesis G70 3.3T',
        scopeTag: 'SATIN WRAP + CHROME DELETE',
        rating: 5,
        text: 'Brought my G70 to their Jupiter Rd bay for a satin color change and full window chrome delete. Corners and door handles are tucked so tight people assume it rolled out of the factory like that. Clear text updates from drop-off to pickup.',
      },
      {
        author: 'Alicia N.',
        city: 'Richardson, TX',
        vehicle: 'Audi S5 Sportback',
        scopeTag: '2-STAGE CORRECTION + CERAMIC',
        rating: 5,
        text: 'Automatic wash tunnels had left spiderwebbing across every dark panel. After multi-stage correction and ceramic protection at DGN Garage, the metallic flake pops in direct Texas sun and weekly hand washes take half the time.',
      },
      {
        author: 'Trey B.',
        city: 'Rowlett, TX',
        vehicle: 'Chevy Silverado RST',
        scopeTag: 'CHROME DELETE + FULL DETAIL',
        rating: 5,
        text: 'They took their time from start to finish. They blacked out the grille and window trim cleanly, brought the leather seats back to dry factory matte, and walked me around every seam at pickup. Easy 5 stars.',
      },
    ],
    faqEyebrow: 'GARLAND BAY REFERENCE',
    faqHeading: 'WRAP LIFESPAN, PREP & GARLAND DROP-OFF',
    faqTabs: [
      {
        id: 'wrap-lifespan',
        label: 'Vinyl Wrap Lifespan',
        items: [
          {
            code: 'Q01',
            question: 'How long does a cast vinyl wrap hold up in North Texas heat?',
            answer:
              'Quality cast color-change vinyl lasts 4 to 7 years in DFW when prepped, tucked, and post-heated properly. Garage parking when possible and adding a wrap-safe SiO2 topcoat dramatically slow UV fade on flat hoods and roofs.',
          },
          {
            code: 'Q02',
            question: 'Will a vinyl wrap damage my factory clear coat when removed later?',
            answer:
              'Healthy OEM paint stays completely intact—in fact, vinyl shields it from UV and light wash marring. Before wrapping, we check for weak resprays or peeling clear coat and let you know upfront if any panel poses removal risk.',
          },
        ],
      },
      {
        id: 'prep-ceramic',
        label: 'Prep & Ceramic',
        items: [
          {
            code: 'Q03',
            question: 'Should I ceramic coat over a new satin or gloss vinyl wrap?',
            answer:
              'Yes—especially in Garland and East Dallas sun. A matte-safe or gloss wrap ceramic coating keeps fingerprints, pollen, and baked road tar from staining porous satin films without turning matte finishes glossy.',
          },
          {
            code: 'Q04',
            question: 'Can you correct swirls and coat paint without wrapping the car?',
            answer:
              'Absolutely. Multi-stage machine paint correction, ceramic protection, chrome deletes, and full interior/exterior studio resets are booked every week alongside full color-change wraps.',
          },
        ],
      },
      {
        id: 'garland-dropoff',
        label: 'Garland Drop-Off',
        items: [
          {
            code: 'Q05',
            question: 'How do appointments and custom pricing work at 907 S Jupiter Rd?',
            answer:
              'We operate strictly by appointment Monday through Saturday (closed Sundays). Submit your build ticket below or text (609) 920-3703 with your vehicle and target finish—we price accurately to bumper complexity and film choice before locking in bay dates.',
          },
          {
            code: 'Q06',
            question: 'How should I wash a wrapped or coated vehicle after pickup?',
            answer:
              'Avoid spinning-brush tunnels. Stick to wrap-safe pH-neutral hand washes or touchless bays, keep pressure wands at least 18 inches away from panel seams so edges never lift, and wipe bird droppings promptly before acidic spots stain satin film.',
          },
        ],
      },
    ],
  },
  ticketForm: {
    headerLocation: 'RESERVE YOUR GARLAND BAY · 907 S JUPITER RD',
    heading: 'BUILD TICKET & BAY QUOTE',
    subheading:
      'Toggle your disciplines, target finish, and vehicle class—then attach optional color references or current paint photos for an accurate call or text quote.',
    disciplineOptions: [
      'Full Vinyl Wrap',
      'Chrome Delete / Roof',
      'Paint Correction',
      'Ceramic Coating',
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
      'Share desired film color/brand, chrome-delete zones, current paint condition, or target Garland drop-off week...',
    submitLabel: 'LOG GARLAND BUILD TICKET',
    submittingLabel: 'LOGGING BAY TICKET...',
    successTitle: 'GARLAND BUILD TICKET LOGGED',
    successBody:
      'Your spec sheet is ready for bay review. Expect a direct call or text with tailored film pricing and upcoming 907 S Jupiter Rd bay dates—or reach us right away at (609) 920-3703.',
  },
  seo: {
    title: 'DGN Garage | Custom Vinyl Wraps, Chrome Deletes & Detailing — Garland, TX',
    description:
      'Custom color-change vinyl wraps, tucked-seam chrome deletes, multi-stage paint correction, and ceramic protection in Garland, TX (907 S Jupiter Rd). 5.0★ Google rated (18+ reviews). By appointment Mon–Sat.',
    siteUrl: 'https://dgn-garage.v2.cardetailing.hwaqar.me',
    ogImage: '/images/wrap-satin-nardo.webp',
  },
};

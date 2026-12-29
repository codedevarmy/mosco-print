import heroOffsetPressImg from '../assets/images/hero_offset_press_1798548720251.jpg';
import rigidBoxImg from '../assets/images/product_rigid_box_1798548719341.jpg';
import monoCartonImg from '../assets/images/product_mono_carton_1798548718178.jpg';
import fluteShipperImg from '../assets/images/product_flute_shipper_1798548722011.jpg';
import digitalFoilingImg from '../assets/images/product_digital_foiling_1798548721948.jpg';
import prepressStudioImg from '../assets/images/infra_prepress_studio_1798548722691.jpg';

export type RoutePath =
  | '/'
  | '/products'
  | '/services'
  | '/infrastructure'
  | '/support'
  | '/about-us'
  | '/why-choose-us'
  | '/contact-us';

export type PageId =
  | 'home'
  | 'products'
  | 'services'
  | 'infrastructure'
  | 'support'
  | 'about-us'
  | 'why-choose-us'
  | 'contact-us';

export type ProductCategory = 'all' | 'packaging' | 'display' | 'finish';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  badge: string;
  badgeTone?: 'default' | 'accent';
  specLabel: string;
  shortTagline: string;
  description: string;
  image: string;
  alt: string;
  substrates: string[];
  finishes: string[];
  applications: string[];
}

export interface PipelineStage {
  id: 'prepress' | 'press' | 'postpress';
  indexLabel: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  summaryTitle: string;
  summaryText: string;
  paragraphs: string[];
  listHeading: string;
  bullets: string[];
}

export const SITE_INFO = {
  brandShort: 'Mosco Prints',
  brandFull: 'Mosco Prints India Pvt Ltd',
  brandUpper: 'MOSCO PRINTS INDIA PVT. LTD.',
  estTag: 'BENGALURU · EST. 2004',
  email: 'sales@moscoprints.com',
  primaryPhone: '+91 98441 33357',
  phonesDisplay: '+91 98441 33357 / +91 98445 01343',
  contactPhonesDisplay: '+91 - 9844133357, +91 - 9844501343',
  mobileNoCompact: '+91 9844133357',
  address:
    'No. 25/23/1, 1st Cross, Yellakunte Village, Old Mangammana Palya, Bommanahalli, Bengaluru - 560068, India.',
  addressCompact:
    'No.25/23/1, 1st Cross, Yellakunte Village, Old Mangammana Palya, Bommanahalli, Bengaluru - 560068',
  mapsUrl:
    'https://www.google.com/maps?cid=7936323016350217871&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF',
  mapsEmbedUrl:
    'https://maps.google.com/maps?cid=7936323016350217871&z=16&output=embed',
  certifications: ['ISO 9001:2015', 'EcoVadis', 'FSC', 'FSSAI'],
  certificationsFooter: [
    'ISO 9001:2015',
    'EcoVadis',
    'FSC Certified',
    'FSSAI Compliant',
  ],
};

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'Home — Mosco Prints India Pvt Ltd',
  products: 'Products — Mosco Prints India Pvt Ltd',
  services: 'Services — Mosco Prints India Pvt Ltd',
  infrastructure: 'Infrastructure — Mosco Prints India Pvt Ltd',
  support: 'Support — Mosco Prints India Pvt Ltd',
  'about-us': 'About Us — Mosco Prints India Pvt Ltd',
  'why-choose-us': 'Why Choose Us — Mosco Prints India Pvt Ltd',
  'contact-us': 'Contact Us — Mosco Prints India Pvt Ltd',
};

export const PRIMARY_NAV: Array<{ id: PageId; to: RoutePath; label: string }> = [
  { id: 'home', to: '/', label: 'Home' },
  { id: 'products', to: '/products', label: 'Products' },
  { id: 'services', to: '/services', label: 'Services' },
  { id: 'infrastructure', to: '/infrastructure', label: 'Infrastructure' },
  { id: 'support', to: '/support', label: 'Support' },
];

export const COMPANY_NAV: Array<{ id: PageId; to: RoutePath; label: string }> = [
  { id: 'about-us', to: '/about-us', label: 'About Us' },
  { id: 'why-choose-us', to: '/why-choose-us', label: 'Why Choose Us' },
  { id: 'contact-us', to: '/contact-us', label: 'Contact Us' },
];

export const IMAGES = {
  heroOffsetPress: heroOffsetPressImg,
  rigidBox: rigidBoxImg,
  monoCarton: monoCartonImg,
  popDisplay: fluteShipperImg,
  popAdvertisement: '',
  digitalFoiling: digitalFoilingImg,
  prepressStudio: prepressStudioImg,
};

export const HOME_FEATURED_PRODUCTS = [
  {
    id: 'rigid-box',
    title: 'Rigid Box & Digital Foiling',
    description:
      'High-density kappa board luxury boxes finished with spot UV, velvet lamination, and raised digital foil.',
    tag: 'LUXURY · RETAIL',
    image: IMAGES.rigidBox,
    alt: 'Custom Rigid Box with metallic foiling',
  },
  {
    id: 'mono-carton',
    title: 'Mono Carton',
    description:
      'FSC and FSSAI compliant folding cartons built for high-speed automated pharma and food packaging lines.',
    tag: 'PHARMA · FMCG',
    image: IMAGES.monoCarton,
    alt: 'Precision printed Mono Cartons',
  },
  {
    id: 'flute-shipper',
    title: 'P.O.P. & Flute Shipper Box',
    description:
      'Point-of-purchase retail displays and heavy-duty E/B-flute corrugated shipper boxes engineered for transit.',
    tag: 'DISPLAY · TRANSIT',
    image: IMAGES.popDisplay,
    alt: 'P.O.P. Advertisement and Flute Shipper Boxes',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'rigid-box',
    name: 'Rigid Box',
    category: 'packaging',
    badge: 'LUXURY',
    specLabel: '800–1400 GSM',
    shortTagline: 'Magnetic closures & EVA foam inserts',
    description:
      'Bespoke kappa-board rigid boxes for electronics, cosmetics, and corporate gifting with magnetic closures and EVA foam inserts.',
    image: IMAGES.rigidBox,
    alt: 'Rigid Box Packaging',
    substrates: ['800–1400 GSM Kappa Board', 'Art Paper Wrap', 'Textured Specialty Stocks'],
    finishes: ['Raised Digital Foil', 'Velvet / Soft-Touch Lamination', 'Spot UV & Blind Embossing'],
    applications: ['Electronics', 'Cosmetics & Fragrance', 'Luxury Corporate Gifting'],
  },
  {
    id: 'mono-carton',
    name: 'Mono Carton',
    category: 'packaging',
    badge: 'FSC · FSSAI',
    specLabel: '250–450 GSM',
    shortTagline: 'High-speed automated line compatible',
    description:
      'Precision die-cut folding cartons on FBB, SBS, and Cyber XL boards engineered for high-speed pharma and FMCG cartoning lines.',
    image: IMAGES.monoCarton,
    alt: 'Mono Carton Packaging',
    substrates: ['250–450 GSM FBB', 'SBS Virgin Board', 'Cyber XL Packaging Board'],
    finishes: ['Inline Aqueous / UV Coating', 'Braille Embossing', 'Tamper-Evident Lock Cuts'],
    applications: ['Pharmaceuticals', 'Food & Beverage', 'FMCG Retail Shelves'],
  },
  {
    id: 'flute-shipper',
    name: 'Flute & Shipper Box',
    category: 'packaging',
    badge: 'TRANSIT',
    specLabel: '3-PLY / 5-PLY',
    shortTagline: 'Crush-resistant retail & transit cartons',
    description:
      'Litho-laminated E-flute, B-flute, and 5-ply corrugated shipper cartons combining vibrant retail graphics with crush resistance.',
    image: IMAGES.popDisplay,
    alt: 'Flute and Shipper Box',
    substrates: ['E-Flute & B-Flute Corrugation', '3-Ply & 5-Ply Kraft', 'Litho-Laminated Top Sheet'],
    finishes: ['Scuff-Resistant Matte/Gloss Varnish', 'Precision Die-Cut Handholds', 'Water-Resistant Coating'],
    applications: ['E-Commerce Transit', 'Heavy Consumer Appliances', 'Bulk Retail Cartons'],
  },
  {
    id: 'pop-advertisement',
    name: 'P.O.P. / Advertisement',
    category: 'display',
    badge: 'RETAIL',
    specLabel: 'CUSTOM DIE-CUT',
    shortTagline: 'High-visibility retail aisle activations',
    description:
      'Countertop dispensers, danglers, floor standees, posters, and brand activation kits built for high-visibility retail aisles.',
    image: IMAGES.popAdvertisement,
    alt: 'P.O.P. and Retail Advertisement Display',
    substrates: ['High-Bulk Coated Board', 'Sunboard / Foamcore', 'Fluted Display Board'],
    finishes: ['Custom Structural Die-Cut', 'UV Fade-Resistant Inks', 'Flat-Pack Assembly Kit'],
    applications: ['Countertop Dispensers', 'Floor Standees & Danglers', 'In-Store Campaign Kits'],
  },
  {
    id: 'digital-foiling',
    name: 'Digital Foiling',
    category: 'finish',
    badge: 'NO DIE NEEDED',
    badgeTone: 'accent',
    specLabel: '3D UV + FOIL',
    shortTagline: 'Tactile foil with zero tooling delay',
    description:
      'Tactile raised spot UV and metallic gold, silver, and holographic foil embellishments with variable data capability and zero tooling delay.',
    image: IMAGES.digitalFoiling,
    alt: 'Digital Foiling and Raised Spot UV Packaging',
    substrates: ['Laminated Art Card', 'Unfolded Cartons', 'Rigid Box Wraps & Covers'],
    finishes: ['3D Raised Spot UV', 'Metallic Gold & Silver Foil', 'Holographic & Variable Data Foil'],
    applications: ['Limited-Edition Runs', 'Luxury Cosmetics & Wine', 'Premium Brand Collateral'],
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'prepress',
    indexLabel: '01 · PRE-PRESS',
    tabLabel: 'Pre-Press Studio',
    eyebrow: '33+ YEARS TEAM EXPERIENCE',
    title: 'Fully equipped pre-press studio.',
    summaryTitle: 'Fully equipped pre-press studio.',
    summaryText:
      '33+ years of team experience with direct-to-image-setter digital imposition and zero manual stripping.',
    paragraphs: [
      'Mosco Prints has the advantage of being equipped with a full-fledged pre-press studio with all the latest technologies and machineries. The team assigned to pre-press is well experienced (more than 33 years) and highly efficient to handle any challenges.',
      'Digital workflow becomes a reality here—fully imposed flats with colour bars, registration marks, and cut marks are sent directly to the image setter. There is no manual stripping involved, ensuring faster and easier registration on press.',
    ],
    listHeading: 'KEY CAPABILITIES',
    bullets: [
      'Direct-to-image-setter digital imposition',
      'Colour bars, registration & cut marks',
      'Zero manual stripping workflow',
      'Faster, accurate registration on press',
    ],
  },
  {
    id: 'press',
    indexLabel: '02 · PRESS',
    tabLabel: 'Press Floor',
    eyebrow: 'IMPORTED FROM GERMANY & JAPAN',
    title: 'Highly skilled manpower to work round the clock.',
    summaryTitle: 'Round-the-clock press floor.',
    summaryText:
      'Major offset & digital machines imported from Germany and Japan, operated 24/7 by skilled pressmen.',
    paragraphs: [
      "Complementing our recently attained printing machinery, Mosco Prints possesses a Press section where highly skilled manpower works around the clock to implement the client's impressions and aspirations using the latest techniques available in the printing industry.",
      'In this department, all our major machines were imported from Germany and Japan, highlighting our uncompromising commitment to print quality.',
    ],
    listHeading: 'PRESS HIGHLIGHTS',
    bullets: [
      'German & Japanese sheetfed offset presses',
      'High-speed digital production presses',
      '24/7 round-the-clock press operation',
      'Latest industry printing techniques',
    ],
  },
  {
    id: 'postpress',
    indexLabel: '03 · POST-PRESS',
    tabLabel: 'Post-Press Finishing',
    eyebrow: 'AUTOMATED FINISHING',
    title: 'Ensuring finishing result in sync with client requirement.',
    summaryTitle: 'Automated finishing precision.',
    summaryText:
      'High-configuration automated machines and detail-oriented specialists keeping every finish in sync with specs.',
    paragraphs: [
      "Mosco Prints is equipped with high-configuration, automated machines which ensure that the end results are in sync with the client's requirements. A great deal of attention is laid on the finished product by our exceptionally skilled manpower who give attention to detail.",
    ],
    listHeading: 'FINISHING LINE',
    bullets: [
      'High-configuration automated machinery',
      'Precision die-cutting & creasing',
      'Digital 3D spot UV & metallic foiling',
      'Detail-focused finishing inspection',
    ],
  },
];

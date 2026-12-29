import heroOffsetPressImg from '../assets/images/hero_offset_press_1798548720251.jpg';
import rigidBoxImg from '../assets/images/product_rigid_box_1798548719341.jpg';
import monoCartonImg from '../assets/images/product_mono_carton_1798548718178.jpg';
import corrugatedBoxesImg from '../assets/images/product_corrugated_boxes_1798551895840.jpg';
import fluteShipperImg from '../assets/images/product_flute_shipper_1798548722011.jpg';
import popRetailDisplaysImg from '../assets/images/product_pop_retail_displays_1798551898706.jpg';
import commercialPrintingImg from '../assets/images/product_commercial_printing_1798551897709.jpg';
import brochuresCataloguesImg from '../assets/images/product_brochures_catalogues_1798551899419.jpg';
import promotionalPrintingImg from '../assets/images/product_promotional_printing_1798551898931.jpg';
import specialisedPackagingImg from '../assets/images/product_specialised_packaging_1798551899520.jpg';
import digitalFoilingImg from '../assets/images/product_digital_foiling_1798548721948.jpg';
import prepressStudioImg from '../assets/images/infra_prepress_studio_1798548722691.jpg';

export type RoutePath =
  | '/'
  | '/products'
  | '/services'
  | '/infrastructure'
  | '/machines-and-technology'
  | '/quality-and-certifications'
  | '/gallery-and-resources'
  | '/customisation'
  | '/support'
  | '/about-us'
  | '/why-choose-us'
  | '/contact-us';

export type PageId =
  | 'home'
  | 'products'
  | 'services'
  | 'infrastructure'
  | 'machines-and-technology'
  | 'quality-and-certifications'
  | 'gallery-and-resources'
  | 'customisation'
  | 'support'
  | 'about-us'
  | 'why-choose-us'
  | 'contact-us';

export type ProductCategory = 'all' | 'packaging' | 'displays' | 'commercial';

export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  badge: string;
  badgeTone?: 'default' | 'accent';
  specLabel: string;
  shortTagline: string;
  description: string;
  longDescription: string[];
  image: string;
  alt: string;
  gallery: ProductGalleryImage[];
  specsTable: ProductSpecRow[];
  substrates: string[];
  finishes: string[];
  applications: string[];
  compliance?: string;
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

export interface ComplianceReport {
  id: string;
  title: string;
  shortTitle: string;
  docNo: string;
  revision: string;
  date: string;
  pages: number;
  sizeLabel: string;
  file: string;
  summary: string;
  highlights: string[];
}

export interface MachineryItem {
  id: string;
  name: string;
  origin: string;
  category: string;
  spec: string;
  description: string;
  capabilities: string[];
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  detail: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  applications: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  relativeDate: string;
  quote: string;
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
  whatsappPhone: '919844133357',
  whatsappUrl:
    'https://wa.me/919844133357?text=Hello%20Mosco%20Prints%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20printing%20and%20packaging.',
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
  'machines-and-technology': 'Machines & Technology — Mosco Prints India Pvt Ltd',
  'quality-and-certifications': 'Quality & Certifications — Mosco Prints India Pvt Ltd',
  'gallery-and-resources': 'Gallery & Resources — Mosco Prints India Pvt Ltd',
  customisation: 'Customisation — Mosco Prints India Pvt Ltd',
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
  { id: 'customisation', to: '/customisation', label: 'Customisation' },
];

export const COMPANY_NAV: Array<{ id: PageId; to: RoutePath; label: string }> = [
  { id: 'about-us', to: '/about-us', label: 'About Us' },
  { id: 'machines-and-technology', to: '/machines-and-technology', label: 'Machines & Technology' },
  { id: 'quality-and-certifications', to: '/quality-and-certifications', label: 'Quality & Certifications' },
  { id: 'gallery-and-resources', to: '/gallery-and-resources', label: 'Gallery & Resources' },
  { id: 'why-choose-us', to: '/why-choose-us', label: 'Why Choose Us' },
  { id: 'support', to: '/support', label: 'Support' },
  { id: 'contact-us', to: '/contact-us', label: 'Contact Us' },
];

export const IMAGES = {
  heroOffsetPress: heroOffsetPressImg,
  rigidBox: rigidBoxImg,
  monoCarton: monoCartonImg,
  corrugatedBoxes: corrugatedBoxesImg,
  popDisplay: fluteShipperImg,
  popRetailDisplays: popRetailDisplaysImg,
  commercialPrinting: commercialPrintingImg,
  brochuresCatalogues: brochuresCataloguesImg,
  promotionalPrinting: promotionalPrintingImg,
  specialisedPackaging: specialisedPackagingImg,
  digitalFoiling: digitalFoilingImg,
  prepressStudio: prepressStudioImg,
};

export const HOME_FEATURED_PRODUCTS = [
  {
    id: 'rigid-boxes',
    slug: 'rigid-boxes',
    title: 'Rigid Boxes & Digital Foiling',
    description:
      'High-density kappa board luxury boxes finished with spot UV, velvet lamination, and raised digital foil.',
    tag: 'LUXURY · RETAIL',
    image: IMAGES.rigidBox,
    alt: 'Custom Rigid Box with metallic foiling',
  },
  {
    id: 'mono-cartons',
    slug: 'mono-cartons',
    title: 'Mono Cartons',
    description:
      'FSC and FSSAI compliant folding cartons built for high-speed automated pharma and food packaging lines.',
    tag: 'PHARMA · FMCG',
    image: IMAGES.monoCarton,
    alt: 'Precision printed Mono Cartons',
  },
  {
    id: 'flute-and-shipper-boxes',
    slug: 'flute-and-shipper-boxes',
    title: 'Flute & Shipper Boxes',
    description:
      'Heavy-duty litho-laminated E/B-flute corrugated shipper boxes engineered for retail impact and transit strength.',
    tag: 'DISPLAY · TRANSIT',
    image: IMAGES.popDisplay,
    alt: 'Litho-laminated Flute and Shipper Boxes',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'rigid-boxes',
    slug: 'rigid-boxes',
    name: 'Rigid Boxes',
    category: 'packaging',
    categoryLabel: 'Packaging & Boxes',
    badge: 'LUXURY',
    specLabel: '800–1400 GSM',
    shortTagline: 'Magnetic closures, shoulder-neck & EVA foam inserts',
    description:
      'Bespoke kappa-board rigid boxes engineered for electronics, cosmetics, fine confectionery, and executive corporate gifting.',
    longDescription: [
      'Our rigid boxes are built on high-density kappa board wrapped with precision-printed art papers, textured specialty stocks, or dyed cloth coverings. Automated grooving and corner-pasting lines produce crisp 90-degree edges with tight lid tolerances that elevate unboxing quality.',
      'Every structure can be tailored with magnetic flip-top closures, shoulder-neck lifts, drawer sleeves, or telescopic lids, paired with custom-cut EVA foam, velvet-flocked trays, or molded paperboard inserts to hold delicate items securely.',
    ],
    image: IMAGES.rigidBox,
    alt: 'Luxury custom rigid box with metallic foiling and dark matte finish',
    gallery: [
      {
        src: IMAGES.rigidBox,
        alt: 'Luxury rigid box with metallic foil stamping',
        caption: 'Precision wrapped rigid box with clean 90-degree edges',
      },
      {
        src: IMAGES.digitalFoiling,
        alt: 'Raised 3D spot UV and metallic foil finish sample',
        caption: 'Available with raised digital foiling and 3D spot UV',
      },
      {
        src: IMAGES.prepressStudio,
        alt: 'Digital pre-press color proofing studio at Mosco Prints',
        caption: 'Calibrated colour proofing prior to full production',
      },
    ],
    specsTable: [
      { label: 'Core Board', value: '800–1400 GSM Greyboard / Kappa Board' },
      { label: 'Wrap Options', value: '120–170 GSM Coated Art Paper, Kraft, Textured Specialty Stock' },
      { label: 'Structural Styles', value: 'Top-Bottom, Magnetic Flip-Top, Drawer, Shoulder-Neck, Collapsible' },
      { label: 'Internal Fitments', value: 'EVA Foam, Satin/Velvet Trays, Rigid Board Dividers, Pulp Inserts' },
      { label: 'Print Process', value: 'Sheetfed Offset (CMYK + Pantone Spot) & Digital' },
      { label: 'Surface Finishes', value: 'Soft-Touch / Matte / Gloss Lamination, Spot UV, Foil Stamping, Embossing' },
      { label: 'Ordering & Lead Time', value: 'Custom MOQ & schedule quoted per specification' },
    ],
    substrates: [
      '800–1400 GSM Kappa Board',
      'Coated Art Paper & Kraft Wraps',
      'Textured & Dyed Specialty Papers',
    ],
    finishes: [
      'Raised Digital Foil & Hot Foil Stamping',
      'Velvet / Soft-Touch Lamination',
      'Spot UV, Debossing & Blind Embossing',
    ],
    applications: [
      'Consumer Electronics & Gadgets',
      'Cosmetics, Skincare & Fragrance',
      'Executive Corporate Gifting',
      'Jewellery & Luxury Apparel',
      'Artisanal Confectionery & Beverages',
    ],
    compliance: 'ISO 9001:2015 Quality System · FSC-Certified Boards Available',
  },
  {
    id: 'mono-cartons',
    slug: 'mono-cartons',
    name: 'Mono Cartons',
    category: 'packaging',
    categoryLabel: 'Packaging & Boxes',
    badge: 'FSC · FSSAI',
    specLabel: '250–450 GSM',
    shortTagline: 'High-speed automated cartoning line compatible',
    description:
      'Precision die-cut folding cartons manufactured on FBB, SBS, and Cyber XL boards for pharmaceutical, food, and FMCG packaging lines.',
    longDescription: [
      'Engineered for consistent caliper, clean creasing, and trouble-free runnability on high-speed automated cartoning equipment, our mono cartons maintain razor-sharp typography, bar codes, and regulatory micro-text across long production runs.',
      'We produce food-safe and pharma-ready carton formats with straight-line, crash-lock bottom, reverse tuck, and tamper-evident closures—all inspected through strict quality workflows backed by ISO 9001:2015, FSC, and FSSAI standards.',
    ],
    image: IMAGES.monoCarton,
    alt: 'Precision printed mono cartons for pharmaceuticals and FMCG products',
    gallery: [
      {
        src: IMAGES.monoCarton,
        alt: 'Precision printed folding mono cartons',
        caption: 'Sharp die-cut edges and consistent brand colour reproduction',
      },
      {
        src: IMAGES.heroOffsetPress,
        alt: 'Heidelberg offset printing press for high-volume mono cartons',
        caption: 'Produced on German and Japanese multi-colour offset presses',
      },
      {
        src: IMAGES.digitalFoiling,
        alt: 'Metallic foil and tactile spot UV carton embellishment',
        caption: 'Optional metallic foiling, Braille, and tactile varnishes',
      },
    ],
    specsTable: [
      { label: 'Board Grades', value: '250–450 GSM FBB, SBS Virgin Board, Cyber XL, Metallised PET Board' },
      { label: 'Carton Styles', value: 'Reverse/Straight Tuck, Crash-Lock Bottom, Snap-Lock, Window Patch' },
      { label: 'Print Method', value: 'Multi-colour Sheetfed Offset with Inline Coating' },
      { label: 'Security & Pharma', value: 'Braille Embossing, Micro-Text, Tamper-Evident Cuts, Batch Coding Panels' },
      { label: 'Surface Finishes', value: 'Aqueous Coating, UV Gloss/Matte, Drip-Off Varnish, Lamination, Foil' },
      { label: 'Certifications', value: 'FSC-Certified Board & FSSAI Compliant Food-Grade Inks Available' },
      { label: 'Ordering & Lead Time', value: 'Custom MOQ & schedule quoted per specification' },
    ],
    substrates: [
      '250–450 GSM FBB (Folding Box Board)',
      'SBS Virgin Bleached Board',
      'Cyber XL & Metallised Packaging Board',
    ],
    finishes: [
      'Inline Aqueous & UV Drip-Off Coating',
      'Braille Embossing & Window Patching',
      'Tamper-Evident Lock Cuts & Foiling',
    ],
    applications: [
      'Pharmaceuticals & Nutraceuticals',
      'Food, Bakery & Beverage Packs',
      'Personal Care & Cosmetics',
      'FMCG & Household Essentials',
      'Automotive & Hardware Parts',
    ],
    compliance: 'ISO 9001:2015 · FSC-Certified · FSSAI Food-Safe Options',
  },
  {
    id: 'corrugated-boxes',
    slug: 'corrugated-boxes',
    name: 'Corrugated Boxes',
    category: 'packaging',
    categoryLabel: 'Packaging & Boxes',
    badge: 'INDUSTRIAL',
    specLabel: '3 / 5 / 7-PLY',
    shortTagline: 'High-strength engineered cartons for storage & freight',
    description:
      'Durable 3-ply, 5-ply, and 7-ply corrugated boxes crafted in kraft and duplex grades for warehousing, distribution, and heavy industrial protection.',
    longDescription: [
      'Built to withstand stacking loads, humidity variation, and multi-leg transport, our corrugated boxes balance edge-crush strength (ECT) and burst factor (BF) to protect products from factory floor to end customer.',
      'Available in universal slotted cartons (RSC), die-cut self-locking boxes, telescopic trays, and partition-fitted assemblies, each box can be plain-branded, flexo-printed, or litho-laminated for retail shelf readiness.',
    ],
    image: IMAGES.corrugatedBoxes,
    alt: 'Heavy-duty multi-ply kraft corrugated boxes stacked cleanly in studio',
    gallery: [
      {
        src: IMAGES.corrugatedBoxes,
        alt: 'Multi-ply kraft corrugated boxes',
        caption: 'Engineered 3-ply, 5-ply, and 7-ply corrugated box structures',
      },
      {
        src: IMAGES.popDisplay,
        alt: 'Printed litho-laminated corrugated shipper cartons',
        caption: 'Retail-ready litho-laminated outer wrap option',
      },
      {
        src: IMAGES.prepressStudio,
        alt: 'Structural die-line and artwork pre-press verification',
        caption: 'CAD die-line engineering and print registration check',
      },
    ],
    specsTable: [
      { label: 'Wall Construction', value: '3-Ply (Single Wall), 5-Ply (Double Wall), 7-Ply (Heavy Duty)' },
      { label: 'Flute Profiles', value: 'A, B, C, E, and Combined BC / BE Flutes' },
      { label: 'Paper Grades', value: 'Virgin Kraft, Recycled Kraft, White Top Kraft, Duplex Liner' },
      { label: 'Box Formats', value: 'RSC, Half-Slotted, Die-Cut Lock, Telescopic, Inner Partitions & Pads' },
      { label: 'Strength Testing', value: 'Burst Factor (BF) & Edge Crush Test (ECT) Matched to Load' },
      { label: 'Printing Options', value: 'Single/Multi-Colour Flexo or High-Resolution Litho Lamination' },
      { label: 'Ordering & Lead Time', value: 'Custom MOQ & schedule quoted per specification' },
    ],
    substrates: [
      'High-BF Virgin & Recycled Kraft Liners',
      'White-Top Kraft & Duplex Outer Plies',
      'Moisture-Resistant Kraft Grades',
    ],
    finishes: [
      'Flexographic Brand & Handling Marks',
      'Water-Resistant Outer Varnish',
      'Die-Cut Handholds & Interlocking Partitions',
    ],
    applications: [
      'Manufacturing & Industrial Components',
      'FMCG & Beverage Master Cartons',
      'Warehousing & Cold-Chain Distribution',
      'Furniture & Appliances',
      'Export Palletised Cargo',
    ],
    compliance: 'ISO 9001:2015 · 100% Recyclable Fibre-Based Construction',
  },
  {
    id: 'flute-and-shipper-boxes',
    slug: 'flute-and-shipper-boxes',
    name: 'Flute and Shipper Boxes',
    category: 'packaging',
    categoryLabel: 'Packaging & Boxes',
    badge: 'TRANSIT',
    specLabel: 'E / B / F-FLUTE',
    shortTagline: 'Litho-laminated retail & D2C mailer cartons',
    description:
      'Litho-laminated E-flute, B-flute, and F-flute shipper boxes combining crisp offset brand graphics with crush-resistant transit performance.',
    longDescription: [
      'When your outer box doubles as a storefront or first unboxing moment, litho-laminated flute and shipper boxes deliver photographic offset print quality directly bonded onto rigid micro-flute or double-wall corrugated boards.',
      'From sleek self-locking D2C mailer boxes with double-sided inside printing to heavy appliance cartons with die-cut carry handles, we engineer structural fit and protective cushioning in-house.',
    ],
    image: IMAGES.popDisplay,
    alt: 'Printed litho-laminated flute and shipper boxes',
    gallery: [
      {
        src: IMAGES.popDisplay,
        alt: 'Flute and shipper box sample with offset graphics',
        caption: 'High-impact offset top sheet laminated onto crisp E/B flute',
      },
      {
        src: IMAGES.corrugatedBoxes,
        alt: 'Heavy-duty corrugated shipper construction',
        caption: 'Multi-ply strength tailored for courier and pallet transit',
      },
      {
        src: IMAGES.heroOffsetPress,
        alt: 'Offset printing press for vibrant shipper top sheets',
        caption: 'Accurate colour fidelity across full outer box wraps',
      },
    ],
    specsTable: [
      { label: 'Flute Options', value: 'F-Flute, E-Flute, B-Flute, and Combined EB Double Wall' },
      { label: 'Top Sheet', value: '210–350 GSM Duplex, FBB, or Coated Art Board' },
      { label: 'Formats', value: 'D2C Mailer Boxes, Tuck-Top Shippers, Carry-Handle Appliance Cartons' },
      { label: 'Print Quality', value: 'Full-Colour Offset Top Sheet + Optional Inside Flood/Graphic Print' },
      { label: 'Surface Finishes', value: 'Scuff-Resistant Matte/Gloss Lamination, Aqueous Varnish, Spot UV' },
      { label: 'Functional Features', value: 'Tear-Strip Easy Open, Peel-and-Seal Flap, Die-Cut Carry Slots' },
      { label: 'Ordering & Lead Time', value: 'Custom MOQ & schedule quoted per specification' },
    ],
    substrates: [
      'E-Flute, B-Flute & EB-Flute Corrugation',
      'Litho-Laminated Duplex / FBB Top Sheet',
      '3-Ply & 5-Ply High-Strength Kraft Backers',
    ],
    finishes: [
      'Scuff-Resistant Matte or Gloss Coating',
      'Double-Sided Interior & Exterior Printing',
      'Precision Die-Cut Handholds & Easy-Tear Strips',
    ],
    applications: [
      'E-Commerce & D2C Subscription Mailers',
      'Small Consumer Appliances & Electronics',
      'Retail Shelf-Ready Display Shippers',
      'Glassware & Fragile Kit Transit',
      'Footwear & Lifestyle Goods',
    ],
    compliance: 'ISO 9001:2015 · FSC-Certified Top Sheet Options',
  },
  {
    id: 'pop-and-retail-displays',
    slug: 'pop-and-retail-displays',
    name: 'POP and Retail Displays',
    category: 'displays',
    categoryLabel: 'Displays & Custom',
    badge: 'RETAIL',
    specLabel: 'CUSTOM DIE-CUT',
    shortTagline: 'High-visibility floor standees, counters & aisle kits',
    description:
      'Custom structural countertop dispensers, floor standees, shelf talkers, danglers, and retail campaign displays built for quick in-store assembly.',
    longDescription: [
      'Stand out in crowded retail environments with engineered point-of-purchase displays designed to carry product weight reliably while commanding shopper attention from across the aisle.',
      'Our team produces flat-packed floor standing display units (FSDUs), countertop trays, wobblers, danglers, dump bins, and end-cap signage—printed with vivid, fade-resistant inks and kitted store-by-store for effortless rollout.',
    ],
    image: IMAGES.popRetailDisplays,
    alt: 'Modular retail floor standees and countertop POP displays',
    gallery: [
      {
        src: IMAGES.popRetailDisplays,
        alt: 'Floor standing display unit and countertop POP display',
        caption: 'Structural retail displays engineered for clean shelf presence',
      },
      {
        src: IMAGES.popDisplay,
        alt: 'Fluted structural display backing and shipper tray',
        caption: 'Heavy-duty fluted boards support multi-tier product loads',
      },
      {
        src: IMAGES.promotionalPrinting,
        alt: 'Coordinated retail promotional print collateral',
        caption: 'Pair displays with matching danglers, wobblers, and signage',
      },
    ],
    specsTable: [
      { label: 'Display Formats', value: 'Floor Standees (FSDU), Countertop Units, Dump Bins, Danglers, Wobblers' },
      { label: 'Core Substrates', value: 'High-Bulk Coated Board, E/B-Flute Display Board, Sunboard / Foamcore' },
      { label: 'Printing Process', value: 'Large-Format Offset, Digital UV Flatbed & Screen Printing' },
      { label: 'Structural Engineering', value: 'Load-Tested Shelving, Interlocking Flat-Pack Construction' },
      { label: 'Surface Finishes', value: 'Anti-Scuff Matte/Gloss Lamination, UV Fade-Resistant Inks, Spot UV' },
      { label: 'Fulfilment', value: 'Individual Store Kitting & Protective Flat-Pack Shipping' },
      { label: 'Ordering & Lead Time', value: 'Custom MOQ & schedule quoted per specification' },
    ],
    substrates: [
      'Fluted Corrugated Display Board',
      'Sunboard / PVC Foamcore Panels',
      'High-Bulk Coated Folding Board',
    ],
    finishes: [
      'Custom Contour Die-Cutting & Creasing',
      'UV Fade-Resistant Ink Systems',
      'Anti-Scuff Lamination for High-Traffic Aisles',
    ],
    applications: [
      'Supermarket & Hypermarket End-Caps',
      'Pharmacy & Cosmetics Counters',
      'Product Launch Activation Zones',
      'Electronics Showrooms & Retail Chains',
      'Seasonal & Festive Store Campaigns',
    ],
  },
  {
    id: 'commercial-printing',
    slug: 'commercial-printing',
    name: 'Commercial Printing',
    category: 'commercial',
    categoryLabel: 'Commercial & Print',
    badge: 'OFFSET + DIGITAL',
    specLabel: '80–400 GSM',
    shortTagline: 'Consistent high-volume & short-run business print',
    description:
      'High-precision offset and digital commercial printing for corporate stationery, annual reports, books, manuals, labels, and day-to-day enterprise collateral.',
    longDescription: [
      'Operating German and Japanese sheetfed offset presses alongside high-speed digital engines, we deliver razor-sharp typography, calibrated Pantone brand colours, and clean finishing across both short-run agile jobs and high-volume commercial campaigns.',
      'From crisp corporate letterheads, envelopes, and presentation folders to bound user manuals, annual reports, and instructional inserts, our round-the-clock pressroom keeps multi-SKU business print on schedule.',
    ],
    image: IMAGES.commercialPrinting,
    alt: 'Commercial offset printed corporate stationery, manuals, and folders',
    gallery: [
      {
        src: IMAGES.commercialPrinting,
        alt: 'Printed corporate folders, stationery, and reports',
        caption: 'Unified brand colour fidelity across stationery and reports',
      },
      {
        src: IMAGES.heroOffsetPress,
        alt: 'High-speed multi-colour Heidelberg offset press',
        caption: '24/7 offset production floor for large commercial runs',
      },
      {
        src: IMAGES.prepressStudio,
        alt: 'Pre-press colour management and imposition station',
        caption: 'Direct-to-image-setter workflow with zero manual stripping',
      },
    ],
    specsTable: [
      { label: 'Paper Weights', value: '70–400 GSM Uncoated, Maplitho, Matte Art, Gloss Art, Textured Stocks' },
      { label: 'Print Formats', value: 'A6 to Large Sheetfed Offset, Custom Trim Sizes & Variable Digital Data' },
      { label: 'Product Scope', value: 'Annual Reports, Manuals, Stationery, Folders, Product Inserts, Tags' },
      { label: 'Colour Matching', value: 'CMYK Process, Pantone Spot Inks & Calibrated Proofing' },
      { label: 'Binding Options', value: 'Saddle Stitch, Perfect Binding, Hardcover Case Bound, Wiro / Spiral' },
      { label: 'Finishing Options', value: 'Thermal Lamination, Die-Cut Pockets, Numbering, Perforation, Spot UV' },
      { label: 'Ordering & Lead Time', value: 'Custom MOQ & schedule quoted per specification' },
    ],
    substrates: [
      '70–170 GSM Maplitho & Corporate Bond',
      '130–350 GSM Matte & Gloss Art Paper',
      'Textured Specialty & Recycled Stocks',
    ],
    finishes: [
      'Saddle-Stitch, Perfect & Wiro Binding',
      'Die-Cut Presentation Pockets & Creasing',
      'Sequential Numbering, Perforation & Spot UV',
    ],
    applications: [
      'Corporate Identity & Stationery Kits',
      'Annual Reports & Investor Publications',
      'Technical Manuals & Product Inserts',
      'Presentation Folders & Certificates',
      'Hospitality & Education Collateral',
    ],
  },
  {
    id: 'brochures-and-catalogues',
    slug: 'brochures-and-catalogues',
    name: 'Brochures and Catalogues',
    category: 'commercial',
    categoryLabel: 'Commercial & Print',
    badge: 'PUBLICATIONS',
    specLabel: '130–300 GSM',
    shortTagline: 'Multi-page product books, lookbooks & folded brochures',
    description:
      'Editorial-grade folded brochures, tri-folds, product catalogues, and trade show lookbooks finished with crisp binding and tactile cover enhancements.',
    longDescription: [
      'When prospective buyers hold your catalogue, paper weight, ink density, and binding geometry shape how they judge your product line. We print rich photographic spreads with smooth solids, natural skin tones, and crisp hairline tables across every signature.',
      'Choose from compact bi-fold and gate-fold brochures for rapid field distribution, or thick PUR/perfect-bound and thread-sewn catalogues with matte-laminated, spot-UV, or foiled covers built to endure repeated showroom handling.',
    ],
    image: IMAGES.brochuresCatalogues,
    alt: 'Open product catalogue and neatly folded brochures on studio surface',
    gallery: [
      {
        src: IMAGES.brochuresCatalogues,
        alt: 'Multi-page printed catalogue and tri-fold brochures',
        caption: 'Sharp photography reproduction and flat-opening bindings',
      },
      {
        src: IMAGES.digitalFoiling,
        alt: 'Raised spot UV and metallic foil cover enhancement',
        caption: 'Tactile foil and raised UV upgrades for flagship covers',
      },
      {
        src: IMAGES.commercialPrinting,
        alt: 'Coordinated print collateral suite',
        caption: 'Matching price-free spec sheets, folders, and inserts',
      },
    ],
    specsTable: [
      { label: 'Cover Stocks', value: '250–350 GSM Matte/Gloss Art Card, Textured Cover Board' },
      { label: 'Inner Pages', value: '100–170 GSM Silk, Matte, Gloss Art or Uncoated Editorial Paper' },
      { label: 'Folded Formats', value: 'Bi-Fold, Tri-Fold, Z-Fold, Gate-Fold, Roll-Fold, Accordion' },
      { label: 'Bound Formats', value: 'Saddle Stitch, Perfect / PUR Bound, Section-Sewn Hardcover, Wiro' },
      { label: 'Cover Finishes', value: 'Soft-Touch / Matte / Gloss Lamination, Spot UV, Foil Stamping, Embossing' },
      { label: 'Colour System', value: 'High-Line Screen Offset CMYK + Pantone Spot Accents' },
      { label: 'Ordering & Lead Time', value: 'Custom MOQ & schedule quoted per specification' },
    ],
    substrates: [
      '100–170 GSM Matte, Silk & Gloss Art Text',
      '250–350 GSM Heavy Art Card Covers',
      'FSC-Certified & Uncoated Specialty Papers',
    ],
    finishes: [
      'Saddle-Stitch, PUR Perfect & Section-Sewn Binding',
      'Soft-Touch Lamination & Raised Spot UV',
      'Precision Multi-Panel Scoring & Folding',
    ],
    applications: [
      'Industrial & Architectural Product Catalogues',
      'Real Estate & Luxury Lookbooks',
      'Healthcare & Pharma Product Guides',
      'Trade Fair Handouts & Sales Kits',
      'Hospitality & Travel Brochures',
    ],
  },
  {
    id: 'promotional-printing-materials',
    slug: 'promotional-printing-materials',
    name: 'Promotional Printing Materials',
    category: 'commercial',
    categoryLabel: 'Commercial & Print',
    badge: 'CAMPAIGNS',
    specLabel: 'FAST TURNAROUND',
    shortTagline: 'Flyers, posters, standees, desk calendars & event kits',
    description:
      'Campaign-ready flyers, posters, tabletop tents, retail danglers, stickers, coupons, and branded event merchandise engineered for fast turnaround.',
    longDescription: [
      'Coordinated marketing launches demand uniform colours across every touchpoint—from A3 posters and pocket flyers to custom-cut stickers, event passes, table tents, and branded promotional giveaways.',
      'Combining agile digital presses for targeted regional bursts with high-volume sheetfed offset for nationwide campaigns, our facility produces, trims, packs, and dispatches complete promotional kits on tight campaign deadlines.',
    ],
    image: IMAGES.promotionalPrinting,
    alt: 'Assorted promotional print materials including flyers, posters, and tent cards',
    gallery: [
      {
        src: IMAGES.promotionalPrinting,
        alt: 'Promotional flyers, posters, stickers, and table tents',
        caption: 'Multi-format marketing kits matched to exact brand colours',
      },
      {
        src: IMAGES.popRetailDisplays,
        alt: 'In-store promotional retail display units',
        caption: 'Scale campaigns into coordinated floor & countertop displays',
      },
      {
        src: IMAGES.brochuresCatalogues,
        alt: 'Folded promotional handouts and campaign booklets',
        caption: 'Pair flyers with product brochures for trade exhibitions',
      },
    ],
    specsTable: [
      { label: 'Core Formats', value: 'Flyers, Posters, Table Tents, Stickers, Danglers, Badges, Mailers' },
      { label: 'Substrates', value: '90–350 GSM Art Paper, Art Card, Adhesive Vinyl/Paper, Synthetics' },
      { label: 'Print Technology', value: 'High-Speed Offset, Digital Variable Data & Wide-Format' },
      { label: 'Die-Cut & Shape', value: 'Standard Rectangles, Kiss-Cut Sheets, Custom Contour Shapes' },
      { label: 'Personalisation', value: 'Variable QR Codes, Serialised Coupons, Regional Language Sets' },
      { label: 'Finishing Options', value: 'Gloss/Matte Lamination, UV Coating, Eyeleting, Stringing, Bundling' },
      { label: 'Ordering & Lead Time', value: 'Custom MOQ & schedule quoted per specification' },
    ],
    substrates: [
      '90–350 GSM Gloss & Matte Art Paper/Card',
      'Adhesive Paper, PVC & Vinyl Sticker Stock',
      'Non-Tearable Synthetic Event Media',
    ],
    finishes: [
      'Kiss-Cut & Custom Contour Die-Cutting',
      'Variable QR Codes & Serial Numbering',
      'Aqueous/UV Coating, Eyeleting & Kitting',
    ],
    applications: [
      'Product Launches & Retail Promotions',
      'Trade Shows, Conferences & Expos',
      'Restaurant Table Tents & Menus',
      'Dealer & Channel Partner Kits',
      'Festive & Seasonal Campaigns',
    ],
  },
  {
    id: 'specialised-packaging-and-customised-printing',
    slug: 'specialised-packaging-and-customised-printing',
    name: 'Specialised Packaging and Customised Printing Products',
    category: 'displays',
    categoryLabel: 'Displays & Custom',
    badge: 'BESPOKE',
    badgeTone: 'accent',
    specLabel: '3D UV + FOIL',
    shortTagline: 'Tooling-free digital foiling, bespoke inserts & gift kits',
    description:
      'One-of-a-kind structural packaging, raised digital foiling, textured metallic finishes, custom die-cut sleeves, and limited-edition presentation sets.',
    longDescription: [
      'For flagship launches, collector editions, and technically demanding enclosures, our specialised packaging division combines structural CAD prototyping with tactile finishing—including 3D raised spot UV and metallic digital foiling with zero die-making delay.',
      'From multi-tier unboxing kits with precision inserts and belly bands to anti-counterfeit holographic accents, variable-data luxury sleeves, and eco-engineered paperboard alternatives, we build customised print solutions around your exact brief.',
    ],
    image: IMAGES.specialisedPackaging,
    alt: 'Specialised custom packaging with tactile embossing, sleeves, and metallic foil',
    gallery: [
      {
        src: IMAGES.specialisedPackaging,
        alt: 'Bespoke textured packaging and custom printed sleeves',
        caption: 'Custom structural engineering tailored for flagship launches',
      },
      {
        src: IMAGES.digitalFoiling,
        alt: 'Close-up of raised 3D UV and holographic digital foiling',
        caption: 'Zero-tooling raised digital foil in gold, silver & holographic',
      },
      {
        src: IMAGES.rigidBox,
        alt: 'Luxury rigid presentation box enclosure',
        caption: 'Combine bespoke inserts with premium kappa-board boxes',
      },
    ],
    specsTable: [
      { label: 'Bespoke Scope', value: 'Custom Die-Cut Boxes, Sleeves, Belly Bands, Presentation Kits, Inserts' },
      { label: 'Specialty Substrates', value: 'Textured Cotton/Dyed Papers, Kraft, Metallic Board, Kappa Board, Synthetics' },
      { label: 'Tactile Finishes', value: '3D Raised Digital Foil, Holographic Foil, Multi-Level Emboss, Laser-Cut' },
      { label: 'Variable Data', value: 'Personalised Names, Edition Numbers, Unique Foil Patterns' },
      { label: 'Prototyping', value: 'CAD Structural Dielines, White Dummies & Wet Press Proofs' },
      { label: 'Special Properties', value: 'Anti-Counterfeit Accents, Tamper Seals, Moisture-Barrier Coatings' },
      { label: 'Ordering & Lead Time', value: 'Custom MOQ & schedule quoted per specification' },
    ],
    substrates: [
      'Dyed, Cotton & Textured Specialty Boards',
      'Metallised PET, Holographic & Foil-Laminated Stocks',
      'Heavy Kappa Board with Custom Protective Inserts',
    ],
    finishes: [
      '3D Raised Spot UV & Digital Metallic Foil',
      'Multi-Level Blind Embossing & Debossing',
      'Precision Laser-Cutting, Die-Cut Sleeves & Ribbon Pulls',
    ],
    applications: [
      'Limited-Edition & Collector Launches',
      'Premium Spirits, Cosmetics & Fragrance',
      'Bespoke Corporate & Event Welcome Kits',
      'High-Value Electronics & Watch Packaging',
      'Sustainable Plastic-Free Structural Conversions',
    ],
    compliance: 'ISO 9001:2015 · EcoVadis · FSC-Certified Materials Available',
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(
  product: ProductItem,
  limit = 3
): ProductItem[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.slug !== product.slug && item.category === product.category
  );
  const others = PRODUCTS.filter(
    (item) => item.slug !== product.slug && item.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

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

export const PRINT_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'offset-printing',
    index: '01',
    title: 'Multi-Colour Offset Printing',
    description:
      'High-resolution sheetfed CMYK and Pantone spot-colour production with inline UV and aqueous coating for long and mid-volume runs.',
    detail: 'Komori 528 & Heidelberg CD74',
  },
  {
    id: 'digital-printing',
    index: '02',
    title: 'Digital & Variable-Data Print',
    description:
      'Short-run commercial collateral, personalised campaign kits, serialised QR codes, and rapid pre-production colour proofs without plate setup.',
    detail: 'Fast turnaround · Agile MOQs',
  },
  {
    id: 'rigid-packaging',
    index: '03',
    title: 'Structural & Rigid Packaging',
    description:
      'Kappa-board rigid boxes, mono cartons, corrugated shippers, and litho-laminated flute boxes engineered for shelf appeal and transit loads.',
    detail: '250–1400 GSM board range',
  },
  {
    id: 'foiling-uv',
    index: '04',
    title: '3D Spot UV & Digital Foiling',
    description:
      'Raised tactile gloss UV, metallic gold/silver/holographic digital foil, blind embossing, and soft-touch velvet lamination.',
    detail: 'Zero-tooling digital foiling',
  },
  {
    id: 'prepress-proofing',
    index: '05',
    title: 'Pre-Press & Colour Management',
    description:
      'Direct-to-image-setter digital imposition, CAD die-line prototyping, white dummies, and calibrated press proofs with zero manual stripping.',
    detail: '33+ years specialist team',
  },
  {
    id: 'pop-fulfilment',
    index: '06',
    title: 'POP Displays & Pan-India Dispatch',
    description:
      'Floor standees, countertop trays, retail signage kits, store-wise bundling, and scheduled logistics straight from our Bommanahalli plant.',
    detail: 'End-to-end kitting & delivery',
  },
];

export const MACHINERY_HIGHLIGHTS: MachineryItem[] = [
  {
    id: 'komori-528',
    name: 'Komori 528',
    origin: 'Japan',
    category: '5-Colour Offset Press',
    spec: '5-Colour + Inline UV Coating',
    description:
      'High-speed Japanese multi-colour sheetfed offset press delivering dense solids, crisp halftone gradients, and instant inline UV curing in a single pass.',
    capabilities: [
      'CMYK + spot Pantone colour tower',
      'Inline UV varnish & gloss/matte protection',
      'Tight automated sheet registration',
    ],
  },
  {
    id: 'heidelberg-cd74',
    name: 'Heidelberg CD74',
    origin: 'Germany',
    category: '4-Colour Offset Press',
    spec: '4-Colour + Inline Coating',
    description:
      'Precision German offset press built for versatile substrate thicknesses—handling commercial art paper through heavy packaging carton boards consistently.',
    capabilities: [
      'Consistent dot sharpness across long runs',
      'Inline aqueous coating unit',
      'Fast makeready for multi-SKU carton jobs',
    ],
  },
  {
    id: 'digital-foiling-line',
    name: 'Digital Press & 3D Foiling Line',
    origin: 'Production Digital',
    category: 'Variable & Embellishment',
    spec: 'Short-Run + Raised Metallic Foil',
    description:
      'On-demand digital engines paired with zero-tooling raised spot UV and metallic digital foiling for limited editions, mockups, and fast launches.',
    capabilities: [
      'Tooling-free metallic & holographic foil',
      'Raised 3D spot UV tactile effects',
      'Rapid proofs & personalised editions',
    ],
  },
  {
    id: 'postpress-finishing',
    name: 'Automated Post-Press & Rigid Line',
    origin: 'Finishing Floor',
    category: 'Converting & Binding',
    spec: 'Die-Cutting · Folding · Grooving',
    description:
      'High-configuration automated cutting, creasing, lamination, grooving, folder-gluing, and binding systems operated under lean 5S workflows.',
    capabilities: [
      'Precision die-cutting, Braille & creasing',
      'Rigid box wrapping & corner pasting',
      'Saddle-stitch, PUR & hardcover binding',
    ],
  },
];

export const COMPLIANCE_REPORTS: ComplianceReport[] = [
  {
    id: 'csr-report-2023-24',
    title: 'Corporate Sustainability Report 2023–2024',
    shortTitle: 'CSR Report 2023–24',
    docNo: 'MPIPL/ESG/430',
    revision: 'Rev. 00',
    date: 'FY 2023–2024',
    pages: 108,
    sizeLabel: '5.5 MB',
    file: '/assets/aistudio/CSR_Report_2023-2024_-_updated_830dc92c.pdf',
    summary:
      'Annual GRI-aligned sustainability disclosure detailing governance, environmental, and social performance across our Bengaluru manufacturing unit.',
    highlights: [
      '100% ethics & sustainable procurement training',
      '142 employees with 28% women representation',
      'Zero confirmed corruption or safety incidents',
    ],
  },
  {
    id: 'csr-policy-manual',
    title: 'CSR Policy Manual',
    shortTitle: 'CSR Policy Manual',
    docNo: 'MPIPL/CSRMS/PM-001',
    revision: 'Issue 03 · Rev. 00',
    date: 'Reviewed Mar 2024',
    pages: 188,
    sizeLabel: '1.5 MB',
    file: '/assets/aistudio/CSR-POLICY-MANUAL_ef2e9c91.pdf',
    summary:
      'Comprehensive manual containing 33 reviewed policies spanning environment, product safety, labour rights, DEI, info security, and ethical sourcing.',
    highlights: [
      '33 documented ESG & compliance policies',
      'Supplier Sustainability Code of Conduct',
      'Sustainable wood & green procurement rules',
    ],
  },
  {
    id: 'ghg-emission-report',
    title: 'GHG Emission Report',
    shortTitle: 'GHG Emission Report',
    docNo: 'MPIPL/ESG/F-480',
    revision: 'Issue 01 · Rev. 00',
    date: '12 Aug 2024',
    pages: 4,
    sizeLabel: '512 KB',
    file: '/assets/aistudio/GHG-Emission-Report_a083517a.pdf',
    summary:
      'Scope 1, 2, and 3 greenhouse gas inventory for April 2023 to March 2024 along with our near-term reduction and 2030 Net Zero roadmap.',
    highlights: [
      '20,630.796 MT CO₂e total tracked inventory',
      '10% emission reduction target for 2024–25',
      'Committed Net Zero target by 2030',
    ],
  },
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    id: 'pharma',
    name: 'Pharmaceuticals & Nutraceuticals',
    applications: 'Mono cartons, Braille embossing, tamper-evident packs & dosage inserts',
  },
  {
    id: 'food-beverage',
    name: 'Food & Beverage',
    applications: 'FSSAI food-safe cartons, bakery sleeves, confectionery & gift tins/boxes',
  },
  {
    id: 'fmcg',
    name: 'FMCG & Personal Care',
    applications: 'High-volume folding cartons, master shippers & promotional shelf packs',
  },
  {
    id: 'electronics',
    name: 'Consumer Electronics',
    applications: 'Kappa-board rigid boxes, EVA foam inserts & litho-laminated appliance cartons',
  },
  {
    id: 'retail',
    name: 'Retail & Supermarkets',
    applications: 'Floor standees (FSDUs), countertop POP trays, danglers & seasonal displays',
  },
  {
    id: 'cosmetics',
    name: 'Cosmetics & Fragrance',
    applications: 'Soft-touch luxury boxes, raised digital foiling & multi-level embossing',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & D2C',
    applications: 'Inside-printed mailer boxes, self-lock shippers & unboxing welcome kits',
  },
  {
    id: 'corporate',
    name: 'Apparel & Corporate Gifting',
    applications: 'Magnetic presentation boxes, event kits, catalogues & brand stationery',
  },
];

export const TEMP_GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Rajesh Nair',
    role: 'Procurement Lead',
    company: 'HealthFirst Formulations (Sample)',
    rating: 5,
    relativeDate: '2 months ago',
    quote:
      'Consistent carton registration and crisp micro-text across large pharma batches. Their pre-press proofing team caught a barcode clearance issue before we went to press.',
  },
  {
    id: 'rev-2',
    author: 'Ananya Deshmukh',
    role: 'Brand Manager',
    company: 'Aura Botanicals (Sample)',
    rating: 5,
    relativeDate: '3 months ago',
    quote:
      'We moved our magnetic rigid boxes and raised foil cartons to Mosco Prints. Edge sharpness, soft-touch lamination, and on-time Bengaluru dispatch have been dependable.',
  },
  {
    id: 'rev-3',
    author: 'Vikramaditya Rao',
    role: 'Operations Head',
    company: 'Kaveri Consumer Goods (Sample)',
    rating: 5,
    relativeDate: '5 months ago',
    quote:
      'From litho-laminated shippers to retail countertop POP displays, working with one coordinated offset and finishing facility cut our vendor handoffs significantly.',
  },
];

export interface EquipmentGroup {
  id: string;
  index: string;
  stage: string;
  title: string;
  summary: string;
  applications: string[];
}

export const MACHINES_AND_TECHNOLOGY_GROUPS: EquipmentGroup[] = [
  {
    id: 'offset-and-digital-printing',
    index: '01',
    stage: 'Press Floor',
    title: 'Offset and digital printing machines',
    summary:
      'Core sheetfed offset and production digital printing capability covering commercial collateral, cartons, packaging wraps, and short-run jobs.',
    applications: [
      'Mid-to-high volume multi-colour commercial and packaging runs',
      'Short-run digital editions, proofing, and variable-data prints',
      'Process and spot-colour reproduction across paper and carton board',
    ],
  },
  {
    id: 'automatic-cutting-machines',
    index: '02',
    stage: 'Converting',
    title: 'Automatic cutting machines',
    summary:
      'Programmable sheet guillotining and trimming systems for accurate stock preparation prior to printing and final post-press sizing.',
    applications: [
      'Pre-press sheet squaring and substrate sizing',
      'High-volume trimming for brochures, inserts, and commercial print',
      'Consistent dimensional accuracy across stacked runs',
    ],
  },
  {
    id: 'die-cutting-machines',
    index: '03',
    stage: 'Structural Forming',
    title: 'Die-cutting machines',
    summary:
      'Precision cutting, creasing, scoring, and perforation equipment used to convert flat printed sheets into structural packaging blanks.',
    applications: [
      'Mono cartons, tuck-end boxes, and window-cut sleeves',
      'Fluted shippers, inserts, and retail POP display silhouettes',
      'Clean fold lines, lock tabs, and custom structural shapes',
    ],
  },
  {
    id: 'folder-gluer-machines',
    index: '04',
    stage: 'Carton Assembly',
    title: 'Folder-gluer machines',
    summary:
      'Automated folding and adhesive application lines designed to assemble flat die-cut blanks into finished cartons ready for packing.',
    applications: [
      'Straight-line and crash-lock bottom mono cartons',
      'Double-wall and specialised structural folding cartons',
      'Consistent glue seam alignment for high-speed filling lines',
    ],
  },
  {
    id: 'lamination-machines',
    index: '05',
    stage: 'Surface Protection',
    title: 'Lamination machines',
    summary:
      'Protective film and surface-coating equipment enhancing scuff resistance, moisture barrier performance, and tactile presentation.',
    applications: [
      'Matte, gloss, and soft-touch protective laminations',
      'Book covers, rigid box wraps, and durable mono cartons',
      'Retail display boards and heavy-handling print pieces',
    ],
  },
  {
    id: 'foiling-and-embossing',
    index: '06',
    stage: 'Embellishment',
    title: 'Foiling and embossing equipment',
    summary:
      'Decorative finishing systems for metallic highlights, tactile relief, and premium shelf differentiation on cartons and rigid packaging.',
    applications: [
      'Metallic and decorative foil stamping accents',
      'Blind embossing and debossing for logo and pattern depth',
      'Luxury gift boxes, cosmetic cartons, and brand collateral',
    ],
  },
  {
    id: 'binding-and-finishing',
    index: '07',
    stage: 'Post-Press',
    title: 'Binding and finishing equipment',
    summary:
      'Complete post-press assembly capability for multi-page publications, corporate stationery, kits, and value-added packaging finishes.',
    applications: [
      'Brochure, catalogue, manual, and book binding formats',
      'Folding, collating, scoring, corner rounding, and kitting',
      'Final inspection, bundling, and dispatch preparation',
    ],
  },
  {
    id: 'prepress-and-quality-control',
    index: '08',
    stage: 'Pre-Press & QA',
    title: 'Pre-press and quality-control equipment',
    summary:
      'Digital workflow, plate-making, proofing, and inspection equipment supporting colour accuracy and repeatability before and after press runs.',
    applications: [
      'Digital imposition, trapping, and structural dieline verification',
      'Proof checking and press-side colour consistency monitoring',
      'Batch-level print, registration, and finishing inspection',
    ],
  },
];

export interface CertificationRecord {
  id: string;
  code: string;
  name: string;
  category: string;
  summary: string;
  scope: string[];
  verificationStatus: string;
}

export const VERIFIED_CERTIFICATIONS: CertificationRecord[] = [
  {
    id: 'iso-9001-2015',
    code: 'ISO 9001:2015',
    name: 'Quality Management System',
    category: 'Quality Management',
    summary:
      'Framework guiding continual process improvement, documented operating procedures, customer satisfaction tracking, and statutory compliance across print and packaging production.',
    scope: [
      'Design, manufacture & supply of cartons, labels, posters, stickers, and books',
      'Dedicated QMS oversight across pre-press, press, post-press, and dispatch',
      'Employee involvement in defect prevention and corrective action',
    ],
    verificationStatus: 'Certificate copy available on request',
  },
  {
    id: 'ecovadis',
    code: 'EcoVadis',
    name: 'Business Sustainability Assessment',
    category: 'ESG & Sustainability',
    summary:
      'Independent sustainability assessment framework evaluating environmental stewardship, labour and human rights practices, ethics, and sustainable procurement across operations.',
    scope: [
      'Environment, energy, water, and waste tracking',
      'Workplace health, safety, diversity, and fair labour policies',
      'Ethics training, whistleblowing safeguards, and supplier audits',
    ],
    verificationStatus: 'Assessment record available on request',
  },
  {
    id: 'fsc',
    code: 'FSC',
    name: 'Forest Stewardship Council Sourcing',
    category: 'Responsible Materials',
    summary:
      'Certified paper and wood-based board options supporting responsible forestry, material traceability, and reduced reliance on unverified virgin fibre sources.',
    scope: [
      'FSC-certified folding carton boards and art papers available',
      'Documented Sustainable Wood Procurement Policy (Policy 24)',
      'Supplier verification and traceability aligned with green procurement rules',
    ],
    verificationStatus: 'Material declaration available per order',
  },
  {
    id: 'fssai',
    code: 'FSSAI',
    name: 'Food-Safe Packaging Compliance',
    category: 'Food & Product Safety',
    summary:
      'Compliance-ready packaging workflows and food-grade material/ink options engineered for food, bakery, confectionery, and beverage carton applications.',
    scope: [
      'Food-safe board and low-migration ink options on request',
      'Clean handling and customer health & safety controls (GRI 416)',
      'Zero reported customer health and safety incidents in FY 2023–24',
    ],
    verificationStatus: 'Specification compliance sheet available on request',
  },
];

export interface QualityStandardItem {
  id: string;
  index: string;
  title: string;
  reference: string;
  description: string;
  checkpoints: string[];
}

export const QUALITY_STANDARDS_FRAMEWORKS: QualityStandardItem[] = [
  {
    id: 'gri-reporting',
    index: '01',
    title: 'GRI-Aligned Sustainability Reporting',
    reference: 'Doc No: MPIPL/ESG/430 · Rev. 00',
    description:
      'Annual sustainability disclosures structured around Global Reporting Initiative (GRI) indicators covering governance, environmental impact, and social performance.',
    checkpoints: [
      'Covers FY 2023–24 across Bengaluru headquarters & manufacturing unit',
      'Tracks energy, water, waste, emissions, OHS, DEI, and ethics KPIs',
      'Full 108-page report published for stakeholder review',
    ],
  },
  {
    id: 'ghg-protocol',
    index: '02',
    title: 'GHG Protocol Emissions Accounting',
    reference: 'Doc No: MPIPL/ESG/F-480 · Issue 01',
    description:
      'Corporate Scope 1, 2, and 3 greenhouse gas inventory following the Greenhouse Gas Protocol operational control approach with published reduction targets.',
    checkpoints: [
      '20,630.796 MT CO₂e total Scope 1–3 emissions tracked (FY 2023–24)',
      '10% near-term reduction target set for FY 2024–25',
      'Committed Net Zero roadmap targeting 2030',
    ],
  },
  {
    id: 'csr-management-system',
    index: '03',
    title: 'CSR Management System Manual',
    reference: 'Doc No: MPIPL/CSRMS/PM-001 · Issue 03',
    description:
      '33 annually reviewed corporate policies governing energy, water, air quality, product safety, labour rights, anti-corruption, information security, and green procurement.',
    checkpoints: [
      'Initial issue March 2022; second annual review completed March 2024',
      'Includes Supplier Sustainability Code of Conduct (Policy 31)',
      'Backed by whistleblowing, ethics & non-retaliation procedures',
    ],
  },
  {
    id: 'customer-product-safety',
    index: '04',
    title: 'Product Safety & Data Protection Controls',
    reference: 'GRI 416 · GRI 418 · Policy 7 & Policy 21',
    description:
      'Operational safeguards protecting both end-user product safety and confidential client artwork, structural dielines, and brand assets throughout production.',
    checkpoints: [
      'Zero customer health and safety incidents recorded in FY 2023–24',
      'Zero confirmed information security or privacy breaches recorded',
      'Controlled access handling for proprietary client packaging files',
    ],
  },
];



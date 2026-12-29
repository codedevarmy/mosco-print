import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  Info,
  Phone,
  X,
} from 'lucide-react';
import { PdfViewerModal } from '../components/PdfViewerModal';
import { ResilientImage } from '../components/ResilientImage';
import {
  COMPLIANCE_REPORTS,
  IMAGES,
  PRODUCTS,
  SITE_INFO,
  type ComplianceReport,
} from '../data/siteData';
import machineAutoCutterImg from '../assets/images/machine_auto_cutter_1798556175500.jpg';
import machineDieCutterImg from '../assets/images/machine_die_cutter_1798556176816.jpg';
import machineFolderGluerImg from '../assets/images/machine_folder_gluer_1798556176976.jpg';
import machineLaminationImg from '../assets/images/machine_lamination_1798556178068.jpg';
import machineFoilingEmbossingImg from '../assets/images/machine_foiling_embossing_1798556178541.jpg';
import machineBindingFinishingImg from '../assets/images/machine_binding_finishing_1798556178408.jpg';

type GalleryCategory =
  | 'all'
  | 'factory'
  | 'machinery'
  | 'products'
  | 'samples';

interface GalleryEntry {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  src: string;
  alt: string;
  note?: string;
  linkTo?: '/products' | '/infrastructure' | '/machines-and-technology';
  linkLabel?: string;
}

const GALLERY_FILTERS: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'All Media' },
  { id: 'factory', label: 'Factory & Pre-Press' },
  { id: 'machinery', label: 'Machinery' },
  { id: 'products', label: 'Finished Products' },
  { id: 'samples', label: 'Packaging Samples' },
];

const GALLERY_ITEMS: GalleryEntry[] = [
  // Factory & Pre-Press
  {
    id: 'prepress-studio',
    title: 'Pre-Press & Colour Calibration Studio',
    category: 'factory',
    categoryLabel: 'Factory & Pre-Press',
    caption:
      'Digital imposition workstation handling colour bars, registration marks, and press-ready plate verification with zero manual stripping.',
    src: IMAGES.prepressStudio,
    alt: 'Digital pre-press colour calibration studio representative view',
    note: 'Representative image',
    linkTo: '/infrastructure',
    linkLabel: 'View Infrastructure',
  },
  {
    id: 'offset-press-floor',
    title: 'Offset & Digital Press Floor',
    category: 'factory',
    categoryLabel: 'Factory & Pre-Press',
    caption:
      'Multi-colour sheetfed offset and digital printing environment supporting round-the-clock commercial and packaging production.',
    src: IMAGES.heroOffsetPress,
    alt: 'Multi-colour offset printing press floor representative view',
    note: 'Representative image',
    linkTo: '/infrastructure',
    linkLabel: 'View Infrastructure',
  },

  // Machinery (representative images pending final approval)
  {
    id: 'auto-cutting',
    title: 'Automatic Cutting Machines',
    category: 'machinery',
    categoryLabel: 'Machinery',
    caption:
      'Programmable sheet guillotining and trimming equipment for pre-press stock squaring and accurate post-press sizing.',
    src: machineAutoCutterImg,
    alt: 'Representative automatic paper cutting guillotine machine',
    note: 'Representative · Pending approval',
    linkTo: '/machines-and-technology',
    linkLabel: 'View Machines',
  },
  {
    id: 'die-cutting',
    title: 'Die-Cutting Machines',
    category: 'machinery',
    categoryLabel: 'Machinery',
    caption:
      'Automated cutting, creasing, scoring, and perforation equipment converting printed sheets into structural blanks.',
    src: machineDieCutterImg,
    alt: 'Representative automated platen die-cutting machine',
    note: 'Representative · Pending approval',
    linkTo: '/machines-and-technology',
    linkLabel: 'View Machines',
  },
  {
    id: 'folder-gluer',
    title: 'Folder-Gluer Machines',
    category: 'machinery',
    categoryLabel: 'Machinery',
    caption:
      'High-speed folding and gluing lines assembling straight-line, crash-lock, and double-wall folding cartons.',
    src: machineFolderGluerImg,
    alt: 'Representative high-speed carton folder-gluer production line',
    note: 'Representative · Pending approval',
    linkTo: '/machines-and-technology',
    linkLabel: 'View Machines',
  },
  {
    id: 'lamination',
    title: 'Lamination Machines',
    category: 'machinery',
    categoryLabel: 'Machinery',
    caption:
      'Protective matte, gloss, and soft-touch film lamination enhancing durability and tactile finish across print and boards.',
    src: machineLaminationImg,
    alt: 'Representative sheet-fed thermal lamination machine',
    note: 'Representative · Pending approval',
    linkTo: '/machines-and-technology',
    linkLabel: 'View Machines',
  },
  {
    id: 'foiling-embossing',
    title: 'Foiling & Embossing Equipment',
    category: 'machinery',
    categoryLabel: 'Machinery',
    caption:
      'Decorative stamping and tactile embossing systems adding metallic accents and relief depth to cartons and luxury boxes.',
    src: machineFoilingEmbossingImg,
    alt: 'Representative metallic foil stamping and embossing press',
    note: 'Representative · Pending approval',
    linkTo: '/machines-and-technology',
    linkLabel: 'View Machines',
  },
  {
    id: 'binding-finishing',
    title: 'Binding & Finishing Equipment',
    category: 'machinery',
    categoryLabel: 'Machinery',
    caption:
      'Post-press folding, collating, binding, and finishing stations supporting catalogues, brochures, books, and kits.',
    src: machineBindingFinishingImg,
    alt: 'Representative automated book binding and print finishing equipment',
    note: 'Representative · Pending approval',
    linkTo: '/machines-and-technology',
    linkLabel: 'View Machines',
  },

  // Finished Products
  {
    id: 'commercial-printing',
    title: 'Commercial Printing Collateral',
    category: 'products',
    categoryLabel: 'Finished Products',
    caption:
      'Corporate stationery, flyers, inserts, posters, and brand publications produced across offset and digital runs.',
    src: IMAGES.commercialPrinting,
    alt: 'Finished commercial printing samples including brochures and corporate stationery',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },
  {
    id: 'brochures-catalogues',
    title: 'Brochures & Catalogues',
    category: 'products',
    categoryLabel: 'Finished Products',
    caption:
      'Multi-page saddle-stitched, perfect-bound, and PUR-bound product catalogues and company profiles with protective covers.',
    src: IMAGES.brochuresCatalogues,
    alt: 'Printed multi-page brochures and product catalogues',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },
  {
    id: 'promotional-printing',
    title: 'Promotional Printing Materials',
    category: 'products',
    categoryLabel: 'Finished Products',
    caption:
      'Campaign mailers, vouchers, event kits, hang tags, and branded marketing pieces finished for retail and corporate rollouts.',
    src: IMAGES.promotionalPrinting,
    alt: 'Promotional print materials and campaign collateral',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },
  {
    id: 'pop-retail-displays',
    title: 'POP & Retail Displays',
    category: 'products',
    categoryLabel: 'Finished Products',
    caption:
      'Floor-standing display units (FSDUs), countertop trays, shelf talkers, and danglers engineered for high-visibility merchandising.',
    src: IMAGES.popRetailDisplays,
    alt: 'Retail POP displays and countertop merchandising units',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },
  {
    id: 'specialised-packaging',
    title: 'Specialised Custom Packaging',
    category: 'products',
    categoryLabel: 'Finished Products',
    caption:
      'Bespoke die-cut sleeves, presentation kits, textured board enclosures, and launch editions crafted to custom briefs.',
    src: IMAGES.specialisedPackaging,
    alt: 'Specialised bespoke packaging with textured sleeves and embossing',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },

  // Packaging Samples
  {
    id: 'sample-rigid-box',
    title: 'Rigid Box Sample',
    category: 'samples',
    categoryLabel: 'Packaging Samples',
    caption:
      'High-density kappa-board rigid box featuring crisp wrapped corners, matte finish, and metallic foil branding.',
    src: IMAGES.rigidBox,
    alt: 'Luxury custom rigid box sample with metallic foiling',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },
  {
    id: 'sample-mono-carton',
    title: 'Mono Carton Samples',
    category: 'samples',
    categoryLabel: 'Packaging Samples',
    caption:
      'Precision folding cartons built on FBB and SBS boards for pharma, cosmetics, food, and FMCG cartoning lines.',
    src: IMAGES.monoCarton,
    alt: 'Precision printed folding mono carton samples',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },
  {
    id: 'sample-corrugated',
    title: 'Corrugated Box Samples',
    category: 'samples',
    categoryLabel: 'Packaging Samples',
    caption:
      'Durable 3-ply, 5-ply, and 7-ply kraft corrugated cartons engineered for stacking loads, warehousing, and freight protection.',
    src: IMAGES.corrugatedBoxes,
    alt: 'Stacked heavy-duty multi-ply kraft corrugated box samples',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },
  {
    id: 'sample-flute-shipper',
    title: 'Flute & Shipper Box Sample',
    category: 'samples',
    categoryLabel: 'Packaging Samples',
    caption:
      'Litho-laminated E-flute and B-flute shipper boxes pairing photographic offset print with crush-resistant transit strength.',
    src: IMAGES.popDisplay,
    alt: 'Litho-laminated flute and shipper box packaging sample',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },
  {
    id: 'sample-digital-foiling',
    title: '3D Spot UV & Digital Foiling Sample',
    category: 'samples',
    categoryLabel: 'Packaging Samples',
    caption:
      'Raised tactile gloss UV and tooling-free metallic foil accents showcasing premium print embellishment.',
    src: IMAGES.digitalFoiling,
    alt: 'Close-up packaging sample with raised 3D spot UV and metallic digital foil',
    linkTo: '/products',
    linkLabel: 'Browse Products',
  },
];

const PENDING_BROCHURES = [
  {
    id: 'company-profile-brochure',
    title: 'Corporate Profile Brochure',
    format: 'PDF · Pending approval',
    description:
      'Consolidated overview of Mosco Prints India Pvt Ltd, Bengaluru plant overview, and core service lines.',
  },
  {
    id: 'packaging-capabilities-catalogue',
    title: 'Packaging & Product Catalogue',
    format: 'PDF · Pending approval',
    description:
      'Visual reference covering rigid boxes, mono cartons, corrugated shippers, POP displays, and commercial print.',
  },
  {
    id: 'substrate-finish-guide',
    title: 'Substrate & Finishing Guide',
    format: 'PDF · Pending approval',
    description:
      'Technical reference sheet for board GSM ranges, flute profiles, lamination films, UV coatings, and foil finishes.',
  },
];

const ARTWORK_CHECKLIST = [
  'Print-ready PDF/X file at 300 DPI for all raster images',
  'CMYK colour mode with named Pantone spot colours if required',
  '3–5 mm bleed around cut lines and safe margins for live text',
  'Separate spot-colour layer for CAD dielines, creases & fold marks',
  'Dedicated vector mask layer for spot UV, embossing, or foil areas',
  'All fonts converted to outlines / curves with linked images embedded',
];

const QUOTE_CHECKLIST = [
  'Product category (carton, rigid box, shipper, POP, brochure, etc.)',
  'Internal or flat dimensions (Length × Width × Height in mm)',
  'Board / paper stock preference (GSM, ply, flute type, FSC/food-safe)',
  'Printing specification (number of colours, single or double sided)',
  'Finishing requirements (lamination, foil, spot UV, embossing, inserts)',
  'Estimated order quantity, repeat frequency & delivery location',
];

export function GalleryAndResourcesPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeReport, setActiveReport] = useState<ComplianceReport | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col gap-6">
          <div className="max-w-3xl flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              GALLERY &amp; RESOURCES · BENGALURU FACILITY
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Gallery &amp; resources
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Explore factory visuals, machinery categories, finished print products, packaging samples, published downloadable PDFs, and practical product specification references to prepare your next print or packaging brief.
            </p>
          </div>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-4 flex items-start gap-3 max-w-3xl">
            <Info
              className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-light-on-surface">
                Media &amp; brochure publication note
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Factory and machinery visuals shown below are representative images until final company-approved photographs are released. Published CSR, Policy Manual, and GHG reports are available to preview and download now; product brochures are shared upon request until approved for public download.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/support"
              hash="quote-form"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap hover:bg-light-primary-container transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg whitespace-nowrap hover:bg-light-surface-container transition-colors"
            >
              <span>Browse All Products</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Jump Index */}
      <nav
        aria-label="Gallery and resources sections"
        className="border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center gap-x-8 gap-y-2">
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">01</span>
            <span>Photo &amp; Sample Gallery</span>
          </a>
          <a
            href="#downloads"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">02</span>
            <span>Downloads &amp; Brochures</span>
          </a>
          <a
            href="#product-info"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">03</span>
            <span>Product Reference &amp; Checklists</span>
          </a>
        </div>
      </nav>

      {/* 01. Filterable Gallery */}
      <section
        id="gallery"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-lowest"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-mono text-label-sm text-light-secondary">
                01 · PHOTO &amp; SAMPLE GALLERY
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
                Factory, machinery, products &amp; packaging samples
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Filter by category and select any image to inspect it larger. Physical samples from our 2,000+ live sample gallery can also be reviewed at our Bommanahalli facility.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant w-fit"
            >
              {GALLERY_FILTERS.map((filter) => {
                const isSelected = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveCategory(filter.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-1.5 rounded font-body text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-low overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative aspect-[16/10] w-full overflow-hidden bg-light-surface-container cursor-pointer text-left"
                  aria-label={`Open ${item.title} in viewer`}
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={item.title}
                  />
                </button>
                <figcaption className="p-5 flex flex-col gap-2 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-label-sm text-light-secondary uppercase">
                      {item.categoryLabel}
                    </span>
                    {item.note ? (
                      <span className="font-mono text-label-sm text-light-on-surface-variant">
                        {item.note}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
                    {item.caption}
                  </p>
                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-secondary hover:underline cursor-pointer"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Inspect</span>
                    </button>
                    {item.linkTo && item.linkLabel ? (
                      <Link
                        to={item.linkTo}
                        className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap"
                      >
                        {item.linkLabel} →
                      </Link>
                    ) : null}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 02. Approved Downloads & Brochures */}
      <section
        id="downloads"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-12">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-label-sm text-light-secondary">
              02 · DOWNLOADS &amp; BROCHURES
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Approved documents &amp; brochures
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Preview or download our published sustainability, policy, and emissions records directly. Additional product brochures will be added as approved for public release.
            </p>
          </div>

          {/* Available Published PDFs */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-on-surface-variant uppercase">
              Available now · Published PDFs
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COMPLIANCE_REPORTS.map((report) => (
                <article
                  key={report.id}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <FileText
                      className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                      {report.pages} pages · {report.sizeLabel}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {report.title}
                    </h3>
                    <span className="font-mono text-label-sm text-light-on-surface-variant">
                      {report.docNo} · {report.date}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
                    {report.summary}
                  </p>
                  <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveReport(report)}
                      className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-secondary hover:underline cursor-pointer"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Preview PDF</span>
                    </button>
                    <a
                      href={report.file}
                      download
                      className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Brochures Pending Approval */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-on-surface-variant uppercase">
              Product brochures · Published upon company approval
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PENDING_BROCHURES.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-lg border border-dashed border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <FileText
                      className="w-5 h-5 text-light-on-surface-variant shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-label-sm text-light-on-surface-variant">
                      {doc.format}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {doc.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
                    {doc.description}
                  </p>
                  <Link
                    to="/support"
                    hash="quote-form"
                    className="pt-2 font-body text-label-lg text-light-secondary hover:underline inline-flex items-center gap-1.5 w-fit"
                  >
                    <span>Request via email</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03. Useful Product Information & Checklists */}
      <section
        id="product-info"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-lowest"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-12">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-label-sm text-light-secondary">
              03 · USEFUL PRODUCT INFORMATION
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Product specifications &amp; order preparation guide
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              A quick-reference summary of our 9 product lines along with artwork preparation and quote checklists to speed up estimating and pre-press sign-off.
            </p>
          </div>

          {/* Product Reference Table */}
          <div className="rounded-lg border border-light-outline-variant overflow-x-auto bg-light-surface-container-lowest">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="px-5 py-3.5 font-mono text-label-sm text-light-on-surface-variant uppercase">
                    Product Line
                  </th>
                  <th className="px-5 py-3.5 font-mono text-label-sm text-light-on-surface-variant uppercase">
                    Category
                  </th>
                  <th className="px-5 py-3.5 font-mono text-label-sm text-light-on-surface-variant uppercase">
                    Typical Spec Range
                  </th>
                  <th className="px-5 py-3.5 font-mono text-label-sm text-light-on-surface-variant uppercase">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {PRODUCTS.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-light-surface-container-low/60 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-title text-title-md text-light-on-surface">
                      {product.name}
                    </td>
                    <td className="px-5 py-3.5 font-body text-body-sm text-light-on-surface-variant">
                      {product.categoryLabel}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-label-sm text-light-on-surface tabular-nums">
                      {product.specLabel}
                    </td>
                    <td className="px-5 py-3.5">
                      <Link
                        to="/products/$slug"
                        params={{ slug: product.slug }}
                        className="inline-flex items-center gap-1 font-body text-label-lg text-light-secondary hover:underline whitespace-nowrap"
                      >
                        <span>View Specs</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Two Checklists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-6 sm:p-7 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-label-sm text-light-secondary uppercase">
                  Pre-Press Reference
                </span>
                <h3 className="font-headline text-headline-lg text-light-on-surface">
                  Artwork preparation checklist
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant">
                {ARTWORK_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-6 sm:p-7 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-label-sm text-light-secondary uppercase">
                  Estimating Guide
                </span>
                <h3 className="font-headline text-headline-lg text-light-on-surface">
                  Information to include for a quote
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant">
                {QUOTE_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-label-sm text-white/70">
              LIVE SAMPLE GALLERY · BENGALURU
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary">
              Request physical samples or an approved brochure
            </h2>
            <p className="font-body text-body-md text-white/80">
              Visit our Bommanahalli sample library displaying 2,000+ print and packaging structures, or request custom mockups and a tailored quotation from our sales desk.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/support"
              hash="quote-form"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg whitespace-nowrap hover:bg-light-surface-container-low transition-colors"
            >
              <span>Request a Quote</span>
            </Link>
            <a
              href={`tel:+${SITE_INFO.whatsappPhone}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-white/25 text-light-on-primary font-body text-label-lg whitespace-nowrap hover:bg-white/10 transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{SITE_INFO.primaryPhone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox */}
      {activeLightboxItem && lightboxIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-light-outline-variant">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="font-mono text-label-sm text-light-secondary uppercase">
                  {activeLightboxItem.categoryLabel}
                </span>
                <span aria-hidden="true" className="text-light-outline-variant">
                  ·
                </span>
                <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image viewer"
                className="p-1.5 rounded hover:bg-light-surface-container text-light-on-surface cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center aspect-[16/10] w-full">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
              {filteredItems.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-light-outline-variant">
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {activeLightboxItem.title}
                  {activeLightboxItem.note ? (
                    <span className="ml-2 font-mono text-label-sm text-light-on-surface-variant font-normal">
                      ({activeLightboxItem.note})
                    </span>
                  ) : null}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {activeLightboxItem.caption}
                </p>
              </div>
              {activeLightboxItem.linkTo && activeLightboxItem.linkLabel ? (
                <Link
                  to={activeLightboxItem.linkTo}
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-secondary hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{activeLightboxItem.linkLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <PdfViewerModal
        report={activeReport}
        onClose={() => setActiveReport(null)}
      />
    </>
  );
}

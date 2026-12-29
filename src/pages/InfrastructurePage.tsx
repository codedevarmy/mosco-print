import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Box,
  Check,
  Cog,
  Download,
  Eye,
  FileText,
  Layers,
  Leaf,
  Phone,
  Scissors,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { PdfViewerModal } from '../components/PdfViewerModal';
import { ResilientImage } from '../components/ResilientImage';
import {
  COMPLIANCE_REPORTS,
  IMAGES,
  PIPELINE_STAGES,
  SITE_INFO,
  type ComplianceReport,
  type PipelineStage,
} from '../data/siteData';

const STAGE_ICONS = {
  prepress: SlidersHorizontal,
  press: Cog,
  postpress: BadgeCheck,
};

const FACILITY_METRICS = [
  {
    value: '142',
    label: 'Dedicated workforce',
    detail: 'Pre-press, press, post-press, QMS, design & dispatch.',
  },
  {
    value: '24/7',
    label: 'Press floor operations',
    detail: 'Skilled operators running round-the-clock production.',
  },
  {
    value: '2,000+',
    label: 'Live sample gallery',
    detail: 'Physical cartons, rigid boxes, books & POP samples.',
  },
  {
    value: '33+ yrs',
    label: 'Pre-press tenure',
    detail: 'Direct-to-image-setter digital workflow expertise.',
  },
];

const FACILITY_PILLARS = [
  {
    id: 'energy',
    title: 'Energy & Power Systems',
    description:
      'Solar power integration, LED lighting, HVAC upgrades, and smart energy monitoring across production zones.',
    detail: '15% facility energy reduction reported (FY 2023–24)',
    icon: Cog,
  },
  {
    id: 'water',
    title: 'Water Stewardship',
    description:
      'Rainwater harvesting, low-flow fixtures, and wastewater treatment for safe reuse in non-potable operations.',
    detail: '20% water usage reduction reported (FY 2023–24)',
    icon: Leaf,
  },
  {
    id: 'waste',
    title: 'Waste & Material Recovery',
    description:
      'Source segregation for paper, plastic, metal, and e-waste alongside certified recycling and disposal partners.',
    detail: '75% product material usage rate (GRI 416)',
    icon: Layers,
  },
  {
    id: 'safety',
    title: 'Workplace Safety & Maintenance',
    description:
      'Preventive machine maintenance schedules, fitted safety guards, fire suppression drills, and 100% health insurance.',
    detail: 'Dedicated maintenance & OHS oversight',
    icon: ShieldCheck,
  },
];

const OPERATION_STEPS = [
  {
    index: '01',
    title: 'Intake & Dieline Check',
    description: 'Structural feasibility, board grade, finish spec, and quantity verification.',
  },
  {
    index: '02',
    title: 'Pre-Press & Proofing',
    description: 'Digital imposition, colour bars, registration marks, and press-ready proofs.',
  },
  {
    index: '03',
    title: 'Press Production',
    description: 'Multi-colour offset and digital printing managed under calibrated colour control.',
  },
  {
    index: '04',
    title: 'Finishing & Converting',
    description: 'Lamination, foiling, die-cutting, grooving, folder-gluing, and binding.',
  },
  {
    index: '05',
    title: 'QMS Inspection',
    description: 'Batch-level print clarity, registration, structural fold, and surface checks.',
  },
  {
    index: '06',
    title: 'Kitting & Dispatch',
    description: 'Store-wise bundling, protective packing, and scheduled pan-India delivery.',
  },
];

const FINISHING_CAPABILITIES = [
  {
    id: 'lamination-coatings',
    index: '01',
    title: 'Lamination & Protective Coatings',
    description:
      'Protective surface treatments designed to prevent scuffing, add moisture resistance, and tune tactile feel.',
    items: [
      'Matte, gloss, and soft-touch velvet lamination',
      'Inline aqueous and UV drip-off varnishes',
      'Water-resistant coatings for transit cartons',
    ],
    icon: Layers,
  },
  {
    id: 'foiling-uv',
    index: '02',
    title: '3D Spot UV & Metallic Foiling',
    description:
      'High-impact embellishment options for luxury packaging, cosmetics, gifting, and flagship brand collateral.',
    items: [
      'Raised 3D digital foil (zero tooling)',
      'Hot foil stamping in metallic & holographic tones',
      'Selective gloss spot UV for contrast highlights',
    ],
    icon: Sparkles,
  },
  {
    id: 'embossing-braille',
    index: '03',
    title: 'Embossing, Debossing & Braille',
    description:
      'Tactile depth and regulatory readability across pharmaceutical folding cartons and premium sleeves.',
    items: [
      'Multi-level blind embossing & logo debossing',
      'Pharma-grade Braille embossing panels',
      'Registered texture impressions over print',
    ],
    icon: BadgeCheck,
  },
  {
    id: 'die-cutting-grooving',
    index: '04',
    title: 'Precision Die-Cutting & Grooving',
    description:
      'Clean structural converting ensuring sharp edges, tight closures, and reliable automated line runnability.',
    items: [
      'Tuck-end, tamper-evident & window-cut cartons',
      'V-grooving for crisp 90° rigid box edges',
      'Custom POP standees, inserts & perforations',
    ],
    icon: Scissors,
  },
  {
    id: 'folder-gluing-rigid',
    index: '05',
    title: 'Folder-Gluing & Rigid Assembly',
    description:
      'Automated carton assembly and wrapped kappa-board box fabrication built for consistent structural strength.',
    items: [
      'Straight-line, crash-lock & double-wall gluing',
      'Magnetic flip-top, drawer & shoulder-neck boxes',
      'EVA foam, velvet tray & board insert fitments',
    ],
    icon: Box,
  },
  {
    id: 'binding-kitting',
    index: '06',
    title: 'Binding, Collating & Kitting',
    description:
      'Complete post-press assembly for multi-page commercial publications, manuals, and campaign kits.',
    items: [
      'Saddle-stitch, PUR & hardcover book binding',
      'Folding, scoring, collating & corner rounding',
      'Multi-SKU bundling and retail dispatch packing',
    ],
    icon: BookOpen,
  },
];

const QC_STAGES = [
  {
    index: '01',
    stage: 'Incoming Materials',
    title: 'Substrate & Consumable Screening',
    description:
      'Paper boards, kraft liners, inks, adhesives, and films are sourced through vetted vendors bound by our Supplier Sustainability Code of Conduct.',
    checks: [
      'Board GSM, caliper & moisture suitability',
      'FSC / PEFC & food-safe ink compliance',
      '100% targeted suppliers CSR-assessed',
    ],
  },
  {
    index: '02',
    stage: 'Pre-Press Verification',
    title: 'Digital Proofing & Colour Control',
    description:
      'Zero-manual-stripping imposition places colour bars, registration targets, and cut marks directly on every plate layout before press setup.',
    checks: [
      'Artwork resolution, trapping & barcode checks',
      'Structural CAD dieline & fold-clearance review',
      'Colour bar & registration mark validation',
    ],
  },
  {
    index: '03',
    stage: 'In-Process Monitoring',
    title: 'Press & Converting Oversight',
    description:
      'Dedicated operators monitor colour consistency, sheet alignment, coating adhesion, die-cut creasing, and glue seam strength throughout runs.',
    checks: [
      'CMYK & Pantone colour consistency checks',
      'Clean creasing, Braille legibility & die-cut depth',
      'Adhesive seam integrity for auto-cartoning lines',
    ],
  },
  {
    index: '04',
    stage: 'Final Release',
    title: 'Batch Audit & Safe Dispatch',
    description:
      'Finished lots undergo visual and dimensional verification prior to protective packing, lot labeling, and scheduled dispatch from Bengaluru.',
    checks: [
      'Visual print, foil & lamination inspection',
      'BF / ECT strength alignment for corrugated boxes',
      'Count verification, protective strapping & dispatch',
    ],
  },
];

const QC_OUTCOMES = [
  {
    value: 'ISO 9001:2015',
    label: 'Quality Management System',
  },
  {
    value: 'Zero',
    label: 'Customer health & safety incidents (FY 2023–24)',
  },
  {
    value: 'Zero',
    label: 'Information security incidents (FY 2023–24)',
  },
  {
    value: '100%',
    label: 'Targeted suppliers audited on CSR & compliance',
  },
];

interface InfrastructurePageProps {
  activeStageId?: PipelineStage['id'];
  onStageChange?: (stage: PipelineStage['id']) => void;
}

export function InfrastructurePage({
  activeStageId = 'prepress',
  onStageChange,
}: InfrastructurePageProps) {
  const [activeReport, setActiveReport] = useState<ComplianceReport | null>(null);

  const activeStage =
    PIPELINE_STAGES.find((stage) => stage.id === activeStageId) ??
    PIPELINE_STAGES[0];

  return (
    <>
      {/* Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              BENGALURU MANUFACTURING UNIT · EST. 2004–05
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Enjoy world class infrastructure.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              An integrated printing and packaging facility combining offset and digital presses, automated finishing lines, experienced production teams, and dedicated quality-control systems under one roof in Bommanahalli, Bengaluru.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/machines-and-technology"
                className="inline-flex items-center gap-2 font-body text-label-lg text-light-secondary hover:underline whitespace-nowrap"
              >
                <span>Explore Machines &amp; Technology</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/support"
                hash="quote-form"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap hover:bg-light-primary-container transition-colors"
              >
                <span>Request a Quote</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ResilientImage
              src={IMAGES.prepressStudio}
              alt="Mosco Prints digital pre-press color calibration studio"
              className="w-full h-72 object-cover rounded-lg border border-light-outline-variant shadow-sm"
              fallbackLabel="Digital Pre-Press Color Calibration Studio"
            />
          </div>
        </div>
      </section>

      {/* Section Jump Bar */}
      <nav
        aria-label="Infrastructure sections"
        className="border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center gap-x-8 gap-y-2">
          <a
            href="#manufacturing-facilities"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">01</span>
            <span>Manufacturing Facilities</span>
          </a>
          <a
            href="#pipeline-tabs"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">02</span>
            <span>Production Operations</span>
          </a>
          <a
            href="#finishing-capabilities"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">03</span>
            <span>Finishing Capabilities</span>
          </a>
          <a
            href="#quality-control"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">04</span>
            <span>Quality-Control Infrastructure</span>
          </a>
        </div>
      </nav>

      {/* 01. Manufacturing Facilities */}
      <section
        id="manufacturing-facilities"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-lowest"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-mono text-label-sm text-light-secondary">
                01 · MANUFACTURING FACILITIES
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Single-site offset, digital &amp; packaging plant
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Operating from Bommanahalli, Bengaluru, Mosco Prints houses pre-press design, sheetfed offset and digital printing, post-press converting, quality management, warehousing, and logistics dispatch within one coordinated facility—reducing vendor handoffs and protecting print consistency across repeat runs.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Our printing unit is continuously upgraded with modern equipment and maintained by specialist teams spanning engineering, costing, maintenance, QMS, and client servicing.
              </p>
              <div className="pt-1 font-body text-body-sm text-light-on-surface-variant">
                <span className="font-mono text-label-sm text-light-on-surface uppercase block mb-1">
                  Facility Location
                </span>
                {SITE_INFO.addressCompact}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src={IMAGES.heroOffsetPress}
                alt="Mosco Prints press floor supporting offset and packaging production"
                className="w-full h-80 object-cover rounded-lg border border-light-outline-variant shadow-sm"
                fallbackLabel="Mosco Prints Bengaluru Manufacturing Floor"
              />
            </div>
          </div>

          {/* Metrics Bar */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 border border-light-outline-variant rounded-lg bg-light-surface-container-low divide-y lg:divide-y-0 lg:divide-x divide-light-outline-variant">
            {FACILITY_METRICS.map((metric) => (
              <div key={metric.label} className="p-6 flex flex-col gap-1.5">
                <dt className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                  {metric.value}
                </dt>
                <dd className="flex flex-col gap-1">
                  <span className="font-title text-title-md text-light-on-surface">
                    {metric.label}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {metric.detail}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          {/* Facility Systems Grid */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-on-surface-variant uppercase">
                Facility systems &amp; responsible operations
              </span>
              <h3 className="font-headline text-headline-lg text-light-on-surface">
                Built for safe, efficient &amp; sustainable manufacturing
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {FACILITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.id}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3"
                  >
                    <Icon
                      className="w-5 h-5 text-light-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <h4 className="font-title text-title-md text-light-on-surface">
                      {pillar.title}
                    </h4>
                    <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
                      {pillar.description}
                    </p>
                    <span className="pt-2 border-t border-light-outline-variant font-mono text-label-sm text-light-secondary">
                      {pillar.detail}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 02. Production Operations — 3-Stage Interactive Workflow Tabs */}
      <section
        id="pipeline-tabs"
        className="scroll-mt-20 border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-label-sm text-light-secondary">
              02 · PRODUCTION OPERATIONS
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Pre-press, press &amp; post-press pipeline
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Our printing unit is upgraded after each technological innovation in the related field with the latest equipment.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div
              role="tablist"
              aria-label="Production stages"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant w-fit"
            >
              {PIPELINE_STAGES.map((stage) => {
                const isSelected = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    id={`tab-${stage.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${stage.id}`}
                    onClick={() => onStageChange?.(stage.id)}
                    className={`px-4 py-2 rounded font-body text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {stage.tabLabel}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${activeStage.id}`}
              aria-labelledby={`tab-${activeStage.id}`}
              className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 grid grid-cols-1 md:grid-cols-12 gap-8"
            >
              <div className="md:col-span-7 flex flex-col gap-4">
                <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                  {activeStage.eyebrow}
                </span>
                <h3 className="font-headline text-headline-lg text-light-on-surface">
                  {activeStage.title}
                </h3>
                {activeStage.paragraphs.map((text) => (
                  <p
                    key={text}
                    className="font-body text-body-md text-light-on-surface-variant"
                  >
                    {text}
                  </p>
                ))}
              </div>
              <div className="md:col-span-5 rounded border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
                <span className="font-mono text-label-sm text-light-on-surface">
                  {activeStage.listHeading}
                </span>
                <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                  {activeStage.bullets.map((bullet) => (
                    <li key={bullet}>• {bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 3-Stage Summary Cards (Interactive + Visible at a Glance) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PIPELINE_STAGES.map((stage) => {
              const Icon = STAGE_ICONS[stage.id];
              const isSelected = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => onStageChange?.(stage.id)}
                  className={`text-left rounded-lg border p-6 shadow-sm flex flex-col gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-light-secondary bg-light-surface-container-low'
                      : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="w-full flex items-center justify-between gap-2">
                    <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                      {stage.indexLabel}
                    </span>
                    <Icon
                      className="w-5 h-5 text-light-secondary shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {stage.summaryTitle}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {stage.summaryText}
                  </p>
                </button>
              );
            })}
          </div>

          {/* 6-Step End-to-End Operational Flow */}
          <div className="flex flex-col gap-4 pt-2">
            <span className="font-mono text-label-sm text-light-on-surface-variant uppercase">
              End-to-end production workflow
            </span>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 border border-light-outline-variant rounded-lg bg-light-surface-container-lowest divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant">
              {OPERATION_STEPS.map((step) => (
                <li key={step.index} className="p-5 flex flex-col gap-2">
                  <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                    {step.index}
                  </span>
                  <h4 className="font-title text-title-md text-light-on-surface">
                    {step.title}
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 03. Finishing Capabilities */}
      <section
        id="finishing-capabilities"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-lowest"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-mono text-label-sm text-light-secondary">
                03 · FINISHING CAPABILITIES
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
                Automated post-press &amp; tactile print finishes
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Every print and packaging structure moves directly from press to dedicated converting, embellishment, and binding stations for consistent visual and structural execution.
              </p>
            </div>
            <Link
              to="/machines-and-technology"
              className="inline-flex items-center gap-2 font-body text-label-lg text-light-secondary hover:underline whitespace-nowrap shrink-0"
            >
              <span>View equipment categories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FINISHING_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.id}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-6 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                      {cap.index}
                    </span>
                    <Icon
                      className="w-5 h-5 text-light-secondary shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {cap.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {cap.description}
                    </p>
                  </div>
                  <ul className="mt-auto pt-3 border-t border-light-outline-variant flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Visual Finishing Trio */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <figure className="flex flex-col gap-2">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container">
                <ResilientImage
                  src={IMAGES.digitalFoiling}
                  alt="Raised 3D spot UV and metallic foil stamping finish"
                  className="w-full h-full object-cover"
                  fallbackLabel="3D Spot UV & Digital Foiling"
                />
              </div>
              <figcaption className="font-mono text-label-sm text-light-on-surface-variant">
                Raised 3D spot UV &amp; metallic foiling
              </figcaption>
            </figure>
            <figure className="flex flex-col gap-2">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container">
                <ResilientImage
                  src={IMAGES.rigidBox}
                  alt="Rigid kappa-board gift box with clean wrapped corners"
                  className="w-full h-full object-cover"
                  fallbackLabel="Rigid Box Assembly"
                />
              </div>
              <figcaption className="font-mono text-label-sm text-light-on-surface-variant">
                V-grooved rigid box wrapping &amp; assembly
              </figcaption>
            </figure>
            <figure className="flex flex-col gap-2">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container">
                <ResilientImage
                  src={IMAGES.monoCarton}
                  alt="Die-cut mono cartons prepared for automated filling lines"
                  className="w-full h-full object-cover"
                  fallbackLabel="Precision Die-Cut Mono Cartons"
                />
              </div>
              <figcaption className="font-mono text-label-sm text-light-on-surface-variant">
                Die-cut, embossed &amp; folder-glued cartons
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 04. Quality-Control Infrastructure */}
      <section
        id="quality-control"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <span className="font-mono text-label-sm text-light-secondary">
                04 · QUALITY-CONTROL INFRASTRUCTURE
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
                Structured inspection from raw board to final dispatch
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Our dedicated Quality Management System (QMS) team oversees every production checkpoint—combining statutory compliance, process improvement, supplier screening, and batch-level verification.
              </p>
            </div>
            <blockquote className="lg:col-span-6 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3">
              <span className="font-mono text-label-sm text-light-secondary uppercase">
                Quality Policy Statement
              </span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                “We, at Mosco Prints, are committed to design, manufacture &amp; supply of printed carton boxes, labels, posters, stickers, and books as per customer requirement to enhance their satisfaction by adopting continual process improvement methods, meeting statutory &amp; regulatory requirements and quality management systems by involving all our employees.”
              </p>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                Source: Corporate Sustainability Report 2023–24
              </span>
            </blockquote>
          </div>

          {/* 4-Stage QC Protocol */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {QC_STAGES.map((item) => (
              <div
                key={item.index}
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 font-mono text-label-sm text-light-secondary tabular-nums">
                  <span>{item.index}</span>
                  <span aria-hidden="true" className="text-light-outline-variant">
                    ·
                  </span>
                  <span className="text-light-on-surface-variant uppercase">
                    {item.stage}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </p>
                <ul className="mt-auto pt-3 border-t border-light-outline-variant flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                  {item.checks.map((check) => (
                    <li key={check} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Governance & Compliance Outcomes */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-light-outline-variant rounded-lg bg-light-surface-container-lowest divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant">
            {QC_OUTCOMES.map((outcome) => (
              <div key={outcome.label} className="p-6 flex flex-col gap-1.5">
                <dt className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                  {outcome.value}
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface-variant">
                  {outcome.label}
                </dd>
              </div>
            ))}
          </dl>

          {/* Supporting Compliance Reports */}
          <div className="flex flex-col gap-4 pt-2">
            <span className="font-mono text-label-sm text-light-on-surface-variant uppercase">
              Published compliance &amp; ESG records
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {COMPLIANCE_REPORTS.map((report) => (
                <div
                  key={report.id}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-3"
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
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {report.shortTitle}
                    </h3>
                    <span className="font-mono text-label-sm text-light-on-surface-variant">
                      {report.docNo} · {report.date}
                    </span>
                  </div>
                  <div className="mt-auto pt-2 flex flex-wrap items-center gap-3">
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-label-sm text-white/70">
              FACILITY &amp; TECHNICAL ENQUIRIES
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary">
              Plan your next print or packaging production run
            </h2>
            <p className="font-body text-body-md text-white/80">
              Share your artwork, structural dimensions, board specification, and target quantity—or arrange a sample review at our Bommanahalli, Bengaluru facility.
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

      <PdfViewerModal
        report={activeReport}
        onClose={() => setActiveReport(null)}
      />
    </>
  );
}

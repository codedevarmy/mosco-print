import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Award,
  Check,
  Download,
  Eye,
  FileText,
  Flag,
  Handshake,
  Leaf,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PdfViewerModal } from '../components/PdfViewerModal';
import {
  COMPLIANCE_REPORTS,
  IMAGES,
  INDUSTRIES_SERVED,
  MACHINERY_HIGHLIGHTS,
  PRINT_CAPABILITIES,
  SITE_INFO,
  type ComplianceReport,
} from '../data/siteData';

const HISTORY_MILESTONES = [
  {
    period: '2004–05',
    title: 'Foundation in Bengaluru',
    description:
      'Mosco Prints India Private Limited established operations in Bommanahalli, Bengaluru, focused on dependable offset and commercial printing.',
  },
  {
    period: 'Growth Phase',
    title: 'Multi-Colour Offset & Packaging Scale-Up',
    description:
      'Expanded into end-to-end carton, rigid box, shipper, and POP manufacturing backed by Komori 528, Heidelberg CD74, digital printing, and automated finishing lines.',
  },
  {
    period: 'Mar 2022',
    title: 'CSR Policy Manual Launched',
    description:
      'Issued our first formal CSR Management System manual (MPIPL/CSRMS/PM-001) governing ethics, workplace safety, environmental controls, and supply chain standards.',
  },
  {
    period: 'Mar 2024',
    title: 'Annual Governance & Policy Review',
    description:
      'Completed the second annual review covering 33 ESG, product safety, labour rights, DEI, and information security policies.',
  },
  {
    period: 'Aug 2024',
    title: 'FY 2023–24 Sustainability & GHG Disclosures',
    description:
      'Published annual GRI-aligned CSR Report and Scope 1–3 GHG Emission inventory with a 10% near-term reduction target (2024–25) and Net Zero roadmap for 2030.',
  },
];

const CORPORATE_PROFILE_ROWS = [
  { label: 'Legal Name', value: 'Mosco Prints India Private Limited' },
  { label: 'Established', value: '2004–05' },
  { label: 'Managing Director', value: 'Sushil Kumar J' },
  { label: 'Headquarters', value: SITE_INFO.addressCompact },
  { label: 'Workforce', value: '142 employees (102 male · 40 female · 28% women)' },
  { label: 'Live Sample Gallery', value: '2,000+ physical print & packaging samples' },
];

const QUALITY_COMMITMENTS = [
  { value: '100%', label: 'Employees trained in ethics & compliance (GRI 205-2)' },
  { value: '100%', label: 'Buyers trained in sustainable procurement (GRI 204-1)' },
  { value: '100%', label: 'Targeted suppliers covered by CSR assessment & audits' },
  { value: '100%', label: 'Employee health insurance coverage year-round' },
  { value: 'Zero', label: 'Confirmed corruption or anti-bribery incidents (FY 2023–24)' },
  { value: 'Zero', label: 'Customer health, safety, or info-security incidents' },
];

const CORPORATE_VALUES = [
  {
    title: 'Customer delight is our priority',
    description: 'A commitment to surpassing our customer expectations on every print and packaging run.',
    icon: Sparkles,
  },
  {
    title: 'Leadership by example',
    description: 'A commitment to set benchmarks and measurable standards in our operations and transactions.',
    icon: Award,
  },
  {
    title: 'Integrity & Transparency',
    description: 'A commitment to be ethical, sincere, and open in every dealing with clients, suppliers, and staff.',
    icon: Scale,
  },
  {
    title: 'Trust and relationship above any transaction',
    description: 'A commitment to remain objective and reliable, earning long-term trust and mutual respect.',
    icon: Handshake,
  },
];

const EXPERIENCE_METRICS = [
  {
    value: 'Up to 35 yrs',
    label: 'Senior team experience',
    detail: 'Printing, colour control, and packaging engineering leadership.',
  },
  {
    value: '33+ yrs',
    label: 'Pre-press studio tenure',
    detail: 'Direct digital imposition to image setter with zero manual stripping.',
  },
  {
    value: '142',
    label: 'Dedicated workforce',
    detail: 'Design, pre-press, press, post-press, QMS, purchasing, and dispatch teams.',
  },
  {
    value: '2,000+',
    label: 'Live sample archive',
    detail: 'Physical mockups, cartons, rigid boxes, labels, and POP structures on site.',
  },
];

export function AboutUsPage() {
  const [activeReport, setActiveReport] = useState<ComplianceReport | null>(null);

  return (
    <>
      {/* 1. Intro Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-mono text-label-sm text-light-secondary tabular-nums">
              ESTABLISHED 2004–05 · BENGALURU · ISO 9001:2015
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Visual communication partner
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Transforming core processes for better visibility of brands and greater customer reach. Established in 2004–05, Mosco Prints India Private Limited delivers high-precision offset printing, digital printing, and structural packaging from our Bommanahalli facility in Bengaluru.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Commitment, dedication, and customer satisfaction anchor our philosophy. With most of our team bringing up to 35 years of printing industry expertise, we support brands with cartons, rigid gift boxes, shipper boxes, labels, posters, books, and retail POP displays.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/support"
                hash="quote-form"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap hover:bg-light-primary-container transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/infrastructure"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg whitespace-nowrap hover:bg-light-surface-container transition-colors"
              >
                <span>Explore Infrastructure</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-1">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                2004–05
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Established in Bengaluru
              </span>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-1">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                35 yrs
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Team printing expertise
              </span>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-1">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                99%
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Customer satisfaction target
              </span>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-1">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                Top 10
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Industry benchmark vision
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Profile & History */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-mono text-label-sm text-light-secondary">
              COMPANY PROFILE
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Built for repeatable print and packaging excellence
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Headquartered in Bommanahalli, Bengaluru, Mosco Prints operates under structured governance led by Managing Director Sushil Kumar J and specialist department heads across QMS, pre-press, design, costing, press, post-press, logistics, and customer service.
            </p>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
              <dl className="divide-y divide-light-outline-variant">
                {CORPORATE_PROFILE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4"
                  >
                    <dt className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wide">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-2 font-body text-body-sm text-light-on-surface">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container">
              <img
                src={IMAGES.heroOffsetPress}
                alt="High-speed offset printing press inside Mosco Prints Bengaluru facility"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-label-sm text-light-on-surface-variant">
              <span>Bommanahalli Manufacturing Facility · Bengaluru</span>
              <span>Offset · Digital · Converting</span>
            </div>
          </div>
        </div>

        {/* History Timeline */}
        <div className="flex flex-col gap-6 pt-4 border-t border-light-outline-variant">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-label-sm text-light-secondary">
              HISTORY &amp; MILESTONES
            </span>
            <h3 className="font-headline text-headline-lg text-light-on-surface">
              Two decades of steady growth and accountability
            </h3>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-5 border border-light-outline-variant rounded-lg bg-light-surface-container-lowest divide-y md:divide-y-0 md:divide-x divide-light-outline-variant">
            {HISTORY_MILESTONES.map((milestone) => (
              <li key={milestone.period} className="p-5 flex flex-col gap-2">
                <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                  {milestone.period}
                </span>
                <h4 className="font-title text-title-md text-light-on-surface">
                  {milestone.title}
                </h4>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {milestone.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Industry Experience */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-secondary">
              INDUSTRY EXPERIENCE
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Seasoned specialists across every print stage
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Our hands-on knowledge of board mechanics, ink chemistry, colour management, and high-volume retail launches underpins every custom solution we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPERIENCE_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-2"
              >
                <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                  {item.value}
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  {item.label}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <span className="font-mono text-label-sm text-light-on-surface-variant">
              CORE SECTORS SERVED
            </span>
            <p className="font-body text-body-md text-light-on-surface">
              {INDUSTRIES_SERVED.map((industry) => industry.name).join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Vision & Mission */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-label-sm text-light-secondary">
            VISION &amp; MISSION
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            Guided by continuous quality and measurable purpose
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 flex flex-col gap-4">
            <Flag className="w-6 h-6 text-light-secondary" aria-hidden="true" />
            <h3 className="font-headline text-headline-lg text-light-on-surface">
              Mission
            </h3>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              To be a leading solution provider, differentiated by our expertise and knowledge in the field of printing. To meet every challenge with the support of technologies and followed up with best services, as we believe change is constant.
            </p>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 flex flex-col gap-4">
            <Eye className="w-6 h-6 text-light-secondary" aria-hidden="true" />
            <h3 className="font-headline text-headline-lg text-light-on-surface">
              Vision
            </h3>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Our vision is to see the organization grow continually year after year, with a sole motto of providing greater quality in our services &amp; products—to be among top 10 companies in the printing industry with 99% satisfied customers.
            </p>
          </article>
        </div>
      </section>

      {/* 5. Manufacturing Capabilities */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-mono text-label-sm text-light-secondary">
                MANUFACTURING CAPABILITIES
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Integrated pre-press, press, and automated finishing
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/infrastructure"
                className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-secondary hover:underline whitespace-nowrap"
              >
                <span>View Infrastructure</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
              >
                <span>Browse All 9 Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-light-outline-variant rounded-lg bg-light-surface-container-lowest overflow-hidden divide-y md:divide-y-0">
            {PRINT_CAPABILITIES.map((cap, idx) => (
              <div
                key={cap.id}
                className={`p-6 flex flex-col gap-3 border-light-outline-variant ${
                  idx % 3 !== 2 ? 'lg:border-r' : ''
                } ${idx >= 3 ? 'lg:border-t' : ''} ${
                  idx % 2 !== 1 ? 'md:border-r lg:border-r-0' : ''
                } ${idx >= 2 ? 'md:border-t lg:border-t-0' : ''}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                    {cap.index}
                  </span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant text-right">
                    {cap.detail}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {cap.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>

          {/* Core Machinery Highlight Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container">
                <img
                  src={IMAGES.prepressStudio}
                  alt="Digital pre-press studio and colour proofing workflow at Mosco Prints"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Fully imposed digital flats with colour bars, registration marks, and cut marks move directly to image setter for faster, cleaner press registration.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MACHINERY_HIGHLIGHTS.map((machine) => (
                <article
                  key={machine.id}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-2.5"
                >
                  <div className="flex flex-wrap items-center gap-x-2 font-mono text-label-sm text-light-on-surface-variant">
                    <span>{machine.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{machine.origin}</span>
                  </div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {machine.name}
                  </h3>
                  <p className="font-mono text-label-sm text-light-secondary">
                    {machine.spec}
                  </p>
                  <ul className="mt-1 flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                    {machine.capabilities.map((item) => (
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
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quality Commitment & Corporate Values */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              QUALITY COMMITMENT
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Quality policy &amp; compliance standards
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We, at Mosco Prints, are committed to design, manufacture &amp; supply printed carton boxes, labels, posters, stickers, and books as per customer requirement—adopting continual process improvement methods, meeting statutory &amp; regulatory requirements, and upholding quality management systems by involving all employees.
            </p>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex items-start gap-3">
              <Leaf
                className="w-5 h-5 text-light-secondary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Society &amp; Environmental Stewardship
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {SITE_INFO.certificationsFooter.join(' · ')} — backed by responsible sourcing, recycled board options, and annual ESG disclosures.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {QUALITY_COMMITMENTS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-1"
                >
                  <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                    {metric.value}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant">
              <div className="px-5 py-3 flex items-center gap-2 font-mono text-label-sm text-light-on-surface-variant bg-light-surface-container-low">
                <ShieldCheck className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                <span>PUBLISHED COMPLIANCE &amp; ESG DOCUMENTS</span>
              </div>
              {COMPLIANCE_REPORTS.map((report) => (
                <div
                  key={report.id}
                  className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <FileText
                      className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-body text-body-sm font-medium text-light-on-surface">
                        {report.title}
                      </span>
                      <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                        {report.docNo} · {report.pages} pages · {report.sizeLabel}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveReport(report)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-md hover:bg-light-surface-container transition-colors cursor-pointer"
                    >
                      <span>View PDF</span>
                    </button>
                    <a
                      href={report.file}
                      download
                      aria-label={`Download ${report.title}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container transition-colors"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Corporate Values */}
        <div className="flex flex-col gap-6 pt-8 border-t border-light-outline-variant">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-label-sm text-light-secondary">
              CORPORATE VALUES
            </span>
            <h3 className="font-headline text-headline-lg text-light-on-surface">
              Principles behind our business model of sustainability
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORPORATE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3"
                >
                  <Icon className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                  <h4 className="font-title text-title-md text-light-on-surface">
                    {val.title}
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {val.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Leadership Team & Contact Band */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              LEADERSHIP &amp; MANAGEMENT
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Experienced leadership driving customized printing
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Our management team blends decades of hands-on print shop leadership with modern quality and sustainability governance. Under Managing Director Sushil Kumar J, dedicated leads oversee QMS, pre-press, design, costing, press, post-press, logistics, and customer service.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/support"
                hash="quote-form"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap hover:bg-light-primary-container transition-colors"
              >
                <span>Request a Quote</span>
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg whitespace-nowrap hover:bg-light-surface-container transition-colors"
              >
                <span>Contact Facility</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-secondary">
                MANAGING DIRECTOR
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">
                Sushil Kumar J
              </h3>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Mosco Prints India Private Limited
              </span>
            </div>
            <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-1.5">
              <span className="font-mono text-label-sm text-light-secondary">
                HEAD — CUSTOMER SERVICE &amp; MARKETING
              </span>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-mono text-body-sm text-light-on-surface hover:text-light-secondary transition-colors w-fit"
              >
                {SITE_INFO.email}
              </a>
              <a
                href={`tel:+${SITE_INFO.whatsappPhone}`}
                className="font-mono text-body-sm text-light-on-surface-variant hover:text-light-secondary transition-colors tabular-nums w-fit"
              >
                {SITE_INFO.primaryPhone}
              </a>
            </div>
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

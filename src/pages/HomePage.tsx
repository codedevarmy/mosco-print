import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Download,
  Eye,
  FileText,
  Leaf,
  Phone,
  ReceiptText,
  Star,
  Trophy,
} from 'lucide-react';
import {
  COMPLIANCE_REPORTS,
  HOME_FEATURED_PRODUCTS,
  IMAGES,
  INDUSTRIES_SERVED,
  MACHINERY_HIGHLIGHTS,
  PIPELINE_STAGES,
  PRINT_CAPABILITIES,
  SITE_INFO,
  TEMP_GOOGLE_REVIEWS,
  type ComplianceReport,
} from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PdfViewerModal } from '../components/PdfViewerModal';

export function HomePage() {
  const [activeReport, setActiveReport] = useState<ComplianceReport | null>(null);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <p className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                Est. 2004 · Bengaluru · Offset &amp; Digital Packaging Press
              </p>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Offset &amp; digital printing built for precision packaging.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Serving varied industries from Bommanahalli, Bengaluru with Komori and Heidelberg sheetfed presses—delivering rigid boxes, mono cartons, corrugated shippers, P.O.P. displays, and digital foiling under one roof.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/support"
                  hash="quote-form"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-secondary text-light-on-secondary font-body text-label-lg whitespace-nowrap hover:opacity-90 transition-opacity duration-state-change"
                >
                  <ReceiptText className="w-4 h-4" aria-hidden="true" />
                  <span>Request a Quote</span>
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg whitespace-nowrap hover:bg-light-surface-container-low transition-colors duration-state-change"
                >
                  <span>Explore All 9 Products</span>
                </Link>
              </div>
            </div>

            <div className="pt-5 border-t border-light-outline-variant grid grid-cols-3 gap-6">
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  2004
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Established in Bengaluru
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  142
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Printing &amp; QA specialists
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  2,000+
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Live sample gallery
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-3 flex flex-col">
              <ResilientImage
                src={IMAGES.heroOffsetPress}
                alt="Komori and Heidelberg multi-colour offset printing presses at Mosco Prints Bengaluru"
                className="w-full h-72 sm:h-80 lg:h-full object-cover rounded-lg min-h-72"
                fallbackLabel="Komori 528 & Heidelberg CD74 Press Fleet"
              />
              <div className="pt-3 px-1.5 flex items-center justify-between gap-4">
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  Komori 528 · Heidelberg CD74
                </span>
                <Link
                  to="/infrastructure"
                  className="font-body text-label-md text-light-secondary hover:underline whitespace-nowrap shrink-0"
                >
                  View press specs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Corporate Introduction */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="font-mono text-label-sm text-light-secondary">
            Corporate Overview
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Visual communication &amp; packaging partner since 2004.
          </h2>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-5">
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            Founded in 2004–05 in Bengaluru, <strong className="font-semibold text-light-on-surface">Mosco Prints India Private Limited</strong> designs, prints, converts, and supplies cartons, rigid gift boxes, corrugated shippers, labels, commercial books, and retail P.O.P. displays for national and export brands.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
            Led by Managing Director Sushil Kumar J, our 142-member team—including specialists with up to 35 years of pressroom and 33+ years of pre-press experience—operates round the clock under documented ISO 9001:2015 quality, EcoVadis sustainability, and lean 5S/Kaizen systems.
          </p>

          <div className="pt-4 border-t border-light-outline-variant grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                35 yrs
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Max team print tenure
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                28%
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Women workforce share
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                24/7
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Pressroom operation
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                99%
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Client satisfaction goal
              </span>
            </div>
          </div>

          <Link
            to="/about-us"
            className="font-body text-label-lg text-light-secondary hover:underline inline-flex items-center gap-1.5 w-fit pt-1"
          >
            <span>More about Mosco Prints</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 3. Printing & Packaging Capabilities */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Printing &amp; packaging capabilities
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Integrated pre-press, sheetfed offset, digital embellishment, structural converting, and pan-India dispatch under one roof.
              </p>
            </div>
            <Link
              to="/services"
              className="font-body text-label-lg text-light-secondary hover:underline inline-flex items-center gap-1.5 w-fit whitespace-nowrap shrink-0"
            >
              <span>All printing services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-light-outline-variant border border-light-outline-variant rounded-xl overflow-hidden">
            {PRINT_CAPABILITIES.map((cap) => (
              <article
                key={cap.id}
                className="bg-light-surface-container-lowest p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    {cap.index}.
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {cap.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {cap.description}
                  </p>
                </div>
                <span className="font-mono text-label-sm text-light-secondary">
                  {cap.detail}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Machinery Highlights */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Machinery highlights
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              German and Japanese offset presses paired with high-speed digital finishing lines for consistent colour accuracy and tight structural tolerances.
            </p>
          </div>
          <Link
            to="/infrastructure"
            className="font-body text-label-lg text-light-secondary hover:underline inline-flex items-center gap-1.5 w-fit whitespace-nowrap shrink-0"
          >
            <span>Explore full facility</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {MACHINERY_HIGHLIGHTS.map((machine, idx) => (
            <article
              key={machine.id}
              className={`rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col justify-between gap-5 ${
                idx < 2 ? 'lg:col-span-6' : 'lg:col-span-6'
              }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-label-sm text-light-on-surface-variant">
                  <span>{machine.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{machine.origin}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {machine.name}
                  </h3>
                  <p className="font-mono text-body-sm text-light-secondary tabular-nums">
                    {machine.spec}
                  </p>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {machine.description}
                </p>
              </div>
              <ul className="pt-4 border-t border-light-outline-variant flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface">
                {machine.capabilities.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-light-secondary font-mono" aria-hidden="true">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Featured Products */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Featured packaging &amp; print products
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Custom-engineered structures across rigid boxes, mono cartons, corrugated shippers, displays, and commercial print.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg whitespace-nowrap hover:bg-light-surface-container transition-colors duration-state-change w-fit"
            >
              <span>View All 9 Products</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {HOME_FEATURED_PRODUCTS.map((item) => (
              <article
                key={item.id}
                className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-4">
                  <Link
                    to="/products/$slug"
                    params={{ slug: item.slug }}
                    className="block w-full text-left overflow-hidden rounded group"
                    aria-label={`View details for ${item.title}`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-48 object-cover rounded transition-transform duration-surface-enter group-hover:scale-[1.02]"
                    />
                  </Link>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      <Link
                        to="/products/$slug"
                        params={{ slug: item.slug }}
                        className="hover:text-light-secondary transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    {item.tag}
                  </span>
                  <Link
                    to="/products/$slug"
                    params={{ slug: item.slug }}
                    className="font-body text-label-md text-light-secondary hover:underline whitespace-nowrap shrink-0"
                  >
                    View details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Infrastructure Pipeline */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-label-sm text-light-secondary">
                Bommanahalli Facility
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Three-stage production infrastructure
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                Every print and packaging job moves cleanly through digital pre-press imposition, round-the-clock offset and digital printing, and automated finishing lines.
              </p>
            </div>
            <div className="rounded-xl border border-light-outline-variant overflow-hidden bg-light-surface-container-low">
              <ResilientImage
                src={IMAGES.prepressStudio}
                alt="Digital pre-press colour proofing studio at Mosco Prints Bengaluru"
                className="w-full h-56 object-cover"
                fallbackLabel="Pre-Press Studio — Mosco Prints"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="flex flex-col gap-1.5 max-w-xl">
                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    {stage.indexLabel} · {stage.eyebrow}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {stage.tabLabel}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {stage.summaryText}
                  </p>
                </div>
                <Link
                  to="/infrastructure"
                  search={{ stage: stage.id }}
                  className="inline-flex items-center gap-1.5 font-body text-label-md text-light-secondary hover:underline whitespace-nowrap shrink-0 sm:mt-1"
                >
                  <span>Inspect stage</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Quality, Certifications & Compliance Reports */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Quality, certifications &amp; sustainability reports
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Audited manufacturing standards backed by our published FY 2023–24 Corporate Sustainability Report, CSR Policy Manual, and GHG Emission Report.
            </p>
          </div>

          {/* Credentials Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-start gap-3">
              <Trophy className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  Golden Leaf Award 2023
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Print &amp; packaging excellence
                </span>
              </div>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-start gap-3">
              <BadgeCheck className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  ISO 9001:2015 &amp; FSC
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Certified quality &amp; forestry
                </span>
              </div>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-start gap-3">
              <Leaf className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  EcoVadis &amp; FSSAI
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Sustainable &amp; food-safe
                </span>
              </div>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-start gap-3">
              <Award className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  5S, Kaizen, TPM &amp; TQM
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Lean pressroom operations
                </span>
              </div>
            </div>
          </div>

          {/* Verified FY 2023-24 Metrics */}
          <div className="py-6 border-y border-light-outline-variant grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                100%
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Employees trained on ethics (FY 2023–24)
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                100%
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Targeted suppliers CSR-assessed
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                20,630.8
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Total MT CO₂e tracked (Scopes 1–3)
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                2030
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Published Net Zero target year
              </span>
            </div>
          </div>

          {/* Interactive PDF Compliance Reports */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {COMPLIANCE_REPORTS.map((report) => (
              <article
                key={report.id}
                className="h-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <FileText
                      className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums text-right">
                      {report.pages} pp · {report.sizeLabel}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {report.title}
                    </h3>
                    <p className="font-mono text-body-sm text-light-on-surface-variant tabular-nums">
                      {report.docNo} · {report.date}
                    </p>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {report.summary}
                  </p>

                  <ul className="pt-2 flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface">
                    {report.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-light-secondary font-mono" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-light-outline-variant flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveReport(report)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded bg-light-secondary text-light-on-secondary font-body text-label-md whitespace-nowrap hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>View PDF</span>
                  </button>
                  <a
                    href={report.file}
                    download
                    aria-label={`Download ${report.title}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-md whitespace-nowrap hover:bg-light-surface-container-low transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Industries Served */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Industries served
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Material grades, inks, and structural specs engineered around sector regulations and real-world supply chains.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {INDUSTRIES_SERVED.map((industry) => (
            <article
              key={industry.id}
              className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-2"
            >
              <h3 className="font-title text-title-md text-light-on-surface">
                {industry.name}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {industry.applications}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 9. Google Reviews (Temporary Placeholders) */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 font-mono text-label-sm text-warning">
                <span>Google Reviews</span>
                <span aria-hidden="true">·</span>
                <span>Temporary placeholder reviews</span>
              </div>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Client feedback preview
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Sample testimonials shown temporarily until live Google Business reviews are connected.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="flex items-center gap-0.5 text-warning" aria-label="5 out of 5 stars sample rating">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                4.9 / 5.0
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                (Placeholder)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TEMP_GOOGLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="h-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-0.5 text-warning"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-3.5 h-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                      {review.relativeDate}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-0.5">
                  <span className="font-title text-title-md text-light-on-surface">
                    {review.author}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {review.role} · {review.company}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Prominent Request a Quote CTA */}
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-label-sm text-light-on-primary/70">
              Custom Specifications · No Fixed Pricing
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
              Ready to quote your next packaging or print run?
            </h2>
            <p className="font-body text-body-lg text-light-on-primary/80 text-pretty">
              Share your board grade, dimensions, finish requirements, and target quantity. Our estimation team in Bengaluru responds with tailored pricing and sample options.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/support"
              hash="quote-form"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-label-lg whitespace-nowrap hover:opacity-90 transition-opacity"
            >
              <ReceiptText className="w-4 h-4" aria-hidden="true" />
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

      {/* PDF Viewer Modal */}
      <PdfViewerModal
        report={activeReport}
        onClose={() => setActiveReport(null)}
      />
    </>
  );
}

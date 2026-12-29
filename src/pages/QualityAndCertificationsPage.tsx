import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Award,
  Check,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Info,
  Leaf,
  Lock,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { PdfViewerModal } from '../components/PdfViewerModal';
import {
  COMPLIANCE_REPORTS,
  QUALITY_STANDARDS_FRAMEWORKS,
  SITE_INFO,
  VERIFIED_CERTIFICATIONS,
  type ComplianceReport,
} from '../data/siteData';

const CERT_ICONS: Record<string, typeof ShieldCheck> = {
  'iso-9001-2015': Award,
  ecovadis: Leaf,
  fsc: FileCheck2,
  fssai: ShieldCheck,
};

const AUDIT_METRICS = [
  {
    value: '100%',
    label: 'Employees trained in ethics & compliance',
    ref: 'GRI 205-2 · FY 2023–24',
  },
  {
    value: '100%',
    label: 'Buyers trained in sustainable procurement',
    ref: 'GRI 204-1 · FY 2023–24',
  },
  {
    value: '100%',
    label: 'Targeted suppliers audited & signed Code of Conduct',
    ref: 'GRI 414-2 · FY 2023–24',
  },
  {
    value: 'Zero',
    label: 'Customer health, safety & info-security incidents',
    ref: 'GRI 416 & 418-1 · FY 2023–24',
  },
];

export function QualityAndCertificationsPage() {
  const [activeReport, setActiveReport] = useState<ComplianceReport | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col gap-6">
          <div className="max-w-3xl flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              QUALITY &amp; CERTIFICATIONS · MOSCO PRINTS INDIA PVT LTD
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Quality &amp; certifications
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Verified company certifications, documented quality standards, and annually reviewed sustainability and compliance frameworks governing every print and packaging run from our Bengaluru facility.
            </p>
          </div>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-4 flex items-start gap-3 max-w-3xl">
            <Info
              className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-light-on-surface">
                Certificate verification notice
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Only company-verified certifications, ratings, and published compliance records are referenced on this page. Current certificate copies, validity dates, and order-specific declarations are shared directly upon customer request.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/support"
              hash="quote-form"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap hover:bg-light-primary-container transition-colors"
            >
              <span>Request Certificate Copies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/infrastructure"
              hash="quality-control"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg whitespace-nowrap hover:bg-light-surface-container transition-colors"
            >
              <span>View Quality-Control Infrastructure</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Jump Index */}
      <nav
        aria-label="Quality and certifications sections"
        className="border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center gap-x-8 gap-y-2">
          <a
            href="#certifications"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">01</span>
            <span>Certifications &amp; Ratings</span>
          </a>
          <a
            href="#quality-policy"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">02</span>
            <span>Quality Policy &amp; Metrics</span>
          </a>
          <a
            href="#standards"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">03</span>
            <span>Documented Standards &amp; Frameworks</span>
          </a>
          <a
            href="#reports"
            className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            <span className="text-light-secondary tabular-nums">04</span>
            <span>Published Compliance Reports</span>
          </a>
        </div>
      </nav>

      {/* 01. Verified Certifications & Ratings */}
      <section
        id="certifications"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-lowest"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-label-sm text-light-secondary">
              01 · CERTIFICATIONS &amp; COMPLIANCE
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Verified certifications &amp; ratings
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Core quality, sustainability, forestry, and food-safety standards aligned with our printing and structural packaging operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VERIFIED_CERTIFICATIONS.map((cert) => {
              const Icon = CERT_ICONS[cert.id] ?? ShieldCheck;
              return (
                <article
                  key={cert.id}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-6 sm:p-7 flex flex-col gap-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-label-sm text-light-secondary uppercase">
                        {cert.category}
                      </span>
                      <h3 className="font-headline text-headline-lg text-light-on-surface">
                        {cert.code}
                      </h3>
                      <span className="font-title text-title-md text-light-on-surface-variant">
                        {cert.name}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center shrink-0">
                      <Icon
                        className="w-5 h-5 text-light-secondary"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {cert.summary}
                  </p>

                  <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                    {cert.scope.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-auto pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4">
                    <dt className="font-mono text-label-sm text-light-on-surface-variant uppercase">
                      Documentation
                    </dt>
                    <dd className="font-body text-body-sm font-medium text-light-on-surface text-right">
                      {cert.verificationStatus}
                    </dd>
                  </dl>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02. Official Quality Policy & Verified Metrics */}
      <section
        id="quality-policy"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <span className="font-mono text-label-sm text-light-secondary">
                02 · QUALITY COMMITMENT
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
                Our quality policy &amp; FY 2023–24 record
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Quality management at Mosco Prints involves every department—from pre-press colour proofing and purchasing through press, finishing, and final dispatch—overseen by our dedicated QMS team.
              </p>
            </div>

            <blockquote className="lg:col-span-7 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-7 flex flex-col gap-4">
              <span className="font-mono text-label-sm text-light-secondary uppercase">
                Official Quality Policy
              </span>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                “We, at Mosco Prints, are committed to design, manufacture &amp; supply of printed Carton boxes, labels, Posters, Stickers and books as per customer requirement to enhance their satisfaction by adopting continual process improvement methods, meeting statutory &amp; regulatory requirements and quality management systems by involving all our employees.”
              </p>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                Source: Corporate Sustainability Report 2023–24 (Doc No: MPIPL/ESG/430, p. 8)
              </span>
            </blockquote>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-light-outline-variant rounded-lg bg-light-surface-container-lowest divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant">
            {AUDIT_METRICS.map((item) => (
              <div key={item.label} className="p-6 flex flex-col gap-2">
                <dt className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                  {item.value}
                </dt>
                <dd className="flex flex-col gap-1">
                  <span className="font-body text-body-sm text-light-on-surface">
                    {item.label}
                  </span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    {item.ref}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 03. Documented Standards & Frameworks */}
      <section
        id="standards"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-lowest"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-label-sm text-light-secondary">
              03 · STANDARDS &amp; GOVERNANCE FRAMEWORKS
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              How quality &amp; compliance are maintained
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Beyond product inspections, our operations adhere to documented international reporting, emissions, policy governance, and data security frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {QUALITY_STANDARDS_FRAMEWORKS.map((item) => (
              <article
                key={item.id}
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-6 flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    {item.reference}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-title-lg text-light-on-surface flex items-center gap-2">
                    {item.id === 'customer-product-safety' ? (
                      <Lock className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                    ) : null}
                    <span>{item.title}</span>
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
                <ul className="mt-auto pt-3 border-t border-light-outline-variant flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                  {item.checkpoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Published Compliance Reports */}
      <section
        id="reports"
        className="scroll-mt-20 border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-label-sm text-light-secondary">
              04 · PUBLISHED RECORDS
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Compliance, CSR &amp; emissions documentation
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Preview or download our official FY 2023–24 Corporate Sustainability Report, CSR Policy Manual, and GHG Emission Report directly below.
            </p>
          </div>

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
                    {report.docNo} · {report.revision} · {report.date}
                  </span>
                </div>

                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {report.summary}
                </p>

                <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                  {report.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-light-outline-variant flex flex-wrap items-center gap-4">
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
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-label-sm text-white/70">
              COMPLIANCE &amp; AUDIT REQUESTS
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary">
              Need verified copies or vendor onboarding docs?
            </h2>
            <p className="font-body text-body-md text-white/80">
              Reach out to our Bengaluru team for current ISO, EcoVadis, FSC material declarations, FSSAI packaging statements, or supplier audit questionnaires.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/support"
              hash="quote-form"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg whitespace-nowrap hover:bg-light-surface-container-low transition-colors"
            >
              <span>Request Documentation</span>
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

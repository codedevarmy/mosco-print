import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Phone } from 'lucide-react';
import { SITE_INFO, type PageId } from '../data/siteData';

interface SupportPageProps {
  onNavigate: (page: PageId, hash?: string) => void;
  prefillProduct?: string;
  onClearPrefill?: () => void;
}

const SUPPORT_TAGS = [
  'Feasibility Studies',
  'Market Research',
  'Brand Visibility',
  'Designing & CRM',
];

const PRINCIPLES = [
  {
    title: 'Customer delight is our priority',
    body: 'A commitment to surpassing our customer expectations on every run.',
  },
  {
    title: 'Leadership by example',
    body: 'A commitment to set industry standards in our business and transactions.',
  },
  {
    title: 'Integrity & Transparency',
    body: 'A commitment to be ethical, sincere, and open in all dealings.',
  },
  {
    title: 'Trust above any transaction',
    body: 'A commitment to be objective, earning long-term trust and respect.',
  },
];

export function SupportPage({
  onNavigate,
  prefillProduct,
  onClearPrefill,
}: SupportPageProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specs, setSpecs] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefillProduct) {
      setSpecs(
        `Interested in: ${prefillProduct}\nDimensions: \nBoard / GSM: \nEstimated quantity: `
      );
      setSubmittedRef(null);
      onClearPrefill?.();
    }
  }, [prefillProduct, onClearPrefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const refNumber = `MP-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(refNumber);
    setFullName('');
    setCompanyName('');
    setWorkEmail('');
    setPhone('');
    setSpecs('');
  };

  return (
    <>
      {/* Support Intro + Quote Form */}
      <section
        id="quote-form"
        className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start scroll-mt-20"
      >
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-secondary">
              SUPPORT &amp; QUOTATIONS
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              We support your business.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Experience unmatched resources and expertise for assistance. Our team continuously builds resources that help grow your business and ensure every order flows seamlessly through our production facility.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Our print industry research covers feasibility studies, market research, brand visibility research, designing, production, and customer relationship management to help you reach your customers.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SUPPORT_TAGS.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-mono text-label-sm text-light-on-surface"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              PRIORITY ASSISTANCE
            </span>
            <h2 className="font-title text-title-md text-light-on-surface">
              Your one phone call or email is enough for us to address your priority
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Our team and infrastructure are equipped to address your requirements via phone or email. Ready to make your mark? Contact us for a personalized consultation and tailored quote.
            </p>
            <div className="flex items-start gap-3 pt-2 border-t border-light-outline-variant">
              <Mail
                className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  Sales &amp; Quotations
                </span>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="font-mono text-body-md text-light-secondary hover:underline"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone
                className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  Production Desk
                </span>
                <span className="font-mono text-body-md text-light-on-surface tabular-nums">
                  {SITE_INFO.phonesDisplay}
                </span>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact-us')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-md hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <span>Submit Feedback via Contact Us</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="font-body text-label-md text-light-secondary hover:underline cursor-pointer"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Request a Custom Print Quote
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Share your packaging or print specifications for a 24-hour turnaround estimate.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Rohan Kulkarni"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">
                  Company Name
                </span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g., Horizon Foods Pvt Ltd"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">
                  Work Email
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 text-light-on-surface-variant absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="procurement@company.com"
                    inputMode="email"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">
                  Phone Number (+91)
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98441 00000"
                  inputMode="tel"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-light-on-surface">
                Project Specifications &amp; Quantity
              </span>
              <textarea
                rows={4}
                required
                value={specs}
                onChange={(e) => setSpecs(e.target.value)}
                placeholder="Product type (Rigid Box, Mono Carton, P.O.P., Digital Foiling), dimensions, GSM, and estimated order quantity..."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Direct dispatch to {SITE_INFO.email}
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span>Send Quote Inquiry</span>
              </button>
            </div>

            {submittedRef && (
              <div
                role="status"
                className="rounded border border-success bg-light-surface-container-low p-4 flex items-center gap-3 text-light-on-surface"
              >
                <CheckCircle2
                  className="w-5 h-5 text-success shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md">
                  Inquiry received ({submittedRef}). Our Bengaluru production desk will respond within 24 business hours.
                </span>
              </div>
            )}
          </form>

          {/* Seamless Order Flow Card */}
          <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-label-sm text-light-secondary">
                SEAMLESS PRODUCTION FLOW
              </span>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                MON–SAT · 9:00 AM–6:30 PM
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-1.5">
                <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                  01 · CONSULTATION
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  Tailored Quote
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Personalized review of specs, GSM, and finish within 24 hours.
                </p>
              </div>
              <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-1.5">
                <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                  02 · PRE-PRESS
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  Proof &amp; Samples
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Access 2,000+ live samples and digital pre-press proofing.
                </p>
              </div>
              <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-1.5">
                <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                  03 · DISPATCH
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  On-Time Delivery
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Dedicated account tracking from press floor to destination.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability & Business Principles */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Mosco Prints business model of sustainability
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Four core commitments guiding every client relationship and production run.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PRINCIPLES.map((item) => (
              <article
                key={item.title}
                className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-2"
              >
                <h3 className="font-title text-title-md text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

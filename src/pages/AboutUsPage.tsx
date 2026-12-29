import { Eye, Flag, Leaf, ShieldCheck } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function AboutUsPage() {
  return (
    <>
      {/* Intro Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary tabular-nums">
              ESTABLISHED 2004–05 · BENGALURU
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Visual communication partner
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Transforming core processes for better visibility of brands and more customer reach. Welcome to Mosco Prints India Pvt Ltd, established in 2004–05. We offer high quality and cutting-edge printing services—commitments, dedication, and customer satisfaction are the key components in our philosophy.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              We provide innovative, best-in-class offset and digital printing solutions to achieve business objectives. Most of our team members have up to 35 years of experience in the printing industry, setting a benchmark as one of the leading offset printing and packaging companies in Bengaluru.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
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
                Customer satisfaction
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
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-1">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                2004–05
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Established in Bengaluru
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Quality Policy */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-3">
            <Flag className="w-6 h-6 text-light-secondary" aria-hidden="true" />
            <h2 className="font-title text-title-lg text-light-on-surface">
              Mission
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              To be a leading solution provider, differentiated by our expertise and knowledge in the field of printing. To meet every challenge with the support of technologies and followed up with best services, as we believe change is constant.
            </p>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-3">
            <Eye className="w-6 h-6 text-light-secondary" aria-hidden="true" />
            <h2 className="font-title text-title-lg text-light-on-surface">
              Vision
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Our vision is to see the organization grow continually year after year, with a sole motto of providing greater quality in our services &amp; products—to be among top 10 companies in the printing industry with 99% satisfied customers.
            </p>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-3">
            <ShieldCheck className="w-6 h-6 text-light-secondary" aria-hidden="true" />
            <h2 className="font-title text-title-lg text-light-on-surface">
              Quality policy
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              We, at Mosco Prints, are committed to design, manufacture &amp; supply printed Carton boxes, labels, Posters, Stickers and books as per customer requirement—adopting continual process improvement, statutory compliance, and quality management systems involving all employees.
            </p>
          </article>
        </div>
      </section>

      {/* Management Team & Society Commitment */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
                Management team
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Our management team offers a unique blend of expertise and experience. We believe our hands-on experience and knowledge of printing industries is the foundation of the customized solutions we offer.
              </p>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-start gap-3">
              <Leaf
                className="w-5 h-5 text-light-secondary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Our Commitment to Society and Environment
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Certified under ISO 9001:2015, EcoVadis, FSC, and FSSAI—upholding responsible sourcing, compliant manufacturing, and sustainable print practices.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-secondary">
              LEADERSHIP CONTACT
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface">
              Head - Customer service &amp; Marketing
            </h3>
            <div className="flex flex-col gap-1 font-mono text-body-sm text-light-on-surface-variant tabular-nums">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="text-light-secondary hover:underline"
              >
                Email: {SITE_INFO.email}
              </a>
              <span>Mobile No: {SITE_INFO.mobileNoCompact}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

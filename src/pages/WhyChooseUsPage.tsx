import { Gauge, Handshake, History, Palette } from 'lucide-react';
import type { PageId } from '../data/siteData';

interface WhyChooseUsPageProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

export function WhyChooseUsPage({ onNavigate }: WhyChooseUsPageProps) {
  return (
    <>
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="flex flex-col gap-4 max-w-3xl">
            <span className="font-mono text-label-sm text-light-secondary">
              WHY CHOOSE US
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Proven experience, quality service!
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              We print &amp; give color to ideas &amp; imagination.
            </p>
          </div>
        </div>
      </section>

      {/* Four Core Differentiators */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-4">
            <History className="w-7 h-7 text-light-secondary" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Proven experience
            </h2>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
              <li>• We have completed two decades in printing industry.</li>
              <li>• We work with leading local &amp; MNC brands.</li>
              <li>
                • We have highly trained professionals, who believe to deliver best.
              </li>
              <li>
                • We pride ourselves on being open, honest and impartial ensuring you get the best possible result.
              </li>
            </ul>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-4">
            <Gauge className="w-7 h-7 text-light-secondary" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Flexibility, responsiveness and rapid delivery
            </h2>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
              <li>• Our process is extremely flexible and easily customizable.</li>
              <li>• Our responsiveness is second to none.</li>
              <li>• We assign an account representative for every client.</li>
              <li>• Our account representative works as a solution under one roof.</li>
              <li>• For support, we have a dedicated team of professionals.</li>
            </ul>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-4">
            <Palette className="w-7 h-7 text-light-secondary" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Unique solutions
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              As every business is unique, we believe your brand should echo the right blend of color. Each and every brand we print is specifically tailored to represent individual business.
            </p>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-4">
            <Handshake className="w-7 h-7 text-light-secondary" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              We build and encourage strong relationships
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Our clients are most important to us. We build our business connections on honesty and integrity, ensuring that our relationships last years. We actively seek opportunity for both client and suppliers, often going far beyond the traditional means of networking.
            </p>
          </article>
        </div>

        {/* CTA Banner */}
        <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Ready to start a packaging or print run?
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Speak directly with our Bengaluru account team for samples and pricing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact-us')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span>Contact Our Team</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <span>Browse Products</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

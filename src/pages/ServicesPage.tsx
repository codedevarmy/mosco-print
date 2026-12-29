import {
  CheckCircle2,
  Compass,
  Layers,
  Printer,
  Zap,
} from 'lucide-react';
import type { PageId } from '../data/siteData';

interface ServicesPageProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <>
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              SERVICES · OFFSET &amp; DIGITAL
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Printing as a passion.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Our print quality does more than just appeal to your merchandise. It provokes your thoughts, sharpens your brand presence, and delivers unmatched precision and vibrancy.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('support', 'quote-form')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span>Request a Service Quote</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('infrastructure')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
              >
                <span>Explore Our Machines</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-6 flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-on-surface-variant">
              ONE-STOP SOLUTION
            </span>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  Offset Printing
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Large-scale runs
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  Digital Printing
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Short-run &amp; variable
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  Embellishments
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  3D UV &amp; digital foil
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  Structural Design
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  CAD &amp; prototyping
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Narrative Pillars */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-secondary">
              ADVANCED TECHNOLOGY
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              We process your products with our advanced machines.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Discover the future of printing with our advanced printing services at Mosco Prints. Leveraging cutting-edge technology, we redefine the possibilities of print—encompassing high-resolution offset printing and state-of-the-art digital printing to handle diverse requirements with unmatched quality.
            </p>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-secondary">
              BRAND ELEVATION
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              You imagine, we print.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              In an endeavor to bring a brand on top, you need a printing partner that boosts your brand image in the market. At Mosco Prints, we are here to help you with quality printing solutions from concept to finished dispatch.
            </p>
          </article>
        </div>
      </section>

      {/* Service Capabilities */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <Printer className="w-7 h-7 text-light-secondary" aria-hidden="true" />
              <span className="font-mono text-label-sm px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant">
                HEIDELBERG &amp; KOMORI
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              High-Resolution Offset Printing
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Engineered for packaging cartons, catalogs, books, labels, and posters requiring exact Pantone spot colors, consistent ink density, and economical unit cost at volume.
            </p>
            <ul className="pt-2 border-t border-light-outline-variant flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>Up to 6-color + inline aqueous/UV coating</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>Automated closed-loop color registration</span>
              </li>
            </ul>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <Zap className="w-7 h-7 text-light-secondary" aria-hidden="true" />
              <span className="font-mono text-label-sm px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant">
                FAST TURNAROUND
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              State-of-the-Art Digital Printing
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Ideal for rapid market tests, short-run packaging prototypes, personalized marketing collateral, and variable QR/barcode serialization without plate setup.
            </p>
            <ul className="pt-2 border-t border-light-outline-variant flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>Zero plate charges for short-run launches</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>Instant proof-to-production color matching</span>
              </li>
            </ul>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <Layers className="w-7 h-7 text-light-secondary" aria-hidden="true" />
              <span className="font-mono text-label-sm px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant">
                POST-PRESS
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Embellishments &amp; Finishing
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Elevate shelf presence with digital foiling, tactile raised spot UV, blind embossing, debossing, thermal lamination, and precision window patching.
            </p>
            <ul className="pt-2 border-t border-light-outline-variant flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>Metallic foil &amp; 3D spot UV without dies</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>Food-grade and scuff-resistant coatings</span>
              </li>
            </ul>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <Compass className="w-7 h-7 text-light-secondary" aria-hidden="true" />
              <span className="font-mono text-label-sm px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant">
                CONSULTING
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Brand Visibility &amp; Feasibility
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              You imagine, we print. Our team supports feasibility studies, substrate selection, and structural CAD mockups before committing to full production.
            </p>
            <ul className="pt-2 border-t border-light-outline-variant flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>Physical white-dummy structural prototypes</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>Board GSM &amp; transit strength optimization</span>
              </li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}

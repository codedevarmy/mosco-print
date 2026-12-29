import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  BookOpen,
  Box,
  Check,
  Info,
  Layers,
  Phone,
  Printer,
  Scissors,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  IMAGES,
  MACHINES_AND_TECHNOLOGY_GROUPS,
  SITE_INFO,
} from '../data/siteData';
import machineAutoCutterImg from '../assets/images/machine_auto_cutter_1798556175500.jpg';
import machineDieCutterImg from '../assets/images/machine_die_cutter_1798556176816.jpg';
import machineFolderGluerImg from '../assets/images/machine_folder_gluer_1798556176976.jpg';
import machineLaminationImg from '../assets/images/machine_lamination_1798556178068.jpg';
import machineFoilingEmbossingImg from '../assets/images/machine_foiling_embossing_1798556178541.jpg';
import machineBindingFinishingImg from '../assets/images/machine_binding_finishing_1798556178408.jpg';

const GROUP_ICONS: Record<string, typeof Printer> = {
  'offset-and-digital-printing': Printer,
  'automatic-cutting-machines': Scissors,
  'die-cutting-machines': Box,
  'folder-gluer-machines': Wrench,
  'lamination-machines': Layers,
  'foiling-and-embossing': Sparkles,
  'binding-and-finishing': BookOpen,
  'prepress-and-quality-control': ShieldCheck,
};

const GROUP_IMAGES: Record<string, { src: string; alt: string }> = {
  'offset-and-digital-printing': {
    src: IMAGES.heroOffsetPress,
    alt: 'Representative offset and digital printing press equipment',
  },
  'automatic-cutting-machines': {
    src: machineAutoCutterImg,
    alt: 'Representative automatic paper cutting guillotine machine',
  },
  'die-cutting-machines': {
    src: machineDieCutterImg,
    alt: 'Representative automated platen die-cutting machine',
  },
  'folder-gluer-machines': {
    src: machineFolderGluerImg,
    alt: 'Representative high-speed carton folder-gluer production line',
  },
  'lamination-machines': {
    src: machineLaminationImg,
    alt: 'Representative sheet-fed thermal lamination machine',
  },
  'foiling-and-embossing': {
    src: machineFoilingEmbossingImg,
    alt: 'Representative metallic foil stamping and embossing press',
  },
  'binding-and-finishing': {
    src: machineBindingFinishingImg,
    alt: 'Representative automated book binding and print finishing equipment',
  },
  'prepress-and-quality-control': {
    src: IMAGES.prepressStudio,
    alt: 'Representative pre-press studio and print quality inspection station',
  },
};

export function MachinesAndTechnologyPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col gap-6">
          <div className="max-w-3xl flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              MACHINES &amp; TECHNOLOGY · BENGALURU FACILITY
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Machines &amp; technology
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              An overview of the printing, converting, finishing, pre-press, and quality-control equipment categories supporting end-to-end packaging and commercial print production at Mosco Prints India Private Limited.
            </p>
          </div>

          {/* Approval Notice */}
          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-4 flex items-start gap-3 max-w-3xl">
            <Info
              className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-light-on-surface">
                Equipment publication notice
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Actual installed machinery, specifications and photographs will be published only after company approval.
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
              to="/infrastructure"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg whitespace-nowrap hover:bg-light-surface-container transition-colors"
            >
              <span>View Infrastructure Pipeline</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Equipment Category Jump Index */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-3">
          <span className="font-mono text-label-sm text-light-on-surface-variant">
            EQUIPMENT CATEGORIES ({MACHINES_AND_TECHNOLOGY_GROUPS.length})
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2.5">
            {MACHINES_AND_TECHNOLOGY_GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="inline-flex items-baseline gap-2.5 font-body text-body-sm text-light-on-surface hover:text-light-secondary transition-colors"
              >
                <span className="font-mono text-label-sm text-light-secondary tabular-nums shrink-0">
                  {group.index}
                </span>
                <span>{group.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Equipment Categories */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-6">
          {MACHINES_AND_TECHNOLOGY_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Printer;
            const image = GROUP_IMAGES[group.id];
            return (
              <article
                key={group.id}
                id={group.id}
                className="scroll-mt-24 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Text & Capabilities Summary */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 font-mono text-label-sm text-light-secondary tabular-nums">
                      <span>{group.index}</span>
                      <span aria-hidden="true" className="text-light-outline-variant">
                        ·
                      </span>
                      <span className="text-light-on-surface-variant uppercase">
                        {group.stage}
                      </span>
                    </div>
                    <Icon
                      className="w-5 h-5 text-light-secondary shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <h2 className="font-headline text-headline-lg text-light-on-surface">
                    {group.title}
                  </h2>

                  <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                    {group.summary}
                  </p>

                  <div className="pt-2 flex flex-col gap-2">
                    <span className="font-mono text-label-sm text-light-on-surface-variant uppercase">
                      Typical production scope
                    </span>
                    <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                      {group.applications.map((item) => (
                        <li key={item} className="flex items-start gap-2">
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

                {/* Approval-Pending Slots for Installed Details, Specs & Photo */}
                <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-light-outline-variant bg-light-surface-container-low p-6 sm:p-8 flex flex-col gap-5 justify-between">
                  <figure className="flex flex-col gap-2">
                    <div className="aspect-[16/10] w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
                      {image ? (
                        <img
                          src={image.src}
                          alt={image.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : null}
                    </div>
                    <figcaption className="font-mono text-label-sm text-light-on-surface-variant">
                      Representative image · Actual machine photo pending approval
                    </figcaption>
                  </figure>

                  <dl className="divide-y divide-light-outline-variant border border-light-outline-variant rounded-md bg-light-surface-container-lowest">
                    <div className="px-4 py-2.5 flex items-center justify-between gap-4">
                      <dt className="font-mono text-label-sm text-light-on-surface-variant">
                        INSTALLED MACHINERY
                      </dt>
                      <dd className="font-body text-body-sm text-light-on-surface-variant text-right">
                        Pending approval
                      </dd>
                    </div>
                    <div className="px-4 py-2.5 flex items-center justify-between gap-4">
                      <dt className="font-mono text-label-sm text-light-on-surface-variant">
                        SPECIFICATIONS
                      </dt>
                      <dd className="font-body text-body-sm text-light-on-surface-variant text-right">
                        Pending approval
                      </dd>
                    </div>
                    <div className="px-4 py-2.5 flex items-center justify-between gap-4">
                      <dt className="font-mono text-label-sm text-light-on-surface-variant">
                        PHOTOGRAPHS
                      </dt>
                      <dd className="font-body text-body-sm text-light-on-surface-variant text-right">
                        Pending approval
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-label-sm text-white/70">
              TECHNICAL ENQUIRIES
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary">
              Need print or packaging capability confirmation?
            </h2>
            <p className="font-body text-body-md text-white/80">
              Share your board weight, print finish, structural dimensions, and quantity to receive a tailored feasibility review and quotation from our Bengaluru team.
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
    </>
  );
}

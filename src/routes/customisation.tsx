import { Link, createFileRoute } from '@tanstack/react-router';
import { ArrowRight, Construction } from 'lucide-react';

export const Route = createFileRoute('/customisation')({
  head: () => ({
    meta: [
      { title: 'Customisation — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'The customisation page for Mosco Prints India Pvt Ltd is currently under construction.',
      },
    ],
  }),
  component: CustomisationPage,
});

function CustomisationPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 md:py-32 min-h-[60vh] flex items-center justify-center">
      <div className="max-w-xl w-full text-center border border-light-outline-variant bg-light-surface-container-lowest rounded-lg px-8 py-14">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-light-secondary-container text-accent">
          <Construction className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
          Under Construction
        </h1>
        <p className="mt-4 font-body text-body-lg text-light-on-surface-variant">
          Our customisation page is currently under construction and will be
          available soon. For bespoke packaging or custom printing requirements
          in the meantime, please reach out to our team directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/support"
            hash="quote-form"
            className="inline-flex items-center gap-2 rounded bg-accent px-5 py-2.5 font-body text-label-lg text-light-on-secondary transition-colors hover:bg-accent/90"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 font-body text-label-lg text-light-on-surface transition-colors hover:bg-light-surface-container-low"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}

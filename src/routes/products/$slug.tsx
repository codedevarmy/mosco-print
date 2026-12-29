import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { ProductDetailPage } from '../../pages/ProductDetailPage';
import { getProductBySlug } from '../../data/siteData';

export const Route = createFileRoute('/products/$slug')({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) {
      throw notFound();
    }
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: 'Product Not Found — Mosco Prints India Pvt Ltd' }],
      };
    }
    return {
      meta: [
        { title: `${loaderData.product.name} — Mosco Prints India Pvt Ltd` },
        {
          name: 'description',
          content: loaderData.product.description,
        },
      ],
    };
  },
  notFoundComponent: ProductNotFound,
  component: ProductDetailRoute,
});

function ProductDetailRoute() {
  const { product } = Route.useLoaderData();
  return <ProductDetailPage product={product} />;
}

function ProductNotFound() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-24 flex flex-col items-start gap-5">
      <span className="font-mono text-label-sm text-light-secondary">
        404 · PRODUCT NOT FOUND
      </span>
      <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
        We couldn&apos;t find that product page.
      </h1>
      <p className="font-body text-body-lg text-light-on-surface-variant">
        The product you&apos;re looking for may have moved or the URL may be incorrect. Browse our complete 9-product catalog to view specifications and request a quote.
      </p>
      <Link
        to="/products"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to Products</span>
      </Link>
    </section>
  );
}

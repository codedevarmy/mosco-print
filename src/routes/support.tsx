import { createFileRoute } from '@tanstack/react-router';
import { SupportPage } from '../pages/SupportPage';

export const Route = createFileRoute('/support')({
  validateSearch: (search: Record<string, unknown>): { product?: string } => {
    const product =
      typeof search.product === 'string' && search.product.trim()
        ? search.product.trim()
        : undefined;
    return product ? { product } : {};
  },
  head: () => ({
    meta: [
      { title: 'Support — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Request a custom print quote, access priority production assistance, and explore our sustainability principles.',
      },
    ],
  }),
  component: SupportRoute,
});

function SupportRoute() {
  const { product } = Route.useSearch();
  return <SupportPage prefillProduct={product} />;
}

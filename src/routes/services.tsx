import { createFileRoute } from '@tanstack/react-router';
import { ServicesPage } from '../pages/ServicesPage';

export const Route = createFileRoute('/services')({
  head: () => ({
    meta: [
      { title: 'Services — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'High-resolution offset printing, digital printing, embellishments, finishing, and brand visibility consulting.',
      },
    ],
  }),
  component: ServicesPage,
});

import { createFileRoute } from '@tanstack/react-router';
import { ContactUsPage } from '../pages/ContactUsPage';

export const Route = createFileRoute('/contact-us')({
  head: () => ({
    meta: [
      { title: 'Contact Us — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Reach Mosco Prints India Pvt Ltd in Bommanahalli, Bengaluru for packaging, printing, and sample requests.',
      },
    ],
  }),
  component: ContactUsPage,
});

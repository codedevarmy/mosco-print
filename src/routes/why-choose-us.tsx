import { createFileRoute } from '@tanstack/react-router';
import { WhyChooseUsPage } from '../pages/WhyChooseUsPage';

export const Route = createFileRoute('/why-choose-us')({
  head: () => ({
    meta: [
      { title: 'Why Choose Us — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Two decades of proven experience, rapid delivery, unique solutions, and dedicated account partnerships.',
      },
    ],
  }),
  component: WhyChooseUsPage,
});

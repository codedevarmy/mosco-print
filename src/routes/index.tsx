import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '../pages/HomePage';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Home — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Offset & digital printing built for precision packaging in Bengaluru for over 18 years with Heidelberg and Komori presses.',
      },
    ],
  }),
  component: HomePage,
});

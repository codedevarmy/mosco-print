import { createFileRoute } from '@tanstack/react-router';
import { MachinesAndTechnologyPage } from '../pages/MachinesAndTechnologyPage';

export const Route = createFileRoute('/machines-and-technology')({
  head: () => ({
    meta: [
      { title: 'Machines & Technology — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Overview of printing, cutting, die-cutting, folder-gluer, lamination, foiling, binding, pre-press, and quality-control equipment categories at Mosco Prints. Installed machinery details pending company approval.',
      },
    ],
  }),
  component: MachinesAndTechnologyPage,
});

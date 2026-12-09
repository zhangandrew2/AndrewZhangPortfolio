import type { Bio, Stat } from '@/types/content';

export const bio: Bio = {
  name: 'Andrew Zhang',
  tagline: 'Founding Engineer @ Hemut (YC X25)',
  title: 'Software Engineer',
  summary:
    'Founding engineer at a YC startup who builds the product, deploys it on-site with customers and sells it. Led 5 product areas, made 100+ customer site visits and helped grow engineering from 5 to about 15.',
  fullBio:
    "I'm a Founding Engineer at Hemut (YC X25), an AI-native operating system for trucking companies and freight brokerages. I owned the RFP bid-pricing product, led the accounting module, hired five engineers, and now split my time between engineering and field sales. I graduated from UCLA with a B.S. in Mathematics of Computation.",
};

export const stats: Stat[] = [
  { number: '100K', label: 'lanes / week', desc: 'Peak volume through the RFP bid-pricing product I owned.' },
  { number: '~50', label: 'invoices / day', desc: 'Through the accounting module I led, live at an 80-truck carrier.' },
  { number: '5', label: 'engineers hired', desc: 'As the team grew from 5 engineers to about 15.' },
  { number: '100+', label: 'carrier visits', desc: 'On-site visits to carriers and brokerages, plus 500+ cold calls.' },
];

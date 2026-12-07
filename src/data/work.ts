import { experiences } from './experience';
import { education } from './education';

export interface Commit {
  hash: string;
  kind: 'feat' | 'init';
  subject: string;
  title: string;
  org: string;
  date: string;
  location: string;
  summary?: string;
  lines: string[];
  stats: { value: string; label: string }[];
  tools: string[];
  aside?: string;
  image?: { src: string; alt: string };
  current?: boolean;
}

const extra: Record<string, Partial<Commit>> = {
  'Hemut (YC X25)': {
    hash: 'a1f9c2e',
    subject: 'founding engineer @ Hemut',
    summary:
      'A unified trucking management system for carriers running 200+ trucks across the U.S.',
    stats: [
      { value: '1M+', label: 'events / day' },
      { value: '−60%', label: 'dispatcher admin time' },
      { value: '200+', label: 'trucks per carrier' },
    ],
    tools: ['FastAPI', 'PostgreSQL', 'Next.js', 'Redis', 'S3', 'Pinecone', 'AWS'],
    aside: '1M+ events/day',
    image: { src: '/mock/rockford-truck.svg', alt: 'A truck on a Midwest interstate' },
    current: true,
  },
  'Tailorflow AI': {
    hash: '7be04d1',
    subject: 'SWE intern @ Tailorflow AI',
    stats: [
      { value: '−40%', label: 'API latency' },
      { value: '2×', label: 'user engagement' },
      { value: '−40%', label: 'UI bug reports' },
    ],
    tools: ['FastAPI', 'Redis', 'shadcn/ui'],
    aside: '−40% latency',
  },
  OpenQQuantify: {
    hash: '3c22a90',
    subject: 'SWE intern @ OpenQQuantify',
    stats: [
      { value: '10M+', label: 'records ingested' },
      { value: '50%', label: 'faster processing' },
      { value: '93%', label: 'LLM output accuracy' },
    ],
    tools: ['Python', 'Pandas', 'SQLAlchemy', 'PostgreSQL', 'Jest', 'PyTest'],
    aside: '10M+ records',
  },
  BruinLabs: {
    hash: 'e5d8f17',
    subject: 'lead SWE @ BruinLabs',
    stats: [],
    tools: ['React', 'Tailwind CSS', 'SwiftUI'],
    image: { src: '/mock/ucla.svg', alt: 'Brick hall on the UCLA campus' },
  },
};

export const commits: Commit[] = [
  ...experiences.map((e): Commit => {
    const x = extra[e.company] ?? {};
    return {
      hash: x.hash ?? '0000000',
      kind: 'feat',
      subject: x.subject ?? `${e.position} @ ${e.company}`,
      title: `${e.position}, ${e.company}`,
      org: e.company,
      date: e.period,
      location: e.location,
      summary: x.summary,
      lines: e.description,
      stats: x.stats ?? [],
      tools: x.tools ?? [],
      aside: x.aside,
      image: x.image,
      current: x.current,
    };
  }),
  {
    hash: '0000001',
    kind: 'init',
    subject: 'UCLA',
    title: education.degree,
    org: 'University of California, Los Angeles',
    date: education.period,
    location: education.location,
    summary: 'Where it started.',
    lines: [
      `${education.degree}, ${education.period}`,
      `Coursework: ${education.courses.slice(0, 5).join(', ')}`,
    ],
    stats: [],
    tools: [],
    aside: 'B.S. Mathematics of Computation',
    image: { src: '/mock/ucla.svg', alt: 'Brick hall on the UCLA campus' },
  },
];

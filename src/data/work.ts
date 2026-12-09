import { experiences } from './experience';
import { education } from './education';

export interface Commit {
  hash: string;
  kind: 'feat' | 'fix' | 'chore' | 'init';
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
      'An AI-native operating system for trucking companies and freight brokerages, backed by Y Combinator. I joined as one of 5 engineers; the team is now about 15. I have led five product areas here. The title says engineering, and the job is whatever the company needs: engineering, customer onboarding, sales and operations.',
    stats: [
      { value: '100K', label: 'lanes / week at peak' },
      { value: '5 → 15', label: 'engineers on the team' },
      { value: '100+', label: 'in-person carrier visits' },
    ],
    tools: ['Python', 'TypeScript', 'Next.js', 'PostgreSQL', 'AWS', 'Terraform', 'LLMs'],
    aside: '6 commits below',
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

const HEMUT = 'Hemut (YC X25)';
const WHERE = 'Rockford, IL → Bay Area, CA';

/** The Hemut role, broken into the pieces of work that made it up. */
const hemutProjects: Commit[] = [
  {
    hash: 'c4e81b7',
    kind: 'feat',
    subject: 'RFP bid pricing, owned end to end',
    title: 'RFP bid-pricing product',
    org: HEMUT,
    date: 'Nov 2025 - Oct 2026',
    location: WHERE,
    summary:
      'Large shippers send carriers huge spreadsheets of lanes to bid on. The tool reads the sheet, picks the lanes the carrier can run, and prices them from historical and market data.',
    lines: [
      'Rebuilt it as its own service on AWS ECS: header, lane and city detection for messy shipper spreadsheets, with several people able to work one bid.',
      'Wrote the roughly 20-page build plan that a co-founder held up to the team as the model for breaking down work.',
      'Designed the bid-recommendation pipeline (retrieval plus re-ranking over a vector database) that turns an expert pricer’s intuition into three signals: intensity, persistence and lane imbalance.',
      'Built a cross-organization carrier bidding network inside the core TMS: 22 pull requests across 4 repositories, behind 6 feature flags.',
      'Ran live bids beside a customer’s pricing lead and fed every gap straight back into the product.',
    ],
    stats: [
      { value: '100K', label: 'lanes / week at peak' },
      { value: '~1 min', label: 'bid prep, down from hours' },
      { value: '22 PRs', label: 'across 4 repos for the network' },
    ],
    tools: ['TypeScript', 'Next.js', 'Python', 'PostgreSQL', 'AWS ECS', 'RAG', 'PostHog'],
    aside: 'hours → about a minute',
  },
  {
    hash: '9d27f03',
    kind: 'feat',
    subject: 'accounting module, led',
    title: 'Accounting: invoicing, settlements, factoring',
    org: HEMUT,
    date: 'May 2026 - Nov 2026',
    location: WHERE,
    summary:
      'The back-office money flows of a trucking company: customer invoicing, driver pay, vendor bills, factoring and the sync to QuickBooks. Live in production for an 80-truck carrier.',
    lines: [
      'Invoicing, aging and billing queues, with LLM signature detection on bills of lading and vision extraction that turns lumper receipts into charges automatically.',
      'Driver settlements on a rate-card model (per mile, flat, or percent of revenue), with detention and layover computed from in and out times.',
      'QuickBooks Online sync with every line item mapped to a GL account, and factoring exports that can be regenerated when a batch is rejected.',
      'Set the data rules for the accounting rebuild: money as integer cents, two-step payment posting, void instead of delete, and one-way sync so nothing is counted twice.',
      'Cut a key billing view from 11+ minute timeouts to about a second with Postgres query-plan tuning.',
      'Ran a weekly sync across the three of us on accounting so it shipped as one module.',
    ],
    stats: [
      { value: '~50', label: 'invoices / day' },
      { value: '~80', label: 'drivers paid weekly' },
      { value: '80', label: 'truck carrier in production' },
    ],
    tools: ['Python', 'PostgreSQL', 'QuickBooks Online API', 'LLM + vision extraction'],
    aside: '~50 invoices / day',
  },
  {
    hash: '5b3ac90',
    kind: 'feat',
    subject: 'customer integrations and onboarding',
    title: 'Integrations and customer onboarding',
    org: HEMUT,
    date: 'Jul 2026 - Nov 2026',
    location: WHERE,
    summary: 'Getting real fleets off their old systems and onto ours without losing a load or a paycheck.',
    lines: [
      'Moved an 80-truck carrier off its legacy TMS, with parity checks on loads, documents and settlements before cutover.',
      'Built the factoring integration. When the partner’s API was blocked on their side, proposed and shipped an SFTP fallback so invoicing went live within the week.',
      'Drove an EDI go-live with a top-3 freight broker by running a real load end to end and triaging every defect it exposed.',
      'Onboarded the first batch of customers in person and iterated on the product with them on site.',
    ],
    stats: [
      { value: '80', label: 'truck carrier migrated' },
      { value: '1 week', label: 'to ship the SFTP fallback' },
    ],
    tools: ['EDI', 'SFTP', 'Factoring APIs', 'ELD data', 'Payroll'],
    aside: '80-truck carrier migrated',
  },
  {
    hash: '2e6d1af',
    kind: 'fix',
    subject: 'CI, merge queue and hardening',
    title: 'Infrastructure and reliability',
    org: HEMUT,
    date: 'Sep 2026 - Nov 2026',
    location: WHERE,
    summary: 'Keeping a team that ships 50 to 200 pull requests a day unblocked and safe.',
    lines: [
      'Restored a stalled merge queue: self-hosted CI runners had stranded 76 jobs on exhausted EC2 spot capacity. Replayed them through SQS, moved the fleet to on-demand and fixed the tests blocking every queue group.',
      'Validated a monorepo consolidation across more than 24,000 tests with byte-identical results and zero regressions.',
      'Hardened the RFP service: secret rotation without connection-pool downtime, private subnets, RDS tuning and a Terraform drift fix.',
      'Reviewed specs against the codebase before anything was built, catching authentication gaps before they shipped.',
    ],
    stats: [
      { value: '76', label: 'stranded CI jobs recovered' },
      { value: '24K+', label: 'tests, zero regressions' },
    ],
    tools: ['AWS EC2', 'SQS', 'RDS', 'Terraform', 'GitHub Actions'],
    aside: '24K+ tests, zero regressions',
  },
  {
    hash: '7a0c4d2',
    kind: 'chore',
    subject: 'hiring and running the team',
    title: 'Hiring and running the team',
    org: HEMUT,
    date: 'Dec 2025 - Present',
    location: WHERE,
    summary: 'Joined as one of 5 engineers. Now one of four people who organize everyone else’s work.',
    lines: [
      'Designed the take-home round and ran 7+ interviews, resulting in 5 engineering hires.',
      'Supervised a junior engineer and 3 interns, with specs that spell out settled decisions, wire contracts and done-when criteria.',
      'Routed bug pools across the team daily and ran staging QA sweeps before releases.',
      'Built an agent that posts a twice-daily engineering digest (merges, stuck pull requests with a diagnosed cause, production alerts, cloud costs) for a team of about 15.',
    ],
    stats: [
      { value: '5', label: 'engineers hired' },
      { value: '5 → 15', label: 'engineers on the team' },
      { value: '4', label: 'people organizing the team' },
    ],
    tools: ['Linear', 'AI agents (Claude Code, Codex)', 'Slack automation'],
    aside: '5 hires',
  },
  {
    hash: 'f18b6e5',
    kind: 'feat',
    subject: 'field sales, yard by yard',
    title: 'Field sales',
    org: HEMUT,
    date: 'Oct 2026 - Present',
    location: 'Northern California',
    summary: 'Selling the product I build, in person, to the people who run trucking companies.',
    lines: [
      '100+ in-person cold visits to carrier yards and 500+ cold calls, on routes of 12 to 13 stops a day.',
      'Booked demos, started free trials and converted several to paying customers. Sourced and closed one customer myself, end to end.',
      'Built lead-qualification tooling on FMCSA and county parcel data to decide which yards to visit.',
      'What owners ask for on those visits goes straight back into what we build next.',
    ],
    stats: [
      { value: '100+', label: 'in-person visits' },
      { value: '500+', label: 'cold calls' },
      { value: '1', label: 'customer closed solo' },
    ],
    tools: ['FMCSA data', 'County parcel data'],
    aside: '100+ visits, 500+ calls',
  },
];

const fromExperience = experiences.map((e): Commit => {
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
  });

export const commits: Commit[] = [
  fromExperience[0],
  ...hemutProjects,
  ...fromExperience.slice(1),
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

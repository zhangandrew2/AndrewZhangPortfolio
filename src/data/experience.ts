import type { Experience } from '@/types/content';

export const experiences: Experience[] = [
  {
    company: 'Hemut (YC X25)',
    position: 'Founding Engineer',
    period: 'July 2025 - Present',
    location: 'Illinois → California',
    description: [
      'Owned the RFP bid-pricing product end to end: up to 100K freight lanes a week at peak, with carriers’ bid prep cut from hours (sometimes a full day) to about a minute.',
      'Led the accounting module (invoicing, driver settlements, rate cards, factoring, QuickBooks sync), now running about 50 invoices a day and weekly pay for about 80 drivers at an 80-truck carrier.',
      'Hired 5 engineers, supervised a junior engineer and 3 interns, and now sit in the four-person group that organizes the engineering team’s work.',
      'Run field sales alongside engineering: 100+ in-person carrier visits and 500+ cold calls, including one customer sourced and closed solo.',
    ],
  },
  {
    company: 'Tailorflow AI',
    position: 'Software Engineer Intern',
    period: '2024',
    location: 'Remote',
    description: [
      'Built FastAPI microservices for onboarding workflows; leveraged Redis for state management, reduced API latency by 40%',
      'Developed AI chatbot interface with shadcn/ui (dynamic checklists and progress tracking), boosted user engagement by 2x and reduced UI-related bug reports by 40%.',
    ],
  },
  {
    company: 'OpenQQuantify',
    position: 'Software Engineer Intern',
    period: '2023',
    location: 'Remote',
    description: [
      'Optimized Python ETL pipelines (Pandas, SQLAlchemy) to ingest 10M+ records from APIs, normalize datasets, and load into PostgreSQL, achieving 50% faster processing compared to legacy scripts',
      'Executed comprehensive validation suites using Jest and PyTest, ensuring 93% accuracy in LLM-processed outputs',
      'Increased data retrieval performance by 30% across 10,000+ records through PostgreSQL query optimization and indexing',
    ],
  },
  {
    company: 'BruinLabs',
    position: 'Lead Software Engineer',
    period: '2022-2023',
    location: 'Los Angeles, CA',
    description: [
      'Built cross-platform application (React, Tailwind CSS, SwiftUI) that secured investor interest and validated product viability',
    ],
  },
];

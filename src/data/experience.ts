import type { Experience } from '@/types/content';

export const experiences: Experience[] = [
  {
    company: 'Hemut (YC X25)',
    position: 'Founding Software Engineer',
    period: 'July 2025 - Present',
    location: 'Rockford, IL → Bay Area, CA',
    description: [
      'Owned the RFP bid-pricing platform end to end (Next.js, Python, PostgreSQL, AWS): up to 100K freight lanes a week at peak, with bid prep cut from hours to about a minute, plus its RAG bid-recommendation engine.',
      'Led the accounting module (invoicing, driver pay, QuickBooks sync), running hundreds of invoices a week and weekly pay for about 80 drivers, with LLM and vision parsing of freight paperwork.',
      'Shipped LLM features: an email-reply agent gated on accuracy-and-cost evals (under $0.003 per email) and natural-language analytics.',
      'Forward-deployed with customers: 100+ on-site visits to carriers and brokerages to gather requirements, deploy features and train users, and led an 80-truck carrier’s migration off its legacy TMS.',
      'Helped grow engineering from 5 to about 15: built the hiring loop (5 hires) and managed 1 engineer and 3 interns.',
      'Sold in the field alongside engineering: prospected and pitched carriers in person, and closed a customer myself.',
    ],
  },
  {
    company: 'Tailorflow AI',
    position: 'Software Engineer Intern',
    period: 'Mar 2025 - Jun 2025',
    location: 'San Francisco, CA',
    description: [
      'Built FastAPI microservices for onboarding workflows; leveraged Redis for state management, reduced API latency by 40%',
      'Developed AI chatbot interface with shadcn/ui (dynamic checklists and progress tracking), boosted user engagement by 2x and reduced UI-related bug reports by 40%.',
    ],
  },
  {
    company: 'OpenQQuantify',
    position: 'Software Engineer Intern',
    period: 'Jul 2023 - Sep 2023',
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

import type { Experience } from '@/types/content';

export const experiences: Experience[] = [
  {
    company: 'Hemut (YC X25)',
    position: 'Founding Engineer',
    period: 'July 2025 - Present',
    location: 'Rockford, IL',
    description: [
      "Building AWS-hosted micro-services (FastAPI + PostgreSQL back-end, Next.js front-end) that power Hemut's unified trucking management system(TMS): price quoting based off real time rates, optimized scheduling of drivers to loads, live progress tracking, accounting, and AI-driven document parsing, for carriers operating 200+ trucks across the U.S.",
      'Automated dispatcher call handling with a real-time voice agent built on Twilio, OpenAI Whisper (multilingual speech-to-text), LLM-driven orchestration, and ElevenLabs TTS, integrated with PostgreSQL, Redis, S3, and Pinecone for contextual retrieval processing 1M+ events/day, cutting dispatcher administration time by 60%',
      "Implemented a real-time load tracking system by integrating trucks' Electronic Logging Devices (ELDs) with Google Maps API for geospatial visualization and WebSockets for live location updates, enabling dispatchers and customers to monitor shipments in transit with minimal latency",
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

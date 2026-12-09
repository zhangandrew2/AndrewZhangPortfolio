import type { Skill } from '@/types/content';

export const skills: Skill[] = [
  { category: 'Languages', technologies: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Go', 'Java', 'C++'] },
  { category: 'Frameworks', technologies: ['FastAPI', 'Next.js', 'React', 'Node.js', 'PyTest', 'Jest'] },
  {
    category: 'Infra & Data',
    technologies: [
      'AWS (ECS, EC2, SQS, RDS, S3, Lambda)',
      'PostgreSQL',
      'Redis',
      'Terraform',
      'Docker',
      'GitHub Actions',
      'Sentry',
    ],
  },
  {
    category: 'AI',
    technologies: [
      'LLM and vision document extraction',
      'RAG / vector databases',
      'evals',
      'AI agents (Claude Code, Codex)',
    ],
  },
  { category: 'Integrations', technologies: ['QuickBooks Online', 'EDI', 'factoring', 'ELD data'] },
  {
    category: 'Customer-facing',
    technologies: ['forward-deployed delivery', 'on-site onboarding', 'field sales', 'technical hiring'],
  },
  {
    category: 'Certifications',
    technologies: ['Confluent Data Streaming Engineer', 'Confluent Foundations and Architect (2026)'],
  },
];

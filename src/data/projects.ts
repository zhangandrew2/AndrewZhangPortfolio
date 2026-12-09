import type { Project } from '@/types/content';

export const projects: Project[] = [
  {
    id: 4,
    title: 'greenlight',
    description:
      'Finds stuck pull requests and explains why. A GitHub collector with rate-limit and partial-failure handling feeds a rules engine that sorts stuck PRs into 7 causes, scored against 44 labelled cases. Now adding an LLM layer that reads CI failure logs and writes a twice-daily digest.',
    technologies: ['Python', 'GitHub GraphQL API', 'Pydantic'],
    category: 'Tooling',
    links: { github: null, live: null },
    features: [
      'GitHub collector with rate-limit and partial-failure handling',
      'Rules engine that sorts stuck PRs into 7 causes',
      'Scored against 44 labelled cases',
    ],
  },
  {
    id: 5,
    title: 'patchtest',
    status: 'in design',
    description:
      'An ingredient-aware skincare agent that reads K-beauty ingredient lists to flag routine conflicts and find cheaper equivalents: rules over a sourced ingredient knowledge base, benchmarked against plain LLMs.',
    technologies: ['LLMs', 'Retrieval', 'Python'],
    category: 'AI',
    links: { github: null, live: null },
    features: [
      'Flags conflicts between products in a routine',
      'Finds cheaper equivalents by ingredient list',
      'Benchmarked against plain LLMs',
    ],
  },
  {
    id: 6,
    title: 'flashbeta',
    status: 'in progress',
    description:
      'Suggests a move sequence for a boulder problem from the climber’s height and reach: a reach-constrained sequence search over a board model, with hold detection from gym photos.',
    technologies: ['Python', 'Computer vision'],
    category: 'AI',
    links: { github: 'https://github.com/zhangandrew2/flashbeta', live: null },
    features: [
      'Reach-constrained sequence search over a board model',
      'Hold detection from gym photos',
    ],
  },
  {
    id: 1,
    title: 'Contact Organizer Back-End API',
    description:
      'A comprehensive backend API for secure contact management featuring user authentication, CRUD operations, and robust data validation. Built with Node.js and Express.js with MongoDB integration.',
    image: '/work-1.png',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
    category: 'Backend',
    links: {
      github: 'https://github.com/zhangandrew2/ContactOrganizer',
      live: null,
    },
    features: [
      'User authentication and authorization',
      'RESTful API design',
      'Data validation and sanitization',
      'Error handling and logging',
      'MongoDB integration',
    ],
  },
  {
    id: 2,
    title: 'Wordle Web Game',
    description:
      'An interactive implementation of the popular Wordle game with modern UI/UX design, real-time feedback, and engaging animations. Features leaderboards and social sharing capabilities.',
    image: '/work-2.png',
    technologies: ['React', 'JavaScript', 'CSS3', 'HTML5', 'Local Storage'],
    category: 'Frontend',
    links: {
      github: 'https://github.com/ArvinDing/Ranked-Wordle',
      live: null,
    },
    features: [
      'Interactive game mechanics',
      'Real-time feedback system',
      'Responsive design',
      'Local storage for progress',
      'Social sharing features',
    ],
  },
  {
    id: 3,
    title: 'B-Link Social Media App',
    description:
      'A comprehensive social media platform designed for the UCLA community (Bruin Link). Features include real-time messaging, post creation, user profiles, and community engagement tools.',
    image: '/work-3.png',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Socket.io', 'AWS'],
    category: 'Full-Stack',
    links: {
      github: 'https://github.com/illiashkirko/CS35LProject',
      live: null,
    },
    features: [
      'Real-time messaging',
      'User authentication',
      'Post creation and interaction',
      'Community features',
      'AWS deployment',
    ],
  },
];

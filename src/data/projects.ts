import type { Project } from '@/types/content';

export const projects: Project[] = [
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

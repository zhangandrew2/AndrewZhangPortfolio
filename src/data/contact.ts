import type { ContactInfo, SocialLink, FAQ } from '@/types/content';

export const contactInfo: ContactInfo[] = [
  {
    label: 'Email',
    value: 'zhangandrew2@gmail.com',
    href: 'mailto:zhangandrew2@gmail.com',
  },
  {
    label: 'Phone',
    value: '(949) 529-8128',
    href: 'tel:+19495298128',
  },
  {
    label: 'Location',
    value: 'Los Angeles, CA',
    href: null,
  },
];

export const socialLinks: SocialLink[] = [
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/zhangandrew2',
  },
  {
    icon: 'github',
    label: 'GitHub',
    href: 'https://github.com/zhangandrew2',
  },
  {
    icon: 'facebook',
    label: 'Facebook',
    href: 'https://facebook.com/zhangandrew03',
  },
];

export const faqs: FAQ[] = [
  {
    question: 'What types of projects do you work on?',
    answer:
      "I work on a wide range of projects including web applications, mobile apps, APIs, and full-stack solutions. I'm particularly interested in projects involving React, Node.js, Python, and modern web technologies.",
  },
  {
    question: 'How can we collaborate?',
    answer:
      "I'm open to various forms of collaboration including internships, part-time work, open source contributions, and project partnerships. Feel free to reach out through the contact form or email to discuss opportunities!",
  },
  {
    question: "What's your preferred tech stack?",
    answer:
      "I enjoy working with React/Next.js for frontend, Node.js/Express or Python/Django for backend, and various databases like MongoDB and PostgreSQL. However, I'm always eager to learn and adapt to new technologies based on project requirements.",
  },
  {
    question: 'Are you available for freelance work?',
    answer:
      'Unfortunately, I am currently not available for freelance work. My full time is currently dedicated to Hemut!',
  },
];

export const resumePath: string = '/AndrewZhang2025Resume.pdf';

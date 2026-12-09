export interface Project {
  id: number;
  title: string;
  description: string;
  fullDescription?: string;
  image?: string;
  technologies: string[];
  category: 'Frontend' | 'Backend' | 'Full-Stack' | 'AI' | 'Tooling';
  /** Shown next to the title for work that is not finished yet. */
  status?: string;
  links: {
    github: string | null;
    live: string | null;
  };
  features: string[];
}

export interface Skill {
  category: string;
  technologies: string[];
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  location: string;
  description: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  location: string;
  courses: string[];
  achievements: string[];
}

export interface ContactInfo {
  label: string;
  value: string;
  href: string | null;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Bio {
  name: string;
  tagline: string;
  title: string;
  summary: string;
  fullBio: string;
}

export interface Stat {
  number: string;
  label: string;
  desc: string;
}

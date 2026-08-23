export interface Project {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  longDescription?: string;
  tech: string[];
  features: string[];
  challenges: string[];
  optimizations?: string[];
  results?: string[];
  futureScope?: string[];
  github?: string;
  demo?: string;
  category: 'AI & NLP' | 'Machine Learning' | 'Computer Vision';
  metrics?: { label: string; value: string }[];
  architecture?: string[];
  /** Paths (under /public) to screenshots for this project, e.g. '/CInescope/hero.png'. First image is used as the card thumbnail. */
  images?: string[];
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface Education {
  institution: string;
  degree: string;
  gpa: string;
  location: string;
  period: string;
}

export interface Certification {
  id?: string;
  name: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  skills?: string[];
  style?: 'gold' | 'emerald' | 'blue' | 'purple' | 'slate';
  /** Path (under /public) to the real certificate file, e.g. '/certificates/ignite-2026.jpeg' */
  fileUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'web' | 'programming' | 'other';
  liveUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Languages' | 'Tools & Platforms' | 'Future Goals';
  level: number; // 0 to 100
  iconName: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  score?: string;
}

export interface Experience {
  role: string;
  organization: string;
  duration: string;
  bullets: string[];
}

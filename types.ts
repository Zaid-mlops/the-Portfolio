export interface Skill {
  name: string;
  category: 'core' | 'tool' | 'platform';
}

export interface ExperienceItem {
  id: string;
  role?: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imagePlaceholder?: string; // For layout purposes
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
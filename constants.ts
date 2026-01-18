import { ExperienceItem, ProjectItem, Skill } from './types';

export const PROFILE = {
  name: "Sayed Mohammad Zaid",
  role: "Full Stack Web Developer",
  tagline: "Building scalable, intelligent systems with a balance between creativity and technical depth.",
  email: "sayedmohammadzaid@gmail.com",
  linkedin: "https://www.linkedin.com/in/sayed-mohd-zaid-7855ba374",
  github: "https://github.com/Zaid-mlops",
};

export const ABOUT_TEXT = "A passionate AI developer focused on building scalable, intelligent systems. I combine hands-on experience in AI automation, model development, and system integration with a strategic vision for real-world problem-solving.";

export const SKILLS: Skill[] = [
  { name: "AI Automation", category: "core" },
  { name: "System Integration", category: "core" },
  { name: "Model Development", category: "core" },
  { name: "Full Stack Development", category: "core" },
  { name: "Next.js", category: "tool" },
  { name: "React", category: "tool" },
  { name: "Ollama", category: "tool" },
  { name: "Docker", category: "tool" },
  { name: "Supabase", category: "platform" },
  { name: "Railway", category: "platform" },
  { name: "Replit", category: "platform" },
  { name: "Vercel", category: "platform" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp1",
    title: "Freelancer - Frontend Engineer",
    role: "Frontend Engineer",
    description: "Specialized in creating dynamic web pages and medical chatbot interfaces.",
    tags: ["Next.js", "Medical Chatbot", "Dynamic Design"],
  },
  {
    id: "exp2",
    title: "Professional Freelancer - Full Stack",
    role: "Full Stack Web Developer",
    description: "Developed responsive web applications and impactful websites with full connectivity.",
    tags: ["Ollama", "Docker", "Railway", "Supabase", "Replit"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj1",
    title: "Medical Chatbot Website",
    description: "Created a specialized medical chatbot website using Next.js for health information assistance.",
    techStack: ["Next.js", "AI", "React"],
  },
  {
    id: "proj2",
    title: "General Chatbot Interface",
    description: "Designed a dynamic web page for a general chatbot with complete front-end and back-end connectivity.",
    techStack: ["Full-Stack", "Dynamic UI", "AI Integration"],
  },
  {
    id: "proj3",
    title: "Medical Chain Service Project",
    description: "Delivered a full end-to-end project for a medical chain service, handling both design and functionality.",
    techStack: ["End-to-End", "Web Dev", "Medical Tech"],
  },
];

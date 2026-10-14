export interface SocialLink {
  label: string;
  href: string;
  icon?: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    featured?: boolean;
  }[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: "AI & ML" | "Full-Stack" | "IoT & Embedded" | "Data Science";
  shortDescription: string;
  description: string;
  technologies: string[];
  highlights: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  badge?: string;
  metrics?: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location?: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  skills: string[];
  badge?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  credentialId?: string;
  credentialUrl?: string;
  type: string;
  skills: string[];
  featured?: boolean;
}

export interface EducationInfo {
  degree: string;
  institution: string;
  university: string;
  location: string;
  period: string;
  cgpa: string;
  courses: string[];
  highlights: string[];
}
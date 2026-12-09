export interface ProjectDetail {
  title: string;
  text: string;
  mediaKey?: string;
  fullWidth?: boolean;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMediaSlot {
  key: string;
  title: string;
  description: string;
  alt: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  note: string;
  technologies: string[];
  details: ProjectDetail[];
  featured?: boolean;
  focus: string;
  objective: string;
  coverMediaKey?: string;
  links: ProjectLink[];
  media: ProjectMediaSlot[];
  evidence: string[];
}

export type AccentId = "green" | "coffee" | "blue";

export type ProjectPreview = "table" | "split" | "metrics" | "board";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  category: string;
  technologies: string[];
  problem: string;
  solution: string;
  features: string[];
  architecture: string[];
  deployment: string[];
  github: string;
  demo: string;
  year: string;
  preview: ProjectPreview;
  image?: string;
  images?: string[];
  placeholder: boolean;
};

export type Capability = {
  id: string;
  title: string;
  summary: string;
  items: string[];
};

export type TechnologyGroup = {
  id: string;
  title: string;
  items: string[];
};

export type ExperienceEntry = {
  period: string;
  items: string[];
};

export type NavItem = {
  id: string;
  label: string;
};

export type ExternalResource = {
  id: string;
  name: string;
  description: string;
  href: string;
  category: string;
};

export type SystemLine = {
  text: string;
  status?: boolean;
};

export type SystemBlock = {
  command: string;
  lines: SystemLine[];
};

import profileJson from '../data/profile.json';
import cvJson from '../data/cv.json';
import projectsJson from '../data/projects.json';
import type { Locale } from '../i18n/ui';
import type { MergedProject, ProjectCategory } from '../i18n/utils';

export interface Credential {
  id: string;
  file: string;
  year: string;
  locales: Record<Locale, { title: string; issuer: string }>;
}

export interface ProductionSite {
  url: string;
  label: string;
  locales: Record<Locale, string>;
  social?: Record<string, string>;
}

export interface CvFile {
  file: string;
  locales: Record<Locale, string>;
  primary: boolean;
}

export interface Degree {
  locales: Record<Locale, string>;
}

export interface Profile {
  name: string;
  email: string;
  photo: string;
  degrees: Degree[];
  social: Record<string, string>;
  productionSites: ProductionSite[];
  credentials: Credential[];
  cvFiles: CvFile[];
  title: Record<Locale, string>;
  bio: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  skills: { name: string }[];
  roles: Record<string, Record<Locale, string>>;
  timeline: {
    year: string;
    title: Record<Locale, string>;
    description: Record<Locale, string>;
  }[];
}

export const socialLabels: Record<string, Record<Locale, string>> = {
  github: { es: 'GitHub', en: 'GitHub' },
  linkedin: { es: 'LinkedIn', en: 'LinkedIn' },
  facebook: { es: 'Facebook', en: 'Facebook' },
  instagram: { es: 'Instagram', en: 'Instagram' },
  tiktok: { es: 'TikTok', en: 'TikTok' },
  youtube: { es: 'YouTube', en: 'YouTube' },
};

export type L10n = Record<Locale, string>;

export interface CvFacet {
  id: string;
  tag: string;
  locales: Record<Locale, { label: string; blurb: string }>;
}

export interface CvMetric {
  id: string;
  value: number;
  suffix: string;
  facets: string[];
  locales: Record<Locale, { label: string; note: string }>;
}

export interface CvExperience {
  id: string;
  role: L10n;
  org: string;
  place: string;
  start: string;
  end: L10n | string;
  current: boolean;
  facets: string[];
  summary: L10n;
  bullets: Record<Locale, string[]>;
  stack: string[];
}

export interface CvEducation {
  id: string;
  degree: L10n;
  school: L10n | string;
  place: string;
  period: L10n;
  facets: string[];
  note: L10n;
}

export interface CvGroup {
  id: string;
  facets: string[];
  locales: L10n;
  items: string[];
}

export type CvProjectStatus = 'produccion' | 'desarrollo' | 'validacion' | 'publico' | 'programa';

export interface CvProject {
  id: string;
  name: L10n | string;
  status: CvProjectStatus;
  year: string;
  role: L10n;
  facets: string[];
  url: string | null;
  repo: string | null;
  locales: L10n;
  stack: string[];
}

export interface Cv {
  headline: L10n;
  pitch: L10n;
  location: L10n;
  facets: CvFacet[];
  metrics: CvMetric[];
  experience: CvExperience[];
  education: CvEducation[];
  stackGroups: CvGroup[];
  projects: CvProject[];
  projectStatus: Record<string, L10n>;
  whatsapp: { label: string; url: string };
  courseGroups: CvGroup[];
  languages: { locales: L10n; level: L10n }[];
}

export const cv = cvJson as Cv;

export const profile = profileJson as Profile;
export const projects = projectsJson as MergedProject[];

export function getFeaturedProjects(): MergedProject[] {
  return projects.filter((p) => p.featured);
}

export function getProjectById(id: string): MergedProject | undefined {
  return projects.find((p) => p.id === id);
}

export function getProjectsByCategory(category: ProjectCategory | 'all'): MergedProject[] {
  if (category === 'all') return projects;
  return projects.filter((p) => p.category === category);
}

export const categories: ProjectCategory[] = [
  'ecotech',
  'healthtech',
  'edtech',
  'automation',
  'robotics',
  'teaching',
];

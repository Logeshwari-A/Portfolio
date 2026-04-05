export type SocialLink = {
  label: string;
  url: string;
};

export type HeroData = {
  name: string;
  role: string;
  location: string;
  socialLinks: SocialLink[];
  primaryContactUrl: string;
};

export type FeaturedWorkImageKey = "feature-1" | "feature-2" | "recipe-book";

export type FeaturedWorkItem = {
  title: string;
  description: string;
  roles: string[];
  stack: string;
  subtitle?: string;
  points: string[];
  link: string;
  imageKey: FeaturedWorkImageKey;
};

export type ExperienceItem = {
  role: string;
  location: string;
  startYear: string;
  endYear: string;
  bulletPoints: string[];
};

export type EducationItem = {
  date: string;
  title: string;
  subtitle: string;
};

export type ProjectLink = {
  name: string;
  url: string;
  comingSoon?: boolean;
};

export type ProjectOverviewData = {
  caseStudies: ProjectLink[];
  sideProjects: ProjectLink[];
};

export type PortfolioData = {
  hero: HeroData;
  aboutText: string;
  technicalSkills: string[];
  featuredWork: FeaturedWorkItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  softSkills: string[];
  languages: string[];
  projectOverview: ProjectOverviewData;
};

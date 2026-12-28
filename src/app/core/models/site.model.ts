export type Lang = 'ar' | 'en';

export type ProjectId = 'wms' | 'gasla' | 'vega' | 'plant';
export type VisualVariant = ProjectId | 'hero' | 'wms-items';

export interface ProjectItem {
  id: ProjectId;
  title: string;
  category: string;
  stack: string;
  summary: string;
  details: string;
  repoUrl: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface AdvantageItem {
  title: string;
  description: string;
}

export interface TechItem {
  name: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PrivacySection {
  heading: string;
  body: string;
}

export interface SiteCopy {
  brandAr: string;
  brandEn: string;
  nav: {
    services: string;
    work: string;
    process: string;
    faq: string;
    cta: string;
    langSwitch: string;
    menuLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  capabilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    wmsTitle: string;
    wmsDesc: string;
    mobileTitle: string;
    mobileDesc: string;
    fleetTitle: string;
    fleetDesc: string;
  };
  work: {
    eyebrow: string;
    title: string;
    subtitle: string;
    githubLink: string;
    repoCta: string;
    items: ProjectItem[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: ProcessStep[];
  };
  why: {
    eyebrow: string;
    title: string;
    advantages: AdvantageItem[];
    stack: TechItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  cta: {
    title: string;
    subtitle: string;
    whatsappBtn: string;
    emailLabel: string;
  };
  footer: {
    tagline: string;
    privacy: string;
    location: string;
    rights: string;
  };
  privacy: {
    badge: string;
    title: string;
    updated: string;
    draftNotice: string;
    backHome: string;
    sections: PrivacySection[];
  };
  notFound: {
    heading: string;
    body: string;
    backHome: string;
  };
}

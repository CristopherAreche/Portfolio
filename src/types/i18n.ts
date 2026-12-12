import { LanguageCode } from "@/types";

export interface UiTranslations {
  metadata: {
    siteTitle: string;
    siteDescription: string;
    projectsTitle: string;
    projectsDescription: string;
    jobTitle: string;
  };
  layout: {
    skipToContent: string;
  };
  navbar: {
    about: string;
    experience: string;
    project: string;
    contact: string;
    languageLabel: string;
    languageToggleLabel: string;
    english: string;
    spanish: string;
    menuLabel: string;
  };
  hero: {
    sectionLabel: string;
    statusBadge: string;
    greeting: string;
    role: string;
    specialty: string;
    descriptionFirst: string;
    descriptionSecond: string;
    resume: string;
    viewWork: string;
    contact: string;
    email: string;
    copied: string;
    copyEmailAria: string;
    emailCopiedAria: string;
    copySuccessToast: string;
    copyErrorToast: string;
    linkedinAria: string;
    githubAria: string;
    globeCaption: string;
    globeMetricExperience: string;
    globeMetricDomain: string;
    globeMetricComponents: string;
    globeAriaLabel: string;
  };
  capabilities: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    frontendTitle: string;
    frontendDesc: string;
    backendTitle: string;
    backendDesc: string;
    deliveryTitle: string;
    deliveryDesc: string;
  };
  experience: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    workHeading: string;
    educationHeading: string;
  };
  projects: {
    sectionLabel: string;
    eyebrow: string;
    heading: string;
    introduction: string;
    contribution: string;
    stack: string;
    independent: string;
    previewAria: (name: string) => string;
    sourceCode: string;
    sourceCodeAria: (name: string) => string;
    visitWebsite: string;
    visitWebsiteAria: (name: string) => string;
  };
  contactFooter: {
    sectionLabel: string;
    eyebrow: string;
    heading: string;
    subheading: string;
    emailCta: string;
    copyright: string;
  };
  errorBoundary: {
    title: string;
    description: string;
    retry: string;
  };
  themeSwitcher: {
    toLight: string;
    toDark: string;
  };
}

export type TranslationDictionary = Record<LanguageCode, UiTranslations>;

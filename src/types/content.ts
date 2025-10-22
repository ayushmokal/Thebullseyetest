export type FaqPage = "home" | "pricing" | "global";

export interface FaqItem {
  question: string;
  answer: string;
  page: FaqPage;
}

export interface LogoItem {
  name: string;
  url: string;
  href: string;
}

export type PortfolioUseCase =
  | "Marketing"
  | "GTM"
  | "Onboarding"
  | "Explainer"
  | "Fundraising"
  | string;

export interface PortfolioDescription {
  challenge: string;
  solution: string;
  results: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  industry: string;
  stage: string;
  projectType: string;
  useCase: PortfolioUseCase[];
  resultMetric: string;
  videoUrl: string;
  thumbnail: string;
  description: PortfolioDescription;
  featured?: boolean;
}

export interface PackageItem {
  name: string;
  tagline: string;
  useCase: string;
  fromPrice: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
}

import faqsData from "../../data/faqs.json";
import logosData from "../../data/logos.json";
import packagesData from "../../data/packages.json";
import portfolioData from "../../data/portfolio.json";

import { env } from "@/config/env";
import {
  type FaqItem,
  type FaqPage,
  type LogoItem,
  type PackageItem,
  type PortfolioItem,
  type PortfolioUseCase,
} from "@/types/content";

export function getLogos(): LogoItem[] {
  return logosData as LogoItem[];
}

export function getFaqs(page?: FaqPage): FaqItem[] {
  const faqs = faqsData as FaqItem[];
  if (!page) return faqs;
  return faqs.filter((faq) => faq.page === page || faq.page === "global");
}

export function getAllFaqs(): FaqItem[] {
  return faqsData as FaqItem[];
}

export function getPortfolioItems(): PortfolioItem[] {
  return (portfolioData as PortfolioItem[]).map((item) => ({
    ...item,
    videoUrl:
      item.videoUrl === "<SHOWREEL_URL>" ? env.showreelUrl : item.videoUrl,
  }));
}

export function getFeaturedPortfolio(limit = 3): PortfolioItem[] {
  const featured = getPortfolioItems().filter((item) => item.featured);
  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }
  const remainder = getPortfolioItems()
    .filter((item) => !item.featured)
    .slice(0, Math.max(0, limit - featured.length));
  return [...featured, ...remainder];
}

export function getPortfolioFilters() {
  const items = getPortfolioItems();
  const useCases = new Set<PortfolioUseCase>();
  const industries = new Set<string>();

  items.forEach((item) => {
    item.useCase.forEach((useCase) => useCases.add(useCase));
    industries.add(item.industry);
  });

  return {
    useCases: Array.from(useCases),
    industries: Array.from(industries),
  };
}

export function getPackages(): PackageItem[] {
  return (packagesData as PackageItem[]).map((pkg) => ({
    ...pkg,
    ctaHref:
      pkg.ctaHref === "<CALENDLY_URL>" ? env.calendlyUrl : pkg.ctaHref,
  }));
}

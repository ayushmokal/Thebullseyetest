import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import type { PackageItem, PortfolioItem } from "@/types/content";

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: env.siteUrl,
    logo: `${env.siteUrl}/favicon.ico`,
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.twitter,
      siteConfig.social.youtube,
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: siteConfig.contactEmail,
    },
  } as const;
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: env.siteUrl,
    name: siteConfig.name,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${env.siteUrl}/portfolio?query={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  } as const;
}

// TODO(phase-2): Extend schema coverage for additional resources and lead magnets.
export function getVideoSchema(item: PortfolioItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: item.title,
    description: item.description.solution,
    thumbnailUrl: [item.thumbnail],
    uploadDate: new Date().toISOString(),
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${env.siteUrl}/favicon.ico`,
      },
    },
    contentUrl: item.videoUrl,
    embedUrl: item.videoUrl,
  } as const;
}

export function getProductSchema(pkg: PackageItem) {
  const price = Number(pkg.fromPrice.replace(/[^\d.]/g, '')) || undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${siteConfig.name} • ${pkg.name}`,
    description: pkg.tagline,
    category: pkg.useCase,
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency: 'USD',
      url: pkg.ctaHref,
      availability: 'https://schema.org/InStock',
    },
    brand: {
      '@type': 'Brand',
      name: siteConfig.name,
    },
  } as const;
}

import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import { type DefaultSeoProps } from "next-seo";

export const defaultSeo: DefaultSeoProps = {
  titleTemplate: `%s • ${siteConfig.name}`,
  defaultTitle: `${siteConfig.name} | SaaS-first Creative Video Agency`,
  description: siteConfig.description,
  canonical: env.siteUrl,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: env.siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | SaaS-first Creative Video Agency`,
    description: siteConfig.description,
    images: [
      {
        url: `${env.siteUrl}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} hero preview`,
      },
    ],
  },
  twitter: {
    handle: "@thebullseyeco",
    site: "@thebullseyeco",
    cardType: "summary_large_image",
  },
  additionalLinkTags: [
    { rel: "canonical", href: env.siteUrl },
  ],
};

import type { Metadata } from "next";

import { HomeHero } from "@/components/sections/home/hero";
import { LogoStrip } from "@/components/sections/home/logo-strip";
import { ServicesOverview } from "@/components/sections/home/services";
import { FeaturedWork } from "@/components/sections/home/featured-work";
import { ProcessSnapshot } from "@/components/sections/home/process";
import { ResourceTeaser } from "@/components/sections/home/resource-teaser";
import { PrimaryCtaSection } from "@/components/sections/home/primary-cta";
import { HomeFaq } from "@/components/sections/home/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { getFeaturedPortfolio } from "@/lib/content";
import { getOrganizationSchema, getVideoSchema, getWebsiteSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "SaaS-first video systems for modern GTM teams",
  description:
    "TheBullseye crafts SaaS stories that convert—spanning product demos, marketing videos, onboarding systems, and investor narratives.",
};

const featuredForSchema = getFeaturedPortfolio(2);

export default function MarketingHomePage() {
  return (
    <>
      <HomeHero />
      <LogoStrip />
      <ServicesOverview />
      <FeaturedWork />
      <ProcessSnapshot />
      <ResourceTeaser />
      <PrimaryCtaSection />
      <HomeFaq />
      <JsonLd id="org-schema" data={getOrganizationSchema()} />
      <JsonLd id="website-schema" data={getWebsiteSchema()} />
      {featuredForSchema.map((item) => (
        <JsonLd
          key={item.id}
          id={`video-schema-${item.id}`}
          data={getVideoSchema(item)}
        />
      ))}
    </>
  );
}

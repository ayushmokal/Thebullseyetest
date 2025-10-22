import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/components/layout/container";
import { PortfolioExplorer } from "@/components/portfolio/portfolio-explorer";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import {
  getPortfolioFilters,
  getPortfolioItems,
  getFeaturedPortfolio,
} from "@/lib/content";
import { getOrganizationSchema, getVideoSchema } from "@/lib/schema";
import { siteConfig } from "@/config/site";

// TODO(phase-2): Introduce dedicated case-study routes with long-form SEO content.
export const metadata: Metadata = {
  title: "SaaS portfolio • Proven outcomes across GTM motions",
  description:
    "Explore TheBullseye portfolio with measurable SaaS outcomes across marketing, onboarding, fundraising, and lifecycle video systems.",
};

const allItems = getPortfolioItems();
const { useCases, industries } = getPortfolioFilters();
const featured = getFeaturedPortfolio(2);

export default function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white py-24">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.04),_transparent_60%)]"
          aria-hidden
        />
        <Container className="relative space-y-10">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/10 bg-brand/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-brand/80">
              Portfolio
            </span>
            <h1 className="text-4xl font-heading font-semibold leading-tight text-balance text-slate-900 sm:text-5xl">
              SaaS stories that convert.
            </h1>
            <p className="text-lg text-slate-600">
              Browse projects built for GTM, product, and revenue teams—from launch films and motion explainers to onboarding systems and investor narratives.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href={siteConfig.stickyCta.href}>
                  Book a consultation
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-border text-slate-900 hover:bg-slate-100"
              >
                <Link href={siteConfig.stickyCta.secondaryCta.href}>
                  View pricing packages
                </Link>
              </Button>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {featured.map((item) => (
              <div
                key={`feature-${item.id}`}
                className="rounded-3xl border border-border/60 bg-white p-6 shadow-md"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  {item.projectType}
                </span>
                <h2 className="mt-2 text-2xl font-heading font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  {item.description.solution}
                </p>
                <div className="mt-4 inline-flex items-center rounded-full bg-brand/5 px-4 py-2 text-sm font-medium text-brand">
                  {item.resultMetric}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Explore"
            title="Filter by use-case, industry, or outcome"
            description="Every project is engineered around a conversion goal—select the stories most relevant to your next growth moment."
          />
          <Suspense
            fallback={
              <div className="rounded-3xl border border-border/60 bg-white/60 p-6 text-sm text-muted-foreground">
                Loading portfolio stories…
              </div>
            }
          >
            <PortfolioExplorer
              items={allItems}
              useCases={useCases}
              industries={industries}
            />
          </Suspense>
        </Container>
      </section>

      <section className="bg-[#F7F9FC] py-20 text-slate-900">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-3xl font-heading font-semibold text-slate-900">
              Ready to engineer your next success story?
            </h2>
            <p className="text-sm text-slate-600">
              Let’s map the fastest route from video to booked revenue, adoption, or investor traction.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href={siteConfig.stickyCta.href}>{siteConfig.stickyCta.label}</Link>
          </Button>
        </Container>
      </section>

      <JsonLd id="portfolio-org" data={getOrganizationSchema()} />
      {allItems.map((item) => (
        <JsonLd
          key={`portfolio-schema-${item.id}`}
          id={`portfolio-schema-${item.id}`}
          data={getVideoSchema(item)}
        />
      ))}
    </>
  );
}

import Link from "next/link";
import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PackageCard } from "@/components/pricing/package-card";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { getFaqs, getPackages } from "@/lib/content";
import { getOrganizationSchema, getProductSchema } from "@/lib/schema";
import { siteConfig } from "@/config/site";

// TODO(phase-2): Layer in pricing calculator and subscription model packages.
const packages = getPackages();
const pricingFaqs = getFaqs("pricing");

export const metadata: Metadata = {
  title: "Pricing by growth moment • Transparent video packages",
  description:
    "Choose the package matched to your SaaS growth moment. Every engagement includes strategy, creative, production, and activation-driven delivery.",
};

const whatsIncluded = [
  "Scriptwriting & messaging architecture",
  "Storyboarding & design system alignment",
  "Animation or live action production",
  "Voiceover casting & direction",
  "Music licensing & sound design",
  "Two rounds of revisions",
];

// TODO(phase-2): Expand this comparison into a full SaaS vs. alternatives matrix.
const comparison = [
  {
    label: "Strategic kickoff",
    bullseye: "SaaS-specific discovery with GTM, product, and revenue",
    industry: "Generic intake focused on creative only",
  },
  {
    label: "Collaboration",
    bullseye: "Feedback hub with timestamped reviews and async updates",
    industry: "Email threads and offline spreadsheets",
  },
  {
    label: "Deliverables",
    bullseye: "Campaign toolkit + lifecycle cutdowns per package",
    industry: "Single hero video, add-ons billed separately",
  },
  {
    label: "Activation",
    bullseye: "Distribution playbook + first 30-day performance sync",
    industry: "Handoff files with no optimization support",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white py-24">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(229,9,20,0.08),_transparent_60%)]"
          aria-hidden
        />
        <Container className="relative space-y-10">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/10 bg-brand/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-brand/80">
              Pricing
            </span>
            <h1 className="text-4xl font-heading font-semibold leading-tight text-balance text-slate-900 sm:text-5xl">
              Pricing by growth moment.
            </h1>
            <p className="text-lg text-slate-600">
              Transparent packages built for GTM, product, and revenue teams who need video that ships fast, aligns stakeholders, and moves metrics.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href={siteConfig.stickyCta.href}>{siteConfig.stickyCta.label}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-border text-slate-900 hover:bg-slate-100"
            >
              <Link href="/portfolio">See proof of outcomes</Link>
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container className="space-y-12">
          <SectionHeading
            eyebrow="Packages"
            title="Choose the sprint that matches your growth moment"
            description="All packages include strategy, production, and activation-ready delivery. Scale up or bundle sprints as you expand."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard
                key={pkg.name}
                pkg={pkg}
                highlight={pkg.name === "Product Launch"}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#F7F9FC] py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr,1fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="What's included"
              title="Everything you need from idea to impact"
              description="Your team gets a full-stack crew across strategy, creative, production, and activation. No surprise fees or hidden add-ons."
            />
            <ul className="grid gap-3 text-sm text-slate-600">
              {whatsIncluded.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-white px-4 py-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-brand">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4 rounded-3xl border border-border/70 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-heading font-semibold text-foreground">
              Bullseye vs. industry averages
            </h3>
            <p className="text-sm text-muted-foreground">
              We bring SaaS-native strategy, internal enablement, and optimization support that traditional production houses leave behind.
            </p>
            <div className="space-y-4">
              {comparison.map((row) => (
                <div key={row.label} className="rounded-2xl border border-border/60 bg-white/80 p-4">
                  <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    {row.label}
                  </span>
                  <div className="mt-2 grid gap-2 text-sm text-slate-600">
                    <div>
                      <span className="font-semibold text-brand">Bullseye</span>
                      <p className="text-sm text-slate-600">
                        {row.bullseye}
                      </p>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-500">
                        Typical studio
                      </span>
                      <p className="text-sm text-slate-500">
                        {row.industry}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="FAQs"
            title="Everything you need to know before kicking off"
            description="From timelines and deliverables to scaling across teams, here’s what revenue and product leaders ask most."
          />
          <div className="space-y-4">
            {pricingFaqs.map((faq, index) => (
              <details
                key={`${faq.question}-${index}`}
                className="group rounded-2xl border border-border/70 bg-white p-6 transition hover:border-brand/50 open:border-brand/60 open:bg-brand/5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                  <h3 className="text-base font-semibold text-foreground">
                    {faq.question}
                  </h3>
                  <span className="text-xl text-brand transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <div className="sticky bottom-0 z-40 border-t border-border bg-white/95 py-4 backdrop-blur">
        <Container className="flex flex-col gap-3 text-sm text-slate-900 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-medium">Let’s create your next growth video.</span>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="sm">
              <Link href={siteConfig.stickyCta.href}>{siteConfig.stickyCta.label}</Link>
            </Button>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="border-border text-slate-900 hover:bg-slate-100"
            >
              <Link href="/portfolio">See recent wins</Link>
            </Button>
          </div>
        </Container>
      </div>

      <JsonLd id="pricing-org" data={getOrganizationSchema()} />
      {packages.map((pkg) => (
        <JsonLd
          key={`package-schema-${pkg.name}`}
          id={`package-schema-${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}
          data={getProductSchema(pkg)}
        />
      ))}
    </>
  );
}

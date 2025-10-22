import Link from "next/link";

import { heroConfig, heroVariants } from "@/config/homepage";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

const heroStats = [
  { value: "43%", label: "Avg. lift in qualified demos" },
  { value: "2.3x", label: "Improvement in paid efficiency" },
  { value: "12 days", label: "Faster sales cycle" }
];

export function HomeHero() {
  const variant = heroVariants[heroConfig.activeVariant];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F7F9FC] to-white" id="hero">
      <Container className="grid items-center gap-12 py-24 lg:grid-cols-[1.1fr,1fr] lg:py-28">
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="inline-flex max-w-max items-center gap-2 rounded-full border border-brand/10 bg-brand/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-brand/80">
              SaaS-first. Conversion-led. Video systems.
            </span>
            <h1 className="text-4xl font-heading font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl">
              {variant.headline}
            </h1>
            <p className="text-lg text-muted-foreground text-balance">
              {variant.subheadline}
            </p>
            <p className="text-sm text-slate-500">{variant.supportingBullet}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg">
                <Link href={siteConfig.stickyCta.href}>
                  {siteConfig.stickyCta.label}
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={siteConfig.stickyCta.secondaryCta.href}>
                  {siteConfig.stickyCta.secondaryCta.label}
                </Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 rounded-2xl border border-border bg-white px-6 py-5 shadow-sm">
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 text-left">
                <span className="text-2xl font-heading font-semibold text-foreground">
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-wide text-slate-500">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="relative overflow-hidden rounded-[28px] border border-border bg-white text-slate-900 shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(28,169,201,0.16),_transparent_65%)]" aria-hidden />
            <div className="relative flex flex-col gap-6 p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-brand">
                  Growth Playbook
                </span>
                <span className="text-xs text-slate-500">Vid length: 92s</span>
              </div>
              <div className="space-y-3">
                <p className="text-lg font-semibold text-slate-900">
                  Revenue teams finally get cinematic storytelling engineered for ARR.
                </p>
                <p className="text-sm text-slate-600">
                  We partner from strategy to delivery so every frame ties back to pipeline, product adoption, and trust.
                </p>
              </div>
              <div className="grid gap-3 rounded-2xl bg-[#F7F9FC] p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">SaaS categories served</span>
                  <span className="font-heading text-base text-slate-900">Fintech · AI · HR</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Video sprints delivered</span>
                  <span className="font-heading text-base text-slate-900">180+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Impact focus</span>
                  <span className="font-heading text-base text-slate-900">Pipeline • Retention • Expansion</span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-6 bottom-20 hidden rounded-2xl border border-border bg-white px-4 py-3 text-sm text-slate-900 shadow-lg md:flex">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Snapshot
              </span>
              <span>Lifecycle-ready asset toolkit delivered in 21 days.</span>
            </div>
          </div>
        </div>
      </Container>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/60 to-transparent" aria-hidden />
    </section>
  );
}

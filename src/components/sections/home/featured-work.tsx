import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { getFeaturedPortfolio } from "@/lib/content";

const featured = getFeaturedPortfolio(3);

export function FeaturedWork() {
  return (
    <section id="case-studies" className="bg-white py-24 dark:bg-slate-950">
      <Container className="space-y-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Proof"
            title="SaaS stories engineered to convert"
            description="A snapshot of recent launches spanning marketing, onboarding, fundraising, and lifecycle plays."
          />
          <Button asChild variant="outline" className="self-start lg:self-end">
            <Link href="/portfolio">See more success stories</Link>
          </Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {featured.map((item) => (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-3xl border border-border/70 bg-white text-slate-900 shadow-lg transition hover:-translate-y-1 hover:border-brand/60"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={item.thumbnail}
                  alt={`${item.client} project thumbnail`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-1 p-6">
                  <span className="text-xs uppercase tracking-[0.28em] text-white/70">
                    {item.projectType}
                  </span>
                  <h3 className="text-xl font-heading font-semibold">{item.title}</h3>
                  <p className="text-sm text-white/70">{item.resultMetric}</p>
                </div>
              </div>
              <div className="space-y-4 bg-white p-6">
                <div className="grid gap-1 text-xs uppercase tracking-[0.28em] text-slate-500">
                  <span>{item.client}</span>
                  <span className="text-slate-400">
                    {item.industry} • {item.useCase.join(" • ")}
                  </span>
                </div>
                <p className="text-sm text-slate-600">
                  {item.description.challenge}
                </p>
                <Link
                  href={`/portfolio?project=${item.id}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-brand transition hover:text-brand/80"
                >
                  Explore the breakdown →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PackageItem } from "@/types/content";

interface PackageCardProps {
  pkg: PackageItem;
  highlight?: boolean;
}

export function PackageCard({ pkg, highlight = false }: PackageCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col gap-6 rounded-3xl border border-border/70 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-brand/60 hover:shadow-xl",
        highlight && "border-brand/50 bg-brand/5",
      )}
      data-testid="package-card"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-heading font-semibold text-foreground">
            {pkg.name}
          </h3>
          {highlight ? <Badge variant="primary">Most popular</Badge> : null}
        </div>
        <p className="text-sm text-muted-foreground">{pkg.tagline}</p>
        <div className="text-3xl font-heading font-semibold text-foreground">
          {pkg.fromPrice}
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            starting
          </span>
        </div>
      </div>
      <ul className="space-y-3 text-sm text-slate-600">
        {pkg.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3">
            <span className="mt-1 inline-block h-2 w-2 rounded-full bg-brand" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-4">
        <Button asChild className="w-full">
          <Link href={pkg.ctaHref}>{pkg.ctaLabel}</Link>
        </Button>
      </div>
    </article>
  );
}

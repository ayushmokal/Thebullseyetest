import Link from "next/link";

import { env } from "@/config/env";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { Button } from "@/components/ui/button";

const siteFallbackUrl = "/portfolio";

export function ResourceTeaser() {
  const hasShowreel = Boolean(
    env.showreelUrl && env.showreelUrl !== "<SHOWREEL_URL>",
  );
  const linkTarget = hasShowreel ? env.showreelUrl : siteFallbackUrl;

  return (
    <section id="resources" className="bg-white py-24">
      <Container className="space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Resources"
            title="See the SaaS showreel in motion"
            description="A curated reel of product demos, launch films, and customer stories that transformed growth metrics."
          />
          <Button asChild variant="secondary">
            <Link href={linkTarget} target="_blank">
              Watch the full showreel
            </Link>
          </Button>
        </div>
        <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-xl">
          {hasShowreel ? (
            <div className="aspect-video w-full">
              <iframe
                src={env.showreelUrl}
                title="TheBullseye Showreel"
                loading="lazy"
                allow="autoplay; fullscreen; picture-in-picture"
                className="h-full w-full"
              />
            </div>
          ) : (
            <div className="flex h-full min-h-[320px] w-full flex-col justify-between gap-6 bg-gradient-to-br from-white via-[#F7F9FC] to-white p-10 text-slate-900">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Showreel Placeholder
                </span>
                <p className="text-2xl font-heading font-semibold text-slate-900">
                  Drop in your hosted showreel link to auto-embed the latest work in seconds.
                </p>
                <p className="text-sm text-slate-600">
                  Update `NEXT_PUBLIC_SHOWREEL_URL` to instantly replace this card with a live player.
                </p>
              </div>
              <Button
                asChild
                variant="outline"
                className="self-start border-border text-slate-900 hover:bg-slate-100"
              >
                <Link href={linkTarget} target="_blank">
                  See portfolio samples
                </Link>
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

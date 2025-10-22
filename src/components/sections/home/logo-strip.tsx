import Image from "next/image";

import { Container } from "@/components/layout/container";
import { getLogos } from "@/lib/content";

const logos = getLogos();

export function LogoStrip() {
  return (
    <section aria-label="Client logos" className="border-y border-border/70 bg-white/60 py-10 backdrop-blur dark:bg-slate-950/40">
      <Container className="flex flex-col items-center gap-6">
        <span className="text-xs uppercase tracking-[0.28em] text-slate-500">
          Trusted by revenue, product, and brand teams
        </span>
        <div className="grid w-full grid-cols-2 items-center gap-6 sm:grid-cols-3 md:grid-cols-6">
          {logos.map((logo) => (
            <a
              key={logo.name}
              href={logo.href}
              target="_blank"
              rel="noreferrer"
              className="group flex h-16 items-center justify-center rounded-xl border border-transparent bg-white/50 px-6 py-4 transition hover:border-brand/30 hover:bg-white dark:bg-slate-900/40"
            >
              <Image
                src={logo.url}
                alt={`${logo.name} logo`}
                width={120}
                height={48}
                className="h-10 w-auto grayscale transition group-hover:grayscale-0"
              />
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

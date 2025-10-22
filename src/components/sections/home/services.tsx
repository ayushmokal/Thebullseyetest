import { Play, Rocket, Sparkles, Workflow } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { cn } from "@/lib/utils";

const services = [
  {
    name: "Marketing Videos",
    icon: Sparkles,
    description:
      "Full-funnel creative engineered for campaigns, paid social, and lifecycle nurture.",
    outcomes: ["Paid + organic formats", "Messaging optimization", "Outcome reporting"],
  },
  {
    name: "Product Demos",
    icon: Play,
    description:
      "Narratives that compress complex product value into high-converting walkthroughs.",
    outcomes: ["Script + storyboards", "UI capture direction", "Lifecycle cutdowns"],
  },
  {
    name: "Onboarding Systems",
    icon: Workflow,
    description:
      "Scenario-based onboarding journeys so customers activate fast and stay engaged.",
    outcomes: ["Modular episodic series", "Guided product overlays", "Help center integration"],
  },
  {
    name: "Animated Explainers",
    icon: Rocket,
    description:
      "Motion-first explainers that align GTM, product, and sales with a single source of truth.",
    outcomes: ["Visual language toolkit", "Voiceover + music", "Localization ready files"],
  },
];

export function ServicesOverview() {
  return (
    <section id="services" className="bg-white py-24 dark:bg-slate-950">
      <Container className="space-y-14">
        <SectionHeading
          eyebrow="Capabilities"
          title="Four service tracks tuned for SaaS growth"
          description="Pick the play that matches your growth moment. Every engagement layers in strategy, creative, production, and analytics-ready delivery."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.name}
              className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl border border-border/70 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand/60 hover:shadow-xl dark:bg-slate-900"
            >
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white via-white to-brand/5 opacity-0 transition group-hover:opacity-100 dark:from-slate-900 dark:via-slate-900" />
              <service.icon className="h-10 w-10 text-brand" aria-hidden />
              <div className="space-y-3">
                <h3 className="text-xl font-heading font-semibold text-foreground">
                  {service.name}
                </h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
              <ul className="mt-auto space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full bg-brand/70 transition group-hover:bg-brand",
                      )}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

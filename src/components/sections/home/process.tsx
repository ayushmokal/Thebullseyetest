import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/shared/section-heading";

const steps = [
  {
    title: "Discovery",
    copy: "Alignment workshop with marketing, product, and sales to anchor on goals, ICP, and narrative.",
  },
  {
    title: "Storyboarding",
    copy: "Script, creative treatments, and motion/production plan built for speed and stakeholder alignment.",
  },
  {
    title: "Production",
    copy: "Live action, animation, voice, and post handled end-to-end with transparent reviews.",
  },
  {
    title: "Delivery",
    copy: "Channel-ready formats, campaign toolkits, and versioning handed off in your preferred stack.",
  },
  {
    title: "Results",
    copy: "Performance check-ins, optimization sprints, and enablement resources to extend impact.",
  },
];

export function ProcessSnapshot() {
  return (
    <section
      id="process"
      className="bg-gradient-to-b from-white via-white to-white/60 py-24 dark:from-slate-950 dark:via-slate-950"
    >
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Process"
          title="A sprint-to-impact workflow for fast-moving SaaS teams"
          description="We adapt to how your team works while keeping every milestone focused on measurable outcomes."
        />
        <ol className="grid gap-6 md:grid-cols-5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="group relative flex h-full flex-col gap-4 rounded-3xl border border-border/70 bg-white p-6 text-sm shadow-sm transition hover:-translate-y-1 hover:border-brand/60 hover:shadow-xl dark:bg-slate-900/80"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-heading font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground">{step.copy}</p>
              {index < steps.length - 1 ? (
                <div
                  className="absolute right-0 top-1/2 hidden h-px w-6 translate-x-1/2 bg-border md:block"
                  aria-hidden
                />
              ) : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

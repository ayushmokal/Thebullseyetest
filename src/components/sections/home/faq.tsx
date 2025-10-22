import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { getFaqs } from "@/lib/content";

const faqs = getFaqs("home");

export function HomeFaq() {
  return (
    <section id="faq" className="bg-white py-24 dark:bg-slate-950">
      <Container className="grid gap-10 lg:grid-cols-[1fr,1.2fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Answers for marketing, product, and revenue leaders"
          description="We’ve captured the questions growth teams ask most often before kicking off a new video sprint."
        />
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={`${faq.question}-${index}`}
              className="group rounded-2xl border border-border/70 bg-white p-6 transition hover:border-brand/50 open:border-brand/60 open:bg-brand/5 dark:bg-slate-900"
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
  );
}

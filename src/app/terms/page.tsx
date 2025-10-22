import { type Metadata } from "next";

import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Understand how to work with TheBullseye.",
};

export default function TermsPage() {
  return (
    <Container className="space-y-6 py-24">
      <h1 className="text-3xl font-heading font-semibold">Terms &amp; Conditions</h1>
      <p className="text-base text-muted-foreground">
        This placeholder outlines engagement expectations. Customize with your
        legal counsel before going live.
      </p>
      <p className="text-sm text-muted-foreground">
        TODO: Phase 2 – finalize commercial terms, payment schedules, and IP
        clauses.
      </p>
    </Container>
  );
}

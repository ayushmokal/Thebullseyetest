import { type Metadata } from "next";

import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How TheBullseye protects and uses your data.",
};

export default function PrivacyPage() {
  return (
    <Container className="space-y-6 py-24">
      <h1 className="text-3xl font-heading font-semibold">Privacy Policy</h1>
      <p className="text-base text-muted-foreground">
        This is a placeholder privacy policy. Customize before launch to outline
        how you collect, store, and process customer information.
      </p>
      <p className="text-sm text-muted-foreground">
        TODO: Phase 2 – replace with finalized legal copy and add structured
        schema markup when privacy documentation is complete.
      </p>
    </Container>
  );
}

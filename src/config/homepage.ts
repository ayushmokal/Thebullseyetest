export type HeroVariantKey = "pipeline" | "product" | "scale";

export const heroVariants: Record<HeroVariantKey, {
  headline: string;
  subheadline: string;
  supportingBullet: string;
}> = {
  pipeline: {
    headline: "Video that accelerates qualified pipeline",
    subheadline:
      "Pair SaaS-first strategy with cinematic storytelling to capture intent and convert on every GTM motion.",
    supportingBullet: "From launch to lifecycle, every frame is engineered to move metrics.",
  },
  product: {
    headline: "Show product value in 90 seconds flat",
    subheadline:
      "We distill complex platforms into crisp narratives that help prospects understand, believe, and book a demo.",
    supportingBullet: "Trusted by revenue and product teams at hyper-growth SaaS leaders.",
  },
  scale: {
    headline: "Own your category with conversion-grade storytelling",
    subheadline:
      "TheBullseye blends growth strategy, creative, and production to deliver video systems that scale across the funnel.",
    supportingBullet: "Strategic creative, measurable performance, SaaS-native speed.",
  },
};

export const heroConfig = {
  activeVariant: "pipeline" as HeroVariantKey,
};

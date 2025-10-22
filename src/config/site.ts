import { env } from "@/config/env";

export const siteConfig = {
  name: "TheBullseye",
  tagline: "Creative video for SaaS growth teams",
  description:
    "TheBullseye is the SaaS-first video agency helping marketing, product, and revenue teams ship conversion-ready stories fast.",
  url: env.siteUrl,
  ogImage: "/og-image.png",
  social: {
    linkedin: "https://www.linkedin.com/company/thebullseye",
    youtube: "https://www.youtube.com/@thebullseye",
    twitter: "https://x.com/thebullseyeco",
  },
  contactEmail: env.orgEmail,
  calendly: env.calendlyUrl,
  navigation: [
    { href: "/portfolio", label: "Portfolio" },
    { href: "/pricing", label: "Pricing" },
    { href: "#services", label: "Services" },
    { href: "#process", label: "Process" },
    { href: "#resources", label: "Resources" },
    { href: "#faq", label: "FAQ" }
  ],
  footerLinks: [
    { href: "/portfolio", label: "Portfolio" },
    { href: "#services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "#case-studies", label: "Case Studies" },
    { href: "#blog", label: "Blog" },
    { href: `mailto:${env.orgEmail}`, label: "Contact" }
  ],
  stickyCta: {
    headline: "Ready to create your next growth video?",
    label: "Book a Consultation",
    href: env.calendlyUrl,
    secondaryCta: {
      label: "See the Results in Action",
      href: "/portfolio",
    },
  },
};

export type SiteConfig = typeof siteConfig;

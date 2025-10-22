import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";

import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import { AnalyticsProvider } from "@/providers/analytics-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { fontHeading, fontSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";

const DefaultSeoConfig = dynamic(
  () =>
    import("@/components/seo/default-seo").then(
      (mod) => mod.DefaultSeoConfig,
    ),
  { ssr: false },
);

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: `${siteConfig.name} | SaaS-first Creative Video Agency`,
    template: `%s • ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "SaaS video agency",
    "product demo video",
    "B2B marketing video",
    "customer story",
    "Bullseye",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: env.siteUrl,
  },
  openGraph: {
    type: "website",
    url: env.siteUrl,
    title: `${siteConfig.name} | SaaS-first Creative Video Agency`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: `${env.siteUrl}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} hero preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thebullseyeco",
    creator: "@thebullseyeco",
    title: `${siteConfig.name} | SaaS-first Creative Video Agency`,
    description: siteConfig.description,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0f" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background text-foreground",
          fontSans.variable,
          fontHeading.variable,
        )}
      >
        <AnalyticsProvider gaMeasurementId={env.gaMeasurementId}>
          <ThemeProvider>
            <DefaultSeoConfig />
            {children}
          </ThemeProvider>
        </AnalyticsProvider>
      </body>
    </html>
  );
}

import Link from "next/link";

import { Linkedin, Twitter, Youtube } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Logo } from "@/components/logo";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const socials = [
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin },
  { label: "YouTube", href: siteConfig.social.youtube, icon: Youtube },
  { label: "Twitter", href: siteConfig.social.twitter, icon: Twitter },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-12">
      <Container className="flex flex-col gap-10 text-sm text-muted-foreground">
        <div className="grid gap-10 md:grid-cols-[1.2fr,1fr]">
          <div className="flex flex-col gap-6">
            <Logo showWordmark />
            <p className="max-w-md text-sm text-muted-foreground">
              Conversion-grade storytelling for SaaS teams who need results
              across every growth moment.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <Button
                  key={href}
                  asChild
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-full border border-border text-slate-500 transition hover:border-brand hover:bg-brand/10 hover:text-brand"
                >
                  <Link
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Follow TheBullseye on ${label}`}
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <FooterColumn
              title="Explore"
              links={[
                { label: "Portfolio", href: "/portfolio" },
                { label: "Pricing", href: "/pricing" },
                { label: "Services", href: "#services" },
              ]}
            />
            <FooterColumn
              title="Company"
              links={[
                { label: "Case Studies", href: "#case-studies" },
                { label: "Blog", href: "#blog" },
                { label: "Contact", href: `mailto:${siteConfig.contactEmail}` },
              ]}
            />
            <FooterColumn
              title="Book"
              links={[
                { label: "Book a Consultation", href: siteConfig.calendly },
                { label: "See the Results", href: "/portfolio" },
              ]}
            />
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-dashed border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span>© {year} {siteConfig.name}. All rights reserved.</span>
          </div>
          <div className="flex gap-4">
            <Link className="hover:text-foreground" href="/privacy">
              Privacy
            </Link>
            <Link className="hover:text-foreground" href="/terms">
              Terms
            </Link>
            <Link
              className="hover:text-foreground"
              href={`mailto:${siteConfig.contactEmail}`}
            >
              {siteConfig.contactEmail}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  links: Array<{ label: string; href: string }>;
}

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-semibold text-foreground">{title}</span>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                "text-sm text-muted-foreground transition hover:text-brand",
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

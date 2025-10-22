"use client";

import Link from "next/link";
import { useState } from "react";

import { primaryCtaConfig } from "@/config/cta";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  company: string;
  website: string;
  honeypot: string;
}

const initialForm: FormState = {
  name: "",
  company: "",
  website: "",
  honeypot: "",
};

export function PrimaryCtaSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (key: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (primaryCtaConfig.mode !== "gated") return;

    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim()) nextErrors.name = "Required";
    if (!form.company.trim()) nextErrors.company = "Required";
    if (!form.website.trim()) nextErrors.website = "Required";
    if (form.honeypot.trim()) return;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
  };

  return (
    <section className="bg-[#F7F9FC] py-24" id="cta">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr,1fr]">
        <SectionHeading
          eyebrow="Partner"
          title="Ready to create your next high-converting video?"
          description="Tell us about your launch, lifecycle moment, or growth target. We’ll map the fastest path to a video system that drives results."
        />
        <div className="rounded-3xl border border-border bg-white p-8 shadow-xl">
          {primaryCtaConfig.mode === "direct" ? (
            <DirectCta />
          ) : submitted ? (
            <SuccessState />
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="space-y-1">
                <Label htmlFor="cta-name">
                  Name
                </Label>
                <Input
                  id="cta-name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange("name")}
                  className={cn(
                    "border-border bg-white text-slate-900 placeholder:text-slate-400",
                    errors.name && "border-red-400",
                  )}
                  placeholder="Taylor Martinez"
                  required
                />
                {errors.name ? (
                  <p className="text-xs text-red-300">{errors.name}</p>
                ) : null}
              </div>
              <div className="space-y-1">
                <Label htmlFor="cta-company">
                  Company
                </Label>
                <Input
                  id="cta-company"
                  name="company"
                  autoComplete="organization"
                  value={form.company}
                  onChange={handleChange("company")}
                  className={cn(
                    "border-border bg-white text-slate-900 placeholder:text-slate-400",
                    errors.company && "border-red-400",
                  )}
                  placeholder="NimbusHR"
                  required
                />
                {errors.company ? (
                  <p className="text-xs text-red-300">{errors.company}</p>
                ) : null}
              </div>
              <div className="space-y-1">
                <Label htmlFor="cta-website">
                  Website
                </Label>
                <Input
                  id="cta-website"
                  name="website"
                  autoComplete="url"
                  value={form.website}
                  onChange={handleChange("website")}
                  className={cn(
                    "border-border bg-white text-slate-900 placeholder:text-slate-400",
                    errors.website && "border-red-400",
                  )}
                  placeholder="https://yourdomain.com"
                  required
                />
                {errors.website ? (
                  <p className="text-xs text-red-300">{errors.website}</p>
                ) : null}
              </div>
              <input
                type="text"
                name="company-size"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                value={form.honeypot}
                onChange={handleChange("honeypot")}
                className="hidden"
              />
              <Button type="submit" className="w-full">
                Reveal booking link
              </Button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}

function DirectCta() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        We’ll route you to Calendly to choose a slot with our strategy team.
      </p>
      <Button asChild className="w-full">
        <Link href={siteConfig.stickyCta.href}>
          {siteConfig.stickyCta.label}
        </Link>
      </Button>
      <Button asChild variant="outline" className="w-full border-border text-slate-900 hover:bg-slate-100">
        <Link href={siteConfig.stickyCta.secondaryCta.href}>
          {siteConfig.stickyCta.secondaryCta.label}
        </Link>
      </Button>
    </div>
  );
}

function SuccessState() {
  return (
    <div className="space-y-4 text-slate-900">
      <div className="space-y-2">
        <h3 className="text-xl font-heading font-semibold">Let’s make it happen.</h3>
        <p className="text-sm text-slate-600">
          Thanks for sharing. Grab a time below and we’ll tailor the session to your growth goals.
        </p>
      </div>
      <Button asChild className="w-full">
        <Link href={siteConfig.stickyCta.href}>
          {siteConfig.stickyCta.label}
        </Link>
      </Button>
      <p className="text-xs text-slate-500">
        Prefer email? Reach us at {" "}
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="underline transition hover:text-brand"
        >
          {siteConfig.contactEmail}
        </a>
      </p>
    </div>
  );
}

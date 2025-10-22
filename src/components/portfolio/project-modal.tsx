"use client";

import Link from "next/link";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { PortfolioItem } from "@/types/content";
import { siteConfig } from "@/config/site";

interface ProjectModalProps {
  project: PortfolioItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectModal({ project, open, onOpenChange }: ProjectModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-hidden border-none bg-white p-0 text-slate-900 dark:bg-slate-950">
        {project ? (
          <div className="grid gap-0 md:grid-cols-[1.2fr,1fr]">
            <div className="relative bg-slate-900">
              <div className="relative aspect-video w-full">
                <iframe
                  src={project.videoUrl}
                  title={project.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  className="h-full w-full"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="flex flex-col gap-6 p-8">
              <DialogHeader className="space-y-3 p-0">
                <DialogTitle className="text-2xl font-heading font-semibold">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="space-y-1 text-sm text-muted-foreground">
                  <span className="block font-medium text-slate-700 dark:text-slate-200">
                    {project.client} • {project.industry}
                  </span>
                  <span>{project.resultMetric}</span>
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-wrap gap-2">
                {project.useCase.map((useCase) => (
                  <Badge key={useCase} variant="ghost">
                    {useCase}
                  </Badge>
                ))}
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                <ProjectDetail
                  label="Challenge"
                  value={project.description.challenge}
                />
                <ProjectDetail
                  label="Solution"
                  value={project.description.solution}
                />
                <ProjectDetail
                  label="Results"
                  value={project.description.results}
                />
              </div>
              <div className="mt-auto flex flex-col gap-3">
                <Button asChild>
                  <Link href={siteConfig.stickyCta.href}>
                    Let&apos;s connect – to create similar impact
                  </Link>
                </Button>
                <p className="text-xs text-muted-foreground">
                  Share this project: {" "}
                  <Link
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="underline"
                  >
                    {siteConfig.contactEmail}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function ProjectDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
        {label}
      </span>
      <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{value}</p>
    </div>
  );
}

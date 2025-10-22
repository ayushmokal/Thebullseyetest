"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { PortfolioItem } from "@/types/content";
import { ProjectModal } from "@/components/portfolio/project-modal";

interface PortfolioExplorerProps {
  items: PortfolioItem[];
  useCases: string[];
  industries: string[];
}

const ALL = "All";

export function PortfolioExplorer({ items, useCases, industries }: PortfolioExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryParam = searchParams.get("query") ?? "";
  const useCaseParam = searchParams.get("useCase") ?? ALL;
  const industryParam = searchParams.get("industry") ?? ALL;

  const [search, setSearch] = useState(queryParam);
  const [selectedUseCase, setSelectedUseCase] = useState(useCaseParam);
  const [selectedIndustry, setSelectedIndustry] = useState(industryParam);
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setSearch(queryParam);
  }, [queryParam]);

  useEffect(() => {
    setSelectedUseCase(useCaseParam);
  }, [useCaseParam]);

  useEffect(() => {
    setSelectedIndustry(industryParam);
  }, [industryParam]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesUseCase =
        selectedUseCase === ALL || item.useCase.includes(selectedUseCase);
      const matchesIndustry =
        selectedIndustry === ALL || item.industry === selectedIndustry;
      const normalized = `${item.title} ${item.client} ${item.description.challenge} ${item.description.solution}`.toLowerCase();
      const matchesSearch = normalized.includes(search.toLowerCase());
      return matchesUseCase && matchesIndustry && matchesSearch;
    });
  }, [items, search, selectedIndustry, selectedUseCase]);

  const updateQueryString = useCallback(
    (next: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(next).forEach(([key, value]) => {
        if (!value || value === ALL || value.trim() === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  const handleSearch = (value: string) => {
    setSearch(value);
    updateQueryString({ query: value });
  };

  const handleUseCase = (value: string) => {
    setSelectedUseCase(value);
    updateQueryString({ useCase: value });
  };

  const handleIndustry = (value: string) => {
    setSelectedIndustry(value);
    updateQueryString({ industry: value });
  };

  const handleProjectOpen = (project: PortfolioItem) => {
    setActiveProject(project);
    setIsModalOpen(true);
    updateQueryString({ project: project.id });
  };

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setActiveProject(null);
    updateQueryString({ project: undefined });
  }, [updateQueryString]);

  useEffect(() => {
    const projectId = searchParams.get("project");
    if (!projectId) {
      setIsModalOpen(false);
      setActiveProject(null);
      return;
    }
    const project = items.find((item) => item.id === projectId) ?? null;
    if (project) {
      setActiveProject(project);
      setIsModalOpen(true);
    }
  }, [items, searchParams]);

  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-border/70 bg-white p-6 shadow-sm dark:bg-slate-900">
        <div className="grid gap-4 lg:grid-cols-[1.2fr,1fr]">
          <Input
            value={search}
            onChange={(event) => handleSearch(event.target.value)}
            placeholder="Search by client, title, or outcome"
            aria-label="Search projects"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <FilterPills
              label="Use-case"
              options={[ALL, ...useCases]}
              value={selectedUseCase}
              onChange={handleUseCase}
            />
            <FilterPills
              label="Industry"
              options={[ALL, ...industries]}
              value={selectedIndustry}
              onChange={handleIndustry}
            />
          </div>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            className="group relative overflow-hidden rounded-3xl border border-border/80 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-brand/60 hover:shadow-xl dark:bg-slate-900"
            onClick={() => handleProjectOpen(item)}
            aria-label={`Open project ${item.title}`}
          >
            <div className="relative h-52 w-full overflow-hidden">
              <Image
                src={item.thumbnail}
                alt={`${item.client} thumbnail`}
                fill
                sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 space-y-1 p-5 text-white">
                <span className="text-xs uppercase tracking-[0.24em] text-white/70">
                  {item.projectType}
                </span>
                <h3 className="text-lg font-heading font-semibold">{item.title}</h3>
                <p className="text-xs text-white/70">{item.resultMetric}</p>
              </div>
            </div>
            <div className="space-y-3 p-5 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-slate-500">
                <span>{item.client}</span>
                <span className="text-slate-400">{item.industry}</span>
              </div>
              <p className="line-clamp-2 text-sm text-muted-foreground">
                {item.description.challenge}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.useCase.slice(0, 2).map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
      <ProjectModal
        project={activeProject}
        open={isModalOpen}
        onOpenChange={(open) => (open ? setIsModalOpen(true) : closeModal())}
      />
    </div>
  );
}

interface FilterPillsProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

function FilterPills({ label, options, value, onChange }: FilterPillsProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Button
            key={option}
            type="button"
            variant={option === value ? "secondary" : "outline"}
            className={cn(
              "border-border/80 text-xs",
              option === value
                ? "border-brand/60 bg-brand text-white hover:bg-brand/90"
                : "bg-white text-slate-600 hover:border-brand/40",
            )}
            onClick={() => onChange(option)}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  className?: string;
  showWordmark?: boolean;
}

export function Logo({
  href = "/",
  className,
  showWordmark = true,
}: LogoProps) {
  const content = (
    <span className={cn("flex items-center gap-3", className)}>
      <span className="relative grid h-10 w-10 place-items-center rounded-full bg-brand">
        <span className="block h-4 w-4 rounded-full bg-background" />
      </span>
      {showWordmark ? (
        <span className="text-lg font-heading font-semibold tracking-tight text-slate-900 dark:text-white">
          TheBullseye
        </span>
      ) : null}
    </span>
  );

  return (
    <Link href={href} aria-label="TheBullseye home" className="inline-flex">
      {content}
    </Link>
  );
}

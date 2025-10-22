"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

function isCurrentPath(pathname: string, href: string) {
  if (href.startsWith("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
      {siteConfig.navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "transition-colors hover:text-slate-950 dark:hover:text-white",
            isCurrentPath(pathname, item.href)
              ? "text-slate-950 dark:text-white"
              : "text-slate-600 dark:text-slate-300",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle navigation"
          className="md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col gap-8 bg-background" side="right">
        <div className="mt-12 flex flex-col gap-4 text-lg font-medium">
          {siteConfig.navigation.map((item) => (
            <SheetClose
              key={item.href}
              asChild
            >
              <Link
                href={item.href}
                className={cn(
                  "block transition-colors hover:text-slate-950 dark:hover:text-white",
                  pathname.startsWith(item.href)
                    ? "text-slate-950 dark:text-white"
                    : "text-slate-500 dark:text-slate-300",
                )}
              >
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-3">
          <SheetClose asChild>
            <Button asChild className="w-full">
              <Link href={siteConfig.stickyCta.href}>
                {siteConfig.stickyCta.label}
              </Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button asChild variant="outline" className="w-full">
              <Link href={siteConfig.stickyCta.secondaryCta.href}>
                {siteConfig.stickyCta.secondaryCta.label}
              </Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}

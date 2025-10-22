"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { useStickyCta } from "@/hooks/use-sticky-cta";

export function StickyCta() {
  const { isVisible } = useStickyCta();

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 32 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:px-6"
        >
          <div className="pointer-events-auto flex w-full max-w-4xl items-center justify-between gap-4 rounded-3xl border border-border bg-background/95 p-4 shadow-xl backdrop-blur">
            <div className="flex flex-1 flex-col gap-1 text-left">
              <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Ready when you are
              </span>
              <p className="text-sm font-semibold text-foreground">
                {siteConfig.stickyCta.headline}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="sm">
                <Link href={siteConfig.stickyCta.href}>
                  {siteConfig.stickyCta.label}
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href={siteConfig.stickyCta.secondaryCta.href}>
                  {siteConfig.stickyCta.secondaryCta.label}
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

"use client";

import { useEffect } from "react";

interface AnalyticsProviderProps {
  gaMeasurementId?: string;
  children: React.ReactNode;
}

export function AnalyticsProvider({
  gaMeasurementId,
  children,
}: AnalyticsProviderProps) {
  useEffect(() => {
    if (!gaMeasurementId || typeof window === "undefined") {
      return;
    }

    // TODO: Phase 2 - replace with production analytics snippet
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "ga4_init",
      timestamp: Date.now(),
    });
  }, [gaMeasurementId]);

  return <>{children}</>;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

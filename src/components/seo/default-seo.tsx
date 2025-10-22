"use client";

import { DefaultSeo } from "next-seo";

import { defaultSeo } from "@/config/seo";

export function DefaultSeoConfig() {
  return <DefaultSeo {...defaultSeo} />;
}

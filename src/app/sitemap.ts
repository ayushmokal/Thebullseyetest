import { env } from "@/config/env";

export default function sitemap() {
  const baseUrl = env.siteUrl.replace(/\/$/, "");

  const routes = ["", "/portfolio", "/pricing", "/privacy", "/terms"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    }),
  );

  return routes;
}

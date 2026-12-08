import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const routes = [
    "",
    "/le-groupe",
    "/domaines-intervention",
    "/projets-et-realisations",
    "/publications-et-ressources",
    "/archives",
    "/archives/kiaka-2012",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}

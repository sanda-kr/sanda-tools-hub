import type { MetadataRoute } from "next";
import { absoluteUrl, alternates } from "@/lib/site";
import { allRoutes } from "@/lib/routes";

export const dynamic = "force-static";

const LAST_MODIFIED = new Date("2026-12-22T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().map(({ locale, path, route }) => ({
    url: absoluteUrl(route),
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/tools/") ? 0.9 : 0.7,
    alternates: { languages: alternates(locale, path).languages },
  }));
}

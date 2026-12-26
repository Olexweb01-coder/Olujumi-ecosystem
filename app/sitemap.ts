import type { MetadataRoute } from "next";
import { paths } from "../lib/web";
import { settings, siteUrl } from "../settings";

export default function sitemap(): MetadataRoute.Sitemap {
  return settings.searchable ? paths().filter((p) => p !== "/login").map((p) => ({ url: siteUrl() + p, changeFrequency: "weekly", priority: p === "/" ? 1 : 0.8 })) : [];
}

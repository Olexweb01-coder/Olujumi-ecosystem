import type { MetadataRoute } from "next";
import { settings, siteUrl } from "../settings";

export default function sitemap(): MetadataRoute.Sitemap {
  return settings.searchable ? [{ url: `${siteUrl()}/` }] : [];
}

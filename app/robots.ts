import type { MetadataRoute } from "next";
import { settings, siteUrl } from "../settings";

export default function robots(): MetadataRoute.Robots {
  // While searchable is false the page itself says "noindex". Google must be able to read that, so nothing is blocked here.
  return { rules: { userAgent: "*", allow: "/" }, ...(settings.searchable ? { sitemap: `${siteUrl()}/sitemap.xml` } : {}) };
}

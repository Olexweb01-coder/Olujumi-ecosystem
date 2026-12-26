import type { MetadataRoute } from "next";
import { settings, siteUrl } from "../settings";

export default function robots(): MetadataRoute.Robots {
  // While searchable is false every page says "noindex". Google must be able to read that, and WhatsApp must be able to
  // read the pages for link previews, so nothing is blocked here. The app itself always says "noindex".
  return { rules: { userAgent: "*", allow: "/" }, ...(settings.searchable ? { sitemap: `${siteUrl()}/sitemap.xml`, host: siteUrl() } : {}) };
}

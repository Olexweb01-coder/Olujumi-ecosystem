import type { MetadataRoute } from "next";
import { settings } from "../settings";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: settings.name,
    short_name: settings.shortName,
    description: settings.description,
    lang: "en",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

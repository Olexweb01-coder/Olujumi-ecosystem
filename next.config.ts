import type { NextConfig } from "next";
import { settings } from "./settings";

/** Only files from this website may load. Styles written on an element are allowed because the animations need them. */
const policy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "form-action 'self'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
].join("; ");

const security = [
  { key: "Content-Security-Policy", value: policy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  ...(settings.searchable ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
];

const year = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
const day = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
const fresh = [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }];

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    const versioned = process.env.NODE_ENV === "production" ? year : fresh;
    return [
      { source: "/:path*", headers: security },
      { source: "/js/:file*", headers: versioned },
      { source: "/css/:file*", headers: versioned },
      { source: "/fonts/:file*", headers: year },
      { source: "/img/:file*", headers: day },
      { source: "/icons/:file*", headers: day },
      { source: "/sw.js", headers: fresh },
    ];
  },
};

export default config;

import { settings, siteUrl } from "../settings";
import { scripts, styles, version } from "./assets";

const escapes: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const text = (s: string) => s.replace(/[&<>"]/g, (c) => escapes[c]);

function head(title: string, v = ""): string {
  const url = siteUrl();
  return `<meta charset="utf-8">
<title>${text(title)}</title>
<meta name="description" content="${text(settings.description)}">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
${settings.searchable ? `<link rel="canonical" href="${url}/">` : '<meta name="robots" content="noindex,nofollow">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${text(settings.name)}">
<meta property="og:title" content="${text(title)}">
<meta property="og:description" content="${text(settings.description)}">
<meta property="og:url" content="${url}/">
<meta property="og:image" content="${url}/icons/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${text(settings.name)}. ${text(settings.tagline)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icons/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="${text(settings.shortName)}">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/fonts/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${styles.map((s) => `<link rel="stylesheet" href="${s}${v && `?v=${v}`}">`).join("\n")}`;
}

/** The one page. The website and the app share it, and the address after # says which screen is open. */
export function mainPage(): string {
  const v = version();
  return `<!DOCTYPE html>
<html lang="en">
<head>
${head(`${settings.name}. ${settings.tagline}`, v)}
</head>
<body>
<div id="app"><noscript><div style="max-width:40rem;margin:12vh auto;padding:0 24px;font:18px/1.6 Figtree,sans-serif">
<h1>${text(settings.name)}</h1><p><strong>${text(settings.tagline)}</strong></p><p>${text(settings.description)}</p>
<ul><li>The Milliporter Maker</li><li>The Porters Clan</li><li>WeRecalibrate</li><li>Food Should Heal</li></ul>
<p>Please turn on JavaScript in your browser to continue.</p></div></noscript></div>
<div id="toast" role="status" aria-live="polite"></div>
<dialog id="modal"></dialog>
${scripts.map((s) => `<script src="${s}?v=${v}" defer></script>`).join("\n")}
</body>
</html>`;
}

export function missingPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${head(`Page not found. ${settings.name}`)}
</head>
<body>
<main class="lost"><img src="/icons/icon-192.png" alt="" width="96" height="96"><h1>This page is not here.</h1><p>The link may be old, or a letter may be missing.</p><a href="/">Go to ${text(settings.name)}</a></main>
</body>
</html>`;
}

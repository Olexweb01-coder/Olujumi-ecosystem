import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { publicSettings } from "../settings";

/** Loaded in this order. Each file uses names from the ones before it. */
export const styles = ["/css/fonts.css", "/css/app.css", "/css/clan.css", "/css/incubator.css", "/css/switch.css"];
export const scripts = [
  "/settings.js",
  "/js/pins.js",
  "/js/icons.js",
  "/js/data.js",
  "/js/opening.js",
  "/js/views.js",
  "/js/app.js",
  "/js/site.js",
  "/js/clan.js",
  "/js/incubator.js",
  "/js/switch.js",
  "/js/motion.js",
  "/js/start.js",
];

function filesIn(folder: string): string[] {
  return readdirSync(join(process.cwd(), "public", folder))
    .sort()
    .map((name) => `/${folder}/${name}`);
}

/** A short code that changes whenever any file changes, so phones never keep an old version. */
export function version(): string {
  const hash = createHash("sha256").update(JSON.stringify(publicSettings));
  for (const folder of ["css", "js", "img", "fonts", "icons"]) {
    for (const file of filesIn(folder)) {
      hash.update(file).update(readFileSync(join(process.cwd(), "public", file)));
    }
  }
  return hash.digest("hex").slice(0, 10);
}

/** What the installed app keeps on the phone from the first visit. Photos are kept as they are seen. */
export function offlineFiles(v: string): string[] {
  const small = filesIn("img").filter((f) => !f.endsWith(".jpg") && !f.startsWith("/img/w-"));
  const fonts = filesIn("fonts").filter((f) => f.includes("-latin-") && !f.includes("latin-ext"));
  return ["/app", ...[...styles, ...scripts].map((f) => `${f}?v=${v}`), ...small, ...fonts];
}

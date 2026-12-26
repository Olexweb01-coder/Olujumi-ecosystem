import { webPage } from "../lib/web";

export const dynamic = "force-static";

/** The website's first page. The app itself lives at /app. */
export function GET() {
  return new Response(webPage("/"), { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

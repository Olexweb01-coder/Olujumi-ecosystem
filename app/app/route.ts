import { mainPage } from "../../lib/page";

export const dynamic = "force-static";

export function GET() {
  return new Response(mainPage(), { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

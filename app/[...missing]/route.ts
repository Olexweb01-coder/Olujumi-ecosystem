import { missingPage } from "../../lib/page";

/** Any address that does not exist gets a friendly page and a true "not found" answer. */
export function GET() {
  return new Response(missingPage(), { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

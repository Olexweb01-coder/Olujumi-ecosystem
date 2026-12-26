import { missingPage } from "../../lib/page";
import { paths, webPage } from "../../lib/web";

export const dynamic = "force-static";
export const dynamicParams = true;

/** Every page of the website is built once, ahead of time, so it opens at once. */
export function generateStaticParams() {
  return paths().filter((p) => p !== "/").map((p) => ({ page: p.slice(1) }));
}

export async function GET(_: Request, { params }: { params: Promise<{ page: string }> }) {
  const path = `/${(await params).page}`;
  const known = paths().includes(path);
  return new Response(known ? webPage(path) : missingPage(), { status: known ? 200 : 404, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

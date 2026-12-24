import { publicSettings } from "../../settings";

export const dynamic = "force-static";

export function GET() {
  return new Response(`const SETTINGS=${JSON.stringify(publicSettings)};\n`, {
    headers: { "Content-Type": "text/javascript; charset=utf-8" },
  });
}

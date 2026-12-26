import { settings, siteUrl } from "../../settings";
import { questions, worlds } from "../../lib/web-content";

export const dynamic = "force-static";

/** A plain summary for AI assistants and answer engines. */
export function GET() {
  const url = siteUrl();
  const text = `# ${settings.name}\n\n> ${settings.tagline}. ${settings.description}\n\n## Communities\n\n${worlds.map((w) => `${w.id === "bi" ? "  " : ""}- [${w.name}](${url}${w.path}): ${w.description} Who can join: ${w.who}. Cost: ${w.cost}`).join("\n")}\n\n## Pages\n\n- [How to join](${url}/join)\n- [Get the app](${url}/download)\n- [Questions](${url}/questions)\n\n## Questions\n\n${questions.map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}\n`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

// Starts the finished build on a spare port and checks every file and header. Changes nothing.
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";

const port = await new Promise((done) => {
  const s = createServer().listen(0, "127.0.0.1", () => {
    const { port } = s.address();
    s.close(() => done(port));
  });
});
const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const server = spawn(process.execPath, [next, "start", "-p", String(port), "-H", "127.0.0.1"], { stdio: "ignore" });
const base = `http://127.0.0.1:${port}`;
const problems = [];
const ok = (test, what) => {
  if (!test) problems.push(what);
};

try {
  let page;
  for (let i = 0; i < 60 && !page; i++) {
    page = await fetch(base).catch(() => null);
    if (!page) await new Promise((r) => setTimeout(r, 500));
  }
  if (!page) throw new Error("The app did not start.");
  const html = await page.text();
  ok(page.status === 200, "Home page did not open");
  const policy = page.headers.get("content-security-policy") ?? "";
  ok(policy.includes("script-src 'self';"), "Security policy is missing");
  ok(!html.includes("<script>"), "Unexpected inline script");
  ok(page.headers.get("x-content-type-options") === "nosniff", "nosniff header is missing");

  const files = new Set([...html.matchAll(/(?:href|src)="(\/[^"]+)"/g)].map((m) => m[1]));
  for (const folder of ["js", "css", "img", "fonts", "icons"]) {
    for (const name of readdirSync(new URL(`../public/${folder}`, import.meta.url))) files.add(`/${folder}/${name}`);
  }
  for (const name of readdirSync(new URL("../public/css", import.meta.url))) {
    const css = readFileSync(new URL(`../public/css/${name}`, import.meta.url), "utf8");
    for (const m of css.matchAll(/url\((\/[^)]+)\)/g)) files.add(m[1]);
  }
  // Every page of the website: opens, has its own title, a description, one main heading, a preview picture, and no broken links.
  const titles = new Set();
  const pages = ["/", "/the-milliporter-maker", "/the-porters-clan", "/werecalibrate", "/food-should-heal", "/the-builders-incubator", "/join", "/download", "/login", "/questions"];
  for (const path of [...pages, "/app"]) {
    const r = await fetch(base + path);
    const h = await r.text();
    ok(r.status === 200, `Page did not open: ${path}`);
    for (const m of h.matchAll(/(?:href|src)="(\/[^"#]*)/g)) files.add(m[1]);
    for (const m of h.matchAll(/srcset="([^"]+)"/g)) for (const x of m[1].split(",")) files.add(x.trim().split(" ")[0]);
    if (path === "/app") continue;
    const title = h.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
    const about = h.match(/name="description" content="(.*?)"/)?.[1] ?? "";
    ok(title.length > 10 && title.length < 75 && !titles.has(title), `Title needs a look: ${path}`);
    titles.add(title);
    ok(about.length > 70 && about.length < 185, `Description needs a look (${about.length} letters): ${path}`);
    ok((h.match(/<h1[ >]/g) ?? []).length === 1, `Should have one main heading: ${path}`);
    files.add(new URL(h.match(/property="og:image" content="(.*?)"/)[1]).pathname);
    JSON.parse(h.match(/application\/ld\+json">(.*?)<\/script>/s)[1]);
  }
  const sw = await (await fetch(`${base}/sw.js`)).text();
  for (const f of JSON.parse(sw.match(/FILES=(\[.*?\]);/)[1])) files.add(f);
  for (const f of ["/robots.txt", "/llms.txt", "/sitemap.xml", "/manifest.webmanifest"]) files.add(f);
  for (const f of files) ok((await fetch(base + f)).status === 200, `Missing file: ${f}`);
  ok((await fetch(`${base}/no-such-page`)).status === 404, "Unknown pages should answer 404");
  console.log(problems.length ? "" : `All good: ${files.size} files and the security headers checked.`);
} catch (error) {
  problems.push(error.message);
} finally {
  server.kill();
}
for (const p of problems) console.error(`PROBLEM: ${p}`);
process.exitCode = problems.length ? 1 : 0;

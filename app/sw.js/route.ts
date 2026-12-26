import { offlineFiles, version } from "../../lib/assets";

export const dynamic = "force-static";

/** Keeps a copy of the app on the phone. New version online: used at once. No network: the copy opens. */
export function GET() {
  const v = version();
  const code = `const NAME="olujumi-${v}",FILES=${JSON.stringify(offlineFiles(v))};
addEventListener("install",e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("olujumi-")&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const keep=(q,r)=>{if(r.ok&&r.type==="basic"){const c=r.clone();caches.open(NAME).then(x=>x.put(q,c))}return r};
addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET"||u.origin!==location.origin)return;
 if(q.mode==="navigate"){const a=u.pathname==="/app"?"/app":u.pathname;e.respondWith(fetch(q).then(r=>keep(a,r)).catch(()=>caches.match(a).then(m=>m||caches.match("/app"))));return}
 if(/^\\/(js|css|img|fonts|icons)\\//.test(u.pathname)||u.pathname==="/settings.js")e.respondWith(caches.open(NAME).then(c=>c.match(q)).then(m=>m||fetch(q).then(r=>keep(q,r))))});
`;
  return new Response(code, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
}

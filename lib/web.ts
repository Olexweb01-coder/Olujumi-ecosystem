import { settings, siteUrl } from "../settings";
import { version } from "./assets";
import { dayReel, questions, worlds, type World } from "./web-content";

const escapes: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const t = (s: string) => s.replace(/[&<>"]/g, (c) => escapes[c]);

/** The four communities. The Builder’s Incubator is not one of them: it is a room inside The Porters Clan. */
const four = worlds.filter((w) => w.id !== "bi");
const inc = worlds.find((w) => w.id === "bi") as World;
const clan = worlds.find((w) => w.id === "tpc") as World;

/* ---------- Small parts ---------- */
const logo = (id: string) =>
  id === "fsh"
    ? '<span class="flogo"><b>F<i></i><i></i>d</b><span>Should</span><b>Heal+</b></span>'
    : id === "bi"
      ? '<svg viewBox="0 0 64 64"><g fill="#fff"><rect x="6" y="44" width="24" height="12" rx="2.5"/><rect x="34" y="44" width="24" height="12" rx="2.5"/><rect x="6" y="28" width="10" height="12" rx="2.5"/><rect x="20" y="28" width="24" height="12" rx="2.5"/></g><rect x="33" y="9" width="24" height="12" rx="2.5" fill="#ffcf3f" transform="rotate(-13 45 15)"/></svg>'
      : `<img src="/img/mark-${id}.webp" alt="" width="200" height="200">`;
const coin = (id: string, extra = "") => `<span class="orb c-${id}" aria-hidden="true"${extra}><span class="disc"><span class="lg">${logo(id)}</span></span><span class="rim"></span></span>`;
const NAME = [[7.383, 32.037, 17.034], [23.769, 32.037, 11.334], [35.492, 32.037, 11.658], [48.64, 32.037, 8.679], [58.42, 32.037, 12.176], [70.466, 26.852, 15.738], [84.585, 32.037, 6.995], [38.342, 17.407, 6.218], [61.01, 17.407, 6.801], [84.003, 17.407, 9.132]];
const metal = () =>
  `<span class="hw"><span class="nmw" aria-hidden="true">${NAME.map((n, i) => `<img src="/img/n${i}.webp" alt="" style="left:${n[0]}%;top:${n[1]}%;width:${n[2]}%;z-index:${i > 6 ? 9 : 5 - Math.abs(i - 3)}">`).join("")}</span><i class="gleam" aria-hidden="true"></i></span>`;
const btn = (label: string, href: string, kind = "") => `<a class="btn ${kind}" href="${href}"><span>${t(label)}</span></a>`;
const getApp = (kind = "") => `<a class="btn ${kind}" href="/download" data-get><span>Get the app</span></a>`;
const phone = (shots: { shot: string }[], first: "eager" | "lazy" = "lazy") =>
  `<div class="phone" aria-hidden="true"><div class="glass">${shots.map((s, i) => `<img src="/img/w-${s.shot}.webp" alt="" width="560" height="1149" loading="${i ? "lazy" : first}" class="${i ? "" : "on"}">`).join("")}</div></div>`;
const photo = (name: string, alt = "", load: "eager" | "lazy" = "lazy") =>
  `<img src="/img/w-${name}.webp" srcset="/img/w-${name}-s.webp 820w, /img/w-${name}.webp 1500w" sizes="100vw" width="1500" height="988" alt="${t(alt)}" loading="${load}"${load === "eager" ? ' fetchpriority="high"' : ""}>`;
const faq = (list: [string, string][]) => `<div class="faq">${list.map(([q, a]) => `<details><summary><span>${t(q)}</span><i aria-hidden="true"></i></summary><p>${t(a)}</p></details>`).join("")}</div>`;
const wall = () => `<div class="wall" aria-hidden="true">${[...Array(9)].map((_, r) => `<div class="${r % 2 ? "o" : ""}">${[...Array(10)].map((_, c) => `<i data-at="${((r * 10 + c) / 90 * 0.86 + 0.02).toFixed(3)}" style="--w:${((r * 7 + c * 13) % 9) - 4}"></i>`).join("")}</div>`).join("")}</div>`;
const reel = (list: { shot: string; title: string; text: string; at?: string; world?: string }[], cls: string, heading: string) =>
  `<section class="reel sc ${cls}" data-sc="reel" style="--n:${list.length}"><div class="pin">${cls === "day" ? '<div class="sky" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' : ""}<h2 class="rh">${heading}</h2><div class="rb"><ol class="rl">${list.map((s, i) => `<li class="${i ? "" : "on"}">${s.at ? `<p class="clk"><time>${s.at}</time><span>${s.world === "bi" ? "Inside The Porters Clan" : t(worlds.find((w) => w.id === s.world)?.name ?? "")}</span></p>` : ""}<h3>${t(s.title)}</h3><p>${t(s.text)}</p><img class="still" src="/img/w-${s.shot}.webp" alt="" width="560" height="1149" loading="lazy"></li>`).join("")}</ol>${phone(list)}</div></div></section>`;

/* ---------- Page frame ---------- */
type Page = { path: string; title: string; description: string; body: string; image?: string; cls?: string; data?: object[] };

function frame(p: Page): string {
  const url = siteUrl();
  const v = version();
  const image = `${url}/icons/${p.image ?? "share"}.jpg`;
  const crumbs = p.path === "/" ? [] : [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: settings.name, item: `${url}/` }, ...(p.path === inc.path ? [{ "@type": "ListItem", position: 2, name: clan.name, item: url + clan.path }] : []), { "@type": "ListItem", position: p.path === inc.path ? 3 : 2, name: p.title.split(". ")[0], item: url + p.path }] }];
  const graph = { "@context": "https://schema.org", "@graph": [{ "@type": "Organization", "@id": `${url}/#org`, name: settings.name, alternateName: "Olujumi", url: `${url}/`, logo: `${url}/icons/icon-512.png`, slogan: settings.tagline }, { "@type": "WebPage", url: url + p.path, name: p.title, description: p.description, inLanguage: "en", isPartOf: { "@type": "WebSite", "@id": `${url}/#site`, name: settings.name, url: `${url}/`, publisher: { "@id": `${url}/#org` } } }, ...crumbs, ...(p.data ?? [])] };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${t(p.title)}</title>
<meta name="description" content="${t(p.description)}">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<meta name="robots" content="${settings.searchable ? "index,follow,max-image-preview:large" : "noindex,nofollow"}">
<link rel="canonical" href="${url}${p.path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${t(settings.name)}">
<meta property="og:locale" content="en_NG">
<meta property="og:title" content="${t(p.title)}">
<meta property="og:description" content="${t(p.description)}">
<meta property="og:url" content="${url}${p.path}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${t(p.title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t(p.title)}">
<meta name="twitter:description" content="${t(p.description)}">
<meta name="twitter:image" content="${image}">
<link rel="icon" href="/icons/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="${t(settings.shortName)}">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/fonts/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script src="/js/web-first.js?v=${v}"></script>
<link rel="stylesheet" href="/css/fonts.css?v=${v}">
<link rel="stylesheet" href="/css/web.css?v=${v}">
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>
<script src="/js/opening.js?v=${v}" defer></script>
<script src="/js/web.js?v=${v}" defer></script>
</head>
<body class="${p.cls ?? ""}">
<a class="skip" href="#main">Skip to the page</a>
<header class="top"><a class="brand" href="/" aria-label="Olújùmí home"><img src="/img/w-name.webp" alt="Olújùmí" width="420" height="147"></a><nav aria-label="Main"><a href="/join">How to join</a><a href="/questions">Questions</a><a href="/login">Sign in</a></nav>${getApp("sm")}<button class="mn" aria-expanded="false" aria-controls="menu" aria-label="Open the menu"><i></i><i></i></button></header>
<div class="menu" id="menu" hidden><nav aria-label="Communities">${four.map((w, i) => `<a href="${w.path}" style="--i:${i}" class="f-${w.id}"${w.path === p.path ? ' aria-current="page"' : ""}>${coin(w.id)}<span>${t(w.name)}</span></a>${w === clan ? `<a href="${inc.path}" style="--i:${i}" class="f-bi in"${inc.path === p.path ? ' aria-current="page"' : ""}>${coin("bi")}<span>${t(inc.name)}</span></a>` : ""}`).join("")}</nav><div class="mb">${[["/", "Home"], ["/join", "How to join"], ["/questions", "Questions"], ["/download", "Get the app"], ["/login", "Sign in"]].map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}</div></div>
<main id="main" tabindex="-1">
${p.body}
</main>
<footer class="ft"><div class="fg"><p class="fs">Four communities.<br>One place to become more.</p><nav aria-label="Communities">${four.map((w) => `<a href="${w.path}">${t(w.name)}</a>${w === clan ? `<a class="in" href="${inc.path}">${t(inc.name)}</a>` : ""}`).join("")}</nav><nav aria-label="Olújùmí"><a href="/join">How to join</a><a href="/download">Get the app</a><a href="/login">Sign in</a><a href="/questions">Questions</a></nav></div><img class="fn" src="/img/name.webp" alt="" width="1544" height="540" loading="lazy"></footer>
<div id="say" role="status" aria-live="polite"></div>
<dialog id="get" aria-labelledby="get-t"><div class="gi"><img src="/img/icon.webp" alt="" width="84" height="84"><div><h2 id="get-t">Get Olújùmí</h2><p>It sits on your home screen and opens full screen.</p></div></div><div data-how></div><button class="btn wide" data-install hidden><span>Install</span></button><button class="tx" data-shut>Not now</button></dialog>
</body>
</html>`;
}

/* ---------- Pages ---------- */
const joinRows = () => `<ul class="doors">${four.map((w) => `<li class="f-${w.id}"><a href="${w.path}">${coin(w.id)}<span class="dn">${t(w.name)}</span><span class="dw"><b>${t(w.who)}</b>${t(w.cost)}</span><i class="ar" aria-hidden="true"></i></a>${w === clan ? `<a class="in f-bi" href="${inc.path}">${coin("bi")}<span class="dn">${t(inc.name)}</span><span class="dw"><b>${t(inc.who)}</b>${t(inc.cost)}</span><i class="ar" aria-hidden="true"></i></a>` : ""}</li>`).join("")}</ul>`;
/** The Incubator, drawn as a room inside The Porters Clan. */
const inside = `<p class="nl f-tpc">${coin("tpc")}<span>Inside The Porters Clan</span></p>`;
const room = () => `<section class="room"><div>${inside}<div class="rm w-bi f-bi"><div class="s9"><p class="nm">${t(inc.name)}</p><h2>Not a Porter yet? Come and build.</h2><p class="ld">${t(inc.lead)}</p><p class="ac"><b>${t(inc.who)}.</b> ${t(inc.cost)}</p><div class="bs">${btn("See how it works", inc.path)}</div></div>${phone([inc.reel[0]])}</div></div></section>`;
const drop = () => `<section class="drop sc" data-sc="var"><div class="hs" aria-hidden="true"><div class="hsi">${[...Array(11)].map(() => "<i></i>").join("")}<img src="/img/icon.webp" alt="" width="200" height="200"></div></div><div class="dt"><h2>Put it where you will see it.</h2><p>Olújùmí goes on your home screen like any other app. No app store, and it takes very little space.</p><div class="bs">${getApp("big")}${btn("I am a member. Sign in", "/login", "gh big")}</div></div></section>`;

const nest = () => `<section class="site90 nest sc" data-sc="at"><div class="pin">${inside}<div class="rm w-bi f-bi"><div class="s9"><p class="nm">${t(inc.name)}</p><h2>Not a Porter yet? <br>Come and build.</h2><p class="ld">${t(inc.lead)}</p>${btn("See how it works", inc.path)}</div><div class="s9w"><p class="cn" aria-hidden="true">Day <b data-day>90</b></p>${wall()}</div></div></div></section>`;

function home(): Page {
  return {
    path: "/",
    title: `${settings.name}. ${settings.tagline}`,
    description: "Olújùmí brings four communities into one place. Pray together every night at 9pm, grow yourself, create with others, and learn the truth about food.",
    cls: "home",
    data: [{ "@type": "ItemList", name: "Communities in Olújùmí", itemListElement: four.map((w, i) => ({ "@type": "ListItem", position: i + 1, name: w.name, url: siteUrl() + w.path })) }],
    body: `<section class="fly sc" data-sc="fly"><div class="hero0 pin"><div class="stagev" aria-hidden="true"></div><div class="h0"><h1><span class="vh">Olújùmí</span>${metal()}</h1><p class="tag">Where greatness happens</p><p class="in">One place to pray every night, grow yourself, create with others, and know the truth about your food.</p><div class="bs">${btn("Find your community", "/join", "big")}${btn("I am a member", "/login", "gh big")}</div></div><div class="orbs">${four.map((w, i) => `<a class="orbb" href="${w.path}" style="--i:${i}">${coin(w.id)}<span>${t(w.name)}</span></a>`).join("")}</div>
${four.map((w) => `<div class="wd w-${w.id}" aria-hidden="true">${photo(w.photo)}</div><div class="rg c-${w.id}" aria-hidden="true"><i class="rim"></i><span class="lg">${logo(w.id)}</span></div><div class="wl f-${w.id}"><h2>${t(w.alone[0])}</h2><p>${t(w.alone[1])}</p></div>`).join("")}<div class="wd we" aria-hidden="true"></div><div class="rg c-o" aria-hidden="true"><img src="/img/w-o.webp" alt=""></div><div class="wl end"><h2>So we put them all in one place.</h2><p>Join one today. The others will be there when you need them.</p></div>${four.map((w) => `<div class="wc" aria-hidden="true">${coin(w.id)}</div>`).join("")}</div></section>
<div class="stack">${four.map((w) => `<section class="pan w-${w.id} f-${w.id}"><div class="pi"><div class="ph">${photo(w.photo)}</div><div class="pt"><p class="nm">${t(w.name)}</p><h2>${t(w.headline)}</h2><p class="ld">${t(w.lead)}</p><ul>${w.facts.map((f) => `<li>${t(f[0])}</li>`).join("")}</ul>${btn(`See ${w.name}`, w.path)}</div>${phone([w.reel[0]])}</div></section>${w === clan ? nest() : ""}`).join("")}</div>
${reel(dayReel, "day", "One day, with everyone beside you.")}
<section class="sec"><h2 class="big" data-r>Which door is yours?</h2><p class="sub" data-r>Start with one. You can open another any time.</p>${joinRows()}</section>
${drop()}`,
  };
}

/** The next scene, already showing at the bottom edge of the first screen, so people know there is more. */
const peek: Record<World["id"], string> = {
  wr: [...Array(9)].map((_, i) => `<i style="--i:${i}"></i>`).join(""),
  tmm: "<span>I have no followers.</span>",
  tpc: '<div class="mg"><i>ZB</i><p><b>Zainab</b>I finally finished the poem I have been avoiding since October.</p></div>',
  fsh: "<span>100% Natural?</span>",
  bi: [...Array(12)].map((_, i) => `<i style="--i:${i}"></i>`).join(""),
};

const demo: Record<World["id"], string> = {
  tmm: `<section class="doubt sc" data-sc="at"><div class="pin"><h2 class="vh">What holds people back</h2><ul>${["I have no followers.", "I am starting too late.", "People will laugh.", "I am not ready."].map((s, i) => `<li data-at="${(0.12 + i * 0.17).toFixed(2)}"><span>${s}</span></li>`).join("")}</ul><p class="go" data-at="0.82">Start anyway. Nobody is watching.</p></div></section>`,
  tpc: `<section class="talk sc" data-sc="at"><div class="pin"><h2>This is what it sounds like.</h2><div class="tb">${[["ZB", "Zainab", "I finally finished the poem I have been avoiding since October."], ["KU", "Kelechi", "Read it at the Roundtable please."], ["ZB", "Zainab", "It is not ready."], ["TA", "Tomiwa", "Bring it anyway. We will sit beside you."], ["", "", "Okay. Sunday."]].map((m, i) => `<div class="mg ${m[0] ? "" : "me"}" data-at="${(i * 0.18).toFixed(2)}">${m[0] ? `<i>${m[0]}</i>` : ""}<p>${m[1] ? `<b>${m[1]}</b>` : ""}${m[2]}</p></div>`).join("")}<div class="mg ty" aria-hidden="true"><p><s></s><s></s><s></s></p></div></div><p class="nt">A sample conversation.</p></div></section>`,
  wr: `<section class="night sc" data-sc="at"><div class="pin"><div class="ls" aria-hidden="true">${[...Array(96)].map((_, i) => `<i data-at="${(0.04 + ((i * 37) % 96) / 96 * 0.72).toFixed(3)}" style="left:${(3 + ((i * 61.8) % 94)).toFixed(1)}%;top:${(4 + ((i * 38.2 + (i % 7) * 5) % 90)).toFixed(1)}%;--s:${(0.6 + ((i * 7) % 10) / 9).toFixed(2)}"></i>`).join("")}</div><div class="nx"><h2>One light is easy to miss.</h2><p data-at="0.55">A room full of them is not.</p></div></div></section><section class="cdw"><p>We pray again in</p><div class="cd" data-count aria-live="off"><b>9pm</b></div><p>9pm every night, Lagos time (WAT)</p>${btn("Join the prayer", "/app#wr", "big")}</section>`,
  fsh: `<section class="claim sc" data-sc="at"><div class="pin"><div class="pk"><p class="pk1">100%</p><p class="pk2">Natural</p><span class="pk3">No additives. No worries.</span></div><ul>${["Who tested it?", "What does “natural” mean here?", "Where was it stored?", "Who says so, and who paid them?"].map((s, i) => `<li data-at="${(i * 0.2).toFixed(2)}">${s}</li>`).join("")}</ul><h2 data-at="0.8">A label is a claim. <br>We go and check.</h2></div></section>`,
  bi: `<section class="site90 sc w-bi f-bi" data-sc="at"><div class="pin"><div class="s9"><h2>Every day you build, a brick goes in.</h2><p class="ld">Skip a day and it leaves a gap. By day 90, you can see exactly what you did.</p></div><div class="s9w"><p class="cn" aria-hidden="true">Day <b data-day>90</b></p>${wall()}</div></div></section>`,
};

function community(w: World): Page {
  const next = w === inc ? clan : four[(four.indexOf(w) + 1) % four.length];
  return {
    path: w.path,
    title: w.title,
    description: w.description,
    image: `share-${w.id}`,
    cls: `cp w-${w.id} f-${w.id}`,
    data: [{ "@type": "FAQPage", mainEntity: w.asks.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    body: `<section class="ch sc" data-sc="var"><div class="ph">${w.photo ? photo(w.photo, "", "eager") : ""}</div><div class="ct">${w === inc ? `<a class="up" href="${clan.path}">Inside The Porters Clan</a>` : ""}<p class="nm">${t(w.name)}</p><h1>${t(w.headline)}</h1><p class="ld">${t(w.lead)}</p><div class="bs">${btn(w.cta[0], w.cta[1], "big")}${btn("I am a member", "/login", "gh big")}</div></div><div class="cc">${coin(w.id)}</div><div class="pk0 p-${w.id}" aria-hidden="true">${peek[w.id]}</div></section>
${demo[w.id]}
<section class="sec fx">${w.facts.map((f) => `<div data-r><h2>${t(f[0])}</h2><p>${t(f[1])}</p></div>`).join("")}</section>
${reel(w.reel, "in", "Look inside.")}
<section class="sec jn"><h2 class="big" data-r>How you join</h2><p class="sub" data-r><b>${t(w.who)}.</b> ${t(w.cost)}</p><ol class="st">${w.steps.map((s) => `<li data-r><h3>${t(s[0])}</h3><p>${t(s[1])}</p></li>`).join("")}</ol>${btn(w.cta[0], w.cta[1], "big")}</section>
${w === clan ? room() : ""}
<section class="sec"><h2 class="big" data-r>People ask</h2>${faq(w.asks)}</section>
<a class="nxt w-${next.id} f-${next.id}" href="${next.path}"><span class="nm">${w === inc ? "It lives inside" : "Next"}</span><strong>${t(next.name)}</strong>${coin(next.id)}</a>`,
  };
}

const plain = (h: string, p: string, body: string) => `<section class="sec tp"><h1 class="big">${h}</h1><p class="sub">${p}</p>${body}</section>`;

const others: Page[] = [
  {
    path: "/join",
    title: "How to join Olújùmí. Find the community you need",
    description: "Who can join each Olújùmí community, what it costs and how to start: WeRecalibrate, The Milliporter Maker, The Porters Clan and Food Should Heal.",
    body: plain("What do you need right now?", "Pick the one that sounds like you.", `<div class="pick" role="group" aria-label="What do you need">${([["To pray, and not alone", "wr"], ["To grow, in private", "tmm"], ["People who create like me", "tpc"], ["The truth about food", "fsh"]] as const).map(([l, id], i) => `<button data-pick="${id}" aria-pressed="${!i}">${l}</button>`).join("")}</div>${four.map((w, i) => `<article class="ans w-${w.id} f-${w.id}" id="a-${w.id}"${i ? " data-off" : ""}><div>${coin(w.id)}<h2>${t(w.name)}</h2><p class="ld">${t(w.lead)}</p><p class="ac"><b>${t(w.who)}.</b> ${t(w.cost)}</p><div class="bs">${btn(w.cta[0], w.cta[1])}${btn("Read more", w.path, "gh")}</div>${w === clan ? `<a class="sub1" href="${inc.path}">${coin("bi")}<span><b>Not a Porter yet?</b>Build with us for 90 days in The Builder’s Incubator.</span></a>` : ""}</div>${phone([w.reel[0]], "lazy")}</article>`).join("")}`) + `<section class="sec"><h2 class="big" data-r>All four, side by side</h2>${joinRows()}</section>${drop()}`,
  },
  {
    path: "/download",
    title: "Get the Olújùmí app on Android, iPhone or computer",
    description: "Put Olújùmí on your home screen in under a minute. Works on Android, iPhone and computers. No app store needed, and it takes very little space.",
    body: `<section class="sec dl"><div><h1 class="big">Get the app.</h1><p class="sub">It opens full screen, starts quickly, and still opens when your network is bad.</p><button class="btn big" data-install hidden><span>Install Olújùmí</span></button><div data-how class="how0">${(["Android", "iPhone", "Computer"] as const).map((d) => `<h2>${d}</h2><ol><li>${{ Android: "Open this page in Chrome and tap Install when your phone asks.", iPhone: "Open this page in Safari, tap Share, then Add to Home Screen.", Computer: "Open this page in Chrome or Edge and click Install." }[d]}</li></ol>`).join("")}</div><p class="nt">Already a member? <a href="/login">Sign in</a> after installing. Or <a href="/app#home">use it in the browser</a>.</p></div>${phone([{ shot: "tpc-home" }, { shot: "wr-home" }, { shot: "fsh-home" }, { shot: "bi-home" }, { shot: "tmm-home" }], "eager").replace('class="phone"', 'class="phone turn"')}</section>`,
  },
  {
    path: "/login",
    title: "Sign in to Olújùmí with your member ID or email",
    description: "Members sign in to Olújùmí with their member ID or email. First time here? Collect your ID with the WhatsApp number the admin has for you.",
    body: `<section class="lg0"><div class="lc" aria-hidden="true">${four.map((w) => coin(w.id)).join("")}</div><div class="lb"><h1>Welcome back.</h1><p class="sub">Use your member ID or your email.</p><form id="login" novalidate><label>Member ID or email<input name="who" required autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="TPC-0417-ADA"></label><label>Password<input name="pw" type="password" required autocomplete="off"></label><p class="er" role="alert" hidden></p><button class="btn big wide"><span>Sign in</span></button></form>${settings.previewTools ? '<p class="nt">This is a preview. Accounts are not live yet, so please do not type a real password. Use the ID <b>TPC-0417-ADA</b> and any word. Nothing is sent or kept.</p>' : ""}<ul class="lk"><li><a href="/app#tpc-claim">I am in the Porters WhatsApp group and need my ID</a></li><li><a href="/app#tpc">I have an ID and this is my first time</a></li><li><a href="/join">I am not a member yet</a></li></ul></div></section>`,
  },
  {
    path: "/questions",
    title: "Questions about Olújùmí, answered simply",
    description: "What Olújùmí is, what each community costs, how to get the app on Android and iPhone, and how members sign in or collect their ID.",
    data: [{ "@type": "FAQPage", mainEntity: questions.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    body: plain("Ask us anything.", "The things people want to know before they join.", faq(questions)) + `<section class="sec"><h2 class="big" data-r>About one community</h2>${joinRows()}</section>`,
  },
];

const pages = (): Page[] => [home(), ...worlds.map(community), ...others];
export const paths = (): string[] => ["/", ...worlds.map((w) => w.path), ...others.map((p) => p.path)];
export function webPage(path: string): string | null {
  const page = pages().find((p) => p.path === path);
  return page ? frame(page) : null;
}

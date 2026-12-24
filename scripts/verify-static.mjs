/**
 * Verifies the static export in out/: every expected route, SEO tags, hreflang, JSON-LD,
 * internal links and assets, llms.txt / llms-full.txt, sitemap.xml and robots.txt.
 * Usage: NEXT_PUBLIC_BASE_PATH=/sanda-tools-hub node scripts/verify-static.mjs
 */
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allRoutes } from "../lib/routes.ts";
import { TOOLS } from "../lib/tools.ts";
import { APPS } from "../lib/apps.ts";
import { GUIDES } from "../lib/alternatives.ts";
import { SITE_URL, appPageUrl } from "../lib/site.ts";

const out = path.resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? new URL(SITE_URL).pathname).replace(/\/$/, "");
const failures = [];
const fail = message => failures.push(message);
const cache = new Map();

const decode = v => v.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m => [m[1].toLowerCase(), decode(m[2])]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map(m => attrs(m[0]));

async function fileFor(route) {
  const rel = decodeURIComponent(route).replace(/^\/+/, "");
  const candidate = path.resolve(out, rel);
  if (candidate !== out && !candidate.startsWith(out + path.sep)) return null;
  for (const name of [candidate, path.join(candidate, "index.html")]) {
    try { if ((await stat(name)).isFile()) return name; } catch { /* missing */ }
  }
  return null;
}
async function text(file) {
  if (!cache.has(file)) cache.set(file, await readFile(file, "utf8"));
  return cache.get(file);
}
async function allHtml(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? allHtml(p) : e.name.endsWith(".html") ? [p] : [];
  }));
  return nested.flat();
}
const routeOf = file => "/" + path.relative(out, file).split(path.sep).join("/").replace(/(?:^|\/)index\.html$/, "/").replace(/^\//, "");

/** Maps a production URL (SITE_URL/...) to a route in out/, or null for other origins. */
function siteRoute(url) {
  if (!url.startsWith(SITE_URL + "/") && url !== SITE_URL) return null;
  return url.slice(SITE_URL.length).split("#")[0].split("?")[0] || "/";
}

let linkChecks = 0;
async function checkLink(ref, from) {
  if (!ref || /^(?:data:|blob:|mailto:|tel:|javascript:|#)/i.test(ref)) return;
  if (/^https?:\/\//i.test(ref)) {
    const r = siteRoute(ref);
    if (r !== null) { linkChecks++; if (!(await fileFor(r))) fail(`${from}: broken absolute link ${ref}`); }
    return;
  }
  const clean = ref.split("#")[0].split("?")[0];
  if (!clean) return;
  if (!clean.startsWith("/")) { fail(`${from}: relative link ${ref}`); return; }
  if (basePath && clean !== basePath && !clean.startsWith(basePath + "/")) { fail(`${from}: link without base path ${ref}`); return; }
  linkChecks++;
  if (!(await fileFor(clean.slice(basePath.length) || "/"))) fail(`${from}: broken link ${ref}`);
}

// 1. Expected routes.
const expected = allRoutes();
for (const { route } of expected) if (!(await fileFor(route))) fail(`missing route ${route}`);

// 2. Every exported page.
const pages = (await allHtml(out)).filter(f => !/(^|\/)(404|_not-found)(\/|\.html)/.test(path.relative(out, f).split(path.sep).join("/")));
const titles = new Map(), descriptions = new Map();
let jsonLdBlocks = 0;
for (const file of pages) {
  const route = routeOf(file);
  const html = await text(file);
  const locale = route.startsWith("/ko/") ? "ko" : route.startsWith("/ja/") ? "ja" : "en";
  const lang = /<html[^>]*\blang="([^"]+)"/.exec(html)?.[1];
  if (lang !== locale) fail(`${route}: html lang=${lang}, expected ${locale}`);

  const title = /<title>([^<]+)<\/title>/.exec(html)?.[1];
  if (!title) fail(`${route}: missing <title>`);
  else if (titles.has(title)) fail(`${route}: duplicate title shared with ${titles.get(title)}`);
  else titles.set(title, route);

  const metas = tags(html, "meta");
  const desc = metas.find(m => m.name === "description")?.content;
  if (!desc || desc.length < (locale === "en" ? 50 : 30)) fail(`${route}: missing or short meta description`);
  else if (descriptions.has(desc)) fail(`${route}: duplicate description shared with ${descriptions.get(desc)}`);
  else descriptions.set(desc, route);
  for (const p of ["og:title", "og:description", "og:url", "og:locale", "og:site_name"]) {
    if (!metas.some(m => m.property === p && m.content)) fail(`${route}: missing ${p}`);
  }

  const links = tags(html, "link");
  const canonical = links.find(l => l.rel === "canonical")?.href;
  if (canonical !== SITE_URL + route) fail(`${route}: canonical ${canonical} != ${SITE_URL + route}`);
  const alternates = Object.fromEntries(links.filter(l => l.rel === "alternate" && l.hreflang).map(l => [l.hreflang, l.href]));
  for (const hl of ["en", "ko", "ja", "x-default"]) {
    if (!alternates[hl]) fail(`${route}: missing hreflang ${hl}`);
    else if (alternates[hl] !== SITE_URL + (["en", "x-default"].includes(hl) ? "" : "/" + hl) + route.replace(/^\/(ko|ja)\//, "/")) fail(`${route}: incorrect hreflang ${hl}`);
    else await checkLink(alternates[hl], `${route} hreflang ${hl}`);
  }
  if (alternates[locale] && alternates[locale] !== canonical) fail(`${route}: self hreflang does not match canonical`);

  // JSON-LD
  const types = new Set();
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    jsonLdBlocks++;
    try {
      const data = JSON.parse(m[1]);
      const visit = n => {
        if (Array.isArray(n)) return n.forEach(visit);
        if (n && typeof n === "object") { if (n["@type"]) types.add(n["@type"]); Object.values(n).forEach(visit); }
      };
      visit(data);
    } catch (e) { fail(`${route}: invalid JSON-LD (${e.message})`); }
  }
  const need = route.includes("/tools/") ? ["WebApplication", "SoftwareApplication", "FAQPage", "BreadcrumbList"]
    : route.includes("/alternatives/") ? ["Article", "SoftwareApplication", "FAQPage", "BreadcrumbList", ...(GUIDES.some(g => g.tool && route.endsWith(`/alternatives/${g.slug}/`)) ? ["WebApplication"] : [])]
    : route.endsWith("/apps/") ? ["ItemList", "BreadcrumbList"] : ["WebSite", "ItemList"];
  for (const tp of need) if (!types.has(tp)) fail(`${route}: JSON-LD missing ${tp}`);

  if (/\p{Extended_Pictographic}/u.test(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/[©®™]/g, ""))) fail(`${route}: emoji found in page`);
  if ((html.match(/<h1\b/g) || []).length !== 1) fail(`${route}: expected exactly one <h1>`);

  const anchors = tags(html, "a");
  for (const a of anchors) await checkLink(a.href, route);
  const page = expected.find(p => p.route === route);
  const tool = TOOLS.find(t => page?.path === `/tools/${t.slug}/`);
  const guide = GUIDES.find(g => page?.path === `/alternatives/${g.slug}/`);
  const appSlugs = route.endsWith("/apps/") ? APPS.map(a => a.slug)
    : tool?.apps ?? (guide ? [guide.app, ...(guide.companions ?? []).map(g => g.app)] : []);
  for (const slug of appSlugs) {
    const target = appPageUrl(locale, slug);
    if (!anchors.some(a => a.href === target)) fail(`${route}: missing app link ${target}`);
  }
  for (const slug of [guide?.tool, ...(guide?.companions ?? []).map(g => g.tool)].filter(Boolean)) {
    const target = basePath + (locale === "en" ? "" : "/" + locale) + "/tools/" + slug + "/";
    if (!anchors.some(a => a.href === target)) fail(`${route}: missing related tool ${target}`);
  }
  if (tool && !html.includes('class="panel"')) fail(`${route}: missing tool widget`);
  for (const s of tags(html, "script")) await checkLink(s.src, route);
  for (const l of links.filter(l => ["stylesheet", "preload", "icon", "modulepreload"].includes(l.rel))) await checkLink(l.href, route);
}
if (pages.length < 240) fail(`only ${pages.length} HTML pages exported, expected 240+`);
if (pages.length !== expected.length) fail(`exported ${pages.length} pages but expected ${expected.length}`);

// 3. llms.txt and llms-full.txt
for (const name of ["llms.txt", "llms-full.txt"]) {
  const file = await fileFor("/" + name);
  if (!file) { fail(`missing ${name}`); continue; }
  const body = await text(file);
  if (!body.startsWith("# SANDA Free Tools")) fail(`${name}: missing H1`);
  for (const t of TOOLS) if (!body.includes(`${SITE_URL}/tools/${t.slug}/`)) fail(`${name}: missing tool ${t.slug}`);
  for (const a of APPS) if (!body.includes(a.name.en) || !body.includes(`/apps/${a.slug}/`)) fail(`${name}: missing app ${a.name.en}`);
  for (const g of GUIDES) if (!body.includes(`/alternatives/${g.slug}/`)) fail(`${name}: missing guide ${g.slug}`);
  for (const m of body.matchAll(/https:\/\/sanda-kr\.github\.io\/sanda-tools-hub[^\s)]*/g)) await checkLink(m[0], name);
}
if (APPS.length < 58 || TOOLS.length < 44 || GUIDES.length < 34) fail("expected 58 apps, 44 tools and 34 guides");

// 4. sitemap.xml
const sitemapFile = await fileFor("/sitemap.xml");
if (!sitemapFile) fail("missing sitemap.xml");
else {
  const xml = await text(sitemapFile);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  if (locs.length !== expected.length) fail(`sitemap has ${locs.length} URLs, expected ${expected.length}`);
  if (new Set(locs).size !== locs.length) fail("sitemap has duplicate URLs");
  for (const {route} of expected) if (!locs.includes(SITE_URL + route)) fail(`sitemap missing ${route}`);
  for (const loc of locs) await checkLink(loc, "sitemap.xml");
  const urls = new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, part]) => [
    /<loc>([^<]+)<\/loc>/.exec(part)?.[1], tags(part, "xhtml:link"),
  ]));
  for (const { route, path: logical } of expected) {
    const links = urls.get(SITE_URL + route) ?? [];
    for (const hl of ["en", "ko", "ja", "x-default"]) {
      const target = SITE_URL + (hl === "ko" || hl === "ja" ? "/" + hl : "") + logical;
      if (!links.some(l => l.rel === "alternate" && l.hreflang === hl && l.href === target))
        fail(`sitemap ${route}: incorrect or missing hreflang ${hl}`);
    }
  }
}

// 5. robots.txt
const robotsFile = await fileFor("/robots.txt");
if (!robotsFile) fail("missing robots.txt");
else {
  const robots = await text(robotsFile);
  for (const bot of ["GPTBot", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Google-Extended"]) {
    if (!new RegExp(`User-Agent: ${bot}\\s+Allow: /`, "i").test(robots)) fail(`robots.txt does not allow ${bot}`);
  }
  if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) fail("robots.txt missing sitemap");
  if (/Disallow: \/\s*$/m.test(robots)) fail("robots.txt disallows the whole site");
}

if (failures.length) {
  console.error(`verify-static: ${failures.length} problem(s)`);
  for (const f of failures.slice(0, 80)) console.error("  - " + f);
  process.exit(1);
}
console.log(`verify-static: OK · ${pages.length} pages · ${jsonLdBlocks} JSON-LD blocks · ${linkChecks} internal links checked · base path "${basePath || "/"}"`);

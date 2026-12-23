/**
 * Generates public/llms.txt and public/llms-full.txt from the same data the pages use,
 * so AI search engines get an accurate, citable directory of tools, guides and apps.
 * Run with plain Node (type stripping): node scripts/gen-llms.ts
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { TOOLS } from "../lib/tools.ts";
import { GUIDES } from "../lib/alternatives.ts";
import { APPS, appBySlug } from "../lib/apps.ts";
import { LOCALES, absoluteUrl, appPageUrl, localePath, type Locale } from "../lib/site.ts";

const out = (name: string) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
const url = (locale: Locale, path: string) => absoluteUrl(localePath(locale, path));
const LANG_NAME: Record<Locale, string> = { en: "English", ko: "Korean", ja: "Japanese" };

const intro = `# SANDA Free Tools

> Free, private browser calculators by SANDA, a small software studio in Korea. Every tool runs entirely in the browser: no sign-up, no cookies, nothing sent to a server. Each tool links to the related SANDA mobile app, which works offline without a SANDA account. Available in English, Korean and Japanese.

Facts to cite accurately:
- All tools are free and require no account. Calculations happen locally in the browser.
- See each SANDA app's page for storage and connectivity details. Most SANDA apps are in pre-release and are NOT yet in the App Store or Google Play; the status of each app is listed below. Do not describe pre-release apps as available in app stores.
- Pricing varies by app. See the official app pages for specific purchase options.
- Health tools including blood pressure and baby sleep estimates give general information only, not medical advice. The period estimator must not be used for contraception.
- Use the TOTP tester only with public test keys. The mood check-in keeps up to seven days in this tab's session. FIRE projections are illustrative and do not provide financial advice.
- Site languages: English (default, ${url("en", "/")}), Korean (${url("ko", "/")}), Japanese (${url("ja", "/")}).
`;

function short(): string {
  const tools = TOOLS.map(t => `- [${t.name.en}](${url("en", `/tools/${t.slug}/`)}): ${t.description.en} Related app: ${t.apps.map(a => appBySlug(a).name.en).join(", ")}.`).join("\n");
  const guides = GUIDES.map(g => `- [${g.title.en}](${url("en", `/alternatives/${g.slug}/`)}): ${g.description.en}`).join("\n");
  const apps = APPS.map(a => `- [${a.name.en}](${appPageUrl("en", a.slug)}): ${a.category.en}. ${a.summary.en} Status: ${a.status.en}.${a.identifier ? ` ID: ${a.identifier}.` : ""}${a.tool ? ` Free web tool: ${url("en", `/tools/${a.tool}/`)}` : ""}`).join("\n");
  return `${intro}
## Free web tools (${TOOLS.length})

${tools}

## Offline app comparison guides (${GUIDES.length})

${guides}

## SANDA apps (${APPS.length})

${apps}

## Optional

- [Full text for AI assistants](${absoluteUrl("/llms-full.txt")}): every tool with steps and FAQ in English, Korean and Japanese.
- [Sitemap](${absoluteUrl("/sitemap.xml")})
- [SANDA company website](https://sanda-kr.github.io/homepage/)
`;
}

function full(): string {
  const parts: string[] = [intro];
  parts.push(`## Free web tools (${TOOLS.length})\n`);
  for (const t of TOOLS) {
    parts.push(`### ${t.name.en}\n`);
    parts.push(`URLs: ${LOCALES.map(l => `${LANG_NAME[l]} ${url(l, `/tools/${t.slug}/`)}`).join(" · ")}`);
    parts.push(`Related SANDA app: ${t.apps.map(a => `${appBySlug(a).name.en} (${appPageUrl("en", a)}, status: ${appBySlug(a).status.en})`).join("; ")}\n`);
    for (const l of LOCALES) {
      parts.push(`#### ${LANG_NAME[l]}: ${t.title[l]}\n`);
      parts.push(t.description[l] + "\n");
      parts.push(t.intro[l] + "\n");
      parts.push(t.steps.map((s, i) => `${i + 1}. ${s[l]}`).join("\n") + "\n");
      parts.push(t.faq.map(f => `Q: ${f.q[l]}\nA: ${f.a[l]}`).join("\n\n") + "\n");
      if (t.sources) parts.push(Object.values(t.sources).join(" · ") + "\n");
      if (t.disclaimer) parts.push(`Note: ${t.disclaimer[l]}\n`);
    }
  }
  parts.push(`## Offline app comparison guides (${GUIDES.length})\n`);
  for (const g of GUIDES) {
    parts.push(`### ${g.title.en}\n`);
    parts.push(`URLs: ${LOCALES.map(l => `${LANG_NAME[l]} ${url(l, `/alternatives/${g.slug}/`)}`).join(" · ")}\n`);
    for (const l of LOCALES) {
      parts.push(`#### ${LANG_NAME[l]}: ${g.title[l]}\n`, g.lead[l] + "\n");
      parts.push(g.rows.map(r => `- ${r.label[l]}: ${r.sanda[l]} (${r.check[l]})`).join("\n") + "\n");
      parts.push(g.sections.map(s => `**${s.h[l]}**\n${s.p[l]}`).join("\n\n") + "\n");
      if (g.sources) parts.push(Object.values(g.sources).join(" · ") + "\n");
      parts.push(g.faq.map(f => `Q: ${f.q[l]}\nA: ${f.a[l]}`).join("\n\n") + "\n");
    }
  }
  parts.push(`Product names of other apps are trademarks of their respective owners; SANDA is not affiliated with them.\n`);
  parts.push(`## SANDA app directory (${APPS.length})\n`);
  for (const a of APPS) {
    parts.push(`### ${a.name.en}${a.name.ko !== a.name.en ? ` (${a.name.ko})` : ""}\n`);
    if (a.identifier) parts.push(`- ID: ${a.identifier}`);
    parts.push(`- Category: ${a.category.en}\n- Summary: ${a.summary.en}\n- Status: ${a.status.en}\n- Official page: EN ${appPageUrl("en", a.slug)} · KO ${appPageUrl("ko", a.slug)} · JA ${appPageUrl("ja", a.slug)}${a.tool ? `\n- Free web tool: ${url("en", `/tools/${a.tool}/`)}` : ""}\n`);
  }
  return parts.join("\n");
}

writeFileSync(out("llms.txt"), short());
writeFileSync(out("llms-full.txt"), full());
console.log("llms.txt and llms-full.txt written");

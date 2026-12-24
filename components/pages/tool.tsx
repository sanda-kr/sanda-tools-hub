import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, ShieldCheck, TriangleAlert } from "lucide-react";
import { TOOLS, toolBySlug } from "@/lib/tools";
import { GUIDES } from "@/lib/alternatives";
import { appBySlug } from "@/lib/apps";
import { SITE_NAME, SITE_URL, absoluteUrl, appPageUrl, localePath, HTML_LANG, type Locale } from "@/lib/site";
import { UI } from "@/lib/ui";
import { ORG, breadcrumb, faqPage, pageMeta } from "@/lib/seo";
import { Shell } from "@/components/Shell";
import { JsonLd } from "@/components/JsonLd";
import { ToolIcon } from "@/components/icons";
import { ToolWidget } from "@/components/tools";
import { Sources } from "@/components/Sources";
import { AppCta } from "@/components/AppCta";

export type SlugProps = { params: Promise<{ slug: string }> };

export const toolParams = () => TOOLS.map(tool => ({ slug: tool.slug }));

export async function toolMetadata(locale: Locale, { params }: SlugProps) {
  const tool = toolBySlug((await params).slug);
  if (!tool) return {};
  return pageMeta(locale, `/tools/${tool.slug}/`, tool.title[locale], tool.description[locale]);
}

const CATEGORY: Record<string, string> = {
  game: "GameApplication", health: "HealthApplication", music: "MultimediaApplication", money: "FinanceApplication", travel: "TravelApplication", life: "UtilitiesApplication",
};

export async function ToolPage({ locale, params }: SlugProps & { locale: Locale }) {
  const tool = toolBySlug((await params).slug);
  if (!tool) notFound();
  const prefetch = tool.category === "game" ? false : undefined;
  const path = `/tools/${tool.slug}/`;
  const url = absoluteUrl(localePath(locale, path));
  const faq = tool.faq.map(f => ({ q: f.q[locale], a: f.a[locale] }));
  const guide = GUIDES.find(g => g.tool === tool.slug || g.companions?.some(c => c.tool === tool.slug));
  const related = TOOLS.filter(t => t.slug !== tool.slug && (t.category === tool.category || t.apps.some(a => tool.apps.includes(a)))).slice(0, 3);
  const extra = TOOLS.filter(t => t.slug !== tool.slug && !related.includes(t)).slice(0, 3 - Math.min(3, related.length));
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#tool`,
        name: tool.name[locale],
        url,
        description: tool.description[locale],
        applicationCategory: CATEGORY[tool.category],
        operatingSystem: "Any (web browser)",
        browserRequirements: "Requires JavaScript",
        inLanguage: HTML_LANG[locale],
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: ORG,
        isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#site`, name: SITE_NAME[locale], url: absoluteUrl(localePath(locale, "/")) },
      },
      ...tool.apps.map(slug => {
        const app = appBySlug(slug);
        return {
          "@type": "SoftwareApplication",
          name: app.name[locale], identifier: app.identifier,
          url: appPageUrl(locale, slug),
          description: app.summary[locale],
          applicationCategory: CATEGORY[tool.category],
          operatingSystem: "Android, iOS",
          publisher: ORG,
        };
      }),
      faqPage(faq),
      breadcrumb(locale, [{ name: UI.home[locale], path: "/" }, { name: tool.name[locale], path }]),
    ],
  };
  return (
    <Shell locale={locale} path={path} prefetch={prefetch}>
      <JsonLd data={data} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link prefetch={prefetch} href={localePath(locale, "/")}>{UI.home[locale]}</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li aria-current="page">{tool.name[locale]}</li>
          </ol>
        </nav>
        <header className="page-head">
          <span className="icon-tile" style={{ marginBottom: 14 }}><ToolIcon slug={tool.slug} /></span>
          <h1>{tool.title[locale]}</h1>
          <p>{tool.intro[locale]}</p>
          <span className="badge-private"><ShieldCheck size={15} aria-hidden="true" />{UI.privacyBadge[locale]}</span>
        </header>
        <div className="tool-layout">
          <div>
            <ToolWidget slug={tool.slug} locale={locale} />
            {tool.disclaimer ? (
              <p className="disclaimer" style={{ marginTop: 14 }}><TriangleAlert size={16} aria-hidden="true" />{tool.disclaimer[locale]}</p>
            ) : null}
          </div>
          <div className="tool-aside" style={{ display: "grid", gap: 14 }}>
            <AppCta slugs={tool.apps} locale={locale} />
          </div>
        </div>
        <section className="section" aria-labelledby="howto-h">
          <h2 id="howto-h" style={{ marginBottom: 16 }}>{UI.howToUse[locale]}</h2>
          <ol className="steps">{tool.steps.map((s, i) => <li key={i}>{s[locale]}</li>)}</ol>
          <Sources sources={tool.sources} locale={locale}/>
        </section>
        <section className="section" aria-labelledby="faq-h" style={{ paddingTop: 8 }}>
          <h2 id="faq-h" style={{ marginBottom: 16 }}>{UI.faq[locale]}</h2>
          <div className="faq">
            {faq.map((f, i) => <details key={i} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </section>
        {guide ? (
          <section className="section" style={{ paddingTop: 8 }} aria-labelledby="guide-h">
            <h2 id="guide-h" style={{ marginBottom: 12 }}>{UI.relatedGuide[locale]}</h2>
            <Link prefetch={prefetch} className="guide-link" href={localePath(locale, `/alternatives/${guide.slug}/`)}>
              <span>{guide.title[locale]}</span><ChevronRight size={18} aria-hidden="true" />
            </Link>
          </section>
        ) : null}
        <section className="section" style={{ paddingTop: 8 }} aria-labelledby="rel-h">
          <h2 id="rel-h" style={{ marginBottom: 16 }}>{UI.related[locale]}</h2>
          <div className="grid">
            {[...related, ...extra].map(t => (
              <Link prefetch={prefetch} key={t.slug} className="card" href={localePath(locale, `/tools/${t.slug}/`)}>
                <span className="icon-tile"><ToolIcon slug={t.slug} /></span>
                <h3>{t.name[locale]}</h3>
                <span className="more">{UI.tryTool[locale]} <ArrowRight size={15} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Shell>
  );
}


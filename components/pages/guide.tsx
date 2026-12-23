import Link from "next/link";
import { notFound } from "next/navigation";
import { AppCta } from "@/components/AppCta";
import { Sources } from "@/components/Sources";
import { ArrowRight, ChevronRight, Info } from "lucide-react";
import { GUIDES, guideBySlug } from "@/lib/alternatives";
import { appBySlug } from "@/lib/apps";
import { toolBySlug } from "@/lib/tools";
import { absoluteUrl, appPageUrl, localePath, HTML_LANG, type Locale } from "@/lib/site";
import { UI } from "@/lib/ui";
import { ORG, breadcrumb, faqPage, pageMeta } from "@/lib/seo";
import { Shell } from "@/components/Shell";
import { JsonLd } from "@/components/JsonLd";
import type { SlugProps } from "@/components/pages/tool";

export const guideParams = () => GUIDES.map(g => ({ slug: g.slug }));

export async function guideMetadata(locale: Locale, { params }: SlugProps) {
  const guide = guideBySlug((await params).slug);
  if (!guide) return {};
  return pageMeta(locale, `/alternatives/${guide.slug}/`, guide.title[locale], guide.description[locale]);
}

export async function GuidePage({ locale, params }: SlugProps & { locale: Locale }) {
  const guide = guideBySlug((await params).slug);
  if (!guide) notFound();
  const apps = [guide, ...(guide.companions ?? [])].map(g => appBySlug(g.app));
  const appNames = apps.map(a=>a.name[locale]).join(" & ");
  const tools = [guide.tool, ...(guide.companions ?? []).map(g => g.tool)].flatMap(slug=>slug ? toolBySlug(slug) ?? [] : []);
  const path = `/alternatives/${guide.slug}/`;
  const url = absoluteUrl(localePath(locale, path));
  const faq = guide.faq.map(f => ({ q: f.q[locale], a: f.a[locale] }));
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title[locale],
        description: guide.description[locale],
        inLanguage: HTML_LANG[locale],
        url,
        mainEntityOfPage: url,
        dateModified: guide.dateModified ?? "2026-12-22",
        author: ORG,
        publisher: ORG,
        about: apps.map(app=>({ "@id": appPageUrl(locale, app.slug) + "#app" })),
        citation: guide.sources && Object.values(guide.sources),
        mentions: tools.map(tool=>({ "@id": absoluteUrl(localePath(locale, `/tools/${tool.slug}/`)) + "#tool" })),
      },
      ...apps.map(app=>({
        "@type": "SoftwareApplication",
        "@id": appPageUrl(locale, app.slug) + "#app",
        name: app.name[locale], identifier: app.identifier,
        url: appPageUrl(locale, app.slug),
        description: app.summary[locale],
        operatingSystem: app.slug === "disksweep" ? "macOS" : "Android, iOS",
        publisher: ORG,
      })),
      ...tools.map(tool=>({
        "@type": "WebApplication",
        "@id": absoluteUrl(localePath(locale, `/tools/${tool.slug}/`)) + "#tool",
        name: tool.name[locale],
        description: tool.description[locale],
        url: absoluteUrl(localePath(locale, `/tools/${tool.slug}/`)),
        inLanguage: locale, operatingSystem: "Any (web browser)", isAccessibleForFree: true, publisher: ORG,
      })),
      faqPage(faq),
      breadcrumb(locale, [{ name: UI.home[locale], path: "/" }, { name: UI.navGuides[locale], path: "/#guides" }, { name: guide.title[locale], path }]),
    ],
  };
  return (
    <Shell locale={locale} path={path}>
      <JsonLd data={data} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href={localePath(locale, "/")}>{UI.home[locale]}</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li><Link href={localePath(locale, "/") + "#guides"}>{UI.navGuides[locale]}</Link></li>
          </ol>
        </nav>
        <header className="page-head">
          <span className="tag">{appNames} · {apps.map(app => app.category[locale]).join(" / ")}</span>
          <h1 style={{ marginTop: 12 }}>{guide.title[locale]}</h1>
          <p>{guide.lead[locale]}</p>
        </header>
        <section aria-labelledby="cmp-h">
          <h2 id="cmp-h" className="panel-title" style={{ fontSize: 20 }}>{UI.compare[locale]}</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th scope="col">{UI.compare[locale]}</th><th scope="col">{appNames}</th><th scope="col">{UI.colCheck[locale]}</th></tr>
              </thead>
              <tbody>
                {guide.rows.map((r, i) => (
                  <tr key={i}><th scope="row">{r.label[locale]}</th><td>{r.sanda[locale]}</td><td>{r.check[locale]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <div className="tool-layout" style={{ marginTop: 32 }}>
          <div className="prose">
            {guide.sections.map((s, i) => <section key={i}><h2>{s.h[locale]}</h2><p>{s.p[locale]}</p></section>)}
            <Sources sources={guide.sources} locale={locale}/>
            <section className="section" aria-labelledby="faq-h">
              <h2 id="faq-h" style={{ marginBottom: 16 }}>{UI.faq[locale]}</h2>
              <div className="faq">
                {faq.map((f, i) => <details key={i} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
              </div>
            </section>
          </div>
          <div className="tool-aside" style={{ display: "grid", gap: 14 }}>
            {tools.map(tool=>(
              <Link key={tool.slug} className="card" href={localePath(locale, `/tools/${tool.slug}/`)}>
                <span className="kicker">{UI.tryTool[locale]}</span>
                <h3>{tool.name[locale]}</h3>
                <p>{tool.description[locale]}</p>
                <span className="more">{UI.tryTool[locale]} <ArrowRight size={15} aria-hidden="true" /></span>
              </Link>
            ))}
            <AppCta slugs={apps.map(a=>a.slug)} locale={locale}/>
          </div>
        </div>
        <p className="note"><Info size={16} aria-hidden="true" />{UI.trademark[locale]}</p>
      </div>
    </Shell>
  );
}
